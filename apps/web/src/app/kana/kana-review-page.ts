import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  buildKanaQuestion,
  buildSession,
  cardKey,
  newCard,
  ratingFromScore,
  reviewCard,
  type KanaQuestion,
  type ReviewRating,
  type SessionItem,
} from '@nihon-go/shared';
import { ProgressStore } from '../review/progress-store';
import { StrokeCard, type StrokeResult } from '../study/stroke-card';
import { ModePicker, StudyMode } from '../study/study-mode';
import { KanaIntro } from './kana-intro';
import { KANA, KANA_BY_CHAR, KANA_WORDS, NEW_KANA_PER_DAY, isStudied, kanaAsStrokeTarget, kanaKinds, studyOrder } from './kana-data';
import { KanaQuizCard } from './kana-quiz-card';

const KIND_LABEL = { reading: 'Lectura', sound: 'Sonido', stroke: 'Trazo', meaning: 'Significado' } as const;
const REQUEUE_MS = 15 * 60 * 1000;

/** /kana/repaso: repaso del día de hiragana y katakana (FSRS, igual que los kanji). */
@Component({
  selector: 'app-kana-review-page',
  imports: [RouterLink, KanaQuizCard, KanaIntro, StrokeCard, ModePicker],
  template: `
    <div class="mx-auto max-w-md">
      @if (!started() && queue().length) {
        <section class="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h1 class="text-xl font-bold">Kana de hoy</h1>
          <p class="mt-1 text-sm text-stone-600">{{ queue().length }} tarjetas. Elige la dificultad:</p>
          <div class="mt-4"><app-mode-picker /></div>
          <button type="button" class="btn-primary mt-5 w-full" (click)="start()">Empezar</button>
        </section>
      } @else if (current(); as item) {
        <div class="mb-3 flex items-center justify-between text-sm text-stone-500">
          <span>
            {{ kindLabel[item.kind] }}
            @if (item.isNew) {
              <span class="ml-1 rounded-full bg-shu-600 px-2 py-0.5 text-xs text-white">nuevo</span>
            }
            <span class="ml-1 rounded-full bg-stone-100 px-2 py-0.5 text-xs">{{ study.mode() === 'easy' ? 'Fácil' : 'Difícil' }}</span>
          </span>
          <span>{{ done() }} / {{ done() + queue().length }}</span>
        </div>
        <div class="mb-4 h-1.5 overflow-hidden rounded-full bg-stone-200">
          <div class="h-full bg-shu-600 transition-all" [style.width.%]="(done() / (done() + queue().length)) * 100"></div>
        </div>
        <section class="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          @for (a of [attempt()]; track a) {
            @if (kanaOf(item); as k) {
              @if (needsIntro()) {
                <app-kana-intro [kana]="k" (continue)="markIntroduced(k.character)" />
              } @else if (item.kind === 'stroke') {
                <app-stroke-card [kanji]="strokeTarget(k)" [mode]="study.mode()" [isNew]="item.isNew" prompt="Dibuja el kana que se lee" (done)="rateStroke($event)" />
              } @else if (question(); as q) {
                <app-kana-quiz-card [question]="q" [mode]="study.mode()" (answered)="rate($event ? 3 : 1)" />
              }
            }
          }
        </section>
      } @else {
        <section class="rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm">
          <p class="text-4xl">🎉</p>
          <h1 class="mt-2 text-xl font-bold">{{ done() ? '¡Terminaste los kana de hoy!' : 'No tienes kana pendientes' }}</h1>
          @if (done()) {
            <p class="mt-1 text-stone-600">Repasaste {{ done() }} tarjetas, {{ correctCount() }} correctas a la primera.</p>
          }
          <div class="mt-4 flex justify-center gap-2">
            <a routerLink="/kana" class="btn-secondary">Kana</a>
            <a routerLink="/kana/refuerzo" class="btn-primary">Reforzar</a>
          </div>
        </section>
      }
    </div>
  `,
})
export class KanaReviewPage {
  private readonly store = inject(ProgressStore);
  protected readonly study = inject(StudyMode);
  protected readonly kindLabel = KIND_LABEL;
  protected readonly strokeTarget = kanaAsStrokeTarget;

  protected readonly queue = signal<SessionItem[]>(
    buildSession(studyOrder(this.store.cards()), this.store.cards(), { newPerDay: NEW_KANA_PER_DAY, kinds: kanaKinds }),
  );
  protected readonly current = computed(() => this.queue()[0] ?? null);
  protected readonly started = signal(false);
  protected readonly done = signal(0);
  protected readonly correctCount = signal(0);
  protected readonly introduced = signal(new Set<string>());
  protected readonly question = signal<KanaQuestion | null>(null);
  protected readonly attempt = signal(0);
  private readonly seen = new Set<string>();

  protected readonly needsIntro = computed(() => {
    const item = this.current();
    return !!item && item.isNew && item.kind !== 'stroke' && !this.introduced().has(item.kanji);
  });

  protected kanaOf(item: SessionItem) {
    return KANA_BY_CHAR.get(item.kanji) ?? null;
  }

  protected start() {
    this.started.set(true);
    this.prepare();
  }

  protected markIntroduced(c: string) {
    this.introduced.update((s) => new Set(s).add(c));
  }

  protected rateStroke(r: StrokeResult) {
    this.rate(r.usedGuide ? 1 : ratingFromScore(r.score), r.score);
  }

  protected rate(rating: ReviewRating, score?: number) {
    const item = this.current();
    if (!item) return;
    const now = new Date();
    const key = cardKey(item.kanji, item.kind);
    if (!this.seen.has(key)) {
      this.seen.add(key);
      if (rating >= 3) this.correctCount.update((n) => n + 1);
    }
    const card = this.store.cards()[key] ?? newCard(item.kanji, item.kind, now);
    const next = reviewCard(card, rating, now);
    this.store.save(next, { kanji: item.kanji, kind: item.kind, rating, score, reviewedAt: now.toISOString() });
    const rest = this.queue().slice(1);
    const again = new Date(next.due).getTime() - now.getTime() < REQUEUE_MS;
    this.queue.set(again ? [...rest, { ...item, isNew: false }] : rest);
    this.done.update((n) => n + 1);
    this.prepare();
  }

  /** Lectura: kana suelto o, si ya conoces los kana de una palabra, a veces la palabra. Sonido: elegir el kana. */
  private prepare() {
    this.attempt.update((n) => n + 1);
    const item = this.current();
    const k = item ? KANA_BY_CHAR.get(item.kanji) : undefined;
    if (!item || !k || item.kind === 'stroke') {
      this.question.set(null);
      return;
    }
    const known = isStudied(this.store.cards());
    const kind = item.kind === 'sound' ? 'sound' : !item.isNew && Math.random() < 0.5 ? 'word' : 'reading';
    this.question.set(buildKanaQuestion(kind, k, KANA, KANA_WORDS, this.study.mode(), known));
  }
}
