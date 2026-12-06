/**
 * Repaso espaciado con FSRS (https://github.com/open-spaced-repetition/ts-fsrs).
 *
 * Cada kanji tiene tres tarjetas por usuario: significado, lectura y trazo.
 * Las fechas se guardan como texto ISO para poder serializarlas (navegador o API).
 */
import { createEmptyCard, fsrs, generatorParameters, type Card, type Grade } from 'ts-fsrs';
import type { CardKind } from './kanji.js';

/** Tarjetas de cada kanji. */
export const CARD_KINDS: CardKind[] = ['meaning', 'reading', 'stroke'];
/** Todos los tipos de tarjeta (kanji y kana). */
export const ALL_CARD_KINDS: CardKind[] = ['meaning', 'reading', 'stroke', 'sound', 'grammar', 'grammar-use'];

/** 1 olvidado, 2 difícil, 3 bien, 4 fácil (igual que Rating de FSRS). */
export type ReviewRating = 1 | 2 | 3 | 4;

/** 0 nueva, 1 aprendiendo, 2 repaso, 3 reaprendiendo. */
export type CardState = 0 | 1 | 2 | 3;

export interface ProgressCard {
  kanji: string;
  kind: CardKind;
  due: string;
  stability: number;
  difficulty: number;
  scheduledDays: number;
  learningSteps: number;
  reps: number;
  lapses: number;
  state: CardState;
  lastReview: string | null;
  /** Fecha en que se estudió por primera vez. */
  introducedAt: string;
}

export interface ReviewLogEntry {
  kanji: string;
  kind: CardKind;
  rating: ReviewRating;
  /** Porcentaje del trazo, solo en tarjetas de trazo. */
  score?: number;
  reviewedAt: string;
}

export interface SessionItem {
  kanji: string;
  kind: CardKind;
  isNew: boolean;
}

export const cardKey = (kanji: string, kind: CardKind) => `${kanji}:${kind}`;

const scheduler = fsrs(generatorParameters({ enable_fuzz: true }));

function toFsrs(c: ProgressCard): Card {
  return {
    due: new Date(c.due),
    stability: c.stability,
    difficulty: c.difficulty,
    scheduled_days: c.scheduledDays,
    learning_steps: c.learningSteps,
    reps: c.reps,
    lapses: c.lapses,
    state: c.state,
    last_review: c.lastReview ? new Date(c.lastReview) : undefined,
  } as Card;
}

function fromFsrs(kanji: string, kind: CardKind, c: Card, introducedAt: string): ProgressCard {
  return {
    kanji,
    kind,
    due: c.due.toISOString(),
    stability: c.stability,
    difficulty: c.difficulty,
    scheduledDays: c.scheduled_days,
    learningSteps: c.learning_steps,
    reps: c.reps,
    lapses: c.lapses,
    state: c.state as CardState,
    lastReview: c.last_review ? c.last_review.toISOString() : null,
    introducedAt,
  };
}

/** Tarjeta nueva para un kanji y un tipo de repaso. */
export function newCard(kanji: string, kind: CardKind, now = new Date()): ProgressCard {
  return fromFsrs(kanji, kind, createEmptyCard(now), now.toISOString());
}

/** Aplica una respuesta y devuelve la tarjeta con su próxima fecha de repaso. */
export function reviewCard(card: ProgressCard, rating: ReviewRating, now = new Date()): ProgressCard {
  const next = scheduler.next(toFsrs(card), now, rating as Grade).card;
  return fromFsrs(card.kanji, card.kind, next, card.introducedAt);
}

export const isDue = (card: ProgressCard, now = new Date()) => new Date(card.due) <= now;

const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

export interface SessionOptions {
  /** Caracteres nuevos por día (cada uno trae todas sus tarjetas). */
  newPerDay: number;
  now?: Date;
  /** Tarjetas de cada carácter (por defecto las de kanji). */
  kinds?: (character: string) => CardKind[];
  /**
   * "Estudiar desde aquí": los nuevos empiezan en este carácter (los anteriores sin estudiar se
   * saltan), van antes que los vencidos y no cuentan contra el límite de hoy.
   */
  startFrom?: string;
  /**
   * Agrega como nuevas las tarjetas que le faltan a un carácter ya estudiado (p. ej. una tarjeta
   * que se añadió después). No cuentan contra el límite de nuevos.
   */
  fillMissingKinds?: boolean;
}

/**
 * Arma la sesión de hoy: primero las tarjetas vencidas (las más atrasadas antes)
 * y después caracteres nuevos, en el orden de la lista, hasta el límite diario.
 * Solo cuenta los caracteres de la lista (así el repaso de kanji no mezcla kana y viceversa).
 */
export function buildSession(
  kanjiOrder: string[],
  cards: Record<string, ProgressCard>,
  { newPerDay, now = new Date(), kinds = () => CARD_KINDS, startFrom, fillMissingKinds }: SessionOptions,
): SessionItem[] {
  const inDeck = new Set(kanjiOrder);
  const all = Object.values(cards).filter((c) => inDeck.has(c.kanji));
  const due = all
    .filter((c) => isDue(c, now))
    .sort((a, b) => a.due.localeCompare(b.due))
    .map((c) => ({ kanji: c.kanji, kind: c.kind, isNew: false }));

  const studied = new Set(all.map((c) => c.kanji));
  const introducedToday = new Set(all.filter((c) => sameDay(new Date(c.introducedAt), now)).map((c) => c.kanji));
  const from = startFrom ? Math.max(0, kanjiOrder.indexOf(startFrom)) : 0;
  const remaining = startFrom ? newPerDay : Math.max(0, newPerDay - introducedToday.size);
  const fresh = kanjiOrder
    .slice(from)
    .filter((k) => !studied.has(k))
    .slice(0, remaining)
    .flatMap((kanji) => kinds(kanji).map((kind) => ({ kanji, kind, isNew: true })));

  const missing = fillMissingKinds
    ? kanjiOrder
        .filter((k) => studied.has(k))
        .flatMap((kanji) => kinds(kanji).filter((kind) => !cards[cardKey(kanji, kind)]).map((kind) => ({ kanji, kind, isNew: true })))
    : [];

  return startFrom ? [...fresh, ...due, ...missing] : [...due, ...missing, ...fresh];
}

/** Primer carácter que se introduciría como nuevo en la próxima sesión (null si ninguno). */
export function nextNew(kanjiOrder: string[], cards: Record<string, ProgressCard>): string | null {
  const studied = new Set(Object.values(cards).map((c) => c.kanji));
  return kanjiOrder.find((k) => !studied.has(k)) ?? null;
}

/** Resumen del avance: vistos y dominados (todas sus tarjetas en repaso con estabilidad ≥ 21 días). */
export function progressSummary(
  kanjiOrder: string[],
  cards: Record<string, ProgressCard>,
  now = new Date(),
  kinds: (character: string) => CardKind[] = () => CARD_KINDS,
) {
  let seen = 0;
  let mastered = 0;
  for (const k of kanjiOrder) {
    const expected = kinds(k);
    const own = expected.map((kind) => cards[cardKey(k, kind)]).filter(Boolean);
    if (own.length) seen++;
    if (own.length === expected.length && own.every((c) => c.state === 2 && c.stability >= 21)) mastered++;
  }
  const inDeck = new Set(kanjiOrder);
  const due = Object.values(cards).filter((c) => inDeck.has(c.kanji) && isDue(c, now)).length;
  return { total: kanjiOrder.length, seen, mastered, due };
}
