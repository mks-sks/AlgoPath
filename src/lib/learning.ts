import type { LearnerState, Lesson, Mastery, ReviewRecord } from './types';
export interface MasteryEvidence {
  viewed: number;
  correctAnswers: number;
  independentSolves: number;
  hintedSolves: number;
  delayedReviews: number;
}
export function defaultState(): LearnerState {
  return {
    preferences: {
      experience: 'new',
      language: 'python',
      goal: 'Build a strong foundation',
      dailyMinutes: 20,
      track: 'beginner',
      onboardingComplete: false,
    },
    lessons: {},
    drafts: {},
    reviews: [],
    notes: [],
    submissions: [],
    hints: {},
  };
}
export function calculateMastery(evidence: MasteryEvidence): Mastery {
  if (
    evidence.independentSolves >= 3 &&
    evidence.delayedReviews >= 2 &&
    evidence.correctAnswers >= 2
  )
    return 'mastered';
  if (evidence.independentSolves >= 2 && evidence.correctAnswers >= 1) return 'proficient';
  if (evidence.correctAnswers > 0 || evidence.independentSolves > 0 || evidence.hintedSolves > 0)
    return 'practicing';
  return evidence.viewed > 0 ? 'learning' : 'not-started';
}
export const REVIEW_DAYS = [1, 3, 7, 14, 30];
export function scheduleReview(
  review: ReviewRecord,
  correct: boolean,
  now = new Date(),
): ReviewRecord {
  const interval = correct ? Math.min(review.interval + 1, REVIEW_DAYS.length - 1) : 0;
  return {
    ...review,
    interval,
    attempts: review.attempts + 1,
    lastCorrect: correct,
    dueAt: new Date(now.getTime() + REVIEW_DAYS[interval] * 86400000).toISOString(),
  };
}
export function recommendLesson(lessons: Lesson[], state: LearnerState): Lesson | undefined {
  const last = lessons.find((lesson) => lesson.id === state.lastLessonId);
  if (last && !state.lessons[last.id]?.completed) return last;
  return lessons.find((lesson) => !state.lessons[lesson.id]?.completed);
}
