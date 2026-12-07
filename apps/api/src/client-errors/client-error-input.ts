import { BadRequestException } from '@nestjs/common';
import type { ClientErrorReport } from '@nihon-go/shared';

const SOURCES = new Set(['turnstile']);
const CODE = /^[\w.-]{1,40}$/;
const PAGE = /^\/[\w\-/]{0,99}$/;

/** Valida un reporte de error de la web: solo campos cortos y conocidos, nada libre. */
export function parseClientError(body: unknown): ClientErrorReport {
  const b = (body ?? {}) as Record<string, unknown>;
  if (typeof b['source'] !== 'string' || !SOURCES.has(b['source'])) throw new BadRequestException('source inválido');
  if (typeof b['code'] !== 'string' || !CODE.test(b['code'])) throw new BadRequestException('code inválido');
  const page = typeof b['page'] === 'string' && PAGE.test(b['page']) ? b['page'] : undefined;
  return { source: b['source'], code: b['code'], page };
}
