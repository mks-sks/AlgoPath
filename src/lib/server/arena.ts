import { createHash, randomBytes, randomInt } from 'node:crypto';
import { cookies } from 'next/headers';
import { auth } from '@/auth';
import { db } from './db';
import { ApiError } from './http';
import { pollSubmission } from './judge';
import type { Assessment, Prisma } from '@prisma/client';
import type { Difficulty } from '../practice-engine';
const cookieName = 'algopath-arena-guest';
export async function arenaOwner(create = false) {
  const session = await auth();
  if (session?.user?.id) return { id: session.user.id, guest: false };
  return guestOwner(create);
}
export async function guestOwner(create = false) {
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  const emailFor = (key: string) =>
    createHash('sha256').update(key).digest('hex') + '@guest.arena.invalid';
  if (token && /^[a-f0-9]{64}$/.test(token)) {
    const user = await db.user.findFirst({
      where: { email: emailFor(token), role: 'ARENA_GUEST' },
      select: { id: true },
    });
    if (user) return { ...user, guest: true };
  }
  if (!create) return null;
  const secret = randomBytes(32).toString('hex');
  const row = await db.user.create({
    data: { name: 'Arena guest', email: emailFor(secret), passwordHash: '!', role: 'ARENA_GUEST' },
  });
  jar.set(cookieName, secret, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.APP_URL?.startsWith('https:'),
    path: '/',
    maxAge: 60 * 60 * 24 * 90,
  });
  return { id: row.id, guest: true };
}
const selectSub = {
  id: true,
  problemId: true,
  mode: true,
  verdict: true,
  passed: true,
  total: true,
  status: true,
  createdAt: true,
};
function elapsed(run: Assessment, now: Date) {
  const seconds = { ...(run.seconds as Record<string, number>) },
    id = run.questionIds[run.current];
  seconds[id] =
    (seconds[id] || 0) +
    Math.max(0, (Math.min(now.getTime(), run.endsAt.getTime()) - run.enteredAt.getTime()) / 1000);
  return seconds;
}
type RunRow = Prisma.AssessmentGetPayload<{
  include: { submissions: { select: typeof selectSub } };
}>;
export async function readRun(userId: string, id?: string): Promise<RunRow | null> {
  let row = await db.assessment.findFirst({
    where: { userId, ...(id ? { id } : { finishedAt: null }) },
    orderBy: { startedAt: 'desc' },
    include: { submissions: { select: selectSub, orderBy: { createdAt: 'desc' } } },
  });
  if (!row) return null;
  if (!row.finishedAt && row.endsAt.getTime() <= Date.now()) {
    await db.assessment.updateMany({
      where: { id: row.id, revision: row.revision, finishedAt: null },
      data: {
        finishedAt: row.endsAt,
        seconds: elapsed(row, row.endsAt),
        revision: { increment: 1 },
      },
    });
    return readRun(userId, row.id);
  }
  if (row.submissions.some((s) => s.status !== 'completed')) {
    for (const sub of row.submissions.filter((s) => s.status !== 'completed'))
      await pollSubmission(userId, sub.id).catch(() => undefined);
    row = await db.assessment.findUniqueOrThrow({
      where: { id: row.id },
      include: { submissions: { select: selectSub, orderBy: { createdAt: 'desc' } } },
    });
  }
  return row;
}
export async function startRun(
  owner: { id: string; guest: boolean },
  config: {
    count: number;
    duration: number;
    difficulty: Difficulty;
    pool: 'all' | 'learned';
    learned: string[];
  },
) {
  const current = await readRun(owner.id);
  if (current && !current.finishedAt) return current;
  let learned = config.learned;
  if (config.pool === 'learned' && !owner.guest) {
    const [checks, accepted] = await Promise.all([
      db.lessonProgress.findMany({
        where: { userId: owner.id, OR: [{ correct: true }, { completed: true }] },
        select: { lesson: { select: { topicId: true } } },
      }),
      db.submission.findMany({
        where: { userId: owner.id, mode: 'submit', verdict: 'Accepted' },
        select: { problem: { select: { topicId: true } } },
      }),
    ]);
    learned = [...checks.map((r) => r.lesson.topicId), ...accepted.map((r) => r.problem.topicId)];
  }
  const options = await db.problem.findMany({
    where: {
      status: 'PUBLISHED',
      topic: { status: 'PUBLISHED', module: { status: 'PUBLISHED' } },
      ...(config.pool === 'learned' ? { topicId: { in: learned } } : {}),
      ...(config.difficulty === 'Mixed'
        ? {}
        : {
            difficulty: {
              in: config.difficulty === 'Easy' ? ['Starter', 'Easy'] : [config.difficulty],
            },
          }),
    },
    select: { id: true },
  });
  if (options.length < config.count)
    throw new ApiError(
      422,
      'SMALL_POOL',
      `This pool has ${options.length} eligible problems. Choose a broader pool or fewer questions.`,
    );
  const questionIds = Array.from(
    { length: config.count },
    () => options.splice(randomInt(options.length), 1)[0].id,
  );
  try {
    const row = await db.assessment.create({
      data: {
        userId: owner.id,
        questionIds,
        endsAt: new Date(Date.now() + config.duration * 60000),
      },
    });
    return readRun(owner.id, row.id);
  } catch (error) {
    if ((error as { code: string }).code === 'P2002') return readRun(owner.id);
    throw error;
  }
}
export async function changeRun(
  userId: string,
  input: {
    id: string;
    revision: number;
    current?: number;
    finish?: boolean;
    draft?: { problemId: string; language: string; source: string };
  },
) {
  const run = await readRun(userId, input.id);
  if (!run) throw new ApiError(404, 'NOT_FOUND', 'Assessment unavailable.');
  if (run.finishedAt) return run;
  if (
    (input.current !== undefined && input.current >= run.questionIds.length) ||
    (input.draft && !run.questionIds.includes(input.draft.problemId))
  )
    throw new ApiError(400, 'INVALID_QUESTION', 'Choose a question in this assessment.');
  const now = new Date();
  const data: Prisma.AssessmentUpdateManyMutationInput = { revision: { increment: 1 } };
  if (input.draft)
    data.drafts = {
      ...(run.drafts as Record<string, string>),
      [input.draft.problemId + ':' + input.draft.language]: input.draft.source,
    };
  if (input.finish || (input.current !== undefined && input.current !== run.current)) {
    data.seconds = elapsed(run, now);
    data.enteredAt = now;
    data.current = input.current ?? run.current;
    if (input.finish) data.finishedAt = now;
  }
  const result = await db.assessment.updateMany({
    where: { id: run.id, userId, finishedAt: null, endsAt: { gt: now }, revision: input.revision },
    data,
  });
  if (result.count !== 1)
    throw new ApiError(409, 'CHANGED', 'Assessment changed. Reload its latest state.');
  return readRun(userId, run.id);
}
