CREATE TABLE "EventSettings" (
  "id" TEXT NOT NULL,
  "eventDate" TIMESTAMP(3) NOT NULL,
  "updatedAt" TIMESTAMP(3) NOT NULL,

  CONSTRAINT "EventSettings_pkey" PRIMARY KEY ("id")
);

INSERT INTO "EventSettings" ("id", "eventDate", "updatedAt")
VALUES ('main', '2026-11-28T12:00:00.000Z', CURRENT_TIMESTAMP);
