import { Module } from '@nestjs/common';
import { KanjiController } from './kanji.controller.js';
import { KanjiService } from './kanji.service.js';

@Module({
  controllers: [KanjiController],
  providers: [KanjiService],
})
export class KanjiModule {}
