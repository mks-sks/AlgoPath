export interface LruEntry {
  key: string;
  value: string;
}

export interface LruState {
  capacity: number;
  order: LruEntry[]; // index 0 = most recently used, last = least recently used
  hits: number;
  misses: number;
  lastEvent: string;
}

export function createLruState(capacity = 3): LruState {
  return {
    capacity: Math.max(2, Math.min(5, capacity)),
    order: [
      { key: 'home', value: '200 OK · 12KB' },
      { key: 'docs', value: '200 OK · 48KB' },
    ],
    hits: 1,
    misses: 2,
    lastEvent: 'Initialized cache with home (MRU) and docs (LRU).',
  };
}

export function accessLru(state: LruState, key: string, value = '200 OK · Fresh'): LruState {
  const clean = key.trim().slice(0, 16) || 'item';
  const idx = state.order.findIndex((item) => item.key === clean);
  if (idx !== -1) {
    const existing = state.order[idx];
    const nextOrder = [existing, ...state.order.filter((_, i) => i !== idx)];
    return {
      ...state,
      order: nextOrder,
      hits: state.hits + 1,
      lastEvent: `Cache HIT for "${clean}" — promoted to MRU in O(1).`,
    };
  }
  const inserted: LruEntry = { key: clean, value };
  const combined = [inserted, ...state.order];
  let evicted: LruEntry | undefined;
  if (combined.length > state.capacity) {
    evicted = combined.pop();
  }
  return {
    ...state,
    order: combined,
    misses: state.misses + 1,
    lastEvent: evicted
      ? `Cache MISS for "${clean}" — evicted LRU "${evicted.key}" to fit capacity ${state.capacity}.`
      : `Cache MISS for "${clean}" — inserted at MRU slot.`,
  };
}

export interface DequeWindowResult {
  windowValues: { index: number; value: number }[];
  dequeIndices: number[];
  maxVal: number | null;
  evictedDominated: number[];
  expiredIndex: number | null;
}

export function computeMonotonicWindow(samples: number[], windowSize: number): DequeWindowResult {
  const k = Math.max(1, windowSize);
  const dq: number[] = [];
  let evictedDominated: number[] = [];
  let expiredIndex: number | null = null;

  for (let i = 0; i < samples.length; i++) {
    const dom: number[] = [];
    let exp: number | null = null;
    while (dq.length && dq[0] <= i - k) {
      exp = dq.shift() ?? null;
    }
    while (dq.length && samples[dq[dq.length - 1]] <= samples[i]) {
      const removed = dq.pop();
      if (removed !== undefined) dom.push(removed);
    }
    dq.push(i);
    if (i === samples.length - 1) {
      evictedDominated = dom;
      expiredIndex = exp;
    }
  }

  const start = Math.max(0, samples.length - k);
  const windowValues = samples.slice(start).map((value, offset) => ({
    index: start + offset,
    value,
  }));

  return {
    windowValues,
    dequeIndices: dq,
    maxVal: dq.length ? samples[dq[0]] : null,
    evictedDominated,
    expiredIndex,
  };
}

export interface AllocationJob {
  id: string;
  name: string;
  ram: number;
  impact: number;
}

export interface KnapsackPlan {
  maxImpact: number;
  usedRam: number;
  selectedIds: string[];
  greedyImpact: number;
  dpRow: number[];
}

export function solveResourceAllocation(jobs: AllocationJob[], capacity: number): KnapsackPlan {
  const cap = Math.max(0, Math.floor(capacity));
  const n = jobs.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => Array(cap + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    const { ram, impact } = jobs[i - 1];
    for (let w = 0; w <= cap; w++) {
      dp[i][w] = dp[i - 1][w];
      if (ram <= w) {
        dp[i][w] = Math.max(dp[i][w], dp[i - 1][w - ram] + impact);
      }
    }
  }

  const selectedIds: string[] = [];
  let w = cap;
  let usedRam = 0;
  for (let i = n; i >= 1; i--) {
    if (dp[i][w] !== dp[i - 1][w]) {
      const job = jobs[i - 1];
      selectedIds.push(job.id);
      usedRam += job.ram;
      w -= job.ram;
    }
  }
  selectedIds.reverse();

  // Compare against greedy value-per-GB
  let greedyCap = cap;
  let greedyImpact = 0;
  const byRatio = [...jobs].sort(
    (a, b) => b.impact / Math.max(1, b.ram) - a.impact / Math.max(1, a.ram),
  );
  for (const job of byRatio) {
    if (job.ram <= greedyCap) {
      greedyCap -= job.ram;
      greedyImpact += job.impact;
    }
  }

  return {
    maxImpact: dp[n][cap],
    usedRam,
    selectedIds,
    greedyImpact,
    dpRow: dp[n],
  };
}

export interface SegmentNodeInfo {
  node: number;
  start: number;
  end: number;
  value: number;
  status: 'covered' | 'partial' | 'outside';
}

export function buildAndQuerySegmentMax(
  values: number[],
  ql: number,
  qr: number,
): {
  maxVal: number;
  nodesVisited: number;
  tree: SegmentNodeInfo[];
} {
  const n = values.length;
  const maxArr = new Array<number>(Math.max(4, n * 4)).fill(0);
  const ranges: Array<{ start: number; end: number }> = new Array(Math.max(4, n * 4));

  function build(node: number, l: number, r: number) {
    ranges[node] = { start: l, end: r };
    if (l === r) {
      maxArr[node] = values[l];
      return;
    }
    const mid = (l + r) >> 1;
    build(node * 2, l, mid);
    build(node * 2 + 1, mid + 1, r);
    maxArr[node] = Math.max(maxArr[node * 2], maxArr[node * 2 + 1]);
  }

  if (n > 0) build(1, 0, n - 1);

  const statuses = new Map<number, SegmentNodeInfo['status']>();
  let nodesVisited = 0;

  function query(node: number, l: number, r: number): number {
    nodesVisited++;
    if (qr < l || r < ql) {
      statuses.set(node, 'outside');
      return -Infinity;
    }
    if (ql <= l && r <= qr) {
      statuses.set(node, 'covered');
      return maxArr[node];
    }
    statuses.set(node, 'partial');
    const mid = (l + r) >> 1;
    return Math.max(query(node * 2, l, mid), query(node * 2 + 1, mid + 1, r));
  }

  const maxVal = n > 0 ? query(1, 0, n - 1) : 0;
  const tree: SegmentNodeInfo[] = [];
  for (let node = 1; node < maxArr.length; node++) {
    const r = ranges[node];
    if (!r) continue;
    tree.push({
      node,
      start: r.start,
      end: r.end,
      value: maxArr[node],
      status: statuses.get(node) ?? 'outside',
    });
  }

  return { maxVal, nodesVisited, tree };
}

export interface CycleAnalysis {
  hasCycle: boolean;
  cyclePath: string[];
  buildOrder: string[];
  stateByNode: Record<string, 'unvisited' | 'visiting' | 'done' | 'cycle'>;
}

export function analyzeDependencyGraph(
  nodes: string[],
  edges: Record<string, string[]>,
): CycleAnalysis {
  const color: Record<string, 0 | 1 | 2> = {};
  const parent: Record<string, string | null> = {};
  const postOrder: string[] = [];
  let cyclePath: string[] = [];

  for (const n of nodes) color[n] = 0;

  function dfs(u: string): boolean {
    color[u] = 1;
    for (const v of edges[u] ?? []) {
      if (color[v] === 1) {
        const ring = [v];
        let cur: string | null = u;
        while (cur && cur !== v) {
          ring.push(cur);
          cur = parent[cur] ?? null;
        }
        ring.push(v);
        cyclePath = ring.reverse();
        return true;
      }
      if (color[v] === 0) {
        parent[v] = u;
        if (dfs(v)) return true;
      }
    }
    color[u] = 2;
    postOrder.push(u);
    return false;
  }

  let hasCycle = false;
  for (const n of nodes) {
    if (color[n] === 0 && dfs(n)) {
      hasCycle = true;
      break;
    }
  }

  const stateByNode: Record<string, 'unvisited' | 'visiting' | 'done' | 'cycle'> = {};
  const cycleSet = new Set(cyclePath);
  for (const n of nodes) {
    if (cycleSet.has(n)) stateByNode[n] = 'cycle';
    else if (color[n] === 2) stateByNode[n] = 'done';
    else if (color[n] === 1) stateByNode[n] = 'visiting';
    else stateByNode[n] = 'unvisited';
  }

  return {
    hasCycle,
    cyclePath,
    buildOrder: hasCycle ? [] : postOrder,
    stateByNode,
  };
}
