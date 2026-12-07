import { Component, ElementRef, OnDestroy, afterNextRender, input, output, signal, viewChild } from '@angular/core';
import { reportClientError } from '../client-errors';
import { SCRIPT_FAILED, type TurnstileProblem, turnstileProblem } from './turnstile-errors';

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

/** Carga el script de Turnstile una sola vez (si falla, el siguiente intento lo vuelve a pedir). */
function loadTurnstile(): Promise<Turnstile> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  loading ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT;
    script.async = true;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('Turnstile no cargó')));
    script.onerror = () => {
      loading = null;
      script.remove();
      reject(new Error('Turnstile no cargó'));
    };
    document.head.appendChild(script);
  });
  return loading;
}

/**
 * Verificación «No soy un robot» de Cloudflare Turnstile (casi siempre pasa sola, sin tocar
 * nada). Emite el token, o '' cuando vence o falla. Si falla, explica qué pasa, avisa a la API
 * (para los logs) y no reintenta sola: el usuario decide con «Reintentar».
 */
@Component({
  selector: 'app-turnstile',
  template: `
    <div #box [class.min-h-[65px]]="!problem()"></div>
    @if (problem(); as p) {
      <div class="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900" role="alert">
        <p>{{ p.message }}</p>
        <p class="mt-1 flex items-center justify-between gap-2 text-xs text-amber-700">
          <span>Código: {{ code() }}</span>
          @if (p.canRetry) {
            <button type="button" class="font-medium text-shu-600 hover:underline" (click)="retry()">Reintentar</button>
          }
        </p>
      </div>
    }
  `,
})
export class TurnstileWidget implements OnDestroy {
  readonly siteKey = input.required<string>();
  readonly token = output<string>();
  protected readonly problem = signal<TurnstileProblem | null>(null);
  protected readonly code = signal('');
  private readonly box = viewChild.required<ElementRef<HTMLElement>>('box');
  private api: Turnstile | null = null;
  private id: string | null = null;

  constructor() {
    afterNextRender(() => void this.start());
  }

  private async start(): Promise<void> {
    try {
      this.api = await loadTurnstile();
    } catch {
      this.fail(SCRIPT_FAILED);
      return;
    }
    this.id = this.api.render(this.box().nativeElement, {
      sitekey: this.siteKey(),
      language: 'es',
      // Sin reintentos automáticos: con un error de configuración se quedaría en bucle.
      retry: 'never',
      callback: (t: string) => {
        this.problem.set(null);
        this.token.emit(t);
      },
      'expired-callback': () => this.token.emit(''),
      'timeout-callback': () => this.token.emit(''),
      'error-callback': (code: string | number) => {
        this.fail(String(code));
        return true; // ya lo manejamos: Turnstile no lo repite en la consola
      },
    });
  }

  private fail(code: string): void {
    this.token.emit('');
    this.code.set(code);
    this.problem.set(turnstileProblem(code));
    reportClientError('turnstile', code);
  }

  protected retry(): void {
    this.problem.set(null);
    if (this.api && this.id) this.api.reset(this.id);
    else void this.start();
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
