import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { KanjiModule } from './kanji/kanji.module.js';
import { PrismaModule } from './prisma/prisma.module.js';

@Module({
  imports: [PrismaModule, KanjiModule],
  controllers: [AppController],
})
export class AppModule {}
