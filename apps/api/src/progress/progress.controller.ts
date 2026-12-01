import { Body, Controller, Delete, Get, HttpCode, Post, Req, UseGuards } from '@nestjs/common';
import { ALL_CARD_KINDS, N5_KANJI, type ProgressResponse } from '@nihon-go/shared';
import { KANA } from '@nihon-go/shared/kana-data';
import { GRAMMAR_N5 } from '@nihon-go/shared/grammar-data';
import { AuthGuard, type AuthedRequest } from '../auth/auth.guard.js';
import { parseCard, parseList, parseLog } from './progress-input.js';
import { ProgressService } from './progress.service.js';

const MAX_CARDS = (N5_KANJI.length + KANA.length + GRAMMAR_N5.length) * ALL_CARD_KINDS.length;
const MAX_LOGS = 2000;

@Controller('progress')
@UseGuards(AuthGuard)
export class ProgressController {
  constructor(private readonly progress: ProgressService) {}

  @Get()
  async list(@Req() req: AuthedRequest): Promise<ProgressResponse> {
    return { cards: await this.progress.list(req.userId) };
  }

  @Post('reviews')
  @HttpCode(204)
  save(@Req() req: AuthedRequest, @Body() body: { card?: unknown; log?: unknown }): Promise<void> {
    return this.progress.saveReview(req.userId, parseCard(body?.card), parseLog(body?.log));
  }

  @Post('import')
  @HttpCode(204)
  import(@Req() req: AuthedRequest, @Body() body: { cards?: unknown; logs?: unknown }): Promise<void> {
    const cards = parseList(body?.cards, MAX_CARDS, parseCard, 'cards');
    const logs = parseList(body?.logs ?? [], MAX_LOGS, parseLog, 'logs');
    return this.progress.import(req.userId, cards, logs);
  }

  @Delete()
  @HttpCode(204)
  reset(@Req() req: AuthedRequest): Promise<void> {
    return this.progress.reset(req.userId);
  }
}
