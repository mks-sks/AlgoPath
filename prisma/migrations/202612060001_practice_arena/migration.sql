ALTER TABLE "LearningPreferences" ADD COLUMN "practiceData" JSONB NOT NULL DEFAULT '{}';
CREATE TABLE "Assessment" (
  "id" TEXT PRIMARY KEY, "userId" TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "questionIds" TEXT[] NOT NULL, "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "endsAt" TIMESTAMP(3) NOT NULL, "finishedAt" TIMESTAMP(3), "current" INTEGER NOT NULL DEFAULT 0,
  "enteredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "seconds" JSONB NOT NULL DEFAULT '{}',
  "drafts" JSONB NOT NULL DEFAULT '{}', "revision" INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX "Assessment_userId_startedAt_idx" ON "Assessment"("userId","startedAt");
CREATE UNIQUE INDEX "Assessment_one_open" ON "Assessment"("userId") WHERE "finishedAt" IS NULL;
ALTER TABLE "Submission" ADD COLUMN "assessmentId" TEXT REFERENCES "Assessment"("id") ON DELETE SET NULL;
CREATE INDEX "Submission_assessmentId_idx" ON "Submission"("assessmentId");
