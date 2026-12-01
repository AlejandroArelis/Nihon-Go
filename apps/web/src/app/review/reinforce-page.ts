import { Component, computed, inject, signal } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faDumbbell, faTrophy } from '../study/icons';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import {
  QUIZ_CARD,
  buildQuestion,
  cardKey,
  pick,
  ratingFromScore,
  reviewCard,
  shuffle,
  type CardKind,
  type QuizKind,
  type QuizQuestion,
  wordKana,
} from '@nihon-go/shared';
import { catchError, of } from 'rxjs';
import { KanjiApi } from '../kanji/kanji-api';
import { QuizCard } from '../study/quiz-card';
import { PronounceCard, type PronounceTarget } from '../study/pronounce-card';
import { canRecord } from '../study/pronunciation';
import { StrokeCard, type StrokeResult } from '../study/stroke-card';
import { ModePicker, StudyMode } from '../study/study-mode';
import { ProgressStore } from './progress-store';

type ItemKind = QuizKind | 'stroke' | 'pronounce';

interface Item {
  kanji: string;
  kind: ItemKind;
  /** Segundo intento o posterior de una pregunta fallada. */
  retry: boolean;
}

const KIND_LABEL: Record<ItemKind, string> = {
  reading: 'Lectura',
  meaning: 'Significado',
  kanji: 'Elige el kanji',
  stroke: 'Trazo',
  pronounce: 'Pronunciación',
};

const SIZES = [10, 20, 30];

/** Tarjeta de repaso de cada pregunta (la pronunciación no tiene tarjeta propia). */
const cardFor = (kind: ItemKind): CardKind | null => (kind === 'pronounce' ? null : kind === 'stroke' ? 'stroke' : QUIZ_CARD[kind]);

/**
 * Refuerzo: preguntas al azar de kanji ya aprendidos, les toque repaso o no.
 * Acertar no cambia nada; fallar manda esa tarjeta de vuelta al repaso de hoy (como "Otra vez")
 * y la pregunta se repite al final de la sesión hasta acertarla.
 */
@Component({
  selector: 'app-reinforce-page',
  imports: [RouterLink, QuizCard, StrokeCard, PronounceCard, ModePicker, FaIconComponent],
  template: `
    <div class="mx-auto max-w-md">
      @if (quizData() === undefined) {
        <p class="text-stone-500">Preparando…</p>
      } @else if (!learned().length) {
        <section class="rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm">
          <h1 class="text-xl font-bold">Refuerzo</h1>
          <p class="mt-2 text-stone-600">Todavía no tienes kanji aprendidos. Empieza con el repaso de hoy.</p>
          <a routerLink="/repaso" class="btn-primary mt-4 inline-block">Ir al repaso</a>
        </section>
      } @else if (!started()) {
        <section class="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h1 class="text-xl font-bold">Refuerzo</h1>
          <p class="mt-1 text-sm text-stone-600">
            Preguntas al azar de tus {{ learned().length }} kanji aprendidos. Si fallas una, esa tarjeta vuelve al
            repaso de hoy y la pregunta se repite al final.
          </p>
          <p class="mt-4 text-sm font-medium">Preguntas</p>
          <div class="mt-1 grid grid-cols-3 gap-2">
            @for (n of sizes; track n) {
              <button
                type="button"
                class="rounded-xl border-2 py-2 font-bold"
                [class]="size() === n ? 'border-shu-600 bg-orange-50' : 'border-stone-200 bg-white'"
                (click)="size.set(n)"
              >
                {{ n }}
              </button>
            }
          </div>
          <p class="mt-4 text-sm font-medium">Dificultad</p>
          <div class="mt-1"><app-mode-picker /></div>
          <button type="button" class="btn-primary mt-5 w-full" (click)="start()" [disabled]="!study.canStart()">Empezar</button>
        </section>
      } @else if (current(); as item) {
        <div class="mb-3 flex items-center justify-between text-sm text-stone-500">
          <span>
            {{ kindLabel[item.kind] }}
            @if (item.retry) {
              <span class="ml-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800">otra vez</span>
            }
            <span class="ml-1 rounded-full bg-stone-100 px-2 py-0.5 text-xs">{{ study.mode() === 'easy' ? 'Fácil' : 'Difícil' }}</span>
          </span>
          <span>{{ answered() }} / {{ answered() + queue().length }}</span>
        </div>
        <div class="mb-4 h-1.5 overflow-hidden rounded-full bg-stone-200">
          <div class="h-full bg-shu-600 transition-all" [style.width.%]="(answered() / (answered() + queue().length)) * 100"></div>
        </div>
        <section class="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <!-- @for con la clave del intento: recrea la tarjeta aunque se repita la misma pregunta -->
          @for (a of [attempt()]; track a) {
            @if (item.kind === 'stroke') {
              @if (kanji.value(); as k) {
                <app-stroke-card [kanji]="k" [mode]="study.mode()" (done)="strokeDone($event)" />
              } @else {
                <p class="text-stone-500">Cargando…</p>
              }
            } @else if (item.kind === 'pronounce') {
              @if (pronounceTarget(); as t) {
                <app-pronounce-card [target]="t" (done)="$event === null ? skip() : result($event)" />
              }
            } @else if (question(); as q) {
              <app-quiz-card [question]="q" [mode]="study.mode()" (answered)="result($event)" />
            }
          }
        </section>
      } @else {
        <section class="rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm">
          <fa-icon [icon]="failed().length ? icons.again : icons.done" class="text-4xl" [class]="failed().length ? 'text-stone-500' : 'text-amber-500'" />
          <h1 class="mt-2 text-xl font-bold">Refuerzo terminado</h1>
          <p class="mt-1 text-stone-600">{{ firstTry() }} de {{ size() }} correctas a la primera.</p>
          @if (failed().length) {
            <p class="mt-3 text-sm text-stone-600">Volvieron al repaso de hoy:</p>
            <p class="font-jp mt-1 text-3xl">{{ failed().join(' ') }}</p>
          }
          <div class="mt-4 flex justify-center gap-2">
            <button type="button" class="btn-secondary" (click)="started.set(false)">Otra ronda</button>
            <a [routerLink]="failed().length ? '/repaso' : '/n5'" class="btn-primary">{{ failed().length ? 'Ir al repaso' : 'JLPT N5' }}</a>
          </div>
        </section>
      }
    </div>
  `,
})
export class ReinforcePage {
  protected readonly icons = { again: faDumbbell, done: faTrophy };
  private readonly api = inject(KanjiApi);
  private readonly store = inject(ProgressStore);
  protected readonly study = inject(StudyMode);

  protected readonly kindLabel = KIND_LABEL;
  protected readonly sizes = SIZES;
  protected readonly size = signal(10);
  protected readonly started = signal(false);

  protected readonly quizData = toSignal(this.api.quizData().pipe(catchError(() => of([]))));

  /** Kanji con al menos una tarjeta ya estudiada. */
  protected readonly learned = computed(() => {
    const data = this.quizData() ?? [];
    const cards = this.store.cards();
    return data.filter((k) => cards[cardKey(k.character, 'meaning')] || cards[cardKey(k.character, 'reading')]);
  });

  protected readonly queue = signal<Item[]>([]);
  protected readonly current = computed(() => this.queue()[0] ?? null);
  protected readonly question = signal<QuizQuestion | null>(null);
  /** Palabra que hay que pronunciar (pregunta de pronunciación). */
  protected readonly pronounceTarget = signal<PronounceTarget | null>(null);
  /** Cambia con cada pregunta para recrear la tarjeta. */
  protected readonly attempt = signal(0);
  protected readonly answered = signal(0);
  protected readonly firstTry = signal(0);
  /** Kanji cuyas tarjetas se mandaron al repaso en esta ronda. */
  protected readonly failed = signal<string[]>([]);
  private readonly sentToReview = new Set<string>();

  protected readonly kanji = rxResource({
    params: () => (this.current()?.kind === 'stroke' ? this.current()?.kanji : undefined),
    stream: ({ params }) => this.api.get(params),
  });

  protected start() {
    const cards = this.store.cards();
    const items: Item[] = [];
    const used = new Set<string>();
    const learned = this.learned();
    for (let tries = 0; items.length < this.size() && tries < this.size() * 20; tries++) {
      const k = pick(learned);
      const kinds: ItemKind[] = ['reading', 'meaning', 'kanji'];
      if (cards[cardKey(k.character, 'stroke')]) kinds.push('stroke');
      if (canRecord()) kinds.push('pronounce');
      const kind = pick(kinds);
      const key = `${k.character}:${kind}`;
      // Evita repetir la misma pregunta salvo que haya pocos kanji aprendidos.
      if (used.has(key) && used.size < learned.length * kinds.length) continue;
      used.add(key);
      items.push({ kanji: k.character, kind, retry: false });
    }
    this.queue.set(shuffle(items));
    this.answered.set(0);
    this.firstTry.set(0);
    this.failed.set([]);
    this.sentToReview.clear();
    this.started.set(true);
    this.prepare();
  }

  protected strokeDone(r: StrokeResult) {
    this.result(!r.usedGuide && ratingFromScore(r.score) > 1);
  }

  protected result(correct: boolean) {
    const item = this.current();
    if (!item) return;
    if (!item.retry) {
      this.answered.update((n) => n + 1);
      if (correct) this.firstTry.update((n) => n + 1);
    }
    if (!correct) this.sendToReview(item);
    const rest = this.queue().slice(1);
    // Repetir errores: la pregunta fallada vuelve al final hasta acertarla.
    this.queue.set(correct ? rest : [...rest, { ...item, retry: true }]);
    this.prepare();
  }

  /** Saltar (por ejemplo, sin poder hablar): no cuenta como acierto ni como fallo. */
  protected skip() {
    const item = this.current();
    if (!item) return;
    if (!item.retry) this.answered.update((n) => n + 1);
    this.queue.set(this.queue().slice(1));
    this.prepare();
  }

  /** Marca la tarjeta como olvidada (una vez por ronda) para que vuelva al repaso de hoy. */
  private sendToReview(item: Item) {
    const kind = cardFor(item.kind);
    if (!kind) return;
    const key = cardKey(item.kanji, kind);
    if (this.sentToReview.has(key)) return;
    this.sentToReview.add(key);
    const card = this.store.cards()[key];
    if (!card) return;
    const now = new Date();
    this.store.save(reviewCard(card, 1, now), { kanji: item.kanji, kind, rating: 1, reviewedAt: now.toISOString() });
    if (!this.failed().includes(item.kanji)) this.failed.update((f) => [...f, item.kanji]);
  }

  private prepare() {
    this.attempt.update((n) => n + 1);
    const item = this.current();
    const data = this.quizData() ?? [];
    const k = item && item.kind !== 'stroke' ? data.find((d) => d.character === item.kanji) : undefined;
    if (item?.kind === 'pronounce') {
      // Una palabra de ejemplo del kanji, evaluada contra su lectura en kana.
      const e = k ? pick(k.examples) : undefined;
      this.pronounceTarget.set(e ? { text: e.word, reading: wordKana(e), romaji: e.romaji.replace(/[[\]]/g, ''), meaning: e.meaning } : null);
      this.question.set(null);
      return;
    }
    this.question.set(item && k && item.kind !== 'stroke' ? buildQuestion(item.kind, k, data, this.study.mode()) : null);
  }
}
