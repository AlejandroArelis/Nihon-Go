import { describe, expect, it } from 'vitest';
import { GRAMMAR_N5 } from './data/grammar.js';
import {
  GRAMMAR_CONFUSABLES,
  buildGrammarExercise,
  checkGrammarSentence,
  checkGrammarTiles,
  checkGrammarTyped,
  fillAnswers,
  grammarCardFor,
  grammarIdFromKey,
  grammarKey,
  grammarTiles,
  grammarTransforms,
  hasLatin,
  rubyKana,
  type GrammarExerciseKind,
  type GrammarSentence,
} from './grammar.js';
import { buildSession, newCard } from './review.js';

function seeded(seed = 1) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
const P = (id: string) => GRAMMAR_N5.find((p) => p.id === id)!;
const ex = (id: string, text: string): GrammarSentence => P(id).examples.find((e) => e.text === text)!;
const ALL_EXAMPLES = GRAMMAR_N5.flatMap((p) => p.examples);

describe('datos de gramática', () => {
  it('10 puntos con ejemplos en kana y furigana', () => {
    expect(GRAMMAR_N5).toHaveLength(10);
    const e = P('wa-desu').examples[0];
    expect(e.text).toBe('私は学生です。');
    expect(e.kana).toBe('わたしはがくせいです。');
    expect(e.segments[0]).toEqual({ text: '私', reading: 'わたし' });
    expect(e.segments[1]).toEqual({ text: 'は', slot: true });
    for (const x of ALL_EXAMPLES) expect(x.kana).not.toMatch(/[一-鿿]/);
  });

  it('toda pieza marcada tiene piezas parecidas para las opciones', () => {
    for (const x of ALL_EXAMPLES)
      for (const s of x.segments.filter((s) => s.slot)) {
        expect(GRAMMAR_CONFUSABLES[s.text], `${s.text} en ${x.text}`).toBeDefined();
      }
  });

  it('claves y tarjetas', () => {
    expect(grammarKey('ka')).toBe('g:ka');
    expect(grammarIdFromKey('g:ka')).toBe('ka');
    expect(grammarCardFor('fill')).toBe('grammar');
    expect(grammarCardFor('build')).toBe('grammar-use');
  });
});

describe('fichas para armar', () => {
  it('parte en partículas y pega la terminación al verbo', () => {
    expect(grammarTiles(ex('de', '図書館で本を読みます。')).map((t) => t.text)).toEqual(['図書館', 'で', '本', 'を', '読みます']);
    expect(grammarTiles(ex('mashita', '昨日、映画を見ました。')).map((t) => t.text)).toEqual(['昨日', '映画', 'を', '見ました']);
    expect(grammarTiles(ex('no', 'これはだれのかさですか。')).map((t) => t.text)).toEqual(['これ', 'は', 'だれ', 'の', 'かさ', 'です', 'か']);
  });

  it('acepta el orden original y bloques cambiados de lugar, con el verbo al final', () => {
    const tiles = grammarTiles(ex('de', 'バスで学校に行きます。'));
    expect(checkGrammarTiles(tiles, ['バス', 'で', '学校', 'に', '行きます'])).toBe(true);
    expect(checkGrammarTiles(tiles, ['学校', 'に', 'バス', 'で', '行きます'])).toBe(true);
    expect(checkGrammarTiles(tiles, ['バス', 'に', '学校', 'で', '行きます'])).toBe(false);
    expect(checkGrammarTiles(tiles, ['行きます', 'バス', 'で', '学校', 'に'])).toBe(false);
    const past = grammarTiles(ex('mashita', '昨日、映画を見ました。'));
    expect(checkGrammarTiles(past, ['映画', 'を', '昨日', '見ました'])).toBe(true);
  });
});

describe('transformaciones', () => {
  it('cambia la terminación del predicado', () => {
    const t = grammarTransforms(ex('o', '水を飲みます。'));
    const by = Object.fromEntries(t.map((x) => [x.label, x.result.text]));
    expect(by['En negativo']).toBe('水を飲みません。');
    expect(by['En pasado']).toBe('水を飲みました。');
    expect(by['En pasado negativo']).toBe('水を飲みませんでした。');
    expect(by['Con «quiero» (〜たい)']).toBe('水を飲みたいです。');
    expect(by['Como pregunta']).toBe('水を飲みますか。');
    const neg = grammarTransforms(ex('wa-desu', '私は学生です。')).find((x) => x.label === 'En negativo')!;
    expect(neg.result.text).toBe('私は学生じゃありません。');
    expect(neg.answers).toEqual(['じゃありません', 'ではありません']);
    expect(neg.result.segments[neg.slot].text).toBe('じゃありません');
  });

  it('las preguntas y los adjetivos no se transforman', () => {
    expect(grammarTransforms(ex('ka', 'これは何ですか。'))).toEqual([]);
    expect(grammarTransforms(ex('kore-sore-are', 'この本は高いです。'))).toEqual([]);
    expect(grammarTransforms(ex('tai', '今日は何もしたくないです。'))).toEqual([]);
  });
});

describe('buildGrammarExercise', () => {
  const KINDS: GrammarExerciseKind[] = ['fill', 'choose', 'listen', 'build', 'transform', 'pronounce'];

  it('arma todos los tipos con opciones coherentes', () => {
    const rng = seeded(4);
    const seen = new Set<string>();
    for (const p of GRAMMAR_N5) {
      for (let i = 0; i < 40; i++) {
        const e = buildGrammarExercise(p, GRAMMAR_N5, i % 2 ? 'hard' : 'easy', KINDS, rng);
        seen.add(e.kind);
        if (e.kind === 'fill') {
          const answers = fillAnswers(e);
          expect(e.options).toContain(answers[0]);
          expect(e.options.filter((o) => answers.includes(o))).toHaveLength(1);
          expect(new Set(e.options).size).toBe(e.options.length);
          expect(e.options.length).toBeGreaterThanOrEqual(3);
        }
        if (e.kind === 'choose') {
          const texts = e.options.map((o) => o.text);
          expect(texts).toContain(e.sentence.text);
          expect(new Set(texts).size).toBe(texts.length);
          expect(texts.length).toBeGreaterThanOrEqual(3);
        }
        if (e.kind === 'build') {
          expect(e.pool.length).toBeGreaterThan(e.tiles.length);
          for (const t of e.tiles) expect(e.pool.map((x) => x.text)).toContain(t.text);
          expect(checkGrammarTiles(e.tiles, e.tiles.map((t) => t.text))).toBe(true);
        }
        if (e.kind === 'transform') {
          expect(e.options.map((o) => o.text)).toContain(e.transform.result.text);
          expect(new Set(e.options.map((o) => o.text)).size).toBe(e.options.length);
        }
        if (e.kind === 'listen') expect(e.options).toContain(e.sentence.translation);
      }
    }
    expect(seen).toEqual(new Set(KINDS));
  });

  it('completar no siempre pregunta la misma pieza', () => {
    const rng = seeded(7);
    const asked = new Set<string>();
    for (let i = 0; i < 60; i++) {
      const e = buildGrammarExercise(P('de'), GRAMMAR_N5, 'easy', ['fill'], rng);
      if (e.kind === 'fill') asked.add(e.sentence.segments[e.slot].text);
    }
    expect(asked).toEqual(new Set(['で', 'を', 'に', 'ます']));
  });

  it('las alternativas válidas (に/へ) no salen como opción incorrecta y se aceptan', () => {
    const rng = seeded(3);
    for (let i = 0; i < 60; i++) {
      const e = buildGrammarExercise(P('ni-he'), GRAMMAR_N5, 'easy', ['fill'], rng);
      if (e.kind !== 'fill') continue;
      const seg = e.sentence.segments[e.slot];
      if (seg.text === 'に' && seg.alts) {
        expect(e.options).not.toContain('へ');
        expect(checkGrammarTyped(fillAnswers(e), 'へ')).toBe(true);
      }
    }
  });
});

describe('sesión con tarjetas nuevas en puntos ya estudiados', () => {
  it('agrega la tarjeta que falta sin contar contra el límite de nuevos', () => {
    const now = new Date('2026-12-01T10:00:00Z');
    const card = { ...newCard('g:wa-desu', 'grammar', new Date('2026-11-01T10:00:00Z')), due: '2026-12-30T00:00:00.000Z' };
    const cards = { 'g:wa-desu:grammar': card };
    const order = ['g:wa-desu', 'g:ka'];
    const kinds = () => ['grammar', 'grammar-use'] as const;
    const items = buildSession(order, cards, { newPerDay: 1, now, kinds: () => [...kinds()], fillMissingKinds: true });
    expect(items).toEqual([
      { kanji: 'g:wa-desu', kind: 'grammar-use', isNew: true },
      { kanji: 'g:ka', kind: 'grammar', isNew: true },
      { kanji: 'g:ka', kind: 'grammar-use', isNew: true },
    ]);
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
