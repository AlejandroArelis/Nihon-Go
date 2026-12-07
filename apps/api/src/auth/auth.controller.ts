import { BadRequestException, Body, Controller, Get, HttpCode, Patch, Post, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import {
  MIN_PASSWORD_LENGTH,
  type AuthResponse,
  type AuthUser,
  type LoginRequest,
  type RegisterRequest,
  type UserPreferences,
} from '@nihon-go/shared';
import { Throttle } from '@nestjs/throttler';
import { AuthGuard, type AuthedRequest } from './auth.guard.js';
import { AuthService } from './auth.service.js';
import { TurnstileService } from './turnstile.js';
import { clientIp } from '../rate-limit/client-ip.js';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown, field: string, max: number): string {
  if (typeof value !== 'string' || !value.trim()) throw new BadRequestException(`Falta ${field}`);
  if (value.length > max) throw new BadRequestException(`${field} es demasiado largo`);
  return value.trim();
}

function email(value: unknown): string {
  const e = text(value, 'el correo', 254).toLowerCase();
  if (!EMAIL.test(e)) throw new BadRequestException('El correo no es válido');
  return e;
}

function password(value: unknown): string {
  if (typeof value !== 'string' || value.length < MIN_PASSWORD_LENGTH) {
    throw new BadRequestException(`La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres`);
  }
  if (value.length > 200) throw new BadRequestException('La contraseña es demasiado larga');
  return value;
}

@Controller('auth')
export class AuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly captcha: TurnstileService,
  ) {}

  /** 5 cuentas nuevas por hora por IP, con CAPTCHA (si está configurado). */
  @Post('register')
  @Throttle({ default: { limit: 5, ttl: 60 * 60_000 } })
  async register(@Body() body: Partial<RegisterRequest>, @Req() req: Request): Promise<AuthResponse> {
    const data = { email: email(body?.email), name: text(body?.name, 'el nombre', 100), password: password(body?.password) };
    await this.captcha.verify(body?.captcha, clientIp(req));
    return this.auth.register(data.email, data.name, data.password);
  }

  /** 5 intentos de inicio de sesión por minuto por IP, con CAPTCHA (si está configurado). */
  @Post('login')
  @HttpCode(200)
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  async login(@Body() body: Partial<LoginRequest>, @Req() req: Request): Promise<AuthResponse> {
    if (typeof body?.password !== 'string') throw new BadRequestException('Falta la contraseña');
    const address = email(body.email);
    await this.captcha.verify(body?.captcha, clientIp(req));
    return this.auth.login(address, body.password);
  }

  @Get('me')
  @UseGuards(AuthGuard)
  me(@Req() req: AuthedRequest): Promise<AuthUser> {
    return this.auth.me(req.userId);
  }

  /** Cambia preferencias de la cuenta. */
  @Patch('preferences')
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  @UseGuards(AuthGuard)
  preferences(@Req() req: AuthedRequest, @Body() body: Partial<UserPreferences>): Promise<AuthUser> {
    if (body?.hideKanaWarning !== undefined && typeof body.hideKanaWarning !== 'boolean') {
      throw new BadRequestException('hideKanaWarning debe ser true o false');
    }
    return this.auth.updatePreferences(req.userId, { hideKanaWarning: body?.hideKanaWarning });
  }

  /** Renueva el token (la web lo llama al abrir la app). */
  @Post('refresh')
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  @HttpCode(200)
  @UseGuards(AuthGuard)
  refresh(@Req() req: AuthedRequest): Promise<AuthResponse> {
    return this.auth.refresh(req.userId);
  }

  /** Cierra la sesión en todos los dispositivos (5 por hora). */
  @Post('logout-all')
  @Throttle({ default: { limit: 5, ttl: 60 * 60_000 } })
  @HttpCode(204)
  @UseGuards(AuthGuard)
  logoutAll(@Req() req: AuthedRequest): Promise<void> {
    return this.auth.logoutAll(req.userId);
  }
}
