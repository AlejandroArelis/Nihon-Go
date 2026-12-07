import { Injectable } from '@nestjs/common';

/** Cuánto se recuerda la versión de sesión de un usuario sin volver a leer la base. */
export const SESSION_CACHE_MS = 60_000;
/** Máximo de usuarios recordados (al pasarse se olvida el más antiguo). */
const MAX_ENTRIES = 10_000;

/**
 * Versión de sesión (User.tokenVersion) de cada usuario, en memoria por 60 s. Así las peticiones
 * con sesión no leen la base de datos cada vez (y no la despiertan). Al cerrar la sesión en
 * todos los dispositivos se olvida al instante; un token viejo podría servir hasta 60 s más solo
 * si la API corre en varias instancias (el plan F1 tiene una).
 */
@Injectable()
export class SessionCache {
  private readonly entries = new Map<number, { version: number; until: number }>();
  /** Reloj (reemplazable en las pruebas). */
  now = () => Date.now();

  get(userId: number): number | undefined {
    const entry = this.entries.get(userId);
    if (!entry) return undefined;
    if (entry.until <= this.now()) {
      this.entries.delete(userId);
      return undefined;
    }
    return entry.version;
  }

  set(userId: number, version: number): void {
    this.entries.delete(userId);
    if (this.entries.size >= MAX_ENTRIES) this.entries.delete(this.entries.keys().next().value!);
    this.entries.set(userId, { version, until: this.now() + SESSION_CACHE_MS });
  }

  forget(userId: number): void {
    this.entries.delete(userId);
  }
}
