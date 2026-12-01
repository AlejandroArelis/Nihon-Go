import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { buildSession, cardKey, nextNew, progressSummary } from '@nihon-go/shared';
import { catchError, of } from 'rxjs';
import { NEW_KANJI_PER_DAY, ProgressStore } from '../review/progress-store';
import { GRAMMAR_N5, grammarProgress } from '../grammar/grammar-data';
import { faArrowLeft, faArrowRight, faCircleCheck } from '../study/icons';
import { ProgressBars } from '../study/progress-bars';
import { KanaWarning } from './kana-warning';
import { KanjiApi } from './kanji-api';

/** /n5: kanji del JLPT N5, avance y repaso de hoy. */
@Component({
  selector: 'app-kanji-list',
  imports: [RouterLink, FaIconComponent, ProgressBars, KanaWarning],
  template: `
    <app-kana-warning />
    <a routerLink="/" class="inline-flex items-center gap-1 text-sm text-stone-500 hover:text-shu-600">
      <fa-icon [icon]="back" /> Inicio
    </a>
    <h1 class="mt-2 text-2xl font-bold">JLPT N5</h1>

    <a routerLink="/n5/gramatica" class="mt-4 flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-shu-500 hover:shadow">
      <span class="font-jp text-3xl text-shu-600">文法</span>
      <span class="flex-1">
        <span class="block text-lg font-bold">Gramática</span>
        <span class="block text-sm text-stone-600">{{ grammar().seen }} de {{ grammarTotal }} puntos estudiados</span>
      </span>
      <fa-icon [icon]="arrow" class="text-stone-400" />
    </a>

    @if (kanji(); as list) {
      @if (list.length) {
        <section class="mt-4 mb-6 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <div class="flex flex-wrap items-center gap-4">
            <div class="flex-1">
              <h2 class="text-lg font-bold">Repaso de hoy</h2>
              <p class="text-sm text-stone-600">
                @if (today().due || today().fresh) {
                  {{ today().due }} pendientes · {{ today().fresh }} kanji nuevos
                } @else {
                  ¡Al día! Vuelve más tarde.
                }
              </p>
            </div>
            <div class="flex flex-wrap gap-2">
              <a routerLink="/repaso" class="btn-primary" [class.pointer-events-none]="!today().due && !today().fresh" [class.opacity-40]="!today().due && !today().fresh">
                {{ summary().seen && next() && today().fresh ? 'Continuar desde ' + next() : 'Empezar repaso' }}
              </a>
              @if (summary().seen) {
                <a routerLink="/refuerzo" class="btn-secondary">Refuerzo</a>
              }
            </div>
          </div>
          <div class="mt-4">
            <app-progress-bars [seen]="summary().seen" [mastered]="summary().mastered" [total]="summary().total" unit="kanji" />
          </div>
        </section>
      }

      <h2 class="mb-4 text-xl font-bold">Kanji</h2>
      @if (list.length === 0) {
        <p class="text-stone-500">No hay kanji todavía. Ejecuta <code>npm run db:setup</code>.</p>
      }
      <ul class="grid grid-cols-4 gap-2 sm:grid-cols-6 sm:gap-3 md:grid-cols-8">
        @for (k of list; track k.character) {
          <li>
            <a
              [routerLink]="['/kanji', k.character]"
              class="relative flex aspect-square flex-col items-center justify-center rounded-xl border bg-white shadow-sm transition hover:border-shu-500 hover:shadow"
              [class]="seen().has(k.character) ? 'border-emerald-200' : 'border-stone-200'"
            >
              @if (seen().has(k.character)) {
                <fa-icon [icon]="check" class="absolute top-1 right-1.5 text-sm text-emerald-500" title="Estudiado" />
              }
              <span class="font-jp text-4xl">{{ k.character }}</span>
              <span class="mt-1 text-xs text-stone-500">{{ k.meanings[0] }}</span>
            </a>
          </li>
        }
      </ul>
    } @else {
      <p class="mt-4 text-stone-500">Cargando…</p>
    }
  `,
})
export class KanjiList {
  private readonly store = inject(ProgressStore);
  protected readonly kanji = toSignal(inject(KanjiApi).list().pipe(catchError(() => of([]))));
  protected readonly back = faArrowLeft;
  protected readonly check = faCircleCheck;
  protected readonly arrow = faArrowRight;
  protected readonly grammarTotal = GRAMMAR_N5.length;
  protected readonly grammar = computed(() => grammarProgress(this.store.cards()));

  private readonly order = computed(() => (this.kanji() ?? []).map((k) => k.character));
  protected readonly summary = computed(() => progressSummary(this.order(), this.store.cards()));
  /** Siguiente kanji nuevo, para el botón "Continuar desde…". */
  protected readonly next = computed(() => nextNew(this.order(), this.store.cards()));
  protected readonly today = computed(() => {
    const session = buildSession(this.order(), this.store.cards(), { newPerDay: NEW_KANJI_PER_DAY });
    const fresh = new Set(session.filter((i) => i.isNew).map((i) => i.kanji)).size;
    return { due: session.filter((i) => !i.isNew).length, fresh };
  });
  protected readonly seen = computed(
    () => new Set(this.order().filter((k) => this.store.cards()[cardKey(k, 'meaning')])),
  );
}
