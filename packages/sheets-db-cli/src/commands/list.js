import { createSheetsClient, getSpreadsheetMeta } from '../google/sheetsClient.js';
import { logger } from '../utils/logger.js';

export async function listCommand(spreadsheetId) {
  const client = await createSheetsClient();
  const { title, sheets } = await getSpreadsheetMeta(client, spreadsheetId);

  logger.info(`Spreadsheet: ${title}`);
  logger.table(
    ['Sheet Name', 'Rows', 'Columns', 'Sheet ID'],
    sheets.map(s => [s.name, s.rowCount, s.colCount, s.sheetId])
  );
}
