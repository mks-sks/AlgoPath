'use client';
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  type ReactNode,
} from 'react';
import { SessionProvider, useSession } from 'next-auth/react';
import { learnerWrite } from '@/lib/learner-write';
import { CurriculumProvider } from './curriculum-provider';
import type { LearnerState, Preferences, Language, SubmissionRecord } from '@/lib/types';
import {
  emptyState,
  nextReviewDate,
  restoreEnvelope,
  newEnvelope,
  learnerStorageKey,
  mergeLearnerStates,
  hasLocalChanges,
  hasLearningData,
  fingerprint,
  sanitizeState,
  type PersistedLearner,
} from '@/lib/learner-state';
function earnedDay(state: LearnerState, id?: string) {
  const data = state.practiceData ?? { bookmarks: {}, recent: {}, activity: {} };
  return {
    ...data,
    ...(id ? { checks: { ...data.checks, [id]: true } } : {}),
    activity: { ...data.activity, [new Date().toISOString().slice(0, 10)]: true },
  };
}
interface LearnerContext {
  state: LearnerState;
  ready: boolean;
  syncStatus: 'local' | 'saving' | 'saved' | 'error';
  syncError: string;
  retrySync: () => void;
  toggleBookmark: (id: string) => void;
  rememberProblem: (id: string) => void;
  updatePreferences: (value: Partial<Preferences>) => void;
  savePosition: (lessonId: string, position: number) => void;
  recordAnswer: (lessonId: string, correct: boolean) => void;
  completeLesson: (lessonId: string, topicId: string, correct: boolean) => void;
  rememberLanguage: (key: string, language: Language) => void;
  saveDraft: (id: string, language: Language, source: string, scope?: 'boss' | 'shuffle') => void;
  recordSubmission: (record: SubmissionRecord) => void;
  recordHint: (id: string) => void;
  addNote: (id: string, text: string) => void;
  deleteNote: (id: string) => void;
  completeReview: (id: string, correct: boolean) => void;
  skipTopics: (topicIds: string[], skip?: boolean) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  focus: boolean;
  setFocus: (value: boolean) => void;
}
const Context = createContext<LearnerContext | null>(null);
const initialState = emptyState();
function load(owner: string): PersistedLearner {
  try {
    return restoreEnvelope(
      localStorage.getItem(learnerStorageKey(owner)),
      owner,
      localStorage.getItem(`algopath:${owner}:v1`),
    );
  } catch {
    return newEnvelope(owner);
  }
}
export function Providers({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <CurriculumProvider>
        <LearnerProvider>{children}</LearnerProvider>
      </CurriculumProvider>
    </SessionProvider>
  );
}
function LearnerProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession();
  const owner =
    status === 'authenticated' && session?.user?.id
      ? session.user.id
      : status === 'unauthenticated'
        ? 'guest'
        : null;
  const [stored, setStored] = useState<PersistedLearner | null>(null),
    [loaded, setLoaded] = useState(false),
    [syncStatus, setSyncStatus] = useState<LearnerContext['syncStatus']>('local'),
    [syncError, setSyncError] = useState(''),
    [retry, setRetry] = useState(0),
    [theme, setTheme] = useState<'light' | 'dark'>('light'),
    [focus, setFocus] = useState(false);
  const inFlight = useRef<AbortController | null>(null);
  const ready = loaded && stored?.owner === owner;
  const state = stored?.owner === owner ? stored.state : initialState;
  useEffect(() => {
    try {
      const saved = localStorage.getItem('algopath:theme');
      const next = saved === 'dark' ? 'dark' : 'light';
      setTheme(next);
      document.documentElement.dataset.theme = next;
    } catch {
      /* Theme preferences are optional when storage is unavailable. */
    }
  }, []);
  useEffect(() => {
    if (!owner) return;
    let active = true;
    const controller = new AbortController();
    inFlight.current?.abort();
    inFlight.current = null;
    setLoaded(false);
    const local = load(owner);
    setStored(local);
    setSyncError('');
    if (owner === 'guest') {
      setLoaded(true);
      setSyncStatus('local');
      // Restore only results tied to this browser's anonymous judging session.
      void fetch('/api/arena/progress', { signal: controller.signal, cache: 'no-store' })
        .then(async (res) => {
          if (!res.ok) return;
          const { submissions } = (await res.json()) as { submissions: SubmissionRecord[] };
          if (!active || !submissions.length) return;
          setStored((current) => {
            if (current?.owner !== owner) return current;
            const records = new Map(current.state.submissions.map((r) => [r.id, r]));
            for (const row of submissions)
              if (row.verdict !== 'Pending' || !records.has(row.id)) records.set(row.id, row);
            return {
              ...current,
              state: {
                ...current.state,
                submissions: [...records.values()].sort((a, b) =>
                  b.createdAt.localeCompare(a.createdAt),
                ),
              },
            };
          });
        })
        .catch(() => undefined);
      return () => {
        active = false;
        controller.abort();
      };
    }
    fetch('/api/learner', { signal: controller.signal, cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok)
          throw new Error('Account sync is unavailable. Pending work is kept on this device.');
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        if (!Number.isSafeInteger(data.revision))
          throw new Error('The server could not load a valid progress revision.');
        const server = sanitizeState(data.state);
        const latest = load(owner);
        let merged = latest.dirty
          ? mergeLearnerStates(latest.base, latest.state, server).state
          : server;
        let guestImport = latest.guestImport;
        if (!hasLearningData(server) && !hasLearningData(merged)) {
          const guest = load('guest');
          if (hasLearningData(guest.state)) {
            merged = mergeLearnerStates(emptyState(), guest.state, server).state;
            try {
              const key =
                localStorage.getItem(learnerStorageKey('guest')) !== null
                  ? learnerStorageKey('guest')
                  : 'algopath:guest:v1';
              const raw = localStorage.getItem(key);
              if (raw) guestImport = { key, fingerprint: fingerprint(raw) };
            } catch {
              /* Import can still be synchronized without removing the guest copy. */
            }
          }
        }
        setStored({
          ...latest,
          state: merged,
          base: server,
          revision: data.revision,
          dirty: hasLocalChanges(merged, server),
          guestImport,
        });
        setSyncStatus('saved');
      })
      .catch((error) => {
        if (active && error.name !== 'AbortError') {
          setSyncStatus('error');
          setSyncError(error.message);
        }
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
      controller.abort();
      inFlight.current?.abort();
      inFlight.current = null;
    };
  }, [owner, retry]);
  // Persist the complete dirty envelope before any debounce or network request.
  useEffect(() => {
    if (!ready || !stored || stored.owner !== owner) return;
    try {
      localStorage.setItem(learnerStorageKey(stored.owner), JSON.stringify(stored));
      localStorage.removeItem(`algopath:${stored.owner}:v1`);
    } catch {
      setSyncStatus('error');
      setSyncError(
        'Device storage is unavailable or full. Keep this page open until account sync succeeds.',
      );
    }
  }, [stored, owner, ready]);
  // Only one PUT can be in flight. Changing a draft never aborts an earlier write.
  useEffect(() => {
    if (
      !ready ||
      !stored ||
      stored.owner !== owner ||
      owner === 'guest' ||
      stored.revision === undefined ||
      !stored.dirty ||
      inFlight.current
    )
      return;
    const snapshot = stored;
    const timer = setTimeout(async () => {
      if (inFlight.current) return;
      const controller = new AbortController();
      inFlight.current = controller;
      setSyncStatus('saving');
      try {
        const write = learnerWrite(snapshot.state, snapshot.base);
        const response = await fetch('/api/learner', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', 'If-Match': String(snapshot.revision) },
          body: write.body,
          signal: controller.signal,
        });
        const data = await response.json();
        if (response.status === 409 && data.state && Number.isSafeInteger(data.revision)) {
          const remote = sanitizeState(data.state);
          setStored((current) => {
            if (!current || current.owner !== snapshot.owner) return current;
            const merged = mergeLearnerStates(current.base, current.state, remote);
            return {
              ...current,
              state: merged.state,
              base: remote,
              revision: data.revision,
              dirty: hasLocalChanges(merged.state, remote),
            };
          });
          setSyncStatus('saved');
          return;
        }
        if (!response.ok)
          throw new Error(
            data.error?.message ||
              'Could not sync. Your pending work remains saved on this device.',
          );
        if (!Number.isSafeInteger(data.revision))
          throw new Error('The server did not confirm this save. Your pending work is retained.');
        const remote = sanitizeState(data.state);
        // Remove a guest copy only after its imported snapshot is acknowledged, and
        // only if no other tab has changed that guest copy in the meantime.
        if (snapshot.guestImport && !write.partial) {
          try {
            const raw = localStorage.getItem(snapshot.guestImport.key);
            if (raw && fingerprint(raw) === snapshot.guestImport.fingerprint)
              localStorage.removeItem(snapshot.guestImport.key);
          } catch {
            /* Keeping an extra guest copy is safer than losing one. */
          }
        }
        setStored((current) => {
          if (!current || current.owner !== snapshot.owner) return current;
          const merged =
            !write.partial && current.generation === snapshot.generation
              ? remote
              : mergeLearnerStates(write.acknowledged, current.state, remote).state;
          return {
            ...current,
            state: merged,
            base: remote,
            revision: data.revision,
            dirty: hasLocalChanges(merged, remote),
            guestImport: write.partial ? snapshot.guestImport : undefined,
          };
        });
        setSyncStatus(write.partial ? 'saving' : 'saved');
        setSyncError('');
      } catch (error) {
        if (error instanceof Error && error.name !== 'AbortError') {
          setSyncStatus('error');
          setSyncError(error.message);
        }
      } finally {
        if (inFlight.current === controller) inFlight.current = null;
      }
    }, 650);
    return () => clearTimeout(timer);
  }, [stored, owner, ready]);
  // A same-account update in another tab is merged rather than silently replaced.
  useEffect(() => {
    if (!owner) return;
    const receive = (event: StorageEvent) => {
      if (event.key !== learnerStorageKey(owner) || !event.newValue) return;
      const other = restoreEnvelope(event.newValue, owner);
      setStored((current) => {
        if (!current || current.owner !== owner) return current;
        const newerBase = (other.revision ?? -1) > (current.revision ?? -1) ? other : current;
        const merged = mergeLearnerStates(current.base, current.state, other.state).state;
        if (
          !hasLocalChanges(merged, current.state) &&
          newerBase.revision === current.revision &&
          JSON.stringify(newerBase.state.submissions) === JSON.stringify(current.state.submissions)
        )
          return current;
        return {
          ...current,
          state: { ...merged, submissions: newerBase.state.submissions },
          base: newerBase.base,
          revision: newerBase.revision,
          dirty: hasLocalChanges(merged, newerBase.base),
          generation: Math.max(current.generation, other.generation) + 1,
        };
      });
    };
    window.addEventListener('storage', receive);
    return () => window.removeEventListener('storage', receive);
  }, [owner]);
  const change = useCallback(
    (update: (current: LearnerState) => LearnerState) => {
      if (!ready || !owner) return;
      setStored((current) => {
        if (!current || current.owner !== owner) return current;
        return {
          ...current,
          state: update(current.state),
          dirty: true,
          generation: current.generation + 1,
        };
      });
    },
    [owner, ready],
  );
  const updatePreferences = useCallback(
    (value: Partial<Preferences>) =>
      change((s) => ({ ...s, preferences: { ...s.preferences, ...value } })),
    [change],
  );
  const savePosition = useCallback(
    (id: string, position: number) =>
      change((s) => ({
        ...s,
        lastLessonId: id,
        lessons: {
          ...s.lessons,
          [id]: {
            ...s.lessons[id],
            position,
            completed: s.lessons[id]?.completed || false,
            correct: s.lessons[id]?.correct || false,
            updatedAt: new Date().toISOString(),
          },
        },
      })),
    [change],
  );
  const recordAnswer = useCallback(
    (id: string, correct: boolean) =>
      change((s) => ({
        ...s,
        practiceData: {
          ...(correct
            ? earnedDay(s, id)
            : (s.practiceData ?? { bookmarks: {}, recent: {}, activity: {} })),
          missedChecks: { ...s.practiceData?.missedChecks, [id]: !correct },
        },
        lessons: {
          ...s.lessons,
          [id]: {
            position: s.lessons[id]?.position || 0,
            completed: s.lessons[id]?.completed || false,
            correct,
            updatedAt: new Date().toISOString(),
          },
        },
      })),
    [change],
  );
  const completeLesson = useCallback(
    (id: string, topicId: string, correct: boolean) =>
      change((s) => ({
        ...s,
        lastLessonId: id,
        lessons: {
          ...s.lessons,
          [id]: {
            position: 4,
            completed: correct || s.lessons[id]?.completed || false,
            correct: correct || s.lessons[id]?.completed || false,
            updatedAt: new Date().toISOString(),
          },
        },
        reviews: s.reviews.some((r) => r.lessonId === id)
          ? s.reviews
          : [
              ...s.reviews,
              {
                id: `review-${id}`,
                topicId,
                lessonId: id,
                dueAt: new Date(Date.now() + 86400000).toISOString(),
                interval: 0,
                attempts: 0,
              },
            ],
      })),
    [change],
  );
  const rememberLanguage = useCallback(
    (key: string, language: Language) =>
      change((s) => {
        const data = s.practiceData ?? { bookmarks: {}, recent: {}, activity: {} };
        return {
          ...s,
          practiceData: {
            ...data,
            draftLanguages: { ...data.draftLanguages, [key]: language },
          },
        };
      }),
    [change],
  );
  const saveDraft = useCallback(
    (id: string, language: Language, source: string, scope?: 'boss' | 'shuffle') =>
      change((s) => {
        const key = id + ':' + language;
        if (!scope) return { ...s, drafts: { ...s.drafts, [key]: source } };
        const data = s.practiceData ?? { bookmarks: {}, recent: {}, activity: {} };
        return {
          ...s,
          practiceData: {
            ...data,
            blindDrafts: { ...data.blindDrafts, [scope + ':' + key]: source },
          },
        };
      }),
    [change],
  );
  const recordSubmission = useCallback(
    (record: SubmissionRecord) =>
      change((s) => ({
        ...s,
        submissions: [record, ...s.submissions.filter((v) => v.id !== record.id)],
      })),
    [change],
  );
  const pendingSubmission = state.submissions.find((s) => s.verdict === 'Pending');
  useEffect(() => {
    if (!ready || !pendingSubmission) return;
    const controller = new AbortController();
    const update = async () => {
      try {
        const response = await fetch(
          '/api/judge?id=' +
            encodeURIComponent(pendingSubmission.id) +
            (owner === 'guest' ? '&arena=1' : ''),
          { cache: 'no-store', signal: controller.signal },
        );
        if (!response.ok) return;
        const data = await response.json();
        if (!controller.signal.aborted && data.status === 'completed' && data.verdict)
          recordSubmission({
            ...pendingSubmission,
            verdict: data.verdict,
            passed: data.passed,
            total: data.total,
            independent: data.independent,
          });
      } catch {
        /* A later poll can resume when the connection returns. */
      }
    };
    const timer = setInterval(() => void update(), 5000);
    return () => {
      clearInterval(timer);
      controller.abort();
    };
  }, [pendingSubmission, owner, ready, recordSubmission]);
  const recordHint = useCallback(
    (id: string) => change((s) => ({ ...s, hints: { ...s.hints, [id]: (s.hints[id] || 0) + 1 } })),
    [change],
  );
  const addNote = useCallback(
    (id: string, text: string) => {
      if (!text.trim()) return;
      change((s) => ({
        ...s,
        notes: [
          {
            id: crypto.randomUUID(),
            contextId: id,
            text: text.trim(),
            updatedAt: new Date().toISOString(),
          },
          ...s.notes,
        ],
      }));
    },
    [change],
  );
  const deleteNote = useCallback(
    (id: string) => change((s) => ({ ...s, notes: s.notes.filter((n) => n.id !== id) })),
    [change],
  );
  const completeReview = useCallback(
    (id: string, correct: boolean) =>
      change((s) => ({
        ...s,
        ...(correct ? { practiceData: earnedDay(s) } : {}),
        reviews: s.reviews.map((r) =>
          r.id !== id
            ? r
            : {
                ...r,
                ...nextReviewDate(r.interval, correct),
                attempts: r.attempts + 1,
                lastCorrect: correct,
              },
        ),
      })),
    [change],
  );
  const toggleBookmark = (id: string) =>
    change((s) => {
      const data = s.practiceData ?? { bookmarks: {}, recent: {}, activity: {} };
      return {
        ...s,
        practiceData: { ...data, bookmarks: { ...data.bookmarks, [id]: !data.bookmarks[id] } },
      };
    });
  const rememberProblem = useCallback(
    (id: string) =>
      change((s) => {
        const data = s.practiceData ?? { bookmarks: {}, recent: {}, activity: {} };
        return {
          ...s,
          practiceData: { ...data, recent: { ...data.recent, [id]: new Date().toISOString() } },
        };
      }),
    [change],
  );
  const skipTopics = useCallback(
    (topicIds: string[], skip = true) =>
      change((s) => {
        const data = s.practiceData ?? { bookmarks: {}, recent: {}, activity: {} };
        const skippedTopics = { ...data.skippedTopics };
        for (const id of topicIds) {
          if (skip) skippedTopics[id] = true;
          else delete skippedTopics[id];
        }
        return {
          ...s,
          practiceData: { ...data, skippedTopics },
        };
      }),
    [change],
  );
  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('algopath:theme', next);
    } catch {
      /* Theme remains usable even when persistence is blocked. */
    }
  };
  return (
    <Context.Provider
      value={{
        state,
        ready,
        syncStatus,
        syncError,
        retrySync: () => setRetry((n) => n + 1),
        toggleBookmark,
        rememberProblem,
        updatePreferences,
        savePosition,
        recordAnswer,
        completeLesson,
        rememberLanguage,
        saveDraft,
        recordSubmission,
        recordHint,
        addNote,
        deleteNote,
        completeReview,
        skipTopics,
        theme,
        toggleTheme,
        focus,
        setFocus,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useLearner() {
  const value = useContext(Context);
  if (!value) throw new Error('useLearner requires Providers');
  return value;
}
