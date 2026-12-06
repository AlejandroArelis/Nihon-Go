import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { GrammarPoint, GrammarWord } from '@nihon-go/shared';
import { Furigana } from '../study/furigana';

/** Gramática de otro punto que aparece en una oración: la pieza, para qué sirve y su punto. */
export interface OtherPiece {
  piece: string;
  info: string;
  point: GrammarPoint;
}

/** Lista de palabras (con furigana y significado) y, si hay, piezas de otros puntos con enlace. */
@Component({
  selector: 'app-grammar-words',
  imports: [Furigana, RouterLink],
  template: `
    @if (words().length) {
      <ul class="grid gap-x-4 gap-y-1 sm:grid-cols-2">
        @for (w of words(); track $index) {
          <li class="flex items-baseline gap-2">
            <app-furigana class="shrink-0 text-lg" [segments]="w.word" />
            <span class="text-sm text-stone-600">{{ w.meaning }}</span>
          </li>
        }
      </ul>
    }
    @if (pieces().length) {
      <p class="mt-2 text-xs font-bold uppercase tracking-wide text-stone-500">Gramática de otros puntos</p>
      <ul class="mt-1 space-y-1 text-sm text-stone-700">
        @for (p of pieces(); track p.piece) {
          <li>
            <span class="font-jp text-base font-bold">{{ p.piece }}</span> {{ p.info }}
            <a class="whitespace-nowrap text-shu-600 underline" [routerLink]="['/n5/gramatica', p.point.id]">Ver «{{ p.point.title }}»</a>
          </li>
        }
      </ul>
    }
  `,
})
export class GrammarWords {
  readonly words = input<GrammarWord[]>([]);
  readonly pieces = input<OtherPiece[]>([]);
}
