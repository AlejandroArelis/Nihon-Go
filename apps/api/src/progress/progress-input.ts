import { BadRequestException } from '@nestjs/common';
import { ALL_CARD_KINDS, type CardKind, type ProgressCard, type ReviewLogEntry } from '@nihon-go/shared';

/** Validación del progreso que manda el navegador (no se confía en el cliente). */

function fail(message: string): never {
  throw new BadRequestException(message);
}

function obj(value: unknown, what: string): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) fail(`${what} no es válido`);
  return value as Record<string, unknown>;
}

function num(o: Record<string, unknown>, key: string, { int = false, min = 0, max = Infinity } = {}): number {
  const v = o[key];
  if (typeof v !== 'number' || !Number.isFinite(v) || v < min || v > max || (int && !Number.isInteger(v))) {
    fail(`Campo ${key} no es válido`);
  }
  return v;
}

function date(o: Record<string, unknown>, key: string, nullable = false): string | null {
  const v = o[key];
  if (v === null && nullable) return null;
  if (typeof v !== 'string' || Number.isNaN(Date.parse(v))) fail(`Fecha ${key} no es válida`);
  return new Date(v).toISOString();
}

function kanji(o: Record<string, unknown>): string {
  const v = o['kanji'];
  // Un kanji o kana (las combinaciones como きゃ tienen dos caracteres) o un punto de gramática "g:<id>".
  const ok = typeof v === 'string' && (([...v].length >= 1 && [...v].length <= 2) || /^g:[a-z0-9-]{1,40}$/.test(v));
  if (!ok) fail('Carácter no es válido');
  return v;
}

function kind(o: Record<string, unknown>): CardKind {
  const v = o['kind'];
  if (!ALL_CARD_KINDS.includes(v as CardKind)) fail('Tipo de tarjeta no es válido');
  return v as CardKind;
}

export function parseCard(value: unknown): ProgressCard {
  const o = obj(value, 'La tarjeta');
  return {
    kanji: kanji(o),
    kind: kind(o),
    due: date(o, 'due')!,
    stability: num(o, 'stability'),
    difficulty: num(o, 'difficulty'),
    scheduledDays: num(o, 'scheduledDays', { int: true }),
    learningSteps: num(o, 'learningSteps', { int: true }),
    reps: num(o, 'reps', { int: true }),
    lapses: num(o, 'lapses', { int: true }),
    state: num(o, 'state', { int: true, max: 3 }) as ProgressCard['state'],
    lastReview: date(o, 'lastReview', true),
    introducedAt: date(o, 'introducedAt')!,
  };
}

export function parseLog(value: unknown): ReviewLogEntry {
  const o = obj(value, 'El repaso');
  const score = o['score'];
  if (score !== undefined && score !== null && (typeof score !== 'number' || score < 0 || score > 100)) {
    fail('Campo score no es válido');
  }
  return {
    kanji: kanji(o),
    kind: kind(o),
    rating: num(o, 'rating', { int: true, min: 1, max: 4 }) as ReviewLogEntry['rating'],
    ...(typeof score === 'number' ? { score } : {}),
    reviewedAt: date(o, 'reviewedAt')!,
  };
}

export function parseList<T>(value: unknown, max: number, parse: (v: unknown) => T, what: string): T[] {
  if (!Array.isArray(value)) fail(`${what} debe ser una lista`);
  if (value.length > max) fail(`${what} tiene demasiados elementos`);
  return value.map(parse);
}
