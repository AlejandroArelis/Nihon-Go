import { Injectable } from '@nestjs/common';
import type { KanjiDetail, KanjiSummary, QuizKanji, ReadingType } from '@nihon-go/shared';
import { PrismaService } from '../prisma/prisma.service.js';

/**
 * Los kanji son contenido fijo (cambia solo con el seed de cada deploy, que reinicia la API): se
 * leen de la base una vez y se guardan en memoria, así pedirlos no despierta la base.
 */
@Injectable()
export class KanjiService {
  private readonly cache = new Map<string, Promise<unknown>>();

  constructor(private readonly prisma: PrismaService) {}

  /** Resultado guardado por clave; si la lectura falla (base en pausa) no se guarda. */
  private remember<T>(key: string, load: () => Promise<T>): Promise<T> {
    const hit = this.cache.get(key) as Promise<T> | undefined;
    if (hit) return hit;
    const value = load().catch((err: unknown) => {
      this.cache.delete(key);
      throw err;
    });
    this.cache.set(key, value);
    return value;
  }

  list(): Promise<KanjiSummary[]> {
    return this.remember('list', () => this.loadList());
  }

  quizData(): Promise<QuizKanji[]> {
    return this.remember('quiz', () => this.loadQuizData());
  }

  /** Solo se recuerdan kanji que existen (evita llenar la memoria con búsquedas inventadas). */
  async get(character: string): Promise<KanjiDetail | null> {
    const known = (await this.list()).some((k) => k.character === character);
    if (!known) return null;
    return this.remember(`k:${character}`, () => this.loadOne(character));
  }

  private async loadList(): Promise<KanjiSummary[]> {
    const rows = await this.prisma.kanji.findMany({ where: { script: 'kanji' }, orderBy: { id: 'asc' } });
    return rows.map((k) => ({
      character: k.character,
      jlpt: k.jlpt,
      strokeCount: k.strokeCount,
      meanings: JSON.parse(k.meanings) as string[],
    }));
  }

  /** Todos los kanji con lecturas y ejemplos (sin trazos): opciones de los quizzes. */
  private async loadQuizData(): Promise<QuizKanji[]> {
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

  private async loadOne(character: string): Promise<KanjiDetail | null> {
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
