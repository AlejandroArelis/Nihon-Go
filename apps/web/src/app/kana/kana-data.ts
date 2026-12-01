import { KANA, KANA_WORDS } from '@nihon-go/shared/kana-data';
import {
  cardKey,
  kanaCardKinds,
  kanaStudyOrder,
  type KanaInfo,
  type KanjiDetail,
  type ProgressCard,
} from '@nihon-go/shared';

/** Kana nuevos por día (una fila o dos). */
export const NEW_KANA_PER_DAY = 10;

export const KANA_BY_CHAR = new Map(KANA.map((k) => [k.character, k]));
export const kanaKinds = (c: string) => kanaCardKinds(KANA_BY_CHAR.get(c) ?? { strokes: [] });

export { KANA, KANA_WORDS };

/** ¿Ya se estudió este kana (tiene tarjeta de lectura)? */
export const isStudied = (cards: Record<string, ProgressCard>) => (c: string) => !!cards[cardKey(c, 'reading')];

/** Orden para kana nuevos: hiragana y, al terminarlo, katakana. */
export const studyOrder = (cards: Record<string, ProgressCard>) => kanaStudyOrder(KANA, isStudied(cards));

/** Todos los kana (para contar repasos vencidos y avance). */
export const ALL_KANA = KANA.map((k) => k.character);

/** Adapta un kana a la forma que usa la tarjeta de trazo. */
export function kanaAsStrokeTarget(k: KanaInfo): KanjiDetail {
  return {
    character: k.character,
    jlpt: 0,
    strokeCount: k.strokes.length,
    meanings: [`«${k.romaji}» en ${k.script}`],
    readings: [],
    examples: [],
    strokes: k.strokes,
  };
}

export const SCRIPT_LABEL = { hiragana: 'Hiragana', katakana: 'Katakana' } as const;

/** Filas de la tabla para mostrar: básicos (a i u e o), dakuten y combinaciones (ya yu yo). */
export function tableRows(script: 'hiragana' | 'katakana') {
  const rows = new Map<string, KanaInfo[]>();
  for (const k of KANA) {
    if (k.script !== script) continue;
    rows.set(k.row, [...(rows.get(k.row) ?? []), k]);
  }
  const all = [...rows.entries()].map(([row, items]) => ({ row, group: items[0].group, items }));
  return {
    basic: all.filter((r) => r.group === 'basic'),
    dakuten: all.filter((r) => r.group === 'dakuten'),
    combo: all.filter((r) => r.group === 'combo'),
  };
}

/** Coloca y/w/n en sus columnas de la tabla (a i u e o): や _ ゆ _ よ, わ _ _ _ を. */
export function placeInColumns(row: string, items: KanaInfo[]): (KanaInfo | null)[] {
  if (row === 'ya') return [items[0], null, items[1], null, items[2]];
  if (row === 'wa') return [items[0], null, null, null, items[1]];
  if (row === 'n') return [items[0], null, null, null, null];
  return items;
}
