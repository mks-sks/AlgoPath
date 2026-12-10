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
