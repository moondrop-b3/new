import { google } from 'googleapis';
import { readFileSync } from 'fs';

export async function createSheetsClient() {
  let credentials;

  if (process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
    try {
      credentials = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
    } catch {
      throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON is not valid JSON.');
    }
  } else if (process.env.GOOGLE_SERVICE_ACCOUNT_KEY_FILE) {
    try {
      credentials = JSON.parse(
        readFileSync(process.env.GOOGLE_SERVICE_ACCOUNT_KEY_FILE, 'utf8')
      );
    } catch (err) {
      throw new Error(
        `Failed to read GOOGLE_SERVICE_ACCOUNT_KEY_FILE: ${err.message}`
      );
    }
  } else {
    throw new Error(
      'Google credentials not configured.\n' +
      'Set GOOGLE_SERVICE_ACCOUNT_KEY_FILE or GOOGLE_SERVICE_ACCOUNT_JSON in your .env file.\n' +
      'See .env.example for details.'
    );
  }

  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
  });

  return google.sheets({ version: 'v4', auth });
}

export async function getSpreadsheetMeta(client, spreadsheetId) {
  const res = await client.spreadsheets.get({
    spreadsheetId,
    fields: 'properties.title,sheets.properties',
  });
  const title = res.data.properties.title;
  const sheets = (res.data.sheets || []).map(s => ({
    name: s.properties.title,
    sheetId: s.properties.sheetId,
    rowCount: s.properties.gridProperties?.rowCount ?? 0,
    colCount: s.properties.gridProperties?.columnCount ?? 0,
  }));
  return { title, sheets };
}

export async function getSheetNames(client, spreadsheetId) {
  const { sheets } = await getSpreadsheetMeta(client, spreadsheetId);
  return sheets.map(s => s.name);
}

export async function getSheetData(client, spreadsheetId, sheetName) {
  const res = await client.spreadsheets.values.get({
    spreadsheetId,
    range: sheetName,
  });

  const values = res.data.values || [];
  if (values.length === 0) return { headers: [], rows: [] };

  const headers = values[0].map(h => String(h));
  const colCount = headers.length;

  // Trim empty trailing rows, pad ragged rows to header length
  const rows = values
    .slice(1)
    .filter(row => row.some(cell => cell !== '' && cell != null))
    .map(row => {
      const padded = [...row];
      while (padded.length < colCount) padded.push('');
      return padded.slice(0, colCount).map(c => String(c));
    });

  return { headers, rows };
}
