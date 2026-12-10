import { describe, expect, it, vi } from 'vitest';
vi.mock('@/lib/server/db', () => ({
  db: {
    module: {
      findMany: vi.fn(async () => [
        { id: 'intro', position: 0, title: 'Foundations', description: '', track: 'beginner' },
        { id: 'dsa', position: 1, title: 'DSA', description: '', track: 'foundations' },
      ]),
    },
    topic: {
      findMany: vi.fn(async () => [
        {
          id: 'arrays',
          moduleId: 'dsa',
          position: 0,
          title: 'Arrays',
          description: '',
          content: {},
        },
        {
          id: 'basics',
          moduleId: 'intro',
          position: 0,
          title: 'Basics',
          description: '',
          content: {},
        },
      ]),
    },
    lesson: {
      findMany: vi.fn(async () => [
        {
          id: 'array-first',
          topicId: 'arrays',
          position: 0,
          title: 'Array',
          minutes: 5,
          content: {},
        },
        {
          id: 'intro-first',
          topicId: 'basics',
          position: 0,
          title: 'Intro',
          minutes: 5,
          content: {},
        },
        {
          id: 'intro-second',
          topicId: 'basics',
          position: 1,
          title: 'Variables',
          minutes: 5,
          content: {},
        },
      ]),
    },
    problem: { findMany: vi.fn(async () => []) },
    realWorldApplication: { findMany: vi.fn(async () => []) },
    glossaryTerm: { findMany: vi.fn(async () => []) },
  },
}));
import { publishedCurriculum } from '@/lib/server/curriculum';
describe('published curriculum hierarchy', () => {
  it('keeps beginner lessons together before DSA even when per-topic positions overlap', async () => {
    const result = await publishedCurriculum();
    expect(result.topics.map((item) => item.id)).toEqual(['basics', 'arrays']);
    expect(result.lessons.map((item) => item.id)).toEqual([
      'intro-first',
      'intro-second',
      'array-first',
    ]);
    expect(result.topics[0].lessonIds).toEqual(['intro-first', 'intro-second']);
  });
});
