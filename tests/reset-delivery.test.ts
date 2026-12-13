import { afterEach, expect, it, vi } from 'vitest';
import { createHash } from 'node:crypto';
import { POST } from '@/app/api/auth/reset/route';
import { emailConfigured } from '@/lib/server/services';
const create = vi.hoisted(() => vi.fn());
vi.mock('@/lib/server/db', () => ({
  db: { user: { findUnique: async () => ({ id: 'u' }) }, passwordReset: { create } },
}));
vi.mock('@/lib/server/rate-limit', () => ({ rateLimit: vi.fn(), requestKey: () => 'test' }));
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

it('rejects the example sender even when a key is set', () => {
  expect(
    emailConfigured({
      EMAIL_API_KEY: 'test',
      APP_URL: 'https://learn.example',
      EMAIL_FROM: 'AlgoPath <learning@your-domain.example>',
    }),
  ).toBe(false);
});
it('sends a canonical link through the configured mail adapter and stores only a digest', async () => {
  vi.stubEnv('APP_URL', 'https://learn.example');
  vi.stubEnv('EMAIL_API_KEY', 'test');
  vi.stubEnv('EMAIL_FROM', 'AlgoPath <hello@sender.test>');
  const send = vi.fn().mockResolvedValue(Response.json({ id: 'queued' }));
  vi.stubGlobal('fetch', send);
  const response = await POST(
    new Request('https://learn.example/api/auth/reset', {
      method: 'POST',
      body: JSON.stringify({ email: 'user@example.invalid' }),
    }),
  );
  expect(response.status).toBe(200);
  expect(send.mock.calls[0][0]).toBe('https://api.resend.com/emails');
  const payload = JSON.parse(send.mock.calls[0][1].body);
  expect(payload.to).toEqual(['user@example.invalid']);
  const token = payload.text.match(
    /https:\/\/learn\.example\/auth\/reset\?token=([a-f0-9]{64})/,
  )[1];
  expect(create.mock.calls[0][0].data.tokenHash).toBe(
    createHash('sha256').update(token).digest('hex'),
  );
  expect(JSON.stringify(create.mock.calls)).not.toContain(token);
  expect(await response.text()).not.toContain(token);
});
