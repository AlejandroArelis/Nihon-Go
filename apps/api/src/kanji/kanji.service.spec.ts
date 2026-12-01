import { KanjiService } from './kanji.service.js';
import type { PrismaService } from '../prisma/prisma.service.js';

describe('KanjiService', () => {
  it('convierte los campos JSON de la base de datos', async () => {
    const prisma = {
      kanji: {
        findUnique: vi.fn().mockResolvedValue({
          id: 1,
          character: '食',
          script: 'kanji',
          jlpt: 5,
          strokeCount: 9,
          meanings: '["comer"]',
          strokes: '[]',
          readings: [{ type: 'kun', kana: 'た', romaji: 'ta' }],
          examples: [
            {
              word: '食べる',
              segments: '[{"kanji":"食","kana":"た"},{"kana":"べる"}]',
              romaji: '[ta]beru',
              meaning: 'comer',
              readingType: 'kun',
            },
          ],
        }),
      },
    } as unknown as PrismaService;

    const kanji = await new KanjiService(prisma).get('食');
    expect(kanji?.meanings).toEqual(['comer']);
    expect(kanji?.examples[0].segments[0]).toEqual({ kanji: '食', kana: 'た' });
  });
});
