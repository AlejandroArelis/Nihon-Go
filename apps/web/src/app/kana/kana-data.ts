import { KANA, KANA_WORDS } from '@nihon-go/shared/kana-data';
import {
  cardKey,
  kanaCardKinds,
  progressSummary,
  type KanaInfo,
  type KanaScript,
  type KanjiDetail,
  type ProgressCard,
} from '@nihon-go/shared';

/** Kana nuevos por día en cada silabario (una fila o dos). */
export const NEW_KANA_PER_DAY = 10;

export const KANA_BY_CHAR = new Map(KANA.map((k) => [k.character, k]));
export const kanaKinds = (c: string) => kanaCardKinds(KANA_BY_CHAR.get(c) ?? { strokes: [] });

export { KANA, KANA_WORDS };

export const SCRIPTS: KanaScript[] = ['hiragana', 'katakana'];
export const SCRIPT_LABEL: Record<KanaScript, string> = { hiragana: 'Hiragana', katakana: 'Katakana' };
export const SCRIPT_SAMPLE: Record<KanaScript, string> = { hiragana: 'あいう', katakana: 'アイウ' };
export const isScript = (s: string | undefined): s is KanaScript => s === 'hiragana' || s === 'katakana';

/** Kana de un silabario en orden de estudio (filas: básicos, dakuten, combinaciones). */
export const scriptOrder = (script: KanaScript) => KANA.filter((k) => k.script === script).map((k) => k.character);

/** Todos los kana. */
export const ALL_KANA = KANA.map((k) => k.character);

/** ¿Ya se estudió este kana (tiene tarjeta de lectura)? */
export const isStudied = (cards: Record<string, ProgressCard>) => (c: string) => !!cards[cardKey(c, 'reading')];

/** Avance de una lista de kana: vistos, dominados y total. */
export const kanaProgress = (chars: string[], cards: Record<string, ProgressCard>) =>
  progressSummary(chars, cards, new Date(), kanaKinds);

/** ¿Ya estudió todos los kana (hiragana y katakana)? */
export const kanaComplete = (cards: Record<string, ProgressCard>) => ALL_KANA.every(isStudied(cards));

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

/** Filas de la tabla para mostrar: básicos (a i u e o), dakuten y combinaciones (ya yu yo). */
export function tableRows(script: KanaScript) {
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
