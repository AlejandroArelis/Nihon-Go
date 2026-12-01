import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  KANA_QUIZ_CARD,
  buildKanaQuestion,
  cardKey,
  pick,
  ratingFromScore,
  reviewCard,
  shuffle,
  type CardKind,
  type KanaQuestion,
  type KanaQuizKind,
  type KanaScript,
  wordsFor,
} from '@nihon-go/shared';
import { ProgressStore } from '../review/progress-store';
import { PronounceCard, type PronounceTarget } from '../study/pronounce-card';
import { canRecord } from '../study/pronunciation';
import { StrokeCard, type StrokeResult } from '../study/stroke-card';
import { ModePicker, StudyMode } from '../study/study-mode';
import { faDumbbell, faTrophy } from '../study/icons';
import { KANA, KANA_BY_CHAR, KANA_WORDS, SCRIPT_LABEL, isScript, isStudied, kanaAsStrokeTarget } from './kana-data';
import { KanaQuizCard } from './kana-quiz-card';

type ItemKind = KanaQuizKind | 'stroke' | 'pronounce';
interface Item {
  kana: string;
  kind: ItemKind;
  retry: boolean;
}

const KIND_LABEL: Record<ItemKind, string> = { reading: 'Lectura', word: 'Palabra', sound: 'Sonido', dictation: 'Dictado', stroke: 'Trazo', pronounce: 'Pronunciación' };
const SIZES = [10, 20, 30];
/** Tarjeta de repaso de cada pregunta (la pronunciación no tiene tarjeta propia). */
const cardFor = (kind: ItemKind): CardKind | null => (kind === 'pronounce' ? null : kind === 'stroke' ? 'stroke' : KANA_QUIZ_CARD[kind]);

/**
 * /kana/refuerzo: preguntas al azar de kana aprendidos. Fallar devuelve la tarjeta al repaso
 * de hoy y repite la pregunta al final de la ronda.
 */
@Component({
  selector: 'app-kana-reinforce-page',
  imports: [RouterLink, FaIconComponent, KanaQuizCard, StrokeCard, PronounceCard, ModePicker],
  template: `
    <div class="mx-auto max-w-md">
      @if (!learned().length) {
        <section class="rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm">
          <h1 class="text-xl font-bold">Refuerzo de {{ label().toLowerCase() }}</h1>
          <p class="mt-2 text-stone-600">Todavía no aprendes {{ label().toLowerCase() }}. Empieza con el repaso.</p>
          <a [routerLink]="['/kana', script(), 'repaso']" class="btn-primary mt-4 inline-block">Ir al repaso</a>
        </section>
      } @else if (!started()) {
        <section class="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h1 class="text-xl font-bold">Refuerzo de {{ label().toLowerCase() }}</h1>
          <p class="mt-1 text-sm text-stone-600">
            Preguntas al azar de tus {{ learned().length }} kana aprendidos. Si fallas una, esa tarjeta vuelve al repaso
            de hoy y la pregunta se repite al final.
          </p>
          <p class="mt-4 text-sm font-medium">Preguntas</p>
          <div class="mt-1 grid grid-cols-3 gap-2">
            @for (n of sizes; track n) {
              <button type="button" class="rounded-xl border-2 py-2 font-bold" [class]="size() === n ? 'border-shu-600 bg-orange-50' : 'border-stone-200 bg-white'" (click)="size.set(n)">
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
            {{ item.kind === 'sound' && study.mode() === 'hard' ? kindLabel.dictation : kindLabel[item.kind] }}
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
          @for (a of [attempt()]; track a) {
            @if (item.kind === 'stroke') {
              <app-stroke-card [kanji]="strokeTarget()!" [mode]="study.mode()" prompt="Dibuja el kana que se lee" (done)="strokeDone($event)" />
            } @else if (item.kind === 'pronounce') {
              @if (pronounceTarget(); as t) {
                <app-pronounce-card [target]="t" (done)="$event === null ? skip() : result($event)" />
              }
            } @else if (question(); as q) {
              <app-kana-quiz-card [question]="q" [mode]="study.mode()" (answered)="result($event.correct)" />
            }
          }
        </section>
      } @else {
        <section class="rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm">
          <fa-icon [icon]="failed().length ? dumbbell : trophy" class="text-4xl" [class]="failed().length ? 'text-stone-500' : 'text-amber-500'" />
          <h1 class="mt-2 text-xl font-bold">Refuerzo terminado</h1>
          <p class="mt-1 text-stone-600">{{ firstTry() }} de {{ size() }} correctas a la primera.</p>
          @if (failed().length) {
            <p class="mt-3 text-sm text-stone-600">Volvieron al repaso de hoy:</p>
            <p class="font-jp mt-1 text-3xl">{{ failed().join(' ') }}</p>
          }
          <div class="mt-4 flex justify-center gap-2">
            <button type="button" class="btn-secondary" (click)="started.set(false)">Otra ronda</button>
            <a [routerLink]="failed().length ? ['/kana', script(), 'repaso'] : ['/kana', script()]" class="btn-primary">{{ failed().length ? 'Ir al repaso' : label() }}</a>
          </div>
        </section>
      }
    </div>
  `,
})
export class KanaReinforcePage {
  private readonly store = inject(ProgressStore);
  protected readonly study = inject(StudyMode);
  protected readonly kindLabel = KIND_LABEL;
  protected readonly sizes = SIZES;
  protected readonly size = signal(10);
  protected readonly started = signal(false);

  protected readonly trophy = faTrophy;
  protected readonly dumbbell = faDumbbell;
  /** De la ruta: hiragana o katakana. */
  readonly script = input.required<string>();
  protected readonly label = computed(() => (isScript(this.script()) ? SCRIPT_LABEL[this.script() as KanaScript] : 'Kana'));

  protected readonly learned = computed(() =>
    KANA.filter((k) => k.script === this.script() && isStudied(this.store.cards())(k.character)),
  );
  protected readonly queue = signal<Item[]>([]);
  protected readonly current = computed(() => this.queue()[0] ?? null);
  protected readonly question = signal<KanaQuestion | null>(null);
  /** Kana o palabra que hay que pronunciar (pregunta de pronunciación). */
  protected readonly pronounceTarget = signal<PronounceTarget | null>(null);
  protected readonly attempt = signal(0);
  protected readonly answered = signal(0);
  protected readonly firstTry = signal(0);
  protected readonly failed = signal<string[]>([]);
  private readonly sentToReview = new Set<string>();

  /** Objeto estable para la tarjeta de trazo (uno por kana, no uno por redibujo). */
  protected readonly strokeTarget = computed(() => {
    const k = this.current() && KANA_BY_CHAR.get(this.current()!.kana);
    return k ? kanaAsStrokeTarget(k) : null;
  });

  protected start() {
    const cards = this.store.cards();
    const learned = this.learned();
    const items: Item[] = [];
    const used = new Set<string>();
    for (let tries = 0; items.length < this.size() && tries < this.size() * 20; tries++) {
      const k = pick(learned);
      const kinds: ItemKind[] = ['reading', 'word', 'sound'];
      if (cards[cardKey(k.character, 'stroke')]) kinds.push('stroke');
      if (canRecord()) kinds.push('pronounce');
      const kind = pick(kinds);
      const key = `${k.character}:${kind}`;
      if (used.has(key) && used.size < learned.length * kinds.length) continue;
      used.add(key);
      items.push({ kana: k.character, kind, retry: false });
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

  private sendToReview(item: Item) {
    const kind = cardFor(item.kind);
    if (!kind) return;
    const key = cardKey(item.kana, kind);
    if (this.sentToReview.has(key)) return;
    this.sentToReview.add(key);
    const card = this.store.cards()[key];
    if (!card) return;
    const now = new Date();
    this.store.save(reviewCard(card, 1, now), { kanji: item.kana, kind, rating: 1, reviewedAt: now.toISOString() });
    if (!this.failed().includes(item.kana)) this.failed.update((f) => [...f, item.kana]);
  }

  private prepare() {
    this.attempt.update((n) => n + 1);
    const item = this.current();
    const k = item ? KANA_BY_CHAR.get(item.kana) : undefined;
    if (item?.kind === 'pronounce' && k) {
      // Una palabra con kana ya conocidos (si hay) o el kana solo.
      const words = wordsFor(k, KANA_WORDS, isStudied(this.store.cards()));
      const w = words.length && Math.random() < 0.6 ? pick(words) : undefined;
      this.pronounceTarget.set(
        w ? { text: w.word, reading: w.word, romaji: w.romaji, meaning: w.meaning } : { text: k.character, reading: k.character, romaji: k.romaji },
      );
      this.question.set(null);
      return;
    }
    if (!item || !k || item.kind === 'stroke') {
      this.question.set(null);
      return;
    }
    // En difícil, sonido se pregunta como dictado (escribir lo que oyes).
    const kind: KanaQuizKind = item.kind === 'sound' && this.study.mode() === 'hard' ? 'dictation' : (item.kind as KanaQuizKind);
    this.question.set(buildKanaQuestion(kind, k, KANA, KANA_WORDS, this.study.mode(), isStudied(this.store.cards())));
  }
}
