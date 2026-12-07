import { Global, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { requireEnv } from '../env.js';
import { MailModule } from '../mail/mail.module.js';
import { AuthController } from './auth.controller.js';
import { AuthGuard } from './auth.guard.js';
import { AuthService } from './auth.service.js';
import { SessionCache } from './session-cache.js';
import { TurnstileService } from './turnstile.js';

@Global()
@Module({
  imports: [
    MailModule,
    JwtModule.registerAsync({
      useFactory: () => ({ secret: requireEnv('JWT_SECRET'), signOptions: { expiresIn: '7d' } }),
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthGuard, SessionCache, TurnstileService],
  exports: [AuthGuard, JwtModule, SessionCache],
})
export class AuthModule {}
