import { ApiError } from './http';
const buckets = new Map<string, { count: number; reset: number }>();
// One-process limiter. Multi-instance deployments must also use a shared gateway limit.
export function rateLimit(key: string, maximum: number, windowMs = 60000, now = Date.now()) {
  if (buckets.size > 10000)
    for (const [id, item] of buckets) if (item.reset < now) buckets.delete(id);
  const current = buckets.get(key);
  if (!current || current.reset <= now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return;
  }
  if (current.count >= maximum)
    throw new ApiError(429, 'RATE_LIMITED', 'Please wait a moment before trying again.');
  current.count++;
}
export function requestKey(request: Request) {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
}
