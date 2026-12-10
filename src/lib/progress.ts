import type { CurriculumModule, LearnerState, Lesson, Problem, Topic } from './types';
import { topicEvidence } from './practice-engine';
import { calculateMastery } from './learning';
export function topicMastery(topic: Topic, state: LearnerState, problems: Problem[]) {
  if (topicEvidence(topic, problems, state).placed) return 'mastered';
  const relevant = problems.filter((p) => p.topicId === topic.id);
  const accepted = new Set(
    state.submissions.filter((s) => s.verdict === 'Accepted').map((s) => s.problemId),
  );
  return calculateMastery({
    viewed: topic.lessonIds.filter((id) => state.lessons[id]).length,
    correctAnswers: topic.lessonIds.filter((id) => state.lessons[id]?.correct).length,
    independentSolves: relevant.filter((p) => accepted.has(p.id) && !state.hints[p.id]).length,
    hintedSolves: relevant.filter((p) => accepted.has(p.id) && state.hints[p.id]).length,
    delayedReviews: state.reviews
      .filter((r) => r.topicId === topic.id && r.lastCorrect)
      .reduce((n, r) => n + r.interval, 0),
  });
}
export function recommendedLesson(
  lessons: Lesson[],
  state: LearnerState,
  modules: CurriculumModule[],
) {
  const current = lessons.find((l) => l.id === state.lastLessonId);
  if (current && !state.lessons[current.id]?.completed) return current;
  const trackTopics = new Set(
    modules
      .filter((module) => module.track === state.preferences.track)
      .flatMap((module) => module.topicIds),
  );
  const suitable = lessons.filter((lesson) => trackTopics.has(lesson.topicId));
  return (
    suitable.find((l) => !state.lessons[l.id]?.completed) ||
    lessons.find((l) => !state.lessons[l.id]?.completed)
  );
}
export function hasAttempt(problem: Problem, state: LearnerState) {
  if (state.submissions.some((s) => s.problemId === problem.id)) return true;
  return (['python', 'javascript', 'cpp'] as const).some((lang) => {
    const key = problem.id + ':' + lang;
    return (
      (!!state.drafts[key] && state.drafts[key] !== problem.starter[lang]) ||
      !!state.practiceData?.blindDrafts?.['shuffle:' + key] ||
      !!state.practiceData?.blindDrafts?.['boss:' + key]
    );
  });
}
export function filterProblems(
  problems: Problem[],
  state: LearnerState,
  filters: {
    query?: string;
    topic?: string;
    difficulty?: string;
    status?: string;
    readyOnly?: boolean;
  },
  topics: Topic[] = [],
) {
  const solved = new Set(
    state.submissions.filter((s) => s.verdict === 'Accepted').map((s) => s.problemId),
  );
  return problems.filter(
    (p) =>
      (!filters.query ||
        `${p.title} ${p.description}`.toLowerCase().includes(filters.query.toLowerCase())) &&
      (!filters.topic || filters.topic === 'all' || p.topicId === filters.topic) &&
      (!filters.difficulty ||
        filters.difficulty === 'all' ||
        p.difficulty === filters.difficulty) &&
      (!filters.status ||
        filters.status === 'all' ||
        (filters.status === 'solved'
          ? solved.has(p.id)
          : filters.status === 'attempted'
            ? hasAttempt(p, state) && !solved.has(p.id)
            : !solved.has(p.id))) &&
      (!filters.readyOnly ||
        p.prerequisites.every((id) => {
          const topic = topics.find((t) => t.id === id);
          return topic
            ? topic.lessonIds.length > 0 &&
                (topic.lessonIds.every((lid) => state.lessons[lid]?.completed) ||
                  topicEvidence(topic, problems, state).placed)
            : !!state.lessons[id]?.completed;
        })),
  );
}
export function lessonHref(lesson: Lesson) {
  return `/learn/${lesson.topicId}/${lesson.id}`;
}
