-- Keep the two existing day-tour options in PostgreSQL for admin editing.
ALTER TABLE "DayTourOption"
  ADD COLUMN "note" TEXT NOT NULL DEFAULT '';

INSERT INTO "DayTourOption" (
  "id", "slug", "name", "description", "durationLabel", "priceAmountMinor",
  "pricingBasis", "active", "createdAt", "updatedAt", "note"
) VALUES
  (
    '00000000-0000-4000-8000-000000000001', 'day-tour', 'Day Tour',
    'Spend the day enjoying the relaxing surroundings of Camp J Homes.',
    'Whole day', 10000, NULL, true, NOW(), NOW(),
    'Enjoy a daytime visit without booking an overnight stay.'
  ),
  (
    '00000000-0000-4000-8000-000000000002', 'picture-only', 'Picture Only',
    'Visit for a short photo session and capture a few memories.',
    '30 minutes', 5000, NULL, true, NOW(), NOW(),
    'A short visit intended for taking pictures.'
  )
ON CONFLICT ("slug") DO NOTHING;
