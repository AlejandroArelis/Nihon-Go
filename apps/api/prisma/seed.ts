// Datos de ejemplo para la fase 1. La fase 2 reemplaza esto con los ~80 kanji de N5.
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { PrismaClient } from '../src/generated/prisma/client.js';

const adapter = new PrismaBetterSqlite3({
  url: process.env['DATABASE_URL'] ?? 'file:./prisma/dev.db',
});
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.user.upsert({
    where: { email: 'local@nihon-go.app' },
    update: {},
    create: { email: 'local@nihon-go.app', name: 'Usuario local' },
  });

  await prisma.kanji.deleteMany({ where: { character: '食' } });
  await prisma.kanji.create({
    data: {
      character: '食',
      jlpt: 5,
      strokeCount: 9,
      meanings: JSON.stringify(['comer', 'comida']),
      readings: {
        create: [
          { type: 'on', kana: 'しょく', romaji: 'shoku' },
          { type: 'kun', kana: 'た', romaji: 'ta' },
        ],
      },
      examples: {
        create: [
          {
            word: '食べる',
            segments: JSON.stringify([{ kanji: '食', kana: 'た' }, { kana: 'べる' }]),
            romaji: '[ta]beru',
            meaning: 'comer',
            readingType: 'kun',
          },
          {
            word: '食堂',
            segments: JSON.stringify([
              { kanji: '食', kana: 'しょく' },
              { kanji: '堂', kana: 'どう' },
            ]),
            romaji: '[shoku]dou',
            meaning: 'comedor, cafetería',
            readingType: 'on',
          },
        ],
      },
    },
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
