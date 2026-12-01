import type { ReviewRating } from './review.js';

/** Una letra de la respuesta esperada y si la escribiste bien. */
export interface DictationMark {
  char: string;
  ok: boolean;
}

export interface DictationScore {
  /** 0–100: letras bien sobre el total (las que sobran o faltan también restan). */
  score: number;
  /** La respuesta esperada, letra por letra, marcando las que fallaste. */
  marks: DictationMark[];
}

/** Desde este % un dictado cuenta como aprobado (Difícil); 100% es Bien. */
export const DICTATION_PASS = 80;

/** Calificación del repaso según el % del dictado: 100 = Bien, ≥80 = Difícil, menos = Otra vez. */
export function dictationRating(score: number): ReviewRating {
  if (score >= 100) return 3;
  if (score >= DICTATION_PASS) return 2;
  return 1;
}

/**
 * Compara letra por letra (distancia de edición) lo esperado con lo escrito.
 * Ej.: わたしはせんせいじゃありません vs わたしはせんせいやありません → 87%, marcando じゃ.
 */
export function scoreDictation(expected: string, input: string): DictationScore {
  const a = [...expected];
  const b = [...input];
  const rows = a.length + 1;
  const cols = b.length + 1;
  const d: number[][] = Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
    }
  }

  // Recorrer el camino para saber qué letras esperadas quedaron bien.
  const ok = new Array<boolean>(a.length).fill(false);
  let i = a.length;
  let j = b.length;
  while (i > 0 && j > 0) {
    if (a[i - 1] === b[j - 1] && d[i][j] === d[i - 1][j - 1]) {
      ok[i - 1] = true;
      i--;
      j--;
    } else if (d[i][j] === d[i - 1][j - 1] + 1) {
      i--;
      j--;
    } else if (d[i][j] === d[i - 1][j] + 1) {
      i--;
    } else {
      j--;
    }
  }

  const distance = d[a.length][b.length];
  const score = a.length ? Math.max(0, Math.round(100 * (1 - distance / a.length))) : b.length ? 0 : 100;
  return { score, marks: a.map((char, k) => ({ char, ok: ok[k] })) };
}
