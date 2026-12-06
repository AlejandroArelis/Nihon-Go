import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  GRAMMAR_EXERCISES_BY_CARD,
  buildGrammarExercise,
  buildSession,
  cardKey,
  grammarIdFromKey,
  newCard,
  reviewCard,
  type GrammarExercise,
  type SessionItem,
} from '@nihon-go/shared';
import { ProgressStore } from '../review/progress-store';
import { faTrophy } from '../study/icons';
import { ModePicker, StudyMode } from '../study/study-mode';
import { GrammarExerciseCard } from './grammar-exercise-card';
import { GRAMMAR_BY_ID, GRAMMAR_CARD_LABEL, GRAMMAR_N5, GRAMMAR_ORDER, grammarSession, isGrammarStudied, knownPieces } from './grammar-data';
import { GrammarLesson } from './grammar-lesson';
import { answerFrom, type QuizAnswer } from '../study/dictation-marks';

const REQUEUE_MS = 15 * 60 * 1000;

/**
 * /n5/gramatica/repaso: repaso espaciado de gramática. Un punto nuevo se presenta con su lección
 * y después se pregunta; cada repaso es un ejercicio al azar de ese punto (acierto = Bien).
 */
@Component({
  selector: 'app-grammar-review',
  imports: [RouterLink, FaIconComponent, GrammarExerciseCard, GrammarLesson, ModePicker],
  template: `
    <div class="mx-auto max-w-md">
      @if (!started() && items().length) {
        <section class="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h1 class="text-xl font-bold">Gramática: repaso de hoy</h1>
          <p class="mt-1 text-sm text-stone-600">{{ items().length }} tarjetas. Elige la dificultad:</p>
          <div class="mt-4"><app-mode-picker /></div>
          <button type="button" class="btn-primary mt-5 w-full" (click)="start()" [disabled]="!study.canStart()">Empezar</button>
        </section>
      } @else if (current(); as item) {
        <div class="mb-3 flex items-center justify-between text-sm text-stone-500">
          <span>
            Gramática · {{ cardLabel[item.kind] }}
            @if (item.isNew) {
              <span class="ml-1 rounded-full bg-shu-600 px-2 py-0.5 text-xs text-white">nuevo</span>
            }
            <span class="ml-1 rounded-full bg-stone-100 px-2 py-0.5 text-xs">{{ study.mode() === 'easy' ? 'Fácil' : 'Difícil' }}</span>
          </span>
          <span>{{ done() }} / {{ done() + items().length }}</span>
        </div>
        <div class="mb-4 h-1.5 overflow-hidden rounded-full bg-stone-200">
          <div class="h-full bg-shu-600 transition-all" [style.width.%]="(done() / (done() + items().length)) * 100"></div>
        </div>
        <section class="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          @for (a of [attempt()]; track a) {
            @if (needsIntro()) {
              <app-grammar-lesson [point]="point()!" [pronounce]="false" />
              <button type="button" class="btn-primary mt-5 w-full" (click)="markIntroduced(item.kanji)">Entendido, practícalo</button>
            } @else if (exercise(); as ex) {
              <app-grammar-exercise-card [exercise]="ex" [mode]="study.mode()" [known]="known()" (answered)="rate($event ?? answerFrom(false))" />
            }
          }
        </section>
      } @else {
        <section class="rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm">
          <fa-icon [icon]="trophy" class="text-4xl text-amber-500" />
          <h1 class="mt-2 text-xl font-bold">{{ done() ? '¡Terminaste la gramática de hoy!' : 'No tienes repasos de gramática pendientes' }}</h1>
          @if (done()) {
            <p class="mt-1 text-stone-600">Repasaste {{ done() }} tarjetas, {{ correctCount() }} correctas a la primera.</p>
          }
          <div class="mt-4 flex justify-center gap-2">
            <a routerLink="/n5/gramatica" class="btn-secondary">Gramática</a>
            <a routerLink="/n5/gramatica/refuerzo" class="btn-primary">Reforzar</a>
          </div>
        </section>
      }
    </div>
  `,
})
export class GrammarReviewPage {
  private readonly store = inject(ProgressStore);
  protected readonly study = inject(StudyMode);
  protected readonly trophy = faTrophy;
  /** Query param ?desde=g:<id>: "Estudiar desde aquí". */
  readonly desde = input<string>();

  private readonly initial = computed(() => {
    const startFrom = this.desde() && GRAMMAR_ORDER.includes(this.desde()!) ? this.desde() : undefined;
    return buildSession(GRAMMAR_ORDER, this.store.cards(), grammarSession(startFrom));
  });
  private readonly queue = signal<SessionItem[] | null>(null);
  protected readonly items = computed(() => this.queue() ?? this.initial());
  protected readonly current = computed(() => this.items()[0] ?? null);
  protected readonly point = computed(() => {
    const item = this.current();
    return item ? (GRAMMAR_BY_ID.get(grammarIdFromKey(item.kanji)) ?? null) : null;
  });
  protected readonly started = signal(false);
  protected readonly done = signal(0);
  protected readonly correctCount = signal(0);
  protected readonly introduced = signal(new Set<string>());
  protected readonly exercise = signal<GrammarExercise | null>(null);
  protected readonly attempt = signal(0);
  private readonly seen = new Set<string>();
  /** Puntos que ya se estudiaban al empezar (su tarjeta nueva de producción no repite la lección). */
  private studiedAtStart = new Set<string>();
  /** Piezas de gramática ya vistas (los ejercicios solo preguntan esas). */
  protected readonly known = signal<ReadonlySet<string> | undefined>(undefined);
  protected readonly cardLabel = GRAMMAR_CARD_LABEL;

  protected readonly answerFrom = answerFrom;

  protected readonly needsIntro = computed(() => {
    const item = this.current();
    return !!item && item.isNew && !this.introduced().has(item.kanji) && !this.studiedAtStart.has(item.kanji);
  });

  protected start() {
    this.studiedAtStart = new Set(GRAMMAR_ORDER.filter((k) => isGrammarStudied(this.store.cards(), grammarIdFromKey(k))));
    this.queue.set(this.initial());
    this.started.set(true);
    this.prepare();
  }

  protected markIntroduced(key: string) {
    this.introduced.update((s) => new Set(s).add(key));
    this.attempt.update((n) => n + 1);
  }

  protected rate(answer: QuizAnswer) {
    const item = this.current();
    if (!item) return;
    const now = new Date();
    const key = cardKey(item.kanji, item.kind);
    if (!this.seen.has(key)) {
      this.seen.add(key);
      if (answer.rating >= 3) this.correctCount.update((n) => n + 1);
    }
    const rating = answer.rating;
    const card = this.store.cards()[key] ?? newCard(item.kanji, item.kind, now);
    const next = reviewCard(card, rating, now);
    this.store.save(next, { kanji: item.kanji, kind: item.kind, rating, score: answer.score, reviewedAt: now.toISOString() });
    const rest = this.items().slice(1);
    const again = new Date(next.due).getTime() - now.getTime() < REQUEUE_MS;
    this.queue.set(again ? [...rest, { ...item, isNew: false }] : rest);
    this.done.update((n) => n + 1);
    this.prepare();
  }

  /**
   * Un ejercicio al azar del punto según la tarjeta: comprensión (completar, elegir, escuchar) o
   * producción (armar, transformar). Sin pronunciación: en el repaso no se puede saltar.
   */
  private prepare() {
    this.attempt.update((n) => n + 1);
    const g = this.point();
    const kinds = GRAMMAR_EXERCISES_BY_CARD[this.current()?.kind ?? 'grammar'];
    this.known.set(g ? knownPieces(this.store.cards(), g.id) : undefined);
    this.exercise.set(g ? buildGrammarExercise(g, GRAMMAR_N5, this.study.mode(), kinds, Math.random, this.known()) : null);
  }
}
