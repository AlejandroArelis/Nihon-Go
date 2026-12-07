import { cardScope } from './progress-store';

describe('cardScope', () => {
  it('distingue gramática, kana y kanji', () => {
    expect(cardScope('g:wa-desu')).toBe('grammar');
    expect(cardScope('あ')).toBe('kana');
    expect(cardScope('きゃ')).toBe('kana');
    expect(cardScope('ア')).toBe('kana');
    expect(cardScope('ヴ')).toBe('kana');
    expect(cardScope('食')).toBe('kanji');
  });
});
