import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { rateLimit } from '@/lib/server/rate-limit';
import { createHash, randomUUID } from 'node:crypto';
import { PrismaClient } from '@prisma/client';
import { defaultState } from '@/lib/learning';
import { getLearner, getLearnerEnvelope, saveLearner } from '@/lib/server/learner';
const enabled = process.env.DATABASE_INTEGRATION_TESTS === '1';
if (enabled && typeof process.loadEnvFile === 'function') {
  try {
    process.loadEnvFile('.env');
  } catch {
    /* CI supplies env directly. */
  }
}
const db = new PrismaClient();
const users: string[] = [];
describe.skipIf(!enabled)('real PostgreSQL persistence', () => {
  beforeAll(async () => {
    for (let index = 0; index < 2; index++) {
      const user = await db.user.create({
        data: {
          name: 'Integration test',
          email: `integration-${Date.now()}-${index}@example.invalid`,
          passwordHash: 'not-a-sign-in-password',
        },
      });
      users.push(user.id);
    }
  });
  afterAll(async () => {
    await db.user.deleteMany({ where: { id: { in: users } } });
    await db.$disconnect();
  });
  it('shares a fixed window across concurrent writes and resets it on expiry', async () => {
    const key = 'integration:' + randomUUID();
    const where = { key: createHash('sha256').update(key).digest('hex') };
    try {
      const writes = await Promise.allSettled(Array.from({ length: 12 }, () => rateLimit(key, 3)));
      expect(writes.filter((r) => r.status === 'fulfilled')).toHaveLength(3);
      for (const result of writes) {
        if (result.status === 'rejected') expect(result.reason).toMatchObject({ status: 429 });
      }
      expect((await db.rateLimit.findUniqueOrThrow({ where })).hits).toBe(3);
      await db.rateLimit.update({ where, data: { expiresAt: new Date(0) } });
      await rateLimit(key, 3);
      expect((await db.rateLimit.findUniqueOrThrow({ where })).hits).toBe(1);
    } finally {
      await db.rateLimit.deleteMany({ where });
    }
  });
  it('persists lesson position, per-language drafts, notes and preferences across reads', async () => {
    const lesson = await db.lesson.findFirstOrThrow(),
      problem = await db.problem.findFirstOrThrow();
    const state = defaultState();
    state.preferences.language = 'javascript';
    state.preferences.onboardingComplete = true;
    state.lastLessonId = lesson.id;
    state.lessons[lesson.id] = {
      position: 2,
      completed: false,
      correct: false,
      updatedAt: new Date().toISOString(),
    };
    state.drafts[`${problem.id}:javascript`] = 'function solve(data) { return data; }';
    state.drafts[`${problem.id}:python`] = 'def solve(data):\n    return data';
    state.notes = [
      {
        id: 'my-note',
        contextId: lesson.id,
        text: 'Remember to check the index.',
        updatedAt: new Date().toISOString(),
      },
    ];
    await saveLearner(users[0], state);
    const restored = await getLearner(users[0]);
    expect(restored.preferences.language).toBe('javascript');
    expect(restored.lessons[lesson.id].position).toBe(2);
    expect(restored.notes[0].text).toContain('index');
    expect(restored.drafts[`${problem.id}:python`]).toContain('def solve');
    expect((await getLearner(users[1])).notes).toEqual([]);
  });
  it('rejects stale snapshot writes without losing another device’s changes', async () => {
    const envelope = await getLearnerEnvelope(users[0]);
    const first = structuredClone(envelope.state),
      stale = structuredClone(envelope.state);
    first.preferences.goal = 'Saved from device one';
    stale.preferences.goal = 'Stale device two';
    await saveLearner(users[0], first, envelope.revision);
    await expect(saveLearner(users[0], stale, envelope.revision)).rejects.toMatchObject({
      code: 'REVISION_CONFLICT',
    });
    const latest = await getLearnerEnvelope(users[0]);
    expect(latest.state.preferences.goal).toBe('Saved from device one');
    expect(latest.revision).toBe(envelope.revision + 1);
    expect(latest.state.notes).toEqual(envelope.state.notes);
    expect(latest.state.lessons).toEqual(envelope.state.lessons);
  });
  it('cannot manufacture Accepted submissions through a learner snapshot', async () => {
    const state = defaultState();
    state.submissions = [
      {
        id: 'forged',
        problemId: 'greeting',
        language: 'python',
        verdict: 'Accepted',
        passed: 999,
        total: 999,
        createdAt: new Date().toISOString(),
      },
    ];
    expect((await saveLearner(users[1], state)).submissions).toEqual([]);
  });
});
