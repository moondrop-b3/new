import { castValue } from '../inference/typeInferrer.js';

export function transformRows(rows, columnDefs) {
  return rows.map(row =>
    columnDefs.map((col, i) => castValue(row[i] ?? '', col.pgType))
  );
}

// Pivots row-major data to column-major arrays for unnest() insertion.
// [[r0c0, r0c1], [r1c0, r1c1]] → [[r0c0, r1c0], [r0c1, r1c1]]
export function columnarArrays(transformedRows, columnDefs) {
  return columnDefs.map((_, colIdx) => transformedRows.map(row => row[colIdx]));
}
