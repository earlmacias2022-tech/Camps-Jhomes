import { randomUUID } from 'node:crypto';
import { pool } from '../db/pool.js';

export async function createSession({ tokenHash, userId, expiresAt }) {
  const id = randomUUID();
  const result = await pool.query(
    `INSERT INTO "UserSession" ("id", "tokenHash", "userId", "expiresAt", "createdAt")
     VALUES ($1, $2, $3, $4, NOW())
     RETURNING "id", "tokenHash", "userId", "expiresAt", "createdAt"`,
    [id, tokenHash, userId, expiresAt],
  );

  return result.rows[0];
}

export async function findSessionWithUser(tokenHash) {
  const result = await pool.query(
    `SELECT
       s."id" AS "sessionId",
       s."expiresAt",
       u."id" AS "userId",
       u."fullName",
       u."email",
       u."role"
     FROM "UserSession" s
     INNER JOIN "User" u ON u."id" = s."userId"
     WHERE s."tokenHash" = $1
     LIMIT 1`,
    [tokenHash],
  );

  return result.rows[0] ?? null;
}

export async function deleteSessionById(sessionId) {
  await pool.query(
    'DELETE FROM "UserSession" WHERE "id" = $1',
    [sessionId],
  );
}

export async function deleteSessionByTokenHash(tokenHash) {
  await pool.query(
    'DELETE FROM "UserSession" WHERE "tokenHash" = $1',
    [tokenHash],
  );
}
