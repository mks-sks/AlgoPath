'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import {
  accessLru,
  analyzeDependencyGraph,
  buildAndQuerySegmentMax,
  computeMonotonicWindow,
  createLruState,
  solveResourceAllocation,
  type AllocationJob,
} from '@/lib/demo-extras';

export function LruCacheDemo() {
  const [cap, setCap] = useState(3);
  const [lru, setLru] = useState(() => createLruState(3));
  const [customKey, setCustomKey] = useState('profile');
  const presets = ['home', 'feed', 'docs', 'auth', 'search', 'pricing'];

  function resetCap(nextCap: number) {
    setCap(nextCap);
    setLru(createLruState(nextCap));
  }

  return (
    <div className="real-demo-body">
      <div className="demo-controls">
        <label className="small">
          Capacity
          <select
            className="field"
            value={cap}
            onChange={(e) => resetCap(Number(e.target.value))}
          >
            {[2, 3, 4, 5].map((c) => (
              <option key={c} value={c}>
                {c} slots
              </option>
            ))}
          </select>
        </label>
        <div className="button-row" style={{ alignItems: 'flex-end' }}>
          {presets.map((k) => (
            <button
              key={k}
              type="button"
              className="button button-outline button-sm"
              onClick={() => setLru((prev) => accessLru(prev, k))}
            >
              Get /{k}
            </button>
          ))}
        </div>
        <div className="demo-inline-form">
          <input
            className="field"
            value={customKey}
            maxLength={16}
            onChange={(e) => setCustomKey(e.target.value)}
            aria-label="Custom page key"
          />
          <button
            type="button"
            className="button button-sm"
            onClick={() => setLru((prev) => accessLru(prev, customKey))}
          >
            Request
          </button>
        </div>
      </div>

      <div className="demo-state-row" aria-live="polite">
        <div className="demo-list">
          <strong>Doubly linked list order (MRU → LRU)</strong>
          <div className="demo-chips">
            {lru.order.map((entry, idx) => (
              <span
                key={entry.key}
                className={`badge ${idx === 0 ? 'badge-green' : idx === lru.order.length - 1 ? 'badge-gold' : ''}`}
              >
                {entry.key} {idx === 0 ? '(MRU)' : idx === lru.order.length - 1 ? '(LRU)' : ''}
              </span>
            ))}
          </div>
        </div>
        <div className="demo-metrics">
          <span className="badge badge-green">Hits: {lru.hits}</span>
          <span className="badge">Misses: {lru.misses}</span>
          <span className="badge">
            Map keys: {lru.order.length}/{lru.capacity}
          </span>
        </div>
      </div>
      <p className="small muted">{lru.lastEvent}</p>
    </div>
  );
}

export function SensorAnalyticsDemo() {
  const [windowSize, setWindowSize] = useState(3);
  const [samples, setSamples] = useState<number[]>([24, 58, 39, 41, 72, 35]);
  const [customVal, setCustomVal] = useState('64');
  const res = computeMonotonicWindow(samples, windowSize);

  function addSample(v: number) {
    if (!Number.isFinite(v)) return;
    setSamples((prev) => [...prev.slice(-11), Math.max(1, Math.min(999, Math.round(v)))]);
  }

  return (
    <div className="real-demo-body">
      <div className="demo-controls">
        <label className="small">
          Window W
          <select
            className="field"
            value={windowSize}
            onChange={(e) => setWindowSize(Number(e.target.value))}
          >
            {[2, 3, 4, 5].map((w) => (
              <option key={w} value={w}>
                {w} samples
              </option>
            ))}
          </select>
        </label>
        <div className="button-row" style={{ alignItems: 'flex-end' }}>
          <button
            type="button"
            className="button button-outline button-sm"
            onClick={() => addSample(20 + Math.floor(Math.random() * 75))}
          >
            + Random tick
          </button>
          <button
            type="button"
            className="button button-outline button-sm"
            onClick={() => addSample(95)}
          >
            + Spike (95ms)
          </button>
          <button
            type="button"
            className="button button-outline button-sm"
            onClick={() => setSamples([24, 58, 39])}
          >
            Reset stream
          </button>
        </div>
        <div className="demo-inline-form">
          <input
            className="field"
            type="number"
            min={1}
            max={999}
            value={customVal}
            onChange={(e) => setCustomVal(e.target.value)}
            aria-label="Custom latency reading"
          />
          <button
            type="button"
            className="button button-sm"
            onClick={() => addSample(Number(customVal))}
          >
            Push ms
          </button>
        </div>
      </div>

      <div className="demo-state-row">
        <div>
          <strong>Active W-sample window</strong>
          <div className="demo-chips">
            {res.windowValues.map((item) => (
              <span
                key={item.index}
                className={`badge ${res.dequeIndices[0] === item.index ? 'badge-green' : ''}`}
              >
                #{item.index}: {item.value}ms
              </span>
            ))}
          </div>
        </div>
        <div>
          <strong>Monotonic decreasing deque</strong>
          <div className="demo-chips">
            {res.dequeIndices.map((idx, pos) => (
              <span key={idx} className={`badge ${pos === 0 ? 'badge-green' : ''}`}>
                #{idx} ({samples[idx]}ms)
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="small muted">
        Current window peak: <strong>{res.maxVal ?? '—'}ms</strong>
        {res.evictedDominated.length > 0
          ? ` · Popped ${res.evictedDominated.length} dominated sample(s).`
          : ' · No dominated samples evicted on last tick.'}
      </p>
    </div>
  );
}

const DEFAULT_JOBS: AllocationJob[] = [
  { id: 'etl', name: 'ETL Batch', ram: 5, impact: 60 },
  { id: 'ml', name: 'Embedding Job', ram: 4, impact: 50 },
  { id: 'index', name: 'Search Reindex', ram: 4, impact: 48 },
  { id: 'thumb', name: 'Thumbnails', ram: 2, impact: 20 },
];

export function ResourceAllocationDemo() {
  const [capacity, setCapacity] = useState(8);
  const [jobs, setJobs] = useState<AllocationJob[]>(DEFAULT_JOBS);
  const plan = solveResourceAllocation(jobs, capacity);

  return (
    <div className="real-demo-body">
      <div className="demo-controls">
        <label className="small">
          Host RAM limit: <strong>{capacity} GB</strong>
          <input
            type="range"
            min={4}
            max={14}
            value={capacity}
            onChange={(e) => setCapacity(Number(e.target.value))}
          />
        </label>
        <button
          type="button"
          className="button button-outline button-sm"
          onClick={() => setJobs(DEFAULT_JOBS)}
        >
          Reset jobs
        </button>
      </div>
      <div className="demo-chips" style={{ marginBottom: 10 }}>
        {jobs.map((job) => {
          const picked = plan.selectedIds.includes(job.id);
          return (
            <div key={job.id} className={`badge ${picked ? 'badge-green' : ''}`}>
              <span>
                {job.name} ({job.ram}GB → {job.impact} pts) {picked ? '✓ Selected' : ''}
              </span>
            </div>
          );
        })}
      </div>
      <div className="demo-metrics">
        <span className="badge badge-green">
          DP optimal: {plan.maxImpact} pts ({plan.usedRam}/{capacity} GB)
        </span>
        <span className={`badge ${plan.greedyImpact < plan.maxImpact ? 'badge-gold' : ''}`}>
          Greedy density heuristic: {plan.greedyImpact} pts
          {plan.greedyImpact < plan.maxImpact ? ' (suboptimal!)' : ''}
        </span>
      </div>
      <div className="demo-chips" style={{ marginTop: 10 }}>
        {plan.dpRow.map((val, w) => (
          <span key={w} className="badge small">
            dp[{w}]={val}
          </span>
        ))}
      </div>
    </div>
  );
}

export function RangeDashboardDemo() {
  const [traffic, setTraffic] = useState<number[]>([32, 85, 44, 96, 28, 63, 74, 51]);
  const [ql, setQl] = useState(1);
  const [qr, setQr] = useState(5);
  const [editIdx, setEditIdx] = useState(2);
  const [editVal, setEditVal] = useState(110);

  const safeL = Math.min(ql, qr);
  const safeR = Math.max(ql, qr);
  const query = buildAndQuerySegmentMax(traffic, safeL, safeR);

  function applyUpdate() {
    setTraffic((prev) => prev.map((v, i) => (i === editIdx ? Math.max(1, editVal) : v)));
  }

  return (
    <div className="real-demo-body">
      <div className="demo-controls">
        <label className="small">
          Left index L
          <select
            className="field"
            value={safeL}
            onChange={(e) => setQl(Number(e.target.value))}
          >
            {traffic.map((_, i) => (
              <option key={i} value={i}>
                M{i}
              </option>
            ))}
          </select>
        </label>
        <label className="small">
          Right index R
          <select
            className="field"
            value={safeR}
            onChange={(e) => setQr(Number(e.target.value))}
          >
            {traffic.map((_, i) => (
              <option key={i} value={i}>
                M{i}
              </option>
            ))}
          </select>
        </label>
        <div className="demo-inline-form">
          <select
            className="field"
            value={editIdx}
            onChange={(e) => setEditIdx(Number(e.target.value))}
            aria-label="Bucket to update"
          >
            {traffic.map((_, i) => (
              <option key={i} value={i}>
                M{i}
              </option>
            ))}
          </select>
          <input
            className="field"
            type="number"
            min={1}
            max={999}
            value={editVal}
            onChange={(e) => setEditVal(Number(e.target.value))}
            aria-label="New bucket load"
          />
          <button type="button" className="button button-sm" onClick={applyUpdate}>
            Update
          </button>
        </div>
      </div>

      <div className="demo-chips" style={{ marginBottom: 10 }}>
        {traffic.map((val, i) => (
          <span
            key={i}
            className={`badge ${i >= safeL && i <= safeR ? 'badge-green' : ''}`}
          >
            M{i}: {val} req/s
          </span>
        ))}
      </div>
      <div className="demo-metrics">
        <span className="badge badge-green">
          Peak in [M{safeL}..M{safeR}]: {query.maxVal} req/s
        </span>
        <span className="badge">Tree nodes inspected: {query.nodesVisited}</span>
      </div>
      <div className="demo-chips" style={{ marginTop: 8 }}>
        {query.tree
          .filter((node) => node.status !== 'outside')
          .map((node) => (
            <span
              key={node.node}
              className={`badge small ${node.status === 'covered' ? 'badge-green' : 'badge-gold'}`}
            >
              [{node.start}..{node.end}] max={node.value} ({node.status})
            </span>
          ))}
      </div>
    </div>
  );
}

const NODES = ['api', 'auth', 'db', 'utils'];

export function FileTraversalDemo() {
  const [injectCycle, setInjectCycle] = useState(false);
  const edges: Record<string, string[]> = {
    api: ['auth', 'db'],
    auth: ['utils'],
    db: ['utils'],
    utils: injectCycle ? ['api'] : [],
  };
  const analysis = analyzeDependencyGraph(NODES, edges);

  return (
    <div className="real-demo-body">
      <div className="demo-controls">
        <button
          type="button"
          className={`button button-sm ${injectCycle ? 'button-outline' : ''}`}
          onClick={() => setInjectCycle(false)}
        >
          Valid DAG (api → auth/db → utils)
        </button>
        <button
          type="button"
          className={`button button-sm ${injectCycle ? '' : 'button-outline'}`}
          onClick={() => setInjectCycle(true)}
        >
          Add utils → api back-edge
        </button>
      </div>
      <div className="demo-chips" style={{ margin: '10px 0' }}>
        {NODES.map((n) => (
          <span
            key={n}
            className={`badge ${
              analysis.stateByNode[n] === 'cycle'
                ? 'badge-gold'
                : analysis.stateByNode[n] === 'done'
                  ? 'badge-green'
                  : ''
            }`}
          >
            {n} ({analysis.stateByNode[n]}) → [{edges[n].join(', ') || 'leaf'}]
          </span>
        ))}
      </div>
      {analysis.hasCycle ? (
        <p className="small" style={{ color: 'var(--gold)' }}>
          Cycle detected during DFS: {analysis.cyclePath.join(' → ')} — build aborted safely!
        </p>
      ) : (
        <p className="small muted">
          Acyclic dependency graph. Valid build order: <strong>{analysis.buildOrder.join(' → ')}</strong>
        </p>
      )}
    </div>
  );
}

export const extraRealWorldDemos: Record<string, () => ReactNode> = {
  'lru-cache': LruCacheDemo,
  'sensor-analytics': SensorAnalyticsDemo,
  'resource-allocation': ResourceAllocationDemo,
  'range-dashboard': RangeDashboardDemo,
  'file-traversal': FileTraversalDemo,
};

const appProblemLinkMap: Record<string, { id: string; label: string }> = {
  'undo-redo': { id: 'balanced-brackets', label: 'Balanced Brackets' },
  'priority-scheduler': { id: 'smallest-deadlines', label: 'Smallest Deadlines' },
  autocomplete: { id: 'prefix-count', label: 'Count Matching Labels' },
  'rate-limiter': { id: 'best-streak', label: 'Sliding Rate Window' },
  'binary-search': { id: 'sorted-position', label: 'Sorted Position' },
  'session-lookup': { id: 'budget-pair', label: 'A Pair Within the Budget' },
  'shortest-path': { id: 'relay-hops', label: 'Relay Hops' },
  'edit-distance': { id: 'label-repairs', label: 'Label Repairs' },
  'network-connectivity': { id: 'merge-stations', label: 'Merge Connected Stations' },
  'product-pairs': { id: 'sorted-budget', label: 'Sorted Pair Match' },
  'task-queue': { id: 'service-line', label: 'Service Line Queue' },
  'lru-cache': { id: 'design-lru-sim', label: 'LRU Cache Simulator' },
  'sensor-analytics': { id: 'queue-window-max', label: 'Sliding Window Maximum' },
  'resource-allocation': { id: 'dp-01-knapsack', label: '0/1 Knapsack' },
  'range-dashboard': { id: 'zone-peak', label: 'Segment Tree Zone Peak' },
  'file-traversal': { id: 'graph-clone-or-cycle-dir', label: 'Directed Dependency Cycle' },
};

export function ConnectPracticeCallout({ applicationId }: { applicationId: string }) {
  const link = appProblemLinkMap[applicationId];
  return (
    <div className="button-row" style={{ marginTop: 18 }}>
      <Link href={`/projects/${applicationId}`} className="button button-secondary">
        Build it yourself
      </Link>
      {link && (
        <Link href={`/practice/${link.id}`} className="button button-outline">
          Solve related problem ({link.label})
        </Link>
      )}
    </div>
  );
}
