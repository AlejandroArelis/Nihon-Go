import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import type { KanjiDetail, KanjiSummary } from '@nihon-go/shared';
import { KanjiService } from './kanji.service.js';

@Controller('kanji')
export class KanjiController {
  constructor(private readonly kanji: KanjiService) {}

  @Get()
  list(): Promise<KanjiSummary[]> {
    return this.kanji.list();
  }

  @Get(':character')
  async get(@Param('character') character: string): Promise<KanjiDetail> {
    const kanji = await this.kanji.get(character);
    if (!kanji) throw new NotFoundException(`Kanji ${character} no encontrado`);
    return kanji;
  }
}
