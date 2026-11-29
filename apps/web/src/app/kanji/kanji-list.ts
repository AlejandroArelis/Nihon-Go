import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, of } from 'rxjs';
import { KanjiApi } from './kanji-api';

@Component({
  selector: 'app-kanji-list',
  imports: [RouterLink],
  template: `
    <h1 class="mb-4 text-xl font-bold">Kanji</h1>
    @if (kanji(); as list) {
      @if (list.length === 0) {
        <p class="text-stone-500">No hay kanji todavía. Ejecuta <code>npm run db:setup</code>.</p>
      }
      <ul class="grid grid-cols-4 gap-2 sm:grid-cols-6 sm:gap-3 md:grid-cols-8">
        @for (k of list; track k.character) {
          <li>
            <a
              [routerLink]="['/kanji', k.character]"
              class="flex aspect-square flex-col items-center justify-center rounded-xl border border-stone-200 bg-white shadow-sm transition hover:border-shu-500 hover:shadow"
            >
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
  protected readonly kanji = toSignal(inject(KanjiApi).list().pipe(catchError(() => of([]))));
}
