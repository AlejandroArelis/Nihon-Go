import { Injectable } from '@nestjs/common';
import type { KanjiDetail, KanjiSummary, ReadingType } from '@nihon-go/shared';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class KanjiService {
  constructor(private readonly prisma: PrismaService) {}

  async list(): Promise<KanjiSummary[]> {
    const rows = await this.prisma.kanji.findMany({ orderBy: { id: 'asc' } });
    return rows.map((k) => ({
      character: k.character,
      jlpt: k.jlpt,
      strokeCount: k.strokeCount,
      meanings: JSON.parse(k.meanings) as string[],
    }));
  }

  async get(character: string): Promise<KanjiDetail | null> {
    const k = await this.prisma.kanji.findUnique({
      where: { character },
      include: { readings: true, examples: true },
    });
    if (!k) return null;
    return {
      character: k.character,
      jlpt: k.jlpt,
      strokeCount: k.strokeCount,
      meanings: JSON.parse(k.meanings) as string[],
      readings: k.readings.map((r) => ({
        type: r.type as ReadingType,
        kana: r.kana,
        romaji: r.romaji,
      })),
      examples: k.examples.map((e) => ({
        word: e.word,
        segments: JSON.parse(e.segments),
        romaji: e.romaji,
        meaning: e.meaning,
        readingType: e.readingType as ReadingType,
      })),
      strokes: JSON.parse(k.strokes) as string[],
    };
  }
}
