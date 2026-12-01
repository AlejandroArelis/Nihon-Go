import { Component, input, output, signal } from '@angular/core';
import { PronounceButton } from './pronounce-button';
import { PASS_SCORE, type PronunciationResult } from './pronunciation';
import { SpeakButton } from './speech';
import { Furigana } from './furigana';
import type { Ruby } from '@nihon-go/shared';

export interface PronounceTarget {
  /** Lo que se muestra: palabra con kanji o kana. */
  text: string;
  /** Lectura en kana (referencia para la evaluación). */
  reading: string;
  /** Texto con furigana (oraciones). */
  segments?: Ruby[];
  /** Texto del audio pregrabado, si difiere de `reading` (p. ej. con el 。 final). */
  audio?: string;
  romaji?: string;
  meaning?: string;
}

/**
 * Pregunta de pronunciación (Refuerzo): di en voz alta la palabra o el kana. Cuenta como
 * correcta con PASS_SCORE o más. `done` emite true/false, o null si se salta (sin micrófono).
 */
@Component({
  selector: 'app-pronounce-card',
  imports: [PronounceButton, SpeakButton, Furigana],
  template: `
    @let t = target();
    <p class="text-center text-sm text-stone-500">Dilo en voz alta</p>
    <p class="font-jp mt-2 text-center" [class]="t.text.length > 6 ? 'text-3xl' : 'text-6xl'">
      @if (t.segments) {
        <app-furigana [segments]="t.segments" />
      } @else {
        {{ t.text }}
      }
    </p>
    @if (t.meaning) {
      <p class="mt-1 text-center text-stone-600">{{ t.meaning }}</p>
    }
    <div class="mt-5 flex justify-center">
      <app-pronounce [reading]="t.reading" (assessed)="onResult($event)" />
    </div>
    <p class="mt-2 text-center text-xs text-stone-500">Toca «Pronunciar», di la palabra y espera el puntaje. Se necesita {{ pass }}% o más.</p>

    @if (result(); as r) {
      <div class="mt-5 rounded-xl p-4" [class]="r.passed ? 'bg-emerald-50' : 'bg-red-50'" role="status">
        <p class="font-bold" [class]="r.passed ? 'text-emerald-700' : 'text-red-700'">
          {{ r.passed ? '¡Bien dicho!' : 'Todavía no' }} · {{ r.score }}%
        </p>
        <p class="mt-2 flex items-center gap-2">
          <span class="font-jp text-2xl">{{ t.text }}</span>
          <span class="font-jp text-stone-700">{{ t.reading }}</span>
          @if (t.romaji) {
            <span class="text-sm text-stone-500">{{ t.romaji }}</span>
          }
          <app-speak [text]="t.audio ?? t.reading" />
        </p>
        @if (!r.passed) {
          <p class="mt-1 text-sm text-stone-600">Escucha la pronunciación con el altavoz y vuelve a intentarlo, o continúa.</p>
        }
      </div>
      <button type="button" class="btn-primary mt-4 w-full" (click)="done.emit(r.passed)">Continuar</button>
    } @else {
      <button type="button" class="mt-6 w-full text-center text-sm text-stone-500 underline" (click)="done.emit(null)">
        No puedo hablar ahora (saltar)
      </button>
    }
  `,
})
export class PronounceCard {
  readonly target = input.required<PronounceTarget>();
  readonly done = output<boolean | null>();
  protected readonly pass = PASS_SCORE;
  protected readonly result = signal<PronunciationResult | null>(null);

  protected onResult(r: PronunciationResult) {
    this.result.set(r);
  }
}
