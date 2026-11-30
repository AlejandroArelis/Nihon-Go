import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';
import { loadEnv } from './env.js';

loadEnv();
// El módulo se importa después de cargar .env porque sus proveedores leen process.env.
const { AppModule } = await import('./app.module.js');

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  // La API solo devuelve JSON: CSP que no permite cargar nada y sin caché de respuestas.
  app.use(
    helmet({
      contentSecurityPolicy: {
        useDefaults: false,
        directives: { defaultSrc: ["'none'"], frameAncestors: ["'none'"] },
      },
      // La web vive en otro dominio y lee la API con CORS.
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    }),
  );
  app.use((_req: unknown, res: { setHeader(n: string, v: string): void }, next: () => void) => {
    res.setHeader('Cache-Control', 'no-store');
    next();
  });
  const origins = (process.env['WEB_ORIGIN'] ?? 'http://localhost:4200').split(',').map((o) => o.trim());
  app.enableCors({ origin: origins });
  app.enableShutdownHooks();
  await app.listen(process.env['PORT'] ?? 3000);
}
await bootstrap();
