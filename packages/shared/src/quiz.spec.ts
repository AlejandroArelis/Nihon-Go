import { describe, expect, it } from 'vitest';
import { N5_KANJI } from './data/n5.js';
import { romajiToHiragana } from './kana.js';
import { buildQuestion, checkTyped, meaningVariants, type QuizKanji, type QuizQuestion } from './quiz.js';

/** RNG determinista para las pruebas. */
function seeded(seed = 1) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const K = (c: string) => N5_KANJI.find((k) => k.character === c) as QuizKanji;
const withExample = (q: QuizQuestion, word: string, kanji = q.kanji): QuizQuestion => {
  const k = K(kanji);
  const example = k.examples.find((e) => e.word === word)!;
  const segmentIndex = example.segments.findIndex((s) => s.kanji === kanji);
  const romaji = [...example.romaji.matchAll(/\[([^\]]+)\]/g)][0]?.[1];
  return { ...q, example, segmentIndex, answer: q.kind === 'meaning' ? example.meaning : example.segments[segmentIndex].kana, answerRomaji: romaji };
};

describe('romajiToHiragana', () => {
  it.each([
    ['hito', 'ひと'],
    ['ichi', 'いち'],
    ['kyuu', 'きゅう'],
    ['gakkou', 'がっこう'],
    ['konnichiwa', 'こんにちわ'],
    ['onna', 'おんな'],
    ['hon', 'ほん'],
    ["kin'youbi", 'きんようび'],
    ['mit', 'みt'],
    ['tsu', 'つ'],
    ['tu', 'つ'],
    ['shi', 'し'],
    ['kō', 'こう'],
  ])('%s -> %s', (input, expected) => {
    expect(romajiToHiragana(input)).toBe(expected);
  });
});

describe('buildQuestion', () => {
  it('lectura de 一つ: ofrece ひと, いち e いつ', () => {
    const rng = seeded(3);
    for (let i = 0; i < 20; i++) {
      const q = buildQuestion('reading', K('一'), N5_KANJI, 'easy', rng);
      if (q.example.word !== '一つ') continue;
      expect(q.answer).toBe('ひと');
      expect(q.options).toEqual(expect.arrayContaining(['ひと', 'いち', 'いつ']));
      return;
    }
    throw new Error('no salió el ejemplo 一つ');
  });

  it('las opciones incluyen la respuesta y no se repiten', () => {
    const rng = seeded(7);
    for (const k of N5_KANJI) {
      for (const kind of ['reading', 'meaning', 'kanji'] as const) {
        for (const mode of ['easy', 'hard'] as const) {
          const q = buildQuestion(kind, k, N5_KANJI, mode, rng);
          expect(q.options).toContain(q.answer);
          expect(new Set(q.options).size).toBe(q.options.length);
          expect(q.options.length).toBeGreaterThanOrEqual(kind === 'kanji' && mode === 'hard' ? 8 : 3);
        }
      }
    }
  });

  it('el quiz inverso no ofrece otros kanji de la misma palabra', () => {
    const rng = seeded(11);
    for (let i = 0; i < 30; i++) {
      const q = buildQuestion('kanji', K('月'), N5_KANJI, 'easy', rng);
      const others = q.example.segments.flatMap((s) => (s.kanji && s.kanji !== '月' ? [s.kanji] : []));
      for (const o of others) expect(q.options).not.toContain(o);
    }
  });
});

describe('checkTyped', () => {
  const base = buildQuestion('reading', K('一'), N5_KANJI, 'hard', seeded(1));

  it('lectura: acepta kana, katakana y romaji', () => {
    const q = withExample(base, '一つ');
    expect(checkTyped(q, 'ひと')).toBe(true);
    expect(checkTyped(q, 'ヒト')).toBe(true);
    expect(checkTyped(q, 'hito')).toBe(true);
    expect(checkTyped(q, ' Hito ')).toBe(true);
    expect(checkTyped(q, 'いち')).toBe(false);
    expect(checkTyped(q, '')).toBe(false);
  });

  it('lectura con っ: acepta el romaji de los datos', () => {
    const k = K('三');
    const example = k.examples.find((e) => e.segments.some((s) => s.kanji === '三' && s.kana.endsWith('っ')));
    if (!example) return;
    const q = withExample({ ...base, kanji: '三' }, example.word, '三');
    expect(checkTyped(q, q.answer)).toBe(true);
    expect(checkTyped(q, q.answerRomaji!)).toBe(true);
  });

  it('significado: ignora acentos, mayúsculas, artículos y paréntesis; tolera un error de dedo', () => {
    const q: QuizQuestion = { ...base, kind: 'meaning', answer: 'uno (una cosa)' };
    expect(checkTyped(q, 'uno')).toBe(true);
    expect(checkTyped(q, 'Uno')).toBe(true);
    expect(checkTyped(q, 'una cosa')).toBe(false);
    const year: QuizQuestion = { ...base, kind: 'meaning', answer: 'un año' };
    expect(checkTyped(year, 'año')).toBe(true);
    expect(checkTyped(year, 'ano')).toBe(true);
    const sept: QuizQuestion = { ...base, kind: 'meaning', answer: 'septiembre' };
    expect(checkTyped(sept, 'setiembre')).toBe(true);
    expect(checkTyped(sept, 'octubre')).toBe(false);
  });

  it('meaningVariants separa alternativas', () => {
    expect(meaningVariants('estudiante, alumno')).toEqual(expect.arrayContaining(['estudiante', 'alumno']));
  });
});
