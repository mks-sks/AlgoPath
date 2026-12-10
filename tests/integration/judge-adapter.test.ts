import { afterEach, describe, expect, it, vi } from 'vitest';
const mocks = vi.hoisted(() => ({
  findProblem: vi.fn(),
  create: vi.fn(),
  update: vi.fn(),
  updateResult: vi.fn(),
  findSubmission: vi.fn(),
}));
vi.mock('@/lib/server/db', () => ({
  db: {
    problem: { findFirst: mocks.findProblem },
    submission: { create: mocks.create, update: mocks.update, findFirst: mocks.findSubmission },
    submissionResult: { update: mocks.updateResult },
  },
}));
import { createSubmission, pollSubmission } from '@/lib/server/judge';
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});
describe('isolated judge adapter', () => {
  it('refuses execution when no isolated service is configured', async () => {
    vi.stubEnv('JUDGE0_URL', '');
    await expect(
      createSubmission('u', {
        problemId: 'p',
        language: 'python',
        source: 'print(1)',
        mode: 'submit',
      }),
    ).rejects.toMatchObject({ status: 503, code: 'JUDGE_UNAVAILABLE' });
    expect(mocks.create).not.toHaveBeenCalled();
  });
  it('enqueues bounded, network-disabled programs asynchronously without expected answers', async () => {
    vi.stubEnv('JUDGE0_URL', 'https://judge.example');
    mocks.findProblem.mockResolvedValue({
      testCases: [{ id: 't', input: '[1,2]', expected: '3', hidden: true, position: 0 }],
    });
    mocks.create.mockResolvedValue({ id: 's', results: [] });
    const fetch = vi.fn().mockImplementation(
      async () =>
        new Response(JSON.stringify({ token: 'job-token' }), {
          headers: { 'Content-Type': 'application/json' },
        }),
    );
    vi.stubGlobal('fetch', fetch);
    const result = await createSubmission('u', {
      problemId: 'p',
      language: 'python',
      source: 'print(3)',
      mode: 'submit',
    });
    expect(mocks.findProblem).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({
          topic: { status: 'PUBLISHED', module: { status: 'PUBLISHED' } },
        }),
      }),
    );
    expect(result.status).toBe('queued');
    expect(result.passed).toBe(0);
    const payload = JSON.parse(fetch.mock.calls[0][1].body);
    expect(payload.enable_network).toBe(false);
    expect(payload.cpu_time_limit).toBeLessThanOrEqual(10);
    expect(payload.memory_limit).toBeLessThanOrEqual(256000);
    expect(payload).not.toHaveProperty('expected_output');
    expect(fetch.mock.calls[0][0]).toContain('wait=false');
  });
  it('never returns hidden inputs, expected output, output echoes, or errors', async () => {
    mocks.findSubmission.mockResolvedValue({
      id: 's',
      status: 'completed',
      verdict: 'Wrong Answer',
      passed: 0,
      total: 1,
      results: [
        {
          position: 0,
          status: 'Wrong Answer',
          hidden: true,
          testCase: { input: 'private input', expected: 'private answer' },
          expected: 'private answer',
          actual: 'echo private input',
          error: 'private stderr',
          runtime: 0.1,
          memory: 500,
        },
      ],
    });
    const result = await pollSubmission('u', 's');
    expect(result.results[0]).toEqual({
      position: 0,
      status: 'Wrong Answer',
      hidden: true,
      runtime: 0.1,
      memory: 500,
    });
    expect(mocks.findSubmission).toHaveBeenCalledWith(
      expect.objectContaining({ where: { id: 's', userId: 'u' } }),
    );
  });
});
