import { describe, expect, it } from 'vitest';
import { topics, problems } from '@/content/curriculum';
import { defaultState } from '@/lib/learning';
import {
  poolFor,
  drawProblem,
  rewards,
  achievements,
  topicEvidence,
  pathStages,
  dailyProblem,
} from '@/lib/practice-engine';
import { extraTrace, extraCode } from '@/lib/extra-traces';
import type { SubmissionRecord } from '@/lib/types';
const stamp = '2026-12-06T10:00:00.000Z';
const attempt = (
  problemId: string,
  verdict = 'Accepted',
  independent = false,
): SubmissionRecord => ({
  id: problemId + verdict,
  problemId,
  verdict,
  language: 'python',
  passed: verdict === 'Accepted' ? 4 : 0,
  total: 4,
  createdAt: stamp,
  independent,
});
describe('published path and practice selection', () => {
  it('orders prerequisites ahead of every topic', () => {
    const order = pathStages(topics).flatMap((s) => s.topics.map((t) => t.id));
    expect(new Set(order).size).toBe(topics.length);
    for (const t of topics)
      for (const pre of t.prerequisites)
        expect(order.indexOf(pre), t.id + ' needs ' + pre).toBeLessThan(order.indexOf(t.id));
  });
  it('selects appropriate pools and avoids immediate and recent repeats', () => {
    const state = defaultState();
    expect(poolFor(problems, topics, state, 'smart', 'Mixed')).toEqual([]);
    state.lessons['array-traversal'] = {
      position: 3,
      correct: true,
      completed: false,
      updatedAt: stamp,
    };
    state.submissions = [attempt('greeting'), attempt('budget-pair', 'Wrong Answer')];
    expect(
      poolFor(problems, topics, state, 'smart', 'Mixed').every((p) =>
        ['arrays', 'programming-basics'].includes(p.topicId),
      ),
    ).toBe(true);
    expect(poolFor(problems, topics, state, 'weak', 'Mixed').map((p) => p.topicId)).toContain(
      'two-sum',
    );
    expect(
      poolFor(problems, topics, state, 'unsolved', 'Easy').some((p) => p.id === 'greeting'),
    ).toBe(false);
    expect(
      poolFor(problems, topics, state, 'global', 'Hard').every((p) => p.difficulty === 'Hard'),
    ).toBe(true);
    const pool = problems.slice(0, 4);
    state.practiceData = { recent: { [pool[1].id]: stamp }, bookmarks: {}, activity: {} };
    const draws = [0, 0.99].map((seed) => drawProblem(pool, state, pool[0].id, () => seed)?.id);
    expect(new Set(draws)).toEqual(new Set([pool[2].id, pool[3].id]));
    expect(drawProblem([], state)).toBeUndefined();
    expect(dailyProblem(problems, new Date(stamp))).toEqual(
      dailyProblem([...problems].reverse(), new Date(stamp)),
    );
  });
  it('requires judged evidence for placement, awards XP once, and counts consecutive active days', () => {
    const state = defaultState(),
      topic = topics.find((t) => t.id === 'linked-lists')!,
      boss = topicEvidence(topic, problems, state).boss!;
    state.lessons[topic.lessonIds[0]] = {
      position: 1,
      completed: false,
      correct: false,
      updatedAt: stamp,
    };
    expect(rewards(state).xp).toBe(0);
    state.submissions = [attempt(boss.id)];
    expect(topicEvidence(topic, problems, state).placed).toBe(false);
    state.hints[boss.id] = 1;
    state.submissions.push(attempt(boss.id, 'Accepted', true));
    expect(topicEvidence(topic, problems, state).placed).toBe(true);
    state.practiceData = {
      recent: {},
      bookmarks: {},
      activity: { '2026-12-05': true, '2026-12-04': true },
      checks: { [topic.lessonIds[0]]: true },
    };
    expect(rewards(state, new Date(stamp))).toMatchObject({
      xp: 80,
      correct: 1,
      solved: 1,
      level: 1,
      streak: 3,
    });
    expect(rewards(state, new Date('2026-12-08')).streak).toBe(0);
    expect(
      achievements(state, topics, problems).find((a) => a.name === 'Independent solver')?.earned,
    ).toBe(true);
  });
  it('keeps every trace on a real pseudocode line and produces the expected tree, string and graph results', () => {
    for (const kind of Object.keys(extraCode) as (keyof typeof extraCode)[]) {
      const frames = extraTrace(kind, [2, 1, 4, 3]);
      expect(frames.length).toBeGreaterThan(1);
      for (const f of frames) {
        expect(f.line).toBeGreaterThanOrEqual(0);
        expect(f.line).toBeLessThan(extraCode[kind].length);
      }
    }
    expect(extraTrace('segment', [-4, -8, -1]).at(-1)?.variables.peak).toBe(-1);
    expect(
      extraTrace('inorder', [4, 2, 6, 1, 3, 5, 7])
        .filter((s) => s.line === 3)
        .at(-1)?.variables.output,
    ).toBe('1, 2, 3, 4, 5, 6, 7');
    expect(extraTrace('kmp', [1, 1, 1, 1, 1]).at(-1)?.variables.hits).toBe(3);
    expect(extraTrace('union-find', [1, 0, 2]).at(-1)?.variables.groups).toBe(2);
  });
});
