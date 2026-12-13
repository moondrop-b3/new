import { importCommand } from './import.js';

export async function syncCommand(spreadsheetId, options) {
  if (!options.keyColumn && !options.rowNumber) {
    throw new Error(
      'sync requires a conflict key.\n' +
      'Use --key-column <col> to specify a natural key, or --row-number to use row position.\n' +
      'Without a key, re-running would insert duplicate rows.'
    );
  }

  await importCommand(spreadsheetId, options);
}
