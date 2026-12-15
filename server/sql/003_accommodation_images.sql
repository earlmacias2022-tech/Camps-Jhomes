-- Store uploaded photo bytes directly in PostgreSQL.
ALTER TABLE "Accommodation"
  ADD COLUMN "imageData" BYTEA,
  ADD COLUMN "imageMimeType" TEXT,
  ADD COLUMN "imageSizeBytes" INTEGER;

ALTER TABLE "Accommodation"
  ADD CONSTRAINT "Accommodation_image_data_check"
  CHECK (
    ("imageData" IS NULL AND "imageMimeType" IS NULL AND "imageSizeBytes" IS NULL) OR
    (
      "imageData" IS NOT NULL AND
      "imageMimeType" IN ('image/jpeg', 'image/png', 'image/webp') AND
      "imageSizeBytes" BETWEEN 1 AND 10485760
    )
  );
