import { ArgumentsHost, Catch, HttpException, Logger, ServiceUnavailableException, type ExceptionFilter } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';

/** Códigos de conexión del driver (tedious/mssql) y de Prisma cuando no hay base. */
const CONNECTION_CODES = new Set([
  'ESOCKET',
  'ETIMEOUT',
  'ELOGIN',
  'ECONNRESET',
  'ECONNCLOSED',
  'ENOTOPEN',
  'P1001', // no se puede llegar al servidor
  'P1002', // tiempo de espera agotado
  'P1008', // operación agotó el tiempo
  'P1017', // el servidor cerró la conexión
]);

/**
 * Mensajes de Azure SQL cuando la base está en pausa o despertando:
 * 40613 "Database ... is not currently available", 40501 servicio ocupado, 40197 error transitorio.
 */
const UNAVAILABLE_MESSAGE = /not currently available|40613|40501|40197|failed to connect|connection is closed|paused/i;

export function isDatabaseUnavailable(error: unknown): boolean {
  if (!error || typeof error !== 'object' || error instanceof HttpException) return false;
  const e = error as { code?: unknown; message?: unknown; cause?: unknown };
  if (typeof e.code === 'string' && CONNECTION_CODES.has(e.code)) return true;
  if (typeof e.message === 'string' && UNAVAILABLE_MESSAGE.test(e.message)) return true;
  return e.cause !== undefined && e.cause !== error && isDatabaseUnavailable(e.cause);
}

export const DATABASE_UNAVAILABLE_MESSAGE =
  'La base de datos no está disponible en este momento (puede estar despertando o en pausa). Intenta de nuevo en un minuto.';

/**
 * Si la base de datos no responde (Azure SQL gratuito en pausa, por ejemplo), responde 503 con un
 * mensaje claro en lugar de un 500 genérico, y deja el detalle en los logs.
 */
@Catch()
export class DatabaseUnavailableFilter extends BaseExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger('Database');

  override catch(exception: unknown, host: ArgumentsHost) {
    if (isDatabaseUnavailable(exception)) {
      const e = exception as { code?: string; message?: string };
      this.logger.error(`Base de datos no disponible [${e.code ?? 'sin código'}]: ${String(e.message).replace(/\s+/g, ' ').slice(0, 500)}`);
      return super.catch(new ServiceUnavailableException(DATABASE_UNAVAILABLE_MESSAGE), host);
    }
    return super.catch(exception, host);
  }
}
