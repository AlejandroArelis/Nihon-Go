import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

/**
 * Máximo de repasos que una cuenta puede guardar por día (UTC). Un día muy intenso de estudio
 * son unos cientos; el tope solo frena un script que escriba sin parar en la base de datos.
 */
export const MAX_REVIEWS_PER_DAY = 3000;

/** Cuenta los repasos guardados por usuario en el día, en memoria. */
@Injectable()
export class ReviewQuota {
  private day = '';
  private readonly counts = new Map<number, number>();
  /** Reloj (reemplazable en las pruebas). */
  now = () => new Date();

  /** Suma uno al usuario o responde 429 si ya llegó al tope de hoy. */
  take(userId: number): void {
    const today = this.now().toISOString().slice(0, 10);
    if (today !== this.day) {
      this.day = today;
      this.counts.clear();
    }
    const used = this.counts.get(userId) ?? 0;
    if (used >= MAX_REVIEWS_PER_DAY) {
      throw new HttpException('Llegaste al máximo de repasos guardados por hoy. Mañana se guardan los que falten.', HttpStatus.TOO_MANY_REQUESTS);
    }
    this.counts.set(userId, used + 1);
  }
}
