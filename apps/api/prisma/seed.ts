// Carga en la base de datos los kanji definidos en @nihon-go/shared.
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { N5_KANJI } from '@nihon-go/shared';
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

  for (const k of N5_KANJI) {
    await prisma.kanji.deleteMany({ where: { character: k.character } });
    await prisma.kanji.create({
      data: {
        character: k.character,
        jlpt: k.jlpt,
        strokeCount: k.strokeCount,
        meanings: JSON.stringify(k.meanings),
        strokes: JSON.stringify(k.strokes),
        readings: { create: k.readings },
        examples: {
          create: k.examples.map((e) => ({ ...e, segments: JSON.stringify(e.segments) })),
        },
      },
    });
  }
  console.log(`${N5_KANJI.length} kanji cargados`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
