import { describe, it, expect } from 'vitest';
import { filterProblems, recommendedLesson, topicMastery } from '@/lib/progress';
import { emptyState } from '@/lib/learner-state';
import { lessons, problems, topics, modules } from '@/content/curriculum';
describe('learning recommendations and practice filters', () => {
  it('starts a new beginner with programming and resumes exact incomplete lesson', () => {
    const s = emptyState();
    expect(recommendedLesson(lessons, s, modules)?.id).toBe('hello-programming');
    s.lastLessonId = 'variables';
    s.lessons.variables = {
      position: 2,
      completed: false,
      correct: false,
      updatedAt: new Date().toISOString(),
    };
    expect(recommendedLesson(lessons, s, modules)?.id).toBe('variables');
  });
  it('starts foundations with a DSA lesson and moves past completed lessons', () => {
    const s = emptyState();
    s.preferences.track = 'foundations';
    expect(recommendedLesson(lessons, s, modules)?.topicId).toBe('arrays');
    s.preferences.track = 'advanced';
    expect(recommendedLesson(lessons, s, modules)?.id).toBe('bfs-first-arrival');
  });
  it('combines query, topic, difficulty, and solved filters', () => {
    const s = emptyState();
    s.submissions.push({
      id: 's1',
      problemId: 'greeting',
      language: 'python',
      verdict: 'Accepted',
      passed: 4,
      total: 4,
      createdAt: new Date().toISOString(),
    });
    expect(
      filterProblems(problems, s, {
        status: 'solved',
        query: '  PeRsoNaL  ',
        difficulty: 'Starter',
      }).map((p) => p.id),
    ).toEqual(['greeting']);
    expect(filterProblems(problems, s, { status: 'solved', topic: 'arrays' })).toEqual([]);
  });
  it('accepts problem IDs and ignores whitespace-only queries', () => {
    const state = emptyState();
    expect(filterProblems(problems, state, { query: ' budget-pair ' }).map((p) => p.id)).toContain(
      'budget-pair',
    );
    expect(filterProblems(problems, state, { query: '   ' })).toHaveLength(problems.length);
  });
  it('checks all lessons in a prerequisite topic rather than an absent lesson ID', () => {
    const s = emptyState();
    const eligible = () =>
      filterProblems(problems, s, { readyOnly: true }, topics).map((p) => p.id);
    expect(eligible()).not.toContain('count-positive');
    for (const id of topics.find((t) => t.id === 'programming-basics')!.lessonIds)
      s.lessons[id] = {
        position: 4,
        completed: true,
        correct: true,
        updatedAt: new Date().toISOString(),
      };
    expect(eligible()).toContain('count-positive');
    expect(eligible()).not.toContain('first-match');
  });
  it('never awards mastery for reading or comprehension alone', () => {
    const s = emptyState();
    const topic = topics[0];
    for (const id of topic.lessonIds)
      s.lessons[id] = {
        position: 4,
        completed: true,
        correct: true,
        updatedAt: new Date().toISOString(),
      };
    expect(topicMastery(topic, s, problems)).toBe('practicing');
  });
});
