import { Component, computed, input } from '@angular/core';

/** Avance: % estudiado (vistos al menos una vez) y % dominado (recordados por 21+ días). */
@Component({
  selector: 'app-progress-bars',
  template: `
    <div class="space-y-1.5 text-xs">
      <div>
        <div class="flex justify-between text-stone-600">
          <span>Estudiado</span>
          <span class="font-semibold">{{ seenPct() }}%</span>
        </div>
        <div class="mt-0.5 h-2 overflow-hidden rounded-full bg-stone-100" role="progressbar" [attr.aria-valuenow]="seenPct()" aria-valuemin="0" aria-valuemax="100" aria-label="Estudiado">
          <div class="h-full rounded-full bg-shu-500/60" [style.width.%]="seenPct()"></div>
        </div>
      </div>
      <div>
        <div class="flex justify-between text-stone-600">
          <span>Dominado</span>
          <span class="font-semibold">{{ masteredPct() }}%</span>
        </div>
        <div class="mt-0.5 h-2 overflow-hidden rounded-full bg-stone-100" role="progressbar" [attr.aria-valuenow]="masteredPct()" aria-valuemin="0" aria-valuemax="100" aria-label="Dominado">
          <div class="h-full rounded-full bg-emerald-500" [style.width.%]="masteredPct()"></div>
        </div>
      </div>
      @if (detail()) {
        <p class="text-stone-500">{{ seen() }} de {{ total() }} {{ unit() }} · {{ mastered() }} dominados</p>
      }
    </div>
  `,
})
export class ProgressBars {
  readonly seen = input.required<number>();
  readonly mastered = input.required<number>();
  readonly total = input.required<number>();
  readonly unit = input('');
  readonly detail = input(true);

  protected readonly seenPct = computed(() => pct(this.seen(), this.total()));
  protected readonly masteredPct = computed(() => pct(this.mastered(), this.total()));
}

const pct = (n: number, total: number) => (total ? Math.round((n / total) * 100) : 0);
