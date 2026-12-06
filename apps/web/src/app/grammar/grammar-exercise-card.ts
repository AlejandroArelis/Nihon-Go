import { Component, ElementRef, computed, effect, inject, input, output, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  checkGrammarTiles,
  checkGrammarTyped,
  dictationRating,
  DICTATION_PASS,
  GRAMMAR_PIECE_INFO,
  fillAnswers,
  grammarPieceChange,
  grammarWords,
  hasLatin,
  normalizeJapanese,
  scoreGrammarDictation,
  type DictationScore,
  type GrammarExercise,
  type GrammarPoint,
  type GrammarSentence,
  type QuizMode,
  type Ruby,
} from '@nihon-go/shared';
import { DictationMarks, answerFrom, feedbackClass, feedbackTitle, type QuizAnswer } from '../study/dictation-marks';
import { Furigana } from '../study/furigana';
import { faBookOpen, faVolumeHigh } from '../study/icons';
import { PronounceCard, type PronounceTarget } from '../study/pronounce-card';
import { AudioPlayer, SpeakButton } from '../study/speech';
import { GRAMMAR_VOCAB, PIECE_OWNER, withoutPunctuation } from './grammar-data';
import { GrammarWords, type OtherPiece } from './grammar-words';

const PROMPT: Record<GrammarExercise['kind'], string> = {
  fill: 'Completa la oración',
  choose: '¿Cuál es la oración correcta?',
  listen: 'Escucha',
  build: 'Arma la oración en japonés',
  transform: 'Transforma la oración',
  pronounce: 'Dilo en voz alta',
};

/** Una opción para elegir: texto plano (traducción, partícula) u oración con furigana. */
interface Option {
  key: string;
  label?: string;
  segments?: Ruby[];
}

/** Para qué sirve una pieza: la correcta y, si te equivocaste, la que elegiste. */
interface PieceNote {
  piece: string;
  info: string;
  chosen: boolean;
  /** El punto que la enseña, si no es el que repasas. */
  point?: GrammarPoint;
}

/**
 * Un ejercicio de gramática. `answered` emite el resultado al continuar (el dictado se puntúa
 * por letras: 100% = Bien, >=80% = Difícil), o null si se salta (solo en pronunciación).
 */
@Component({
  selector: 'app-grammar-exercise-card',
  imports: [FormsModule, RouterLink, FaIconComponent, Furigana, SpeakButton, PronounceCard, DictationMarks, GrammarWords],
  template: `
    @let ex = exercise();
    @if (ex.kind === 'pronounce') {
      <app-pronounce-card [target]="pronounceTarget()!" (done)="answered.emit($event === null ? null : answerFrom($event))" />
    } @else {
      <p class="text-center text-sm text-stone-500">{{ prompt[ex.kind] }}</p>
      @if (ex.kind !== 'listen' || checked()) {
        <div class="mt-1 text-center">
          <button type="button" class="inline-flex items-center gap-1 text-sm text-shu-600 hover:underline" [attr.aria-expanded]="showWords()" (click)="showWords.set(!showWords())">
            <fa-icon [icon]="book" /> {{ showWords() ? 'Ocultar palabras' : 'Palabras' }}
          </button>
        </div>
        @if (showWords()) {
          <div class="mt-2 rounded-xl bg-stone-50 p-3 text-left">
            <app-grammar-words [words]="words()" [pieces]="otherPieces()" />
          </div>
        }
      }

      @switch (ex.kind) {
        @case ('fill') {
          <p class="mt-3 text-center text-3xl leading-relaxed">
            <app-furigana [segments]="blank().before" />
            <span class="mx-1 inline-block min-w-[2em] rounded-lg border-2 border-dashed border-shu-500 bg-orange-50 px-2 font-jp text-shu-600">{{ checked() ? correctKey() : '?' }}</span>
            <app-furigana [segments]="blank().after" />
          </p>
          <p class="mt-1 text-center text-stone-600">{{ ex.sentence.translation }}</p>
        }
        @case ('choose') {
          <p class="mt-3 text-center text-2xl font-medium text-stone-800">{{ ex.sentence.translation }}</p>
        }
        @case ('listen') {
          <div class="mt-3 flex justify-center">
            <button type="button" class="btn-secondary px-6 py-3 text-lg" [class.ring-2]="playing()" [class.ring-orange-300]="playing()" (click)="play()">
              <fa-icon [icon]="speaker" [animation]="playing() ? 'beat' : undefined" /> {{ playing() ? 'Reproduciendo…' : 'Escuchar' }}
            </button>
          </div>
        }
        @case ('build') {
          <p class="mt-2 text-center text-xl text-stone-800">{{ ex.sentence.translation }}</p>
          <div class="mt-4 flex min-h-[3.5rem] flex-wrap items-center justify-center gap-2 rounded-xl border-2 border-dashed border-stone-300 p-2">
            @for (i of picked(); track $index) {
              <button type="button" class="rounded-lg border border-shu-500 bg-orange-50 px-3 py-1 text-xl" [disabled]="checked()" (click)="unpick($index)">
                <app-furigana [segments]="ex.pool[i].segments" />
              </button>
            } @empty {
              <span class="text-sm text-stone-400">Toca las fichas en orden{{ ex.pool.length > ex.tiles.length ? ' (sobra alguna)' : '' }}</span>
            }
          </div>
          <div class="mt-3 flex flex-wrap justify-center gap-2">
            @for (t of ex.pool; track $index) {
              @if (!picked().includes($index)) {
                <button type="button" class="rounded-lg border border-stone-300 bg-white px-3 py-1 text-xl hover:border-shu-500" [disabled]="checked()" (click)="pick($index)">
                  <app-furigana [segments]="t.segments" />
                </button>
              }
            }
          </div>
          @if (!checked()) {
            <button type="button" class="btn-primary mt-4 w-full" [disabled]="picked().length < 2" (click)="checkBuild()">Comprobar</button>
          }
        }
        @case ('transform') {
          <div class="mt-3 flex flex-wrap items-center justify-center gap-1 text-2xl">
            <app-furigana [segments]="ex.sentence.segments" />
            <app-speak [text]="ex.sentence.text" />
          </div>
          <p class="text-center text-stone-600">{{ ex.sentence.translation }}</p>
          <p class="mx-auto mt-3 w-fit rounded-full bg-orange-100 px-4 py-1 text-center font-bold text-shu-700">{{ ex.transform.label }}</p>
          @if (ex.typed) {
            <p class="mt-3 text-center text-2xl leading-relaxed">
              <app-furigana [segments]="blank().before" />
              <span class="mx-1 inline-block min-w-[2em] rounded-lg border-2 border-dashed border-shu-500 bg-orange-50 px-2 font-jp text-shu-600">{{ checked() ? correctKey() : '?' }}</span>
              <app-furigana [segments]="blank().after" />
            </p>
          }
        }
      }

      <!-- Respuesta con opciones o tecleada -->
      @if (ex.kind !== 'build') {
        @if (typed()) {
          <form class="mt-5" (ngSubmit)="checkTyped()">
            <label class="block text-sm font-medium" for="grammar-input">{{ inputLabel() }}</label>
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
            @for (o of options(); track o.key) {
              <button
                type="button"
                class="rounded-xl border-2 px-3 py-3 transition disabled:cursor-default"
                [class]="optionClass(o.key)"
                [class.font-jp]="!o.label"
                [class.text-center]="ex.kind === 'fill'"
                [class.text-left]="ex.kind !== 'fill'"
                [class.text-2xl]="ex.kind === 'fill'"
                [class.text-xl]="!!o.segments"
                [disabled]="checked()"
                (click)="choose(o.key)"
              >
                @if (o.segments) {
                  <app-furigana [segments]="o.segments" />
                } @else {
                  {{ o.label ?? o.key }}
                }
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
            @if (ex.kind === 'transform') {
              <p class="text-stone-700">{{ ex.transform.label }} de: {{ ex.sentence.translation }}</p>
            } @else {
              <p class="text-stone-700">{{ s.translation }}</p>
            }
          }
          @if (notes().length) {
            <ul class="mt-3 space-y-1 border-t border-black/10 pt-2 text-sm text-stone-700">
              @for (n of notes(); track n.piece) {
                <li>
                  <span class="font-jp text-base font-bold" [class]="n.chosen ? 'text-red-700' : 'text-emerald-700'">{{ n.piece }}</span>
                  @if (n.chosen) {
                    <span class="text-red-700"> (tu respuesta)</span>
                  }
                  {{ n.info }}
                  @if (n.point) {
                    <a class="whitespace-nowrap text-shu-600 underline" [routerLink]="['/n5/gramatica', n.point.id]">Ver «{{ n.point.title }}»</a>
                  }
                </li>
              }
            </ul>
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
  /** Piezas de gramática que ya conoces; las demás de la oración se enlazan a su punto. */
  readonly known = input<ReadonlySet<string> | undefined>(undefined);
  readonly answered = output<QuizAnswer | null>();

  protected readonly prompt = PROMPT;
  protected readonly speaker = faVolumeHigh;
  protected readonly book = faBookOpen;
  /** Panel de palabras (no cuenta como error). */
  protected readonly showWords = signal(false);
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
  /** Fichas elegidas (índices de `pool`). */
  protected readonly picked = signal<number[]>([]);
  protected readonly needsKana = signal(false);

  private readonly answerInput = viewChild<ElementRef<HTMLInputElement>>('answerInput');
  private readonly continueButton = viewChild<ElementRef<HTMLButtonElement>>('continueButton');

  /** La oración que se muestra y se oye al responder (en «transformar», la transformada). */
  protected readonly sentence = computed<GrammarSentence>(() => {
    const ex = this.exercise();
    return ex.kind === 'transform' ? ex.transform.result : ex.sentence;
  });

  /** Oración con hueco: en «completar» el slot preguntado; en «transformar» la pieza nueva. */
  protected readonly blank = computed(() => {
    const ex = this.exercise();
    const [segments, slot] = ex.kind === 'fill' ? [ex.sentence.segments, ex.slot] : ex.kind === 'transform' ? [ex.transform.result.segments, ex.transform.slot] : [[], 0];
    return { before: segments.slice(0, slot), after: segments.slice(slot + 1) };
  });

  protected readonly typed = computed(() => {
    const ex = this.exercise();
    return (ex.kind === 'fill' || ex.kind === 'listen' || ex.kind === 'transform') && ex.typed;
  });

  protected readonly inputLabel = computed(() => {
    const kind = this.exercise().kind;
    if (kind === 'listen') return 'Escribe lo que oíste (teclado japonés, en kana o kanji)';
    if (kind === 'transform') return 'Escribe la parte que cambia, en kana';
    return 'Escribe la respuesta en kana';
  });

  protected readonly options = computed<Option[]>(() => {
    const ex = this.exercise();
    if (ex.kind === 'fill') return ex.options.map((key) => ({ key }));
    if (ex.kind === 'listen') return ex.options.map((key) => ({ key, label: key }));
    if (ex.kind === 'choose' || ex.kind === 'transform') return ex.options.map((s) => ({ key: s.text, segments: s.segments }));
    return [];
  });

  /** La opción correcta (o la pieza que va en el hueco). */
  protected readonly correctKey = computed(() => {
    const ex = this.exercise();
    if (ex.kind === 'fill') return ex.sentence.segments[ex.slot].text;
    if (ex.kind === 'listen') return ex.sentence.translation;
    if (ex.kind === 'choose') return ex.sentence.text;
    if (ex.kind === 'transform') return ex.typed ? ex.transform.result.segments[ex.transform.slot].text : ex.transform.result.text;
    return '';
  });

  /** Explicación de las piezas en juego al responder (la elegida por error y la correcta). */
  protected readonly notes = computed<PieceNote[]>(() => {
    const r = this.result();
    if (!r) return [];
    const ex = this.exercise();
    const out: PieceNote[] = [];
    const add = (piece: string | null | undefined, chosen: boolean) => {
      const info = piece ? GRAMMAR_PIECE_INFO[piece] : undefined;
      const owner = piece ? PIECE_OWNER.get(piece) : undefined;
      const point = owner && owner.id !== ex.point ? owner : undefined;
      if (piece && info && !out.some((n) => n.piece === piece)) out.push({ piece, info, chosen, point });
    };
    const typed = normalizeJapanese(this.text).replace(/です$/, '');
    const chosenSentence = (options: GrammarSentence[]) => options.find((o) => o.text === this.chosen());
    switch (ex.kind) {
      case 'fill':
        if (!r.correct) add(ex.typed ? typed : this.chosen(), true);
        add(ex.sentence.segments[ex.slot].text, false);
        break;
      case 'choose': {
        const other = r.correct ? undefined : chosenSentence(ex.options);
        const change = other && grammarPieceChange(ex.sentence, other);
        if (change) {
          add(change.chosen, true);
          add(change.correct, false);
        }
        break;
      }
      case 'transform': {
        if (!r.correct) {
          const other = ex.typed ? undefined : chosenSentence(ex.options);
          const change = other && grammarPieceChange(ex.transform.result, other);
          add(ex.typed ? typed : change?.chosen, true);
        }
        add(ex.transform.result.segments[ex.transform.slot].text, false);
        break;
      }
      case 'build':
        if (!r.correct)
          for (const i of this.picked()) {
            const t = ex.pool[i];
            if (!t.instead) continue;
            add(t.segments[t.segments.length - 1].text, true);
            add(t.instead, false);
          }
        break;
    }
    return out;
  });

  /** Palabras de la oración con su significado. */
  protected readonly words = computed(() => grammarWords(this.exercise().sentence.text, GRAMMAR_VOCAB));

  /** Piezas de la oración que son de puntos que aún no estudias, con enlace a su punto. */
  protected readonly otherPieces = computed<OtherPiece[]>(() => {
    const known = this.known();
    if (!known) return [];
    const pieces = new Set(this.exercise().sentence.segments.filter((s) => s.slot && !known.has(s.text)).map((s) => s.text));
    return [...pieces].flatMap((piece) => {
      const point = PIECE_OWNER.get(piece);
      const info = GRAMMAR_PIECE_INFO[piece];
      return point && info ? [{ piece, info, point }] : [];
    });
  });

  protected readonly pronounceTarget = computed<PronounceTarget | null>(() => {
    const ex = this.exercise();
    if (ex.kind !== 'pronounce') return null;
    const s = ex.sentence;
    return { text: s.text, segments: s.segments, reading: withoutPunctuation(s.kana), audio: s.text, meaning: s.translation };
  });

  protected readonly playing = computed(() => this.player.playing() === this.sentence().text);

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
      this.showWords.set(false);
      setTimeout(() => {
        this.answerInput()?.nativeElement.focus();
        if (ex.kind === 'listen') this.play();
      });
    });
  }

  protected play() {
    this.player.play(this.sentence().text);
  }

  protected choose(key: string) {
    if (this.checked()) return;
    this.chosen.set(key);
    this.finish(answerFrom(key === this.correctKey()));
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
    const answers = ex.kind === 'fill' ? fillAnswers(ex) : ex.kind === 'transform' ? ex.transform.answers : [];
    this.finish(answerFrom(checkGrammarTyped(answers, this.text)));
  }

  protected pick(i: number) {
    this.picked.update((p) => [...p, i]);
  }

  protected unpick(position: number) {
    this.picked.update((p) => p.filter((_, j) => j !== position));
  }

  protected checkBuild() {
    const ex = this.exercise();
    if (ex.kind !== 'build') return;
    this.finish(answerFrom(checkGrammarTiles(ex.tiles, this.picked().map((i) => ex.pool[i].text))));
  }

  protected optionClass(key: string): string {
    if (!this.checked()) return 'border-stone-200 bg-white hover:border-shu-500';
    if (key === this.correctKey()) return 'border-emerald-500 bg-emerald-50 text-emerald-800';
    if (key === this.chosen()) return 'border-red-400 bg-red-50 text-red-700';
    return 'border-stone-200 bg-white text-stone-400';
  }

  private finish(answer: QuizAnswer) {
    this.result.set(answer);
    this.checked.set(true);
    // Al responder, se oye la oración completa (refuerza la escucha).
    if (this.exercise().kind !== 'listen') this.play();
    setTimeout(() => this.continueButton()?.nativeElement.focus());
  }
}
