import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { progressSummary } from '@nihon-go/shared';
import { catchError, of } from 'rxjs';
import { ALL_KANA, kanaProgress } from '../kana/kana-data';
import { KanjiApi } from '../kanji/kanji-api';
import { ProgressStore } from '../review/progress-store';
import { faArrowRight } from '../study/icons';
import { ProgressBars } from '../study/progress-bars';

/** Inicio: elegir qué estudiar (Kana o JLPT N5), con el avance de cada uno. */
@Component({
  selector: 'app-home-page',
  imports: [RouterLink, FaIconComponent, ProgressBars],
  template: `
    <h1 class="text-2xl font-bold">¿Qué quieres estudiar?</h1>
    <p class="mt-1 text-stone-600">Si empiezas desde cero, aprende primero los kana: los kanji se leen con ellos.</p>

    <div class="mt-5 grid gap-4 sm:grid-cols-2">
      <a routerLink="/kana" class="group rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-shu-500">
        <div class="flex items-center gap-3">
          <span class="font-jp text-4xl text-shu-600">あア</span>
          <span class="flex-1">
            <span class="block text-lg font-bold">Kana</span>
            <span class="block text-sm text-stone-600">Hiragana y katakana: sonidos, lectura y trazos</span>
          </span>
          <fa-icon [icon]="arrow" class="text-stone-400 group-hover:text-shu-600" />
        </div>
        <div class="mt-4">
          <app-progress-bars [seen]="kana().seen" [mastered]="kana().mastered" [total]="kana().total" unit="kana" />
        </div>
      </a>

      <a routerLink="/n5" class="group rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-shu-500">
        <div class="flex items-center gap-3">
          <span class="font-jp text-4xl text-shu-600">日本</span>
          <span class="flex-1">
            <span class="block text-lg font-bold">JLPT N5</span>
            <span class="block text-sm text-stone-600">Los 79 kanji del primer nivel del examen de japonés</span>
          </span>
          <fa-icon [icon]="arrow" class="text-stone-400 group-hover:text-shu-600" />
        </div>
        <div class="mt-4">
          @if (n5(); as p) {
            <app-progress-bars [seen]="p.seen" [mastered]="p.mastered" [total]="p.total" unit="kanji" />
          } @else {
            <p class="text-xs text-stone-500">Cargando avance…</p>
          }
        </div>
      </a>
    </div>
  `,
})
export class HomePage {
  private readonly store = inject(ProgressStore);
  protected readonly arrow = faArrowRight;
  private readonly kanji = toSignal(inject(KanjiApi).list().pipe(catchError(() => of(null))));

  protected readonly kana = computed(() => kanaProgress(ALL_KANA, this.store.cards()));
  protected readonly n5 = computed(() => {
    const list = this.kanji();
    return list ? progressSummary(list.map((k) => k.character), this.store.cards()) : null;
  });
}
