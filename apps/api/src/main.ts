import { NestFactory } from '@nestjs/core';
import { loadEnv } from './env.js';

loadEnv();
// El módulo se importa después de cargar .env porque sus proveedores leen process.env.
const { AppModule } = await import('./app.module.js');

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  const origins = (process.env['WEB_ORIGIN'] ?? 'http://localhost:4200').split(',').map((o) => o.trim());
  app.enableCors({ origin: origins });
  app.enableShutdownHooks();
  await app.listen(process.env['PORT'] ?? 3000);
}
await bootstrap();
