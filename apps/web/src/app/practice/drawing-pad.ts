import { Component, ElementRef, input, model, signal, viewChild } from '@angular/core';
import type { Point } from '@nihon-go/shared';

/**
 * Lienzo para dibujar con dedo, lápiz o mouse. Guarda los trazos en coordenadas
 * de KanjiVG (0–109) sin importar el tamaño en pantalla.
 */
@Component({
  selector: 'app-drawing-pad',
  template: `
    <svg
      #pad
      viewBox="0 0 109 109"
      class="block aspect-square w-full touch-none rounded-2xl border border-stone-300 bg-white select-none"
      [class.cursor-crosshair]="!disabled()"
      (pointerdown)="start($event)"
      (pointermove)="move($event)"
      (pointerup)="end($event)"
      (pointercancel)="end($event)"
      role="img"
      aria-label="Lienzo para dibujar el kanji"
    >
      <line x1="54.5" y1="0" x2="54.5" y2="109" class="stroke-stone-200" stroke-width="0.4" stroke-dasharray="2 2" />
      <line x1="0" y1="54.5" x2="109" y2="54.5" class="stroke-stone-200" stroke-width="0.4" stroke-dasharray="2 2" />
      @if (guide().length) {
        @for (d of guide(); track $index) {
          <path [attr.d]="d" fill="none" class="stroke-stone-200" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        }
      }
      <ng-content />
      @for (s of strokes(); track $index) {
        <polyline [attr.points]="toAttr(s)" fill="none" class="stroke-stone-900" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
      }
      @if (current().length) {
        <polyline [attr.points]="toAttr(current())" fill="none" class="stroke-stone-900" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
      }
    </svg>
  `,
})
export class DrawingPad {
  /** Trazos terminados. */
  readonly strokes = model<Point[][]>([]);
  /** Trazos de referencia que se muestran tenues como guía (vacío para ocultarla). */
  readonly guide = input<string[]>([]);
  readonly disabled = input(false);

  protected readonly current = signal<Point[]>([]);
  private readonly pad = viewChild.required<ElementRef<SVGSVGElement>>('pad');
  private pointerId: number | null = null;

  protected start(e: PointerEvent) {
    if (this.disabled() || this.pointerId !== null) return;
    this.pointerId = e.pointerId;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    this.current.set([this.toPoint(e)]);
  }

  protected move(e: PointerEvent) {
    if (e.pointerId !== this.pointerId) return;
    const events = e.getCoalescedEvents?.() ?? [e];
    this.current.update((pts) => [...pts, ...events.map((ev) => this.toPoint(ev))]);
  }

  protected end(e: PointerEvent) {
    if (e.pointerId !== this.pointerId) return;
    this.pointerId = null;
    const stroke = this.current();
    this.current.set([]);
    if (stroke.length > 0) this.strokes.update((s) => [...s, stroke]);
  }

  private toPoint(e: PointerEvent): Point {
    const r = this.pad().nativeElement.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 109;
    const y = ((e.clientY - r.top) / r.height) * 109;
    return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
  }

  protected toAttr(points: Point[]): string {
    return points.length === 1
      ? `${points[0][0]},${points[0][1]} ${points[0][0] + 0.1},${points[0][1]}`
      : points.map((p) => p.join(',')).join(' ');
  }
}
