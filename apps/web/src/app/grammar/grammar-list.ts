import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { buildSession } from '@nihon-go/shared';
import { ProgressStore } from '../review/progress-store';
import { faArrowLeft, faCircleCheck } from '../study/icons';
import { ProgressBars } from '../study/progress-bars';
import { GRAMMAR_N5, GRAMMAR_ORDER, NEW_GRAMMAR_PER_DAY, grammarKinds, grammarProgress, isGrammarStudied } from './grammar-data';

/** /n5/gramatica: puntos de gramática N5, avance y repaso de hoy. */
@Component({
  selector: 'app-grammar-list',
  imports: [RouterLink, FaIconComponent, ProgressBars],
  template: `
    <a routerLink="/n5" class="inline-flex items-center gap-1 text-sm text-stone-500 hover:text-shu-600">
      <fa-icon [icon]="back" /> JLPT N5
    </a>
    <h1 class="mt-2 text-2xl font-bold">Gramática N5</h1>
    <p class="mt-1 text-stone-600">Estructuras básicas con ejemplos, audio y ejercicios. Piloto: {{ points.length }} puntos.</p>

    <section class="mt-4 mb-6 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <div class="flex flex-wrap items-center gap-4">
        <div class="flex-1">
          <h2 class="text-lg font-bold">Repaso de hoy</h2>
          <p class="text-sm text-stone-600">
            @if (today().due || today().fresh) {
              {{ today().due }} pendientes · {{ today().fresh }} puntos nuevos
            } @else {
              ¡Al día! Vuelve más tarde.
            }
          </p>
        </div>
        <div class="flex flex-wrap gap-2">
          <a routerLink="/n5/gramatica/repaso" class="btn-primary" [class.pointer-events-none]="!today().due && !today().fresh" [class.opacity-40]="!today().due && !today().fresh">
            Empezar repaso
          </a>
          @if (progress().seen) {
            <a routerLink="/n5/gramatica/refuerzo" class="btn-secondary">Refuerzo</a>
          }
        </div>
      </div>
      <div class="mt-4">
        <app-progress-bars [seen]="progress().seen" [mastered]="progress().mastered" [total]="progress().total" unit="puntos" />
      </div>
    </section>

    <ol class="space-y-2">
      @for (g of points; track g.id; let i = $index) {
        <li>
          <a [routerLink]="['/n5/gramatica', g.id]" class="flex items-center gap-3 rounded-xl border bg-white p-4 shadow-sm hover:border-shu-500" [class]="studied(g.id) ? 'border-emerald-200' : 'border-stone-200'">
            <span class="w-6 text-right text-sm text-stone-400">{{ i + 1 }}</span>
            <span class="flex-1">
              <span class="font-jp block text-lg">{{ g.title }}</span>
              <span class="block text-sm text-stone-600">{{ g.meaning }}</span>
            </span>
            @if (studied(g.id)) {
              <fa-icon [icon]="check" class="text-emerald-500" title="Estudiado" />
            }
          </a>
        </li>
      }
    </ol>
  `,
})
export class GrammarListPage {
  private readonly store = inject(ProgressStore);
  protected readonly points = GRAMMAR_N5;
  protected readonly back = faArrowLeft;
  protected readonly check = faCircleCheck;
  protected readonly studied = (id: string) => isGrammarStudied(this.store.cards(), id);
  protected readonly progress = computed(() => grammarProgress(this.store.cards()));
  protected readonly today = computed(() => {
    const session = buildSession(GRAMMAR_ORDER, this.store.cards(), { newPerDay: NEW_GRAMMAR_PER_DAY, kinds: grammarKinds });
    return { due: session.filter((i) => !i.isNew).length, fresh: session.filter((i) => i.isNew).length };
  });
}
