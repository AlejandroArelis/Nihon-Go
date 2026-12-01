import { Component, computed, input, signal } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faRotateRight } from '../study/icons';

/** Anima los trazos de KanjiVG uno tras otro, en su orden correcto. */
@Component({
  selector: 'app-stroke-animation',
  imports: [FaIconComponent],
  styles: `
    .draw {
      stroke-dasharray: 1;
      stroke-dashoffset: 1;
      animation: draw var(--dur) ease-in-out forwards;
      animation-delay: var(--delay);
    }
    @keyframes draw {
      to {
        stroke-dashoffset: 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .draw {
        animation: none;
        stroke-dashoffset: 0;
      }
    }
  `,
  template: `
    <svg viewBox="0 0 109 109" class="block aspect-square w-full rounded-2xl border border-stone-300 bg-white">
      <line x1="54.5" y1="0" x2="54.5" y2="109" class="stroke-stone-200" stroke-width="0.4" stroke-dasharray="2 2" />
      <line x1="0" y1="54.5" x2="109" y2="54.5" class="stroke-stone-200" stroke-width="0.4" stroke-dasharray="2 2" />
      @for (d of strokes(); track $index) {
        <path [attr.d]="d" fill="none" class="stroke-stone-200" stroke-width="3" stroke-linecap="round" />
      }
      @for (d of strokes(); track run() + '-' + $index) {
        <path
          [attr.d]="d"
          pathLength="1"
          fill="none"
          class="draw stroke-shu-600"
          stroke-width="3.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          [style.--delay]="$index * step() + 's'"
          [style.--dur]="step() * 0.85 + 's'"
        />
      }
    </svg>
    <button type="button" class="mt-2 text-sm text-shu-600 hover:underline" (click)="replay()"><fa-icon [icon]="replayIcon" /> Repetir animación</button>
  `,
})
export class StrokeAnimation {
  protected readonly replayIcon = faRotateRight;
  readonly strokes = input.required<string[]>();
  /** Segundos por trazo. */
  readonly speed = input(0.7);

  protected readonly run = signal(0);
  protected readonly step = computed(() => this.speed());

  protected replay() {
    this.run.update((n) => n + 1);
  }
}
