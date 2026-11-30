/**
 * Quizzes a partir de los ejemplos de cada kanji.
 *
 * - reading: en una palabra de ejemplo, ¿cómo se lee el kanji? (一つ -> ひと / いち / いつ)
 * - meaning: ¿qué significa la palabra de ejemplo?
 * - kanji (inverso): se muestra la palabra con el kanji oculto, su lectura y significado;
 *   ¿cuál kanji va ahí?
 *
 * Modo fácil: con opciones. Modo difícil: lectura y significado se teclean (romaji o kana);
 * el quiz inverso usa más opciones.
 */
import type { CardKind, Example, KanjiDetail, Reading } from './kanji.js';
import { isKana, katakanaToHiragana, readingStem, romajiToHiragana } from './kana.js';

export type QuizMode = 'easy' | 'hard';
export type QuizKind = 'reading' | 'meaning' | 'kanji';

/** Datos de un kanji que necesitan los quizzes (sin trazos). */
export type QuizKanji = Pick<KanjiDetail, 'character' | 'meanings' | 'readings' | 'examples'>;

export interface QuizQuestion {
  kind: QuizKind;
  /** Kanji que se evalúa. */
  kanji: string;
  example: Example;
  /** Índice del segmento del kanji en la palabra (si aparece dos veces, el primero). */
  segmentIndex: number;
  /** Respuesta correcta tal como se muestra. */
  answer: string;
  /** Opciones (incluye la respuesta) en modo fácil y en el quiz inverso. */
  options: string[];
  /** Solo lectura: romaji de la parte del kanji, p. ej. "hito". */
  answerRomaji?: string;
}

/** Tarjeta de repaso que evalúa cada tipo de quiz. */
export const QUIZ_CARD: Record<QuizKind, CardKind> = { reading: 'reading', meaning: 'meaning', kanji: 'meaning' };

export type Rng = () => number;

export function shuffle<T>(items: T[], rng: Rng = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const pick = <T>(items: T[], rng: Rng = Math.random): T => items[Math.floor(rng() * items.length)];

/** Toma hasta n elementos distintos de candidates que no estén en exclude, al azar. */
function takeDistinct(candidates: string[], n: number, exclude: Set<string>, rng: Rng): string[] {
  const out: string[] = [];
  for (const c of shuffle([...new Set(candidates)], rng)) {
    if (out.length >= n) break;
    if (!exclude.has(c)) {
      out.push(c);
      exclude.add(c);
    }
  }
  return out;
}

const segmentOf = (k: QuizKanji, e: Example) => e.segments.findIndex((s) => s.kanji === k.character);

/** Romaji de la n-ésima parte entre corchetes: "[ichi]gatsu" -> "ichi". */
function bracketRomaji(romaji: string, n: number): string | undefined {
  return [...romaji.matchAll(/\[([^\]]+)\]/g)][n]?.[1];
}

function readingOptions(k: QuizKanji, answer: string, pool: QuizKanji[], count: number, rng: Rng): string[] {
  const exclude = new Set([answer]);
  // Primero las otras lecturas del mismo kanji (lo que de verdad confunde) y las variantes
  // que aparecen en sus otros ejemplos (ろっ, みっ...).
  const own = [
    ...k.readings.map((r: Reading) => readingStem(r.kana)),
    ...k.examples.flatMap((e) => e.segments.filter((s) => s.kanji === k.character).map((s) => s.kana)),
  ];
  const result = takeDistinct(own, count - 1, exclude, rng);
  if (result.length < count - 1) {
    // Rellenar con lecturas de otros kanji de longitud parecida.
    const others = pool
      .filter((o) => o.character !== k.character)
      .flatMap((o) => o.readings.map((r) => readingStem(r.kana)))
      .filter((r) => Math.abs(r.length - answer.length) <= 1);
    result.push(...takeDistinct(others, count - 1 - result.length, exclude, rng));
  }
  return shuffle([answer, ...result], rng);
}

function meaningOptions(k: QuizKanji, answer: string, pool: QuizKanji[], count: number, rng: Rng): string[] {
  const exclude = new Set([answer]);
  const others = pool.filter((o) => o.character !== k.character).flatMap((o) => o.examples.map((e) => e.meaning));
  const own = k.examples.map((e) => e.meaning);
  const result = takeDistinct(others, count - 1, exclude, rng);
  if (result.length < count - 1) result.push(...takeDistinct(own, count - 1 - result.length, exclude, rng));
  return shuffle([answer, ...result], rng);
}

function kanjiOptions(k: QuizKanji, example: Example, pool: QuizKanji[], count: number, rng: Rng): string[] {
  // No ofrecer kanji que también estén en la palabra (serían respuestas "medio correctas").
  const exclude = new Set([k.character, ...example.segments.flatMap((s) => (s.kanji ? [s.kanji] : []))]);
  const others = takeDistinct(
    pool.map((o) => o.character),
    count - 1,
    exclude,
    rng,
  );
  return shuffle([k.character, ...others], rng);
}

/**
 * Arma una pregunta del tipo pedido sobre un ejemplo al azar del kanji.
 * pool: kanji para sacar opciones incorrectas (idealmente los ya aprendidos, completado con el resto).
 */
export function buildQuestion(
  kind: QuizKind,
  k: QuizKanji,
  pool: QuizKanji[],
  mode: QuizMode,
  rng: Rng = Math.random,
): QuizQuestion {
  const examples = k.examples.filter((e) => segmentOf(k, e) >= 0);
  const example = pick(examples.length ? examples : k.examples, rng);
  const segmentIndex = Math.max(0, segmentOf(k, example));
  const count = mode === 'easy' ? 4 : 8;

  switch (kind) {
    case 'reading': {
      const answer = example.segments[segmentIndex].kana;
      return {
        kind,
        kanji: k.character,
        example,
        segmentIndex,
        answer,
        answerRomaji: bracketRomaji(example.romaji, 0),
        options: readingOptions(k, answer, pool, 4, rng),
      };
    }
    case 'meaning':
      return {
        kind,
        kanji: k.character,
        example,
        segmentIndex,
        answer: example.meaning,
        options: meaningOptions(k, example.meaning, pool, 4, rng),
      };
    case 'kanji':
      return {
        kind,
        kanji: k.character,
        example,
        segmentIndex,
        answer: k.character,
        options: kanjiOptions(k, example, pool, count, rng),
      };
  }
}

/** ¿El tipo de quiz se responde tecleando en este modo? (El inverso siempre es con opciones.) */
export const isTyped = (kind: QuizKind, mode: QuizMode) => mode === 'hard' && kind !== 'kanji';

// ---------------------------------------------------------------------------
// Revisión de respuestas tecleadas
// ---------------------------------------------------------------------------

/** Normaliza texto en español: minúsculas, sin acentos, sin paréntesis ni puntuación ni artículos. */
export function normalizeMeaning(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\(.*?\)/g, ' ')
    .replace(/[^a-z0-9ñ ]/g, ' ')
    .replace(/\b(el|la|los|las|un|una|unos|unas|de|del|a|al)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Distancia de edición (para tolerar errores de dedo). */
export function levenshtein(a: string, b: string): number {
  const dp = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[b.length];
}

function closeEnough(input: string, expected: string): boolean {
  if (!input || !expected) return false;
  if (input === expected) return true;
  const tolerance = expected.length >= 8 ? 2 : expected.length >= 4 ? 1 : 0;
  return levenshtein(input, expected) <= tolerance;
}

/** Variantes aceptables de un significado: "uno (una cosa)" -> ["uno", "uno una cosa"]; "a, b" -> ["a", "b"]. */
export function meaningVariants(meaning: string): string[] {
  const parts = meaning.split(/[,;/]| o /);
  const variants = new Set<string>();
  for (const p of [meaning, ...parts]) {
    variants.add(normalizeMeaning(p));
    variants.add(normalizeMeaning(p.replace(/[()]/g, ' ')));
  }
  variants.delete('');
  return [...variants];
}

/** Revisa una respuesta tecleada en modo difícil. */
export function checkTyped(q: QuizQuestion, input: string): boolean {
  const raw = input.trim();
  if (!raw) return false;
  if (q.kind === 'reading') {
    const compact = raw.replace(/\s/g, '');
    if (isKana(compact)) return katakanaToHiragana(compact) === q.answer;
    const romaji = compact.toLowerCase();
    if (q.answerRomaji && romaji === q.answerRomaji) return true;
    return romajiToHiragana(romaji) === q.answer;
  }
  if (q.kind === 'meaning') {
    const given = normalizeMeaning(raw);
    return meaningVariants(q.answer).some((v) => closeEnough(given, v));
  }
  return raw === q.answer;
}

/** Palabra en hiragana (para mostrarla y para el audio). */
export const wordKana = (e: Example) => e.segments.map((s) => s.kana).join('');
