import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { buildSession, progressSummary } from '@nihon-go/shared';
import { ProgressStore } from '../review/progress-store';
import { ALL_KANA, NEW_KANA_PER_DAY, SCRIPT_LABEL, isStudied, kanaKinds, placeInColumns, studyOrder, tableRows } from './kana-data';

/** /kana: tablas de hiragana y katakana, avance y repaso de hoy. */
@Component({
  selector: 'app-kana-list',
  imports: [RouterLink],
  template: `
    <section class="mb-6 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <div class="flex flex-wrap items-center gap-4">
        <div class="flex-1">
          <h1 class="text-lg font-bold">Kana de hoy</h1>
          <p class="text-sm text-stone-600">
            @if (today().due || today().fresh) {
              {{ today().due }} pendientes · {{ today().fresh }} kana nuevos
            } @else {
              ¡Al día! Vuelve más tarde.
            }
          </p>
        </div>
        <div class="flex flex-wrap gap-2">
          <a routerLink="/kana/repaso" class="btn-primary" [class.pointer-events-none]="!today().due && !today().fresh" [class.opacity-40]="!today().due && !today().fresh">
            Empezar repaso
          </a>
          @if (summary().seen) {
            <a routerLink="/kana/refuerzo" class="btn-secondary">Refuerzo</a>
          }
        </div>
      </div>
      <div class="mt-4">
        <div class="flex justify-between text-xs text-stone-500">
          <span>{{ summary().seen }} de {{ summary().total }} kana estudiados</span>
          <span>{{ summary().mastered }} dominados</span>
        </div>
        <div class="mt-1 h-2 overflow-hidden rounded-full bg-stone-100">
          <div class="h-full bg-shu-600/40" [style.width.%]="(summary().seen / summary().total) * 100"></div>
        </div>
      </div>
      @if (!katakanaUnlocked()) {
        <p class="mt-3 text-xs text-stone-500">Primero aprendes el hiragana completo; después se suman los katakana.</p>
      }
    </section>

    <div class="mb-4 flex gap-2" role="tablist">
      @for (s of scripts; track s) {
        <button
          type="button"
          role="tab"
          [attr.aria-selected]="script() === s"
          class="rounded-full px-4 py-1.5 text-sm font-medium"
          [class]="script() === s ? 'bg-shu-600 text-white' : 'bg-white text-stone-600 ring-1 ring-stone-200'"
          (click)="script.set(s)"
        >
          {{ label[s] }}
        </button>
      }
    </div>

    @let t = table();
    <h2 class="mb-2 font-bold">Básicos</h2>
    <div class="grid grid-cols-5 gap-1.5 sm:gap-2">
      @for (r of t.basic; track r.row) {
        @for (k of columns(r.row, r.items); track $index) {
          @if (k) {
            <a [routerLink]="['/kana', k.character]" class="relative flex flex-col items-center rounded-xl border border-stone-200 bg-white py-2 shadow-sm hover:border-shu-500">
              @if (studied(k.character)) {
                <span class="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-shu-600" aria-label="estudiado"></span>
              }
              <span class="font-jp text-3xl">{{ k.character }}</span>
              <span class="text-xs text-stone-500">{{ k.romaji }}</span>
            </a>
          } @else {
            <span></span>
          }
        }
      }
    </div>

    <h2 class="mt-6 mb-2 font-bold">Con dakuten y handakuten</h2>
    <div class="grid grid-cols-5 gap-1.5 sm:gap-2">
      @for (r of t.dakuten; track r.row) {
        @for (k of r.items; track k.character) {
          <a [routerLink]="['/kana', k.character]" class="relative flex flex-col items-center rounded-xl border border-stone-200 bg-white py-2 shadow-sm hover:border-shu-500">
            @if (studied(k.character)) {
              <span class="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-shu-600" aria-label="estudiado"></span>
            }
            <span class="font-jp text-3xl">{{ k.character }}</span>
            <span class="text-xs text-stone-500">{{ k.romaji }}</span>
          </a>
        }
      }
    </div>

    <h2 class="mt-6 mb-2 font-bold">Combinaciones</h2>
    <div class="grid grid-cols-3 gap-1.5 sm:gap-2">
      @for (r of t.combo; track r.row) {
        @for (k of r.items; track k.character) {
          <a [routerLink]="['/kana', k.character]" class="relative flex flex-col items-center rounded-xl border border-stone-200 bg-white py-2 shadow-sm hover:border-shu-500">
            @if (studied(k.character)) {
              <span class="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-shu-600" aria-label="estudiado"></span>
            }
            <span class="font-jp text-3xl">{{ k.character }}</span>
            <span class="text-xs text-stone-500">{{ k.romaji }}</span>
          </a>
        }
      }
    </div>
  `,
})
export class KanaListPage {
  private readonly store = inject(ProgressStore);
  protected readonly label = SCRIPT_LABEL;
  protected readonly scripts = ['hiragana', 'katakana'] as const;
  protected readonly script = signal<'hiragana' | 'katakana'>('hiragana');
  protected readonly table = computed(() => tableRows(this.script()));
  protected readonly columns = placeInColumns;

  protected readonly studied = (c: string) => isStudied(this.store.cards())(c);
  protected readonly katakanaUnlocked = computed(() => studyOrder(this.store.cards()).length > 104);
  protected readonly summary = computed(() => progressSummary(ALL_KANA, this.store.cards(), new Date(), kanaKinds));
  protected readonly today = computed(() => {
    const cards = this.store.cards();
    const session = buildSession(studyOrder(cards), cards, { newPerDay: NEW_KANA_PER_DAY, kinds: kanaKinds });
    const fresh = new Set(session.filter((i) => i.isNew).map((i) => i.kanji)).size;
    return { due: session.filter((i) => !i.isNew).length, fresh };
  });
}
