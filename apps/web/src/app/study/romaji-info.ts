import { Component, input } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCircleInfo } from './icons';

/** Explica qué es el romaji. `compact` muestra solo una línea corta (para formularios). */
@Component({
  selector: 'app-romaji-info',
  imports: [FaIconComponent],
  template: `
    @if (compact()) {
      <p class="mt-1 text-xs text-stone-500">
        <strong>Romaji</strong>: el sonido escrito con letras latinas, p. ej. <span class="font-jp">か</span> = ka.
      </p>
    } @else {
      <p class="flex gap-2 rounded-xl bg-sky-50 p-3 text-sm text-sky-900">
        <fa-icon [icon]="info" class="mt-0.5 text-sky-500" />
        <span>
          <strong>Romaji</strong> es el japonés escrito con letras latinas: <span class="font-jp">か</span> = <em>ka</em>,
          <span class="font-jp">し</span> = <em>shi</em>, <span class="font-jp">すし</span> = <em>sushi</em>. Te ayuda a saber
          cómo suena cada kana, pero la meta es leer kana sin necesitarlo.
        </span>
      </p>
    }
  `,
})
export class RomajiInfo {
  readonly compact = input(false);
  protected readonly info = faCircleInfo;
}
