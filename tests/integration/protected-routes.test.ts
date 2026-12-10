import { describe, expect, it, vi } from 'vitest';
vi.mock('@/lib/server/arena', () => ({ arenaOwner: vi.fn(async () => null) }));
vi.mock('@/lib/server/authorization', () => ({
  requireUser: vi.fn(async () => {
    const { ApiError } = await import('@/lib/server/http');
    throw new ApiError(401, 'UNAUTHENTICATED', 'Sign in.');
  }),
  requireAdmin: vi.fn(async () => {
    const { ApiError } = await import('@/lib/server/http');
    throw new ApiError(403, 'FORBIDDEN', 'Administrator required.');
  }),
}));
import { GET as learnerGet, PUT as learnerPut } from '@/app/api/learner/route';
import { POST as judgePost } from '@/app/api/judge/route';
import { GET as adminGet } from '@/app/api/admin/route';
describe('route authorization', () => {
  it('rejects unauthenticated progress reads and writes', async () => {
    expect((await learnerGet()).status).toBe(401);
    expect(
      (await learnerPut(new Request('http://localhost/api/learner', { method: 'PUT', body: '{}' })))
        .status,
    ).toBe(401);
  });
  it('does not enqueue anonymous programs', async () => {
    expect(
      (await judgePost(new Request('http://localhost/api/judge', { method: 'POST', body: '{}' })))
        .status,
    ).toBe(401);
  });
  it('blocks administrative content access', async () => {
    expect((await adminGet(new Request('http://localhost/api/admin'))).status).toBe(403);
  });
});
