import { Component, input } from '@angular/core';
import type { Ruby } from '@nihon-go/shared';

/** Texto japonés con furigana (la lectura en kana sobre cada kanji). */
@Component({
  selector: 'app-furigana',
  template: `<span class="font-jp">@for (s of segments(); track $index) {@if (s.reading && show()) {<ruby>{{ s.text }}<rt class="text-[0.5em] text-stone-500">{{ s.reading }}</rt></ruby>} @else {{{ s.text }}}}</span>`,
  styles: [':host { line-height: 2; }'],
})
export class Furigana {
  readonly segments = input.required<Ruby[]>();
  /** false: solo el texto, sin lecturas. */
  readonly show = input(true);
}
