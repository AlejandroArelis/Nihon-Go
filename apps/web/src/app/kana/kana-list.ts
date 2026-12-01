import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { buildSession, nextNew, type KanaInfo, type KanaScript } from '@nihon-go/shared';
import { ProgressStore } from '../review/progress-store';
import { faArrowLeft, faCircleCheck } from '../study/icons';
import { ProgressBars } from '../study/progress-bars';
import { NEW_KANA_PER_DAY, SCRIPT_LABEL, isScript, isStudied, kanaKinds, kanaProgress, placeInColumns, scriptOrder, tableRows } from './kana-data';

/** Celda de la tabla de kana; check verde si ya se estudió. */
@Component({
  selector: 'app-kana-cell',
  imports: [RouterLink, FaIconComponent],
  template: `
    @let k = kana();
    <a [routerLink]="['/kana', k.script, k.character]" class="relative flex flex-col items-center rounded-xl border bg-white py-2 shadow-sm hover:border-shu-500" [class]="studied() ? 'border-emerald-200' : 'border-stone-200'">
      @if (studied()) {
        <fa-icon [icon]="check" class="absolute right-1 top-0.5 text-sm text-emerald-500" title="Estudiado" />
      }
      <span class="font-jp text-3xl">{{ k.character }}</span>
      <span class="text-xs text-stone-500">{{ k.romaji }}</span>
    </a>
  `,
})
export class KanaCell {
  readonly kana = input.required<KanaInfo>();
  readonly studied = input(false);
  protected readonly check = faCircleCheck;
}

/** /kana/:script: tabla, avance y repaso de hoy de hiragana o katakana. */
@Component({
  selector: 'app-kana-list',
  imports: [RouterLink, FaIconComponent, ProgressBars, KanaCell],
  template: `
    @if (validScript(); as s) {
      <a routerLink="/kana" class="inline-flex items-center gap-1 text-sm text-stone-500 hover:text-shu-600">
        <fa-icon [icon]="back" /> Kana
      </a>
      <h1 class="mt-2 text-2xl font-bold">{{ label[s] }}</h1>

      <section class="mt-4 mb-6 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <div class="flex flex-wrap items-center gap-4">
          <div class="flex-1">
            <h2 class="text-lg font-bold">Repaso de hoy</h2>
            <p class="text-sm text-stone-600">
              @if (today().due || today().fresh) {
                {{ today().due }} pendientes · {{ today().fresh }} kana nuevos
              } @else {
                ¡Al día! Vuelve más tarde.
              }
            </p>
          </div>
          <div class="flex flex-wrap gap-2">
            <a [routerLink]="['/kana', s, 'repaso']" class="btn-primary" [class.pointer-events-none]="!today().due && !today().fresh" [class.opacity-40]="!today().due && !today().fresh">
              {{ progress().seen && next() && today().fresh ? 'Continuar desde ' + next() : 'Empezar repaso' }}
            </a>
            @if (progress().seen) {
              <a [routerLink]="['/kana', s, 'refuerzo']" class="btn-secondary">Refuerzo</a>
            }
          </div>
        </div>
        <div class="mt-4">
          <app-progress-bars [seen]="progress().seen" [mastered]="progress().mastered" [total]="progress().total" unit="kana" />
        </div>
        @if (s === 'katakana' && !hiraganaDone()) {
          <p class="mt-3 text-xs text-stone-500">Sugerencia: aprende primero el hiragana; el katakana usa los mismos sonidos.</p>
        }
      </section>

      @let t = table();
      <h2 class="mb-1 font-bold">Básicos</h2>
      <p class="mb-2 text-xs text-stone-500">Debajo de cada kana está su <strong>romaji</strong>: cómo suena, escrito con letras latinas.</p>
      <div class="grid grid-cols-5 gap-1.5 sm:gap-2">
        @for (r of t.basic; track r.row) {
          @for (k of columns(r.row, r.items); track $index) {
            @if (k) {
              <app-kana-cell [kana]="k" [studied]="studied(k.character)" />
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
            <app-kana-cell [kana]="k" [studied]="studied(k.character)" />
          }
        }
      </div>

      <h2 class="mt-6 mb-2 font-bold">Combinaciones</h2>
      <div class="grid grid-cols-3 gap-1.5 sm:gap-2">
        @for (r of t.combo; track r.row) {
          @for (k of r.items; track k.character) {
            <app-kana-cell [kana]="k" [studied]="studied(k.character)" />
          }
        }
      </div>
    } @else {
      <p class="text-stone-500">No existe esa sección de kana.</p>
    }
  `,
})
export class KanaListPage {
  private readonly store = inject(ProgressStore);
  /** De la ruta: hiragana o katakana. */
  readonly script = input.required<string>();
  protected readonly validScript = computed<KanaScript | null>(() => (isScript(this.script()) ? this.script() as KanaScript : null));

  protected readonly label = SCRIPT_LABEL;
  protected readonly back = faArrowLeft;
  protected readonly columns = placeInColumns;
  private readonly order = computed(() => scriptOrder(this.validScript() ?? 'hiragana'));
  protected readonly table = computed(() => tableRows(this.validScript() ?? 'hiragana'));

  protected readonly studied = (c: string) => isStudied(this.store.cards())(c);
  protected readonly progress = computed(() => kanaProgress(this.order(), this.store.cards()));
  /** Siguiente kana nuevo, para el botón "Continuar desde…". */
  protected readonly next = computed(() => nextNew(this.order(), this.store.cards()));
  protected readonly hiraganaDone = computed(() => scriptOrder('hiragana').every(isStudied(this.store.cards())));
  protected readonly today = computed(() => {
    const session = buildSession(this.order(), this.store.cards(), { newPerDay: NEW_KANA_PER_DAY, kinds: kanaKinds });
    const fresh = new Set(session.filter((i) => i.isNew).map((i) => i.kanji)).size;
    return { due: session.filter((i) => !i.isNew).length, fresh };
  });
}
