import { createSheetsClient, getSheetNames, getSheetData } from '../google/sheetsClient.js';
import { createPgClient, closePgClient } from '../postgres/pgClient.js';
import { ensureTable, insertRows } from '../postgres/schemaManager.js';
import { inferSchema } from '../inference/typeInferrer.js';
import { toTableName } from '../utils/naming.js';
import { logger } from '../utils/logger.js';

export async function importCommand(spreadsheetId, options) {
  const sheetsClient = await createSheetsClient();
  const pool = createPgClient();

  try {
    const allSheetNames = await getSheetNames(sheetsClient, spreadsheetId);
    const targetSheets = options.sheet
      ? allSheetNames.filter(n => n === options.sheet)
      : allSheetNames;

    if (targetSheets.length === 0) {
      throw new Error(
        options.sheet
          ? `Sheet "${options.sheet}" not found. Available: ${allSheetNames.join(', ')}`
          : 'No sheets found in spreadsheet.'
      );
    }

    let totalRows = 0;

    for (const sheetName of targetSheets) {
      logger.info(`Processing sheet: ${sheetName}`);

      const { headers, rows } = await getSheetData(sheetsClient, spreadsheetId, sheetName);
      if (headers.length === 0) {
        logger.warn(`Sheet "${sheetName}" is empty, skipping.`);
        continue;
      }

      const columnDefs = inferSchema(headers, rows);
      const tableName = toTableName(sheetName, targetSheets.length === 1 ? options.table : undefined);

      logger.debug(`Table: ${tableName}, Columns: ${columnDefs.map(c => `${c.name}:${c.pgType}`).join(', ')}`);

      if (!options.dryRun) {
        await ensureTable(pool, tableName, columnDefs, options);
      } else {
        logger.info(`[DRY RUN] Would create/update table: ${tableName}`);
        columnDefs.forEach(c => logger.info(`  ${c.name} ${c.pgType}`));
      }

      const inserted = await insertRows(pool, tableName, columnDefs, rows, options);
      totalRows += inserted;

      logger.success(`Sheet "${sheetName}" → table "${tableName}": ${inserted} rows`);
    }

    logger.success(`Done. Imported ${targetSheets.length} sheet(s), ${totalRows} total rows.`);
  } finally {
    await closePgClient();
  }
}
