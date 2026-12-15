-- Add catalog presentation fields without inserting or changing catalog rows.
ALTER TABLE "Accommodation"
  ADD COLUMN "category" TEXT,
  ADD COLUMN "imageKey" TEXT;

ALTER TABLE "Accommodation"
  ADD CONSTRAINT "Accommodation_category_check"
  CHECK (
    "category" IS NULL OR
    "category" IN ('tent-camping', 'private-stays', 'family-packages')
  );
