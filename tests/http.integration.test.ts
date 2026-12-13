import { localJudgeEnabled } from './local-judge';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { randomBytes, createHash } from 'node:crypto';
import { PrismaClient } from '@prisma/client';
import type { LearnerState } from '@/lib/types';
const enabled = process.env.ALGOPATH_HTTP_TESTS === '1';
if (enabled && typeof process.loadEnvFile === 'function') {
  try {
    process.loadEnvFile('.env');
  } catch {
    /* CI provides environment directly. */
  }
}
const base = process.env.ALGOPATH_TEST_URL ?? 'http://127.0.0.1:3000';
const email = `http-integration-${Date.now()}-${randomBytes(3).toString('hex')}@example.invalid`;
const password = randomBytes(24).toString('base64url');
const db = new PrismaClient();
const contentPrefix = `http-${Date.now()}-${randomBytes(3).toString('hex')}`;
const contentIds = {
  module: `${contentPrefix}-module`,
  topic: `${contentPrefix}-topic`,
  lesson: `${contentPrefix}-lesson`,
  problem: `${contentPrefix}-problem`,
};
function sessionClient() {
  const cookies = new Map<string, string>();
  return async (path: string, init: RequestInit = {}) => {
    const headers = new Headers(init.headers);
    headers.set(
      'cookie',
      Array.from(cookies)
        .map(([key, value]) => `${key}=${value}`)
        .join('; '),
    );
    if (init.method && init.method !== 'GET') headers.set('origin', base);
    const response = await fetch(`${base}${path}`, { ...init, headers, redirect: 'manual' });
    for (const cookie of response.headers.getSetCookie()) {
      const first = cookie.split(';')[0],
        index = first.indexOf('=');
      cookies.set(first.slice(0, index), first.slice(index + 1));
    }
    return response;
  };
}
const client = sessionClient();
async function login(request: ReturnType<typeof sessionClient>) {
  const csrfResponse = await request('/api/auth/csrf');
  expect(csrfResponse.status).toBe(200);
  const { csrfToken } = await csrfResponse.json();
  const response = await request('/api/auth/callback/credentials', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-Auth-Return-Redirect': '1' },
    body: new URLSearchParams({ csrfToken, email, password, callbackUrl: `${base}/home` }),
  });
  expect(response.status).toBe(200);
  const session = await (await request('/api/auth/session')).json();
  expect(session.user.email).toBe(email);
}
describe.skipIf(!enabled)('real HTTP authenticated journey', () => {
  beforeAll(async () => {
    const response = await client('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'HTTP integration learner', email, password }),
    });
    expect(response.status).toBe(201);
    await login(client);
  }, 30000);
  afterAll(async () => {
    await db.problem.deleteMany({ where: { id: contentIds.problem } });
    await db.lesson.deleteMany({ where: { id: contentIds.lesson } });
    await db.topic.deleteMany({ where: { id: contentIds.topic } });
    await db.module.deleteMany({ where: { id: contentIds.module } });
    await db.user.deleteMany({ where: { email } });
    await db.$disconnect();
  });
  it('protects account and administration APIs', async () => {
    expect((await fetch(`${base}/api/learner`)).status).toBe(401);
    expect((await client('/api/admin')).status).toBe(403);
    const profile = await (await client('/api/profile')).json();
    expect(profile.user.email).toBe(email);
    expect(profile.user).not.toHaveProperty('passwordHash');
  });
  it('persists a beginner lesson, separate drafts and note after another sign-in', async () => {
    const curriculum = await (await client('/api/curriculum')).json();
    const lesson = curriculum.lessons[0],
      problem = curriculum.problems[0];
    const envelopeResponse = await client('/api/learner');
    expect(envelopeResponse.status).toBe(200);
    const envelope = await envelopeResponse.json();
    const state = envelope.state as LearnerState;
    state.preferences.language = 'javascript';
    state.preferences.onboardingComplete = true;
    state.lastLessonId = lesson.id;
    state.lessons[lesson.id] = {
      position: 3,
      completed: false,
      correct: true,
      updatedAt: new Date().toISOString(),
    };
    state.drafts[`${problem.id}:javascript`] = '// autosaved HTTP test';
    state.drafts[`${problem.id}:python`] = '# separate Python draft';
    state.notes = [
      {
        id: 'http-note',
        contextId: lesson.id,
        text: 'Follow the values one line at a time.',
        updatedAt: new Date().toISOString(),
      },
    ];
    state.submissions = [
      {
        id: 'forged',
        problemId: problem.id,
        language: 'python',
        verdict: 'Accepted',
        passed: 9,
        total: 9,
        createdAt: new Date().toISOString(),
      },
    ];
    const saved = await client('/api/learner', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'If-Match': String(envelope.revision) },
      body: JSON.stringify(state),
    });
    expect(saved.status).toBe(200);
    const updated = await saved.json();
    expect(updated.revision).toBe(envelope.revision + 1);
    expect(updated.state.submissions).toEqual([]);
    const secondDevice = sessionClient();
    await login(secondDevice);
    const restored = await (await secondDevice('/api/learner')).json();
    expect(restored.state.lessons[lesson.id].position).toBe(3);
    expect(restored.state.notes[0].text).toContain('one line');
    expect(restored.state.drafts[`${problem.id}:python`]).toContain('Python');
    const stale = await client('/api/learner', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'If-Match': String(envelope.revision) },
      body: JSON.stringify(state),
    });
    expect(stale.status).toBe(409);
    expect((await stale.json()).revision).toBe(updated.revision);
  }, 30000);
  it('accepts the legacy 300-draft upload and retains omitted drafts during incremental saves', async () => {
    const { state, revision } = await (await client('/api/learner')).json();
    const { problems } = await (await client('/api/curriculum')).json();
    const keys: string[] = problems.slice(0, 300).map((p: { id: string }) => p.id + ':cpp');
    state.drafts = Object.fromEntries(
      keys.map((key, index) => [key, ('// ' + index).padEnd(1700)]),
    );
    state.practiceData = {
      ...state.practiceData,
      blindDrafts: { 'shuffle:greeting:cpp': '// saved' },
    };
    const save = (body: string, rev: number) =>
      client('/api/learner', {
        method: 'PUT',
        headers: { 'content-type': 'application/json', 'if-match': String(rev) },
        body,
      });
    const full = JSON.stringify(state);
    expect(Buffer.byteLength(full)).toBeGreaterThan(500000);
    const initial = await save(full, revision);
    expect(initial.status).toBe(200);
    const first = await initial.json();
    expect(first.state.drafts).toMatchObject(state.drafts);
    const delta = JSON.stringify({
      ...state,
      draftMode: 'merge',
      drafts: { [keys[0]]: '// updated' },
      practiceData: { ...state.practiceData, blindDrafts: { 'boss:greeting:cpp': '// boss' } },
    });
    const saved = await save(delta, first.revision);
    expect(saved.status).toBe(200);
    const updated = await saved.json();
    expect(updated.state.drafts[keys[0]]).toBe('// updated');
    expect(updated.state.drafts[keys[299]]).toBe(state.drafts[keys[299]]);
    expect(updated.state.practiceData.blindDrafts).toEqual({
      'shuffle:greeting:cpp': '// saved',
      'boss:greeting:cpp': '// boss',
    });
    expect((await save(delta, first.revision)).status).toBe(409);
  }, 30000);
  it('does not expose hidden test cases in public curriculum', async () => {
    const curriculum = await (await client('/api/curriculum')).json();
    expect(curriculum.problems.length).toBeGreaterThan(0);
    for (const problem of curriculum.problems) {
      expect(problem).not.toHaveProperty('testCases');
      expect(problem).not.toHaveProperty('hiddenTests');
    }
  });
  it.skipIf(Boolean(process.env.JUDGE0_URL))(
    'reports unavailable execution without manufacturing a verdict',
    async () => {
      const response = await client('/api/judge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problemId: 'greeting',
          language: 'python',
          source: 'print("Hello")',
          mode: 'submit',
        }),
      });
      expect(response.status).toBe(503);
      const result = await response.json();
      expect(result.error.code).toBe('JUDGE_UNAVAILABLE');
      expect(result).not.toHaveProperty('verdict');
    },
  );
  const localJudge = localJudgeEnabled();
  it.skipIf(!localJudge).each([
    [
      'python',
      'import json, sys\nprint(json.dumps("Hello, " + json.load(sys.stdin)["name"] + "!"))',
      'submit',
      'Accepted',
    ],
    [
      'javascript',
      'const data = JSON.parse(require("fs").readFileSync(0, "utf8")); console.log(JSON.stringify("Hello, " + data.name + "!"));',
      'submit',
      'Accepted',
    ],
    ['javascript', 'function greeting(name) { return "42"; }', 'submit', 'Wrong Answer'],
    ['javascript', 'throw "example error"', 'run', 'Runtime Error'],
    ['python', 'def broken(', 'run', 'Compilation Error'],
    ['javascript', 'let value = ;', 'run', 'Compilation Error'],
    ['python', 'while True: pass', 'run', 'Time Limit Exceeded'],
    ['python', 'print("x" * 40000)', 'run', 'Runtime Error'],
    ['python', 'payload = bytearray(300_000_000)', 'run', 'Memory Limit Exceeded'],
    [
      'cpp',
      'class Solution {\npublic:\n    string greeting(string name) {\n        return "Hello, " + name + "!";\n    }\n};',
      'submit',
      'Accepted',
    ],
    [
      'cpp',
      'class Solution {\npublic:\n    string greeting(string name) {\n        return "Wrong " + name;\n    }\n};',
      'submit',
      'Wrong Answer',
    ],
    [
      'cpp',
      'class Solution { public: string greeting(string name) { int x = ; return ""; } };',
      'run',
      'Compilation Error',
    ],
  ])(
    'executes %s in the local sandbox and grades %s as %s / %s',
    async (language, source, mode, expected) => {
      const response = await client('/api/judge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problemId: 'greeting',
          language,
          source,
          mode,
          ...(mode === 'run' ? { customInput: '{}' } : {}),
        }),
      });
      expect(response.status).toBe(202);
      const { submissionId } = await response.json();
      await expect
        .poll(
          async () => {
            const poll = await client('/api/judge?id=' + encodeURIComponent(submissionId));
            expect(poll.status).toBe(200);
            const result = await poll.json();
            if (result.status !== 'completed') return result.status;
            expect(result).not.toHaveProperty('source');
            if (mode === 'submit') {
              const detail = await client(
                '/api/judge?code=1&id=' + encodeURIComponent(submissionId),
              );
              expect(detail.headers.get('cache-control')).toContain('no-store');
              expect(await detail.json()).toMatchObject({ source, language, submissionId });
              expect(result.results.some((row: { hidden: boolean }) => row.hidden)).toBe(true);
              for (const row of result.results.filter((row: { hidden: boolean }) => row.hidden)) {
                for (const field of ['input', 'expected', 'actual', 'error'])
                  expect(row).not.toHaveProperty(field);
              }
              expect(result.passed).toBe(expected === 'Accepted' ? result.total : 0);
            }
            return result.verdict;
          },
          { timeout: 20_000, interval: 350 },
        )
        .toBe(expected);
    },
    20_000,
  );
  it('provides clearly authored guest guidance', async () => {
    const response = await fetch(`${base}/api/mentor`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', origin: base },
      body: JSON.stringify({ mode: 'hint', contextId: 'greeting' }),
    });
    expect(response.status).toBe(200);
    const result = await response.json();
    expect(result.source).toBe('authored');
    expect(result.available).toBe(false);
    expect(result.message.length).toBeGreaterThan(20);
  });
  it.skipIf(Boolean(process.env.EMAIL_API_KEY))(
    'reports unconfigured password-reset email clearly',
    async () => {
      const response = await client('/api/auth/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      expect(response.status).toBe(503);
      expect((await response.json()).error.code).toBe('EMAIL_UNAVAILABLE');
    },
  );
  it('persists an optional project checklist without granting algorithm mastery', async () => {
    const curriculum = await (await client('/api/curriculum')).json();
    const application = curriculum.applications[0];
    const response = await client(`/api/projects?id=${application.id}`);
    expect(response.status).toBe(200);
    const initial = await response.json();
    const steps = initial.steps.map(() => true);
    const saved = await client('/api/projects', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: application.id, steps }),
    });
    expect(saved.status).toBe(200);
    expect((await saved.json()).completed).toBe(true);
    const restored = await (await client(`/api/projects?id=${application.id}`)).json();
    expect(restored.steps).toEqual(steps);
  });
  it('publishes reviewed content, derives metadata, and protects hidden tests', async () => {
    await db.user.update({ where: { email }, data: { role: 'ADMIN' } });
    const send = (method: string, path: string, body: unknown) =>
      client(path, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
    const curriculum = await (await client('/api/curriculum')).json();
    expect(
      (
        await send('POST', '/api/admin', {
          kind: 'module',
          id: contentIds.module,
          title: 'HTTP test module',
          content: { description: 'Temporary integration fixture', track: 'beginner' },
        })
      ).status,
    ).toBe(201);
    const topic = {
      ...curriculum.topics[0],
      id: contentIds.topic,
      moduleId: contentIds.module,
      title: 'HTTP topic',
      prerequisites: [],
      lessonIds: [contentIds.lesson],
    };
    expect(
      (
        await send('POST', '/api/admin', {
          kind: 'topic',
          id: contentIds.topic,
          title: topic.title,
          parentId: contentIds.module,
          content: topic,
        })
      ).status,
    ).toBe(201);
    const lesson = {
      ...curriculum.lessons[0],
      id: contentIds.lesson,
      topicId: contentIds.topic,
      title: 'HTTP lesson',
      minutes: 17,
    };
    expect(
      (
        await send('POST', '/api/admin', {
          kind: 'lesson',
          id: contentIds.lesson,
          title: lesson.title,
          parentId: contentIds.topic,
          content: lesson,
        })
      ).status,
    ).toBe(201);
    expect(
      (
        await send('PATCH', '/api/admin', {
          kind: 'lesson',
          id: contentIds.lesson,
          status: 'REVIEW',
        })
      ).status,
    ).toBe(200);
    expect((await client(`/api/curriculum?kind=lesson&id=${contentIds.lesson}`)).status).toBe(404);
    for (const kind of ['module', 'topic', 'lesson'] as const)
      expect(
        (await send('PATCH', '/api/admin', { kind, id: contentIds[kind], status: 'PUBLISHED' }))
          .status,
      ).toBe(200);
    const published = await (
      await client(`/api/curriculum?kind=lesson&id=${contentIds.lesson}`)
    ).json();
    expect(published.lesson.title).toBe('HTTP lesson');
    expect(published.lesson.minutes).toBe(17);
    const updated = { ...lesson, title: 'HTTP revised lesson', minutes: 23 };
    expect(
      (
        await send('PATCH', '/api/admin', {
          kind: 'lesson',
          id: contentIds.lesson,
          status: 'PUBLISHED',
          content: updated,
        })
      ).status,
    ).toBe(200);
    expect(
      (await (await client(`/api/curriculum?kind=lesson&id=${contentIds.lesson}`)).json()).lesson
        .minutes,
    ).toBe(23);
    const problem = {
      ...curriculum.problems[0],
      id: contentIds.problem,
      topicId: contentIds.topic,
    };
    expect(
      (
        await send('POST', '/api/admin', {
          kind: 'problem',
          id: contentIds.problem,
          title: problem.title,
          parentId: contentIds.topic,
          content: problem,
        })
      ).status,
    ).toBe(201);
    expect(
      (
        await send('PATCH', '/api/admin', {
          kind: 'problem',
          id: contentIds.problem,
          status: 'PUBLISHED',
        })
      ).status,
    ).toBe(400);
    expect(
      (
        await send('PUT', '/api/admin/tests', {
          problemId: contentIds.problem,
          tests: [
            { input: '1', expected: '1', hidden: false },
            { input: '2', expected: '2', hidden: true },
          ],
        })
      ).status,
    ).toBe(200);
    expect(
      (
        await send('PATCH', '/api/admin', {
          kind: 'problem',
          id: contentIds.problem,
          status: 'PUBLISHED',
        })
      ).status,
    ).toBe(200);
    const learnerProblem = await (
      await client(`/api/curriculum?kind=problem&id=${contentIds.problem}`)
    ).json();
    expect(learnerProblem.problem).not.toHaveProperty('testCases');
    const adminProblem = await (
      await client(`/api/admin?kind=problem&id=${contentIds.problem}`)
    ).json();
    expect(adminProblem.item.testCases).toHaveLength(2);
    expect(adminProblem.item.languages).toHaveLength(3);
    expect(
      adminProblem.item.languages.find((item: { language: string }) => item.language === 'python')
        .starter,
    ).toBe(problem.starter.python);
  }, 30000);
  it('consumes a valid reset token once and revokes existing sessions', async () => {
    const user = await db.user.findUniqueOrThrow({ where: { email } });
    const token = randomBytes(32).toString('hex');
    await db.passwordReset.create({
      data: {
        userId: user.id,
        tokenHash: createHash('sha256').update(token).digest('hex'),
        expiresAt: new Date(Date.now() + 60000),
      },
    });
    const reset = () =>
      client('/api/auth/reset', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password: randomBytes(24).toString('base64url') }),
      });
    expect((await reset()).status).toBe(200);
    expect((await reset()).status).toBe(400);
    expect((await client('/api/profile')).status).toBe(401);
  });
});
