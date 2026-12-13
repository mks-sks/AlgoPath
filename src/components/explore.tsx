'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Globe2, Search } from 'lucide-react';
import { VISUALIZER_CATEGORIES, VISUALIZER_META } from '@/lib/trace-languages';
import type { VisualizerKind } from '@/lib/types';
import { useCurriculum } from './curriculum-provider';
import { useLearner } from './learner-provider';
import { Visualizer } from './visualizer';

export function VisualLibrary() {
  const { state } = useLearner();
  const [kind, setKind] = useState<VisualizerKind>('binary-search');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');

  const q = query.trim().toLowerCase();
  const entries = (
    Object.entries(VISUALIZER_META) as [VisualizerKind, (typeof VISUALIZER_META)[VisualizerKind]][]
  ).filter(
    ([, meta]) =>
      (category === 'all' || meta.category === category) &&
      (!q ||
        meta.title.toLowerCase().includes(q) ||
        meta.subtitle.toLowerCase().includes(q) ||
        meta.category.toLowerCase().includes(q)),
  );

  const active = entries.find(([key]) => key === kind)?.[0] ?? entries[0]?.[0];
  return (
    <>
      <div className="studio-heading">
        <div>
          <h1>Visualizer</h1>
          <p>
            Explore {Object.keys(VISUALIZER_META).length} interactive algorithm visualizers synced
            with C++17, Python, and JavaScript.
          </p>
        </div>
      </div>

      <div className="visual-filters card">
        <label className="search-field">
          <Search size={16} />
          <input
            type="search"
            className="input"
            aria-label="Search algorithms"
            placeholder="Search algorithms (e.g. merge sort, Dijkstra, knapsack)…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label>
          <span className="sr-only">Filter by category</span>
          <select className="field" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="all">All {VISUALIZER_CATEGORIES.length} categories</option>
            {VISUALIZER_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="visual-layout">
        <div
          className="visual-picker visual-picker-categorized"
          role="group"
          aria-label="Choose algorithm"
        >
          {VISUALIZER_CATEGORIES.map((cat) => {
            const catItems = entries.filter(([, meta]) => meta.category === cat);
            if (!catItems.length) return null;
            return (
              <div key={cat} className="visual-cat-group">
                <strong className="visual-cat-label">{cat}</strong>
                {catItems.map(([key, meta]) => (
                  <button key={key} aria-pressed={key === active} onClick={() => setKind(key)}>
                    <b>{meta.title}</b>
                    <small>{meta.subtitle}</small>
                  </button>
                ))}
              </div>
            );
          })}
          {!entries.length && (
            <div>
              <p role="status" className="muted small">
                No algorithms match these filters.
              </p>
              <button
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

        {active && (
          <div className="visual-board card">
            <Visualizer key={active} kind={active} defaultLanguage={state.preferences.language} />
          </div>
        )}
      </div>
    </>
  );
}

export function Connect() {
  const { applications } = useCurriculum();
  return (
    <>
      <div className="studio-heading">
        <div>
          <h1>Real-World Connect</h1>
          <p>See how production software systems run on core data structures and algorithms.</p>
        </div>
      </div>
      <div className="connect-grid">
        {applications.map((a) => (
          <Link className="card connect-card" key={a.id} href={'/connect/' + a.id}>
            <span className="resume-label">
              <Globe2 size={14} />
              {a.domain}
            </span>
            <h2>{a.title}</h2>
            <b className="small">{a.technique}</b>
            <p>{a.description}</p>
            <span className="text-link">
              Open interactive demo <ArrowRight size={14} />
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
