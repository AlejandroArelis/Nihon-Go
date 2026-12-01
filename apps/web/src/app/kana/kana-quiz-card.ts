import { Component, ElementRef, afterNextRender, computed, effect, inject, input, output, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  DICTATION_PASS,
  checkKanaTyped,
  dictationRating,
  isKana,
  scoreDictation,
  type DictationScore,
  type KanaQuestion,
  type QuizMode,
} from '@nihon-go/shared';
import { DictationMarks, answerFrom, feedbackClass, feedbackTitle, type QuizAnswer } from '../study/dictation-marks';
import { faVolumeHigh } from '../study/icons';
import { AudioPlayer, SpeakButton, canSpeak } from '../study/speech';
import { SCRIPT_LABEL } from './kana-data';

/**
 * Pregunta de kana.
 * - reading: ves el kana y eliges su romaji.
 * - word: lees una palabra escrita con kana ya aprendidos y eliges su romaji.
 * - sound (fácil): ves el romaji, oyes el sonido y eliges el kana.
 * - dictation (difícil): solo oyes el sonido (kana o palabra) y lo escribes con teclado japonés.
 */
@Component({
  selector: 'app-kana-quiz-card',
  imports: [FormsModule, SpeakButton, FaIconComponent, DictationMarks],
  template: `
    @let q = question();
    <p class="text-center text-sm text-stone-500">{{ promptText() }}</p>

    @switch (q.kind) {
      @case ('sound') {
        <div class="mt-3 flex flex-col items-center gap-2">
          <p class="text-5xl font-bold tracking-wide">{{ q.kana.romaji }}</p>
          @if (speakAvailable) {
            <button type="button" class="btn-secondary" [class.ring-2]="playing()" [class.ring-orange-300]="playing()" (click)="play()">
              <fa-icon [icon]="speaker" [animation]="playing() ? 'beat' : undefined" /> {{ playing() ? 'Reproduciendo…' : 'Escuchar' }}
            </button>
          }
        </div>
      }
      @case ('dictation') {
        <div class="mt-3 flex flex-col items-center gap-2">
          @if (speakAvailable) {
            <button type="button" class="btn-secondary px-6 py-3 text-lg" [class.ring-2]="playing()" [class.ring-orange-300]="playing()" (click)="play()">
              <fa-icon [icon]="speaker" [animation]="playing() ? 'beat' : undefined" /> {{ playing() ? 'Reproduciendo…' : 'Escuchar' }}
            </button>
          } @else {
            <!-- Sin voz en el navegador no hay dictado posible: se muestra el romaji. -->
            <p class="text-5xl font-bold tracking-wide">{{ q.word?.romaji ?? q.kana.romaji }}</p>
            <p class="text-xs text-stone-500">Tu navegador no tiene voz en japonés; se muestra el romaji.</p>
          }
        </div>
      }
      @default {
        <div class="mt-3 flex items-center justify-center gap-1">
          <p class="font-jp text-center" [class]="q.kind === 'word' ? 'text-6xl' : 'text-8xl'">{{ q.word?.word ?? q.kana.character }}</p>
          @if (checked()) {
            <app-speak [text]="q.audio" />
          }
        </div>
      }
    }

    @if (q.kind === 'dictation') {
      <form class="mt-5" (ngSubmit)="check()">
        <label class="block text-sm font-medium" for="kana-input">Escribe en {{ scriptLabel() }} con el teclado japonés</label>
        <p class="mt-1 text-xs text-stone-500">
          @if (q.kana.script === 'katakana') {
            Para katakana: <kbd>F7</kbd> en Windows o <kbd>Ctrl</kbd>+<kbd>K</kbd> en Mac antes de <kbd>Enter</kbd>.
          }
          Para <span class="font-jp">っ</span> repite la consonante (<code>tte</code> → <span class="font-jp">って</span>).
        </p>
        <input
          #answerInput
          id="kana-input"
          name="answer"
          [(ngModel)]="text"
          [disabled]="checked()"
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          class="font-jp mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-2xl"
        />
        @if (needsKana()) {
          <p class="mt-1 text-xs text-red-700" role="alert">Escribe en kana con el teclado japonés, no en letras latinas.</p>
        }
        @if (!checked()) {
          <button type="submit" class="btn-primary mt-3 w-full" [disabled]="!text.trim()">Comprobar</button>
        }
      </form>
    } @else {
      <div class="mt-5 grid gap-2" [class]="q.kind === 'sound' ? 'grid-cols-4' : 'grid-cols-2'">
        @for (o of q.options; track o) {
          <button
            type="button"
            class="rounded-xl border-2 px-2 py-3 transition disabled:cursor-default"
            [class]="optionClass(o)"
            [class.font-jp]="q.kind === 'sound'"
            [class.text-4xl]="q.kind === 'sound'"
            [class.text-xl]="q.kind !== 'sound'"
            [disabled]="checked()"
            (click)="choose(o)"
          >
            {{ o }}
          </button>
        }
      </div>
    }

    @if (result(); as r) {
      <div class="mt-5 rounded-xl p-4" [class]="feedbackClass(r).box" role="status">
        <p class="font-bold" [class]="feedbackClass(r).title">
          {{ feedbackTitle(r) }}
          @if (r.rating < 3) {
            <span class="font-normal">· la respuesta es <span [class.font-jp]="q.kind === 'sound' || q.kind === 'dictation'">{{ q.answer }}</span></span>
          }
        </p>
        @if (dictation(); as d) {
          @if (d.score < 100 && d.marks.length > 1) {
            <app-dictation-marks [result]="d" />
          }
        }
        <p class="mt-2 flex items-center gap-2">
          <span class="font-jp text-2xl">{{ q.word?.word ?? q.kana.character }}</span>
          <span class="text-stone-600">{{ q.word?.romaji ?? q.kana.romaji }}</span>
          <app-speak [text]="q.audio" />
        </p>
        @if (q.word) {
          <p class="text-stone-700">{{ q.word.meaning }}</p>
        }
      </div>
      <button #continueButton type="button" class="btn-primary mt-4 w-full" (click)="answered.emit(r)">Continuar</button>
    }
  `,
})
export class KanaQuizCard {
  protected readonly speaker = faVolumeHigh;
  readonly question = input.required<KanaQuestion>();
  readonly mode = input<QuizMode>('easy');
  readonly answered = output<QuizAnswer>();

  protected readonly speakAvailable = canSpeak();
  private readonly player = inject(AudioPlayer);
  /** El audio de esta pregunta está sonando. */
  protected readonly playing = computed(() => this.player.playing() === this.question().audio);
  protected text = '';
  protected readonly chosen = signal<string | null>(null);
  protected readonly checked = signal(false);
  protected readonly result = signal<QuizAnswer | null>(null);
  /** Puntaje por letras del dictado de una palabra. */
  protected readonly dictation = signal<DictationScore | null>(null);
  protected readonly feedbackTitle = feedbackTitle;
  protected readonly feedbackClass = feedbackClass;
  protected readonly needsKana = signal(false);

  private readonly answerInput = viewChild<ElementRef<HTMLInputElement>>('answerInput');
  private readonly continueButton = viewChild<ElementRef<HTMLButtonElement>>('continueButton');

  protected readonly scriptLabel = computed(() => SCRIPT_LABEL[this.question().kana.script].toLowerCase());

  protected readonly promptText = computed(() => {
    const q = this.question();
    if (q.kind === 'word') return '¿Cómo se lee esta palabra?';
    if (q.kind === 'reading') return '¿Cómo se lee este kana?';
    if (q.kind === 'dictation') return q.word ? 'Escucha y escribe la palabra' : 'Escucha y escribe el kana';
    return '¿Qué kana suena así?';
  });

  constructor() {
    effect(() => {
      const q = this.question();
      this.text = '';
      this.needsKana.set(false);
      this.chosen.set(null);
      this.checked.set(false);
      this.result.set(null);
      this.dictation.set(null);
      setTimeout(() => {
        this.answerInput()?.nativeElement.focus();
        if (q.kind === 'sound' || q.kind === 'dictation') this.play();
      });
    });
    afterNextRender(() => this.answerInput()?.nativeElement.focus());
  }

  protected play() {
    this.player.play(this.question().audio);
  }

  protected choose(option: string) {
    if (this.checked()) return;
    this.chosen.set(option);
    this.finish(answerFrom(option === this.question().answer));
  }

  protected check() {
    if (this.checked() || !this.text.trim()) return;
    if (!isKana(this.text.replace(/\s/g, ''))) {
      this.needsKana.set(true);
      return;
    }
    this.needsKana.set(false);
    const q = this.question();
    if (q.kind === 'dictation') {
      // Se puntúa por letras (en el silabario correcto): 100% = Bien, >=80% = Difícil.
      const d = scoreDictation(q.answer, this.text.replace(/\s/g, ''));
      this.dictation.set(d);
      this.finish({ correct: d.score >= DICTATION_PASS, rating: dictationRating(d.score), score: d.score });
      return;
    }
    this.finish(answerFrom(checkKanaTyped(q, this.text)));
  }

  protected optionClass(o: string): string {
    if (!this.checked()) return 'border-stone-200 bg-white hover:border-shu-500';
    if (o === this.question().answer) return 'border-emerald-500 bg-emerald-50 text-emerald-800';
    if (o === this.chosen()) return 'border-red-400 bg-red-50 text-red-700';
    return 'border-stone-200 bg-white text-stone-400';
  }

  private finish(answer: QuizAnswer) {
    this.result.set(answer);
    this.checked.set(true);
    setTimeout(() => this.continueButton()?.nativeElement.focus());
  }
}
