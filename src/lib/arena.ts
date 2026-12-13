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

// Local recovery is optional. A storage quota or privacy setting must never block server saves.
const pendingKey = (id: string) => 'algopath:assessment:' + id;

export function persistPending(id: string, drafts: Record<string, string>) {
  try {
    if (Object.keys(drafts).length) localStorage.setItem(pendingKey(id), JSON.stringify(drafts));
    else localStorage.removeItem(pendingKey(id));
    return true;
  } catch {
    return false;
  }
}

export function recoverPending(run: Pick<ArenaRun, 'id' | 'questionIds'>): Record<string, string> {
  try {
    const value = JSON.parse(localStorage.getItem(pendingKey(run.id)) || '{}');
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
    const drafts: Record<string, string> = {};
    for (const id of run.questionIds) {
      for (const language of ['cpp', 'python', 'javascript']) {
        const key = id + ':' + language;
        if (typeof value[key] === 'string') drafts[key] = value[key];
      }
    }
    return drafts;
  } catch {
    return {};
  }
}
