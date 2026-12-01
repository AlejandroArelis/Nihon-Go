import { Injectable } from '@nestjs/common';
import type { KanjiDetail, KanjiSummary, QuizKanji, ReadingType } from '@nihon-go/shared';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class KanjiService {
  constructor(private readonly prisma: PrismaService) {}

  async list(): Promise<KanjiSummary[]> {
    const rows = await this.prisma.kanji.findMany({ where: { script: 'kanji' }, orderBy: { id: 'asc' } });
    return rows.map((k) => ({
      character: k.character,
      jlpt: k.jlpt,
      strokeCount: k.strokeCount,
      meanings: JSON.parse(k.meanings) as string[],
    }));
  }

  /** Todos los kanji con lecturas y ejemplos (sin trazos): opciones de los quizzes. */
  async quizData(): Promise<QuizKanji[]> {
    const rows = await this.prisma.kanji.findMany({
      where: { script: 'kanji' },
      orderBy: { id: 'asc' },
      select: { character: true, meanings: true, readings: true, examples: true },
    });
    return rows.map((k) => ({
      character: k.character,
      meanings: JSON.parse(k.meanings) as string[],
      readings: k.readings.map((r) => ({ type: r.type as ReadingType, kana: r.kana, romaji: r.romaji })),
      examples: k.examples.map((e) => ({
        word: e.word,
        segments: JSON.parse(e.segments),
        romaji: e.romaji,
        meaning: e.meaning,
        readingType: e.readingType as ReadingType,
      })),
    }));
  }

  async get(character: string): Promise<KanjiDetail | null> {
    const k = await this.prisma.kanji.findUnique({
      where: { character },
      include: { readings: true, examples: true },
    });
    if (!k || k.script !== 'kanji') return null;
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
