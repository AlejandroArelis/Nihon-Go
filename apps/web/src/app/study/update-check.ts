import { Injectable, signal } from '@angular/core';

const EVERY_MS = 5 * 60 * 1000;

/** Script principal con el que se cargó la página (main-HASH.js en producción). */
function loadedMain(doc: Document): string | null {
  const src = [...doc.querySelectorAll('script[src]')].map((s) => s.getAttribute('src') ?? '').find((s) => /(^|\/)main[-.]/.test(s));
  return src ?? null;
}

/**
 * Detecta una versión nueva publicada: compara el main-*.js del index.html actual con el que
 * se cargó. Revisa cada 5 minutos y al volver a la pestaña.
 */
@Injectable({ providedIn: 'root' })
export class UpdateCheck {
  readonly available = signal(false);
  private readonly current = loadedMain(document);
  private last = 0;

  start() {
    if (!this.current) return;
    setInterval(() => void this.check(), EVERY_MS);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && Date.now() - this.last > 60_000) void this.check();
    });
  }

  reload() {
    location.reload();
  }

  private async check() {
    if (this.available()) return;
    this.last = Date.now();
    try {
      const res = await fetch(`${document.baseURI}index.html`, { cache: 'no-store' });
      if (!res.ok) return;
      const html = await res.text();
      const latest = loadedMain(new DOMParser().parseFromString(html, 'text/html'));
      if (latest && latest !== this.current) this.available.set(true);
    } catch {
      // Sin conexión: se reintenta en la próxima revisión.
    }
  }
}
