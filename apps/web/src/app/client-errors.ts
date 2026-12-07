import type { ClientErrorReport } from '@nihon-go/shared';
import { environment } from '../environments/environment';

const sent = new Set<string>();

/**
 * Avisa a la API de un error que solo ve el navegador, para que quede en los logs. Cada error
 * se manda una vez por carga de página, y si falla el envío no pasa nada.
 */
export function reportClientError(source: ClientErrorReport['source'], code: string): void {
  const key = `${source}:${code}`;
  if (sent.has(key)) return;
  sent.add(key);
  const body: ClientErrorReport = { source, code, page: location.pathname };
  fetch(`${environment.apiUrl}/api/client-errors`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    keepalive: true,
  }).catch(() => undefined);
}
