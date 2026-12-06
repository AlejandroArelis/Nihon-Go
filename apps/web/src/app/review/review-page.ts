import { Component, computed, inject, input, signal } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faTrophy } from '../study/icons';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import {
  buildQuestion,
  buildSession,
  cardKey,
  newCard,
  ratingFromScore,
  reviewCard,
  type QuizQuestion,
  type ReviewRating,
  type SessionItem,
} from '@nihon-go/shared';
import { catchError, of } from 'rxjs';
import { KanjiApi } from '../kanji/kanji-api';
import { KanjiIntro } from '../study/kanji-intro';
import { QuizCard } from '../study/quiz-card';
import { StrokeCard, type StrokeResult } from '../study/stroke-card';
import { ModePicker, StudyMode } from '../study/study-mode';
import { NEW_KANJI_PER_DAY, ProgressStore } from './progress-store';

const KIND_LABEL = { meaning: 'Significado', reading: 'Lectura', stroke: 'Trazo', sound: 'Sonido', grammar: 'Gramática', 'grammar-use': 'Gramática' } as const;

/** Si una tarjeta vuelve a vencer en menos de esto, se repite al final de la sesión. */
const REQUEUE_MS = 15 * 60 * 1000;

/** Calificación automática: acertar = Bien, fallar = Otra vez. */
const ratingFor = (correct: boolean): ReviewRating => (correct ? 3 : 1);

@Component({
  selector: 'app-review-page',
  imports: [RouterLink, QuizCard, StrokeCard, KanjiIntro, ModePicker, FaIconComponent],
  template: `
    <div class="mx-auto max-w-md">
      @if (!ready()) {
        <p class="text-stone-500">Preparando el repaso…</p>
      } @else if (!started() && queue().length) {
        <section class="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h1 class="text-xl font-bold">Repaso de hoy</h1>
          <p class="mt-1 text-sm text-stone-600">{{ queue().length }} tarjetas. Elige la dificultad:</p>
          <div class="mt-4"><app-mode-picker /></div>
          <button type="button" class="btn-primary mt-5 w-full" (click)="start()" [disabled]="!study.canStart()">Empezar</button>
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

        @if (kanji.value(); as k) {
          <section class="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            @for (a of [attempt()]; track a) {
            @if (needsIntro()) {
              <app-kanji-intro [kanji]="k" (continue)="markIntroduced(k.character)" />
            } @else if (item.kind === 'stroke') {
              <app-stroke-card [kanji]="k" [mode]="study.mode()" [isNew]="item.isNew" (done)="rateStroke($event)" />
            } @else if (question(); as q) {
              <app-quiz-card [question]="q" [mode]="study.mode()" (answered)="rate(ratingFor($event))" />
            } @else {
              <p class="text-stone-500">Cargando…</p>
            }
            }
          </section>
        } @else {
          <p class="text-stone-500">Cargando…</p>
        }
      } @else {
        <section class="rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm">
          <fa-icon [icon]="trophy" class="text-4xl text-amber-500" />
          <h1 class="mt-2 text-xl font-bold">
            {{ done() ? '¡Terminaste el repaso de hoy!' : 'No tienes repasos pendientes' }}
          </h1>
          @if (done()) {
            <p class="mt-1 text-stone-600">Repasaste {{ done() }} tarjetas, {{ correctCount() }} correctas a la primera.</p>
          }
          <div class="mt-4 flex justify-center gap-2">
            <a routerLink="/n5" class="btn-secondary">JLPT N5</a>
            <a routerLink="/refuerzo" class="btn-primary">Reforzar lo aprendido</a>
          </div>
        </section>
      }
    </div>
  `,
})
export class ReviewPage {
  protected readonly trophy = faTrophy;
  private readonly api = inject(KanjiApi);
  private readonly store = inject(ProgressStore);
  protected readonly study = inject(StudyMode);

  protected readonly kindLabel = KIND_LABEL;
  protected readonly ratingFor = ratingFor;

  protected readonly queue = signal<SessionItem[]>([]);
  protected readonly done = signal(0);
  protected readonly correctCount = signal(0);
  private readonly listReady = signal(false);
  /** Query param ?desde=食: "Estudiar desde aquí". */
  readonly desde = input<string>();
  protected readonly started = signal(false);
  /** Kanji nuevos ya presentados en esta sesión. */
  protected readonly introduced = signal(new Set<string>());

  private readonly quizData = toSignal(this.api.quizData().pipe(catchError(() => of([]))));
  /** Lista de kanji y datos de quizzes cargados. */
  protected readonly ready = computed(() => this.listReady() && this.quizData() !== undefined);
  protected readonly current = computed(() => this.queue()[0] ?? null);
  /** Pregunta de la tarjeta actual (se arma al llegar a ella). */
  protected readonly question = signal<QuizQuestion | null>(null);
  /** Cambia con cada tarjeta para recrear el componente aunque se repita el mismo kanji. */
  protected readonly attempt = signal(0);
  /** Tarjetas ya calificadas una vez (para contar aciertos a la primera). */
  private readonly seen = new Set<string>();

  protected readonly kanji = rxResource({
    params: () => this.current()?.kanji,
    stream: ({ params }) => this.api.get(params),
  });

  protected readonly needsIntro = computed(() => {
    const item = this.current();
    return !!item && item.isNew && item.kind !== 'stroke' && !this.introduced().has(item.kanji);
  });

  constructor() {
    this.api.list().subscribe({
      next: (list) => {
        const order = list.map((k) => k.character);
        const startFrom = this.desde() && order.includes(this.desde()!) ? this.desde() : undefined;
        this.queue.set(buildSession(order, this.store.cards(), { newPerDay: NEW_KANJI_PER_DAY, startFrom }));
        this.listReady.set(true);
      },
      error: () => this.listReady.set(true),
    });
  }

  protected start() {
    this.started.set(true);
    this.prepareQuestion();
  }

  protected markIntroduced(character: string) {
    this.introduced.update((s) => new Set(s).add(character));
  }

  protected rateStroke(result: StrokeResult) {
    this.rate(result.usedGuide ? 1 : ratingFromScore(result.score), result.score);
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
    this.prepareQuestion();
  }

  /** Arma la pregunta para la tarjeta actual: lectura -> quiz de lectura; significado -> significado o inverso. */
  private prepareQuestion() {
    this.attempt.update((n) => n + 1);
    const item = this.current();
    const data = this.quizData() ?? [];
    const k = item && data.find((d) => d.character === item.kanji);
    if (!item || item.kind === 'stroke' || !k) {
      this.question.set(null);
      return;
    }
    const kind = item.kind === 'reading' ? 'reading' : item.isNew || Math.random() < 0.5 ? 'meaning' : 'kanji';
    this.question.set(buildQuestion(kind, k, data, this.study.mode()));
  }
}
