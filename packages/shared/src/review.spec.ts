import { describe, expect, it } from 'vitest';
import { buildSession, cardKey, newCard, nextNew, progressSummary, reviewCard, type ProgressCard } from './review.js';

const day = (d: number) => new Date(2026, 0, d, 9, 0, 0);

describe('reviewCard', () => {
  it('programa más lejos una respuesta fácil que una olvidada', () => {
    const c = newCard('食', 'meaning', day(1));
    const easy = reviewCard(c, 4, day(1));
    const again = reviewCard(c, 1, day(1));
    expect(new Date(easy.due).getTime()).toBeGreaterThan(new Date(again.due).getTime());
    expect(easy.reps).toBe(1);
    expect(easy.introducedAt).toBe(c.introducedAt);
  });

  it('se puede guardar como JSON y seguir repasando', () => {
    const c = reviewCard(newCard('食', 'stroke', day(1)), 3, day(1));
    const restored = JSON.parse(JSON.stringify(c)) as ProgressCard;
    const next = reviewCard(restored, 3, day(2));
    expect(next.reps).toBe(2);
  });
});

describe('buildSession', () => {
  const order = ['一', '二', '三', '四', '五', '六', '七'];

  it('da 3 tarjetas por kanji nuevo hasta el límite diario', () => {
    const s = buildSession(order, {}, { newPerDay: 2, now: day(1) });
    expect(s.map((i) => i.kanji + i.kind)).toEqual([
      '一meaning', '一reading', '一stroke', '二meaning', '二reading', '二stroke',
    ]);
  });

  it('pone primero las tarjetas vencidas y respeta los nuevos ya estudiados hoy', () => {
    const cards: Record<string, ProgressCard> = {};
    // 一 se estudió hace días y ya venció; 二 se introdujo hoy y vence más tarde.
    const old = { ...newCard('一', 'meaning', day(1)), due: day(3).toISOString() };
    const today = { ...newCard('二', 'meaning', day(5)), due: day(6).toISOString() };
    cards[cardKey('一', 'meaning')] = old;
    cards[cardKey('二', 'meaning')] = today;
    const s = buildSession(order, cards, { newPerDay: 2, now: day(5) });
    expect(s[0]).toEqual({ kanji: '一', kind: 'meaning', isNew: false });
    expect(s.slice(1).map((i) => i.kanji)).toEqual(['三', '三', '三']);
  });
});

describe('progressSummary', () => {
  it('cuenta kanji vistos y tarjetas pendientes', () => {
    const cards = { [cardKey('一', 'meaning')]: newCard('一', 'meaning', day(1)) };
    expect(progressSummary(['一', '二'], cards, day(2))).toEqual({ total: 2, seen: 1, mastered: 0, due: 1 });
  });
});

describe('buildSession con startFrom', () => {
  const order = ['一', '二', '三', '四', '五', '六'];
  it('empieza los nuevos en el carácter elegido y los pone antes de los vencidos', () => {
    const now = day(3);
    const cards = { [cardKey('一', 'meaning')]: newCard('一', 'meaning', day(1)) };
    const s = buildSession(order, cards, { newPerDay: 2, now, startFrom: '四' });
    expect([...new Set(s.filter((i) => i.isNew).map((i) => i.kanji))]).toEqual(['四', '五']);
    expect(s[0].isNew).toBe(true);
    expect(s.at(-1)).toEqual({ kanji: '一', kind: 'meaning', isNew: false });
  });

  it('no cuenta contra el límite de hoy', () => {
    const now = day(3);
    const cards = { [cardKey('一', 'meaning')]: newCard('一', 'meaning', now) };
    expect(buildSession(order, cards, { newPerDay: 1, now }).filter((i) => i.isNew)).toHaveLength(0);
    expect(buildSession(order, cards, { newPerDay: 1, now, startFrom: '三' }).filter((i) => i.isNew).length).toBeGreaterThan(0);
  });

  it('nextNew devuelve el primer carácter sin estudiar', () => {
    const cards = { [cardKey('一', 'meaning')]: newCard('一', 'meaning', day(1)) };
    expect(nextNew(order, cards)).toBe('二');
  });
});

