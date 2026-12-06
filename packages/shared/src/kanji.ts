/** Tipo de lectura de un kanji. */
export type ReadingType = 'on' | 'kun';

/**
 * Tipo de repaso. Kanji: significado, lectura y trazo. Kana: lectura, sonido (elegir el kana
 * que suena) y trazo (las combinaciones como きゃ no tienen trazo propio).
 */
export type CardKind = 'meaning' | 'reading' | 'stroke' | 'sound' | 'grammar' | 'grammar-use';

/**
 * Un fragmento de una palabra de ejemplo.
 * Si `kanji` está presente, `kana` es la lectura de ese kanji en esta palabra
 * (la parte que se resalta, p. ej. [た]べる). Si no, `kana` es okurigana u otro kana.
 */
export interface Segment {
  kanji?: string;
  kana: string;
}

export interface Reading {
  type: ReadingType;
  kana: string;
  romaji: string;
}

export interface Example {
  /** Palabra completa en japonés, p. ej. 食べる */
  word: string;
  segments: Segment[];
  /** Romaji con la parte del kanji entre corchetes, p. ej. [ta]beru */
  romaji: string;
  meaning: string;
  readingType: ReadingType;
}

export interface KanjiSummary {
  character: string;
  jlpt: number;
  strokeCount: number;
  meanings: string[];
}

export interface KanjiDetail extends KanjiSummary {
  readings: Reading[];
  examples: Example[];
  /** Trazos en orden como datos de <path d="..."> de KanjiVG (viewBox 0 0 109 109). */
  strokes: string[];
}

/** Devuelve la palabra en hiragana con la parte del kanji entre corchetes: [た]べる */
export function bracketedKana(segments: Segment[]): string {
  return segments.map((s) => (s.kanji ? `[${s.kana}]` : s.kana)).join('');
}
