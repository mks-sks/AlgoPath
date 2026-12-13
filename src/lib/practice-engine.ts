import type { LearnerState, Problem, Topic } from './types';

export const levels = ['Easy', 'Medium', 'Hard', 'Mixed'] as const;
export type Difficulty = (typeof levels)[number];
export type ShuffleMode = 'global' | 'smart' | 'weak' | 'unsolved';
export const rank = { Starter: 0, Easy: 1, Medium: 2, Hard: 3 };
export const difficultyMatches = (problem: Problem, difficulty: Difficulty) =>
  difficulty === 'Mixed' ||
  problem.difficulty === difficulty ||
  (difficulty === 'Easy' && problem.difficulty === 'Starter');

export function topicEvidence(topic: Topic, problems: Problem[], state: LearnerState) {
  const tasks = problems
    .filter((p) => p.topicId === topic.id)
    .sort((a, b) => rank[a.difficulty] - rank[b.difficulty] || a.id.localeCompare(b.id));
  const solved = new Set(
    state.submissions.filter((s) => s.verdict === 'Accepted').map((s) => s.problemId),
  );
  const boss = tasks.find((p) => p.isBoss) ?? tasks.at(-1);
  const completeLessons = topic.lessonIds.filter((id) => state.lessons[id]?.completed).length;
  const passed = tasks.filter((p) => solved.has(p.id)).length;
  const placed = Boolean(
    boss &&
    state.submissions.some(
      (s) => s.problemId === boss.id && s.verdict === 'Accepted' && s.independent,
    ),
  );
  const skipped = Boolean(state.practiceData?.skippedTopics?.[topic.id]);
  const total = topic.lessonIds.length + tasks.length;
  return {
    tasks,
    boss,
    passed,
    completeLessons,
    placed,
    skipped,
    total,
    percent: total ? Math.round((100 * (passed + completeLessons)) / total) : 0,
    learned:
      placed ||
      skipped ||
      passed > 0 ||
      topic.lessonIds.some(
        (id) =>
          state.lessons[id]?.correct ||
          state.lessons[id]?.completed ||
          state.practiceData?.checks?.[id],
      ),
  };
}

export function poolFor(
  problems: Problem[],
  topics: Topic[],
  state: LearnerState,
  mode: ShuffleMode,
  difficulty: Difficulty,
) {
  const passed = new Set(
    state.submissions.filter((s) => s.verdict === 'Accepted').map((s) => s.problemId),
  );
  const learned = new Set(
    topics.filter((t) => topicEvidence(t, problems, state).learned).map((t) => t.id),
  );
  const weak = new Set(
    problems
      .filter(
        (p) =>
          !passed.has(p.id) &&
          (state.hints[p.id] > 0 ||
            state.submissions.some(
              (s) =>
                s.problemId === p.id &&
                [
                  'Wrong Answer',
                  'Runtime Error',
                  'Compilation Error',
                  'Time Limit Exceeded',
                  'Memory Limit Exceeded',
                ].includes(s.verdict),
            )),
      )
      .map((p) => p.topicId),
  );
  for (const t of topics)
    if (
      t.lessonIds.some(
        (id) =>
          state.practiceData?.missedChecks?.[id] ||
          state.reviews.some((r) => r.lessonId === id && r.lastCorrect === false),
      )
    )
      weak.add(t.id);
  return problems.filter(
    (p) =>
      difficultyMatches(p, difficulty) &&
      (mode === 'global' ||
        (mode === 'unsolved' && !passed.has(p.id)) ||
        (mode === 'smart' && learned.has(p.topicId)) ||
        (mode === 'weak' && weak.has(p.topicId))),
  );
}

export function drawProblem(
  pool: Problem[],
  state: LearnerState,
  previous?: string,
  rng = Math.random,
) {
  const candidates = pool.length > 1 ? pool.filter((p) => p.id !== previous) : pool;
  const times = { ...state.practiceData?.recent };
  for (const s of state.submissions)
    if (!times[s.problemId] || times[s.problemId] < s.createdAt) times[s.problemId] = s.createdAt;
  const ordered = [...candidates].sort((a, b) =>
    (times[a.id] || '').localeCompare(times[b.id] || ''),
  );
  const fresh = ordered.filter((p) => !times[p.id]);
  const pick = fresh.length
    ? fresh
    : ordered.slice(0, Math.max(1, ordered.length - Math.min(4, Math.floor(ordered.length / 2))));
  return pick[Math.floor(rng() * pick.length)];
}

export function dailyProblem(problems: Problem[], now = new Date()) {
  const sorted = [...problems].sort((a, b) => a.id.localeCompare(b.id));
  return sorted[Math.floor(now.getTime() / 86400000) % sorted.length];
}

export function rewards(
  state: LearnerState,
  now = new Date(),
  topics: Topic[] = [],
  problems: Problem[] = [],
) {
  const solved = new Set(
    state.submissions.filter((s) => s.verdict === 'Accepted').map((s) => s.problemId),
  );
  const correct = new Set([
    ...Object.entries(state.lessons)
      .filter(([, l]) => l.correct)
      .map(([id]) => id),
    ...Object.keys(state.practiceData?.checks ?? {}).filter(
      (id) => state.practiceData?.checks?.[id],
    ),
  ]).size;

  const bossProblems = new Set(problems.filter((p) => p.isBoss).map((p) => p.id));
  const independentBosses = new Set(
    state.submissions
      .filter((s) => s.verdict === 'Accepted' && s.independent && bossProblems.has(s.problemId))
      .map((s) => s.problemId),
  );
  const noHintSolves = [...solved].filter((id) => !state.hints[id]).length;
  const masteredTopics = topics.filter((t) => topicEvidence(t, problems, state).placed).length;

  const failedTopics = new Set<string>();
  for (const s of state.submissions) {
    if (s.verdict !== 'Accepted' && s.verdict !== 'Pending') {
      const p = problems.find((item) => item.id === s.problemId);
      if (p) failedTopics.add(p.topicId);
    }
  }
  for (const t of topics) {
    if (t.lessonIds.some((id) => state.practiceData?.missedChecks?.[id])) {
      failedTopics.add(t.id);
    }
  }
  const recoveredTopics = [...failedTopics].filter((tid) => {
    const topic = topics.find((t) => t.id === tid);
    if (!topic) return false;
    const ev = topicEvidence(topic, problems, state);
    return ev.placed || ev.passed > 0;
  }).length;

  const checkXp = correct * 20;
  const problemXp = solved.size * 60;
  const independentBonus = topics.length ? noHintSolves * 15 : 0;
  const bossXp = independentBosses.size * 40;
  const masteryXp = masteredTopics * 60;
  const comebackXp = recoveredTopics * 35;
  const xp = checkXp + problemXp + independentBonus + bossXp + masteryXp + comebackXp;

  const days = new Set(
    Object.keys(state.practiceData?.activity ?? {}).filter((k) => state.practiceData?.activity[k]),
  );
  for (const s of state.submissions)
    if (s.verdict === 'Accepted') days.add(s.createdAt.slice(0, 10));
  let cursor = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const day = (t: number) => new Date(t).toISOString().slice(0, 10);
  if (!days.has(day(cursor))) cursor -= 86400000;
  let streak = 0;
  while (days.has(day(cursor))) {
    streak++;
    cursor -= 86400000;
  }
  return {
    xp,
    level: 1 + Math.floor(xp / 200),
    streak,
    solved: solved.size,
    correct,
    bossesCleared: independentBosses.size,
    masteredTopics,
    recoveredTopics,
  };
}

export const stageNames = [
  'Stage 1: Programming foundations',
  'Stage 2: Essential data structures',
  'Stage 3: Fundamental algorithms',
  'Stage 4: Problem-solving patterns',
  'Stage 5: Trees and graphs',
  'Stage 6: Advanced algorithms',
  'Stage 7: Interview and OA mastery',
];

const stageOrder = [
  ['programming-basics', 'cpp-fundamentals', 'complexity'],
  [
    'arrays',
    'matrices',
    'strings',
    'two-sum',
    'linked-lists',
    'stacks',
    'monotonic-stacks',
    'queues',
  ],
  ['linear-search', 'sorting', 'binary-search', 'recursion', 'bit-manipulation'],
  ['two-pointers', 'sliding-window', 'prefix-sums', 'greedy', 'backtracking'],
  ['trees', 'heaps', 'tries', 'graph-traversal', 'shortest-paths', 'union-find'],
  ['dynamic-programming', 'advanced-graphs', 'range-trees', 'advanced-strings'],
  ['interview-patterns', 'oa-readiness'],
];

export function pathStages(topics: Topic[]) {
  const known = new Set(stageOrder.flat());
  return stageOrder.map((ids, index) => ({
    title: stageNames[index],
    topics: [
      ...ids.flatMap((id) => topics.filter((t) => t.id === id)),
      ...(index === stageOrder.length - 1 ? topics.filter((t) => !known.has(t.id)) : []),
    ],
  }));
}

export const patternFor = (topic: string) =>
  (
    ({
      'programming-basics': 'Fundamentals',
      'cpp-fundamentals': 'C++ & STL',
      complexity: 'Analysis',
      arrays: 'Traversal',
      matrices: '2D Grids',
      strings: 'String Patterns',
      'two-sum': 'Hashing',
      'linked-lists': 'Pointer Traversal',
      stacks: 'LIFO Stack',
      'monotonic-stacks': 'Monotonic Stack',
      queues: 'FIFO & Deque',
      'linear-search': 'Linear Scan',
      sorting: 'Sorting',
      'binary-search': 'Binary Search',
      recursion: 'Recursion',
      'bit-manipulation': 'Bit Manipulation',
      'two-pointers': 'Two Pointers',
      'sliding-window': 'Sliding Window',
      'prefix-sums': 'Prefix Sums',
      greedy: 'Greedy',
      backtracking: 'Backtracking',
      trees: 'Trees & BST',
      heaps: 'Priority Queue',
      tries: 'Trie',
      'graph-traversal': 'Graph Traversal',
      'shortest-paths': 'Shortest Paths',
      'union-find': 'Disjoint Set',
      'dynamic-programming': 'Dynamic Programming',
      'advanced-graphs': 'MST & SCC',
      'range-trees': 'Segment & Fenwick',
      'advanced-strings': 'String Matching',
      'interview-patterns': 'System & Synthesis',
      'oa-readiness': 'OA Readiness',
    }) as Record<string, string>
  )[topic] || 'General';

export function achievements(state: LearnerState, topics: Topic[], problems: Problem[]) {
  const stats = rewards(state, new Date(), topics, problems),
    cleared = topics.filter((t) => topicEvidence(t, problems, state).placed).length;
  const solvedTopics = new Set(
    problems
      .filter((p) =>
        state.submissions.some((s) => s.problemId === p.id && s.verdict === 'Accepted'),
      )
      .map((p) => p.topicId),
  );
  return [
    {
      name: 'First principles',
      goal: 'Pass your first understanding check.',
      earned: stats.correct > 0,
    },
    {
      name: 'Tested solution',
      goal: 'Pass every test on a coding problem.',
      earned: stats.solved > 0,
    },
    {
      name: 'Independent solver',
      goal: 'Clear a topic with a boss challenge.',
      earned: cleared > 0,
    },
    {
      name: 'Across disciplines',
      goal: 'Solve problems in three different topics.',
      earned: solvedTopics.size >= 3,
    },
    {
      name: 'Lasting recall',
      goal: 'Answer a scheduled revision correctly.',
      earned: state.reviews.some((r) => r.lastCorrect && r.attempts > 0),
    },
  ];
}
