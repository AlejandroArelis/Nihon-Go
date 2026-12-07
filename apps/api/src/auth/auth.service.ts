import { createHash, randomBytes } from 'node:crypto';
import { BadRequestException, ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PASSWORD_RESET_MINUTES, type AuthResponse, type AuthUser, type UserPreferences } from '@nihon-go/shared';
import { MailService } from '../mail/mail.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { JwtPayload } from './auth.guard.js';
import { hashPassword, verifyPassword } from './password.js';
import { resetEmail } from './reset-email.js';
import { SessionCache } from './session-cache.js';

/** Entre dos correos de restablecimiento a la misma cuenta (evita llenarle el buzón a alguien). */
const RESET_COOLDOWN_MS = 2 * 60_000;

const sha256 = (token: string) => createHash('sha256').update(token).digest('hex');

/** Dirección de la web para los enlaces de los correos (la primera de WEB_ORIGIN). */
function webOrigin(): string {
  return (process.env['WEB_ORIGIN'] ?? 'http://localhost:4200').split(',')[0]!.trim().replace(/\/$/, '');
}

type SessionUser = Pick<AuthUser, 'id' | 'email' | 'name'> & { tokenVersion: number; hideKanaWarning: boolean };

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly sessions: SessionCache,
    private readonly mail: MailService,
  ) {}

  async register(email: string, name: string, password: string): Promise<AuthResponse> {
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) throw new ConflictException('Ya existe una cuenta con ese correo');
    const user = await this.prisma.user.create({
      data: { email, name, passwordHash: await hashPassword(password) },
    });
    return this.session(user);
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      throw new UnauthorizedException('Correo o contraseña incorrectos');
    }
    return this.session(user);
  }

  async me(userId: number): Promise<AuthUser> {
    return toAuthUser(await this.find(userId));
  }

  /** Token nuevo con vencimiento renovado (sesión deslizante mientras se use la app). */
  async refresh(userId: number): Promise<AuthResponse> {
    return this.session(await this.find(userId));
  }

  async updatePreferences(userId: number, prefs: Partial<UserPreferences>): Promise<AuthUser> {
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: { ...(prefs.hideKanaWarning !== undefined && { hideKanaWarning: prefs.hideKanaWarning }) },
    });
    return toAuthUser(user);
  }

  /** Invalida todos los tokens emitidos para el usuario, en todos los dispositivos. */
  async logoutAll(userId: number): Promise<void> {
    await this.prisma.user.update({ where: { id: userId }, data: { tokenVersion: { increment: 1 } } });
    this.sessions.forget(userId);
  }

  /**
   * Manda un enlace para restablecer la contraseña. No dice si el correo tiene cuenta (responde
   * igual y no espera al envío) para que no sirva para averiguar quién está registrado.
   */
  async forgotPassword(email: string): Promise<void> {
    const user = await this.prisma.user.findUnique({ where: { email }, select: { id: true, name: true, email: true } });
    if (!user) return;
    const recent = await this.prisma.passwordReset.findFirst({
      where: { userId: user.id, createdAt: { gt: new Date(Date.now() - RESET_COOLDOWN_MS) } },
      select: { id: true },
    });
    if (recent) return;
    const token = randomBytes(32).toString('base64url');
    await this.prisma.passwordReset.create({
      data: {
        userId: user.id,
        tokenHash: sha256(token),
        expiresAt: new Date(Date.now() + PASSWORD_RESET_MINUTES * 60_000),
      },
    });
    // El token va después de # para que no quede en logs de servidores ni en el Referer.
    void this.mail.send(resetEmail(user.email, user.name, `${webOrigin()}/restablecer#${token}`));
  }

  /** Cambia la contraseña con el token del correo; cierra las demás sesiones y entra. */
  async resetPassword(token: string, password: string): Promise<AuthResponse> {
    const reset = await this.prisma.passwordReset.findUnique({ where: { tokenHash: sha256(token) } });
    if (!reset || reset.expiresAt.getTime() < Date.now()) {
      throw new BadRequestException('El enlace ya no sirve: venció o ya se usó. Pide uno nuevo.');
    }
    return this.setPassword(reset.userId, password);
  }

  /** Cambia la contraseña sabiendo la actual; esta sesión sigue y las demás se cierran. */
  async changePassword(userId: number, current: string, next: string): Promise<AuthResponse> {
    const user = await this.prisma.user.findUnique({ where: { id: userId }, select: { passwordHash: true } });
    if (!user) throw new UnauthorizedException('La cuenta ya no existe');
    if (!(await verifyPassword(current, user.passwordHash))) {
      throw new BadRequestException('La contraseña actual no es correcta');
    }
    return this.setPassword(userId, next);
  }

  /** Borra la cuenta y todo su progreso (las tarjetas y repasos se borran en cascada). */
  async deleteAccount(userId: number, password: string): Promise<void> {
    const user = await this.prisma.user.findUnique({ where: { id: userId }, select: { passwordHash: true } });
    if (!user) throw new UnauthorizedException('La cuenta ya no existe');
    if (!(await verifyPassword(password, user.passwordHash))) {
      throw new BadRequestException('La contraseña no es correcta');
    }
    await this.prisma.user.delete({ where: { id: userId } });
    this.sessions.forget(userId);
  }

  private async setPassword(userId: number, password: string): Promise<AuthResponse> {
    const [user] = await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: userId },
        data: { passwordHash: await hashPassword(password), tokenVersion: { increment: 1 } },
      }),
      this.prisma.passwordReset.deleteMany({ where: { userId } }),
    ]);
    this.sessions.forget(userId);
    return this.session(user);
  }

  private async find(userId: number): Promise<SessionUser> {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new UnauthorizedException('La cuenta ya no existe');
    return user;
  }

  private async session(user: SessionUser): Promise<AuthResponse> {
    const payload: JwtPayload = { sub: user.id, ver: user.tokenVersion };
    return { token: await this.jwt.signAsync(payload), user: toAuthUser(user) };
  }
}

function toAuthUser(user: SessionUser): AuthUser {
  return { id: user.id, email: user.email, name: user.name, preferences: { hideKanaWarning: user.hideKanaWarning } };
}
