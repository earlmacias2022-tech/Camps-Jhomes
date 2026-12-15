import { pool } from '../db/pool.js';

const DAY_TOUR_SLUGS = ['day-tour', 'picture-only'];
const dayTourColumns = `
  "id", "slug", "name", "description", "durationLabel", "priceAmountMinor",
  "pricingBasis", "active", "note", "createdAt", "updatedAt"
`;

const orderByFixedSlug = `CASE "slug" WHEN 'day-tour' THEN 0 WHEN 'picture-only' THEN 1 ELSE 2 END`;

export async function findPublicDayTours() {
  const result = await pool.query(
    `SELECT ${dayTourColumns}
     FROM "DayTourOption"
     WHERE "slug" = ANY($1::text[]) AND "active" = true
     ORDER BY ${orderByFixedSlug}`,
    [DAY_TOUR_SLUGS],
  );
  return result.rows;
}

export async function findAdminDayTours() {
  const result = await pool.query(
    `SELECT ${dayTourColumns}
     FROM "DayTourOption"
     WHERE "slug" = ANY($1::text[])
     ORDER BY ${orderByFixedSlug}`,
    [DAY_TOUR_SLUGS],
  );
  return result.rows;
}

export async function updateDayTour(slug, option) {
  const result = await pool.query(
    `UPDATE "DayTourOption"
     SET "name" = $2,
         "description" = $3,
         "durationLabel" = $4,
         "priceAmountMinor" = $5,
         "note" = $6,
         "updatedAt" = NOW()
     WHERE "slug" = $1 AND "slug" = ANY($7::text[])
     RETURNING ${dayTourColumns}`,
    [slug, option.name, option.description, option.duration, option.priceAmountMinor, option.note, DAY_TOUR_SLUGS],
  );
  return result.rows[0] ?? null;
}
