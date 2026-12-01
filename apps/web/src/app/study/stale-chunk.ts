import type { NavigationError } from '@angular/router';

const KEY = 'nihon-go.stale-reload';

/** ¿El error es porque el archivo de una página ya no existe (se publicó una versión nueva)? */
export const isStaleChunkError = (error: unknown) =>
  /dynamically imported module|Importing a module script failed|Loading chunk .* failed|error loading dynamically/i.test(
    String((error as { message?: string })?.message ?? error),
  );

/**
 * Si la pestaña tiene una versión vieja y se publica una nueva, los archivos de las páginas
 * cambian de nombre y los viejos dan 404. En ese caso se recarga la página pedida, que ya trae
 * la versión nueva. Para no entrar en un ciclo, solo se intenta una vez por minuto.
 */
export function reloadOnStaleChunk(e: NavigationError): void {
  if (!isStaleChunkError(e.error)) return;
  try {
    const last = Number(sessionStorage.getItem(KEY) ?? 0);
    if (Date.now() - last < 60_000) return;
    sessionStorage.setItem(KEY, String(Date.now()));
  } catch {
    // Sin almacenamiento: se recarga de todos modos (un ciclo es poco probable).
  }
  location.assign(e.url);
}
