import type { KanjiDetail } from '../kanji.js';

/**
 * Contenido de los kanji N5. Es la fuente única de datos:
 * la API lo carga en la base de datos (seed) y la versión estática
 * de la web (GitHub Pages) lo lee directamente.
 * La fase 2 completa esta lista con los ~80 kanji.
 */
export const N5_KANJI: KanjiDetail[] = [
  {
    character: '食',
    jlpt: 5,
    strokeCount: 9,
    meanings: ['comer', 'comida'],
    readings: [
      { type: 'on', kana: 'しょく', romaji: 'shoku' },
      { type: 'kun', kana: 'た', romaji: 'ta' },
    ],
    examples: [
      {
        word: '食べる',
        segments: [{ kanji: '食', kana: 'た' }, { kana: 'べる' }],
        romaji: '[ta]beru',
        meaning: 'comer',
        readingType: 'kun',
      },
      {
        word: '食堂',
        segments: [
          { kanji: '食', kana: 'しょく' },
          { kanji: '堂', kana: 'どう' },
        ],
        romaji: '[shoku]dou',
        meaning: 'comedor, cafetería',
        readingType: 'on',
      },
    ],
  },
];
