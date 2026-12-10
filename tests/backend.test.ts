import { describe, expect, it, vi, afterEach } from 'vitest';
import {
  determineVerdict,
  normalizedOutput,
  executionLimits,
  MAX_OUTPUT_BYTES,
  availableMetric,
} from '@/lib/server/judge';
import { ApiError, sameOrigin, readJson } from '@/lib/server/http';
import { rateLimit } from '@/lib/server/rate-limit';
import { lessonContentSchema } from '@/lib/server/content-validation';
describe('deterministic judge evaluation', () => {
  it('keeps unavailable execution metrics null instead of fabricating zero', () => {
    expect(availableMetric(null)).toBeNull();
    expect(availableMetric(undefined)).toBeNull();
    expect(availableMetric('')).toBeNull();
    expect(availableMetric('0.02')).toBe(0.02);
    expect(availableMetric(0)).toBe(0);
  });
  it('normalizes JSON formatting but preserves array order', () => {
    expect(normalizedOutput('{"b":2,"a":1}\n')).toBe(normalizedOutput('{"a":1,"b":2}'));
    expect(determineVerdict(3, '[2,1]', '[1,2]')).toBe('Wrong Answer');
    expect(determineVerdict(3, '[1, 2]\n', '[1,2]')).toBe('Accepted');
  });
  it('rejects oversized stdout before any display truncation or normalization', () => {
    const malicious = '1' + ' '.repeat(MAX_OUTPUT_BYTES) + 'unexpected suffix';
    expect(determineVerdict(3, malicious, '1')).toBe('Runtime Error');
    expect(determineVerdict(3, '🙂'.repeat(9000), 'anything')).toBe('Runtime Error');
  });
  it('constrains configured resource limits to positive finite bounds', () => {
    expect(executionLimits('-1', '-100')).toEqual({ cpu_time_limit: 2, memory_limit: 128000 });
    expect(executionLimits('Infinity', 'NaN')).toEqual({ cpu_time_limit: 2, memory_limit: 128000 });
    expect(executionLimits('999', '999999999')).toEqual({
      cpu_time_limit: 10,
      memory_limit: 256000,
    });
    expect(executionLimits('0.01', '1')).toEqual({ cpu_time_limit: 0.1, memory_limit: 16000 });
  });
  it('never accepts executions with compiler, runtime, or service failures', () => {
    expect(determineVerdict(6, '42', '42')).toBe('Compilation Error');
    expect(determineVerdict(5, '42', '42')).toBe('Time Limit Exceeded');
    expect(determineVerdict(11, '', '42', 'MemoryError')).toBe('Memory Limit Exceeded');
    expect(determineVerdict(13, '42', '42')).toBe('Internal judge error');
    expect(determineVerdict(3, 'anything', null)).toBe('Executed');
  });
});
describe('API boundaries', () => {
  afterEach(() => vi.unstubAllEnvs());
  it('rejects cross-origin writes', () => {
    expect(() =>
      sameOrigin(
        new Request('https://learn.example/api/learner', {
          headers: { origin: 'https://evil.example' },
        }),
      ),
    ).toThrow(ApiError);
    expect(() =>
      sameOrigin(
        new Request('https://learn.example/api/learner', {
          headers: { origin: 'https://learn.example' },
        }),
      ),
    ).not.toThrow();
  });
  it('enforces a bounded input body', async () => {
    await expect(
      readJson(
        new Request('https://learn.example/api/test', {
          method: 'POST',
          body: '{"large":"value"}',
        }),
        5,
      ),
    ).rejects.toMatchObject({ status: 413 });
    await expect(
      readJson(new Request('https://learn.example/api/test', { method: 'POST', body: 'not json' })),
    ).rejects.toMatchObject({ status: 400 });
  });
  it('limits repeated operations and permits them after expiry', () => {
    const id = `test-${Math.random()}`;
    rateLimit(id, 2, 1000, 0);
    rateLimit(id, 2, 1000, 1);
    expect(() => rateLimit(id, 2, 1000, 2)).toThrow(ApiError);
    expect(() => rateLimit(id, 2, 1000, 1001)).not.toThrow();
  });
  it('rejects publishing incomplete lesson content', () => {
    expect(
      lessonContentSchema.safeParse({ id: 'bad', title: 'Missing teaching material' }).success,
    ).toBe(false);
  });
});
