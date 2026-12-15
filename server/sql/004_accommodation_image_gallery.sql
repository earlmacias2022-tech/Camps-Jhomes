-- Store any number of uploaded photos per accommodation, with a 10 MB limit per photo.
CREATE TABLE "AccommodationImage" (
  "id" UUID NOT NULL,
  "accommodationId" UUID NOT NULL,
  "imageData" BYTEA NOT NULL,
  "mimeType" TEXT NOT NULL,
  "sizeBytes" INTEGER NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "AccommodationImage_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "AccommodationImage_accommodationId_fkey"
    FOREIGN KEY ("accommodationId") REFERENCES "Accommodation"("id")
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "AccommodationImage_mimeType_check"
    CHECK ("mimeType" IN ('image/jpeg', 'image/png', 'image/webp')),
  CONSTRAINT "AccommodationImage_sizeBytes_check"
    CHECK ("sizeBytes" BETWEEN 1 AND 10485760)
);

CREATE INDEX "AccommodationImage_accommodationId_createdAt_idx"
  ON "AccommodationImage"("accommodationId", "createdAt");
