import { describe, expect, it } from 'vitest';
import { GRAMMAR_N5 } from './data/grammar.js';
import { buildGrammarExercise, checkGrammarSentence, checkGrammarTyped, hasLatin, grammarIdFromKey, grammarKey, rubyKana, rubyText } from './grammar.js';

function seeded(seed = 1) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
const P = (id: string) => GRAMMAR_N5.find((p) => p.id === id)!;

describe('datos de gramática', () => {
  it('10 puntos con ejemplos en kana y furigana', () => {
    expect(GRAMMAR_N5).toHaveLength(10);
    const ex = P('wa-desu').examples[0];
    expect(ex.text).toBe('私は学生です。');
    expect(ex.kana).toBe('わたしはがくせいです。');
    expect(ex.segments[0]).toEqual({ text: '私', reading: 'わたし' });
    for (const p of GRAMMAR_N5) for (const e of p.examples) expect(e.kana).not.toMatch(/[一-鿿]/);
  });

  it('el hueco del ejercicio arma la oración completa', () => {
    const fill = P('o').exercises.find((e) => e.type === 'fill')!;
    if (fill.type !== 'fill') throw new Error();
    expect(rubyText(fill.before) + fill.answer + rubyText(fill.after)).toBe(fill.full.text);
    expect(fill.full.kana).toBe('パンをたべます。');
  });

  it('claves de tarjeta', () => {
    expect(grammarKey('ka')).toBe('g:ka');
    expect(grammarIdFromKey('g:ka')).toBe('ka');
  });
});

describe('buildGrammarExercise', () => {
  it('arma todos los tipos y las opciones traen la respuesta', () => {
    const rng = seeded(4);
    const seen = new Set<string>();
    for (const p of GRAMMAR_N5) {
      for (let i = 0; i < 15; i++) {
        const ex = buildGrammarExercise(p, GRAMMAR_N5, 'easy', ['fill', 'order', 'translate', 'listen', 'pronounce'], rng);
        seen.add(ex.kind);
        if (ex.kind === 'translate' || ex.kind === 'listen') {
          expect(ex.options).toContain(ex.sentence.translation);
          expect(new Set(ex.options).size).toBe(ex.options.length);
        }
        if (ex.kind === 'order') {
          expect([...ex.shuffled].sort()).toEqual([...ex.order.tokens.keys()]);
          expect(ex.shuffled.some((v, j) => v !== j)).toBe(true);
        }
      }
    }
    expect(seen).toEqual(new Set(['fill', 'order', 'translate', 'listen', 'pronounce']));
  });

  it('en difícil, completar y escuchar se teclean', () => {
    const rng = seeded(2);
    for (let i = 0; i < 10; i++) {
      const ex = buildGrammarExercise(P('o'), GRAMMAR_N5, 'hard', ['fill', 'listen'], rng);
      if (ex.kind === 'fill' || ex.kind === 'listen') expect(ex.typed).toBe(true);
    }
  });
});

describe('checkGrammarTyped', () => {
  it('ignora espacios y puntuación', () => {
    expect(checkGrammarTyped('パンをたべます。', 'パンを たべます')).toBe(true);
    expect(checkGrammarTyped('は', 'は')).toBe(true);
    expect(checkGrammarTyped('は', 'wa')).toBe(false);
    expect(rubyKana([{ text: '私', reading: 'わたし' }, { text: 'は' }])).toBe('わたしは');
  });
});

describe('checkGrammarSentence', () => {
  const segments = [{ text: 'これは' }, { text: '本', reading: 'ほん' }, { text: 'です。' }];
  it('acepta kanji, kana o una mezcla (lo que deje el teclado japonés)', () => {
    expect(checkGrammarSentence(segments, 'これは本です')).toBe(true);
    expect(checkGrammarSentence(segments, 'これはほんです。')).toBe(true);
    expect(checkGrammarSentence(segments, 'これは 本です')).toBe(true);
  });
  it('rechaza otra oración', () => {
    expect(checkGrammarSentence(segments, 'これはほんだ')).toBe(false);
    expect(checkGrammarSentence(segments, 'それは本です')).toBe(false);
  });
  it('todos los ejemplos valen escritos en kanji o en kana', () => {
    for (const g of GRAMMAR_N5)
      for (const e of g.examples) {
        expect(checkGrammarSentence(e.segments, e.text)).toBe(true);
        expect(checkGrammarSentence(e.segments, e.kana)).toBe(true);
      }
  });
  it('detecta letras latinas', () => {
    expect(hasLatin('kore')).toBe(true);
    expect(hasLatin('これは本です')).toBe(false);
  });
});
