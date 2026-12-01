/**
 * Hiragana y katakana: datos, tarjetas y quizzes.
 *
 * Tarjetas de cada kana: lectura (kana -> romaji; a veces, leer una palabra de ejemplo con
 * kana ya aprendidos), sonido (romaji o audio -> elegir el kana) y trazo. Las combinaciones
 * (きゃ...) no tienen trazo propio.
 */
import type { CardKind } from './kanji.js';
import { katakanaToHiragana, romajiToHiragana } from './kana.js';
import { pick, shuffle, type QuizMode, type Rng } from './quiz.js';

export type KanaScript = 'hiragana' | 'katakana';
export type KanaGroup = 'basic' | 'dakuten' | 'combo';

export interface KanaInfo {
  character: string;
  script: KanaScript;
  /** Romaji Hepburn: shi, chi, tsu, fu, ji... */
  romaji: string;
  /** Otras formas aceptadas al teclear: si, ti, tu, hu, wo -> o... */
  alternatives: string[];
  /** Fila de la tabla: a, ka, sa... ga, za... kya, sha... */
  row: string;
  group: KanaGroup;
  /** Trazos de KanjiVG (vacío en las combinaciones). */
  strokes: string[];
}

export interface KanaWord {
  word: string;
  script: KanaScript;
  meaning: string;
  romaji: string;
  /** Kana de la palabra (combinaciones como una unidad; sin っ ni ー). */
  units: string[];
}

export const kanaCardKinds = (k: Pick<KanaInfo, 'strokes'>): CardKind[] =>
  k.strokes.length ? ['reading', 'sound', 'stroke'] : ['reading', 'sound'];

/**
 * Orden para introducir kana nuevos: todo el hiragana por filas (básicos, dakuten,
 * combinaciones) y, cuando ya se estudió todo el hiragana, el katakana.
 */
export function kanaStudyOrder(kana: KanaInfo[], studied: (character: string) => boolean): string[] {
  const hira = kana.filter((k) => k.script === 'hiragana').map((k) => k.character);
  const kata = kana.filter((k) => k.script === 'katakana').map((k) => k.character);
  return hira.every(studied) ? [...hira, ...kata] : hira;
}

// ---------------------------------------------------------------------------
// Kana que se confunden (para las opciones incorrectas)
// ---------------------------------------------------------------------------

const CONFUSABLE: string[][] = [
  // hiragana
  ['あ', 'お', 'め', 'ぬ'], ['い', 'り', 'こ'], ['う', 'ら', 'つ'], ['き', 'さ', 'ち'], ['ぬ', 'め', 'ね'],
  ['ね', 'れ', 'わ'], ['る', 'ろ'], ['は', 'ほ', 'け'], ['ま', 'も', 'ほ'], ['し', 'つ', 'く'],
  ['た', 'な', 'に'], ['す', 'む', 'お'], ['ゆ', 'よ'], ['そ', 'ろ', 'て'], ['ち', 'ら', 'う'],
  ['へ', 'く', 'し'], ['ふ', 'ぶ', 'ぷ'], ['ん', 'そ', 'り'],
  // katakana
  ['シ', 'ツ', 'ソ', 'ン'], ['ク', 'ケ', 'タ', 'ワ'], ['ア', 'マ', 'ヤ'], ['ウ', 'ワ', 'フ', 'ラ'],
  ['コ', 'ロ', 'ユ', 'ヨ'], ['チ', 'テ', 'ナ'], ['ナ', 'メ', 'ヌ', 'ス'], ['ル', 'レ', 'ハ'],
  ['セ', 'ヒ', 'サ'], ['ラ', 'ヲ', 'フ'], ['ノ', 'メ', 'ソ'], ['ホ', 'オ', 'キ'], ['カ', 'ヤ', 'ケ'],
  ['エ', 'ユ', 'コ'], ['ネ', 'ホ', 'ヤ'], ['ミ', 'シ', 'ツ'],
];

/** Kana parecidos a `c`: misma forma, mismas combinaciones con o sin dakuten. */
function similarTo(k: KanaInfo, all: KanaInfo[]): KanaInfo[] {
  const byChar = new Map(all.map((x) => [x.character, x]));
  const out = new Set<string>();
  for (const group of CONFUSABLE) if (group.includes(k.character)) group.forEach((c) => out.add(c));
  // Mismo carácter base con o sin dakuten (か/が, は/ば/ぱ) y combinaciones hermanas (きゃ/きゅ/きょ).
  const base = katakanaToHiragana(k.character).normalize('NFD').replace(/[゙゚]/g, '');
  for (const x of all) {
    if (x.script !== k.script || x.character === k.character) continue;
    const xb = katakanaToHiragana(x.character).normalize('NFD').replace(/[゙゚]/g, '');
    if (xb === base) out.add(x.character);
    if (k.group === 'combo' && x.group === 'combo' && [...x.character][0] === [...k.character][0]) out.add(x.character);
  }
  out.delete(k.character);
  return [...out].map((c) => byChar.get(c)).filter((x): x is KanaInfo => !!x && x.script === k.script);
}

function fill<T>(first: T[], rest: T[], n: number, key: (t: T) => string, exclude: Set<string>, rng: Rng): T[] {
  const out: T[] = [];
  for (const t of [...shuffle(first, rng), ...shuffle(rest, rng)]) {
    if (out.length >= n) break;
    const k = key(t);
    if (!exclude.has(k)) {
      exclude.add(k);
      out.push(t);
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Preguntas
// ---------------------------------------------------------------------------

/**
 * reading: kana -> romaji. word: palabra -> romaji. sound: romaji/audio -> elegir el kana.
 * dictation (modo difícil): oyes el kana o una palabra y lo escribes con teclado japonés.
 */
export type KanaQuizKind = 'reading' | 'word' | 'sound' | 'dictation';

export interface KanaQuestion {
  kind: KanaQuizKind;
  /** Kana que se evalúa. */
  kana: KanaInfo;
  /** Palabra (solo kind = 'word'). */
  word?: KanaWord;
  /** Respuesta correcta: romaji (reading/word) o el kana (sound). */
  answer: string;
  /** Opciones (incluye la respuesta). En difícil, lectura y palabra se teclean. */
  options: string[];
  /** Texto para el audio 🔊 (el kana o la palabra). */
  audio: string;
}

/** Tarjeta que evalúa cada tipo de pregunta. */
export const KANA_QUIZ_CARD: Record<KanaQuizKind, CardKind> = {
  reading: 'reading',
  word: 'reading',
  sound: 'sound',
  dictation: 'sound',
};

/** Palabras de ejemplo del kana en las que ya se conocen todos sus kana. */
export function wordsFor(k: KanaInfo, words: KanaWord[], known: (character: string) => boolean): KanaWord[] {
  return words.filter((w) => w.units.includes(k.character) && w.units.every((u) => u === k.character || known(u)));
}

export function buildKanaQuestion(
  kind: KanaQuizKind,
  k: KanaInfo,
  all: KanaInfo[],
  words: KanaWord[],
  mode: QuizMode,
  known: (character: string) => boolean = () => true,
  rng: Rng = Math.random,
): KanaQuestion {
  const sameScript = all.filter((x) => x.script === k.script);
  const similar = similarTo(k, sameScript);
  const sameGroup = sameScript.filter((x) => x.group === k.group || (k.group !== 'combo' && x.group !== 'combo'));

  if (kind === 'dictation') {
    // La mitad de las veces, una palabra con kana ya conocidos (si hay); si no, el kana solo.
    const candidates_ = wordsFor(k, words, known);
    const word = candidates_.length && rng() < 0.5 ? pick(candidates_, rng) : undefined;
    return { kind, kana: k, word, answer: word?.word ?? k.character, options: [], audio: word?.word ?? k.character };
  }

  if (kind === 'sound') {
    const count = mode === 'easy' ? 4 : 8;
    const others = fill(similar, sameGroup, count - 1, (x) => x.character, new Set([k.character]), rng);
    return {
      kind,
      kana: k,
      answer: k.character,
      options: shuffle([k.character, ...others.map((x) => x.character)], rng),
      audio: k.character,
    };
  }

  const candidates = kind === 'word' ? wordsFor(k, words, known) : [];
  if (kind === 'word' && candidates.length) {
    const word = pick(candidates, rng);
    // Opciones: la misma palabra con el kana evaluado cambiado por uno parecido.
    const variants = similar
      .map((x) => replaceOnce(word.romaji, k.romaji, x.romaji))
      .filter((r): r is string => !!r && r !== word.romaji);
    const options = fill(
      variants,
      sameGroup.map((x) => replaceOnce(word.romaji, k.romaji, x.romaji) ?? ''),
      3,
      (r) => r,
      new Set([word.romaji, '']),
      rng,
    );
    return { kind, kana: k, word, answer: word.romaji, options: shuffle([word.romaji, ...options], rng), audio: word.word };
  }

  // Lectura de un solo kana (también si no hay palabra disponible).
  const others = fill(similar, sameGroup, 3, (x) => x.romaji, new Set([k.romaji]), rng);
  return {
    kind: 'reading',
    kana: k,
    answer: k.romaji,
    options: shuffle([k.romaji, ...others.map((x) => x.romaji)], rng),
    audio: k.character,
  };
}

/** Reemplaza la primera aparición de `from` (como sílaba) por `to`; null si no aparece. */
function replaceOnce(s: string, from: string, to: string): string | null {
  const i = s.indexOf(from);
  return i < 0 ? null : s.slice(0, i) + to + s.slice(i + from.length);
}

const normalizeRomaji = (s: string) => s.trim().toLowerCase().replace(/[\s'-]/g, '');

/** Revisa una lectura tecleada (modo difícil). Acepta variantes: si/shi, tu/tsu, ja/jya, o kana. */
export function checkKanaTyped(q: KanaQuestion, input: string): boolean {
  if (q.kind === 'dictation') {
    // Se escribe con teclado japonés y en el silabario correcto (katakana no vale por hiragana).
    return input.replace(/\s/g, '') === q.answer;
  }
  const given = normalizeRomaji(input);
  if (!given) return false;
  const accepted = q.kind === 'word' ? [q.answer] : [q.answer, ...q.kana.alternatives];
  if (accepted.includes(given)) return true;
  // Comparar en hiragana: "si" y "shi" dan し; también acepta kana tecleado directamente.
  const asKana = katakanaToHiragana(romajiToHiragana(given));
  return accepted.some((a) => katakanaToHiragana(romajiToHiragana(a)) === asKana);
}
