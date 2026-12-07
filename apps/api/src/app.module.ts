import { Module } from '@nestjs/common';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { DatabaseUnavailableFilter } from './database-unavailable.filter.js';
import { ThrottlerModule } from '@nestjs/throttler';
import { AppController } from './app.controller.js';
import { ClientErrorsController } from './client-errors/client-errors.controller.js';
import { AuthModule } from './auth/auth.module.js';
import { KanjiModule } from './kanji/kanji.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ProgressModule } from './progress/progress.module.js';
import { RateLimitGuard } from './rate-limit/rate-limit.guard.js';
import { SpeechModule } from './speech/speech.module.js';

@Module({
  imports: [
    // Límite general por IP (la app hace pocas peticiones: una por tarjeta repasada); las rutas
    // de cuentas tienen límites más estrictos (@Throttle).
    ThrottlerModule.forRoot({
      throttlers: [{ name: 'default', ttl: 60_000, limit: 50 }],
      errorMessage: 'Demasiados intentos. Espera un momento y vuelve a intentar.',
    }),
    PrismaModule,
    AuthModule,
    KanjiModule,
    ProgressModule,
    SpeechModule,
  ],
  controllers: [AppController, ClientErrorsController],
  providers: [
    { provide: APP_GUARD, useClass: RateLimitGuard },
    { provide: APP_FILTER, useClass: DatabaseUnavailableFilter },
  ],
})
export class AppModule {}
