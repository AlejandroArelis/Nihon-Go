import { Component, ElementRef, afterNextRender, computed, effect, input, output, signal, viewChild } from '@angular/core';
import { RomajiInfo } from '../study/romaji-info';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faVolumeHigh } from '../study/icons';
import { FormsModule } from '@angular/forms';
import { checkKanaTyped, type KanaQuestion, type QuizMode } from '@nihon-go/shared';
import { SpeakButton, canSpeak, speakJapanese } from '../study/speech';

/**
 * Pregunta de kana.
 * - reading: ves el kana y respondes su romaji (fácil: opciones; difícil: tecleas).
 * - word: lees una palabra escrita con kana ya aprendidos.
 * - sound: oyes el sonido (y en fácil ves el romaji) y eliges el kana.
 */
@Component({
  selector: 'app-kana-quiz-card',
  imports: [FormsModule, SpeakButton, FaIconComponent, RomajiInfo],
  template: `
    @let q = question();
    <p class="text-center text-sm text-stone-500">{{ promptText() }}</p>

    @switch (q.kind) {
      @case ('sound') {
        <div class="mt-3 flex flex-col items-center gap-2">
          @if (showRomaji()) {
            <p class="text-5xl font-bold tracking-wide">{{ q.kana.romaji }}</p>
          }
          @if (speakAvailable) {
            <button type="button" class="btn-secondary" (click)="play()"><fa-icon [icon]="speaker" /> Escuchar</button>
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

    @if (typed()) {
      <form class="mt-5" (ngSubmit)="check()">
        <label class="block text-sm font-medium" for="kana-input">Lectura en romaji</label>
        <app-romaji-info [compact]="true" />
        <input
          #answerInput
          id="kana-input"
          name="answer"
          [(ngModel)]="text"
          [disabled]="checked()"
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          class="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-lg"
        />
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

    @if (checked()) {
      <div class="mt-5 rounded-xl p-4" [class]="correct() ? 'bg-emerald-50' : 'bg-red-50'" role="status">
        <p class="font-bold" [class]="correct() ? 'text-emerald-700' : 'text-red-700'">
          {{ correct() ? '¡Correcto!' : 'No es correcto' }}
          @if (!correct()) {
            <span class="font-normal">· la respuesta es <span [class.font-jp]="q.kind === 'sound'">{{ q.answer }}</span></span>
          }
        </p>
        <p class="mt-2 flex items-center gap-2">
          <span class="font-jp text-2xl">{{ q.word?.word ?? q.kana.character }}</span>
          <span class="text-stone-600">{{ q.word?.romaji ?? q.kana.romaji }}</span>
          <app-speak [text]="q.audio" />
        </p>
        @if (q.word) {
          <p class="text-stone-700">{{ q.word.meaning }}</p>
        }
      </div>
      <button #continueButton type="button" class="btn-primary mt-4 w-full" (click)="answered.emit(correct())">Continuar</button>
    }
  `,
})
export class KanaQuizCard {
  protected readonly speaker = faVolumeHigh;
  readonly question = input.required<KanaQuestion>();
  readonly mode = input<QuizMode>('easy');
  readonly answered = output<boolean>();

  protected readonly speakAvailable = canSpeak();
  protected text = '';
  protected readonly chosen = signal<string | null>(null);
  protected readonly checked = signal(false);
  protected readonly correct = signal(false);

  private readonly answerInput = viewChild<ElementRef<HTMLInputElement>>('answerInput');
  private readonly continueButton = viewChild<ElementRef<HTMLButtonElement>>('continueButton');

  /** En difícil, lectura y palabra se teclean; el sonido siempre es con opciones. */
  protected readonly typed = computed(() => this.mode() === 'hard' && this.question().kind !== 'sound');
  /** En difícil el sonido va sin romaji (solo audio), salvo que el navegador no tenga voz. */
  protected readonly showRomaji = computed(() => this.mode() === 'easy' || !this.speakAvailable || this.checked());

  protected readonly promptText = computed(() => {
    const q = this.question();
    if (q.kind === 'word') return '¿Cómo se lee esta palabra?';
    if (q.kind === 'reading') return '¿Cómo se lee este kana?';
    return this.showRomaji() && this.mode() === 'easy' ? '¿Qué kana suena así?' : 'Escucha: ¿qué kana suena así?';
  });

  constructor() {
    effect(() => {
      const q = this.question();
      this.text = '';
      this.chosen.set(null);
      this.checked.set(false);
      this.correct.set(false);
      setTimeout(() => {
        this.answerInput()?.nativeElement.focus();
        if (q.kind === 'sound') this.play();
      });
    });
    afterNextRender(() => this.answerInput()?.nativeElement.focus());
  }

  protected play() {
    speakJapanese(this.question().audio);
  }

  protected choose(option: string) {
    if (this.checked()) return;
    this.chosen.set(option);
    this.finish(option === this.question().answer);
  }

  protected check() {
    if (this.checked() || !this.text.trim()) return;
    this.finish(checkKanaTyped(this.question(), this.text));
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
