import { toColumnName } from '../utils/naming.js';

export function inferSchema(headers, rows) {
  return headers.map((header, i) => {
    const values = rows.map(row => row[i] ?? '');
    const pgType = inferColumnType(values);
    const name = toColumnName(header, i);
    return { name, pgType, nullable: true, originalName: header };
  });
}

export function inferColumnType(values) {
  const nonEmpty = values.filter(v => v !== '' && v != null);
  if (nonEmpty.length === 0) return 'TEXT';

  if (nonEmpty.every(isBoolean)) return 'BOOLEAN';
  if (nonEmpty.every(isInteger)) return 'INTEGER';
  if (nonEmpty.every(isNumeric)) return 'NUMERIC';
  if (nonEmpty.every(isDate)) return 'TIMESTAMPTZ';
  return 'TEXT';
}

export function castValue(value, pgType) {
  if (value === '' || value == null) return null;
  switch (pgType) {
    case 'BOOLEAN':
      return ['true', 'yes', '1'].includes(value.toLowerCase());
    case 'INTEGER':
      return parseInt(value, 10);
    case 'NUMERIC':
      return parseFloat(value);
    case 'TIMESTAMPTZ':
      return new Date(value);
    default:
      return value;
  }
}

function isBoolean(val) {
  return ['true', 'false', 'yes', 'no', '1', '0'].includes(val.toLowerCase());
}

function isInteger(val) {
  const n = Number(val);
  return !val.includes('.') && Number.isInteger(n) && isFinite(n);
}

function isNumeric(val) {
  const n = Number(val);
  return !isNaN(n) && isFinite(n);
}

function isDate(val) {
  // Must contain a separator to avoid misreading plain integers as year-only dates
  if (!/[\/\-:]/.test(val)) return false;
  return !isNaN(Date.parse(val));
}
