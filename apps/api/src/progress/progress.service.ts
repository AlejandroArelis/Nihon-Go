import { BadRequestException, Injectable } from '@nestjs/common';
import { cardKey, type CardKind, type ProgressCard, type ProgressScope, type ReviewLogEntry } from '@nihon-go/shared';

/** Valores de Kanji.script de cada sección. */
const SCRIPTS: Record<Exclude<ProgressScope, 'all'>, string[]> = {
  kana: ['hiragana', 'katakana'],
  kanji: ['kanji'],
  grammar: ['grammar'],
};
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ProgressService {
  private kanjiIds?: Promise<Map<string, number>>;

  constructor(private readonly prisma: PrismaService) {}

  async list(userId: number): Promise<ProgressCard[]> {
    const rows = await this.prisma.card.findMany({
      where: { userId },
      include: { kanji: { select: { character: true } } },
    });
    return rows.map((c) => ({
      kanji: c.kanji.character,
      kind: c.kind as CardKind,
      due: c.due.toISOString(),
      stability: c.stability,
      difficulty: c.difficulty,
      scheduledDays: c.scheduledDays,
      learningSteps: c.learningSteps,
      reps: c.reps,
      lapses: c.lapses,
      state: c.state as ProgressCard['state'],
      lastReview: c.lastReview?.toISOString() ?? null,
      introducedAt: c.introducedAt.toISOString(),
    }));
  }

  /** Guarda una calificación. */
  async saveReview(userId: number, card: ProgressCard, log: ReviewLogEntry): Promise<void> {
    if (card.kanji !== log.kanji || card.kind !== log.kind) {
      throw new BadRequestException('La tarjeta y el repaso no coinciden');
    }
    const cardId = await this.upsertCard(userId, card);
    await this.prisma.reviewLog.create({ data: this.logData(cardId, log) });
  }

  /** Une el progreso del navegador con el de la cuenta (gana la tarjeta repasada más reciente). */
  async import(userId: number, cards: ProgressCard[], logs: ReviewLogEntry[]): Promise<void> {
    const ids = new Map<string, number>();
    for (const card of cards) ids.set(cardKey(card.kanji, card.kind), await this.upsertCard(userId, card));
    const data = logs.flatMap((log) => {
      const cardId = ids.get(cardKey(log.kanji, log.kind));
      return cardId ? [this.logData(cardId, log)] : [];
    });
    if (data.length) await this.prisma.reviewLog.createMany({ data });
  }

  /** Borra el progreso de una sección o todo (los repasos se borran en cascada). */
  async reset(userId: number, scope: ProgressScope = 'all'): Promise<void> {
    const where = scope === 'all' ? { userId } : { userId, kanji: { script: { in: SCRIPTS[scope] } } };
    await this.prisma.card.deleteMany({ where });
  }

  /**
   * Crea o actualiza la tarjeta. Si la base ya tiene un repaso más reciente (otro dispositivo),
   * se conserva ese estado y solo se devuelve el id.
   */
  private async upsertCard(userId: number, card: ProgressCard): Promise<number> {
    const kanjiId = (await this.kanjiIdMap()).get(card.kanji);
    if (!kanjiId) throw new BadRequestException(`Kanji ${card.kanji} no existe`);
    const where = { userId_kanjiId_kind: { userId, kanjiId, kind: card.kind } };
    const data = {
      due: new Date(card.due),
      stability: card.stability,
      difficulty: card.difficulty,
      scheduledDays: card.scheduledDays,
      learningSteps: card.learningSteps,
      reps: card.reps,
      lapses: card.lapses,
      state: card.state,
      lastReview: card.lastReview ? new Date(card.lastReview) : null,
      introducedAt: new Date(card.introducedAt),
    };
    const existing = await this.prisma.card.findUnique({ where, select: { id: true, lastReview: true } });
    if (!existing) {
      const created = await this.prisma.card.create({ data: { userId, kanjiId, kind: card.kind, ...data } });
      return created.id;
    }
    const incoming = data.lastReview?.getTime() ?? 0;
    if ((existing.lastReview?.getTime() ?? 0) <= incoming) {
      await this.prisma.card.update({ where: { id: existing.id }, data });
    }
    return existing.id;
  }

  private logData(cardId: number, log: ReviewLogEntry) {
    return { cardId, rating: log.rating, score: log.score ?? null, reviewedAt: new Date(log.reviewedAt) };
  }

  private kanjiIdMap(): Promise<Map<string, number>> {
    this.kanjiIds ??= this.prisma.kanji
      .findMany({ select: { id: true, character: true } })
      .then((rows) => new Map(rows.map((k) => [k.character, k.id])))
      .catch((err: unknown) => {
        this.kanjiIds = undefined;
        throw err;
      });
    return this.kanjiIds;
  }
}
