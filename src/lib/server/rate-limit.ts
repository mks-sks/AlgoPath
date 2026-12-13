import { createHash } from 'node:crypto';
import { db } from './db';
import { ApiError } from './http';

// The database clock and a conditional upsert give every server the same window.
// Retire a bounded number of unrelated expired keys without waiting on other writers.
export async function rateLimit(key: string, maximum: number, windowMs = 60000) {
  const digest = createHash('sha256').update(key).digest('hex');
  const accepted = await db.$executeRaw`
    WITH expired AS (
      DELETE FROM "RateLimit" WHERE "key" IN (
        SELECT "key" FROM "RateLimit"
        WHERE "expiresAt" <= statement_timestamp() AND "key" <> ${digest}
        ORDER BY "expiresAt" LIMIT 8 FOR UPDATE SKIP LOCKED
      )
    )
    INSERT INTO "RateLimit" AS r ("key", "hits", "expiresAt")
    VALUES (${digest}, 1, statement_timestamp() + ${windowMs} * interval '1 millisecond')
    ON CONFLICT ("key") DO UPDATE SET
      "hits" = CASE WHEN r."expiresAt" <= statement_timestamp() THEN 1 ELSE r."hits" + 1 END,
      "expiresAt" = CASE WHEN r."expiresAt" <= statement_timestamp()
        THEN EXCLUDED."expiresAt" ELSE r."expiresAt" END
    WHERE r."expiresAt" <= statement_timestamp() OR r."hits" < ${maximum}
  `;
  if (!accepted)
    throw new ApiError(429, 'RATE_LIMITED', 'Please wait a moment before trying again.');
}

export function requestKey(request: Request) {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
}
