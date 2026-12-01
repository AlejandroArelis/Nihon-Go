import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { buildSession, cardKey, progressSummary } from '@nihon-go/shared';
import { catchError, of } from 'rxjs';
import { NEW_KANJI_PER_DAY, ProgressStore } from '../review/progress-store';
import { KanjiApi } from './kanji-api';

@Component({
  selector: 'app-kanji-list',
  imports: [RouterLink],
  template: `
    <a routerLink="/kana" class="mb-4 flex items-center gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm hover:border-shu-500">
      <span class="font-jp text-3xl text-shu-600">あア</span>
      <span>
        <span class="block font-bold">Hiragana y katakana</span>
        <span class="block text-sm text-stone-600">Aprende los kana con repaso, quizzes, sonido y trazos.</span>
      </span>
      <span class="ml-auto text-stone-400">→</span>
    </a>
    @if (kanji(); as list) {
      @if (list.length) {
        <section class="mb-6 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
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
                Empezar repaso
              </a>
              @if (summary().seen) {
                <a routerLink="/refuerzo" class="btn-secondary">Refuerzo</a>
              }
            </div>
          </div>
          <div class="mt-4">
            <div class="flex justify-between text-xs text-stone-500">
              <span>{{ summary().seen }} de {{ summary().total }} kanji estudiados</span>
              <span>{{ summary().mastered }} dominados</span>
            </div>
            <div class="mt-1 h-2 overflow-hidden rounded-full bg-stone-100">
              <div class="h-full bg-shu-600/40" [style.width.%]="(summary().seen / summary().total) * 100"></div>
            </div>
          </div>
        </section>
      }

      <h1 class="mb-4 text-xl font-bold">Kanji</h1>
      @if (list.length === 0) {
        <p class="text-stone-500">No hay kanji todavía. Ejecuta <code>npm run db:setup</code>.</p>
      }
      <ul class="grid grid-cols-4 gap-2 sm:grid-cols-6 sm:gap-3 md:grid-cols-8">
        @for (k of list; track k.character) {
          <li>
            <a
              [routerLink]="['/kanji', k.character]"
              class="relative flex aspect-square flex-col items-center justify-center rounded-xl border border-stone-200 bg-white shadow-sm transition hover:border-shu-500 hover:shadow"
            >
              @if (seen().has(k.character)) {
                <span class="absolute top-1.5 right-1.5 size-2 rounded-full bg-shu-500" title="Estudiado"></span>
              }
              <span class="font-jp text-4xl">{{ k.character }}</span>
              <span class="mt-1 text-xs text-stone-500">{{ k.meanings[0] }}</span>
            </a>
          </li>
        }
      </ul>
    } @else {
      <p class="text-stone-500">Cargando…</p>
    }
  `,
})
export class KanjiList {
  private readonly store = inject(ProgressStore);
  protected readonly kanji = toSignal(inject(KanjiApi).list().pipe(catchError(() => of([]))));

  private readonly order = computed(() => (this.kanji() ?? []).map((k) => k.character));
  protected readonly summary = computed(() => progressSummary(this.order(), this.store.cards()));
  protected readonly today = computed(() => {
    const session = buildSession(this.order(), this.store.cards(), { newPerDay: NEW_KANJI_PER_DAY });
    const fresh = new Set(session.filter((i) => i.isNew).map((i) => i.kanji)).size;
    return { due: session.filter((i) => !i.isNew).length, fresh };
  });
  protected readonly seen = computed(
    () => new Set(this.order().filter((k) => this.store.cards()[cardKey(k, 'meaning')])),
  );
}
