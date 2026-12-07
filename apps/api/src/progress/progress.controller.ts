import { BadRequestException, Body, Controller, Delete, Get, HttpCode, Post, Query, Req, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { ALL_CARD_KINDS, N5_KANJI, PROGRESS_SCOPES, type ProgressResponse, type ProgressScope } from '@nihon-go/shared';
import { KANA } from '@nihon-go/shared/kana-data';
import { GRAMMAR_N5 } from '@nihon-go/shared/grammar-data';
import { AuthGuard, type AuthedRequest } from '../auth/auth.guard.js';
import { parseCard, parseList, parseLog } from './progress-input.js';
import { ProgressService } from './progress.service.js';
import { ReviewQuota } from './review-quota.js';

const MAX_CARDS = (N5_KANJI.length + KANA.length + GRAMMAR_N5.length) * ALL_CARD_KINDS.length;
const MAX_LOGS = 2000;

@Controller('progress')
@UseGuards(AuthGuard)
export class ProgressController {
  constructor(
    private readonly progress: ProgressService,
    private readonly quota: ReviewQuota,
  ) {}

  @Get()
  async list(@Req() req: AuthedRequest): Promise<ProgressResponse> {
    return { cards: await this.progress.list(req.userId) };
  }

  /** 40 repasos por minuto por IP y un tope diario por cuenta (la web reintenta los que falten). */
  @Post('reviews')
  @HttpCode(204)
  @Throttle({ default: { limit: 40, ttl: 60_000 } })
  save(@Req() req: AuthedRequest, @Body() body: { card?: unknown; log?: unknown }): Promise<void> {
    const card = parseCard(body?.card);
    const log = parseLog(body?.log);
    this.quota.take(req.userId);
    return this.progress.saveReview(req.userId, card, log);
  }

  /** Subir el progreso de la versión anterior: pocas veces por hora. */
  @Post('import')
  @HttpCode(204)
  @Throttle({ default: { limit: 3, ttl: 60 * 60_000 } })
  import(@Req() req: AuthedRequest, @Body() body: { cards?: unknown; logs?: unknown }): Promise<void> {
    const cards = parseList(body?.cards, MAX_CARDS, parseCard, 'cards');
    const logs = parseList(body?.logs ?? [], MAX_LOGS, parseLog, 'logs');
    return this.progress.import(req.userId, cards, logs);
  }

  /** Borrar el progreso (?scope=kana|kanji|grammar|all; por defecto todo): pocas veces por hora. */
  @Delete()
  @HttpCode(204)
  @Throttle({ default: { limit: 5, ttl: 60 * 60_000 } })
  reset(@Req() req: AuthedRequest, @Query('scope') scope?: string): Promise<void> {
    const s = (scope ?? 'all') as ProgressScope;
    if (!PROGRESS_SCOPES.includes(s)) throw new BadRequestException('scope inválido');
    return this.progress.reset(req.userId, s);
  }
}
