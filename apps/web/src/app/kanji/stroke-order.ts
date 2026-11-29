import { Component, computed, input } from '@angular/core';

/**
 * Diagrama del orden de trazos: una casilla por trazo, con los trazos anteriores
 * en gris y el trazo nuevo resaltado. Los trazos vienen de KanjiVG (viewBox 0 0 109 109).
 */
@Component({
  selector: 'app-stroke-order',
  template: `
    <ol class="flex flex-wrap gap-2" aria-label="Orden de trazos">
      @for (step of steps(); track $index) {
        <li class="relative size-16 rounded-lg border border-stone-200 bg-white sm:size-20">
          <svg viewBox="0 0 109 109" class="size-full" aria-hidden="true">
            <line x1="54.5" y1="0" x2="54.5" y2="109" class="stroke-stone-100" stroke-dasharray="3 3" />
            <line x1="0" y1="54.5" x2="109" y2="54.5" class="stroke-stone-100" stroke-dasharray="3 3" />
            @for (d of step.previous; track $index) {
              <path [attr.d]="d" fill="none" class="stroke-stone-300" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
            }
            <path [attr.d]="step.current" fill="none" class="stroke-shu-600" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
            <circle [attr.cx]="step.start[0]" [attr.cy]="step.start[1]" r="4" class="fill-shu-600" />
          </svg>
          <span class="absolute top-0.5 left-1 text-[10px] font-medium text-stone-400">{{ $index + 1 }}</span>
        </li>
      }
    </ol>
  `,
})
export class StrokeOrder {
  readonly strokes = input.required<string[]>();

  protected readonly steps = computed(() =>
    this.strokes().map((current, i) => ({
      current,
      previous: this.strokes().slice(0, i),
      start: startPoint(current),
    })),
  );
}

/** Punto inicial de un trazo ("M10.5,20.25 c..." → [10.5, 20.25]), para marcar dónde empieza. */
function startPoint(d: string): [number, number] {
  const m = /M\s*(-?[\d.]+)[,\s]+(-?[\d.]+)/i.exec(d);
  return m ? [Number(m[1]), Number(m[2])] : [0, 0];
}
