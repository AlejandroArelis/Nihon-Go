import { Component, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import {
  buildSession,
  cardKey,
  newCard,
  ratingFromScore,
  reviewCard,
  scoreKanji,
  type KanjiDetail,
  type Point,
  type ReviewRating,
  type SessionItem,
} from '@nihon-go/shared';
import { KanjiApi } from '../kanji/kanji-api';
import { DrawingPad } from '../practice/drawing-pad';
import { NEW_KANJI_PER_DAY, ProgressStore } from './progress-store';

const KIND_LABEL = { meaning: 'Significado', reading: 'Lectura', stroke: 'Trazo' } as const;
const RATINGS: { value: ReviewRating; label: string; style: string }[] = [
  { value: 1, label: 'Otra vez', style: 'border-red-300 text-red-700' },
  { value: 2, label: 'Difícil', style: 'border-amber-300 text-amber-700' },
  { value: 3, label: 'Bien', style: 'border-emerald-300 text-emerald-700' },
  { value: 4, label: 'Fácil', style: 'border-sky-300 text-sky-700' },
];

/** Si una tarjeta vuelve a vencer en menos de esto, se repite al final de la sesión. */
const REQUEUE_MS = 15 * 60 * 1000;

@Component({
  selector: 'app-review-page',
  imports: [RouterLink, DrawingPad],
  template: `
    <div class="mx-auto max-w-md">
      @if (!started()) {
        <p class="text-stone-500">Preparando el repaso…</p>
      } @else if (current(); as item) {
        <div class="mb-3 flex items-center justify-between text-sm text-stone-500">
          <span>
            {{ kindLabel[item.kind] }}
            @if (item.isNew) {
              <span class="ml-1 rounded-full bg-shu-600 px-2 py-0.5 text-xs text-white">nuevo</span>
            }
          </span>
          <span>{{ done() }} / {{ done() + queue().length }}</span>
        </div>
        <div class="mb-4 h-1.5 overflow-hidden rounded-full bg-stone-200">
          <div class="h-full bg-shu-600 transition-all" [style.width.%]="(done() / (done() + queue().length)) * 100"></div>
        </div>

        @if (kanji.value(); as k) {
          <section class="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            @switch (item.kind) {
              @case ('stroke') {
                <p class="text-center text-sm text-stone-500">Dibuja el kanji que significa</p>
                <p class="text-center text-2xl font-bold">{{ k.meanings.join(', ') }}</p>
                <p class="font-jp mb-3 text-center text-stone-600">{{ readingsText(k) }}</p>
                @if (strokeScore() === null) {
                  <app-drawing-pad [(strokes)]="strokes" [guide]="item.isNew || showGuide() ? k.strokes : []" />
                  <div class="mt-3 flex items-center gap-2">
                    <button type="button" class="btn-secondary" (click)="strokes.update(s => s.slice(0, -1))" [disabled]="!strokes().length">Deshacer</button>
                    @if (!item.isNew) {
                      <button type="button" class="btn-secondary" (click)="showGuide.set(true)">Ver guía</button>
                    }
                    <button type="button" class="btn-primary ml-auto" (click)="finishStroke(k)" [disabled]="!strokes().length">Terminar</button>
                  </div>
                } @else {
                  <div class="flex items-center justify-center gap-4">
                    <span class="font-jp text-7xl">{{ k.character }}</span>
                    <span class="text-4xl font-bold" [class]="scoreClass(strokeScore()!)">{{ strokeScore() }}%</span>
                  </div>
                  @if (showGuide() && !item.isNew) {
                    <p class="mt-2 text-center text-xs text-stone-500">Usaste la guía, así que cuenta como "Otra vez".</p>
                  }
                  <button type="button" class="btn-primary mt-4 w-full" (click)="rateStroke()">Continuar</button>
                }
              }
              @default {
                <p class="font-jp text-center text-8xl">{{ k.character }}</p>
                <p class="mt-2 text-center text-sm text-stone-500">
                  {{ item.kind === 'meaning' ? '¿Qué significa?' : '¿Cómo se lee?' }}
                </p>
                @if (revealed()) {
                  <hr class="my-4 border-stone-200" />
                  @if (item.kind === 'meaning') {
                    <p class="text-center text-2xl font-bold">{{ k.meanings.join(', ') }}</p>
                    <p class="font-jp mt-1 text-center text-stone-600">{{ readingsText(k) }}</p>
                  } @else {
                    <dl class="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
                      @for (r of k.readings; track r.kana + r.type) {
                        <dt class="text-sm text-stone-500">{{ r.type === 'on' ? "On'yomi" : "Kun'yomi" }}</dt>
                        <dd><span class="font-jp text-lg">{{ r.kana }}</span> <span class="text-stone-500">· {{ r.romaji }}</span></dd>
                      }
                    </dl>
                    <ul class="mt-3 space-y-1 text-sm">
                      @for (e of k.examples.slice(0, 3); track e.word) {
                        <li>
                          <span class="font-jp text-base">{{ e.word }}</span>
                          <span class="font-jp ml-1">
                            @for (s of e.segments; track $index) {
                              <span [class]="s.kanji === k.character ? 'font-bold text-shu-600' : ''">{{ s.kana }}</span>
                            }
                          </span>
                          <span class="text-stone-500"> · {{ e.meaning }}</span>
                        </li>
                      }
                    </ul>
                  }
                  <div class="mt-5 grid grid-cols-4 gap-2">
                    @for (r of ratings; track r.value) {
                      <button type="button" class="rounded-lg border bg-white px-1 py-2 text-sm font-medium" [class]="r.style" (click)="rate(r.value)">
                        {{ r.label }}
                      </button>
                    }
                  </div>
                } @else {
                  <button type="button" class="btn-primary mt-5 w-full" (click)="revealed.set(true)">Mostrar respuesta</button>
                }
              }
            }
          </section>
        } @else {
          <p class="text-stone-500">Cargando…</p>
        }
      } @else {
        <section class="rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm">
          <p class="text-4xl">🎉</p>
          <h1 class="mt-2 text-xl font-bold">
            {{ done() ? '¡Terminaste el repaso de hoy!' : 'No tienes repasos pendientes' }}
          </h1>
          @if (done()) {
            <p class="mt-1 text-stone-600">Repasaste {{ done() }} tarjetas.</p>
          }
          <a routerLink="/" class="btn-primary mt-4 inline-block">Volver al inicio</a>
        </section>
      }
    </div>
  `,
})
export class ReviewPage {
  private readonly api = inject(KanjiApi);
  private readonly store = inject(ProgressStore);

  protected readonly kindLabel = KIND_LABEL;
  protected readonly ratings = RATINGS;

  protected readonly queue = signal<SessionItem[]>([]);
  protected readonly done = signal(0);
  protected readonly started = signal(false);

  protected readonly current = computed(() => this.queue()[0] ?? null);
  protected readonly revealed = signal(false);
  protected readonly strokes = signal<Point[][]>([]);
  protected readonly strokeScore = signal<number | null>(null);
  protected readonly showGuide = signal(false);

  protected readonly kanji = rxResource({
    params: () => this.current()?.kanji,
    stream: ({ params }) => this.api.get(params),
  });

  constructor() {
    this.api.list().subscribe({
      next: (list) => {
        this.queue.set(
          buildSession(
            list.map((k) => k.character),
            this.store.cards(),
            { newPerDay: NEW_KANJI_PER_DAY },
          ),
        );
        this.started.set(true);
      },
      error: () => this.started.set(true),
    });
  }

  protected readingsText(k: KanjiDetail): string {
    return k.readings.map((r) => r.kana).join('、');
  }

  protected scoreClass(score: number): string {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-red-600';
  }

  protected finishStroke(k: KanjiDetail) {
    this.strokeScore.set(scoreKanji(this.strokes(), k.strokes).score);
  }

  protected rateStroke() {
    const score = this.strokeScore() ?? 0;
    const item = this.current();
    // En una tarjeta ya aprendida, mirar la guía cuenta como haberla olvidado.
    const rating = item && !item.isNew && this.showGuide() ? 1 : ratingFromScore(score);
    this.rate(rating, score);
  }

  protected rate(rating: ReviewRating, score?: number) {
    const item = this.current();
    if (!item) return;
    const now = new Date();
    const key = cardKey(item.kanji, item.kind);
    const card = this.store.cards()[key] ?? newCard(item.kanji, item.kind, now);
    const next = reviewCard(card, rating, now);
    this.store.save(next, { kanji: item.kanji, kind: item.kind, rating, score, reviewedAt: now.toISOString() });

    const rest = this.queue().slice(1);
    const again = new Date(next.due).getTime() - now.getTime() < REQUEUE_MS;
    this.queue.set(again ? [...rest, { ...item, isNew: false }] : rest);
    this.done.update((n) => n + 1);

    this.revealed.set(false);
    this.strokes.set([]);
    this.strokeScore.set(null);
    this.showGuide.set(false);
  }
}
