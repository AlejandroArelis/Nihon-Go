import { Component, ElementRef, OnDestroy, afterNextRender, input, output, signal, viewChild } from '@angular/core';

interface Turnstile {
  render(el: HTMLElement, options: Record<string, unknown>): string;
  reset(id: string): void;
  remove(id: string): void;
}

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let loading: Promise<Turnstile> | null = null;

/** Carga el script de Turnstile una sola vez. */
function loadTurnstile(): Promise<Turnstile> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  loading ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT;
    script.async = true;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('Turnstile no cargó')));
    script.onerror = () => {
      loading = null;
      reject(new Error('Turnstile no cargó'));
    };
    document.head.appendChild(script);
  });
  return loading;
}

/**
 * Verificación «No soy un robot» de Cloudflare Turnstile (casi siempre pasa sola, sin tocar
 * nada). Emite el token, o '' cuando vence o falla.
 */
@Component({
  selector: 'app-turnstile',
  template: `
    <div #box class="min-h-[65px]"></div>
    @if (failed()) {
      <p class="text-xs text-red-700" role="alert">No se pudo cargar la verificación. Revisa tu conexión y recarga la página.</p>
    }
  `,
})
export class TurnstileWidget implements OnDestroy {
  readonly siteKey = input.required<string>();
  readonly token = output<string>();
  protected readonly failed = signal(false);
  private readonly box = viewChild.required<ElementRef<HTMLElement>>('box');
  private api: Turnstile | null = null;
  private id: string | null = null;

  constructor() {
    afterNextRender(async () => {
      try {
        this.api = await loadTurnstile();
        this.id = this.api.render(this.box().nativeElement, {
          sitekey: this.siteKey(),
          language: 'es',
          callback: (t: string) => this.token.emit(t),
          'expired-callback': () => this.token.emit(''),
          'error-callback': () => this.token.emit(''),
        });
      } catch {
        this.failed.set(true);
      }
    });
  }

  /** Pide un token nuevo (cada token sirve una sola vez). */
  reset(): void {
    this.token.emit('');
    if (this.api && this.id) this.api.reset(this.id);
  }

  ngOnDestroy(): void {
    if (this.api && this.id) this.api.remove(this.id);
  }
}
