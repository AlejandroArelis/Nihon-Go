import { Component, ElementRef, computed, effect, inject, input, output, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  checkGrammarTyped,
  dictationRating,
  DICTATION_PASS,
  hasLatin,
  scoreGrammarDictation,
  type DictationScore,
  type GrammarExercise,
  type GrammarSentence,
  type QuizMode,
} from '@nihon-go/shared';
import { DictationMarks, answerFrom, feedbackClass, feedbackTitle, type QuizAnswer } from '../study/dictation-marks';
import { Furigana } from '../study/furigana';
import { faVolumeHigh } from '../study/icons';
import { PronounceCard, type PronounceTarget } from '../study/pronounce-card';
import { AudioPlayer, SpeakButton } from '../study/speech';
import { withoutPunctuation } from './grammar-data';

const PROMPT: Record<GrammarExercise['kind'], string> = {
  fill: 'Completa la oración',
  order: 'Ordena la oración',
  translate: '¿Qué significa?',
  listen: 'Escucha',
  pronounce: 'Dilo en voz alta',
};

/**
 * Un ejercicio de gramática. `answered` emite el resultado al continuar (el dictado se puntúa
 * por letras: 100% = Bien, >=80% = Difícil), o null si se salta (solo en pronunciación).
 */
@Component({
  selector: 'app-grammar-exercise-card',
  imports: [FormsModule, FaIconComponent, Furigana, SpeakButton, PronounceCard, DictationMarks],
  template: `
    @let ex = exercise();
    @if (ex.kind === 'pronounce') {
      <app-pronounce-card [target]="pronounceTarget()!" (done)="answered.emit($event === null ? null : answerFrom($event))" />
    } @else {
      <p class="text-center text-sm text-stone-500">{{ prompt[ex.kind] }}</p>

      @switch (ex.kind) {
        @case ('fill') {
          <p class="mt-3 text-center text-3xl">
            <app-furigana [segments]="ex.fill.before" />
            <span class="mx-1 inline-block min-w-[2em] rounded-lg border-2 border-dashed border-shu-500 bg-orange-50 px-2 font-jp text-shu-600">{{ checked() ? ex.fill.answer : '?' }}</span>
            <app-furigana [segments]="ex.fill.after" />
          </p>
          <p class="mt-1 text-center text-stone-600">{{ ex.fill.full.translation }}</p>
          @if (ex.fill.hint) {
            <p class="mt-1 text-center text-xs text-stone-500">Pista: {{ ex.fill.hint }}</p>
          }
        }
        @case ('order') {
          <p class="mt-2 text-center text-stone-700">{{ ex.order.full.translation }}</p>
          <div class="mt-4 flex min-h-[3.5rem] flex-wrap items-center justify-center gap-2 rounded-xl border-2 border-dashed border-stone-300 p-2">
            @for (i of picked(); track $index) {
              <button type="button" class="rounded-lg border border-shu-500 bg-orange-50 px-3 py-1 text-xl" [disabled]="checked()" (click)="unpick($index)">
                <app-furigana [segments]="ex.order.tokens[i].segments" />
              </button>
            } @empty {
              <span class="text-sm text-stone-400">Toca las fichas en orden</span>
            }
          </div>
          <div class="mt-3 flex flex-wrap justify-center gap-2">
            @for (i of ex.shuffled; track i) {
              @if (!picked().includes(i)) {
                <button type="button" class="rounded-lg border border-stone-300 bg-white px-3 py-1 text-xl hover:border-shu-500" [disabled]="checked()" (click)="pick(i)">
                  <app-furigana [segments]="ex.order.tokens[i].segments" />
                </button>
              }
            }
          </div>
          @if (!checked()) {
            <button type="button" class="btn-primary mt-4 w-full" [disabled]="picked().length !== ex.order.tokens.length" (click)="checkOrder()">Comprobar</button>
          }
        }
        @case ('translate') {
          <div class="mt-3 flex items-center justify-center gap-1 text-3xl">
            <app-furigana [segments]="ex.sentence.segments" />
            <app-speak [text]="ex.sentence.text" />
          </div>
        }
        @case ('listen') {
          <div class="mt-3 flex justify-center">
            <button type="button" class="btn-secondary px-6 py-3 text-lg" [class.ring-2]="playing()" [class.ring-orange-300]="playing()" (click)="play()">
              <fa-icon [icon]="speaker" [animation]="playing() ? 'beat' : undefined" /> {{ playing() ? 'Reproduciendo…' : 'Escuchar' }}
            </button>
          </div>
        }
      }

      <!-- Respuesta con opciones o tecleada -->
      @if (ex.kind === 'fill' || ex.kind === 'translate' || ex.kind === 'listen') {
        @if (typed()) {
          <form class="mt-5" (ngSubmit)="checkTyped()">
            <label class="block text-sm font-medium" for="grammar-input">
              {{ ex.kind === 'listen' ? 'Escribe lo que oíste (teclado japonés, en kana o kanji)' : 'Escribe la respuesta en kana' }}
            </label>
            <input
              #answerInput
              id="grammar-input"
              name="answer"
              [(ngModel)]="text"
              [disabled]="checked()"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              class="font-jp mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-xl"
            />
            @if (needsKana()) {
              <p class="mt-1 text-xs text-red-700" role="alert">Escribe con el teclado japonés, no en letras latinas.</p>
            }
            @if (!checked()) {
              <button type="submit" class="btn-primary mt-3 w-full" [disabled]="!text.trim()">Comprobar</button>
            }
          </form>
        } @else {
          <div class="mt-5 grid gap-2" [class]="ex.kind === 'fill' ? 'grid-cols-2' : 'grid-cols-1'">
            @for (o of options(); track o) {
              <button
                type="button"
                class="rounded-xl border-2 px-3 py-3 text-left transition disabled:cursor-default"
                [class]="optionClass(o)"
                [class.font-jp]="ex.kind === 'fill'"
                [class.text-center]="ex.kind === 'fill'"
                [class.text-2xl]="ex.kind === 'fill'"
                [disabled]="checked()"
                (click)="choose(o)"
              >
                {{ o }}
              </button>
            }
          </div>
        }
      }

      @if (result(); as r) {
        <div class="mt-5 rounded-xl p-4" [class]="feedbackClass(r).box" role="status">
          <p class="font-bold" [class]="feedbackClass(r).title">{{ feedbackTitle(r) }}</p>
          @if (dictation(); as d) {
            @if (d.score < 100) {
              <app-dictation-marks [result]="d" />
            }
          }
          @if (sentence(); as s) {
            <p class="mt-2 flex flex-wrap items-center gap-1 text-xl">
              <app-furigana [segments]="s.segments" />
              <app-speak [text]="s.text" />
            </p>
            <p class="text-stone-700">{{ s.translation }}</p>
          }
        </div>
        <button #continueButton type="button" class="btn-primary mt-4 w-full" (click)="answered.emit(r)">Continuar</button>
      }
    }
  `,
})
export class GrammarExerciseCard {
  readonly exercise = input.required<GrammarExercise>();
  readonly mode = input<QuizMode>('easy');
  readonly answered = output<QuizAnswer | null>();

  protected readonly prompt = PROMPT;
  protected readonly speaker = faVolumeHigh;
  private readonly player = inject(AudioPlayer);

  protected text = '';
  protected readonly checked = signal(false);
  protected readonly result = signal<QuizAnswer | null>(null);
  /** Puntaje por letras del dictado (Escuchar en Difícil). */
  protected readonly dictation = signal<DictationScore | null>(null);
  protected readonly feedbackTitle = feedbackTitle;
  protected readonly feedbackClass = feedbackClass;
  protected readonly answerFrom = answerFrom;
  protected readonly chosen = signal<string | null>(null);
  protected readonly picked = signal<number[]>([]);
  protected readonly needsKana = signal(false);

  private readonly answerInput = viewChild<ElementRef<HTMLInputElement>>('answerInput');
  private readonly continueButton = viewChild<ElementRef<HTMLButtonElement>>('continueButton');

  /** La oración completa del ejercicio (para la retroalimentación y el audio). */
  protected readonly sentence = computed<GrammarSentence | null>(() => {
    const ex = this.exercise();
    if (ex.kind === 'fill') return ex.fill.full;
    if (ex.kind === 'order') return ex.order.full;
    return ex.sentence;
  });

  protected readonly typed = computed(() => {
    const ex = this.exercise();
    return (ex.kind === 'fill' || ex.kind === 'listen') && ex.typed;
  });

  protected readonly options = computed(() => {
    const ex = this.exercise();
    if (ex.kind === 'fill') return ex.fill.options;
    if (ex.kind === 'translate' || ex.kind === 'listen') return ex.options;
    return [];
  });

  private readonly answer = computed(() => {
    const ex = this.exercise();
    if (ex.kind === 'fill') return ex.fill.answer;
    if (ex.kind === 'translate') return ex.sentence.translation;
    if (ex.kind === 'listen') return ex.typed ? ex.sentence.kana : ex.sentence.translation;
    return '';
  });

  protected readonly pronounceTarget = computed<PronounceTarget | null>(() => {
    const ex = this.exercise();
    if (ex.kind !== 'pronounce') return null;
    const s = ex.sentence;
    return { text: s.text, segments: s.segments, reading: withoutPunctuation(s.kana), audio: s.text, meaning: s.translation };
  });

  protected readonly playing = computed(() => {
    const s = this.sentence();
    return !!s && this.player.playing() === s.text;
  });

  constructor() {
    effect(() => {
      const ex = this.exercise();
      this.text = '';
      this.checked.set(false);
      this.result.set(null);
      this.dictation.set(null);
      this.chosen.set(null);
      this.picked.set([]);
      this.needsKana.set(false);
      setTimeout(() => {
        this.answerInput()?.nativeElement.focus();
        if (ex.kind === 'listen') this.play();
      });
    });
  }

  protected play() {
    const s = this.sentence();
    if (s) this.player.play(s.text);
  }

  protected choose(o: string) {
    if (this.checked()) return;
    this.chosen.set(o);
    this.finish(answerFrom(o === this.answer()));
  }

  protected checkTyped() {
    if (this.checked() || !this.text.trim()) return;
    if (hasLatin(this.text)) {
      this.needsKana.set(true);
      return;
    }
    this.needsKana.set(false);
    const ex = this.exercise();
    if (ex.kind === 'listen') {
      const d = scoreGrammarDictation(ex.sentence, this.text);
      this.dictation.set(d);
      this.finish({ correct: d.score >= DICTATION_PASS, rating: dictationRating(d.score), score: d.score });
      return;
    }
    this.finish(answerFrom(checkGrammarTyped(this.answer(), this.text)));
  }

  protected pick(i: number) {
    this.picked.update((p) => [...p, i]);
  }

  protected unpick(position: number) {
    this.picked.update((p) => p.filter((_, j) => j !== position));
  }

  protected checkOrder() {
    const ex = this.exercise();
    if (ex.kind !== 'order') return;
    // Correcto si el texto armado coincide (por si hay fichas repetidas).
    const built = this.picked().map((i) => ex.order.tokens[i].text).join('');
    const expected = ex.order.tokens.map((t) => t.text).join('');
    this.finish(answerFrom(built === expected));
  }

  protected optionClass(o: string): string {
    if (!this.checked()) return 'border-stone-200 bg-white hover:border-shu-500';
    if (o === this.answer()) return 'border-emerald-500 bg-emerald-50 text-emerald-800';
    if (o === this.chosen()) return 'border-red-400 bg-red-50 text-red-700';
    return 'border-stone-200 bg-white text-stone-400';
  }

  private finish(answer: QuizAnswer) {
    this.result.set(answer);
    this.checked.set(true);
    const s = this.sentence();
    // Al responder, se oye la oración completa (refuerza la escucha).
    if (s && this.exercise().kind !== 'listen') this.player.play(s.text);
    setTimeout(() => this.continueButton()?.nativeElement.focus());
  }
}
