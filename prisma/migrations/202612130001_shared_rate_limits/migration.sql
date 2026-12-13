CREATE TABLE "RateLimit" (
    "key" TEXT PRIMARY KEY,
    "hits" INTEGER NOT NULL,
    "expiresAt" TIMESTAMPTZ(3) NOT NULL
);
CREATE INDEX "RateLimit_expiresAt_idx" ON "RateLimit"("expiresAt");

ALTER TABLE "Assessment"
    DROP CONSTRAINT "Assessment_userId_fkey",
    ADD CONSTRAINT "Assessment_userId_fkey" FOREIGN KEY ("userId")
    REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Submission"
    DROP CONSTRAINT "Submission_assessmentId_fkey",
    ADD CONSTRAINT "Submission_assessmentId_fkey" FOREIGN KEY ("assessmentId")
    REFERENCES "Assessment"("id") ON DELETE SET NULL ON UPDATE CASCADE;
