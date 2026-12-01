import { Component, computed, input, output } from '@angular/core';
import type { KanaInfo } from '@nihon-go/shared';
import { StrokeOrder } from '../kanji/stroke-order';
import { SpeakButton } from '../study/speech';
import { KANA_WORDS, SCRIPT_LABEL } from './kana-data';

/** Presentación de un kana nuevo antes de preguntarlo. */
@Component({
  selector: 'app-kana-intro',
  imports: [SpeakButton, StrokeOrder],
  template: `
    @let k = kana();
    <p class="text-center text-sm text-stone-500">{{ label[k.script] }} nuevo</p>
    <div class="flex items-center justify-center gap-2">
      <p class="font-jp text-8xl">{{ k.character }}</p>
      <app-speak [text]="k.character" />
    </div>
    <p class="mt-1 text-center text-3xl font-bold">{{ k.romaji }}</p>
    <p class="text-center text-xs text-stone-500">romaji: cómo suena, escrito con letras latinas</p>
    @if (k.strokes.length) {
      <div class="mt-4"><app-stroke-order [strokes]="k.strokes" /></div>
    } @else {
      <p class="mt-3 text-center text-sm text-stone-600">
        Se escribe con {{ k.character.charAt(0) }} y un {{ k.character.charAt(1) }} pequeño.
      </p>
    }
    @if (words().length) {
      <ul class="mt-4 space-y-1">
        @for (w of words(); track w.word) {
          <li class="flex items-center gap-2">
            <app-speak [text]="w.word" />
            <span class="font-jp text-lg">{{ w.word }}</span>
            <span class="text-stone-600">{{ w.romaji }}</span>
            <span class="text-sm text-stone-500">· {{ w.meaning }}</span>
          </li>
        }
      </ul>
    }
    <button type="button" class="btn-primary mt-5 w-full" (click)="continue.emit()">Entendido, pregúntame</button>
  `,
})
export class KanaIntro {
  readonly kana = input.required<KanaInfo>();
  readonly continue = output<void>();
  protected readonly label = SCRIPT_LABEL;
  protected readonly words = computed(() => KANA_WORDS.filter((w) => w.units.includes(this.kana().character)).slice(0, 3));
}
