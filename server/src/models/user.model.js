import { randomUUID } from 'node:crypto';
import { pool } from '../db/pool.js';

export async function createUser({ fullName, email, passwordHash, role = 'CUSTOMER' }) {
  const id = randomUUID();
  const result = await pool.query(
    `INSERT INTO "User" ("id", "fullName", "email", "passwordHash", "role", "createdAt", "updatedAt")
     VALUES ($1, $2, $3, $4, $5::"UserRole", NOW(), NOW())
     RETURNING "id", "fullName", "email", "role", "createdAt", "updatedAt"`,
    [id, fullName, email, passwordHash, role],
  );

  return result.rows[0];
}

export async function findUserByEmail(email) {
  const result = await pool.query(
    `SELECT "id", "fullName", "email", "passwordHash", "role"
     FROM "User" WHERE "email" = $1 LIMIT 1`,
    [email],
  );

  return result.rows[0] ?? null;
}

export async function findFirstAdmin() {
  const result = await pool.query(
    `SELECT "id" FROM "User" WHERE "role" = 'ADMIN'::"UserRole" LIMIT 1`,
  );

  return result.rows[0] ?? null;
}
