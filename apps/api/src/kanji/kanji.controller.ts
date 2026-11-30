import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import type { KanjiDetail, KanjiSummary, QuizKanji } from '@nihon-go/shared';
import { KanjiService } from './kanji.service.js';

@Controller('kanji')
export class KanjiController {
  constructor(private readonly kanji: KanjiService) {}

  @Get()
  list(): Promise<KanjiSummary[]> {
    return this.kanji.list();
  }

  /** Va antes de ':character' para que "quiz-data" no se tome como un kanji. */
  @Get('quiz-data')
  quizData(): Promise<QuizKanji[]> {
    return this.kanji.quizData();
  }

  @Get(':character')
  async get(@Param('character') character: string): Promise<KanjiDetail> {
    const kanji = await this.kanji.get(character);
    if (!kanji) throw new NotFoundException(`Kanji ${character} no encontrado`);
    return kanji;
  }
}
