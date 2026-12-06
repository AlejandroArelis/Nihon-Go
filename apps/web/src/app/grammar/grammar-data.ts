import { GRAMMAR_N5 } from '@nihon-go/shared/grammar-data';
import { GRAMMAR_CARD_KINDS, cardKey, grammarKey, progressSummary, type GrammarExerciseKind, type ProgressCard } from '@nihon-go/shared';

export { GRAMMAR_N5 };

/** Puntos de gramática nuevos por día. */
export const NEW_GRAMMAR_PER_DAY = 2;

export const GRAMMAR_BY_ID = new Map(GRAMMAR_N5.map((g) => [g.id, g]));
/** Claves de tarjeta ("g:<id>") en orden de estudio. */
export const GRAMMAR_ORDER = GRAMMAR_N5.map((g) => grammarKey(g.id));
export const grammarKinds = () => GRAMMAR_CARD_KINDS;

/** Opciones de la sesión de gramática: los puntos ya estudiados reciben la tarjeta de producción que les falte. */
export const grammarSession = (startFrom?: string) => ({ newPerDay: NEW_GRAMMAR_PER_DAY, kinds: grammarKinds, startFrom, fillMissingKinds: true });

/** Todos los tipos de ejercicio (práctica libre y refuerzo; pronunciar se agrega si hay micrófono). */
export const ALL_GRAMMAR_EXERCISES: GrammarExerciseKind[] = ['fill', 'choose', 'listen', 'build', 'transform'];

/** Nombre de cada tarjeta de gramática. */
export const GRAMMAR_CARD_LABEL: Record<string, string> = { grammar: 'Comprensión', 'grammar-use': 'Producción' };

export const isGrammarStudied = (cards: Record<string, ProgressCard>, id: string) =>
  GRAMMAR_CARD_KINDS.some((kind) => !!cards[cardKey(grammarKey(id), kind)]);

export const grammarProgress = (cards: Record<string, ProgressCard>) =>
  progressSummary(GRAMMAR_ORDER, cards, new Date(), grammarKinds);

/** Lectura sin puntuación final (referencia para la pronunciación). */
export const withoutPunctuation = (s: string) => s.replace(/[。、？！?!]/g, '');
