import type { Problem } from '@/lib/types';
import { fnProblem } from './builder';

export const stage6bProblems: Problem[] = [
  // ======================== ADVANCED GRAPHS (5) ========================
  fnProblem({
    id: 'adv-graph-mst-cost',
    title: "Minimum Spanning Tree Weight (Kruskal's)",
    topicId: 'advanced-graphs',
    difficulty: 'Medium',
    description:
      'Given n vertices 0..n-1 and undirected weighted edges [u, v, weight], return the minimum total weight of a spanning tree connecting all n vertices, or -1 if the graph is disconnected.',
    input: 'Integer n and 2D undirected weighted edge array edges.',
    output: '64-bit MST weight or -1.',
    constraints: ['1 <= n <= 50,000', '0 <= edges.length <= 10^5'],
    examples: [
      {
        input: '{"n":4,"edges":[[0,1,1],[0,2,4],[1,2,2],[2,3,3],[1,3,5]]}',
        output: '6',
        explanation: 'Edges (0,1):1, (1,2):2, (2,3):3 total 6.',
      },
      { input: '{"n":3,"edges":[[0,1,5]]}', output: '-1', explanation: 'Vertex 2 disconnected.' },
    ],
    edgeCases: ['n == 1 returns 0', 'Disconnected components leave pickedEdges < n - 1'],
    signature: {
      method: 'mstCost',
      params: [
        { name: 'n', type: 'int' },
        { name: 'edges', type: 'int[][]' },
      ],
      returnType: 'long',
    },
    prerequisites: ['advanced-graphs', 'union-find'],
    hints: [
      'Sort edges ascending by weight.',
      'Merge endpoints via Disjoint Set Union whenever find(u) != find(v).',
    ],
    pattern: "Kruskal's Sorted-Edge DSU",
    complexity: {
      time: 'O(E log E)',
      space: 'O(V + E)',
      explanation: 'Sorts edges once then runs near-linear DSU.',
    },
    solution: {
      python:
        'class Solution:\n    def mstCost(self, n: int, edges: list[list[int]]) -> int:\n        p = list(range(n)); comps = n; total = 0\n        def find(x):\n            while p[x] != x: p[x] = p[p[x]]; x = p[x]\n            return x\n        for u, v, w in sorted(edges, key=lambda e: e[2]):\n            ru, rv = find(u), find(v)\n            if ru != rv: p[rv] = ru; total += w; comps -= 1\n        return total if comps == 1 else -1',
      javascript:
        'function mstCost(n, edges) {\n  const p = Array.from({ length: n }, (_, i) => i);\n  let comps = n, total = 0;\n  const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));\n  for (const [u, v, w] of [...edges].sort((a, b) => a[2] - b[2])) {\n    const ru = find(u), rv = find(v);\n    if (ru !== rv) { p[rv] = ru; total += w; comps--; }\n  }\n  return comps === 1 ? total : -1;\n}',
      cpp: 'class Solution {\npublic:\n    long long mstCost(int n, vector<vector<int>>& edges) {\n        sort(edges.begin(), edges.end(), [](const auto& a, const auto& b) { return a[2] < b[2]; });\n        vector<int> p(n); iota(p.begin(), p.end(), 0);\n        function<int(int)> find = [&](int x) -> int { return p[x] == x ? x : (p[x] = find(p[x])); };\n        long long total = 0; int comps = n;\n        for (const auto& e : edges) {\n            int ru = find(e[0]), rv = find(e[1]);\n            if (ru != rv) { p[rv] = ru; total += e[2]; comps--; }\n        }\n        return comps == 1 ? total : -1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'adv-graph-scc-count',
    title: 'Strongly Connected Components Count (Kosaraju)',
    topicId: 'advanced-graphs',
    difficulty: 'Hard',
    description:
      'Given n vertices 0..n-1 and directed edges [u, v], return the total number of Strongly Connected Components (maximal mutually reachable sets).',
    input: 'Integer n and directed edge list edges.',
    output: 'Number of SCCs.',
    constraints: ['0 <= n <= 50,000', '0 <= edges.length <= 10^5'],
    examples: [
      {
        input: '{"n":5,"edges":[[1,0],[0,2],[2,1],[0,3],[3,4]]}',
        output: '3',
        explanation: '{0,1,2}, {3}, {4} form 3 SCCs.',
      },
      {
        input: '{"n":3,"edges":[[0,1],[1,2]]}',
        output: '3',
        explanation: 'DAG without cycles has n singleton SCCs.',
      },
    ],
    edgeCases: [
      'Disconnected directed components',
      'Iterative stack avoids recursion overflow if needed',
    ],
    signature: {
      method: 'countSCC',
      params: [
        { name: 'n', type: 'int' },
        { name: 'edges', type: 'int[][]' },
      ],
      returnType: 'int',
    },
    prerequisites: ['advanced-graphs'],
    hints: [
      'Pass 1: post-order DFS on G pushes finish order.',
      'Pass 2: pop vertices in reverse finish order doing DFS on transposed graph G^T; each start marks 1 new SCC.',
    ],
    pattern: "Kosaraju's Two-Pass Finish-Order DFS",
    complexity: { time: 'O(V + E)', space: 'O(V + E)', explanation: 'Two linear graph passes.' },
    solution: {
      python:
        'class Solution:\n    def countSCC(self, n: int, edges: list[list[int]]) -> int:\n        g = [[] for _ in range(n)]; rg = [[] for _ in range(n)]\n        for u, v in edges: g[u].append(v); rg[v].append(u)\n        vis = [False] * n; order = []\n        for i in range(n):\n            if vis[i]: continue\n            st = [(i, 0)]\n            while st:\n                u, idx = st.pop()\n                if idx == 0:\n                    if vis[u]: continue\n                    vis[u] = True\n                if idx < len(g[u]): st.append((u, idx + 1)); st.append((g[u][idx], 0))\n                else: order.append(u)\n        vis2 = [False] * n; scc = 0\n        for u in reversed(order):\n            if vis2[u]: continue\n            scc += 1; stack = [u]; vis2[u] = True\n            while stack:\n                x = stack.pop()\n                for v in rg[x]:\n                    if not vis2[v]: vis2[v] = True; stack.append(v)\n        return scc',
      javascript:
        'function countSCC(n, edges) {\n  const g = Array.from({ length: n }, () => []), rg = Array.from({ length: n }, () => []);\n  for (const [u, v] of edges) { g[u].push(v); rg[v].push(u); }\n  const vis = new Uint8Array(n), order = [];\n  for (let i = 0; i < n; i++) {\n    if (vis[i]) continue;\n    const st = [[i, 0]];\n    while (st.length) {\n      const top = st[st.length - 1], u = top[0];\n      if (top[1] === 0) { if (vis[u]) { st.pop(); continue; } vis[u] = 1; }\n      if (top[1] < g[u].length) st.push([g[u][top[1]++], 0]);\n      else { st.pop(); order.push(u); }\n    }\n  }\n  const vis2 = new Uint8Array(n); let scc = 0;\n  for (let i = order.length - 1; i >= 0; i--) {\n    const s = order[i]; if (vis2[s]) continue;\n    scc++; const stack = [s]; vis2[s] = 1;\n    while (stack.length) { const x = stack.pop(); for (const v of rg[x]) if (!vis2[v]) { vis2[v] = 1; stack.push(v); } }\n  }\n  return scc;\n}',
      cpp: 'class Solution {\npublic:\n    int countSCC(int n, vector<vector<int>>& edges) {\n        vector<vector<int>> g(n), rg(n);\n        for (const auto& e : edges) { g[e[0]].push_back(e[1]); rg[e[1]].push_back(e[0]); }\n        vector<char> vis(n, 0); vector<int> order;\n        for (int i = 0; i < n; i++) if (!vis[i]) {\n            vector<pair<int, int>> st = {{i, 0}};\n            while (!st.empty()) {\n                auto& [u, idx] = st.back();\n                if (idx == 0) { if (vis[u]) { st.pop_back(); continue; } vis[u] = 1; }\n                if (idx < (int)g[u].size()) st.push_back({g[u][idx++], 0});\n                else { order.push_back(u); st.pop_back(); }\n            }\n        }\n        fill(vis.begin(), vis.end(), 0);\n        int scc = 0;\n        for (int i = (int)order.size() - 1; i >= 0; i--) if (!vis[order[i]]) {\n            scc++; vector<int> st = {order[i]}; vis[order[i]] = 1;\n            while (!st.empty()) { int x = st.back(); st.pop_back(); for (int v : rg[x]) if (!vis[v]) { vis[v] = 1; st.push_back(v); } }\n        }\n        return scc;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'adv-graph-bridges-count',
    title: 'Count Critical Network Bridges (Tarjan)',
    topicId: 'advanced-graphs',
    difficulty: 'Hard',
    description:
      'Given n servers 0..n-1 and undirected simple edges [u, v], count the number of critical edges (bridges) whose removal increases the number of connected components.',
    input: 'Integer n and undirected simple edge array edges.',
    output: 'Number of bridge edges.',
    constraints: ['1 <= n <= 50,000'],
    examples: [
      {
        input: '{"n":4,"edges":[[0,1],[1,2],[2,0],[1,3]]}',
        output: '1',
        explanation: 'Edge (1,3) is the sole bridge outside cycle 0-1-2.',
      },
      {
        input: '{"n":3,"edges":[[0,1],[1,2],[2,0]]}',
        output: '0',
        explanation: 'Every edge lies inside a cycle.',
      },
    ],
    edgeCases: ['Multiple disconnected components', 'Single tree edges are all bridges'],
    signature: {
      method: 'countBridges',
      params: [
        { name: 'n', type: 'int' },
        { name: 'edges', type: 'int[][]' },
      ],
      returnType: 'int',
    },
    prerequisites: ['advanced-graphs'],
    hints: [
      'Track discovery time tin[u] and lowest ancestor reachable low[u] in Tarjan DFS.',
      'Tree edge (u, v) is a bridge iff low[v] > tin[u].',
    ],
    pattern: "Tarjan's Low-Link Bridge DFS",
    complexity: {
      time: 'O(V + E)',
      space: 'O(V + E)',
      explanation: 'Computes discovery/low-link numbers in one DFS.',
    },
    solution: {
      python:
        'class Solution:\n    def countBridges(self, n: int, edges: list[list[int]]) -> int:\n        adj = [[] for _ in range(n)]\n        for u, v in edges: adj[u].append(v); adj[v].append(u)\n        tin = [-1] * n; low = [0] * n; timer = 0; bridges = 0\n        def dfs(u: int, p: int):\n            nonlocal timer, bridges\n            tin[u] = low[u] = timer; timer += 1\n            for v in adj[u]:\n                if v == p: continue\n                if tin[v] != -1: low[u] = min(low[u], tin[v])\n                else:\n                    dfs(v, u)\n                    low[u] = min(low[u], low[v])\n                    if low[v] > tin[u]: bridges += 1\n        for i in range(n):\n            if tin[i] == -1: dfs(i, -1)\n        return bridges',
      javascript:
        'function countBridges(n, edges) {\n  const adj = Array.from({ length: n }, () => []);\n  for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }\n  const tin = new Int32Array(n).fill(-1), low = new Int32Array(n);\n  let timer = 0, bridges = 0;\n  function dfs(u, p) {\n    tin[u] = low[u] = timer++;\n    for (const v of adj[u]) {\n      if (v === p) continue;\n      if (tin[v] !== -1) low[u] = Math.min(low[u], tin[v]);\n      else { dfs(v, u); low[u] = Math.min(low[u], low[v]); if (low[v] > tin[u]) bridges++; }\n    }\n  }\n  for (let i = 0; i < n; i++) if (tin[i] === -1) dfs(i, -1);\n  return bridges;\n}',
      cpp: 'class Solution {\npublic:\n    int countBridges(int n, vector<vector<int>>& edges) {\n        vector<vector<int>> adj(n);\n        for (const auto& e : edges) { adj[e[0]].push_back(e[1]); adj[e[1]].push_back(e[0]); }\n        vector<int> tin(n, -1), low(n, 0); int timer = 0, bridges = 0;\n        function<void(int, int)> dfs = [&](int u, int p) {\n            tin[u] = low[u] = timer++;\n            for (int v : adj[u]) {\n                if (v == p) continue;\n                if (tin[v] != -1) low[u] = min(low[u], tin[v]);\n                else { dfs(v, u); low[u] = min(low[u], low[v]); if (low[v] > tin[u]) bridges++; }\n            }\n        };\n        for (int i = 0; i < n; i++) if (tin[i] == -1) dfs(i, -1);\n        return bridges;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'adv-graph-eulerian-check',
    title: 'Eulerian Trail Existence (Undirected)',
    topicId: 'advanced-graphs',
    difficulty: 'Medium',
    description:
      'Given n vertices 0..n-1 and undirected edges [u, v] (ignoring isolated vertices with degree 0), return true if an Eulerian trail visiting every edge exactly once exists.',
    input: 'Integer n and undirected edges.',
    output: 'Boolean.',
    constraints: ['1 <= n <= 10^4'],
    examples: [
      {
        input: '{"n":4,"edges":[[0,1],[1,2],[2,3],[3,0],[0,2]]}',
        output: 'true',
        explanation: 'Exactly two vertices (0 and 2) have odd degree 3.',
      },
      {
        input: '{"n":4,"edges":[[0,1],[0,2],[0,3]]}',
        output: 'false',
        explanation: 'Four vertices have odd degree (0:3, 1:1, 2:1, 3:1).',
      },
    ],
    edgeCases: [
      'Zero edges is trivially Eulerian',
      'Non-isolated vertices must lie in ONE connected component AND odd-degree count must be 0 or 2!',
    ],
    signature: {
      method: 'hasEulerianTrail',
      params: [
        { name: 'n', type: 'int' },
        { name: 'edges', type: 'int[][]' },
      ],
      returnType: 'bool',
    },
    prerequisites: ['advanced-graphs'],
    hints: [
      'Check two conditions: (1) odd-degree count is 0 or 2, and (2) all vertices with degree > 0 belong to one connected component!',
    ],
    pattern: 'Eulerian Degree & Single-Component Criterion',
    complexity: {
      time: 'O(V + E)',
      space: 'O(V)',
      explanation: 'DSU connectivity + vertex degree parity.',
    },
    solution: {
      python:
        'class Solution:\n    def hasEulerianTrail(self, n: int, edges: list[list[int]]) -> bool:\n        if not edges: return True\n        deg = [0] * n; p = list(range(n))\n        def find(x): \n            while p[x] != x: p[x] = p[p[x]]; x = p[x]\n            return x\n        for u, v in edges:\n            deg[u] += 1; deg[v] += 1\n            p[find(v)] = find(u)\n        if sum(1 for d in deg if d % 2 == 1) not in (0, 2): return False\n        roots = {find(i) for i in range(n) if deg[i] > 0}\n        return len(roots) <= 1',
      javascript:
        'function hasEulerianTrail(n, edges) {\n  if (!edges.length) return true;\n  const deg = new Int32Array(n), p = Array.from({ length: n }, (_, i) => i);\n  const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));\n  for (const [u, v] of edges) { deg[u]++; deg[v]++; p[find(v)] = find(u); }\n  let odd = 0;\n  const roots = new Set();\n  for (let i = 0; i < n; i++) if (deg[i] > 0) { if (deg[i] % 2) odd++; roots.add(find(i)); }\n  return (odd === 0 || odd === 2) && roots.size <= 1;\n}',
      cpp: 'class Solution {\npublic:\n    bool hasEulerianTrail(int n, vector<vector<int>>& edges) {\n        if (edges.empty()) return true;\n        vector<int> deg(n, 0), p(n); iota(p.begin(), p.end(), 0);\n        function<int(int)> find = [&](int x) -> int { return p[x] == x ? x : (p[x] = find(p[x])); };\n        for (const auto& e : edges) { deg[e[0]]++; deg[e[1]]++; p[find(e[1])] = find(e[0]); }\n        int odd = 0, root = -1;\n        for (int i = 0; i < n; i++) if (deg[i] > 0) {\n            if (deg[i] % 2) odd++;\n            int r = find(i);\n            if (root == -1) root = r; else if (root != r) return false;\n        }\n        return odd == 0 || odd == 2;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-adv-graph-min-cost-points',
    title: 'Boss: Manhattan Minimum Spanning Network',
    topicId: 'advanced-graphs',
    difficulty: 'Hard',
    isBoss: true,
    description:
      "Given 2D coordinates points = [[x, y], ...], connecting two points costs Manhattan distance |x1 - x2| + |y1 - y2|. Return the minimum cost to connect all points into a single connected network using Prim's O(n^2) algorithm without storing n^2 edges explicitly.",
    input: '2D array points ([x, y]).',
    output: '64-bit minimum Manhattan MST total cost.',
    constraints: ['0 <= points.length <= 1500'],
    examples: [
      {
        input: '{"points":[[0,0],[2,2],[3,10],[5,2],[7,0]]}',
        output: '20',
        explanation:
          'Dense complete graph solved cleanly via O(n^2) Prim without sorting O(n^2 log n) edges.',
      },
      {
        input: '{"points":[[3,12],[-2,5],[-4,1]]}',
        output: '18',
        explanation: '3 points connected optimally.',
      },
    ],
    edgeCases: [
      'Empty or single point returns 0',
      'Dense Prim in O(n^2) avoids O(n^2) memory allocation',
    ],
    signature: {
      method: 'minCostConnectPoints',
      params: [{ name: 'points', type: 'int[][]' }],
      returnType: 'long',
    },
    prerequisites: ['advanced-graphs'],
    hints: [
      'Maintain minDist[v] = shortest Manhattan distance from current MST to unvisited vertex v.',
      'Repeatedly pick minimum minDist[u], mark visited, add cost, and relax all unvisited v!',
    ],
    pattern: "Dense-Graph Prim's MST in O(n^2)",
    complexity: {
      time: 'O(n^2)',
      space: 'O(n)',
      explanation: 'Optimal for dense complete metric graphs.',
    },
    solution: {
      python:
        'class Solution:\n    def minCostConnectPoints(self, points: list[list[int]]) -> int:\n        n = len(points)\n        if n <= 1: return 0\n        INF = 10**18; dist = [INF] * n; vis = [False] * n\n        dist[0] = 0; total = 0\n        for _ in range(n):\n            u = -1\n            for i in range(n):\n                if not vis[i] and (u == -1 or dist[i] < dist[u]): u = i\n            vis[u] = True; total += dist[u]\n            x1, y1 = points[u]\n            for v in range(n):\n                if not vis[v]:\n                    d = abs(x1 - points[v][0]) + abs(y1 - points[v][1])\n                    if d < dist[v]: dist[v] = d\n        return total',
      javascript:
        'function minCostConnectPoints(points) {\n  const n = points.length;\n  if (n <= 1) return 0;\n  const dist = new Array(n).fill(Infinity), vis = new Uint8Array(n);\n  dist[0] = 0; let total = 0;\n  for (let it = 0; it < n; it++) {\n    let u = -1;\n    for (let i = 0; i < n; i++) if (!vis[i] && (u === -1 || dist[i] < dist[u])) u = i;\n    vis[u] = 1; total += dist[u];\n    const [x1, y1] = points[u];\n    for (let v = 0; v < n; v++) if (!vis[v]) dist[v] = Math.min(dist[v], Math.abs(x1 - points[v][0]) + Math.abs(y1 - points[v][1]));\n  }\n  return total;\n}',
      cpp: 'class Solution {\npublic:\n    long long minCostConnectPoints(vector<vector<int>>& points) {\n        int n = (int)points.size();\n        if (n <= 1) return 0;\n        vector<long long> dist(n, 4e18); vector<char> vis(n, 0);\n        dist[0] = 0; long long total = 0;\n        for (int it = 0; it < n; it++) {\n            int u = -1;\n            for (int i = 0; i < n; i++) if (!vis[i] && (u == -1 || dist[i] < dist[u])) u = i;\n            vis[u] = 1; total += dist[u];\n            for (int v = 0; v < n; v++) if (!vis[v]) {\n                dist[v] = min(dist[v], (long long)llabs(points[u][0] - points[v][0]) + llabs(points[u][1] - points[v][1]));\n            }\n        }\n        return total;\n    }\n};',
    },
  }),

  // ======================== RANGE TREES (3 + 2 legacy = 5) ========================
  fnProblem({
    id: 'rt-range-sum-mutable',
    title: 'Point Update & Range Sum Queries (Segment Tree)',
    topicId: 'range-trees',
    difficulty: 'Medium',
    description:
      'Start with array nums. Process operations: ["set", idx, val] assigns nums[idx] = val, and ["sum", l, r] returns the inclusive sum nums[l..r].',
    input: 'Integer array nums and string[][] ops.',
    output: 'Array of 64-bit sums for every "sum" query.',
    constraints: ['1 <= nums.length <= 50,000', '0 <= ops.length <= 50,000'],
    examples: [
      {
        input: '{"nums":[1,3,5],"ops":[["sum",0,2],["set",1,2],["sum",0,2]]}',
        output: '[9,8]',
        explanation: 'Initial 1+3+5=9; after nums[1]=2 becomes 8.',
      },
      {
        input: '{"nums":[4],"ops":[["set",0,-2],["sum",0,0]]}',
        output: '[-2]',
        explanation: 'Negative update.',
      },
    ],
    edgeCases: ['Negative numbers and single-element queries l == r', '64-bit sums'],
    signature: {
      method: 'mutableRangeSum',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'ops', type: 'string[][]' },
      ],
      returnType: 'long[]',
    },
    prerequisites: ['range-trees'],
    hints: [
      'Use either a Fenwick tree on delta nums[idx] -> val (sum(r) - sum(l-1)) OR a 2n iterative sum segment tree.',
    ],
    pattern: 'Iterative Segment Tree / Fenwick Delta',
    complexity: {
      time: 'O(n + q log n)',
      space: 'O(n)',
      explanation: 'Logarithmic updates and range sum queries.',
    },
    solution: {
      python:
        'class Solution:\n    def mutableRangeSum(self, nums: list[int], ops: list[list]) -> list[int]:\n        n = len(nums); t = [0] * (2 * n)\n        for i, v in enumerate(nums): t[n + i] = v\n        for i in range(n - 1, 0, -1): t[i] = t[2 * i] + t[2 * i + 1]\n        out = []\n        for op in ops:\n            if op[0] == "set":\n                p = int(op[1]) + n; t[p] = int(op[2])\n                while p > 1: p //= 2; t[p] = t[2 * p] + t[2 * p + 1]\n            else:\n                l, r = int(op[1]) + n, int(op[2]) + n; s = 0\n                while l <= r:\n                    if l & 1: s += t[l]; l += 1\n                    if not (r & 1): s += t[r]; r -= 1\n                    l //= 2; r //= 2\n                out.append(s)\n        return out',
      javascript:
        'function mutableRangeSum(nums, ops) {\n  const n = nums.length, t = new Array(2 * n).fill(0);\n  for (let i = 0; i < n; i++) t[n + i] = nums[i];\n  for (let i = n - 1; i > 0; i--) t[i] = t[2 * i] + t[2 * i + 1];\n  const out = [];\n  for (const op of ops) {\n    if (op[0] === "set") {\n      let p = Number(op[1]) + n; t[p] = Number(op[2]);\n      for (p >>= 1; p > 0; p >>= 1) t[p] = t[2 * p] + t[2 * p + 1];\n    } else {\n      let l = Number(op[1]) + n, r = Number(op[2]) + n, s = 0;\n      while (l <= r) { if (l & 1) s += t[l++]; if (!(r & 1)) s += t[r--]; l >>= 1; r >>= 1; }\n      out.push(s);\n    }\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<long long> mutableRangeSum(vector<int>& nums, vector<vector<string>>& ops) {\n        int n = (int)nums.size();\n        vector<long long> t(2 * n, 0);\n        for (int i = 0; i < n; i++) t[n + i] = nums[i];\n        for (int i = n - 1; i > 0; i--) t[i] = t[2 * i] + t[2 * i + 1];\n        vector<long long> out;\n        for (const auto& op : ops) {\n            if (op[0] == "set") {\n                int p = stoi(op[1]) + n; t[p] = stoll(op[2]);\n                for (p >>= 1; p > 0; p >>= 1) t[p] = t[2 * p] + t[2 * p + 1];\n            } else {\n                int l = stoi(op[1]) + n, r = stoi(op[2]) + n; long long s = 0;\n                while (l <= r) { if (l & 1) s += t[l++]; if (!(r & 1)) s += t[r--]; l >>= 1; r >>= 1; }\n                out.push_back(s);\n            }\n        }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'rt-smaller-after-self',
    title: 'Count Smaller Numbers After Self (Coordinate BIT)',
    topicId: 'range-trees',
    difficulty: 'Hard',
    description:
      'Return an array counts where counts[i] is the number of smaller elements strictly to the right of nums[i] (j > i and nums[j] < nums[i]).',
    input: 'Integer array nums.',
    output: 'Array of right-smaller counts.',
    constraints: ['0 <= nums.length <= 50,000'],
    examples: [
      {
        input: '{"nums":[5,2,6,1]}',
        output: '[2,1,1,0]',
        explanation: 'Right of 5 has 2 and 1 -> 2.',
      },
      {
        input: '{"nums":[-1,-1]}',
        output: '[0,0]',
        explanation: 'Strictly smaller excludes equals.',
      },
    ],
    edgeCases: [
      'Negative numbers require coordinate compression!',
      'Duplicate elements must query rank - 1 cleanly',
    ],
    signature: {
      method: 'countSmallerAfter',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[]',
    },
    prerequisites: ['range-trees', 'binary-search'],
    hints: [
      'Coordinate-compress sorted unique nums to ranks 1..m.',
      'Sweep right-to-left: query BIT prefix(rank - 1), then add 1 at rank.',
    ],
    pattern: 'Coordinate-Compressed Reverse Fenwick Tree',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Compression + logarithmic BIT frequency updates.',
    },
    solution: {
      python:
        'class Solution:\n    def countSmallerAfter(self, nums: list[int]) -> list[int]:\n        if not nums: return []\n        vals = sorted(set(nums)); m = len(vals); bit = [0] * (m + 1)\n        def add(i): \n            while i <= m: bit[i] += 1; i += i & -i\n        def qry(i):\n            s = 0\n            while i > 0: s += bit[i]; i -= i & -i\n            return s\n        out = [0] * len(nums)\n        for i in range(len(nums) - 1, -1, -1):\n            r = bisect.bisect_left(vals, nums[i]) + 1\n            out[i] = qry(r - 1); add(r)\n        return out',
      javascript:
        'function countSmallerAfter(nums) {\n  if (!nums.length) return [];\n  const vals = [...new Set(nums)].sort((a, b) => a - b), m = vals.length;\n  const bit = new Int32Array(m + 1), out = new Array(nums.length);\n  const add = (i) => { for (; i <= m; i += i & -i) bit[i]++; };\n  const qry = (i) => { let s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; };\n  for (let i = nums.length - 1; i >= 0; i--) {\n    let l = 0, r = m; while (l < r) { const mid = (l + r) >> 1; if (vals[mid] >= nums[i]) r = mid; else l = mid + 1; }\n    out[i] = qry(l); add(l + 1);\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> countSmallerAfter(vector<int>& nums) {\n        if (nums.empty()) return {};\n        vector<int> vals = nums; sort(vals.begin(), vals.end());\n        vals.erase(unique(vals.begin(), vals.end()), vals.end());\n        int m = (int)vals.size(); vector<int> bit(m + 1, 0), out(nums.size());\n        auto add = [&](int i) { for (; i <= m; i += i & -i) bit[i]++; };\n        auto qry = [&](int i) { int s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; };\n        for (int i = (int)nums.size() - 1; i >= 0; i--) {\n            int r = (int)(lower_bound(vals.begin(), vals.end(), nums[i]) - vals.begin()) + 1;\n            out[i] = qry(r - 1); add(r);\n        }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-rt-lazy-range-add',
    title: 'Boss: Lazy Segment Tree Range Add & Range Sum',
    topicId: 'range-trees',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Maintain an array initialized to nums of length n. Process operations online: ["add", l, r, delta] adds delta to EVERY index in inclusive [l, r], and ["sum", l, r] outputs the inclusive range sum nums[l..r]. Return answers for all "sum" queries.',
    input: 'Integer array nums and 2D string array ops.',
    output: 'Array of 64-bit answers for every "sum" operation.',
    constraints: ['1 <= nums.length <= 50,000', '0 <= ops.length <= 50,000'],
    examples: [
      {
        input: '{"nums":[1,2,3,4],"ops":[["add",1,2,10],["sum",0,3],["add",0,1,-5],["sum",1,2]]}',
        output: '[30,20]',
        explanation:
          'After +10 on [1,2]: [1,12,13,4] sum=30; after -5 on [0,1]: [-4,7,13,4], sum[1..2]=20.',
      },
      {
        input: '{"nums":[0,0],"ops":[["add",0,1,5],["sum",1,1]]}',
        output: '[5]',
        explanation: 'Range add updates lazy children on read.',
      },
    ],
    edgeCases: [
      'Online interleaved updates and queries (difference array alone fails!)',
      'Negative deltas',
    ],
    signature: {
      method: 'lazyRangeSumOps',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'ops', type: 'string[][]' },
      ],
      returnType: 'long[]',
    },
    prerequisites: ['range-trees'],
    hints: [
      'Build a recursive Segment Tree storing sum[node] and lazy[node].',
      'Push lazy[node] downward to children whenever visiting partial overlaps!',
    ],
    pattern: 'Lazy Propagation Segment Tree',
    complexity: {
      time: 'O(n + q log n)',
      space: 'O(n)',
      explanation: 'Deferred range tags keep both updates and queries logarithmic.',
    },
    solution: {
      python:
        'class Solution:\n    def lazyRangeSumOps(self, nums: list[int], ops: list[list]) -> list[int]:\n        n = len(nums)\n        tree = [0] * (4 * n); lazy = [0] * (4 * n)\n        def build(idx, l, r):\n            if l == r: tree[idx] = nums[l]; return\n            m = (l + r) // 2; build(2*idx, l, m); build(2*idx+1, m+1, r)\n            tree[idx] = tree[2*idx] + tree[2*idx+1]\n        def push(idx, l, r):\n            if lazy[idx]:\n                m = (l + r) // 2; d = lazy[idx]\n                tree[2*idx] += d * (m - l + 1); lazy[2*idx] += d\n                tree[2*idx+1] += d * (r - m); lazy[2*idx+1] += d\n                lazy[idx] = 0\n        def upd(idx, l, r, ql, qr, d):\n            if ql <= l and r <= qr: tree[idx] += d * (r - l + 1); lazy[idx] += d; return\n            push(idx, l, r); m = (l + r) // 2\n            if ql <= m: upd(2*idx, l, m, ql, qr, d)\n            if qr > m: upd(2*idx+1, m+1, r, ql, qr, d)\n            tree[idx] = tree[2*idx] + tree[2*idx+1]\n        def qry(idx, l, r, ql, qr):\n            if ql <= l and r <= qr: return tree[idx]\n            push(idx, l, r); m = (l + r) // 2; ans = 0\n            if ql <= m: ans += qry(2*idx, l, m, ql, qr)\n            if qr > m: ans += qry(2*idx+1, m+1, r, ql, qr)\n            return ans\n        build(1, 0, n - 1); out = []\n        for op in ops:\n            if op[0] == "add": upd(1, 0, n - 1, int(op[1]), int(op[2]), int(op[3]))\n            else: out.append(qry(1, 0, n - 1, int(op[1]), int(op[2])))\n        return out',
      javascript:
        'function lazyRangeSumOps(nums, ops) {\n  const n = nums.length, tree = new Array(4 * n).fill(0), lazy = new Array(4 * n).fill(0);\n  function build(i, l, r) { if (l === r) { tree[i] = nums[l]; return; } const m = (l + r) >> 1; build(2*i, l, m); build(2*i+1, m+1, r); tree[i] = tree[2*i] + tree[2*i+1]; }\n  function push(i, l, r) { if (lazy[i]) { const m = (l + r) >> 1, d = lazy[i]; tree[2*i] += d * (m - l + 1); lazy[2*i] += d; tree[2*i+1] += d * (r - m); lazy[2*i+1] += d; lazy[i] = 0; } }\n  function upd(i, l, r, ql, qr, d) { if (ql <= l && r <= qr) { tree[i] += d * (r - l + 1); lazy[i] += d; return; } push(i, l, r); const m = (l + r) >> 1; if (ql <= m) upd(2*i, l, m, ql, qr, d); if (qr > m) upd(2*i+1, m+1, r, ql, qr, d); tree[i] = tree[2*i] + tree[2*i+1]; }\n  function qry(i, l, r, ql, qr) { if (ql <= l && r <= qr) return tree[i]; push(i, l, r); const m = (l + r) >> 1; let s = 0; if (ql <= m) s += qry(2*i, l, m, ql, qr); if (qr > m) s += qry(2*i+1, m+1, r, ql, qr); return s; }\n  build(1, 0, n - 1); const out = [];\n  for (const op of ops) {\n    if (op[0] === "add") upd(1, 0, n - 1, Number(op[1]), Number(op[2]), Number(op[3]));\n    else out.push(qry(1, 0, n - 1, Number(op[1]), Number(op[2])));\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<long long> lazyRangeSumOps(vector<int>& nums, vector<vector<string>>& ops) {\n        int n = (int)nums.size();\n        vector<long long> tree(4 * n, 0), lazy(4 * n, 0);\n        function<void(int, int, int)> build = [&](int i, int l, int r) {\n            if (l == r) { tree[i] = nums[l]; return; }\n            int m = (l + r) / 2; build(2*i, l, m); build(2*i+1, m+1, r); tree[i] = tree[2*i] + tree[2*i+1];\n        };\n        auto push = [&](int i, int l, int r) {\n            if (lazy[i]) { int m = (l + r) / 2; long long d = lazy[i]; tree[2*i] += d * (m - l + 1); lazy[2*i] += d; tree[2*i+1] += d * (r - m); lazy[2*i+1] += d; lazy[i] = 0; }\n        };\n        function<void(int, int, int, int, int, long long)> upd = [&](int i, int l, int r, int ql, int qr, long long d) {\n            if (ql <= l && r <= qr) { tree[i] += d * (r - l + 1); lazy[i] += d; return; }\n            push(i, l, r); int m = (l + r) / 2;\n            if (ql <= m) upd(2*i, l, m, ql, qr, d);\n            if (qr > m) upd(2*i+1, m+1, r, ql, qr, d);\n            tree[i] = tree[2*i] + tree[2*i+1];\n        };\n        function<long long(int, int, int, int, int)> qry = [&](int i, int l, int r, int ql, int qr) -> long long {\n            if (ql <= l && r <= qr) return tree[i];\n            push(i, l, r); int m = (l + r) / 2; long long s = 0;\n            if (ql <= m) s += qry(2*i, l, m, ql, qr);\n            if (qr > m) s += qry(2*i+1, m+1, r, ql, qr);\n            return s;\n        };\n        build(1, 0, n - 1); vector<long long> out;\n        for (const auto& op : ops) {\n            if (op[0] == "add") upd(1, 0, n - 1, stoi(op[1]), stoi(op[2]), stoll(op[3]));\n            else out.push_back(qry(1, 0, n - 1, stoi(op[1]), stoi(op[2])));\n        }\n        return out;\n    }\n};',
    },
  }),

  // ======================== ADVANCED STRINGS (4 + 1 legacy = 5) ========================
  fnProblem({
    id: 'str-repeated-dna-hash',
    title: 'Repeated Length-10 DNA Sequences (Rolling Hash)',
    topicId: 'advanced-strings',
    difficulty: 'Medium',
    description:
      'Given DNA string s (only A, C, G, T), return all 10-letter-long substrings that occur more than once in s, sorted lexicographically.',
    input: 'DNA string s.',
    output: 'Sorted array of unique repeated 10-mers.',
    constraints: ['0 <= s.length <= 10^5'],
    examples: [
      {
        input: '{"s":"AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT"}',
        output: '["AAAAACCCCC","CCCCCAAAAA"]',
        explanation: 'Two 10-letter sequences repeat.',
      },
      {
        input: '{"s":"AAAAAAAAAAAAA"}',
        output: '["AAAAAAAAAA"]',
        explanation: 'Overlapping matches included once.',
      },
    ],
    edgeCases: ['Length < 10 returns []', 'Output sorted ascending without duplicate entries'],
    signature: {
      method: 'findRepeatedDna',
      params: [{ name: 's', type: 'string' }],
      returnType: 'string[]',
    },
    prerequisites: ['advanced-strings', 'sliding-window'],
    hints: [
      'Encode A,C,G,T as 0,1,2,3 (2 bits each -> 20-bit rolling integer hash)!',
      'Mask window bits with (hash << 2) & ((1 << 20) - 1) | code(ch).',
    ],
    pattern: 'Fixed 20-Bit Rolling Hash',
    complexity: {
      time: 'O(n + k log k)',
      space: 'O(n)',
      explanation: 'O(1) hash transition per character.',
    },
    solution: {
      python:
        'class Solution:\n    def findRepeatedDna(self, s: str) -> list[str]:\n        if len(s) < 10: return []\n        enc = {"A":0,"C":1,"G":2,"T":3}\n        h, mask = 0, (1 << 20) - 1\n        seen, rep = set(), set()\n        for i, ch in enumerate(s):\n            h = ((h << 2) | enc[ch]) & mask\n            if i >= 9:\n                if h in seen: rep.add(s[i - 9:i + 1])\n                else: seen.add(h)\n        return sorted(rep)',
      javascript:
        'function findRepeatedDna(s) {\n  if (s.length < 10) return [];\n  const enc = { A: 0, C: 1, G: 2, T: 3 }, seen = new Set(), rep = new Set();\n  let h = 0; const mask = (1 << 20) - 1;\n  for (let i = 0; i < s.length; i++) {\n    h = ((h << 2) | enc[s[i]]) & mask;\n    if (i >= 9) { if (seen.has(h)) rep.add(s.slice(i - 9, i + 1)); else seen.add(h); }\n  }\n  return [...rep].sort();\n}',
      cpp: "class Solution {\npublic:\n    vector<string> findRepeatedDna(string s) {\n        if (s.size() < 10) return {};\n        auto enc = [](char c) { return c == 'A' ? 0 : c == 'C' ? 1 : c == 'G' ? 2 : 3; };\n        unordered_set<int> seen, added;\n        vector<string> out;\n        int h = 0, mask = (1 << 20) - 1;\n        for (int i = 0; i < (int)s.size(); i++) {\n            h = ((h << 2) | enc(s[i])) & mask;\n            if (i >= 9) {\n                if (!seen.insert(h).second && added.insert(h).second) out.push_back(s.substr(i - 9, 10));\n            }\n        }\n        sort(out.begin(), out.end());\n        return out;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'str-kmp-happy-prefix',
    title: 'Longest Happy Border Prefix',
    topicId: 'advanced-strings',
    difficulty: 'Medium',
    description:
      'Return the longest non-empty proper prefix of s that is ALSO a suffix of s (strictly shorter than s), or "" if none exists.',
    input: 'Lowercase string s.',
    output: 'Longest proper prefix-suffix string or "".',
    constraints: ['0 <= s.length <= 10^5'],
    examples: [
      { input: '{"s":"level"}', output: '"l"', explanation: 'Prefix "l" matches suffix "l".' },
      { input: '{"s":"ababab"}', output: '"abab"', explanation: 'Overlap border of length 4.' },
    ],
    edgeCases: [
      'Length <= 1 returns ""',
      'Direct application of final KMP prefix-table value lps[n - 1]',
    ],
    signature: {
      method: 'longestHappyPrefix',
      params: [{ name: 's', type: 'string' }],
      returnType: 'string',
    },
    prerequisites: ['advanced-strings'],
    hints: ['Build the KMP lps failure array; lps[n - 1] directly gives the exact length!'],
    pattern: 'KMP Prefix Table Final Border',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Single linear KMP table pass.' },
    solution: {
      python:
        'class Solution:\n    def longestHappyPrefix(self, s: str) -> str:\n        n = len(s)\n        if n <= 1: return ""\n        lps = [0] * n; j = 0\n        for i in range(1, n):\n            while j and s[i] != s[j]: j = lps[j - 1]\n            if s[i] == s[j]: j += 1\n            lps[i] = j\n        return s[:lps[-1]]',
      javascript:
        'function longestHappyPrefix(s) {\n  const n = s.length;\n  if (n <= 1) return "";\n  const lps = new Int32Array(n);\n  for (let i = 1, j = 0; i < n; i++) {\n    while (j && s[i] !== s[j]) j = lps[j - 1];\n    if (s[i] === s[j]) j++;\n    lps[i] = j;\n  }\n  return s.slice(0, lps[n - 1]);\n}',
      cpp: 'class Solution {\npublic:\n    string longestHappyPrefix(string s) {\n        int n = (int)s.size();\n        if (n <= 1) return "";\n        vector<int> lps(n, 0);\n        for (int i = 1, j = 0; i < n; i++) {\n            while (j && s[i] != s[j]) j = lps[j - 1];\n            if (s[i] == s[j]) j++;\n            lps[i] = j;\n        }\n        return s.substr(0, lps.back());\n    }\n};',
    },
  }),
  fnProblem({
    id: 'str-z-array-sum',
    title: 'Sum of String Z-Function Similarities',
    topicId: 'advanced-strings',
    difficulty: 'Hard',
    description:
      'Compute the Z-array for s where Z[0] = n and Z[i] is the longest common prefix between s and suffix s[i..]. Return the sum of all Z[i] for i = 0..n-1.',
    input: 'Lowercase string s.',
    output: '64-bit sum of Z[0..n-1].',
    constraints: ['0 <= s.length <= 10^5'],
    examples: [
      { input: '{"s":"babab"}', output: '9', explanation: 'Z = [5, 0, 3, 0, 1]; sum = 9.' },
      { input: '{"s":"aaa"}', output: '6', explanation: 'Z = [3, 2, 1]; sum = 6.' },
    ],
    edgeCases: ['Empty string -> 0', 'O(n) Z-box [l, r] required instead of quadratic scanning'],
    signature: {
      method: 'zSimilaritySum',
      params: [{ name: 's', type: 'string' }],
      returnType: 'long',
    },
    prerequisites: ['advanced-strings'],
    hints: [
      'Maintain active Z-box [l, r] matching prefix s[0..r-l].',
      'For i <= r initialize z[i] = min(r - i + 1, z[i - l]) before extending right.',
    ],
    pattern: 'Linear Z-Algorithm Prefix Similarity',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Right boundary r advances monotonically at most n steps.',
    },
    solution: {
      python:
        'class Solution:\n    def zSimilaritySum(self, s: str) -> int:\n        n = len(s)\n        if not n: return 0\n        z = [0] * n; z[0] = n; l = r = 0\n        for i in range(1, n):\n            if i <= r: z[i] = min(r - i + 1, z[i - l])\n            while i + z[i] < n and s[z[i]] == s[i + z[i]]: z[i] += 1\n            if i + z[i] - 1 > r: l, r = i, i + z[i] - 1\n        return sum(z)',
      javascript:
        'function zSimilaritySum(s) {\n  const n = s.length;\n  if (!n) return 0;\n  const z = new Int32Array(n); z[0] = n;\n  let l = 0, r = 0, total = n;\n  for (let i = 1; i < n; i++) {\n    if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);\n    while (i + z[i] < n && s[z[i]] === s[i + z[i]]) z[i]++;\n    if (i + z[i] - 1 > r) { l = i; r = i + z[i] - 1; }\n    total += z[i];\n  }\n  return total;\n}',
      cpp: 'class Solution {\npublic:\n    long long zSimilaritySum(string s) {\n        int n = (int)s.size();\n        if (!n) return 0;\n        vector<int> z(n, 0); z[0] = n;\n        int l = 0, r = 0; long long total = n;\n        for (int i = 1; i < n; i++) {\n            if (i <= r) z[i] = min(r - i + 1, z[i - l]);\n            while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;\n            if (i + z[i] - 1 > r) { l = i; r = i + z[i] - 1; }\n            total += z[i];\n        }\n        return total;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-str-shortest-palindrome',
    title: 'Boss: Shortest Palindrome Prepend (KMP Mirror)',
    topicId: 'advanced-strings',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Find the shortest palindrome you can create by prepending characters ONLY to the front of lowercase string s in O(n) time.',
    input: 'Lowercase string s.',
    output: 'Shortest resulting palindrome.',
    constraints: ['0 <= s.length <= 50,000'],
    examples: [
      {
        input: '{"s":"aacecaaa"}',
        output: '"aaacecaaa"',
        explanation: 'Longest palindromic prefix is "aacecaa", prepend reversed trailing "a".',
      },
      {
        input: '{"s":"abcd"}',
        output: '"dcbabcd"',
        explanation: 'Prefix palindrome length 1 -> prepend "dcb".',
      },
    ],
    edgeCases: ['Already a palindrome returns s unchanged', 'Empty string returns ""'],
    signature: {
      method: 'shortestPalindrome',
      params: [{ name: 's', type: 'string' }],
      returnType: 'string',
    },
    prerequisites: ['advanced-strings'],
    hints: [
      'Build combined = s + "#" + reverse(s) and compute KMP lps!',
      'The final entry lps.back() equals the longest palindromic prefix length of s.',
    ],
    pattern: 'KMP Prefix-Palindromic-Border Reduction',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Linear KMP prefix computation on s + "#" + rev(s).',
    },
    solution: {
      python:
        'class Solution:\n    def shortestPalindrome(self, s: str) -> str:\n        if not s: return ""\n        comb = s + "#" + s[::-1]\n        lps = [0] * len(comb); j = 0\n        for i in range(1, len(comb)):\n            while j and comb[i] != comb[j]: j = lps[j - 1]\n            if comb[i] == comb[j]: j += 1\n            lps[i] = j\n        pal_len = lps[-1]\n        return s[pal_len:][::-1] + s',
      javascript:
        'function shortestPalindrome(s) {\n  if (!s.length) return "";\n  const rev = [...s].reverse().join(""), comb = s + "#" + rev;\n  const lps = new Int32Array(comb.length);\n  for (let i = 1, j = 0; i < comb.length; i++) {\n    while (j && comb[i] !== comb[j]) j = lps[j - 1];\n    if (comb[i] === comb[j]) j++;\n    lps[i] = j;\n  }\n  const k = lps[comb.length - 1];\n  return [...s.slice(k)].reverse().join("") + s;\n}',
      cpp: 'class Solution {\npublic:\n    string shortestPalindrome(string s) {\n        if (s.empty()) return "";\n        string rev(s.rbegin(), s.rend());\n        string comb = s + "#" + rev;\n        vector<int> lps(comb.size(), 0);\n        for (int i = 1, j = 0; i < (int)comb.size(); i++) {\n            while (j && comb[i] != comb[j]) j = lps[j - 1];\n            if (comb[i] == comb[j]) j++;\n            lps[i] = j;\n        }\n        string tail = s.substr(lps.back());\n        reverse(tail.begin(), tail.end());\n        return tail + s;\n    }\n};',
    },
  }),
];
