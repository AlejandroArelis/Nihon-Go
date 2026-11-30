import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import { PrismaService } from '../prisma/prisma.service.js';

export interface JwtPayload {
  sub: number;
  /** Debe coincidir con User.tokenVersion; al cerrar todas las sesiones se incrementa. */
  ver: number;
}

export type AuthedRequest = Request & { userId: number };

/** Exige "Authorization: Bearer <token>" válido y vigente; deja el id del usuario en request.userId. */
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwt: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthedRequest>();
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    if (type !== 'Bearer' || !token) throw new UnauthorizedException('Inicia sesión');

    let payload: JwtPayload;
    try {
      payload = await this.jwt.verifyAsync<JwtPayload>(token);
    } catch {
      throw new UnauthorizedException('Sesión vencida, vuelve a iniciar sesión');
    }
    const user = await this.prisma.user.findUnique({
      where: { id: payload.sub },
      select: { tokenVersion: true },
    });
    if (!user || user.tokenVersion !== payload.ver) {
      throw new UnauthorizedException('La sesión se cerró, vuelve a iniciar sesión');
    }
    request.userId = payload.sub;
    return true;
  }
}
