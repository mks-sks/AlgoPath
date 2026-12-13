'use client';
import { SolutionExplanation } from './solution-explanation';
import Link from 'next/link';
import { useState, useRef, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Bookmark,
  Search,
  CheckCircle2,
  Minus,
  Clock3,
  Code2,
  ChevronLeft,
  GripVertical,
} from 'lucide-react';
import { useLearner } from './learner-provider';
import { useCurriculum } from './curriculum-provider';
import { patternFor, rank } from '@/lib/practice-engine';
import { filterProblems, practiceStatus } from '@/lib/progress';
import { CodeWorkspace } from './code-workspace';
import { Mentor } from './mentor';
export function PracticeLibrary() {
  const params = useSearchParams(),
    { state, toggleBookmark, ready } = useLearner(),
    { problems, topics } = useCurriculum();
  const [query, setQuery] = useState(''),
    [topic, setTopic] = useState(params.get('topic') || 'all'),
    [difficulty, setDifficulty] = useState('all'),
    [status, setStatus] = useState('all'),
    [readyOnly, setReadyOnly] = useState(false),
    [saved, setSaved] = useState(params.get('saved') === '1'),
    [pattern, setPattern] = useState('all'),
    [sort, setSort] = useState('level'),
    [page, setPage] = useState(1);
  const pageSize = 50;
  const reset = () => {
    setQuery('');
    setTopic('all');
    setDifficulty('all');
    setStatus('all');
    setReadyOnly(false);
    setPattern('all');
    setSaved(false);
    setSort('level');
    setPage(1);
  };
  const progress = useMemo(() => practiceStatus(state), [state]);
  const table = useRef<HTMLDivElement>(null);
  const result = filterProblems(
    problems,
    state,
    { query, topic, difficulty, status, readyOnly },
    topics,
    progress,
  )
    .filter(
      (p) =>
        (!saved || state.practiceData?.bookmarks[p.id]) &&
        (pattern === 'all' || patternFor(p.topicId) === pattern),
    )
    .sort(
      (a, b) =>
        (sort === 'level'
          ? rank[a.difficulty] - rank[b.difficulty]
          : sort === 'hard'
            ? rank[b.difficulty] - rank[a.difficulty]
            : 0) || a.title.localeCompare(b.title),
    );
  const pages = Math.max(1, Math.ceil(result.length / pageSize));
  const current = Math.min(page, pages);
  function changePage(next: number) {
    setPage(next);
    table.current?.focus({ preventScroll: true });
    table.current?.scrollIntoView({ block: 'start' });
  }
  const select = (
    name: string,
    value: string,
    change: (v: string) => void,
    options: string[][],
  ) => (
    <label>
      <span className="sr-only">{name}</span>
      <select
        className="field"
        value={value}
        onChange={(e) => {
          change(e.target.value);
          setPage(1);
        }}
      >
        {options.map(([id, title]) => (
          <option key={id} value={id}>
            {title}
          </option>
        ))}
      </select>
    </label>
  );
  return (
    <>
      <div className="studio-heading">
        <div>
          <h1>Problem Library</h1>
          <p>Explore {problems.length} coding challenges or pick up a saved problem.</p>
        </div>
        <Link className="button button-outline" href="/lab">
          <Code2 size={15} />
          Open guided coding lab
        </Link>
      </div>
      <div className="library-tools">
        <label className="search-field">
          <Search size={17} />
          <input
            aria-label="Search problems"
            placeholder="Search problems"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
          />
        </label>
        {select('Filter by topic', topic, setTopic, [
          ['all', 'All topics'],
          ...topics.map((t) => [t.id, t.title]),
        ])}
        {select('Filter by difficulty', difficulty, setDifficulty, [
          ['all', 'Difficulty'],
          ...Object.keys(rank).map((v) => [v, v]),
        ])}
        {select('Filter by pattern', pattern, setPattern, [
          ['all', 'All patterns'],
          ...Array.from(new Set(problems.map((p) => patternFor(p.topicId))))
            .sort()
            .map((v) => [v, v]),
        ])}
        {select('Filter by solved status', status, setStatus, [
          ['all', 'Any status'],
          ['unsolved', 'Unsolved'],
          ['attempted', 'Attempted'],
          ['solved', 'Solved'],
        ])}
        {select('Sort problems', sort, setSort, [
          ['level', 'Easiest first'],
          ['hard', 'Hardest first'],
          ['title', 'Title A–Z'],
        ])}
      </div>
      <div className="library-options">
        <label>
          <input
            type="checkbox"
            checked={saved}
            onChange={(e) => {
              setSaved(e.target.checked);
              setPage(1);
            }}
          />{' '}
          Bookmarks
        </label>
        <label>
          <input
            type="checkbox"
            checked={readyOnly}
            onChange={(e) => {
              setReadyOnly(e.target.checked);
              setPage(1);
            }}
          />{' '}
          Prerequisites completed
        </label>
        <span role="status">
          {result.length} {result.length === 1 ? 'problem' : 'problems'}
        </span>
      </div>
      <div
        className="library-table"
        ref={table}
        tabIndex={-1}
        role="region"
        aria-label={`Problem results, page ${current} of ${pages}`}
      >
        <div className="library-row table-head">
          <span>Status</span>
          <span>Problem</span>
          <span>Topic</span>
          <span>Difficulty</span>
          <span>Save</span>
        </div>
        {result.slice((current - 1) * pageSize, current * pageSize).map((p) => {
          const solved = progress.solved.has(p.id),
            attempted = progress.attempted(p),
            bookmarked = !!state.practiceData?.bookmarks[p.id];
          return (
            <div className="library-row problem-row" key={p.id}>
              <span
                className={'problem-status ' + (solved ? 'is-solved' : '')}
                aria-label={solved ? 'Solved' : attempted ? 'Attempted' : 'Unanswered'}
              >
                {solved ? (
                  <CheckCircle2 size={17} />
                ) : attempted ? (
                  <Clock3 size={16} />
                ) : (
                  <Minus size={16} />
                )}
              </span>
              <Link href={'/practice/' + p.id}>{p.title}</Link>
              <span className="library-topic">{topics.find((t) => t.id === p.topicId)?.title}</span>
              <span className={'badge difficulty-' + p.difficulty.toLowerCase()}>
                {p.difficulty}
              </span>
              <button
                aria-label={(bookmarked ? 'Remove bookmark for ' : 'Bookmark ') + p.title}
                aria-pressed={bookmarked}
                disabled={!ready}
                className="icon-button"
                onClick={() => toggleBookmark(p.id)}
              >
                <Bookmark size={16} fill={bookmarked ? 'currentColor' : 'none'} />
              </button>
            </div>
          );
        })}
        {!result.length && (
          <div className="empty-state">
            <h3>No problems match just yet.</h3>
            <button className="button" onClick={reset}>
              Clear filters
            </button>
          </div>
        )}
      </div>
      {result.length > pageSize && (
        <div className="library-pagination">
          <button
            className="button button-outline button-sm"
            disabled={current <= 1}
            onClick={() => changePage(current - 1)}
          >
            Previous
          </button>
          <span className="muted small">
            Page {current} of {pages}
          </span>
          <button
            className="button button-outline button-sm"
            disabled={current >= pages}
            onClick={() => changePage(current + 1)}
          >
            Next
          </button>
        </div>
      )}
    </>
  );
}
export function ProblemWorkspace({ id }: { id: string }) {
  const { problems, topics, loading } = useCurriculum();
  const { state, recordHint } = useLearner();
  const problem = problems.find((p) => p.id === id);
  const [hintCount, setHintCount] = useState(0);
  const [ratio, setRatio] = useState(44);
  const wrapper = useRef<HTMLDivElement>(null);
  if (!problem)
    return (
      <div className="card empty-state">
        <Code2 size={28} />
        <h1>{loading ? 'Opening the problem…' : 'This problem isn’t published yet.'}</h1>
        <Link className="button" href="/practice">
          Back to practice
        </Link>
      </div>
    );
  return (
    <div className="problem-page">
      <div className="problem-top-bar">
        <Link href="/practice" className="back-link" style={{ margin: 0 }}>
          <ChevronLeft size={14} />
          Problems
        </Link>
        <div className="button-row" style={{ gap: 8 }}>
          <span className="badge badge-green">{problem.difficulty}</span>
          <Link href={`/learn/${problem.topicId}`} className="badge">
            {topics.find((t) => t.id === problem.topicId)?.title}
          </Link>
        </div>
      </div>
      <div
        ref={wrapper}
        className="coding-split"
        style={{ gridTemplateColumns: `minmax(0,${ratio}fr) 14px minmax(0,${100 - ratio}fr)` }}
      >
        <section className="card problem-description">
          <h1 style={{ fontSize: '1.45rem', marginBottom: 10 }}>{problem.title}</h1>
          <p>{problem.description}</p>
          <h3>Input</h3>
          <p>{problem.input}</p>
          <h3>Output</h3>
          <p>{problem.output}</p>
          <h3>Examples</h3>
          {problem.examples.map((e, i) => (
            <div className="problem-example" key={i}>
              <span className="eyebrow">EXAMPLE {i + 1}</span>
              <dl>
                <dt>Input</dt>
                <dd>
                  <code>{e.input}</code>
                </dd>
                <dt>Output</dt>
                <dd>
                  <code>{e.output}</code>
                </dd>
              </dl>
              {e.explanation && <p>{e.explanation}</p>}
            </div>
          ))}
          <h3>Constraints</h3>
          <ul>
            {problem.constraints.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          {problem.edgeCases && problem.edgeCases.length > 0 && (
            <>
              <h3>Edge cases</h3>
              <ul>
                {problem.edgeCases.map((edge) => (
                  <li key={edge}>{edge}</li>
                ))}
              </ul>
            </>
          )}
          <div className="problem-left-extras">
            {problem.hints.length > 0 && (
              <details className="workspace-help">
                <summary>Hints ({problem.hints.length})</summary>
                {problem.hints.slice(0, hintCount).map((hint, i) => (
                  <div className="authored-hint" key={i}>
                    <span>Hint {i + 1}</span>
                    <p>{hint}</p>
                  </div>
                ))}
                <button
                  type="button"
                  className="button button-outline button-sm"
                  disabled={hintCount >= problem.hints.length}
                  onClick={() => {
                    setHintCount((c) => c + 1);
                    recordHint(problem.id);
                  }}
                >
                  {hintCount >= problem.hints.length
                    ? 'All hints shown'
                    : hintCount
                      ? 'Next hint'
                      : 'Show a hint'}
                </button>
              </details>
            )}
            <details className="workspace-help">
              <summary>Solution explanation</summary>
              <SolutionExplanation problem={problem} />
            </details>
            <Mentor contextId={problem.id} />
            <div className="button-row" style={{ marginTop: 8 }}>
              <Link className="text-link small" href={`/learn/${problem.topicId}`}>
                Open topic lesson
              </Link>
              {problem.applicationId && (
                <Link className="text-link small" href={`/connect/${problem.applicationId}`}>
                  Real-world demo
                </Link>
              )}
            </div>
          </div>
        </section>
        <div
          className="resize-handle"
          role="separator"
          tabIndex={0}
          aria-label="Resize problem and editor panels"
          aria-orientation="vertical"
          aria-valuemin={28}
          aria-valuemax={62}
          aria-valuenow={ratio}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
              e.preventDefault();
              setRatio((r) => Math.max(28, Math.min(62, r + (e.key === 'ArrowRight' ? 2 : -2))));
            }
          }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId) || !wrapper.current) return;
            const rect = wrapper.current.getBoundingClientRect();
            setRatio(Math.max(28, Math.min(62, ((e.clientX - rect.left) / rect.width) * 100)));
          }}
          onPointerUp={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId))
              e.currentTarget.releasePointerCapture(e.pointerId);
          }}
        >
          <GripVertical size={15} />
        </div>
        <div className="coding-editor">
          <CodeWorkspace problem={problem} key={problem.id + ':' + state.preferences.language} />
        </div>
      </div>
    </div>
  );
}
