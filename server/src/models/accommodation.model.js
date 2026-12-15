import { randomUUID } from 'node:crypto';
import { pool } from '../db/pool.js';

const accommodationColumns = `
  "id", "slug", "name", "description", "category",
  "priceAmountMinor", "pricingBasis", "minGuests", "maxGuests",
  "extraGuestAmountMinor", "imageKey", "imageMimeType", "imageSizeBytes",
  "active", "createdAt", "updatedAt"
`;

async function includeImages(accommodations) {
  if (accommodations.length === 0) return accommodations;
  const ids = accommodations.map((item) => item.id);
  const result = await pool.query(
    `SELECT "id", "accommodationId", "mimeType", "sizeBytes", "createdAt"
     FROM "AccommodationImage"
     WHERE "accommodationId" = ANY($1::uuid[])
     ORDER BY "createdAt", "id"`,
    [ids],
  );
  const byAccommodation = new Map();
  for (const image of result.rows) {
    const images = byAccommodation.get(image.accommodationId) ?? [];
    images.push(image);
    byAccommodation.set(image.accommodationId, images);
  }
  return accommodations.map((item) => ({
    ...item,
    images: byAccommodation.get(item.id) ?? [],
  }));
}

export async function findActiveAccommodations() {
  const result = await pool.query(
    `SELECT ${accommodationColumns}
     FROM "Accommodation"
     WHERE "active" = true AND "category" IS NOT NULL
     ORDER BY "category", "name", "createdAt", "id"`,
  );
  return includeImages(result.rows);
}

export async function findAllAccommodations() {
  const result = await pool.query(
    `SELECT ${accommodationColumns}
     FROM "Accommodation"
     ORDER BY "active" DESC, "category", "name", "createdAt", "id"`,
  );
  return includeImages(result.rows);
}

export async function createAccommodation(accommodation) {
  const id = randomUUID();
  const slugBase = accommodation.name
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'accommodation';
  const slug = `${slugBase}-${id.slice(0, 8)}`;
  const result = await pool.query(
    `INSERT INTO "Accommodation" (
       "id", "slug", "name", "description", "category",
       "priceAmountMinor", "pricingBasis", "minGuests", "maxGuests",
       "extraGuestAmountMinor", "imageKey", "imageData", "imageMimeType",
       "imageSizeBytes", "active", "createdAt", "updatedAt"
     ) VALUES (
       $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14,
       true, NOW(), NOW()
     )
     RETURNING ${accommodationColumns}`,
    [
      id,
      slug,
      accommodation.name,
      accommodation.description,
      accommodation.category,
      accommodation.priceAmountMinor,
      accommodation.pricingBasis,
      accommodation.minGuests,
      accommodation.maxGuests,
      accommodation.extraGuestAmountMinor,
      accommodation.imageKey,
      accommodation.imageData,
      accommodation.imageMimeType,
      accommodation.imageSizeBytes,
    ],
  );
  return result.rows[0];
}

export async function updateAccommodation(id, accommodation) {
  const result = await pool.query(
    `UPDATE "Accommodation"
     SET "name" = $2,
         "description" = $3,
         "category" = $4,
         "priceAmountMinor" = $5,
         "pricingBasis" = $6,
         "minGuests" = $7,
         "maxGuests" = $8,
         "extraGuestAmountMinor" = $9,
         "imageKey" = CASE WHEN $10 THEN NULL ELSE "imageKey" END,
         "imageData" = CASE WHEN $10 THEN NULL ELSE "imageData" END,
         "imageMimeType" = CASE WHEN $10 THEN NULL ELSE "imageMimeType" END,
         "imageSizeBytes" = CASE WHEN $10 THEN NULL ELSE "imageSizeBytes" END,
         "updatedAt" = NOW()
     WHERE "id" = $1
     RETURNING ${accommodationColumns}`,
    [
      id,
      accommodation.name,
      accommodation.description,
      accommodation.category,
      accommodation.priceAmountMinor,
      accommodation.pricingBasis,
      accommodation.minGuests,
      accommodation.maxGuests,
      accommodation.extraGuestAmountMinor,
      accommodation.removeLegacyImage,
    ],
  );
  return result.rows[0] ?? null;
}

export async function findAccommodationImage(id) {
  const result = await pool.query(
    `SELECT "imageData", "imageMimeType"
     FROM "Accommodation"
     WHERE "id" = $1
     LIMIT 1`,
    [id],
  );
  return result.rows[0] ?? null;
}

export async function createAccommodationImage(accommodationId, image) {
  const id = randomUUID();
  const result = await pool.query(
    `INSERT INTO "AccommodationImage" (
       "id", "accommodationId", "imageData", "mimeType", "sizeBytes"
     )
     SELECT $1, "id", $3, $4, $5
     FROM "Accommodation"
     WHERE "id" = $2
     RETURNING "id", "accommodationId", "mimeType", "sizeBytes", "createdAt"`,
    [id, accommodationId, image.imageData, image.imageMimeType, image.imageSizeBytes],
  );
  return result.rows[0] ?? null;
}

export async function findAccommodationImageById(accommodationId, imageId) {
  const result = await pool.query(
    `SELECT "imageData", "mimeType"
     FROM "AccommodationImage"
     WHERE "accommodationId" = $1 AND "id" = $2
     LIMIT 1`,
    [accommodationId, imageId],
  );
  return result.rows[0] ?? null;
}

export async function deleteAccommodationImage(accommodationId, imageId) {
  const result = await pool.query(
    `DELETE FROM "AccommodationImage"
     WHERE "accommodationId" = $1 AND "id" = $2
     RETURNING "id"`,
    [accommodationId, imageId],
  );
  return result.rowCount > 0;
}

export async function setAccommodationActive(id, active) {
  const result = await pool.query(
    `UPDATE "Accommodation"
     SET "active" = $2, "updatedAt" = NOW()
     WHERE "id" = $1
     RETURNING ${accommodationColumns}`,
    [id, active],
  );
  return result.rows[0] ?? null;
}

export async function deleteAccommodation(id) {
  const result = await pool.query(
    `DELETE FROM "Accommodation" WHERE "id" = $1 RETURNING "id"`,
    [id],
  );
  return result.rowCount > 0;
}
