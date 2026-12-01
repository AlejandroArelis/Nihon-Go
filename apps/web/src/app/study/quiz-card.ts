import { Component, ElementRef, afterNextRender, computed, effect, input, output, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  checkTyped,
  isKana,
  isTyped,
  wordKana,
  type QuizMode,
  type QuizQuestion,
} from '@nihon-go/shared';
import { SpeakButton } from './speech';

const PROMPT = {
  reading: '¿Cómo se lee el kanji marcado?',
  meaning: '¿Qué significa esta palabra?',
  kanji: '¿Qué kanji falta?',
} as const;

/**
 * Una pregunta de quiz. En modo fácil se elige una opción; en difícil se teclea (salvo el
 * quiz inverso, que siempre es con opciones). Emite `answered` con el resultado al continuar.
 */
@Component({
  selector: 'app-quiz-card',
  imports: [FormsModule, SpeakButton],
  template: `
    @let q = question();
    <p class="text-center text-sm text-stone-500">{{ prompt[q.kind] }}</p>

    <!-- Palabra. Sin subrayados ni guiones: en kanji de líneas (一, 二, 三) parecen un trazo más. -->
    <div class="mt-3 flex items-center justify-center gap-1">
      <p class="font-jp flex items-center justify-center gap-0.5 text-6xl leading-none">
        @for (s of q.example.segments; track $index) {
          @if (q.kind === 'kanji' && s.kanji === q.kanji && !checked()) {
            <!-- Hueco del quiz inverso: recuadro punteado del tamaño de un kanji -->
            <span
              class="inline-flex h-[1.1em] w-[1.1em] items-center justify-center rounded-lg border-2 border-dashed border-shu-500 bg-orange-50"
              aria-label="kanji que falta"
              ><span class="font-sans text-[0.5em] font-bold text-shu-600">?</span></span
            >
          } @else if (q.kind === 'reading' && $index === q.segmentIndex) {
            <!-- Kanji que se pregunta: en color sobre un recuadro suave -->
            <span class="rounded-lg bg-orange-100 px-1 py-1 text-shu-600 ring-2 ring-orange-200">{{ s.kanji ?? s.kana }}</span>
          } @else {
            <span class="py-1">{{ s.kanji ?? s.kana }}</span>
          }
        }
      </p>
      @if (q.kind !== 'reading' || checked()) {
        <app-speak [text]="kana()" />
      }
    </div>
    @if (q.kind === 'kanji' || (q.kind === 'meaning' && !checked())) {
      <p class="font-jp mt-1 text-center text-xl text-stone-600">{{ kana() }}</p>
    }
    @if (q.kind === 'kanji' || (q.kind === 'reading' && !checked())) {
      <p class="mt-1 text-center text-stone-600">{{ q.example.meaning }}</p>
    }

    <!-- Respuesta -->
    @if (typed()) {
      <form class="mt-5" (ngSubmit)="check()">
        <label class="block text-sm font-medium" [attr.for]="'quiz-input'">
          {{ q.kind === 'reading' ? 'Lectura en kana (teclado japonés)' : 'Significado en español' }}
        </label>
        @if (q.kind === 'reading') {
          <p class="mt-1 text-xs text-stone-500">Escribe con hiragana, p. ej. <span class="font-jp">ひと</span>. Para <span class="font-jp">っ</span> repite la consonante (<code>yottsu</code> → <span class="font-jp">よっつ</span>).</p>
        }
        <input
          #answerInput
          id="quiz-input"
          name="answer"
          [(ngModel)]="text"
          [disabled]="checked()"
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          class="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-lg"
          [class.font-jp]="q.kind === 'reading'"
        />
        @if (needsKana()) {
          <p class="mt-1 text-xs text-red-700" role="alert">Escribe la lectura en kana con el teclado japonés, no en letras latinas.</p>
        }
        @if (!checked()) {
          <button type="submit" class="btn-primary mt-3 w-full" [disabled]="!text.trim()">Comprobar</button>
        }
      </form>
    } @else {
      <div class="mt-5 grid gap-2" [class]="q.kind === 'kanji' ? 'grid-cols-4' : 'grid-cols-2'">
        @for (o of q.options; track o) {
          <button
            type="button"
            class="rounded-xl border-2 px-2 py-3 transition disabled:cursor-default"
            [class]="optionClass(o)"
            [class.font-jp]="q.kind !== 'meaning'"
            [class.text-2xl]="q.kind === 'reading'"
            [class.text-4xl]="q.kind === 'kanji'"
            [class.text-sm]="q.kind === 'meaning'"
            [disabled]="checked()"
            (click)="choose(o)"
          >
            {{ o }}
          </button>
        }
      </div>
    }

    <!-- Resultado -->
    @if (checked()) {
      <div class="mt-5 rounded-xl p-4" [class]="correct() ? 'bg-emerald-50' : 'bg-red-50'" role="status">
        <p class="font-bold" [class]="correct() ? 'text-emerald-700' : 'text-red-700'">
          {{ correct() ? '¡Correcto!' : 'No es correcto' }}
          @if (!correct()) {
            <span class="font-normal">· la respuesta es <span [class.font-jp]="q.kind !== 'meaning'">{{ q.answer }}</span></span>
          }
        </p>
        <p class="mt-2">
          <span class="font-jp text-lg">{{ q.example.word }}</span>
          <span class="font-jp ml-2">
            @for (s of q.example.segments; track $index) {
              <span [class]="s.kanji === q.kanji ? 'font-bold text-shu-600' : ''">{{ s.kana }}</span>
            }
          </span>
          <span class="ml-2 text-sm text-stone-500">{{ romaji() }}</span>
        </p>
        <p class="text-stone-700">{{ q.example.meaning }}</p>
        @if (!correct() && typed() && q.kind === 'meaning') {
          <button type="button" class="mt-2 text-sm font-medium text-stone-600 underline" (click)="override()">
            Mi respuesta era correcta
          </button>
        }
      </div>
      <button #continueButton type="button" class="btn-primary mt-4 w-full" (click)="answered.emit(correct())">Continuar</button>
    }
  `,
})
export class QuizCard {
  readonly question = input.required<QuizQuestion>();
  readonly mode = input<QuizMode>('easy');
  readonly answered = output<boolean>();

  protected readonly prompt = PROMPT;
  protected text = '';
  protected readonly chosen = signal<string | null>(null);
  protected readonly checked = signal(false);
  protected readonly correct = signal(false);
  /** Se escribió una lectura con letras latinas. */
  protected readonly needsKana = signal(false);

  private readonly answerInput = viewChild<ElementRef<HTMLInputElement>>('answerInput');
  private readonly continueButton = viewChild<ElementRef<HTMLButtonElement>>('continueButton');

  protected readonly typed = computed(() => isTyped(this.question().kind, this.mode()));
  protected readonly kana = computed(() => wordKana(this.question().example));
  protected readonly romaji = computed(() => this.question().example.romaji.replace(/[[\]]/g, ''));

  constructor() {
    // Reiniciar al cambiar de pregunta y enfocar el campo de texto.
    effect(() => {
      this.question();
      this.text = '';
      this.needsKana.set(false);
      this.chosen.set(null);
      this.checked.set(false);
      this.correct.set(false);
      setTimeout(() => this.answerInput()?.nativeElement.focus());
    });
    afterNextRender(() => this.answerInput()?.nativeElement.focus());
  }


  protected choose(option: string) {
    if (this.checked()) return;
    this.chosen.set(option);
    this.finish(option === this.question().answer);
  }

  protected check() {
    if (this.checked() || !this.text.trim()) return;
    // En difícil, la lectura se escribe en kana: el romaji no se califica, se pide corregir.
    if (this.question().kind === 'reading' && !isKana(this.text.trim().replace(/\s/g, ''))) {
      this.needsKana.set(true);
      return;
    }
    this.needsKana.set(false);
    this.finish(checkTyped(this.question(), this.text));
  }

  protected override() {
    this.correct.set(true);
  }

  protected optionClass(o: string): string {
    if (!this.checked()) return 'border-stone-200 bg-white hover:border-shu-500';
    if (o === this.question().answer) return 'border-emerald-500 bg-emerald-50 text-emerald-800';
    if (o === this.chosen()) return 'border-red-400 bg-red-50 text-red-700';
    return 'border-stone-200 bg-white text-stone-400';
  }

  private finish(ok: boolean) {
    this.correct.set(ok);
    this.checked.set(true);
    setTimeout(() => this.continueButton()?.nativeElement.focus());
  }
}
