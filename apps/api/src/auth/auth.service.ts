import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { AuthResponse, AuthUser, UserPreferences } from '@nihon-go/shared';
import { PrismaService } from '../prisma/prisma.service.js';
import type { JwtPayload } from './auth.guard.js';
import { hashPassword, verifyPassword } from './password.js';
import { SessionCache } from './session-cache.js';

type SessionUser = Pick<AuthUser, 'id' | 'email' | 'name'> & { tokenVersion: number; hideKanaWarning: boolean };

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly sessions: SessionCache,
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
