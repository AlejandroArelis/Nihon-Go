import { Component, computed, effect, input, output, signal } from '@angular/core';
import { scoreKanji, type KanjiDetail, type Point, type QuizMode } from '@nihon-go/shared';
import { DrawingPad } from '../practice/drawing-pad';

export interface StrokeResult {
  score: number;
  /** Usó la guía en una tarjeta que ya debía saberse. */
  usedGuide: boolean;
}

/**
 * Dibujar el kanji a partir de su significado y lecturas.
 * Fácil: guía en lo nuevo y botón "Ver guía" en repasos (usarla cuenta como fallo).
 * Difícil: nunca hay guía, ni en lo nuevo (el orden de trazos se ve en la presentación).
 */
@Component({
  selector: 'app-stroke-card',
  imports: [DrawingPad],
  template: `
    @let k = kanji();
    <p class="text-center text-sm text-stone-500">{{ prompt() }}</p>
    <p class="text-center text-2xl font-bold">{{ k.meanings.join(', ') }}</p>
    @if (readings()) {
      <p class="font-jp mb-3 text-center text-stone-600">{{ readings() }}</p>
    } @else {
      <div class="mb-3"></div>
    }
    @if (score() === null) {
      <app-drawing-pad [(strokes)]="strokes" [guide]="guideVisible() ? k.strokes : []" />
      <div class="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" class="btn-secondary" (click)="strokes.update((s) => s.slice(0, -1))" [disabled]="!strokes().length">Deshacer</button>
        <button type="button" class="btn-secondary" (click)="strokes.set([])" [disabled]="!strokes().length">Borrar</button>
        @if (!isNew() && mode() === 'easy') {
          <button type="button" class="btn-secondary" (click)="showGuide.set(true)" [disabled]="showGuide()">Ver guía</button>
        }
        <button type="button" class="btn-primary ml-auto" (click)="finish()" [disabled]="!strokes().length">Terminar</button>
      </div>
      @if (mode() === 'hard') {
        <p class="mt-2 text-center text-xs text-stone-500">Modo difícil: sin guía de trazos.</p>
      }
    } @else {
      <div class="flex items-center justify-center gap-4">
        <span class="font-jp text-7xl">{{ k.character }}</span>
        <span class="text-4xl font-bold" [class]="scoreClass(score()!)">{{ score() }}%</span>
      </div>
      @if (showGuide() && !isNew()) {
        <p class="mt-2 text-center text-xs text-stone-500">Usaste la guía, así que cuenta como fallo.</p>
      }
      <button type="button" class="btn-primary mt-4 w-full" (click)="done.emit({ score: score()!, usedGuide: showGuide() && !isNew() })">
        Continuar
      </button>
    }
  `,
})
export class StrokeCard {
  readonly kanji = input.required<KanjiDetail>();
  readonly mode = input<QuizMode>('easy');
  readonly isNew = input(false);
  /** Texto sobre lo que se dibuja (kanji o kana). */
  readonly prompt = input('Dibuja el kanji que significa');
  readonly done = output<StrokeResult>();

  protected readonly strokes = signal<Point[][]>([]);
  protected readonly score = signal<number | null>(null);
  protected readonly showGuide = signal(false);
  /** Fácil: guía en lo nuevo o si se pide. Difícil: nunca (ni en lo nuevo). */
  protected readonly guideVisible = computed(() => this.mode() === 'easy' && (this.isNew() || this.showGuide()));

  /** Solo el carácter: si el padre pasa un objeto nuevo con el mismo carácter, no se borra el dibujo. */
  private readonly character = computed(() => this.kanji().character);

  constructor() {
    effect(() => {
      this.character();
      this.strokes.set([]);
      this.score.set(null);
      this.showGuide.set(false);
    });
  }

  protected readings(): string {
    return this.kanji().readings.map((r) => r.kana).join('、');
  }

  protected finish() {
    this.score.set(scoreKanji(this.strokes(), this.kanji().strokes).score);
  }

  protected scoreClass(score: number): string {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-red-600';
  }
}
