import type { Request } from 'express';

/**
 * IP del cliente para limitar intentos.
 *
 * En Azure App Service la API está detrás de un proxy que agrega la IP real al final de
 * X-Forwarded-For, a veces con puerto ("1.2.3.4:5678"). Se toma la última entrada (la que
 * agrega el proxy; las anteriores las puede inventar el cliente) y se le quita el puerto, para
 * que cambiar de puerto no cuente como otra persona. Sin proxy (local) se usa el socket.
 */
export function clientIp(req: Pick<Request, 'headers' | 'socket'>): string {
  const header = req.headers['x-forwarded-for'];
  const raw = Array.isArray(header) ? header.join(',') : header;
  const last = raw?.split(',').map((s) => s.trim()).filter(Boolean).pop();
  return stripPort(last ?? req.socket?.remoteAddress ?? 'desconocida');
}

function stripPort(value: string): string {
  // [2001:db8::1]:443 -> 2001:db8::1
  const bracketed = /^\[([^\]]+)\](?::\d+)?$/.exec(value);
  if (bracketed) return bracketed[1];
  // 1.2.3.4:5678 -> 1.2.3.4 (una IPv6 sin corchetes tiene varios ":" y se deja igual)
  const v4 = /^(\d{1,3}(?:\.\d{1,3}){3}):\d+$/.exec(value);
  if (v4) return v4[1];
  return value.replace(/^::ffff:/, '');
}
