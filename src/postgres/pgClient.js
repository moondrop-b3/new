import pg from 'pg';

const { Pool } = pg;

let pool = null;

export function createPgClient() {
  if (!process.env.DATABASE_URL) {
    throw new Error(
      'DATABASE_URL is not set.\n' +
      'Add it to your .env file. See .env.example for details.'
    );
  }
  pool = new Pool({ connectionString: process.env.DATABASE_URL });
  return pool;
}

export async function closePgClient() {
  if (pool) {
    await pool.end();
    pool = null;
  }
}

export async function withTransaction(pool, fn) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}
