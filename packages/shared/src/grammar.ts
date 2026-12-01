/**
 * Gramática N5: puntos de gramática con explicación, ejemplos (con furigana y audio) y
 * ejercicios. Cada punto es una tarjeta de repaso ('grammar') con clave "g:<id>"; cada repaso
 * pregunta un ejercicio al azar de ese punto.
 */
import type { CardKind } from './kanji.js';
import { pick, shuffle, type QuizMode, type Rng } from './quiz.js';
import { scoreDictation, type DictationScore } from './dictation.js';

/** Fragmento de texto; si trae `reading`, se muestra como furigana sobre `text`. */
export interface Ruby {
  text: string;
  reading?: string;
}

export interface GrammarSentence {
  segments: Ruby[];
  /** Texto tal cual (con kanji). */
  text: string;
  /** Lectura completa en kana (para audio, dictado y pronunciación). */
  kana: string;
  translation: string;
}

export interface GrammarFill {
  type: 'fill';
  before: Ruby[];
  after: Ruby[];
  answer: string;
  options: string[];
  hint?: string;
  /** La oración completa (con la respuesta puesta). */
  full: GrammarSentence;
}

export interface GrammarOrderToken {
  segments: Ruby[];
  text: string;
}

export interface GrammarOrder {
  type: 'order';
  /** Fichas en el orden correcto. */
  tokens: GrammarOrderToken[];
  full: GrammarSentence;
}

export interface GrammarPoint {
  id: string;
  title: string;
  meaning: string;
  pattern: string;
  /** Párrafos con furigana. */
  explanation: Ruby[][];
  notes: Ruby[][];
  examples: GrammarSentence[];
  exercises: (GrammarFill | GrammarOrder)[];
}

export const GRAMMAR_CARD_KINDS: CardKind[] = ['grammar'];
export const grammarKey = (id: string) => `g:${id}`;
export const grammarIdFromKey = (key: string) => (key.startsWith('g:') ? key.slice(2) : key);

// ---------------------------------------------------------------------------
// Ejercicios
// ---------------------------------------------------------------------------

/**
 * fill: completar el hueco (fácil: opciones; difícil: teclear en kana).
 * order: tocar las fichas en orden.
 * translate: elegir la traducción de una oración.
 * listen: oír la oración (fácil: elegir la traducción; difícil: escribirla en kana).
 * pronounce: decir la oración en voz alta.
 */
export type GrammarExerciseKind = 'fill' | 'order' | 'translate' | 'listen' | 'pronounce';

export type GrammarExercise =
  | { kind: 'fill'; point: string; fill: GrammarFill; typed: boolean }
  | { kind: 'order'; point: string; order: GrammarOrder; shuffled: number[] }
  | { kind: 'translate'; point: string; sentence: GrammarSentence; options: string[] }
  | { kind: 'listen'; point: string; sentence: GrammarSentence; options: string[]; typed: boolean }
  | { kind: 'pronounce'; point: string; sentence: GrammarSentence };

function translationOptions(answer: string, point: GrammarPoint, all: GrammarPoint[], rng: Rng): string[] {
  const others = shuffle(
    [...new Set(all.filter((p) => p.id !== point.id).flatMap((p) => p.examples.map((e) => e.translation)))].filter(
      (t) => t !== answer,
    ),
    rng,
  );
  return shuffle([answer, ...others.slice(0, 3)], rng);
}

/** Desordena índices asegurando que no queden en el orden correcto. */
function scramble(n: number, rng: Rng): number[] {
  const ids = [...Array(n).keys()];
  if (n < 2) return ids;
  for (let i = 0; i < 10; i++) {
    const s = shuffle(ids, rng);
    if (s.some((v, j) => v !== j)) return s;
  }
  return [...ids].reverse();
}

/** Arma un ejercicio de un punto. `kinds` limita los tipos (p. ej. sin 'pronounce' si no hay micrófono). */
export function buildGrammarExercise(
  point: GrammarPoint,
  all: GrammarPoint[],
  mode: QuizMode,
  kinds: GrammarExerciseKind[] = ['fill', 'order', 'translate', 'listen'],
  rng: Rng = Math.random,
): GrammarExercise {
  const fills = point.exercises.filter((e): e is GrammarFill => e.type === 'fill');
  const orders = point.exercises.filter((e): e is GrammarOrder => e.type === 'order');
  const available = kinds.filter((k) => (k === 'fill' ? fills.length : k === 'order' ? orders.length : point.examples.length));
  const kind = pick(available.length ? available : ['translate'], rng);
  const sentence = pick(point.examples, rng);
  switch (kind) {
    case 'fill':
      return { kind, point: point.id, fill: pick(fills, rng), typed: mode === 'hard' };
    case 'order': {
      const order = pick(orders, rng);
      return { kind, point: point.id, order, shuffled: scramble(order.tokens.length, rng) };
    }
    case 'listen':
      return { kind, point: point.id, sentence, options: translationOptions(sentence.translation, point, all, rng), typed: mode === 'hard' };
    case 'pronounce':
      return { kind, point: point.id, sentence };
    default:
      return { kind: 'translate', point: point.id, sentence, options: translationOptions(sentence.translation, point, all, rng) };
  }
}

/** Quita espacios y signos de puntuación para comparar respuestas en kana. */
export const normalizeJapanese = (s: string) => s.replace(/[\s、。，．,.!?！？「」]/g, '');

/** ¿La respuesta tecleada (kana) coincide? Acepta la respuesta del hueco o la lectura completa. */
export function checkGrammarTyped(expected: string, input: string): boolean {
  return normalizeJapanese(input) === normalizeJapanese(expected);
}

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * ¿Lo tecleado es la oración? Cada palabra con furigana vale escrita en kanji o en kana
 * (el teclado japonés convierte ほん en 本), así que acepta cualquier mezcla: これは本です,
 * これはほんです...
 */
export function checkGrammarSentence(segments: Ruby[], input: string): boolean {
  const pattern = segments
    .map((s) => {
      const text = escapeRegExp(normalizeJapanese(s.text));
      return s.reading ? `(?:${text}|${escapeRegExp(normalizeJapanese(s.reading))})` : text;
    })
    .join('');
  return new RegExp(`^${pattern}$`).test(normalizeJapanese(input));
}

/** ¿Tiene letras latinas? (se pidió escribir con el teclado japonés). */
export const hasLatin = (s: string) => /[A-Za-zＡ-Ｚａ-ｚ]/.test(s);

/** Texto plano de una lista de fragmentos. */
export const rubyText = (r: Ruby[]) => r.map((s) => s.text).join('');
/** Lectura en kana de una lista de fragmentos. */
export const rubyKana = (r: Ruby[]) => r.map((s) => s.reading ?? s.text).join('');

/**
 * Puntaje del dictado de una oración: pasa a kana lo escrito en kanji (según la furigana de la
 * oración) y compara letra por letra con la lectura, sin puntuación.
 */
export function scoreGrammarDictation(sentence: GrammarSentence, input: string): DictationScore {
  const expected = normalizeJapanese(sentence.kana);
  if (checkGrammarSentence(sentence.segments, input)) return scoreDictation(expected, expected);
  let given = normalizeJapanese(input);
  const withReading = sentence.segments.filter((s) => s.reading).sort((x, y) => y.text.length - x.text.length);
  for (const s of withReading) given = given.split(normalizeJapanese(s.text)).join(normalizeJapanese(s.reading!));
  return scoreDictation(expected, given);
}
