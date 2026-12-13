import { afterEach, describe, expect, it, vi } from 'vitest';
import { requestMentor } from '@/lib/server/mentor';
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
describe('mentor graceful fallback', () => {
  it('does not send guest code to an AI provider', async () => {
    vi.stubEnv('AI_API_KEY', 'test');
    vi.stubEnv('AI_MODEL', 'configured');
    const fetch = vi.fn();
    vi.stubGlobal('fetch', fetch);
    const result = await requestMentor({ mode: 'debug', code: 'private work' }, false);
    expect(result.source).toBe('authored');
    expect(result.message).toContain('Authored');
    expect(fetch).not.toHaveBeenCalled();
  });
  it('returns clearly authored assistance when provider fails', async () => {
    vi.stubEnv('AI_API_KEY', 'test');
    vi.stubEnv('AI_MODEL', 'configured');
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('timeout')));
    const result = await requestMentor({ mode: 'hint' }, true);
    expect(result.source).toBe('authored');
    expect(result.available).toBe(false);
    expect(result.message).not.toContain('Accepted');
  });
});

it('uses the configured mentor for a signed-in learner', async () => {
  vi.stubEnv('AI_API_KEY', 'test');
  vi.stubEnv('AI_MODEL', 'configured');
  vi.stubEnv('AI_BASE_URL', 'https://provider.example/v1/');
  const send = vi
    .fn()
    .mockResolvedValue(
      Response.json({ choices: [{ message: { content: 'Check your loop bound.' } }] }),
    );
  vi.stubGlobal('fetch', send);
  expect(await requestMentor({ mode: 'hint' }, true)).toEqual({
    source: 'ai',
    available: true,
    message: 'Check your loop bound.',
  });
  expect(send.mock.calls[0][0]).toBe('https://provider.example/v1/chat/completions');
  expect(JSON.parse(send.mock.calls[0][1].body).model).toBe('configured');
});
