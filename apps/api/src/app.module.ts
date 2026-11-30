import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AuthModule } from './auth/auth.module.js';
import { KanjiModule } from './kanji/kanji.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ProgressModule } from './progress/progress.module.js';

@Module({
  imports: [PrismaModule, AuthModule, KanjiModule, ProgressModule],
  controllers: [AppController],
})
export class AppModule {}
