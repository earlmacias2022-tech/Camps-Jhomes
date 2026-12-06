import pg from 'pg';

const { Pool } = pg;

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not set. Check the server/.env file.');
}

// Reuse a small pool of PostgreSQL connections across the API.
export const pool = new Pool({
  connectionString,
});

pool.on('error', (error) => {
  console.error('Unexpected PostgreSQL pool error:', error.message);
});
