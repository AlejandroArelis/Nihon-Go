import { existsSync } from 'node:fs';

/** Carga apps/api/.env si existe (en Azure las variables vienen de App Settings). */
export function loadEnv(): void {
  if (existsSync('.env')) process.loadEnvFile('.env');
}

export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Falta la variable de entorno ${name} (ver apps/api/.env.example)`);
  return value;
}
