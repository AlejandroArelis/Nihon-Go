import { Component, input, output } from '@angular/core';
import { wordKana, type KanjiDetail } from '@nihon-go/shared';
import { SpeakButton } from './speech';

/** Presentación de un kanji nuevo antes de preguntarlo. */
@Component({
  selector: 'app-kanji-intro',
  imports: [SpeakButton],
  template: `
    @let k = kanji();
    <p class="text-center text-sm text-stone-500">Kanji nuevo</p>
    <p class="font-jp text-center text-8xl">{{ k.character }}</p>
    <p class="mt-2 text-center text-2xl font-bold">{{ k.meanings.join(', ') }}</p>
    <dl class="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
      @for (r of k.readings; track r.kana + r.type) {
        <dt class="text-sm text-stone-500">{{ r.type === 'on' ? "On'yomi" : "Kun'yomi" }}</dt>
        <dd><span class="font-jp text-lg">{{ r.kana }}</span> <span class="text-stone-500">· {{ r.romaji }}</span></dd>
      }
    </dl>
    <ul class="mt-3 space-y-1">
      @for (e of k.examples; track e.word) {
        <li class="flex items-center gap-1">
          <app-speak [text]="kana(e)" />
          <span class="font-jp text-lg">{{ e.word }}</span>
          <span class="font-jp ml-1">
            @for (s of e.segments; track $index) {
              <span [class]="s.kanji === k.character ? 'font-bold text-shu-600' : ''">{{ s.kana }}</span>
            }
          </span>
          <span class="text-sm text-stone-500">· {{ e.meaning }}</span>
        </li>
      }
    </ul>
    <button type="button" class="btn-primary mt-5 w-full" (click)="continue.emit()">Entendido, pregúntame</button>
  `,
})
export class KanjiIntro {
  readonly kanji = input.required<KanjiDetail>();
  readonly continue = output<void>();
  protected readonly kana = wordKana;
}
