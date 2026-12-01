import { Component, computed, inject } from '@angular/core';
import { RomajiInfo } from '../study/romaji-info';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { ProgressStore } from '../review/progress-store';
import { faArrowLeft, faArrowRight } from '../study/icons';
import { ProgressBars } from '../study/progress-bars';
import { SCRIPTS, SCRIPT_LABEL, SCRIPT_SAMPLE, kanaProgress, scriptOrder } from './kana-data';

/** /kana: elegir hiragana o katakana, con el avance de cada uno. */
@Component({
  selector: 'app-kana-hub',
  imports: [RouterLink, FaIconComponent, ProgressBars, RomajiInfo],
  template: `
    <a routerLink="/" class="inline-flex items-center gap-1 text-sm text-stone-500 hover:text-shu-600">
      <fa-icon [icon]="back" /> Inicio
    </a>
    <h1 class="mt-2 text-2xl font-bold">Kana</h1>
    <p class="mt-1 text-stone-600">Los dos silabarios del japonés. Te recomendamos empezar por hiragana.</p>
    <div class="mt-4"><app-romaji-info /></div>

    <div class="mt-5 grid gap-4 sm:grid-cols-2">
      @for (s of scripts(); track s.script) {
        <a [routerLink]="['/kana', s.script]" class="group rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-shu-500">
          <div class="flex items-center gap-3">
            <span class="font-jp text-4xl text-shu-600">{{ sample[s.script] }}</span>
            <span class="flex-1">
              <span class="block text-lg font-bold">{{ label[s.script] }}</span>
              <span class="block text-sm text-stone-600">
                {{ s.script === 'hiragana' ? 'Palabras japonesas y gramática' : 'Palabras extranjeras y nombres' }}
              </span>
            </span>
            <fa-icon [icon]="arrow" class="text-stone-400 group-hover:text-shu-600" />
          </div>
          <div class="mt-4">
            <app-progress-bars [seen]="s.progress.seen" [mastered]="s.progress.mastered" [total]="s.progress.total" unit="kana" />
          </div>
        </a>
      }
    </div>
  `,
})
export class KanaHub {
  private readonly store = inject(ProgressStore);
  protected readonly label = SCRIPT_LABEL;
  protected readonly sample = SCRIPT_SAMPLE;
  protected readonly back = faArrowLeft;
  protected readonly arrow = faArrowRight;
  protected readonly scripts = computed(() =>
    SCRIPTS.map((script) => ({ script, progress: kanaProgress(scriptOrder(script), this.store.cards()) })),
  );
}
