const isTTY = process.stdout.isTTY;
const isDebug = process.env.DEBUG === '1';

function timestamp() {
  return new Date().toISOString();
}

function color(code, text) {
  return isTTY ? `\x1b[${code}m${text}\x1b[0m` : text;
}

export const logger = {
  info(msg, ...args) {
    console.log(`[${timestamp()}]`, msg, ...args);
  },
  warn(msg, ...args) {
    console.warn(color('33', `[WARN]`), msg, ...args);
  },
  error(msg, ...args) {
    console.error(color('31', `[ERROR]`), msg, ...args);
  },
  debug(msg, ...args) {
    if (isDebug) console.log(color('36', `[DEBUG]`), msg, ...args);
  },
  success(msg, ...args) {
    console.log(color('32', '✓'), msg, ...args);
  },
  table(headers, rows) {
    const widths = headers.map((h, i) =>
      Math.max(h.length, ...rows.map(r => String(r[i] ?? '').length))
    );
    const line = widths.map(w => '-'.repeat(w + 2)).join('+');
    const fmt = (cells) => cells.map((c, i) => ` ${String(c ?? '').padEnd(widths[i])} `).join('|');
    console.log(line);
    console.log(fmt(headers));
    console.log(line);
    rows.forEach(r => console.log(fmt(r)));
    console.log(line);
  },
};
