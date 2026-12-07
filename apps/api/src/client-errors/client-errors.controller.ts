import { Body, Controller, HttpCode, Logger, Post, Req } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import type { Request } from 'express';
import { parseClientError } from './client-error-input.js';

/**
 * Errores que ve el navegador (p. ej. el CAPTCHA no carga) y que la API no se entera por sí
 * sola. Solo se escriben en los logs de la App Service: no tocan la base de datos, así que un
 * abuso no la despierta.
 */
@Controller('client-errors')
export class ClientErrorsController {
  private readonly logger = new Logger('ClientError');

  @Post()
  @HttpCode(204)
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  report(@Body() body: unknown, @Req() req: Request): void {
    const { source, code, page } = parseClientError(body);
    const agent = String(req.headers['user-agent'] ?? '').slice(0, 150);
    this.logger.warn(`${source} ${code} en ${page ?? '?'} · ${agent}`);
  }
}
