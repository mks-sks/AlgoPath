'use client';
import { useEffect, useMemo, useState } from 'react';
import {
  Dices,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
} from 'lucide-react';
import { TRACE_CODE_LANG, VISUALIZER_META } from '@/lib/trace-languages';
import { buildTrace, parseValues } from '@/lib/traces';
import type { Language, TraceStep, VisualizerKind } from '@/lib/types';
import './learning-tools.css';

export const names = Object.fromEntries(
  Object.entries(VISUALIZER_META).map(([k, v]) => [k, v.title]),
) as Record<VisualizerKind, string>;

const SORTING_KINDS = new Set<VisualizerKind>([
  'bubble-sort',
  'selection-sort',
  'insertion-sort',
  'merge-sort',
  'quick-sort',
]);
const TREE_KINDS = new Set<VisualizerKind>(['bfs', 'dfs', 'inorder', 'heap', 'segment']);
const GRAPH_KINDS = new Set<VisualizerKind>(['shortest-path', 'topological-sort', 'union-find']);

function renderDomainStage(kind: VisualizerKind, current: TraceStep) {
  if (current.grid && current.grid.length > 0) {
    const activeSet = new Set((current.gridActive ?? []).map(([r, c]) => `${r}:${c}`));
    return (
      <div className="trace-dp-wrap" role="region" aria-label="Dynamic programming table">
        <table className="trace-dp-table">
          <thead>
            <tr>
              <th>r \ c</th>
              {current.grid[0].map((_, c) => (
                <th key={c}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {current.grid.map((row, r) => (
              <tr key={r}>
                <th>{r}</th>
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={
                      activeSet.has(`${r}:${c}`) ? 'active' : Number(cell) > 0 ? 'filled' : ''
                    }
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (TREE_KINDS.has(kind)) {
    const h = Math.max(1, Math.floor(Math.log2(Math.max(1, current.values.length))));
    return (
      <>
        <p className="trace-topology">
          Binary tree layout: node i connects to children 2i + 1 and 2i + 2.
        </p>
        <svg
          className="trace-tree"
          viewBox={`0 0 500 ${80 + h * 85}`}
          role="img"
          aria-label={`Tree nodes: ${current.values.map((v, i) => `${i} has value ${v}`).join(', ')}. Highlighted nodes: ${current.active.join(', ') || 'none'}.`}
        >
          {current.values.slice(1).map((_, idx) => {
            const i = idx + 1;
            const p = Math.floor((i - 1) / 2);
            const pt = (n: number) => {
              const lvl = Math.floor(Math.log2(n + 1));
              const off = n - (2 ** lvl - 1);
              return { x: (500 * (off + 0.5)) / 2 ** lvl, y: 35 + lvl * 85 };
            };
            const from = pt(p);
            const to = pt(i);
            return <line key={`edge-${i}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} />;
          })}
          {current.values.map((val, i) => {
            const lvl = Math.floor(Math.log2(i + 1));
            const off = i - (2 ** lvl - 1);
            const x = (500 * (off + 0.5)) / 2 ** lvl;
            const y = 35 + lvl * 85;
            return (
              <g
                key={i}
                className={
                  current.active.includes(i)
                    ? 'active'
                    : current.visited.includes(i)
                      ? 'visited'
                      : ''
                }
              >
                <circle cx={x} cy={y} r={21} />
                <text x={x} y={y + 5} textAnchor="middle">
                  {val}
                </text>
                <text className="tree-index" x={x} y={y + 36} textAnchor="middle">
                  node {i}
                </text>
              </g>
            );
          })}
        </svg>
      </>
    );
  }

  if (GRAPH_KINDS.has(kind)) {
    const n = Math.max(1, current.values.length);
    const radius = 92;
    const cx = 250;
    const cy = 122;
    const coords = current.values.map((_, i) => {
      const ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
      return { x: cx + radius * Math.cos(ang), y: cy + radius * Math.sin(ang) };
    });
    const edges =
      current.edges ?? current.values.slice(0, -1).map((_, i) => [i, i + 1] as [number, number]);
    return (
      <svg
        className="trace-tree trace-graph-svg"
        viewBox="0 0 500 245"
        role="img"
        aria-label={`Graph with ${n} nodes`}
      >
        <defs>
          <marker
            id="ap-arrow"
            viewBox="0 0 10 10"
            refX="26"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.55" />
          </marker>
        </defs>
        {edges.map(([u, v, w], idx) => {
          const p1 = coords[u];
          const p2 = coords[v];
          if (!p1 || !p2) return null;
          return (
            <g key={`e-${idx}`}>
              <line
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                markerEnd={kind !== 'union-find' ? 'url(#ap-arrow)' : undefined}
              />
              {w !== undefined && (
                <text
                  className="tree-index"
                  x={(p1.x + p2.x) / 2}
                  y={(p1.y + p2.y) / 2 - 4}
                  textAnchor="middle"
                >
                  {w}
                </text>
              )}
            </g>
          );
        })}
        {current.values.map((val, i) => {
          const { x, y } = coords[i];
          return (
            <g
              key={i}
              className={
                current.active.includes(i) ? 'active' : current.visited.includes(i) ? 'visited' : ''
              }
            >
              <circle cx={x} cy={y} r={20} />
              <text x={x} y={y + 5} textAnchor="middle">
                {val}
              </text>
              <text className="tree-index" x={x} y={y + 34} textAnchor="middle">
                v{i}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (SORTING_KINDS.has(kind)) {
    const minV = Math.min(...current.values, 0);
    const maxV = Math.max(...current.values, 1);
    const span = Math.max(1, maxV - minV);
    return (
      <div className="trace-bars" role="list" aria-label="Algorithm values">
        {current.values.map((value, i) => {
          const pct = Math.max(16, Math.round(((value - minV) / span) * 100));
          const isActive = current.active.includes(i);
          const isDone = current.visited.includes(i);
          const ptrs = Object.entries(current.pointers ?? {})
            .filter(([, idx]) => idx === i)
            .map(([k]) => k);
          return (
            <div
              key={i}
              className={`trace-bar-col ${isActive ? 'active' : ''} ${isDone ? 'visited' : ''}`}
              role="listitem"
              aria-label={`Index ${i}: ${value}`}
            >
              <div className="trace-bar-track">
                <div className="trace-bar" style={{ height: `${pct}%` }}>
                  <span>{value}</span>
                </div>
              </div>
              <small>{i}</small>
              {ptrs.length > 0 && <b className="trace-ptr">{ptrs.join('/')}</b>}
            </div>
          );
        })}
      </div>
    );
  }

  if (kind === 'linked-list') {
    return (
      <div className="trace-ll" role="list" aria-label="Algorithm values">
        {current.values.map((value, i) => (
          <div key={i} className="trace-ll-item" role="listitem">
            <div
              className={`trace-cell ${current.active.includes(i) ? 'active' : ''} ${current.visited.includes(i) ? 'visited' : ''}`}
            >
              <span>{value}</span>
              <small>node {i}</small>
            </div>
            {i + 1 < current.values.length && <span className="trace-ll-arrow">→</span>}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="trace-values" role="list" aria-label="Algorithm values">
      {current.values.map((value, i) => {
        const ptrs = Object.entries(current.pointers ?? {})
          .filter(([, idx]) => idx === i)
          .map(([k]) => k);
        return (
          <div key={i} className="trace-cell-wrap">
            {ptrs.length > 0 && <span className="trace-ptr">{ptrs.join(', ')}</span>}
            <div
              className={`trace-cell ${current.active.includes(i) ? 'active' : ''} ${current.visited.includes(i) ? 'visited' : ''}`}
              role="listitem"
              aria-label={`Index ${i}: ${value}${current.active.includes(i) ? ', current operation' : ''}${current.visited.includes(i) ? ', visited' : ''}`}
            >
              <span>{value}</span>
              <small>{i}</small>
            </div>
          </div>
        );
      })}
      {!current.values.length && (
        <div className="trace-empty">
          {kind === 'recursion' ? 'The call stack is empty.' : 'The collection is empty.'}
        </div>
      )}
    </div>
  );
}

export function Visualizer({
  kind = 'array',
  defaultLanguage = 'cpp',
}: {
  kind?: VisualizerKind;
  defaultLanguage?: Language;
}) {
  const [raw, setRaw] = useState('4, 8, 2, 6, 3, 9');
  const [input, setInput] = useState([4, 8, 2, 6, 3, 9]);
  const [target, setTarget] = useState(8);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(900);
  const [custom, setCustom] = useState(false);
  const [error, setError] = useState('');
  const [lang, setLang] = useState<Language>(defaultLanguage);

  const meta = VISUALIZER_META[kind];
  const trace = useMemo(() => buildTrace(kind, input, target), [kind, input, target]);
  const current = trace[Math.min(index, trace.length - 1)];
  const finished = index >= trace.length - 1;

  useEffect(() => {
    setIndex(0);
    setPlaying(false);
  }, [kind, input, target]);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(
      () => setIndex((value) => Math.min(value + 1, trace.length - 1)),
      speed,
    );
    return () => clearInterval(timer);
  }, [playing, speed, trace.length]);

  useEffect(() => {
    if (finished) setPlaying(false);
  }, [finished]);

  const apply = () => {
    try {
      setInput(parseValues(raw));
      setError('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Check the input.');
    }
  };

  const randomize = () => {
    const count = 6;
    const nums = Array.from({ length: count }, () => Math.floor(Math.random() * 28) + 1);
    setRaw(nums.join(', '));
    setInput(nums);
    setTarget(nums[Math.floor(Math.random() * nums.length)]);
    setError('');
  };

  const codeLines = TRACE_CODE_LANG[kind][lang];

  return (
    <section className="visualizer" aria-label={names[kind]}>
      <div className="tool-heading">
        <div>
          <span className="eyebrow">{meta.category.toUpperCase()}</span>
          <h3>{meta.title}</h3>
          <p className="muted" style={{ margin: '2px 0 0', fontSize: 13 }}>
            {meta.subtitle}
          </p>
        </div>
        <div className="button-row">
          <button
            className="tool-icon-button"
            aria-label="Generate random input"
            title="Randomize input"
            onClick={randomize}
          >
            <Dices size={17} />
          </button>
          <button
            className="tool-icon-button"
            aria-label={custom ? 'Hide custom input' : 'Customize visualizer input'}
            aria-expanded={custom}
            onClick={() => setCustom(!custom)}
          >
            <SlidersHorizontal size={18} />
          </button>
        </div>
      </div>

      {custom && (
        <div className="trace-inputs">
          <label>
            Values
            <input
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
              className="field"
              aria-describedby="trace-input-help"
            />
          </label>
          {['linear-search', 'binary-search', 'two-pointers'].includes(kind) && (
            <label>
              Target
              <input
                type="number"
                value={target}
                onChange={(e) => setTarget(Number(e.target.value))}
                className="field"
              />
            </label>
          )}
          <button className="button button-secondary" onClick={apply}>
            Apply values
          </button>
          <p id="trace-input-help" className="muted">
            Up to 16 whole numbers. Binary search and two pointers sort your input first.
          </p>
          {error && (
            <p role="alert" className="tool-error">
              {error}
            </p>
          )}
        </div>
      )}

      <div
        className={`trace-stage ${kind === 'recursion' || kind === 'stack' || kind === 'monotonic-stack' ? 'trace-stack' : ''}`}
      >
        {renderDomainStage(kind, current)}

        {current.aux && current.aux.length > 0 && (
          <div className="trace-aux-list">
            {current.aux.map((aux) => (
              <div key={aux.label} className="trace-aux-row">
                <strong>{aux.label}:</strong>
                <div className="trace-aux-items">
                  {aux.items.length ? (
                    aux.items.map((item, i) => <code key={i}>{item}</code>)
                  ) : (
                    <span className="muted">empty</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="trace-variables">
          <span>
            <b>operations</b>
            <code>{current.operations ?? index + 1}</code>
          </span>
          {Object.entries(current.variables).map(([key, value]) => (
            <span key={key}>
              <b>{key}</b>
              <code>{value}</code>
            </span>
          ))}
        </div>
      </div>

      <p className="trace-message" aria-live="polite">
        {current.message}
      </p>

      <div className="trace-controls">
        <div className="trace-control-buttons">
          <button
            className="tool-icon-button"
            aria-label="Reset visualization"
            onClick={() => {
              setIndex(0);
              setPlaying(false);
            }}
          >
            <RotateCcw size={17} />
          </button>
          <button
            className="tool-icon-button"
            aria-label="Previous step"
            disabled={!index}
            onClick={() => {
              setIndex((i) => i - 1);
              setPlaying(false);
            }}
          >
            <SkipBack size={17} />
          </button>
          <button
            className="trace-play"
            aria-label={playing ? 'Pause visualization' : 'Play visualization'}
            onClick={() => {
              if (finished) setIndex(0);
              setPlaying(!playing);
            }}
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button
            className="tool-icon-button"
            aria-label="Next step"
            disabled={finished}
            onClick={() => {
              setIndex((i) => i + 1);
              setPlaying(false);
            }}
          >
            <SkipForward size={17} />
          </button>
        </div>
        <span className="muted">
          Step {Math.min(index + 1, trace.length)} of {trace.length}
        </span>
        <label className="trace-speed">
          <span>Speed</span>
          <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
            <option value={1500}>0.5×</option>
            <option value={900}>1×</option>
            <option value={450}>2×</option>
          </select>
        </label>
      </div>

      <p className="trace-cost">{meta.complexity}</p>

      <details className="trace-code" open>
        <summary>
          Follow the algorithm (
          {lang === 'cpp' ? 'C++17' : lang === 'python' ? 'Python' : 'JavaScript'})
        </summary>
        <div
          className="lang-pill-group"
          role="group"
          aria-label="Trace code language"
          style={{ marginTop: 8 }}
        >
          {(['cpp', 'python', 'javascript'] as const).map((l) => (
            <button
              key={l}
              className={`lang-pill ${lang === l ? 'active' : ''}`}
              onClick={() => setLang(l)}
            >
              {l === 'cpp' ? 'C++17' : l === 'python' ? 'Python' : 'JavaScript'}
            </button>
          ))}
        </div>
        <pre>
          {codeLines.map((line, i) => (
            <span
              key={i}
              className={i === Math.min(current.line, codeLines.length - 1) ? 'current-line' : ''}
            >
              <i>{i + 1}</i>
              {line}
              {'\n'}
            </span>
          ))}
        </pre>
      </details>
    </section>
  );
}
