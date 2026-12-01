import { Component, computed, inject, input, signal } from '@angular/core';
import { PronounceButton } from '../study/pronounce-button';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { scoreKanji, type Point } from '@nihon-go/shared';
import { StrokeOrder } from '../kanji/stroke-order';
import { DrawingPad } from '../practice/drawing-pad';
import { StrokeAnimation } from '../practice/stroke-animation';
import { ProgressStore } from '../review/progress-store';
import { faArrowLeft, faPlay } from '../study/icons';
import { SpeakButton } from '../study/speech';
import { KANA_BY_CHAR, KANA_WORDS, SCRIPT_LABEL, isStudied } from './kana-data';

/** /kana/:character: el kana, su sonido, orden de trazos, práctica y palabras de ejemplo. */
@Component({
  selector: 'app-kana-detail',
  imports: [RouterLink, FaIconComponent, StrokeOrder, StrokeAnimation, DrawingPad, SpeakButton, PronounceButton],
  template: `
    <a [routerLink]="backLink()" class="inline-flex items-center gap-1 text-sm text-stone-500 hover:text-shu-600">
      <fa-icon [icon]="back" /> {{ backLabel() }}
    </a>
    @if (kana(); as k) {
      <section class="mt-3 flex items-center gap-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <span class="font-jp text-8xl leading-none">{{ k.character }}</span>
        <div>
          <p class="text-4xl font-bold">{{ k.romaji }}</p>
          <p class="text-sm text-stone-500">
            {{ label[k.script] }}
            @if (k.strokes.length) {
              · {{ k.strokes.length }} {{ k.strokes.length === 1 ? 'trazo' : 'trazos' }}
            }
          </p>
          <app-speak [text]="k.character" />
          <div class="mt-2"><app-pronounce [reading]="k.character" /></div>
        </div>
      </section>
      @if (!studied()) {
        <a [routerLink]="['/kana', k.script, 'repaso']" [queryParams]="{ desde: k.character }" class="btn-primary mt-4 inline-flex items-center gap-1.5">
          <fa-icon [icon]="play" /> Estudiar desde aquí
        </a>
        <p class="mt-1 text-xs text-stone-500">Empieza el repaso con este kana como el siguiente nuevo.</p>
      }

      @if (k.strokes.length) {
        <h2 class="mt-8 mb-3 text-lg font-bold">Orden de trazos</h2>
        <app-stroke-order [strokes]="k.strokes" />

        <h2 class="mt-8 mb-3 text-lg font-bold">Practicar</h2>
        <div class="mx-auto max-w-sm rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
          @if (animating()) {
            <app-stroke-animation [strokes]="k.strokes" />
            <button type="button" class="btn-secondary mt-3 w-full" (click)="animating.set(false)">Dibujar</button>
          } @else {
            <app-drawing-pad [(strokes)]="strokes" [guide]="showGuide() ? k.strokes : []" [disabled]="score() !== null" />
            @if (score() === null) {
              <div class="mt-3 flex flex-wrap items-center gap-2">
                <button type="button" class="btn-secondary" (click)="strokes.update((s) => s.slice(0, -1))" [disabled]="!strokes().length">Deshacer</button>
                <button type="button" class="btn-secondary" (click)="reset()">Borrar</button>
                <button type="button" class="btn-secondary" (click)="animating.set(true)">Animación</button>
                <label class="flex items-center gap-1 text-sm">
                  <input type="checkbox" class="accent-shu-600" [checked]="showGuide()" (change)="showGuide.set(!showGuide())" /> Guía
                </label>
                <button type="button" class="btn-primary ml-auto" (click)="finish()" [disabled]="!strokes().length">Terminar</button>
              </div>
            } @else {
              <p class="mt-3 text-center text-3xl font-bold" [class]="score()! >= 80 ? 'text-emerald-600' : score()! >= 60 ? 'text-amber-600' : 'text-red-600'">
                {{ score() }}%
              </p>
              <button type="button" class="btn-primary mt-3 w-full" (click)="reset()">Intentar de nuevo</button>
            }
          }
        </div>
      } @else {
        <p class="mt-6 text-stone-600">
          Es una combinación: se escribe con <span class="font-jp">{{ k.character.charAt(0) }}</span> y un
          <span class="font-jp">{{ k.character.charAt(1) }}</span> pequeño, y se pronuncia como una sola sílaba.
        </p>
      }

      @if (words().length) {
        <h2 class="mt-8 mb-3 text-lg font-bold">Palabras</h2>
        <ul class="space-y-2">
          @for (w of words(); track w.word) {
            <li class="flex items-center gap-2 rounded-xl border border-stone-200 bg-white p-3 shadow-sm">
              <app-speak [text]="w.word" />
              <app-pronounce [reading]="w.word" [compact]="true" />
              <span class="font-jp text-2xl">{{ w.word }}</span>
              <span class="text-stone-600">{{ w.romaji }}</span>
              <span class="ml-auto text-right text-sm">{{ w.meaning }}</span>
            </li>
          }
        </ul>
      }
    } @else {
      <p class="mt-4 text-stone-500">No se encontró este kana.</p>
    }
  `,
})
export class KanaDetailPage {
  readonly character = input.required<string>();
  protected readonly label = SCRIPT_LABEL;
  protected readonly back = faArrowLeft;
  protected readonly play = faPlay;
  private readonly store = inject(ProgressStore);
  protected readonly studied = computed(() => isStudied(this.store.cards())(this.character()));
  protected readonly kana = computed(() => KANA_BY_CHAR.get(this.character()) ?? null);
  protected readonly backLink = computed(() => ['/kana', this.kana()?.script ?? '']);
  protected readonly backLabel = computed(() => (this.kana() ? SCRIPT_LABEL[this.kana()!.script] : 'Kana'));
  protected readonly words = computed(() => KANA_WORDS.filter((w) => w.units.includes(this.character())));

  protected readonly strokes = signal<Point[][]>([]);
  protected readonly showGuide = signal(true);
  protected readonly animating = signal(false);
  protected readonly score = signal<number | null>(null);

  protected finish() {
    const k = this.kana();
    if (k) this.score.set(scoreKanji(this.strokes(), k.strokes).score);
  }

  protected reset() {
    this.strokes.set([]);
    this.score.set(null);
  }
}
