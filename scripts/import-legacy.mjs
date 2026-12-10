// The first development release used Prisma's named PGlite instance. Copy its
// application tables in dependency order, keeping the original instance intact.
import { readFileSync } from 'node:fs';
import { PrismaClient, Prisma } from '@prisma/client';
export async function importLegacy(sourceUrl, destinationUrl) {
  const source = new PrismaClient({ datasourceUrl: sourceUrl });
  const destination = new PrismaClient({ datasourceUrl: destinationUrl });
  const tables = Prisma.dmmf.datamodel.models.map((model) => model.dbName ?? model.name);
  const read = async (tx, table) => {
    const [row] = await tx.$queryRawUnsafe(
      "SELECT COALESCE(jsonb_agg(to_jsonb(t) ORDER BY to_jsonb(t)),'[]'::jsonb)::text AS records FROM \"" +
        table +
        '" t',
    );
    return row.records;
  };
  try {
    const archive = process.env.ALGOPATH_LEGACY_ARCHIVE
      ? JSON.parse(readFileSync(process.env.ALGOPATH_LEGACY_ARCHIVE, 'utf8'))
      : null;
    const rows = archive
      ? tables.map((table) => archive[table])
      : await source.$transaction(
          async (tx) => {
            const result = [];
            for (const table of tables) result.push(await read(tx, table));
            return result;
          },
          { isolationLevel: 'RepeatableRead', timeout: 90000 },
        );
    await destination.$transaction(
      async (tx) => {
        for (const [i, table] of tables.entries()) {
          const existing = await read(tx, table);
          if (existing === rows[i]) continue;
          if (existing !== '[]')
            throw new Error(
              'The destination already contains different records in ' +
                table +
                '. The original database is still selected.',
            );
          await tx.$executeRawUnsafe(
            'INSERT INTO "' +
              table +
              '" SELECT * FROM jsonb_populate_recordset(NULL::"' +
              table +
              '", $1::jsonb)',
            rows[i],
          );
          if ((await read(tx, table)) !== rows[i])
            throw new Error('Import verification failed for ' + table);
        }
      },
      { timeout: 90000 },
    );
    console.log('Verified the original records in all ' + tables.length + ' application tables.');
  } finally {
    await source.$disconnect();
    await destination.$disconnect();
  }
}
