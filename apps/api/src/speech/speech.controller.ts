import { Controller, Get, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import type { SpeechToken } from '@nihon-go/shared';
import { AuthGuard } from '../auth/auth.guard.js';
import { SpeechService } from './speech.service.js';

@Controller('speech')
@UseGuards(AuthGuard)
export class SpeechController {
  constructor(private readonly speech: SpeechService) {}

  /** Token temporal (10 min) para Azure Speech; solo para usuarios con sesión. */
  @Get('token')
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  token(): Promise<SpeechToken> {
    return this.speech.token();
  }
}
