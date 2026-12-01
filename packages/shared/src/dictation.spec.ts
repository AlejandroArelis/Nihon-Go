import { describe, expect, it } from 'vitest';
import { dictationRating, scoreDictation } from './dictation.js';
import { scoreGrammarDictation } from './grammar.js';

const wrong = (r: { marks: { char: string; ok: boolean }[] }) => r.marks.filter((m) => !m.ok).map((m) => m.char).join('');

describe('scoreDictation', () => {
  it('100% si es igual', () => {
    expect(scoreDictation('さかな', 'さかな')).toEqual({ score: 100, marks: [...'さかな'].map((char) => ({ char, ok: true })) });
  });
  it('marca las letras que faltan o cambian', () => {
    const r = scoreDictation('わたしはせんせいじゃありません', 'わたしはせんせいやありません');
    expect(r.score).toBe(87);
    expect(wrong(r)).toBe('じゃ');
  });
  it('las letras de más también restan', () => {
    expect(scoreDictation('ねこ', 'ねここ').score).toBe(50);
    expect(scoreDictation('ねこ', '').score).toBe(0);
    expect(scoreDictation('ねこ', 'いぬいぬいぬ').score).toBe(0);
  });
});

describe('dictationRating', () => {
  it('100 = Bien, 80–99 = Difícil, menos = Otra vez', () => {
    expect([100, 87, 80, 79, 0].map(dictationRating)).toEqual([3, 2, 2, 1, 1]);
  });
});

describe('scoreGrammarDictation', () => {
  const sentence = {
    segments: [{ text: '私', reading: 'わたし' }, { text: 'は' }, { text: '先生', reading: 'せんせい' }, { text: 'じゃありません。' }],
    text: '私は先生じゃありません。',
    kana: 'わたしはせんせいじゃありません。',
    translation: 'Yo no soy profesor.',
  };
  it('acepta kanji y kana', () => {
    expect(scoreGrammarDictation(sentence, '私は先生じゃありません').score).toBe(100);
    expect(scoreGrammarDictation(sentence, 'わたしは先生じゃありません。').score).toBe(100);
  });
  it('puntúa lo escrito con kanji letra por letra', () => {
    const r = scoreGrammarDictation(sentence, '私は先生やありません');
    expect(r.score).toBe(87);
    expect(wrong(r)).toBe('じゃ');
  });
});
