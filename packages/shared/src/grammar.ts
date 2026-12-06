/**
 * Gramática N5: puntos de gramática con explicación y ejemplos (con furigana y audio). Los
 * ejercicios se generan a partir de los ejemplos: cada pieza de gramática marcada en un ejemplo
 * ({は}, {ます}, {これ}...) puede preguntarse, cambiarse por una parecida o transformarse.
 *
 * Cada punto tiene dos tarjetas de repaso con clave "g:<id>":
 *   - 'grammar' (comprensión): completar, elegir la oración correcta y escuchar.
 *   - 'grammar-use' (producción): armar la oración en japonés y transformarla.
 */
import type { CardKind } from './kanji.js';
import { pick, shuffle, type QuizMode, type Rng } from './quiz.js';
import { scoreDictation, type DictationScore } from './dictation.js';

/**
 * Fragmento de texto; si trae `reading`, se muestra como furigana sobre `text`. `slot` marca una
 * pieza de gramática (siempre en kana); `alts` son otras piezas igual de correctas ahí (に/へ).
 */
export interface Ruby {
  text: string;
  reading?: string;
  slot?: boolean;
  alts?: string[];
}

export interface GrammarSentence {
  segments: Ruby[];
  /** Texto tal cual (con kanji). También es la clave de su audio. */
  text: string;
  /** Lectura completa en kana (para dictado y pronunciación). */
  kana: string;
  /** Traducción; vacía en oraciones generadas (transformadas). */
  translation: string;
}

export interface GrammarPoint {
  id: string;
  title: string;
  meaning: string;
  pattern: string;
  /** Piezas que enseña este punto ({は}, {です}...): solo se preguntan si ya lo estudiaste. */
  pieces: string[];
  /** Párrafos con furigana. */
  explanation: Ruby[][];
  notes: Ruby[][];
  examples: GrammarSentence[];
}

/** Una palabra del vocabulario de los ejemplos: cómo aparece en el texto, con furigana y su significado. */
export interface GrammarWord {
  surfaces: string[];
  word: Ruby[];
  meaning: string;
}

export const GRAMMAR_CARD_KINDS: CardKind[] = ['grammar', 'grammar-use'];
export const grammarKey = (id: string) => `g:${id}`;
export const grammarIdFromKey = (key: string) => (key.startsWith('g:') ? key.slice(2) : key);

// ---------------------------------------------------------------------------
// Piezas de gramática
// ---------------------------------------------------------------------------

/** Partículas que cierran un bloque de la oración (el bloque puede cambiar de lugar). */
const PHRASE_PARTICLES = new Set(['は', 'が', 'を', 'に', 'へ', 'で', 'も']);
/** Terminaciones que van pegadas al verbo (食べ + ます). */
const VERB_ENDINGS = new Set(['ます', 'ません', 'ました', 'ませんでした', 'たい', 'たくない', 'ましょう']);

/**
 * Piezas parecidas a cada pieza marcada: las opciones incorrectas de «completar», las fichas de
 * sobra de «armar» y las oraciones casi iguales de «elegir». Toda pieza marcada en los datos
 * debe estar aquí (lo comprueban las pruebas).
 */
export const GRAMMAR_CONFUSABLES: Record<string, string[]> = {
  // Partículas
  // Sin の después de は, が, に o で: 私の学生です, 図書館の本を読みます también son japonés correcto.
  は: ['を', 'に', 'で'],
  が: ['を', 'に', 'で'],
  を: ['に', 'で', 'は', 'の'],
  に: ['で', 'を', 'は'],
  へ: ['で', 'を', 'は'],
  で: ['に', 'を', 'は'],
  の: ['は', 'を', 'に'],
  か: ['の', 'は', 'を'],
  も: ['は', 'が', 'を'],
  と: ['も', 'に', 'で', 'の'],
  から: ['まで', 'に', 'で'],
  まで: ['から', 'に', 'で'],
  // Final de oración
  ね: ['よ', 'か'],
  よ: ['ね', 'か'],
  // Demostrativos
  これ: ['それ', 'あれ', 'この'],
  それ: ['これ', 'あれ', 'その'],
  あれ: ['これ', 'それ', 'あの'],
  どれ: ['これ', 'どこ', 'どの'],
  この: ['これ', 'その', 'あの'],
  その: ['それ', 'この', 'あの'],
  あの: ['あれ', 'この', 'その'],
  どの: ['どれ', 'この', 'どこ'],
  どこ: ['どれ', 'これ', 'だれ'],
  ここ: ['そこ', 'あそこ', 'これ'],
  そこ: ['ここ', 'あそこ', 'それ'],
  あそこ: ['ここ', 'そこ', 'あれ'],
  // です y su negativo: solo entre sí. Con ます/ました, 休み + ました = 休みました («descansé») sería otra
  // oración correcta.
  です: ['じゃありません'],
  じゃありません: ['です'],
  ではありません: ['です'],
  // Terminaciones del verbo
  ます: ['ました', 'ません', 'ませんでした'],
  ました: ['ます', 'ませんでした', 'ません'],
  ません: ['ます', 'ませんでした', 'ました'],
  ませんでした: ['ました', 'ません', 'ます'],
  たい: ['ます', 'ました', 'たくない'],
  たくない: ['たい', 'ません', 'ました'],
  ましょう: ['ます', 'ました', 'ません'],
  // Existencia: あります (cosas) / います (personas y animales)
  あります: ['います', 'です', 'ありません'],
  います: ['あります', 'です', 'いません'],
  ありません: ['いません', 'あります'],
  いません: ['ありません', 'います'],
  ありました: ['いました', 'あります', 'ありません'],
  いました: ['ありました', 'います', 'いません'],
};

/**
 * Para qué sirve cada pieza: se muestra al responder, junto a la pieza correcta y, si te
 * equivocaste, junto a la que elegiste. Toda pieza de GRAMMAR_CONFUSABLES debe estar aquí.
 */
export const GRAMMAR_PIECE_INFO: Record<string, string> = {
  は: 'marca el tema: de qué se habla («en cuanto a…»).',
  が: 'marca el sujeto que se presenta o se destaca, y lo que gusta, se entiende o hay (好き, わかる, ある, いる).',
  を: 'marca el objeto directo: lo que recibe la acción (comer pan, ver una película).',
  に: 'marca el destino, una hora concreta, el lugar donde algo está (ある/いる) o a quién va la acción.',
  へ: 'marca la dirección hacia donde se va; con verbos de movimiento equivale a に.',
  で: 'marca el lugar donde ocurre una acción o el medio con que se hace (en autobús, con palillos, en japonés).',
  の: 'une dos sustantivos: «de» (posesión, origen, tipo).',
  か: 'al final convierte la oración en pregunta.',
  も: 'significa «también» (o «tampoco» en negativo) y va en lugar de は, が o を.',
  と: 'une sustantivos («y») o indica con quién («con»).',
  から: 'marca el punto de partida: «desde» (lugar u hora).',
  まで: 'marca el límite: «hasta» (lugar u hora).',
  ね: 'al final busca que el otro esté de acuerdo: «¿verdad?».',
  よ: 'al final informa algo que el otro no sabe o insiste: «¡te digo!».',
  これ: '«esto»: una cosa cerca de quien habla; va sola, sin sustantivo después.',
  それ: '«eso»: una cosa cerca de quien escucha; va sola.',
  あれ: '«aquello»: una cosa lejos de los dos; va sola.',
  どれ: '«¿cuál?» entre varias cosas; va sola.',
  この: '«este»: siempre lleva un sustantivo después (この本).',
  その: '«ese»: siempre lleva un sustantivo después.',
  あの: '«aquel»: siempre lleva un sustantivo después.',
  どの: '«¿qué…? / ¿cuál…?»: siempre lleva un sustantivo después.',
  ここ: '«aquí»: un lugar cerca de quien habla.',
  そこ: '«ahí»: un lugar cerca de quien escucha.',
  あそこ: '«allá»: un lugar lejos de los dos.',
  どこ: '«¿dónde?»: pregunta por un lugar.',
  だれ: '«¿quién?»: pregunta por una persona.',
  です: '«es / son» en presente afirmativo, al final de la oración.',
  じゃありません: '«no es / no son»: negativo de です.',
  ではありません: '«no es / no son»: negativo de です, un poco más formal que じゃありません.',
  ます: 'verbo en presente o futuro afirmativo («hago / haré»).',
  ません: 'verbo en presente o futuro negativo («no hago»).',
  ました: 'verbo en pasado afirmativo («hice»).',
  ませんでした: 'verbo en pasado negativo («no hice»).',
  たい: '«quiero (hacer)»: va pegado al verbo y se termina con です.',
  たくない: '«no quiero (hacer)»: negativo de たい.',
  ましょう: 'propone hacer algo juntos: «hagámoslo».',
  あります: '«hay / está» para cosas y plantas.',
  います: '«hay / está» para personas y animales.',
  ありません: '«no hay / no está» para cosas; también «no tengo» (時間がありません).',
  いません: '«no hay / no está» para personas y animales.',
  ありました: '«había / estaba» para cosas.',
  いました: '«había / estaba» para personas y animales.',
};

/** Cambio entre dos oraciones casi iguales: la pieza correcta y la que se eligió (null si falta). */
export interface GrammarPieceChange {
  correct: string | null;
  chosen: string | null;
}

/**
 * La primera pieza en que difieren la oración correcta y otra casi igual (otra partícula, otro
 * tiempo, con o sin か). null si no hay diferencia en las piezas marcadas.
 */
export function grammarPieceChange(correct: GrammarSentence, other: GrammarSentence): GrammarPieceChange | null {
  const a = correct.segments.filter((s) => s.slot).map((s) => s.text);
  const b = other.segments.filter((s) => s.slot).map((s) => s.text);
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) {
    if (a[i] === b[i]) continue;
    if (a.length > b.length && a.slice(i + 1).join() === b.slice(i).join()) return { correct: a[i], chosen: null };
    if (b.length > a.length && b.slice(i + 1).join() === a.slice(i).join()) return { correct: null, chosen: b[i] };
    return { correct: a[i] ?? null, chosen: b[i] ?? null };
  }
  return null;
}

/** Piezas que podrían ir en lugar de un slot sin dejar de ser correctas (la suya y sus alts). */
const accepted = (s: Ruby) => [s.text, ...(s.alts ?? [])];

/** Piezas conocidas (de puntos ya estudiados); undefined = todas. */
export type KnownPieces = ReadonlySet<string> | undefined;

/** ¿Se puede preguntar este slot? (su pieza y sus alternativas son de puntos conocidos) */
const isKnown = (s: Ruby, known: KnownPieces) => !known || accepted(s).every((p) => known.has(p));

/** Opciones incorrectas para un slot (sin las alternativas válidas y solo piezas conocidas). */
function wrongFor(s: Ruby, known?: KnownPieces): string[] {
  const ok = new Set(accepted(s));
  return (GRAMMAR_CONFUSABLES[s.text] ?? []).filter((c) => !ok.has(c) && (!known || known.has(c)));
}

/** Piezas que conoce quien ya estudió estos puntos. */
export function grammarKnownPieces(points: GrammarPoint[], studied: (id: string) => boolean): Set<string> {
  return new Set(points.filter((p) => studied(p.id)).flatMap((p) => p.pieces));
}

/** Punto que enseña cada pieza (para enlazar a él). */
export function grammarPieceOwner(points: GrammarPoint[]): Map<string, GrammarPoint> {
  return new Map(points.flatMap((p) => p.pieces.map((piece) => [piece, p] as const)));
}

/**
 * Palabras del vocabulario que aparecen en un texto, en orden: en cada posición se toma la forma
 * más larga (日本語 antes que 日本), sin repetir.
 */
export function grammarWords(text: string, vocab: GrammarWord[]): GrammarWord[] {
  const out: GrammarWord[] = [];
  for (let i = 0; i < text.length; ) {
    let best: GrammarWord | undefined;
    let len = 0;
    for (const w of vocab)
      for (const s of w.surfaces)
        if (s.length > len && text.startsWith(s, i)) {
          best = w;
          len = s.length;
        }
    if (best) {
      if (!out.includes(best)) out.push(best);
      i += len;
    } else i++;
  }
  return out;
}

/** Arma una oración a partir de fragmentos (sin traducción si no se da). */
export function makeSentence(segments: Ruby[], translation = ''): GrammarSentence {
  return { segments, text: rubyText(segments), kana: rubyKana(segments), translation };
}

/** La oración con el slot `index` cambiado por `text` (la pieza nueva no tiene alternativas). */
function replaceSlot(s: GrammarSentence, index: number, text: string, extra: Ruby[] = []): GrammarSentence {
  const segments = s.segments.flatMap((seg, i) => (i === index ? [{ text, slot: true }, ...extra] : [seg]));
  return makeSentence(segments);
}

const slotIndexes = (s: GrammarSentence) => s.segments.flatMap((seg, i) => (seg.slot ? [i] : []));
const isQuestion = (s: GrammarSentence) => s.segments.some((seg) => seg.slot && seg.text === 'か');

// ---------------------------------------------------------------------------
// Transformaciones (negativo, pasado, 〜たい, pregunta)
// ---------------------------------------------------------------------------

export interface GrammarTransform {
  /** Instrucción: «En negativo», «En pasado»... */
  label: string;
  /** Índice del slot que cambia (o tras el que se agrega か). */
  slot: number;
  /** Lo que se teclea en Difícil (la pieza nueva y sus alternativas). */
  answers: string[];
  result: GrammarSentence;
}

const TRANSFORMS: Record<string, { to: string; label: string; alts?: string[]; desu?: boolean }[]> = {
  ます: [
    { to: 'ません', label: 'En negativo' },
    { to: 'ました', label: 'En pasado' },
    { to: 'ませんでした', label: 'En pasado negativo' },
    { to: 'たい', label: 'Con «quiero» (〜たい)', desu: true },
  ],
  ました: [
    { to: 'ます', label: 'En presente' },
    { to: 'ませんでした', label: 'En negativo' },
  ],
  ませんでした: [
    { to: 'ました', label: 'En afirmativo' },
    { to: 'ません', label: 'En presente' },
  ],
  ません: [
    { to: 'ます', label: 'En afirmativo' },
    { to: 'ませんでした', label: 'En pasado' },
  ],
  あります: [
    { to: 'ありません', label: 'En negativo' },
    { to: 'ありました', label: 'En pasado' },
  ],
  います: [
    { to: 'いません', label: 'En negativo' },
    { to: 'いました', label: 'En pasado' },
  ],
  ありません: [{ to: 'あります', label: 'En afirmativo' }],
  いません: [{ to: 'います', label: 'En afirmativo' }],
  たい: [{ to: 'たくない', label: 'En negativo' }],
  たくない: [{ to: 'たい', label: 'En afirmativo' }],
  です: [{ to: 'じゃありません', label: 'En negativo', alts: ['ではありません'] }],
  じゃありません: [{ to: 'です', label: 'En afirmativo' }],
  ではありません: [{ to: 'です', label: 'En afirmativo' }],
};

const PAST_ENDINGS = new Set(['ました', 'ませんでした', 'ありました', 'いました']);
/** Palabras que fijan el tiempo: con 昨日 no cabe el presente; con 明日, no el pasado. */
const PAST_WORDS = /昨日|きのう|先週|去年|先月|今朝|けさ/;
const FUTURE_WORDS = /明日|あした|来週|来年|来月/;
/** Piezas tras las que se puede agregar か para preguntar. */
const ASKABLE = new Set(['です', 'ます', 'あります', 'います']);

/** ¿El cambio a `to` respeta la oración? (tiempo fijado, 〜たい solo para uno mismo). */
function transformFits(s: GrammarSentence, i: number, to: string): boolean {
  const past = PAST_ENDINGS.has(to);
  if (past && FUTURE_WORDS.test(s.text)) return false;
  if (!past && PAST_WORDS.test(s.text) && VERB_ENDINGS.has(s.segments[i].text)) return false;
  if (to === 'たい') {
    // 〜たい habla de lo que quiere quien habla, y no va con verbos que no se eligen (わかる, ある).
    if (/さん|人/.test(s.text)) return false;
    if (/(わかり|あり)$/.test(rubyKana(s.segments.slice(0, i)))) return false;
  }
  return true;
}

/**
 * Transformaciones posibles de una oración: se cambia la última pieza del predicado (です, ます,
 * ました...), sin chocar con las palabras de tiempo (昨日, 明日...). Las preguntas no se
 * transforman; a una afirmación con です o ます se le puede agregar か.
 */
export function grammarTransforms(s: GrammarSentence, known?: KnownPieces): GrammarTransform[] {
  // 何も, だれも, どこも solo van con negativo: cambiar el tiempo o la polaridad las rompe.
  if (isQuestion(s) || /(なに|なん|だれ|どこ)も/.test(s.kana)) return [];
  const slots = slotIndexes(s).filter((i) => TRANSFORMS[s.segments[i].text]);
  if (!slots.length) return [];
  const i = slots[slots.length - 1];
  const seg = s.segments[i];
  const out: GrammarTransform[] = TRANSFORMS[seg.text]
    .filter((t) => transformFits(s, i, t.to) && (!known || known.has(t.to)))
    .map((t) => ({
    label: t.label,
    slot: i,
    answers: t.desu ? [`${t.to}です`, t.to] : [t.to, ...(t.alts ?? [])],
    result: replaceSlot(s, i, t.to, t.desu ? [{ text: 'です' }] : []),
  }));
  // Pregunta: solo si です/ます cierran la oración (〜です。 → 〜ですか。), y no sobre uno mismo (私は…ですか).
  const rest = rubyText(s.segments.slice(i + 1));
  if (ASKABLE.has(seg.text) && /^[。]?$/.test(rest) && !s.text.startsWith('私') && (!known || known.has('か'))) {
    const segments = [...s.segments.slice(0, i + 1), { text: 'か', slot: true }, ...s.segments.slice(i + 1)];
    out.push({ label: 'Como pregunta', slot: i + 1, answers: ['か'], result: makeSentence(segments) });
  }
  return out;
}

// ---------------------------------------------------------------------------
// Armar la oración: fichas
// ---------------------------------------------------------------------------

export interface GrammarTile {
  segments: Ruby[];
  text: string;
  /** Cierra un bloque (sustantivo + partícula): los bloques pueden cambiar de orden. */
  phraseEnd?: boolean;
  /** Solo en fichas de sobra: la pieza correcta en cuyo lugar va la incorrecta. */
  instead?: string;
}

/**
 * Parte una oración en fichas: cada partícula o demostrativo marcado es una ficha; las
 * terminaciones del verbo van pegadas a su verbo (食べ+ます = 食べます). Sin puntuación.
 */
export function grammarTiles(s: GrammarSentence): GrammarTile[] {
  const tiles: GrammarTile[] = [];
  let chunk: Ruby[] = [];
  const close = () => {
    if (chunk.length) tiles.push({ segments: chunk, text: rubyText(chunk) });
    chunk = [];
  };
  for (const seg of s.segments) {
    if (seg.slot) {
      if (VERB_ENDINGS.has(seg.text)) {
        chunk.push(seg);
        close();
      } else {
        close();
        tiles.push({ segments: [seg], text: seg.text, ...(PHRASE_PARTICLES.has(seg.text) ? { phraseEnd: true } : {}) });
      }
      continue;
    }
    // Texto suelto: la puntuación separa (、 también cierra un bloque) y no es ficha.
    for (const part of seg.text.split(/([、。？！?!])/)) {
      if (!part) continue;
      if (/^[、。？！?!]$/.test(part)) {
        close();
        if (part === '、' && tiles.length) tiles[tiles.length - 1] = { ...tiles[tiles.length - 1], phraseEnd: true };
      } else chunk.push(seg.reading ? seg : { text: part });
    }
  }
  close();
  return tiles;
}

/**
 * ¿Las fichas elegidas forman la oración? Vale el orden original y también cambiar de lugar los
 * bloques que terminan en partícula (バスで学校に行きます = 学校にバスで行きます), con el
 * predicado al final.
 */
export function checkGrammarTiles(tiles: GrammarTile[], picked: string[]): boolean {
  if (picked.length !== tiles.length) return false;
  if (picked.join('') === tiles.map((t) => t.text).join('')) return true;
  const phrases: string[][] = [];
  let cur: string[] = [];
  for (const t of tiles) {
    cur.push(t.text);
    if (t.phraseEnd) {
      phrases.push(cur);
      cur = [];
    }
  }
  const predicate = cur;
  if (!predicate.length) return false;
  const tail = picked.slice(picked.length - predicate.length);
  if (tail.join('\u0000') !== predicate.join('\u0000')) return false;
  const head = picked.slice(0, picked.length - predicate.length);
  const used = phrases.map(() => false);
  const fits = (pos: number): boolean => {
    if (pos === head.length) return used.every(Boolean);
    return phrases.some((p, i) => {
      if (used[i] || head.slice(pos, pos + p.length).join('\u0000') !== p.join('\u0000')) return false;
      used[i] = true;
      const ok = fits(pos + p.length);
      used[i] = false;
      return ok;
    });
  };
  return fits(0);
}

/** Fichas de sobra: una partícula o terminación incorrecta que no esté ya entre las fichas. */
function extraTiles(tiles: GrammarTile[], count: number, rng: Rng, known?: KnownPieces): GrammarTile[] {
  const have = new Set(tiles.map((t) => t.text));
  const candidates: GrammarTile[] = [];
  for (const tile of tiles) {
    const last = tile.segments[tile.segments.length - 1];
    if (!last.slot) continue;
    for (const w of wrongFor(last, known)) {
      const segments = [...tile.segments.slice(0, -1), { text: w, slot: true }];
      const t = { segments, text: rubyText(segments), instead: last.text };
      if (!have.has(t.text) && !candidates.some((c) => c.text === t.text)) candidates.push(t);
    }
  }
  return shuffle(candidates, rng).slice(0, count);
}

// ---------------------------------------------------------------------------
// Ejercicios
// ---------------------------------------------------------------------------

/**
 * Comprensión ('grammar'):
 *   fill: completar una pieza (fácil: opciones parecidas; difícil: teclear en kana).
 *   choose: ver la traducción y elegir la oración japonesa correcta entre otras casi iguales.
 *   listen: oír la oración (fácil: elegir la traducción; difícil: dictado).
 * Producción ('grammar-use'):
 *   build: armar la oración en japonés desde el español, con fichas de sobra.
 *   transform: ponerla en negativo, pasado, 〜たい o pregunta (difícil: teclear la pieza).
 * pronounce: decir la oración en voz alta (solo en refuerzo y en la ficha).
 */
export type GrammarExerciseKind = 'fill' | 'choose' | 'listen' | 'build' | 'transform' | 'pronounce';

export const GRAMMAR_EXERCISES_BY_CARD: Partial<Record<CardKind, GrammarExerciseKind[]>> = {
  grammar: ['fill', 'choose', 'listen'],
  'grammar-use': ['build', 'transform'],
};

/** Tarjeta de repaso a la que pertenece un tipo de ejercicio. */
export const grammarCardFor = (kind: GrammarExerciseKind): CardKind =>
  kind === 'build' || kind === 'transform' ? 'grammar-use' : 'grammar';

export type GrammarExercise =
  | { kind: 'fill'; point: string; sentence: GrammarSentence; slot: number; options: string[]; typed: boolean }
  | { kind: 'choose'; point: string; sentence: GrammarSentence; options: GrammarSentence[] }
  | { kind: 'listen'; point: string; sentence: GrammarSentence; options: string[]; typed: boolean }
  | { kind: 'build'; point: string; sentence: GrammarSentence; tiles: GrammarTile[]; pool: GrammarTile[] }
  | {
      kind: 'transform';
      point: string;
      sentence: GrammarSentence;
      transform: GrammarTransform;
      options: GrammarSentence[];
      typed: boolean;
    }
  | { kind: 'pronounce'; point: string; sentence: GrammarSentence };

/** Respuestas aceptadas al completar el slot de un ejercicio 'fill'. */
export const fillAnswers = (ex: { sentence: GrammarSentence; slot: number }) => accepted(ex.sentence.segments[ex.slot]);

/** Traducciones para elegir: primero de otros ejemplos del mismo punto (más parecidos). */
function translationOptions(answer: string, point: GrammarPoint, all: GrammarPoint[], rng: Rng): string[] {
  const same = shuffle(point.examples.map((e) => e.translation), rng);
  const others = shuffle(all.filter((p) => p.id !== point.id).flatMap((p) => p.examples.map((e) => e.translation)), rng);
  const distractors = [...new Set([...same.slice(0, 2), ...others])].filter((t) => t !== answer).slice(0, 3);
  return shuffle([answer, ...distractors], rng);
}

/**
 * Oraciones casi iguales a la correcta (una pieza cambiada, sin o con か, otro tiempo verbal),
 * tomando cada una de un lugar distinto de la oración cuando se puede.
 */
function nearMisses(s: GrammarSentence, count: number, rng: Rng, known?: KnownPieces): GrammarSentence[] {
  const groups: GrammarSentence[][] = [];
  for (const i of slotIndexes(s)) {
    const seg = s.segments[i];
    if (!isKnown(seg, known)) continue;
    if (seg.text === 'か') {
      // Quitar か: la pregunta se vuelve afirmación.
      groups.push([makeSentence(s.segments.filter((_, j) => j !== i))]);
      continue;
    }
    groups.push(wrongFor(seg, known).map((w) => replaceSlot(s, i, w)));
  }
  const q = grammarTransforms(s, known).find((t) => t.label === 'Como pregunta');
  if (q) groups.push([q.result]);
  const seen = new Set([s.text]);
  const pool = shuffle(groups, rng).map((g) => shuffle(g, rng));
  const out: GrammarSentence[] = [];
  for (let round = 0; out.length < count && pool.some((g) => g.length > round); round++) {
    for (const g of pool) {
      const v = g[round];
      if (v && !seen.has(v.text) && out.length < count) {
        seen.add(v.text);
        out.push(v);
      }
    }
  }
  return out;
}

const canBuild = (s: GrammarSentence) => grammarTiles(s).length >= 3;

/** Slots que se pueden preguntar al completar: piezas conocidas con al menos una opción falsa. */
const fillSlots = (s: GrammarSentence, known: KnownPieces) =>
  slotIndexes(s).filter((i) => isKnown(s.segments[i], known) && wrongFor(s.segments[i], known).length > 0);

/**
 * Arma un ejercicio de un punto. `kinds` limita los tipos (p. ej. sin 'pronounce' si no hay
 * micrófono). `known` son las piezas de los puntos ya estudiados (más el actual): solo esas se
 * preguntan o salen como opción, y se prefieren los ejemplos que no usan gramática posterior.
 */
export function buildGrammarExercise(
  point: GrammarPoint,
  all: GrammarPoint[],
  mode: QuizMode,
  kinds: GrammarExerciseKind[] = ['fill', 'choose', 'listen', 'build', 'transform'],
  rng: Rng = Math.random,
  known?: KnownPieces,
): GrammarExercise {
  const fits = (k: GrammarExerciseKind, e: GrammarSentence) => {
    if (k === 'fill') return fillSlots(e, known).length > 0;
    if (k === 'choose') return nearMisses(e, 1, rng, known).length > 0;
    if (k === 'build') return canBuild(e);
    if (k === 'transform') return grammarTransforms(e, known).length > 0;
    return true;
  };
  const familiar = (e: GrammarSentence) => slotIndexes(e).every((i) => isKnown(e.segments[i], known));
  const usable = (k: GrammarExerciseKind) => point.examples.filter((e) => fits(k, e));
  const available = kinds.filter((k) => usable(k).length);
  const kind = available.length ? pick(available, rng) : 'listen';
  const candidates = usable(kind).length ? usable(kind) : point.examples;
  const preferred = candidates.filter(familiar);
  const sentence = pick(preferred.length ? preferred : candidates, rng);
  switch (kind) {
    case 'fill': {
      const slot = pick(fillSlots(sentence, known), rng);
      const seg = sentence.segments[slot];
      return { kind, point: point.id, sentence, slot, options: shuffle([seg.text, ...wrongFor(seg, known).slice(0, 3)], rng), typed: mode === 'hard' };
    }
    case 'build': {
      const tiles = grammarTiles(sentence);
      const pool = [...tiles, ...extraTiles(tiles, mode === 'hard' ? 2 : 1, rng, known)];
      let shuffled = shuffle(pool, rng);
      for (let i = 0; i < 10 && shuffled.slice(0, tiles.length).every((t, j) => t.text === tiles[j].text); i++) shuffled = shuffle(pool, rng);
      return { kind, point: point.id, sentence, tiles, pool: shuffled };
    }
    case 'transform': {
      const all = grammarTransforms(sentence, known);
      const transform = pick(all, rng);
      const others = all.filter((t) => t !== transform).map((t) => t.result);
      const options = shuffle([transform.result, ...shuffle([sentence, ...others], rng).slice(0, 3)], rng);
      return { kind, point: point.id, sentence, transform, options, typed: mode === 'hard' };
    }
    case 'listen':
      return { kind, point: point.id, sentence, options: translationOptions(sentence.translation, point, all, rng), typed: mode === 'hard' };
    case 'pronounce':
      return { kind, point: point.id, sentence };
    default:
      return { kind: 'choose', point: point.id, sentence, options: shuffle([sentence, ...nearMisses(sentence, 3, rng, known)], rng) };
  }
}

// ---------------------------------------------------------------------------
// Respuestas tecleadas
// ---------------------------------------------------------------------------

/** Quita espacios y signos de puntuación para comparar respuestas en kana. */
export const normalizeJapanese = (s: string) => s.replace(/[\s、。，．,.!?！？「」]/g, '');

/** ¿La respuesta tecleada (kana) es alguna de las aceptadas? */
export function checkGrammarTyped(expected: string | string[], input: string): boolean {
  const given = normalizeJapanese(input);
  return (Array.isArray(expected) ? expected : [expected]).some((e) => normalizeJapanese(e) === given);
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
