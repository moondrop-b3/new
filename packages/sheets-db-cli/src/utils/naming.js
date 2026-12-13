export function toTableName(sheetName, overrideName) {
  const raw = overrideName || sheetName;
  return sanitizeName(raw);
}

export function toColumnName(headerValue, index) {
  if (!headerValue || !headerValue.trim()) {
    return `column_${index}`;
  }
  return sanitizeName(headerValue);
}

export function pgQuoteIdentifier(name) {
  return `"${name.replace(/"/g, '""')}"`;
}

function sanitizeName(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .replace(/^(\d)/, 't_$1') || 'unnamed';
}
