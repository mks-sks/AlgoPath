import { z } from 'zod';
import { practiceDataSchema } from '@/lib/learner-state';
import type { Prisma } from '@prisma/client';
import { ApiError } from './http';
import { db } from './db';
import { defaultState } from '@/lib/learning';
import type { LearnerState, Language, Preferences } from '@/lib/types';
const timestamp = z.string().datetime();
export const preferencesSchema = z.object({
  experience: z.enum(['new', 'some', 'confident']),
  language: z.enum(['python', 'javascript', 'cpp']),
  goal: z.string().max(200),
  dailyMinutes: z.number().int().min(5).max(180),
  track: z.enum(['beginner', 'foundations', 'advanced']),
  onboardingComplete: z.boolean(),
});
export const learnerSchema = z
  .object({
    draftMode: z.literal('merge').optional(),
    preferences: preferencesSchema,
    practiceData: practiceDataSchema.optional(),
    lessons: z.record(
      z.string().max(100),
      z.object({
        position: z.number().int().min(0).max(100),
        completed: z.boolean(),
        correct: z.boolean(),
        updatedAt: timestamp,
      }),
    ),
    drafts: z.record(z.string().max(200), z.string().max(50000)),
    reviews: z
      .array(
        z.object({
          id: z.string().max(150),
          topicId: z.string().max(100),
          lessonId: z.string().max(100),
          dueAt: timestamp,
          interval: z.number().int().min(0).max(4),
          attempts: z.number().int().min(0).max(100000),
          lastCorrect: z.boolean().optional(),
        }),
      )
      .max(1000),
    notes: z
      .array(
        z.object({
          id: z.string().max(150),
          contextId: z.string().max(150),
          text: z.string().max(10000),
          updatedAt: timestamp,
        }),
      )
      .max(1000),
    submissions: z.array(z.unknown()).max(2000).default([]),
    hints: z.record(z.string().max(150), z.number().int().min(0).max(1000)),
    lastLessonId: z.string().max(100).optional(),
  })
  .refine(
    (state) =>
      Object.keys(state.lessons).length <= 1000 &&
      Object.keys(state.drafts).length <= 2000 &&
      Object.keys(state.hints).length <= 1000,
    'Too many saved records.',
  );
export async function getLearner(
  userId: string,
  client: Prisma.TransactionClient = db,
): Promise<LearnerState> {
  const [preferences, lessonRows, drafts, reviews, notes, submissions, hints] = await Promise.all([
    client.learningPreferences.findUnique({ where: { userId } }),
    client.lessonProgress.findMany({ where: { userId } }),
    client.codeDraft.findMany({ where: { userId } }),
    client.reviewItem.findMany({ where: { userId }, orderBy: { dueAt: 'asc' } }),
    client.note.findMany({ where: { userId }, orderBy: { updatedAt: 'desc' } }),
    client.submission.findMany({
      where: { userId, mode: 'submit' },
      select: {
        id: true,
        problemId: true,
        language: true,
        verdict: true,
        passed: true,
        total: true,
        createdAt: true,
        independent: true,
      },
      orderBy: { createdAt: 'desc' },
    }),
    client.hintEvent.groupBy({ by: ['contextId'], where: { userId }, _max: { level: true } }),
  ]);
  const state = defaultState();
  if (preferences) {
    state.practiceData = practiceDataSchema.parse(preferences.practiceData ?? {});
    state.preferences = {
      experience: preferences.experience,
      language: preferences.language,
      goal:
        preferences.goal === 'Learn the fundamentals'
          ? 'Build a strong foundation'
          : preferences.goal,
      dailyMinutes: preferences.dailyMinutes,
      track: preferences.track,
      onboardingComplete: preferences.onboardingComplete,
    } as Preferences;
    state.lastLessonId = preferences.lastLessonId ?? undefined;
  }
  for (const row of lessonRows)
    state.lessons[row.lessonId] = {
      position: row.position,
      completed: row.completed,
      correct: row.correct,
      updatedAt: row.updatedAt.toISOString(),
    };
  for (const draft of drafts) state.drafts[`${draft.problemId}:${draft.language}`] = draft.source;
  state.reviews = reviews.map((row) => ({
    id: row.id.slice(userId.length + 1),
    topicId: row.topicId,
    lessonId: row.lessonId,
    dueAt: row.dueAt.toISOString(),
    interval: row.interval,
    attempts: row.attempts,
    lastCorrect: row.lastCorrect ?? undefined,
  }));
  state.notes = notes.map((row) => ({
    id: row.id.slice(userId.length + 1),
    contextId: row.contextId,
    text: row.text,
    updatedAt: row.updatedAt.toISOString(),
  }));
  state.submissions = submissions.map((row) => ({
    ...(row.independent ? { independent: true } : {}),
    id: row.id,
    problemId: row.problemId,
    language: row.language as Language,
    verdict: row.verdict ?? 'Pending',
    passed: row.passed,
    total: row.total,
    createdAt: row.createdAt.toISOString(),
  }));
  state.hints = Object.fromEntries(hints.map((row) => [row.contextId, row._max.level ?? 0]));
  return state;
}
export async function writeLearner(userId: string, input: unknown, expectedRevision?: number) {
  const state = learnerSchema.parse(input);
  const revision =
    expectedRevision ??
    (await db.user.findUniqueOrThrow({ where: { id: userId }, select: { learnerRevision: true } }))
      .learnerRevision;
  const [lessonRows, problemRows, topicRows] = await Promise.all([
    db.lesson.findMany({ select: { id: true } }),
    db.problem.findMany({ select: { id: true } }),
    db.topic.findMany({ select: { id: true } }),
  ]);
  const lessonIds = new Set(lessonRows.map((item) => item.id)),
    problemIds = new Set(problemRows.map((item) => item.id)),
    topicIds = new Set(topicRows.map((item) => item.id));
  await db.$transaction(
    async (tx) => {
      const claimed = await tx.user.updateMany({
        where: { id: userId, learnerRevision: revision },
        data: { learnerRevision: { increment: 1 } },
      });
      if (claimed.count !== 1)
        throw new ApiError(
          409,
          'REVISION_CONFLICT',
          'Your progress changed in another tab or device. Merge the latest changes and retry.',
        );
      if (state.draftMode === 'merge' && state.practiceData) {
        const previous = await tx.learningPreferences.findUnique({
          where: { userId },
          select: { practiceData: true },
        });
        const saved = practiceDataSchema.parse(previous?.practiceData ?? {}).blindDrafts;
        if (saved || Object.keys(state.practiceData.blindDrafts ?? {}).length)
          state.practiceData.blindDrafts = { ...saved, ...state.practiceData.blindDrafts };
        else delete state.practiceData.blindDrafts;
      }
      await tx.learningPreferences.upsert({
        where: { userId },
        create: {
          userId,
          ...state.preferences,
          practiceData: state.practiceData,
          lastLessonId: lessonIds.has(state.lastLessonId ?? '') ? state.lastLessonId : undefined,
        },
        update: {
          ...state.preferences,
          practiceData: state.practiceData,
          lastLessonId: lessonIds.has(state.lastLessonId ?? '') ? state.lastLessonId : undefined,
        },
      });
      for (const [lessonId, record] of Object.entries(state.lessons)) {
        if (!lessonIds.has(lessonId)) continue;
        const data = {
          position: record.position,
          completed: record.completed,
          correct: record.correct,
          updatedAt: new Date(record.updatedAt),
        };
        await tx.lessonProgress.upsert({
          where: { userId_lessonId: { userId, lessonId } },
          create: { userId, lessonId, ...data },
          update: data,
        });
      }
      const drafts = Object.entries(state.drafts).flatMap(([key, source]) => {
        const [problemId, language, extra] = key.split(':');
        if (
          extra !== undefined ||
          !problemIds.has(problemId) ||
          !['python', 'javascript', 'cpp'].includes(language)
        )
          return [];
        return [{ problemId, language, source }];
      });
      // One parameterized statement per batch keeps large imports independent
      // of the network round trip between the app and managed PostgreSQL.
      if (drafts.length)
        await tx.$executeRaw`
        INSERT INTO "CodeDraft" ("userId","problemId","language","source","updatedAt")
        SELECT ${userId}, d."problemId", d.language, d.source, CURRENT_TIMESTAMP
        FROM jsonb_to_recordset(${JSON.stringify(drafts)}::jsonb)
          AS d("problemId" text, language text, source text)
        ON CONFLICT ("userId","problemId","language") DO UPDATE
          SET "source" = EXCLUDED."source", "updatedAt" = EXCLUDED."updatedAt"
      `;
      await tx.note.deleteMany({
        where: { userId, id: { notIn: state.notes.map((note) => `${userId}:${note.id}`) } },
      });
      for (const note of state.notes) {
        const id = `${userId}:${note.id}`;
        await tx.note.upsert({
          where: { id },
          create: {
            id,
            userId,
            contextId: note.contextId,
            text: note.text,
            updatedAt: new Date(note.updatedAt),
          },
          update: {
            contextId: note.contextId,
            text: note.text,
            updatedAt: new Date(note.updatedAt),
          },
        });
      }
      for (const review of state.reviews) {
        if (!lessonIds.has(review.lessonId) || !topicIds.has(review.topicId)) continue;
        const { id, ...data } = review;
        await tx.reviewItem.upsert({
          where: { id: `${userId}:${id}` },
          create: { ...data, id: `${userId}:${id}`, userId },
          update: data,
        });
      }
      for (const [contextId, level] of Object.entries(state.hints)) {
        if (!problemIds.has(contextId) && !lessonIds.has(contextId)) continue;
        const current = await tx.hintEvent.aggregate({
          where: { userId, contextId },
          _max: { level: true },
        });
        if (level > (current._max.level ?? 0))
          await tx.hintEvent.create({ data: { userId, contextId, level, source: 'authored' } });
      }
      // Client snapshots cannot create or modify judge verdicts, skills, or independent-solve evidence.
    },
    { timeout: 15000 },
  );
}

export async function saveLearner(userId: string, input: unknown, expectedRevision?: number) {
  await writeLearner(userId, input, expectedRevision);
  return getLearner(userId);
}

export async function getLearnerEnvelope(
  userId: string,
): Promise<{ state: LearnerState; revision: number }> {
  return db.$transaction(
    async (tx) => {
      const user = await tx.user.findUniqueOrThrow({
        where: { id: userId },
        select: { learnerRevision: true },
      });
      const state = await getLearner(userId, tx);
      return { state, revision: user.learnerRevision };
    },
    { isolationLevel: 'RepeatableRead', timeout: 15000 },
  );
}
