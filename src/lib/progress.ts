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
  return state.submissions.some((s) => s.problemId === problem.id) || hasDraft(problem, state);
}
function hasDraft(problem: Problem, state: LearnerState) {
  return (['python', 'javascript', 'cpp'] as const).some((lang) => {
    const key = problem.id + ':' + lang;
    return (
      (!!state.drafts[key] && state.drafts[key] !== problem.starter[lang]) ||
      !!state.practiceData?.blindDrafts?.['shuffle:' + key] ||
      !!state.practiceData?.blindDrafts?.['boss:' + key]
    );
  });
}
export function practiceStatus(state: LearnerState) {
  const submitted = new Set(state.submissions.map((s) => s.problemId));
  const solved = new Set(
    state.submissions.filter((s) => s.verdict === 'Accepted').map((s) => s.problemId),
  );
  return {
    solved,
    attempted: (p: Problem) => submitted.has(p.id) || hasDraft(p, state),
  };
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
  progress = practiceStatus(state),
) {
  const { solved, attempted } = progress;
  const query = filters.query?.trim().toLowerCase();
  return problems.filter(
    (p) =>
      (!query || `${p.title} ${p.description} ${p.id}`.toLowerCase().includes(query)) &&
      (!filters.topic || filters.topic === 'all' || p.topicId === filters.topic) &&
      (!filters.difficulty ||
        filters.difficulty === 'all' ||
        p.difficulty === filters.difficulty) &&
      (!filters.status ||
        filters.status === 'all' ||
        (filters.status === 'solved'
          ? solved.has(p.id)
          : filters.status === 'attempted'
            ? attempted(p) && !solved.has(p.id)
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
