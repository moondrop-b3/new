import { withTransaction } from './pgClient.js';
import { pgQuoteIdentifier } from '../utils/naming.js';
import { transformRows, columnarArrays } from '../transform/rowTransformer.js';
import { logger } from '../utils/logger.js';

const BATCH_SIZE = 500;

const PG_TYPE_MAP = {
  BOOLEAN: 'bool',
  INTEGER: 'int4',
  NUMERIC: 'numeric',
  TIMESTAMPTZ: 'timestamptz',
  TEXT: 'text',
};

export async function ensureTable(pool, tableName, columnDefs, options = {}) {
  const schema = options.schema || process.env.PG_SCHEMA || 'public';
  const quotedTable = `${pgQuoteIdentifier(schema)}.${pgQuoteIdentifier(tableName)}`;

  if (options.recreate) {
    await pool.query(`DROP TABLE IF EXISTS ${quotedTable}`);
  }

  const existing = await getExistingColumns(pool, tableName, schema);

  if (existing.size === 0) {
    await pool.query(buildCreateTable(quotedTable, columnDefs, options));
  } else {
    // Additive-only: add new columns, warn on type mismatches
    for (const col of columnDefs) {
      if (!existing.has(col.name)) {
        await pool.query(
          `ALTER TABLE ${quotedTable} ADD COLUMN ${pgQuoteIdentifier(col.name)} ${col.pgType}`
        );
        logger.info(`Added column ${col.name} (${col.pgType}) to ${tableName}`);
      } else {
        const existingType = existing.get(col.name).toUpperCase();
        if (!typesCompatible(existingType, col.pgType)) {
          logger.warn(
            `Column ${col.name} in ${tableName}: DB type ${existingType} differs from inferred ${col.pgType}. Skipping. Use --recreate to rebuild.`
          );
        }
      }
    }
  }
}

export async function getExistingColumns(pool, tableName, pgSchema) {
  const schema = pgSchema || process.env.PG_SCHEMA || 'public';
  const res = await pool.query(
    `SELECT column_name, data_type
     FROM information_schema.columns
     WHERE table_schema = $1 AND table_name = $2`,
    [schema, tableName]
  );
  const map = new Map();
  for (const row of res.rows) {
    map.set(row.column_name, row.data_type);
  }
  return map;
}

export async function insertRows(pool, tableName, columnDefs, rows, options = {}) {
  const schema = options.schema || process.env.PG_SCHEMA || 'public';
  const transformed = transformRows(rows, columnDefs);
  const columns = columnarArrays(transformed, columnDefs);

  const conflictKey = options.keyColumn
    ? columnDefs.find(c => c.originalName === options.keyColumn || c.name === options.keyColumn)?.name
    : options.rowNumber ? '_row_number' : null;

  let totalInserted = 0;

  for (let offset = 0; offset < transformed.length; offset += BATCH_SIZE) {
    const batchRows = transformed.slice(offset, offset + BATCH_SIZE);
    const batchColumns = columnarArrays(batchRows, columnDefs);

    // Prepend row numbers if needed
    let effectiveDefs = columnDefs;
    let effectiveCols = batchColumns;
    if (options.rowNumber) {
      const rowNums = batchRows.map((_, i) => offset + i + 1);
      effectiveDefs = [{ name: '_row_number', pgType: 'INTEGER' }, ...columnDefs];
      effectiveCols = [rowNums, ...batchColumns];
    }

    const sql = buildUnnestInsert(schema, tableName, effectiveDefs, effectiveCols, conflictKey);

    if (options.dryRun) {
      logger.info('[DRY RUN] ' + sql.text.replace(/\s+/g, ' ').trim());
    } else {
      await withTransaction(pool, async client => {
        await client.query(sql);
      });
    }
    totalInserted += batchRows.length;
  }

  return totalInserted;
}

function buildCreateTable(quotedTable, columnDefs, options) {
  const cols = [];

  if (options.rowNumber) {
    cols.push(`"_row_number" INTEGER PRIMARY KEY`);
  }

  for (const col of columnDefs) {
    const isPk = !options.rowNumber && options.keyColumn &&
      (col.originalName === options.keyColumn || col.name === options.keyColumn);
    cols.push(
      `${pgQuoteIdentifier(col.name)} ${col.pgType}${isPk ? ' PRIMARY KEY' : ''}`
    );
  }

  return `CREATE TABLE ${quotedTable} (\n  ${cols.join(',\n  ')}\n)`;
}

function buildUnnestInsert(schema, tableName, columnDefs, columnArrays, conflictKey) {
  const quotedTable = `${pgQuoteIdentifier(schema)}.${pgQuoteIdentifier(tableName)}`;
  const colNames = columnDefs.map(c => pgQuoteIdentifier(c.name));
  const pgTypes = columnDefs.map(c => PG_TYPE_MAP[c.pgType] || 'text');

  // $1::type[], $2::type[], ...
  const params = columnDefs.map((_, i) => `$${i + 1}::${pgTypes[i]}[]`);

  // t(col1, col2, ...)
  const aliasCols = colNames.join(', ');

  let sql = `INSERT INTO ${quotedTable} (${colNames.join(', ')})\n`;
  sql += `SELECT * FROM unnest(${params.join(', ')}) AS t(${aliasCols})`;

  if (conflictKey) {
    const quotedKey = pgQuoteIdentifier(conflictKey);
    const updateCols = columnDefs
      .filter(c => c.name !== conflictKey)
      .map(c => `${pgQuoteIdentifier(c.name)} = EXCLUDED.${pgQuoteIdentifier(c.name)}`);
    sql += `\nON CONFLICT (${quotedKey}) DO UPDATE SET ${updateCols.join(', ')}`;
  }

  return { text: sql, values: columnArrays };
}

function typesCompatible(dbType, inferredType) {
  const normalized = dbType.replace(/\s+/g, '_').toUpperCase();
  const aliases = {
    BOOLEAN: ['BOOL', 'BOOLEAN'],
    INTEGER: ['INTEGER', 'INT', 'INT4', 'INT8', 'BIGINT', 'SMALLINT'],
    NUMERIC: ['NUMERIC', 'DECIMAL', 'REAL', 'DOUBLE_PRECISION', 'FLOAT8'],
    TIMESTAMPTZ: ['TIMESTAMP_WITH_TIME_ZONE', 'TIMESTAMPTZ', 'TIMESTAMP_WITHOUT_TIME_ZONE', 'TIMESTAMP'],
    TEXT: ['TEXT', 'VARCHAR', 'CHARACTER_VARYING', 'CHAR', 'CHARACTER'],
  };
  return (aliases[inferredType] || [inferredType]).some(a => normalized.includes(a));
}
