import { describe, expect, it } from 'vitest';
import { KANA, KANA_WORDS } from './data/kana.js';
import { buildKanaQuestion, checkKanaTyped, kanaCardKinds, kanaStudyOrder, wordsFor, type KanaQuestion } from './kana-quiz.js';
import { buildSession, newCard, cardKey, type ProgressCard } from './review.js';

function seeded(seed = 1) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
const K = (c: string) => KANA.find((k) => k.character === c)!;

describe('datos de kana', () => {
  it('104 hiragana y 104 katakana; trazos en todos menos las combinaciones', () => {
    expect(KANA.filter((k) => k.script === 'hiragana')).toHaveLength(104);
    expect(KANA.filter((k) => k.script === 'katakana')).toHaveLength(104);
    for (const k of KANA) expect(k.strokes.length > 0).toBe(k.group !== 'combo');
    expect(K('あ').strokes).toHaveLength(3);
    expect(K('きゃ').romaji).toBe('kya');
    expect(K('シャ').romaji).toBe('sha');
  });

  it('romaji de palabras con っ, ー y combinaciones', () => {
    const r = (w: string) => KANA_WORDS.find((x) => x.word === w)!.romaji;
    expect(r('がっこう')).toBe('gakkou');
    expect(r('ちょっと')).toBe('chotto');
    expect(r('ケーキ')).toBe('keeki');
    expect(r('コーヒー')).toBe('koohii');
    expect(r('ベッド')).toBe('beddo');
  });

  it('tarjetas: combinaciones sin trazo', () => {
    expect(kanaCardKinds(K('か'))).toEqual(['reading', 'sound', 'stroke']);
    expect(kanaCardKinds(K('きゃ'))).toEqual(['reading', 'sound']);
  });
});

describe('orden de estudio', () => {
  it('katakana solo cuando todo el hiragana está estudiado', () => {
    expect(kanaStudyOrder(KANA, () => false).every((c) => K(c).script === 'hiragana')).toBe(true);
    const all = kanaStudyOrder(KANA, () => true);
    expect(all).toHaveLength(208);
    expect(all.slice(0, 5)).toEqual(['あ', 'い', 'う', 'え', 'お']);
  });

  it('el repaso de kana no mezcla tarjetas de kanji', () => {
    const now = new Date(2026, 0, 2, 9);
    const old = new Date(2026, 0, 1, 9);
    const cards: Record<string, ProgressCard> = {
      [cardKey('食', 'meaning')]: newCard('食', 'meaning', old),
      [cardKey('あ', 'reading')]: newCard('あ', 'reading', old),
    };
    const session = buildSession(['あ', 'い'], cards, { newPerDay: 5, now, kinds: (c) => kanaCardKinds(K(c)) });
    expect(session.some((s) => s.kanji === '食')).toBe(false);
    expect(session.filter((s) => s.kanji === 'い').map((s) => s.kind)).toEqual(['reading', 'sound', 'stroke']);
  });
});

describe('buildKanaQuestion', () => {
  it('sonido: シ ofrece kana parecidos como ツ', () => {
    const rng = seeded(5);
    let sawTsu = false;
    for (let i = 0; i < 20; i++) {
      const q = buildKanaQuestion('sound', K('シ'), KANA, KANA_WORDS, 'easy', () => true, rng);
      expect(q.options).toContain('シ');
      expect(q.options).toHaveLength(4);
      expect(q.options.every((o) => K(o).script === 'katakana')).toBe(true);
      sawTsu ||= q.options.includes('ツ');
    }
    expect(sawTsu).toBe(true);
  });

  it('todas las preguntas traen la respuesta sin repetir opciones', () => {
    const rng = seeded(9);
    for (const k of KANA) {
      for (const kind of ['reading', 'word', 'sound'] as const) {
        for (const mode of ['easy', 'hard'] as const) {
          const q = buildKanaQuestion(kind, k, KANA, KANA_WORDS, mode, () => true, rng);
          expect(q.options).toContain(q.answer);
          expect(new Set(q.options).size).toBe(q.options.length);
          expect(q.options.length).toBeGreaterThanOrEqual(3);
        }
      }
    }
  });

  it('palabra: solo con kana ya conocidos; si no hay, cae en lectura simple', () => {
    const known = new Set(['あ']);
    expect(wordsFor(K('さ'), KANA_WORDS, (c) => known.has(c)).map((w) => w.word)).toEqual(['あさ']);
    const q = buildKanaQuestion('word', K('さ'), KANA, KANA_WORDS, 'easy', (c) => known.has(c), seeded(2));
    expect(q.word?.word).toBe('あさ');
    expect(q.answer).toBe('asa');
    const none = buildKanaQuestion('word', K('さ'), KANA, KANA_WORDS, 'easy', () => false, seeded(2));
    expect(none.kind).toBe('reading');
    expect(none.answer).toBe('sa');
  });
});

describe('checkKanaTyped', () => {
  const q = (c: string): KanaQuestion => buildKanaQuestion('reading', K(c), KANA, KANA_WORDS, 'hard', () => true, seeded(1));
  it('acepta Hepburn y variantes', () => {
    expect(checkKanaTyped(q('し'), 'shi')).toBe(true);
    expect(checkKanaTyped(q('し'), 'si')).toBe(true);
    expect(checkKanaTyped(q('シ'), 'SHI ')).toBe(true);
    expect(checkKanaTyped(q('つ'), 'tu')).toBe(true);
    expect(checkKanaTyped(q('を'), 'o')).toBe(true);
    expect(checkKanaTyped(q('じゃ'), 'jya')).toBe(true);
    expect(checkKanaTyped(q('じゃ'), 'zya')).toBe(true);
    expect(checkKanaTyped(q('ち'), 'tsu')).toBe(false);
  });

  it('palabras: romaji completo', () => {
    const w = buildKanaQuestion('word', K('こ'), KANA, KANA_WORDS, 'hard', () => true, seeded(4));
    expect(checkKanaTyped(w, w.answer)).toBe(true);
    expect(checkKanaTyped(w, w.answer + 'x')).toBe(false);
  });
});

describe('dictado (modo difícil)', () => {
  it('pide el kana o una palabra con kana conocidos, sin opciones', () => {
    const rng = seeded(3);
    const seen = new Set<string>();
    for (let i = 0; i < 30; i++) {
      const q = buildKanaQuestion('dictation', K('と'), KANA, KANA_WORDS, 'hard', () => true, rng);
      expect(q.options).toEqual([]);
      expect(q.audio).toBe(q.answer);
      seen.add(q.word ? 'palabra' : 'kana');
    }
    expect(seen).toEqual(new Set(['palabra', 'kana']));
  });

  it('solo acepta el kana exacto (sin romaji ni el otro silabario)', () => {
    const q = buildKanaQuestion('dictation', K('か'), KANA, KANA_WORDS, 'hard', () => false, seeded(1));
    expect(q.answer).toBe('か');
    expect(checkKanaTyped(q, 'か')).toBe(true);
    expect(checkKanaTyped(q, ' か ')).toBe(true);
    expect(checkKanaTyped(q, 'ka')).toBe(false);
    expect(checkKanaTyped(q, 'カ')).toBe(false);
  });
});
