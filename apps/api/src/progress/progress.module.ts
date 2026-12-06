import { Module } from '@nestjs/common';
import { ProgressController } from './progress.controller.js';
import { ProgressService } from './progress.service.js';
import { ReviewQuota } from './review-quota.js';

@Module({
  controllers: [ProgressController],
  providers: [ProgressService, ReviewQuota],
})
export class ProgressModule {}
