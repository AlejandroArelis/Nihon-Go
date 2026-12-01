import { describe, expect, it } from 'vitest';
import { audioFileName } from './audio.js';

describe('audioFileName', () => {
  it('usa los códigos de cada carácter', () => {
    expect(audioFileName('ひとつ')).toBe('3072-3068-3064.mp3');
    expect(audioFileName('ケーキ')).toBe('30b1-30fc-30ad.mp3');
  });
});
