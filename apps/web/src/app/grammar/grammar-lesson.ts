import { Component, computed, input } from '@angular/core';
import { grammarWords, type GrammarPoint } from '@nihon-go/shared';
import { Furigana } from '../study/furigana';
import { PronounceButton } from '../study/pronounce-button';
import { SpeakButton } from '../study/speech';
import { GRAMMAR_VOCAB, withoutPunctuation } from './grammar-data';
import { GrammarWords } from './grammar-words';

/** Explicación de un punto de gramática: estructura, explicación, notas y ejemplos. */
@Component({
  selector: 'app-grammar-lesson',
  imports: [Furigana, SpeakButton, PronounceButton, GrammarWords],
  template: `
    @let g = point();
    <p class="text-sm text-stone-500">{{ g.meaning }}</p>
    <h2 class="font-jp text-3xl font-bold">{{ g.title }}</h2>
    <p class="font-jp mt-3 inline-block rounded-lg bg-stone-100 px-3 py-1.5 text-lg">{{ g.pattern }}</p>

    <div class="mt-4 space-y-2 text-stone-800">
      @for (p of g.explanation; track $index) {
        <p><app-furigana [segments]="p" /></p>
      }
    </div>
    @if (g.notes.length) {
      <ul class="mt-3 list-disc space-y-1 pl-5 text-sm text-stone-600">
        @for (n of g.notes; track $index) {
          <li><app-furigana [segments]="n" /></li>
        }
      </ul>
    }

    <h3 class="mt-6 mb-2 font-bold">Ejemplos</h3>
    <ul class="space-y-2">
      @for (e of g.examples; track e.text) {
        <li class="rounded-xl border border-stone-200 bg-white p-3">
          <p class="flex flex-wrap items-center gap-1 text-2xl">
            <app-furigana [segments]="e.segments" />
            <app-speak [text]="e.text" />
          </p>
          <p class="text-stone-700">{{ e.translation }}</p>
          @if (pronounce()) {
            <div class="mt-1"><app-pronounce [reading]="plain(e.kana)" [compact]="true" /></div>
          }
        </li>
      }
    </ul>

    <h3 class="mt-6 mb-2 font-bold">Palabras</h3>
    <app-grammar-words [words]="words()" />
  `,
})
export class GrammarLesson {
  readonly point = input.required<GrammarPoint>();
  /** Mostrar el botón de pronunciar en cada ejemplo. */
  readonly pronounce = input(true);
  protected readonly plain = withoutPunctuation;
  /** Vocabulario de todos los ejemplos del punto, sin repetir. */
  protected readonly words = computed(() => [...new Set(this.point().examples.flatMap((e) => grammarWords(e.text, GRAMMAR_VOCAB)))]);
}
