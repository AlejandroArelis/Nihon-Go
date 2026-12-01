import { Component, computed, inject, input, output, signal } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faMicrophone, faSpinner } from './icons';
import { Pronunciation, PronunciationError, canRecord, type PronunciationResult } from './pronunciation';

/**
 * Botón 🎤 para pronunciar `reading` (kana) y ver el puntaje de Azure. `compact` muestra solo
 * el botón y el puntaje (para listas de ejemplos).
 */
@Component({
  selector: 'app-pronounce',
  imports: [FaIconComponent],
  template: `
    @if (available) {
      <span class="inline-flex flex-wrap items-center gap-2">
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium transition disabled:opacity-60"
          [class]="state() === 'listening' ? 'border-red-400 bg-red-50 text-red-700' : 'border-stone-300 bg-white text-stone-700 hover:border-shu-500 hover:text-shu-600'"
          [disabled]="state() === 'listening' || state() === 'processing'"
          [attr.aria-label]="'Pronunciar ' + reading()"
          (click)="$event.stopPropagation(); start()"
        >
          @if (state() === 'processing') {
            <fa-icon [icon]="spinner" animation="spin" />
          } @else {
            <fa-icon [icon]="mic" />
          }
          {{ label() }}
        </button>
        @if (result(); as r) {
          <span class="text-sm font-bold" [class]="r.passed ? 'text-emerald-600' : r.score >= 50 ? 'text-amber-600' : 'text-red-600'" role="status">
            {{ r.score }}%
          </span>
          @if (!compact()) {
            <span class="text-xs text-stone-500">exactitud {{ r.accuracy }} · fluidez {{ r.fluency }} · completo {{ r.completeness }}</span>
          }
        }
        @if (error()) {
          <span class="text-xs text-red-700" role="alert">{{ error() }}</span>
        }
      </span>
    }
  `,
})
export class PronounceButton {
  /** Lectura en kana que se debe decir (referencia para Azure). */
  readonly reading = input.required<string>();
  readonly compact = input(false);
  readonly assessed = output<PronunciationResult>();

  private readonly pronunciation = inject(Pronunciation);
  protected readonly available = canRecord();
  protected readonly mic = faMicrophone;
  protected readonly spinner = faSpinner;
  protected readonly state = signal<'idle' | 'listening' | 'processing'>('idle');
  protected readonly result = signal<PronunciationResult | null>(null);
  protected readonly error = signal('');

  protected readonly label = computed(() =>
    this.state() === 'listening' ? 'Escuchando… habla ahora' : this.state() === 'processing' ? 'Evaluando…' : this.result() ? 'Otra vez' : 'Pronunciar',
  );

  protected async start() {
    this.error.set('');
    this.result.set(null);
    this.state.set('listening');
    // Azure escucha hasta detectar silencio; después evalúa.
    const evaluating = setTimeout(() => this.state() === 'listening' && this.state.set('processing'), 4000);
    try {
      const r = await this.pronunciation.assess(this.reading());
      this.result.set(r);
      this.assessed.emit(r);
    } catch (e) {
      this.error.set(e instanceof PronunciationError ? e.message : 'No se pudo evaluar la pronunciación.');
    } finally {
      clearTimeout(evaluating);
      this.state.set('idle');
    }
  }
}
