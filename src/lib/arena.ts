export interface ArenaRun {
  id: string;
  questionIds: string[];
  startedAt: string;
  endsAt: string;
  finishedAt: string | null;
  current: number;
  enteredAt: string;
  seconds: Record<string, number>;
  drafts: Record<string, string>;
  revision: number;
  submissions: {
    id: string;
    problemId: string;
    mode: string;
    verdict: string | null;
    passed: number;
    total: number;
    status: string;
    createdAt: string;
  }[];
}
export function questionStatus(run: ArenaRun, id: string) {
  const submissions = run.submissions.filter((s) => s.problemId === id);
  if (submissions.some((s) => s.mode === 'submit' && s.verdict === 'Accepted')) return 'Solved';
  if (submissions.length || Object.keys(run.drafts).some((k) => k.startsWith(id + ':')))
    return 'Attempted';
  return 'Unanswered';
}
export const countdown = (seconds: number) =>
  [Math.floor(Math.max(0, seconds) / 60), Math.max(0, seconds) % 60]
    .map((n) => String(n).padStart(2, '0'))
    .join(':');
