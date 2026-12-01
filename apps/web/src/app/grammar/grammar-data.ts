import { GRAMMAR_N5 } from '@nihon-go/shared/grammar-data';
import { GRAMMAR_CARD_KINDS, cardKey, grammarKey, progressSummary, type ProgressCard } from '@nihon-go/shared';

export { GRAMMAR_N5 };

/** Puntos de gramática nuevos por día. */
export const NEW_GRAMMAR_PER_DAY = 2;

export const GRAMMAR_BY_ID = new Map(GRAMMAR_N5.map((g) => [g.id, g]));
/** Claves de tarjeta ("g:<id>") en orden de estudio. */
export const GRAMMAR_ORDER = GRAMMAR_N5.map((g) => grammarKey(g.id));
export const grammarKinds = () => GRAMMAR_CARD_KINDS;

export const isGrammarStudied = (cards: Record<string, ProgressCard>, id: string) => !!cards[cardKey(grammarKey(id), 'grammar')];

export const grammarProgress = (cards: Record<string, ProgressCard>) =>
  progressSummary(GRAMMAR_ORDER, cards, new Date(), grammarKinds);

/** Lectura sin puntuación final (referencia para la pronunciación). */
export const withoutPunctuation = (s: string) => s.replace(/[。、？！?!]/g, '');
