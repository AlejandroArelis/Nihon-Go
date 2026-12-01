import { Component, computed, inject, input, signal } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faArrowRight } from '../study/icons';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { scoreKanji, type KanjiScore, type Point, type StrokeScore } from '@nihon-go/shared';
import { catchError, of } from 'rxjs';
import { KanjiApi } from '../kanji/kanji-api';
import { DrawingPad } from './drawing-pad';
import { StrokeAnimation } from './stroke-animation';

type Mode = 'draw' | 'animation' | 'result';

function strokeColor(score: number): string {
  if (score >= 80) return 'stroke-emerald-500';
  if (score >= 60) return 'stroke-amber-500';
  return 'stroke-red-500';
}

function hint(s: StrokeScore): string {
  if (s.score >= 80) return 'Bien';
  const issues: string[] = [];
  if (s.order === 0) issues.push('orden incorrecto');
  if (s.direction < 0.5) issues.push('sentido contrario');
  if (s.position < 0.5) issues.push('fuera de lugar');
  if (s.shape < 0.5) issues.push('forma distinta');
  return issues.length ? issues.join(', ') : 'Casi';
}

@Component({
  selector: 'app-practice-page',
  imports: [RouterLink, DrawingPad, StrokeAnimation, FaIconComponent],
  template: `
    <a [routerLink]="['/kanji', character()]" class="inline-flex items-center gap-1 text-sm text-stone-500 hover:text-shu-600"><fa-icon [icon]="icons.back" /> Volver a la ficha</a>

    @if (kanji.value(); as k) {
      <div class="mt-3 flex items-baseline justify-between gap-2">
        <h1 class="text-xl font-bold">
          Practica <span class="font-jp text-2xl">{{ k.character }}</span>
          <span class="ml-1 text-base font-normal text-stone-500">· {{ k.meanings[0] }}</span>
        </h1>
        <span class="text-sm text-stone-500">{{ strokes().length }} / {{ k.strokeCount }} trazos</span>
      </div>

      <div class="mx-auto mt-4 max-w-sm">
        @switch (mode()) {
          @case ('animation') {
            <app-stroke-animation [strokes]="k.strokes" />
          }
          @case ('result') {
            <svg viewBox="0 0 109 109" class="block aspect-square w-full rounded-2xl border border-stone-300 bg-white">
              <line x1="54.5" y1="0" x2="54.5" y2="109" class="stroke-stone-200" stroke-width="0.4" stroke-dasharray="2 2" />
              <line x1="0" y1="54.5" x2="109" y2="54.5" class="stroke-stone-200" stroke-width="0.4" stroke-dasharray="2 2" />
              @for (d of k.strokes; track $index) {
                <path [attr.d]="d" fill="none" class="stroke-stone-200" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
              }
              @for (s of strokes(); track $index) {
                <polyline
                  [attr.points]="toAttr(s)"
                  fill="none"
                  [attr.class]="colorOf($index)"
                  stroke-width="3.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              }
            </svg>
          }
          @default {
            <app-drawing-pad [(strokes)]="strokes" [guide]="showGuide() ? k.strokes : []" />
          }
        }

        @if (mode() === 'result' && result(); as r) {
          <div class="mt-4 text-center">
            <p class="text-5xl font-bold" [class]="scoreClass(r.score)">{{ r.score }}%</p>
            <p class="mt-1 text-stone-600">{{ verdict(r) }}</p>
          </div>
          <ol class="mt-4 space-y-1 text-sm">
            @for (n of strokeNumbers(); track n) {
              <li class="flex justify-between rounded-lg bg-white px-3 py-1.5 shadow-sm">
                <span>Trazo {{ n }}</span>
                @if (r.strokes[n - 1]; as s) {
                  <span>
                    <span class="text-stone-500">{{ hintOf(s) }}</span>
                    <span class="ml-2 font-medium" [class]="scoreClass(s.score)">{{ s.score }}%</span>
                  </span>
                } @else {
                  <span class="font-medium text-red-600">falta · 0%</span>
                }
              </li>
            }
            @for (s of r.strokes.slice(r.expectedStrokes); track $index) {
              <li class="flex justify-between rounded-lg bg-white px-3 py-1.5 shadow-sm">
                <span>Trazo extra</span><span class="font-medium text-red-600">0%</span>
              </li>
            }
          </ol>
          <div class="mt-4 flex gap-2">
            <button type="button" class="btn-primary flex-1" (click)="retry()">Intentar de nuevo</button>
            <button type="button" class="btn-secondary flex-1" (click)="mode.set('animation')">Ver animación</button>
          </div>
        } @else {
          <div class="mt-3 flex flex-wrap items-center gap-2">
            @if (mode() === 'animation') {
              <button type="button" class="btn-primary flex-1" (click)="mode.set('draw')">Dibujar</button>
            } @else {
              <button type="button" class="btn-secondary" (click)="undo()" [disabled]="!strokes().length">Deshacer</button>
              <button type="button" class="btn-secondary" (click)="strokes.set([])" [disabled]="!strokes().length">Borrar</button>
              <button type="button" class="btn-secondary" (click)="mode.set('animation')">Animación</button>
              <button type="button" class="btn-primary ml-auto" (click)="finish()" [disabled]="!strokes().length">Terminar</button>
            }
          </div>
          @if (mode() === 'draw') {
            <label class="mt-3 flex items-center gap-2 text-sm text-stone-600">
              <input type="checkbox" class="accent-shu-600" [checked]="showGuide()" (change)="showGuide.set(!showGuide())" />
              Mostrar guía
            </label>
          }
        }

        @if (next(); as n) {
          <a
            [routerLink]="['/kanji', n, 'practicar']"
            class="mt-6 block text-center text-sm text-stone-500 hover:text-shu-600"
            (click)="retry()"
          >
            Siguiente kanji: <span class="font-jp text-base">{{ n }}</span> <fa-icon [icon]="icons.next" />
          </a>
        }
      </div>
    } @else if (kanji.error()) {
      <p class="mt-4 text-stone-500">No se encontró este kanji.</p>
    } @else {
      <p class="mt-4 text-stone-500">Cargando…</p>
    }
  `,
})
export class PracticePage {
  protected readonly icons = { back: faArrowLeft, next: faArrowRight };
  private readonly api = inject(KanjiApi);
  readonly character = input.required<string>();

  protected readonly kanji = rxResource({
    params: () => this.character(),
    stream: ({ params }) => this.api.get(params),
  });
  private readonly all = toSignal(this.api.list().pipe(catchError(() => of([]))), { initialValue: [] });

  protected readonly mode = signal<Mode>('draw');
  protected readonly strokes = signal<Point[][]>([]);
  protected readonly showGuide = signal(false);
  protected readonly result = signal<KanjiScore | null>(null);

  protected readonly strokeNumbers = computed(() =>
    Array.from({ length: this.kanji.value()?.strokeCount ?? 0 }, (_, i) => i + 1),
  );
  protected readonly next = computed(() => {
    const list = this.all();
    const i = list.findIndex((k) => k.character === this.character());
    return i >= 0 && i + 1 < list.length ? list[i + 1].character : null;
  });

  protected finish() {
    const k = this.kanji.value();
    if (!k) return;
    this.result.set(scoreKanji(this.strokes(), k.strokes));
    this.mode.set('result');
  }

  protected retry() {
    this.strokes.set([]);
    this.result.set(null);
    this.mode.set('draw');
  }

  protected undo() {
    this.strokes.update((s) => s.slice(0, -1));
  }

  protected colorOf(i: number): string {
    const s = this.result()?.strokes[i];
    return s ? strokeColor(s.score) : 'stroke-red-500';
  }

  protected scoreClass(score: number): string {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-red-600';
  }

  protected hintOf = hint;

  protected verdict(r: KanjiScore): string {
    if (r.drawnStrokes !== r.expectedStrokes) {
      return `Dibujaste ${r.drawnStrokes} trazos y este kanji tiene ${r.expectedStrokes}.`;
    }
    if (r.score >= 90) return '¡Excelente!';
    if (r.score >= 75) return 'Muy bien';
    if (r.score >= 60) return 'Vas bien, revisa los trazos en amarillo o rojo';
    return 'Mira la animación y vuelve a intentarlo';
  }

  protected toAttr(points: Point[]): string {
    return points.map((p) => p.join(',')).join(' ');
  }
}
