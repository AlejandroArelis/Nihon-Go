import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { PrismaMssql } from '@prisma/adapter-mssql';
import { PrismaClient } from '../generated/prisma/client.js';
import { requireEnv } from '../env.js';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  constructor() {
    super({ adapter: new PrismaMssql(requireEnv('DATABASE_URL')) });
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
