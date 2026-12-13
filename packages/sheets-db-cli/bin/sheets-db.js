#!/usr/bin/env node
import 'dotenv/config';
import { createRequire } from 'module';
import { program } from 'commander';
import { importCommand } from '../src/commands/import.js';
import { syncCommand } from '../src/commands/sync.js';
import { listCommand } from '../src/commands/list.js';

const require = createRequire(import.meta.url);
const { version } = require('../package.json');

program
  .name('sheets-db')
  .description('Import and sync Google Sheets to PostgreSQL')
  .version(version);

program
  .command('import <spreadsheetId>')
  .description('Import a Google Sheet into PostgreSQL')
  .option('-s, --sheet <name>', 'Sheet name to import (default: all sheets)')
  .option('-t, --table <name>', 'Override table name (only applies when importing a single sheet)')
  .option('-k, --key-column <col>', 'Column to use as primary key for upsert')
  .option('--row-number', 'Add synthetic _row_number primary key')
  .option('--recreate', 'Drop and recreate table if it exists')
  .option('--dry-run', 'Print SQL without executing')
  .action(importCommand);

program
  .command('sync <spreadsheetId>')
  .description('Sync updates from a Google Sheet to PostgreSQL (requires a conflict key)')
  .option('-s, --sheet <name>', 'Sheet name to sync (default: all sheets)')
  .option('-k, --key-column <col>', 'Column used as primary key for upsert')
  .option('--row-number', 'Use _row_number as upsert key')
  .option('--dry-run', 'Print SQL without executing')
  .action(syncCommand);

program
  .command('list <spreadsheetId>')
  .description('List all sheets in a spreadsheet')
  .action(listCommand);

program.parseAsync(process.argv).catch(err => {
  console.error(`\nError: ${err.message}`);
  process.exit(1);
});
