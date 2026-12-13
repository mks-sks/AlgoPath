'use client';
import { SolutionExplanation } from './solution-explanation';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Shuffle,
  Eye,
  Flag,
  ArrowRight,
  CheckCircle2,
  SlidersHorizontal,
  Timer,
} from 'lucide-react';
import { useLearner } from './learner-provider';
import { useCurriculum } from './curriculum-provider';
import { Arena } from './arena';
import { CodeWorkspace, type EditorAssessment, type JudgeResponse } from './code-workspace';
import {
  drawProblem,
  poolFor,
  levels,
  type Difficulty,
  type ShuffleMode,
} from '@/lib/practice-engine';
import { blindStatement } from '@/lib/blind';
import type { Problem } from '@/lib/types';
import { countdown } from '@/lib/arena';
export function BlindWorkspace({
  problem,
  locked = false,
  boss = false,
  assessment,
  onSubmitted,
}: {
  problem: Problem;
  locked?: boolean;
  boss?: boolean;
  assessment?: EditorAssessment;
  onSubmitted?: (result: JudgeResponse) => void;
}) {
  const [reveal, setReveal] = useState(false),
    [lastSubmission, setLastSubmission] = useState<JudgeResponse | null>(null),
    { topics } = useCurriculum();
  const showPostSubmitExplanation = !assessment && !boss && lastSubmission !== null;
  const topicTitle = topics.find((t) => t.id === problem.topicId)?.title;
  return (
    <div className="blind-layout">
      <section className="card brief">
        <span className={'badge difficulty-' + problem.difficulty.toLowerCase()}>
          {problem.difficulty}
        </span>
        <h2>{problem.id === 'countdown-sum' ? 'Countdown Total' : problem.title}</h2>
        <p>{blindStatement(problem)}</p>
        <h3>Input</h3>
        <p>{problem.input}</p>
        <h3>Output</h3>
        <p>{problem.output}</p>
        <h3>Examples</h3>
        {problem.examples.map((e, i) => (
          <div className="io-pair" key={i}>
            <small>Input</small>
            <pre>{e.input}</pre>
            <small>Expected output</small>
            <pre>{e.output}</pre>
          </div>
        ))}
        <h3>Constraints</h3>
        <ul>
          {problem.constraints.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        {showPostSubmitExplanation && (
          <div className="callout callout-green" style={{ marginTop: 18 }}>
            <div className="section-head" style={{ marginBottom: 8 }}>
              <strong>
                Post-submission pattern breakdown · {lastSubmission.verdict ?? 'Completed'} (
                {lastSubmission.passed}/{lastSubmission.total})
              </strong>
              {topicTitle && <span className="badge badge-green">{topicTitle}</span>}
            </div>
            <SolutionExplanation problem={problem} />
          </div>
        )}
        {!locked && (
          <>
            <button
              className="button button-outline"
              onClick={() => setReveal(!reveal)}
              aria-expanded={reveal}
            >
              <Eye size={14} />
              {reveal ? 'Hide learning aids' : 'Reveal topic and learning aids'}
            </button>
            {reveal && !showPostSubmitExplanation && (
              <>
                <p>{topicTitle}</p>
                {problem.hints.length > 0 && (
                  <details className="workspace-help">
                    <summary>Hints ({problem.hints.length})</summary>
                    <ul>
                      {problem.hints.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </details>
                )}
                <details className="workspace-help">
                  <summary>Solution explanation</summary>
                  <SolutionExplanation problem={problem} />
                </details>
              </>
            )}
          </>
        )}
      </section>
      <CodeWorkspace
        problem={problem}
        blind
        boss={boss}
        locked={locked || !reveal}
        assessment={assessment}
        onSubmitted={(res) => {
          setLastSubmission(res);
          onSubmitted?.(res);
        }}
      />
    </div>
  );
}
export function ShufflePractice({ quick = false }: { quick?: boolean }) {
  const params = useSearchParams();
  const { state, ready, rememberProblem } = useLearner(),
    { topics, problems, loading } = useCurriculum();
  const initialMode = (params.get('mode') as ShuffleMode) || 'global';
  const initialDiff = (params.get('difficulty') as Difficulty) || 'Mixed';
  const [view, setView] = useState<'random' | 'oa'>(
    params.get('tab') === 'oa' && !quick ? 'oa' : 'random',
  );
  const [showSettings, setShowSettings] = useState(false);
  const [mode, setMode] = useState<ShuffleMode>(
    ['global', 'smart', 'weak', 'unsolved'].includes(initialMode) ? initialMode : 'global',
  );
  const [difficulty, setDifficulty] = useState<Difficulty>(
    levels.includes(initialDiff) ? initialDiff : 'Mixed',
  );
  const [id, setId] = useState(''),
    [duration, setDuration] = useState(0),
    [ends, setEnds] = useState(0),
    [now, setNow] = useState(Date.now);
  const initialized = useRef('');
  const pool = poolFor(problems, topics, state, mode, difficulty);
  const choose = () => {
    const p = drawProblem(pool, state, id);
    setId(p?.id || '');
    if (p) rememberProblem(p.id);
    setNow(Date.now());
    setEnds(duration ? Date.now() + duration * 60000 : 0);
  };
  useEffect(() => {
    const key = mode + difficulty;
    if (!ready || loading || initialized.current === key) return;
    initialized.current = key;
    choose();
  });
  useEffect(() => {
    if (!ends) return;
    const timer = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(timer);
  }, [ends]);
  const problem = problems.find((p) => p.id === id),
    empty = !pool.length;
  return (
    <>
      <div className="studio-heading">
        <div>
          <h1>{quick ? 'Quick Challenge' : 'Shuffle'}</h1>
          {!quick && (
            <div
              className="seg-group"
              role="tablist"
              aria-label="Practice mode"
              style={{ marginTop: 10 }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={view === 'random'}
                className={view === 'random' ? 'active' : ''}
                onClick={() => setView('random')}
              >
                <Shuffle size={14} /> Random Question
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'oa'}
                className={view === 'oa' ? 'active' : ''}
                onClick={() => setView('oa')}
              >
                <Timer size={14} /> Mock OA
              </button>
            </div>
          )}
        </div>
        {view === 'random' && (
          <div className="button-row">
            <button
              type="button"
              className="button button-outline button-sm"
              aria-expanded={showSettings}
              onClick={() => setShowSettings((v) => !v)}
            >
              <SlidersHorizontal size={14} />
              Shuffle settings
            </button>
            {!empty && (
              <button
                className="button"
                onClick={choose}
                disabled={!ready || (pool.length === 1 && id === pool[0].id)}
              >
                <Shuffle size={16} />
                Next Random Problem
              </button>
            )}
          </div>
        )}
      </div>

      {view === 'oa' && !quick ? (
        <Arena embedded />
      ) : (
        <>
          {(showSettings || quick) && (
            <div className="library-tools card" style={{ padding: '12px 16px', marginBottom: 14 }}>
              {!quick && (
                <label>
                  Selection mode{' '}
                  <select
                    className="field"
                    value={mode}
                    onChange={(e) => setMode(e.target.value as ShuffleMode)}
                  >
                    <option value="global">Global Shuffle</option>
                    <option value="smart">Smart Shuffle</option>
                    <option value="weak">Weak Topic Shuffle</option>
                    <option value="unsolved">Unsolved Shuffle</option>
                  </select>
                </label>
              )}
              <label>
                Difficulty{' '}
                <select
                  className="field"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                >
                  {levels.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
              </label>
              {quick && (
                <label>
                  Timer{' '}
                  <select
                    className="field"
                    value={duration}
                    onChange={(e) => {
                      const n = Number(e.target.value);
                      setDuration(n);
                      setEnds(n ? Date.now() + n * 60000 : 0);
                      setNow(Date.now());
                    }}
                  >
                    {[0, 10, 20, 30].map((n) => (
                      <option key={n} value={n}>
                        {n ? n + ' min' : 'Off'}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              {!!ends && (
                <strong>
                  {now >= ends ? 'Time is up' : countdown(Math.ceil((ends - now) / 1000))}
                </strong>
              )}
              <span className="badge">{pool.length} eligible</span>
            </div>
          )}
          {!ready || loading ? (
            <p>Choosing a problem…</p>
          ) : empty ? (
            <section className="card empty-state">
              <h2>No eligible problems</h2>
              <p>
                {mode === 'smart'
                  ? 'Pass a lesson check to build your learned pool.'
                  : mode === 'weak'
                    ? 'This pool uses missed questions, hints and saved attempts.'
                    : 'Try another difficulty or selection mode.'}
              </p>
              <button
                className="button"
                onClick={() => {
                  setMode('global');
                  setDifficulty('Mixed');
                }}
              >
                Use entire library
              </button>
            </section>
          ) : (
            problem && <BlindWorkspace key={id} problem={problem} />
          )}
        </>
      )}
    </>
  );
}
export function Boss({ id }: { id: string }) {
  const { problems, topics } = useCurriculum();
  const { state } = useLearner();
  const [clearedNow, setClearedNow] = useState(false);
  const p = problems.find((item) => item.id === id);
  if (!p) return <p>Challenge unavailable.</p>;
  const topicIndex = topics.findIndex((t) => t.id === p.topicId);
  const currentTopic = topicIndex >= 0 ? topics[topicIndex] : undefined;
  const nextTopic = topicIndex >= 0 ? topics[topicIndex + 1] : undefined;
  const previouslyCleared = state.submissions.some(
    (s) => s.problemId === id && s.verdict === 'Accepted',
  );
  const cleared = previouslyCleared || clearedNow;
  return (
    <>
      <div className="studio-heading">
        <div>
          <Link className="back-link" href={'/learn/' + p.topicId}>
            ← {currentTopic?.title ?? 'Topic'}
          </Link>
          <h1>
            <Flag size={25} /> Boss Challenge
          </h1>
          <p>Solve independently with hidden tests and locked hints to verify topic mastery.</p>
        </div>
        {cleared && (
          <span className="badge badge-green">
            <CheckCircle2 size={14} /> Verified clear
          </span>
        )}
      </div>
      {cleared && (
        <section className="callout callout-green boss-clear-banner" style={{ marginBottom: 16 }}>
          <div className="section-head">
            <div>
              <strong>Boss challenge verified — mastery unlocked</strong>
              <p className="small muted" style={{ marginTop: 4 }}>
                Accepted solutions count toward your verified progression and XP. You can continue
                to the next topic or retry in another language without losing progress.
              </p>
            </div>
            {nextTopic ? (
              <Link className="button" href={'/learn/' + nextTopic.id}>
                Continue Journey → {nextTopic.title} <ArrowRight size={15} />
              </Link>
            ) : (
              <Link className="button" href="/learn">
                View Completed Roadmap <ArrowRight size={15} />
              </Link>
            )}
          </div>
          <details className="workspace-help" style={{ marginTop: 12 }}>
            <summary>Post-victory solution breakdown</summary>
            <SolutionExplanation problem={p} />
          </details>
        </section>
      )}
      <BlindWorkspace
        key={id}
        problem={p}
        locked
        boss
        onSubmitted={(res) => {
          if (res.verdict === 'Accepted') setClearedNow(true);
        }}
      />
    </>
  );
}
