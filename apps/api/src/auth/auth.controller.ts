import { BadRequestException, Body, Controller, Get, HttpCode, Patch, Post, Req, UseGuards } from '@nestjs/common';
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
  constructor(private readonly auth: AuthService) {}

  /** 5 cuentas nuevas por hora por IP. */
  @Post('register')
  @Throttle({ default: { limit: 5, ttl: 60 * 60_000 } })
  register(@Body() body: Partial<RegisterRequest>): Promise<AuthResponse> {
    return this.auth.register(email(body?.email), text(body?.name, 'el nombre', 100), password(body?.password));
  }

  /** 5 intentos de inicio de sesión por minuto por IP. */
  @Post('login')
  @HttpCode(200)
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  login(@Body() body: Partial<LoginRequest>): Promise<AuthResponse> {
    if (typeof body?.password !== 'string') throw new BadRequestException('Falta la contraseña');
    return this.auth.login(email(body.email), body.password);
  }

  @Get('me')
  @UseGuards(AuthGuard)
  me(@Req() req: AuthedRequest): Promise<AuthUser> {
    return this.auth.me(req.userId);
  }

  /** Cambia preferencias de la cuenta. */
  @Patch('preferences')
  @UseGuards(AuthGuard)
  preferences(@Req() req: AuthedRequest, @Body() body: Partial<UserPreferences>): Promise<AuthUser> {
    if (body?.hideKanaWarning !== undefined && typeof body.hideKanaWarning !== 'boolean') {
      throw new BadRequestException('hideKanaWarning debe ser true o false');
    }
    return this.auth.updatePreferences(req.userId, { hideKanaWarning: body?.hideKanaWarning });
  }

  /** Renueva el token (la web lo llama al abrir la app). */
  @Post('refresh')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  refresh(@Req() req: AuthedRequest): Promise<AuthResponse> {
    return this.auth.refresh(req.userId);
  }

  /** Cierra la sesión en todos los dispositivos. */
  @Post('logout-all')
  @HttpCode(204)
  @UseGuards(AuthGuard)
  logoutAll(@Req() req: AuthedRequest): Promise<void> {
    return this.auth.logoutAll(req.userId);
  }
}
