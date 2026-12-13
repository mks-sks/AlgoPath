'use client';
import { SolutionExplanation } from './solution-explanation';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Timer, Shuffle, ArrowRight, Clock3 } from 'lucide-react';
import { useCurriculum } from './curriculum-provider';
import { useLearner } from './learner-provider';
import { BlindWorkspace } from './shuffle';
import { levels, topicEvidence, type Difficulty } from '@/lib/practice-engine';
import {
  questionStatus,
  countdown,
  persistPending,
  recoverPending,
  type ArenaRun,
} from '@/lib/arena';
import type { Language } from '@/lib/types';
type History = Pick<ArenaRun, 'id' | 'startedAt' | 'questionIds' | 'finishedAt'>[];
type Draft = { problemId: string; language: Language; source: string };
type Change = { finish?: boolean; current?: number; draft?: Draft };
async function api(method: string, body?: object, id?: string) {
  const response = await fetch('/api/arena' + (id ? '?id=' + encodeURIComponent(id) : ''), {
    method,
    cache: 'no-store',
    ...(body
      ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
      : {}),
  });
  const data = await response.json();
  if (!response.ok)
    throw Object.assign(new Error(data.error?.message || 'Assessment service unavailable.'), {
      status: response.status,
    });
  return data as { run: ArenaRun | null; history?: History };
}
export function Arena({ embedded = false }: { embedded?: boolean }) {
  const { problems, topics } = useCurriculum(),
    { state } = useLearner();
  const [run, setRun] = useState<ArenaRun | null>(null),
    [history, setHistory] = useState<History>([]),
    [busy, setBusy] = useState(false),
    [storageWarning, setStorageWarning] = useState(false),
    [loaded, setLoaded] = useState(false),
    [error, setError] = useState(''),
    [now, setNow] = useState(Date.now),
    [confirm, setConfirm] = useState(false);
  const [count, setCount] = useState(2),
    [duration, setDuration] = useState(60),
    [difficulty, setDifficulty] = useState<Difficulty>('Mixed'),
    [pool, setPool] = useState('all');
  const expiryRequest = useRef(0);
  const live = useRef<ArenaRun | null>(null),
    pending = useRef<Record<string, string>>({}),
    queue = useRef<Promise<void>>(Promise.resolve()),
    timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const apply = useCallback((next: ArenaRun | null) => {
    live.current = next;
    setRun(next ? { ...next, drafts: { ...next.drafts, ...pending.current } } : null);
  }, []);
  const load = useCallback(
    async (id?: string) => {
      const data = await api('GET', undefined, id);
      if (data.history) setHistory(data.history);
      if (data.run?.id !== live.current?.id)
        pending.current = data.run ? recoverPending(data.run) : {};
      if (data.run?.finishedAt) {
        pending.current = {};
        persistPending(data.run.id, {});
      }
      apply(data.run);
      setLoaded(true);
      setError('');
    },
    [apply],
  );
  useEffect(() => {
    void load().catch((e) => {
      setError(e.message);
      setLoaded(true);
    });
    return () => clearTimeout(timer.current);
  }, [load]);
  const patch = useCallback(
    async (change: Change) => {
      for (let attempt = 0; attempt < 2; attempt++) {
        const current = live.current;
        if (!current || current.finishedAt) return;
        try {
          const data = await api('PATCH', {
            ...change,
            id: current.id,
            revision: current.revision,
          });
          apply(data.run);
          return;
        } catch (e) {
          if (attempt === 0 && (e as { status: number }).status === 409) {
            await load(current.id);
            continue;
          }
          throw e;
        }
      }
    },
    [apply, load],
  );
  const flush = useCallback(async () => {
    const session = live.current;
    if (!session || session.finishedAt) return;
    for (const [key, source] of Object.entries(pending.current)) {
      const [problemId, language] = key.split(':');
      await patch({ draft: { problemId, language: language as Language, source } });
      if (pending.current[key] === source) delete pending.current[key];
    }
    setStorageWarning(!persistPending(session.id, pending.current));
    apply(live.current);
  }, [patch, apply]);
  const perform = useCallback((work: () => Promise<void>) => {
    queue.current = queue.current.then(work).catch((e) => setError(e.message));
    return queue.current;
  }, []);
  useEffect(() => {
    if (!run || run.finishedAt) return;
    const tick = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(tick);
  }, [run?.id, run?.finishedAt]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (run && !run.finishedAt && now >= Date.parse(run.endsAt) && now >= expiryRequest.current) {
      expiryRequest.current = now + 5000;
      void perform(() => load(run.id));
    }
  }, [now, run, perform, load]);
  useEffect(() => {
    if (run?.id && !run.finishedAt && Object.keys(pending.current).length) void perform(flush);
  }, [run?.id, run?.finishedAt, perform, flush]);
  useEffect(() => {
    if (!run?.finishedAt || !run.submissions.some((s) => s.status !== 'completed')) return;
    const t = setTimeout(() => void perform(() => load(run.id)), 1800);
    return () => clearTimeout(t);
  }, [run, load, perform]);
  async function start() {
    setBusy(true);
    setError('');
    try {
      const data = await api('POST', {
        count,
        duration,
        difficulty,
        pool,
        learned: topics.filter((t) => topicEvidence(t, problems, state).learned).map((t) => t.id),
      });
      pending.current = data.run ? recoverPending(data.run) : {};
      apply(data.run);
      setNow(Date.now());
      setConfirm(false);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  const save = (runId: string, problemId: string, language: Language, source: string) => {
    const active = live.current;
    if (
      !active ||
      active.id !== runId ||
      active.finishedAt ||
      Date.parse(active.endsAt) <= Date.now()
    )
      return;
    // A delayed editor event belongs to the document that created it.
    const key = problemId + ':' + language;
    pending.current[key] = source;
    setStorageWarning(!persistPending(active.id, pending.current));
    apply(active);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => void perform(flush), 350);
  };
  const action = async (change: Change) => {
    setBusy(true);
    setError('');
    await perform(async () => {
      await flush();
      await patch(change);
      if (change.finish) await load(live.current?.id);
    });
    setBusy(false);
    setConfirm(false);
  };
  const p = run && problems.find((p) => p.id === run.questionIds[run.current]);
  const remaining = run ? Math.max(0, Math.ceil((Date.parse(run.endsAt) - now) / 1000)) : 0;
  const solved = run?.questionIds.filter((id) => questionStatus(run, id) === 'Solved') || [];
  const weak = run
    ? topics.filter((t) =>
        run.questionIds.some(
          (id) => !solved.includes(id) && problems.find((p) => p.id === id)?.topicId === t.id,
        ),
      )
    : [];
  return (
    <>
      {!embedded && (
        <div className="studio-heading">
          <div>
            <h1>OA Arena</h1>
            <p>
              {run?.finishedAt
                ? 'Assessment results'
                : run
                  ? 'Mock assessment in progress'
                  : 'Practice for online assessments in a timed coding environment.'}
            </p>
          </div>
          {run && !run.finishedAt && (
            <strong className="arena-clock">
              <Timer size={18} /> {countdown(remaining)}
            </strong>
          )}
        </div>
      )}
      {embedded && run && !run.finishedAt && (
        <div className="section-head" style={{ marginBottom: 12 }}>
          <span className="badge">Mock OA in progress</span>
          <strong className="arena-clock">
            <Timer size={18} /> {countdown(remaining)}
          </strong>
        </div>
      )}
      {storageWarning && run && !run.finishedAt && (
        <p className="callout" role="status">
          Local draft recovery is unavailable. Keep this tab open while your changes sync.
        </p>
      )}
      {error && (
        <div className="callout" role="alert">
          {error}{' '}
          <button
            onClick={() =>
              void perform(async () => {
                await load(live.current?.id);
                await flush();
              })
            }
          >
            Retry
          </button>
        </div>
      )}
      {!loaded ? (
        <p>Loading your assessments…</p>
      ) : !run ? (
        <>
          <div className={embedded ? 'stack' : 'arena-grid'}>
            {!embedded && (
              <section className="card arena-box">
                <Shuffle />
                <h2>Quick Challenge</h2>
                <p>Draw one problem and set an optional countdown.</p>
                <Link href="/arena/quick" className="button button-outline">
                  Start quick challenge <ArrowRight size={15} />
                </Link>
              </section>
            )}
            <section className="card arena-box">
              <Timer />
              <h2>Mock OA</h2>
              <p>Choose your assessment. Only accepted submissions count toward your score.</p>
              <div className="arena-fields">
                <label>
                  Questions
                  <select
                    className="field"
                    value={count}
                    onChange={(e) => setCount(Number(e.target.value))}
                  >
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Duration
                  <select
                    className="field"
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                  >
                    {[30, 60, 90, 120].map((n) => (
                      <option key={n} value={n}>
                        {n} minutes
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Difficulty
                  <select
                    className="field"
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                  >
                    {levels.map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Topic pool
                  <select className="field" value={pool} onChange={(e) => setPool(e.target.value)}>
                    <option value="all">Entire library</option>
                    <option value="learned">Learned topics</option>
                  </select>
                </label>
              </div>
              <button className="button" disabled={busy} onClick={start}>
                Start mock assessment <ArrowRight size={15} />
              </button>
            </section>
          </div>
          {history.length > 0 && (
            <section id="history" className="card arena-box">
              <h2>Assessment history</h2>
              <p className="muted small">
                Open any past mock OA to inspect test counts, question timings, and solution
                breakdowns.
              </p>
              <div className="simple-list">
                {history.map((h) => (
                  <button
                    className="history-link"
                    key={h.id}
                    onClick={() => void perform(() => load(h.id))}
                  >
                    <Clock3 size={15} />
                    <span>
                      <strong>{new Date(h.startedAt).toLocaleString()}</strong> ·{' '}
                      {h.questionIds.length} questions ·{' '}
                      {h.finishedAt ? 'Completed' : 'In progress'}
                    </span>
                    <ArrowRight size={14} style={{ marginLeft: 'auto' }} />
                  </button>
                ))}
              </div>
            </section>
          )}
        </>
      ) : run.finishedAt ? (
        <section className="card arena-box">
          <div className="section-head">
            <span className="badge badge-green">Completed assessment</span>
            <span className="badge">
              Total active time ·{' '}
              {countdown(
                Math.round(run.questionIds.reduce((sum, qid) => sum + (run.seconds[qid] || 0), 0)),
              )}
            </span>
          </div>
          <h2 className="score-line">
            {Math.round((100 * solved.length) / run.questionIds.length)}%{' '}
            <small>
              {solved.length} of {run.questionIds.length} solved · {run.submissions.length}{' '}
              executions logged
            </small>
          </h2>
          {run.submissions.some((s) => s.status !== 'completed') && (
            <p role="status">Grading submissions received before the deadline…</p>
          )}
          {run.questionIds.map((id, i) => {
            const q = problems.find((p) => p.id === id);
            return (
              <details key={id} className="workspace-help">
                <summary>
                  {i + 1}. {q?.title ?? id} · {questionStatus(run, id)} ·{' '}
                  {countdown(Math.round(run.seconds[id] || 0))}
                </summary>
                {run.submissions
                  .filter((s) => s.problemId === id)
                  .map((s) => (
                    <p key={s.id}>
                      {s.mode === 'run' ? 'Sample run' : 'Submission'} · {s.verdict ?? s.status} ·{' '}
                      {s.passed}/{s.total} tests
                    </p>
                  ))}
                {q && (
                  <>
                    <h3>Solution explanation</h3>
                    <SolutionExplanation problem={q} />
                  </>
                )}
              </details>
            );
          })}
          <h3>Recommended revision</h3>
          {weak.length > 0 && <p>Review these topics from the questions you have yet to solve.</p>}
          {weak.length ? (
            weak.map((t) => (
              <Link key={t.id} className="inline-topic" href={'/learn/' + t.id}>
                {t.title}
              </Link>
            ))
          ) : (
            <p>You solved every question. Try another mix to practice transfer.</p>
          )}
          <div className="phase-controls">
            <button className="button" onClick={() => void perform(() => load())}>
              Back to arena
            </button>
          </div>
        </section>
      ) : (
        <>
          <div className="arena-strip">
            <div className="topic-phases">
              {run.questionIds.map((id, i) => (
                <button
                  key={id}
                  disabled={busy || !remaining}
                  aria-pressed={i === run.current}
                  onClick={() => void action({ current: i })}
                >
                  Q{i + 1} · {questionStatus(run, id)}
                </button>
              ))}
            </div>
            <button
              className="button button-outline"
              disabled={busy}
              onClick={() => setConfirm(true)}
            >
              End assessment
            </button>
          </div>
          {confirm && (
            <div role="group" aria-label="Finish assessment" className="callout">
              <p>Finish now and grade the submissions you have made?</p>
              <button
                className="button"
                disabled={busy}
                onClick={() => void action({ finish: true })}
              >
                Finish and score
              </button>{' '}
              <button className="button button-outline" onClick={() => setConfirm(false)}>
                Keep working
              </button>
            </div>
          )}
          {busy ? (
            <p role="status">{confirm ? 'Finishing assessment…' : 'Switching questions…'}</p>
          ) : remaining > 0 && p ? (
            <BlindWorkspace
              key={run.id + p.id}
              problem={p}
              locked
              assessment={{
                id: run.id,
                drafts: run.drafts,
                save: (language, source) => save(run.id, p.id, language, source),
                refresh: () =>
                  void perform(async () => {
                    await flush();
                    await load(run.id);
                  }),
              }}
            />
          ) : (
            <p role="status">
              {remaining ? 'This question is unavailable.' : 'Time is up. Loading your results…'}
            </p>
          )}
        </>
      )}
    </>
  );
}
