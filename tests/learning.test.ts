import { describe, expect, it } from 'vitest';
import { calculateMastery, defaultState, recommendLesson, scheduleReview } from '@/lib/learning';
import type { Lesson, ReviewRecord } from '@/lib/types';
describe('learning evidence', () => {
  const evidence = {
    viewed: 0,
    correctAnswers: 0,
    independentSolves: 0,
    hintedSolves: 0,
    delayedReviews: 0,
  };
  it('does not equate page views with mastery', () => {
    expect(calculateMastery(evidence)).toBe('not-started');
    expect(calculateMastery({ ...evidence, viewed: 100 })).toBe('learning');
  });
  it('requires independent solves and retained understanding', () => {
    expect(calculateMastery({ ...evidence, hintedSolves: 100, correctAnswers: 4 })).toBe(
      'practicing',
    );
    expect(calculateMastery({ ...evidence, correctAnswers: 2, independentSolves: 3 })).toBe(
      'proficient',
    );
    expect(
      calculateMastery({ ...evidence, correctAnswers: 2, independentSolves: 3, delayedReviews: 2 }),
    ).toBe('mastered');
  });
  it('defaults absolute beginners to Python', () => {
    const state = defaultState();
    expect(state.preferences.track).toBe('beginner');
    expect(state.preferences.language).toBe('python');
    expect(state.submissions).toEqual([]);
  });
  it('resumes an unfinished lesson and then recommends first incomplete', () => {
    const lessons = [{ id: 'a' }, { id: 'b' }] as Lesson[];
    const state = defaultState();
    state.lastLessonId = 'b';
    expect(recommendLesson(lessons, state)?.id).toBe('b');
    state.lessons.b = {
      position: 6,
      completed: true,
      correct: true,
      updatedAt: new Date().toISOString(),
    };
    expect(recommendLesson(lessons, state)?.id).toBe('a');
  });
});
describe('spaced revision', () => {
  const review: ReviewRecord = {
    id: 'r',
    topicId: 'arrays',
    lessonId: 'indexing',
    dueAt: '2026-01-01T00:00:00.000Z',
    interval: 0,
    attempts: 0,
  };
  it('advances after recall, anchors intervals to completion rather than missed dates', () => {
    const next = scheduleReview(review, true, new Date('2026-02-01T00:00:00Z'));
    expect(next.dueAt).toBe('2026-02-04T00:00:00.000Z');
    expect(next.attempts).toBe(1);
  });
  it('shortens interval after a failed review', () => {
    const next = scheduleReview(
      { ...review, interval: 3 },
      false,
      new Date('2026-02-01T00:00:00Z'),
    );
    expect(next.interval).toBe(0);
    expect(next.dueAt).toBe('2026-02-02T00:00:00.000Z');
  });
});
