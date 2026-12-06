import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  buildGrammarExercise,
  cardKey,
  grammarCardFor,
  grammarKey,
  pick,
  reviewCard,
  type CardKind,
  type GrammarExercise,
  type GrammarExerciseKind,
} from '@nihon-go/shared';
import { ProgressStore } from '../review/progress-store';
import { faDumbbell, faTrophy } from '../study/icons';
import { canRecord } from '../study/pronunciation';
import { ModePicker, StudyMode } from '../study/study-mode';
import { GrammarExerciseCard } from './grammar-exercise-card';
import { ALL_GRAMMAR_EXERCISES, GRAMMAR_N5, isGrammarStudied, knownPieces } from './grammar-data';

interface Item {
  id: string;
  retry: boolean;
}

const SIZES = [10, 20, 30];

/**
 * /n5/gramatica/refuerzo: ejercicios al azar de los puntos ya estudiados (incluye pronunciación).
 * Fallar devuelve el punto al repaso de hoy y repite el ejercicio al final.
 */
@Component({
  selector: 'app-grammar-reinforce',
  imports: [RouterLink, FaIconComponent, GrammarExerciseCard, ModePicker],
  template: `
    <div class="mx-auto max-w-md">
      @if (!learned().length) {
        <section class="rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm">
          <h1 class="text-xl font-bold">Refuerzo de gramática</h1>
          <p class="mt-2 text-stone-600">Todavía no estudias ningún punto de gramática. Empieza con el repaso.</p>
          <a routerLink="/n5/gramatica/repaso" class="btn-primary mt-4 inline-block">Ir al repaso</a>
        </section>
      } @else if (!started()) {
        <section class="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h1 class="text-xl font-bold">Refuerzo de gramática</h1>
          <p class="mt-1 text-sm text-stone-600">
            Ejercicios al azar de tus {{ learned().length }} puntos estudiados. Si fallas uno, ese punto vuelve al repaso de hoy y
            el ejercicio se repite al final.
          </p>
          <p class="mt-4 text-sm font-medium">Ejercicios</p>
          <div class="mt-1 grid grid-cols-3 gap-2">
            @for (n of sizes; track n) {
              <button type="button" class="rounded-xl border-2 py-2 font-bold" [class]="size() === n ? 'border-shu-600 bg-orange-50' : 'border-stone-200 bg-white'" (click)="size.set(n)">{{ n }}</button>
            }
          </div>
          <p class="mt-4 text-sm font-medium">Dificultad</p>
          <div class="mt-1"><app-mode-picker /></div>
          <button type="button" class="btn-primary mt-5 w-full" (click)="start()" [disabled]="!study.canStart()">Empezar</button>
        </section>
      } @else if (current(); as item) {
        <div class="mb-3 flex items-center justify-between text-sm text-stone-500">
          <span>
            Gramática
            @if (item.retry) {
              <span class="ml-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800">otra vez</span>
            }
          </span>
          <span>{{ answered() }} / {{ answered() + queue().length }}</span>
        </div>
        <div class="mb-4 h-1.5 overflow-hidden rounded-full bg-stone-200">
          <div class="h-full bg-shu-600 transition-all" [style.width.%]="(answered() / (answered() + queue().length)) * 100"></div>
        </div>
        <section class="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          @for (a of [attempt()]; track a) {
            @if (exercise(); as ex) {
              <app-grammar-exercise-card [exercise]="ex" [mode]="study.mode()" [known]="known()" (answered)="$event === null ? skip() : result($event.correct)" />
            }
          }
        </section>
      } @else {
        <section class="rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm">
          <fa-icon [icon]="failed().length ? icons.again : icons.done" class="text-4xl" [class]="failed().length ? 'text-stone-500' : 'text-amber-500'" />
          <h1 class="mt-2 text-xl font-bold">Refuerzo terminado</h1>
          <p class="mt-1 text-stone-600">{{ firstTry() }} de {{ answered() }} correctas a la primera.</p>
          @if (failed().length) {
            <p class="mt-3 text-sm text-stone-600">Volvieron al repaso de hoy: {{ failed().join(', ') }}</p>
          }
          <div class="mt-4 flex justify-center gap-2">
            <button type="button" class="btn-secondary" (click)="started.set(false)">Otra ronda</button>
            <a [routerLink]="failed().length ? '/n5/gramatica/repaso' : '/n5/gramatica'" class="btn-primary">{{ failed().length ? 'Ir al repaso' : 'Gramática' }}</a>
          </div>
        </section>
      }
    </div>
  `,
})
export class GrammarReinforcePage {
  private readonly store = inject(ProgressStore);
  /** Piezas de los puntos estudiados (los ejercicios solo preguntan esas). */
  protected readonly known = signal<ReadonlySet<string> | undefined>(undefined);
  protected readonly study = inject(StudyMode);
  protected readonly icons = { again: faDumbbell, done: faTrophy };
  protected readonly sizes = SIZES;
  protected readonly size = signal(10);
  protected readonly started = signal(false);

  protected readonly learned = computed(() => GRAMMAR_N5.filter((g) => isGrammarStudied(this.store.cards(), g.id)));
  protected readonly queue = signal<Item[]>([]);
  protected readonly current = computed(() => this.queue()[0] ?? null);
  protected readonly exercise = signal<GrammarExercise | null>(null);
  protected readonly attempt = signal(0);
  protected readonly answered = signal(0);
  protected readonly firstTry = signal(0);
  protected readonly failed = signal<string[]>([]);
  private readonly sentToReview = new Set<string>();

  protected start() {
    const learned = this.learned();
    this.queue.set(Array.from({ length: this.size() }, () => ({ id: pick(learned).id, retry: false })));
    this.answered.set(0);
    this.firstTry.set(0);
    this.failed.set([]);
    this.sentToReview.clear();
    this.started.set(true);
    this.prepare();
  }

  protected result(correct: boolean) {
    const item = this.current();
    if (!item) return;
    if (!item.retry) {
      this.answered.update((n) => n + 1);
      if (correct) this.firstTry.update((n) => n + 1);
    }
    if (!correct) this.sendToReview(item.id, grammarCardFor(this.exercise()?.kind ?? 'fill'));
    const rest = this.queue().slice(1);
    this.queue.set(correct ? rest : [...rest, { ...item, retry: true }]);
    this.prepare();
  }

  protected skip() {
    const item = this.current();
    if (!item) return;
    this.queue.set(this.queue().slice(1));
    this.prepare();
  }

  /** El fallo devuelve al repaso de hoy la tarjeta del tipo de ejercicio (comprensión o producción). */
  private sendToReview(id: string, kind: CardKind) {
    const key = cardKey(grammarKey(id), kind);
    if (this.sentToReview.has(key)) return;
    this.sentToReview.add(key);
    const card = this.store.cards()[key];
    if (!card) return;
    const now = new Date();
    this.store.save(reviewCard(card, 1, now), { kanji: grammarKey(id), kind, rating: 1, reviewedAt: now.toISOString() });
    const title = GRAMMAR_N5.find((g) => g.id === id)?.title ?? id;
    if (!this.failed().includes(title)) this.failed.update((f) => [...f, title]);
  }

  private prepare() {
    this.attempt.update((n) => n + 1);
    const item = this.current();
    const g = item && GRAMMAR_N5.find((p) => p.id === item.id);
    const kinds: GrammarExerciseKind[] = [...ALL_GRAMMAR_EXERCISES];
    if (canRecord()) kinds.push('pronounce');
    this.known.set(knownPieces(this.store.cards()));
    this.exercise.set(g ? buildGrammarExercise(g, GRAMMAR_N5, this.study.mode(), kinds, Math.random, this.known()) : null);
  }
}
