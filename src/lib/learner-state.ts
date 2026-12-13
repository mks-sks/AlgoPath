import { z } from 'zod';
import type { LearnerState, LessonRecord, NoteRecord, Preferences } from './types';

export const emptyState = (): LearnerState => ({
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
});
const time = z.string().datetime();
const lessonSchema = z.object({
  position: z.number().int().min(0).max(100),
  completed: z.boolean(),
  correct: z.boolean(),
  updatedAt: time,
});
const noteSchema = z.object({
  id: z.string(),
  contextId: z.string(),
  text: z.string(),
  updatedAt: time,
});
const reviewSchema = z.object({
  id: z.string(),
  topicId: z.string(),
  lessonId: z.string(),
  dueAt: time,
  interval: z.number().int().min(0).max(4),
  attempts: z.number().int().min(0),
  lastCorrect: z.boolean().optional(),
});
const submissionSchema = z.object({
  independent: z.boolean().optional(),
  id: z.string(),
  problemId: z.string(),
  language: z.enum(['python', 'javascript', 'cpp']),
  verdict: z.string(),
  passed: z.number(),
  total: z.number(),
  createdAt: time,
});
const preferenceSchema = z.object({
  experience: z.enum(['new', 'some', 'confident']).catch('new'),
  language: z.enum(['python', 'javascript', 'cpp']).catch('python'),
  goal: z.string().max(200).catch('Build a strong foundation'),
  dailyMinutes: z.number().int().min(5).max(180).catch(20),
  track: z.enum(['beginner', 'foundations', 'advanced']).catch('beginner'),
  onboardingComplete: z.boolean().catch(false),
});
export const practiceDataSchema = z.object({
  draftLanguages: z.record(z.string().max(180), z.enum(['python', 'javascript', 'cpp'])).optional(),
  missedChecks: z.record(z.string().max(150), z.boolean()).optional(),
  blindDrafts: z.record(z.string().max(180), z.string().max(50000)).optional(),
  checks: z.record(z.string().max(150), z.boolean()).optional(),
  skippedTopics: z.record(z.string().max(150), z.boolean()).optional(),
  bookmarks: z.record(z.string().max(150), z.boolean()).default({}),
  recent: z.record(z.string().max(150), time).default({}),
  activity: z.record(z.string().regex(/^\d{4}-\d{2}-\d{2}$/), z.boolean()).default({}),
});
export function sanitizeState(input: unknown): LearnerState {
  const base = emptyState();
  if (!input || typeof input !== 'object' || Array.isArray(input)) return base;
  const data = input as Record<string, unknown>;
  const records = <T>(value: unknown, schema: z.ZodType<T>): Record<string, T> => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
    return Object.fromEntries(
      Object.entries(value).flatMap(([key, entry]) => {
        const parsed = schema.safeParse(entry);
        return parsed.success ? [[key, parsed.data]] : [];
      }),
    );
  };
  const entries = <T>(value: unknown, schema: z.ZodType<T>): T[] =>
    Array.isArray(value)
      ? value.flatMap((entry) => {
          const parsed = schema.safeParse(entry);
          return parsed.success ? [parsed.data] : [];
        })
      : [];
  return {
    ...base,
    practiceData: practiceDataSchema
      .catch({ bookmarks: {}, recent: {}, activity: {} })
      .parse(data.practiceData ?? {}),
    preferences: preferenceSchema.parse(
      data.preferences && typeof data.preferences === 'object' ? data.preferences : {},
    ),
    lessons: records(data.lessons, lessonSchema),
    drafts: records(data.drafts, z.string()),
    notes: entries(data.notes, noteSchema),
    reviews: entries(data.reviews, reviewSchema),
    submissions: entries(data.submissions, submissionSchema),
    hints: records(data.hints, z.number().int().min(0)),
    lastLessonId: typeof data.lastLessonId === 'string' ? data.lastLessonId : undefined,
  };
}
export function restoreState(raw: string | null): LearnerState {
  if (!raw) return emptyState();
  try {
    return sanitizeState(JSON.parse(raw));
  } catch {
    return emptyState();
  }
}
export function nextReviewDate(interval: number, correct: boolean, now = new Date()) {
  const intervals = [1, 3, 7, 14, 30];
  const next = correct ? Math.min(interval + 1, intervals.length - 1) : 0;
  return {
    interval: next,
    dueAt: new Date(now.getTime() + intervals[next] * 86400000).toISOString(),
  };
}

export interface PersistedLearner {
  version: 2;
  owner: string;
  state: LearnerState;
  base: LearnerState;
  dirty: boolean;
  generation: number;
  revision?: number;
  guestImport?: { key: string; fingerprint: string };
}
export const learnerStorageKey = (owner: string) => `algopath:${owner}:v2`;
export function newEnvelope(owner: string, state = emptyState()): PersistedLearner {
  return { version: 2, owner, state, base: emptyState(), dirty: false, generation: 0 };
}
export function restoreEnvelope(
  raw: string | null,
  owner: string,
  legacyRaw?: string | null,
): PersistedLearner {
  if (raw) {
    try {
      const value = JSON.parse(raw);
      if (value.version === 2 && value.owner === owner) {
        return {
          version: 2,
          owner,
          state: sanitizeState(value.state),
          base: sanitizeState(value.base),
          dirty: value.dirty === true,
          generation:
            Number.isSafeInteger(value.generation) && value.generation >= 0 ? value.generation : 0,
          revision:
            Number.isSafeInteger(value.revision) && value.revision >= 0
              ? value.revision
              : undefined,
          guestImport:
            value.guestImport &&
            typeof value.guestImport.key === 'string' &&
            typeof value.guestImport.fingerprint === 'string'
              ? value.guestImport
              : undefined,
        };
      }
    } catch {
      /* Invalid local data must not prevent learning. */
    }
  }
  const state = restoreState(legacyRaw ?? null);
  return { ...newEnvelope(owner, state), dirty: hasLearningData(state) };
}
function stable(value: unknown): string {
  if (value === undefined) return 'undefined';
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(stable).join(',')}]`;
  const object = value as Record<string, unknown>;
  return `{${Object.keys(object)
    .sort()
    .map((key) => `${JSON.stringify(key)}:${stable(object[key])}`)
    .join(',')}}`;
}
export function fingerprint(value: string): string {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) hash = Math.imul(hash ^ value.charCodeAt(i), 16777619);
  return (hash >>> 0).toString(36);
}
const lessonContent = (value: LessonRecord | undefined) =>
  value
    ? { position: value.position, completed: value.completed, correct: value.correct }
    : undefined;
const noteContent = (value: NoteRecord | undefined) =>
  value ? { contextId: value.contextId, text: value.text } : undefined;
export function hasLearningData(state: LearnerState): boolean {
  return (
    Object.values(state.practiceData?.bookmarks ?? {}).some(Boolean) ||
    Object.keys(state.practiceData?.recent ?? {}).length > 0 ||
    state.preferences.onboardingComplete ||
    Object.keys(state.lessons).length > 0 ||
    Object.keys(state.drafts).length > 0 ||
    state.notes.length > 0 ||
    state.reviews.length > 0
  );
}
export function hasLocalChanges(state: LearnerState, base: LearnerState): boolean {
  const content = (s: LearnerState) => ({
    preferences: s.preferences,
    practiceData: s.practiceData ?? { bookmarks: {}, recent: {}, activity: {} },
    lessons: Object.fromEntries(
      Object.entries(s.lessons).map(([id, value]) => [id, lessonContent(value)]),
    ),
    drafts: s.drafts,
    notes: [...s.notes]
      .sort((a, b) => a.id.localeCompare(b.id))
      .map(({ id, contextId, text }) => ({ id, contextId, text })),
    reviews: [...s.reviews].sort((a, b) => a.id.localeCompare(b.id)),
    hints: s.hints,
    lastLessonId: s.lastLessonId,
  });
  return stable(content(state)) !== stable(content(base));
}

/** Three-way merge: preserve unsynced edits while accepting server-only changes.
 * Submissions always come from the server; a local snapshot cannot award verdicts.
 * Concurrent draft versions are preserved as review notes instead of discarded.
 */
export function mergeLearnerStates(
  base: LearnerState,
  local: LearnerState,
  remote: LearnerState,
): { state: LearnerState; conflicts: number } {
  const state: LearnerState = {
    ...remote,
    preferences: { ...remote.preferences },
    lessons: { ...remote.lessons },
    drafts: { ...remote.drafts },
    notes: [...remote.notes],
    reviews: [...remote.reviews],
    hints: { ...remote.hints },
    submissions: [...remote.submissions],
  };
  const bookmarks = { ...remote.practiceData?.bookmarks };
  for (const [id, saved] of Object.entries(local.practiceData?.bookmarks ?? {})) {
    if (saved !== base.practiceData?.bookmarks[id]) bookmarks[id] = saved;
  }
  const recent = { ...remote.practiceData?.recent };
  for (const [id, time] of Object.entries(local.practiceData?.recent ?? {})) {
    if (!recent[id] || recent[id] < time) recent[id] = time;
  }
  const draftLanguages = { ...remote.practiceData?.draftLanguages };
  for (const [key, language] of Object.entries(local.practiceData?.draftLanguages ?? {})) {
    if (language !== base.practiceData?.draftLanguages?.[key]) draftLanguages[key] = language;
  }
  const blindDrafts = { ...remote.practiceData?.blindDrafts };
  for (const [key, source] of Object.entries(local.practiceData?.blindDrafts ?? {})) {
    if (source !== base.practiceData?.blindDrafts?.[key]) blindDrafts[key] = source;
  }
  const missedChecks = { ...remote.practiceData?.missedChecks };
  for (const [id, missed] of Object.entries(local.practiceData?.missedChecks ?? {})) {
    if (missed !== base.practiceData?.missedChecks?.[id]) missedChecks[id] = missed;
  }
  const skippedTopics = { ...remote.practiceData?.skippedTopics };
  for (const [id, skipped] of Object.entries(local.practiceData?.skippedTopics ?? {})) {
    if (skipped !== base.practiceData?.skippedTopics?.[id]) skippedTopics[id] = skipped;
  }
  state.practiceData = {
    ...(Object.keys(missedChecks).length ? { missedChecks } : {}),
    ...(Object.keys(draftLanguages).length ? { draftLanguages } : {}),
    ...(Object.keys(blindDrafts).length ? { blindDrafts } : {}),
    ...(Object.keys(skippedTopics).length ? { skippedTopics } : {}),
    bookmarks,
    recent,
    ...(local.practiceData?.checks || remote.practiceData?.checks
      ? { checks: { ...remote.practiceData?.checks, ...local.practiceData?.checks } }
      : {}),
    activity: { ...remote.practiceData?.activity, ...local.practiceData?.activity },
  };
  let conflicts = 0;
  for (const key of Object.keys(local.preferences) as (keyof Preferences)[])
    if (local.preferences[key] !== base.preferences[key])
      Object.assign(state.preferences, { [key]: local.preferences[key] });
  for (const [id, record] of Object.entries(local.lessons)) {
    if (stable(lessonContent(record)) === stable(lessonContent(base.lessons[id]))) continue;
    const other = remote.lessons[id];
    const remoteChanged = stable(lessonContent(other)) !== stable(lessonContent(base.lessons[id]));
    const chosen =
      remoteChanged && other && Date.parse(other.updatedAt) > Date.parse(record.updatedAt)
        ? other
        : record;
    state.lessons[id] = {
      ...chosen,
      completed: Boolean(record.completed || other?.completed),
      correct: chosen.correct,
    };
  }
  const notes = new Map(remote.notes.map((note) => [note.id, note]));
  const preserve = (contextId: string, label: string, text: string) => {
    const hash = fingerprint(`${contextId}:${text}`);
    for (let offset = 0; offset < text.length; offset += 8500) {
      const id = `sync-copy-${hash}-${offset}`;
      if (!notes.has(id))
        notes.set(id, {
          id,
          contextId,
          text: `${label}${text.length > 8500 ? ` (part ${Math.floor(offset / 8500) + 1})` : ''}\n\n${text.slice(offset, offset + 8500)}`,
          updatedAt: new Date().toISOString(),
        });
    }
  };
  for (const [key, source] of Object.entries(local.drafts)) {
    if (source === base.drafts[key]) continue;
    const other = remote.drafts[key];
    if (other !== undefined && other !== base.drafts[key] && other !== source) {
      conflicts++;
      const [contextId, language] = key.split(':');
      preserve(
        contextId,
        `A ${language} draft from another session was preserved during sync. Your current draft remains in the editor.`,
        other,
      );
    }
    state.drafts[key] = source;
  }
  const baseNotes = new Map(base.notes.map((note) => [note.id, note])),
    localNotes = new Map(local.notes.map((note) => [note.id, note]));
  for (const [id, note] of localNotes) {
    const previous = baseNotes.get(id);
    if (stable(noteContent(note)) === stable(noteContent(previous))) continue;
    const other = notes.get(id);
    if (
      other &&
      stable(noteContent(other)) !== stable(noteContent(previous)) &&
      stable(noteContent(other)) !== stable(noteContent(note))
    ) {
      conflicts++;
      preserve(
        other.contextId,
        'A note from another session was preserved during sync.',
        other.text,
      );
    }
    notes.set(id, note);
  }
  for (const [id, note] of baseNotes)
    if (!localNotes.has(id)) {
      const other = notes.get(id);
      if (!other || stable(noteContent(other)) === stable(noteContent(note))) notes.delete(id);
      else conflicts++;
    }
  state.notes = [...notes.values()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const baseReviews = new Map(base.reviews.map((review) => [review.id, review])),
    reviews = new Map(remote.reviews.map((review) => [review.id, review]));
  for (const review of local.reviews) {
    if (stable(review) === stable(baseReviews.get(review.id))) continue;
    const other = reviews.get(review.id);
    if (!other || review.attempts >= other.attempts) reviews.set(review.id, review);
  }
  state.reviews = [...reviews.values()];
  for (const [id, count] of Object.entries(local.hints))
    state.hints[id] = Math.max(count, state.hints[id] ?? 0);
  if (local.lastLessonId !== base.lastLessonId) state.lastLessonId = local.lastLessonId;
  return { state, conflicts };
}
