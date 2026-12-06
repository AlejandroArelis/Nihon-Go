import { KanjiService } from './kanji.service.js';
import type { PrismaService } from '../prisma/prisma.service.js';

describe('KanjiService', () => {
  it('convierte los campos JSON de la base de datos', async () => {
    const prisma = {
      kanji: {
        findMany: vi.fn().mockResolvedValue([{ character: '食', jlpt: 5, strokeCount: 9, meanings: '["comer"]' }]),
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

  it('lee la base una sola vez y no busca kanji que no existen', async () => {
    const findMany = vi.fn().mockResolvedValue([{ character: '日', jlpt: 5, strokeCount: 4, meanings: '["día"]' }]);
    const findUnique = vi.fn().mockResolvedValue(null);
    const service = new KanjiService({ kanji: { findMany, findUnique } } as unknown as PrismaService);
    await service.list();
    await service.list();
    expect(await service.get('xyz')).toBeNull();
    expect(findMany).toHaveBeenCalledTimes(1);
    expect(findUnique).not.toHaveBeenCalled();
  });

  it('si la base falla, no guarda el error', async () => {
    const findMany = vi.fn().mockRejectedValueOnce(new Error('pausada')).mockResolvedValue([]);
    const service = new KanjiService({ kanji: { findMany } } as unknown as PrismaService);
    await expect(service.list()).rejects.toThrow('pausada');
    expect(await service.list()).toEqual([]);
  });
});
