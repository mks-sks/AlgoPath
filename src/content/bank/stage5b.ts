import type { Problem } from '@/lib/types';
import { fnProblem } from './builder';

export const stage5bProblems: Problem[] = [
  // ======================== GRAPH TRAVERSAL (5 + 2 legacy = 7) ========================
  fnProblem({
    id: 'graph-indegree-sink',
    title: 'Find Universal Sink Node (Town Judge)',
    topicId: 'graph-traversal',
    difficulty: 'Easy',
    description:
      'There are n people labeled 1..n. Directed edges [a, b] mean person a trusts person b. A universal sink (judge) trusts nobody (outdegree 0) and is trusted by all other n - 1 people (indegree n - 1). Return their label or -1 if none exists.',
    input: 'Integer n (1 <= n <= 10^4) and directed edges array trust.',
    output: 'Unique sink label (1..n), or -1.',
    constraints: ['1 <= n <= 10^4', '0 <= trust.length <= 10^5'],
    examples: [
      {
        input: '{"n":3,"trust":[[1,3],[2,3]]}',
        output: '3',
        explanation: '3 has indegree 2 and outdegree 0.',
      },
      {
        input: '{"n":3,"trust":[[1,3],[2,3],[3,1]]}',
        output: '-1',
        explanation: '3 trusts 1, disqualifying them.',
      },
    ],
    edgeCases: ['n == 1 with empty trust returns 1', 'Ignore duplicate edges assumption holds'],
    signature: {
      method: 'findJudge',
      params: [
        { name: 'n', type: 'int' },
        { name: 'trust', type: 'int[][]' },
      ],
      returnType: 'int',
    },
    prerequisites: ['graph-traversal'],
    hints: [
      'Net degree array score[b]++ and score[a]-- gives score == n - 1 iff indegree == n - 1 and outdegree == 0!',
    ],
    pattern: 'In-Degree / Out-Degree Balance',
    complexity: { time: 'O(V + E)', space: 'O(V)', explanation: 'Single edge scan + vertex scan.' },
    solution: {
      python:
        'class Solution:\n    def findJudge(self, n: int, trust: list[list[int]]) -> int:\n        deg = [0] * (n + 1)\n        for a, b in trust:\n            deg[a] -= 1; deg[b] += 1\n        for i in range(1, n + 1):\n            if deg[i] == n - 1: return i\n        return -1',
      javascript:
        'function findJudge(n, trust) {\n  const deg = new Int32Array(n + 1);\n  for (const [a, b] of trust) { deg[a]--; deg[b]++; }\n  for (let i = 1; i <= n; i++) if (deg[i] === n - 1) return i;\n  return -1;\n}',
      cpp: 'class Solution {\npublic:\n    int findJudge(int n, vector<vector<int>>& trust) {\n        vector<int> deg(n + 1, 0);\n        for (const auto& t : trust) { deg[t[0]]--; deg[t[1]]++; }\n        for (int i = 1; i <= n; i++) if (deg[i] == n - 1) return i;\n        return -1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'graph-bipartite-check',
    title: 'Check Graph 2-Colorability (Bipartite)',
    topicId: 'graph-traversal',
    difficulty: 'Medium',
    description:
      'Given an undirected graph adjacency list graph (where graph[u] lists neighbors of u), return true if vertices can be partitioned into two independent sets with every edge crossing between sets (i.e., no odd cycles).',
    input: 'Adjacency list graph.',
    output: 'Boolean.',
    constraints: ['0 <= graph.length <= 5000'],
    examples: [
      {
        input: '{"graph":[[1,3],[0,2],[1,3],[0,2]]}',
        output: 'true',
        explanation: '4-cycle alternating colors {0,2} vs {1,3}.',
      },
      {
        input: '{"graph":[[1,2,3],[0,2],[0,1,3],[0,2]]}',
        output: 'false',
        explanation: 'Contains odd 3-cycle 0-1-2.',
      },
    ],
    edgeCases: [
      'Disconnected graph must check every uncolored component',
      'Isolated vertices are trivially bipartite',
    ],
    signature: {
      method: 'isBipartite',
      params: [{ name: 'graph', type: 'int[][]' }],
      returnType: 'bool',
    },
    prerequisites: ['graph-traversal'],
    hints: [
      'Run BFS/DFS assigning 0 or 1 colors across components.',
      'Return false immediately if neighbor v already has color[v] == color[u].',
    ],
    pattern: '2-Coloring BFS/DFS Odd-Cycle Check',
    complexity: {
      time: 'O(V + E)',
      space: 'O(V)',
      explanation: 'Colors every vertex and checks every edge once.',
    },
    solution: {
      python:
        'class Solution:\n    def isBipartite(self, graph: list[list[int]]) -> bool:\n        color = [-1] * len(graph)\n        for s in range(len(graph)):\n            if color[s] != -1: continue\n            color[s] = 0; q = deque([s])\n            while q:\n                u = q.popleft()\n                for v in graph[u]:\n                    if color[v] == -1: color[v] = color[u] ^ 1; q.append(v)\n                    elif color[v] == color[u]: return False\n        return True',
      javascript:
        'function isBipartite(graph) {\n  const color = new Int8Array(graph.length).fill(-1);\n  for (let s = 0; s < graph.length; s++) {\n    if (color[s] !== -1) continue;\n    color[s] = 0; const q = [s];\n    for (let head = 0; head < q.length; head++) {\n      const u = q[head];\n      for (const v of graph[u]) {\n        if (color[v] === -1) { color[v] = color[u] ^ 1; q.push(v); }\n        else if (color[v] === color[u]) return false;\n      }\n    }\n  }\n  return true;\n}',
      cpp: 'class Solution {\npublic:\n    bool isBipartite(vector<vector<int>>& graph) {\n        int n = (int)graph.size();\n        vector<int> color(n, -1);\n        for (int s = 0; s < n; s++) {\n            if (color[s] != -1) continue;\n            color[s] = 0;\n            queue<int> q; q.push(s);\n            while (!q.empty()) {\n                int u = q.front(); q.pop();\n                for (int v : graph[u]) {\n                    if (color[v] == -1) { color[v] = color[u] ^ 1; q.push(v); }\n                    else if (color[v] == color[u]) return false;\n                }\n            }\n        }\n        return true;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'graph-course-order',
    title: 'Lexicographically Earliest Course Order (Topo Sort)',
    topicId: 'graph-traversal',
    difficulty: 'Medium',
    description:
      'There are n courses 0..n-1 and prerequisites [course, prereq] requiring prereq before course. Return the lexicographically smallest topological ordering of all n courses, or [] if a cycle makes completion impossible.',
    input: 'Integer n and 2D array prerequisites ([course, prereq]).',
    output: 'Smallest topological permutation of 0..n-1, or [] on cycle.',
    constraints: ['1 <= n <= 10^4', '0 <= prerequisites.length <= 50,000'],
    examples: [
      {
        input: '{"n":4,"prerequisites":[[1,0],[2,0],[3,1],[3,2]]}',
        output: '[0,1,2,3]',
        explanation: 'Take 0 first; between unlocked 1 and 2 pick 1 first.',
      },
      {
        input: '{"n":2,"prerequisites":[[1,0],[0,1]]}',
        output: '[]',
        explanation: 'Cycle detects impossibility.',
      },
    ],
    edgeCases: [
      'Multiple prerequisites in cycle',
      'Tie breaking requires min-heap (not plain FIFO queue) for lexicographically smallest valid order!',
    ],
    signature: {
      method: 'findSmallestCourseOrder',
      params: [
        { name: 'n', type: 'int' },
        { name: 'prerequisites', type: 'int[][]' },
      ],
      returnType: 'int[]',
    },
    prerequisites: ['graph-traversal', 'heaps'],
    hints: [
      'Compute indegree[course] and edges prereq -> course.',
      "Push zero-indegree nodes into a min-heap (Kahn's algorithm) to pick smallest unlocked index deterministically!",
    ],
    pattern: "Kahn's Topological Sort With Min-Heap",
    complexity: {
      time: 'O((V + E) log V)',
      space: 'O(V + E)',
      explanation: 'Priority queue yields deterministic lexicographical ordering.',
    },
    solution: {
      python:
        'class Solution:\n    def findSmallestCourseOrder(self, n: int, prerequisites: list[list[int]]) -> list[int]:\n        adj = [[] for _ in range(n)]; indeg = [0] * n\n        for a, b in prerequisites: adj[b].append(a); indeg[a] += 1\n        pq = [i for i in range(n) if indeg[i] == 0]\n        heapq.heapify(pq); order = []\n        while pq:\n            u = heapq.heappop(pq); order.append(u)\n            for v in adj[u]:\n                indeg[v] -= 1\n                if indeg[v] == 0: heapq.heappush(pq, v)\n        return order if len(order) == n else []',
      javascript:
        'function findSmallestCourseOrder(n, prerequisites) {\n  const adj = Array.from({ length: n }, () => []), indeg = new Int32Array(n);\n  for (const [a, b] of prerequisites) { adj[b].push(a); indeg[a]++; }\n  const pq = [];\n  const ins = (x) => { let l = 0, r = pq.length; while (l < r) { const m = (l + r) >> 1; if (pq[m] < x) l = m + 1; else r = m; } pq.splice(l, 0, x); };\n  for (let i = 0; i < n; i++) if (indeg[i] === 0) ins(i);\n  const order = [];\n  while (pq.length) {\n    const u = pq.shift(); order.push(u);\n    for (const v of adj[u]) if (--indeg[v] === 0) ins(v);\n  }\n  return order.length === n ? order : [];\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> findSmallestCourseOrder(int n, vector<vector<int>>& prerequisites) {\n        vector<vector<int>> adj(n); vector<int> indeg(n, 0);\n        for (const auto& p : prerequisites) { adj[p[1]].push_back(p[0]); indeg[p[0]]++; }\n        priority_queue<int, vector<int>, greater<int>> pq;\n        for (int i = 0; i < n; i++) if (indeg[i] == 0) pq.push(i);\n        vector<int> order;\n        while (!pq.empty()) {\n            int u = pq.top(); pq.pop(); order.push_back(u);\n            for (int v : adj[u]) if (--indeg[v] == 0) pq.push(v);\n        }\n        return (int)order.size() == n ? order : vector<int>{};\n    }\n};',
    },
  }),
  fnProblem({
    id: 'graph-island-count-grid',
    title: 'Count Islands in Binary Grid',
    topicId: 'graph-traversal',
    difficulty: 'Easy',
    description:
      'Given a grid matrix of 1s (land) and 0s (water), count the number of 4-directionally connected land islands.',
    input: '2D grid matrix.',
    output: 'Integer island count.',
    constraints: ['0 <= m, n <= 300'],
    examples: [
      {
        input: '{"grid":[[1,1,0,0],[1,1,0,0],[0,0,1,0],[0,0,0,1]]}',
        output: '3',
        explanation: 'Three separated land regions.',
      },
      { input: '{"grid":[[0,0],[0,0]]}', output: '0', explanation: 'All water.' },
    ],
    edgeCases: ['Empty grid returns 0', 'Diagonal touches are NOT connected'],
    signature: {
      method: 'numGridIslands',
      params: [{ name: 'grid', type: 'int[][]' }],
      returnType: 'int',
    },
    prerequisites: ['graph-traversal', 'matrices'],
    hints: [
      'Flood-fill every unvisited 1 cell to 0 using iterative BFS/DFS stack (preventing recursion overflow on large grids).',
    ],
    pattern: 'Iterative Grid Flood Fill',
    complexity: {
      time: 'O(m * n)',
      space: 'O(m * n)',
      explanation: 'Visits each cell at most once.',
    },
    solution: {
      python:
        'class Solution:\n    def numGridIslands(self, grid: list[list[int]]) -> int:\n        if not grid: return 0\n        m, n, cnt = len(grid), len(grid[0]), 0\n        for r in range(m):\n            for c in range(n):\n                if grid[r][c] == 1:\n                    cnt += 1; grid[r][c] = 0; st = [(r, c)]\n                    while st:\n                        x, y = st.pop()\n                        for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):\n                            nx, ny = x + dx, y + dy\n                            if 0 <= nx < m and 0 <= ny < n and grid[nx][ny] == 1:\n                                grid[nx][ny] = 0; st.append((nx, ny))\n        return cnt',
      javascript:
        'function numGridIslands(grid) {\n  if (!grid.length) return 0;\n  const m = grid.length, n = grid[0].length;\n  let cnt = 0;\n  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) {\n    if (grid[r][c] === 1) {\n      cnt++; grid[r][c] = 0; const st = [[r, c]];\n      while (st.length) {\n        const [x, y] = st.pop();\n        for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {\n          const nx = x + dx, ny = y + dy;\n          if (nx >= 0 && nx < m && ny >= 0 && ny < n && grid[nx][ny] === 1) { grid[nx][ny] = 0; st.push([nx, ny]); }\n        }\n      }\n    }\n  }\n  return cnt;\n}',
      cpp: 'class Solution {\npublic:\n    int numGridIslands(vector<vector<int>>& grid) {\n        if (grid.empty()) return 0;\n        int m = (int)grid.size(), n = (int)grid[0].size(), cnt = 0;\n        const int dr[4] = {1,-1,0,0}, dc[4] = {0,0,1,-1};\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) {\n            if (grid[r][c] == 1) {\n                cnt++; grid[r][c] = 0; vector<pair<int, int>> st = {{r, c}};\n                while (!st.empty()) {\n                    auto [x, y] = st.back(); st.pop_back();\n                    for (int d = 0; d < 4; d++) {\n                        int nx = x + dr[d], ny = y + dc[d];\n                        if (nx >= 0 && nx < m && ny >= 0 && ny < n && grid[nx][ny] == 1) { grid[nx][ny] = 0; st.push_back({nx, ny}); }\n                    }\n                }\n            }\n        }\n        return cnt;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-graph-word-ladder',
    title: 'Boss: Shortest Word Mutation Ladder Length',
    topicId: 'graph-traversal',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Given beginWord, endWord, and wordList of equal-length lowercase words, return the length (number of words) of the shortest transformation sequence from beginWord to endWord changing one character at a time where every intermediate word belongs to wordList. Return 0 if impossible.',
    input: 'Strings beginWord, endWord and string array wordList.',
    output: 'Minimum number of words in ladder, or 0.',
    constraints: ['1 <= word.length <= 10', '1 <= wordList.length <= 5000'],
    examples: [
      {
        input:
          '{"beginWord":"hit","endWord":"cog","wordList":["hot","dot","dog","lot","log","cog"]}',
        output: '5',
        explanation: 'hit -> hot -> dot -> dog -> cog uses 5 words.',
      },
      {
        input: '{"beginWord":"hit","endWord":"cog","wordList":["hot","dot","dog","lot","log"]}',
        output: '0',
        explanation: 'endWord not in wordList.',
      },
    ],
    edgeCases: [
      'endWord absent from wordList returns 0 immediately',
      'beginWord already equals endWord (if in list/or start distance 1)',
    ],
    signature: {
      method: 'ladderLength',
      params: [
        { name: 'beginWord', type: 'string' },
        { name: 'endWord', type: 'string' },
        { name: 'wordList', type: 'string[]' },
      ],
      returnType: 'int',
    },
    prerequisites: ['graph-traversal'],
    hints: [
      'Put wordList in a hash set; erase words upon visiting so we never revisit.',
      'Generate 26*L one-letter neighbors per popped word inside BFS.',
    ],
    pattern: 'Implicit-Graph Level-Order Word BFS',
    complexity: {
      time: 'O(N * L * 26)',
      space: 'O(N)',
      explanation: 'Removes visited dictionary entries permanently on first visit.',
    },
    solution: {
      python:
        'class Solution:\n    def ladderLength(self, beginWord: str, endWord: str, wordList: list[str]) -> int:\n        dict_set = set(wordList)\n        if endWord not in dict_set: return 0\n        q = deque([(beginWord, 1)])\n        dict_set.discard(beginWord)\n        while q:\n            w, d = q.popleft()\n            if w == endWord: return d\n            for i in range(len(w)):\n                for c in "abcdefghijklmnopqrstuvwxyz":\n                    nw = w[:i] + c + w[i+1:]\n                    if nw in dict_set: dict_set.remove(nw); q.append((nw, d + 1))\n        return 0',
      javascript:
        'function ladderLength(beginWord, endWord, wordList) {\n  const dict = new Set(wordList);\n  if (!dict.has(endWord)) return 0;\n  const q = [[beginWord, 1]];\n  dict.delete(beginWord);\n  for (let h = 0; h < q.length; h++) {\n    const [w, d] = q[h];\n    if (w === endWord) return d;\n    for (let i = 0; i < w.length; i++) {\n      for (let c = 97; c <= 122; c++) {\n        const nw = w.slice(0, i) + String.fromCharCode(c) + w.slice(i + 1);\n        if (dict.has(nw)) { dict.delete(nw); q.push([nw, d + 1]); }\n      }\n    }\n  }\n  return 0;\n}',
      cpp: "class Solution {\npublic:\n    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {\n        unordered_set<string> dict(wordList.begin(), wordList.end());\n        if (!dict.count(endWord)) return 0;\n        queue<pair<string, int>> q;\n        q.push({beginWord, 1});\n        dict.erase(beginWord);\n        while (!q.empty()) {\n            auto [w, d] = move(q.front()); q.pop();\n            if (w == endWord) return d;\n            for (int i = 0; i < (int)w.size(); i++) {\n                char orig = w[i];\n                for (char c = 'a'; c <= 'z'; c++) {\n                    if (c == orig) continue;\n                    w[i] = c;\n                    if (dict.erase(w)) q.push({w, d + 1});\n                }\n                w[i] = orig;\n            }\n        }\n        return 0;\n    }\n};",
    },
  }),

  // ======================== SHORTEST PATHS (4 + 1 legacy = 5) ========================
  fnProblem({
    id: 'sp-bellman-k-stops',
    title: 'Cheapest Flight Within K Stops',
    topicId: 'shortest-paths',
    difficulty: 'Medium',
    description:
      'There are n cities 0..n-1 with directed weighted flights [from, to, price]. Find the cheapest route from src to dst using AT MOST k intermediate stops (at most k + 1 edges), or return -1 if no such route exists.',
    input: 'Integers n, src, dst, k and 2D array flights ([u, v, cost]).',
    output: 'Minimum cost or -1.',
    constraints: ['1 <= n <= 500', '0 <= k < n'],
    examples: [
      {
        input:
          '{"n":4,"flights":[[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]],"src":0,"dst":3,"k":1}',
        output: '700',
        explanation: 'At most 1 stop forces 0->1->3 (700) since 0->1->2->3 needs 2 stops.',
      },
      {
        input: '{"n":3,"flights":[[0,1,100],[1,2,100],[0,2,500]],"src":0,"dst":2,"k":0}',
        output: '500',
        explanation: '0 stops allows direct flights only.',
      },
    ],
    edgeCases: [
      'Must snapshot previous iteration dist array so k+1 edges cannot chain within one round!',
    ],
    signature: {
      method: 'cheapestWithinKStops',
      params: [
        { name: 'n', type: 'int' },
        { name: 'flights', type: 'int[][]' },
        { name: 'src', type: 'int' },
        { name: 'dst', type: 'int' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['shortest-paths'],
    hints: [
      'Run Bellman-Ford for exactly k + 1 passes.',
      'Read distances from a copy prevDist while writing into curDist so paths never use > round edges cleanly!',
    ],
    pattern: 'Edge-Count-Capped Bellman-Ford',
    complexity: {
      time: 'O((k + 1) * E)',
      space: 'O(V)',
      explanation: 'Clones distance array k + 1 times cleanly.',
    },
    solution: {
      python:
        'class Solution:\n    def cheapestWithinKStops(self, n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:\n        INF = 10**15\n        dist = [INF] * n; dist[src] = 0\n        for _ in range(k + 1):\n            nxt = list(dist)\n            for u, v, w in flights:\n                if dist[u] < INF and dist[u] + w < nxt[v]: nxt[v] = dist[u] + w\n            dist = nxt\n        return -1 if dist[dst] >= INF else dist[dst]',
      javascript:
        'function cheapestWithinKStops(n, flights, src, dst, k) {\n  let dist = new Array(n).fill(Infinity); dist[src] = 0;\n  for (let i = 0; i <= k; i++) {\n    const nxt = [...dist];\n    for (const [u, v, w] of flights) if (dist[u] + w < nxt[v]) nxt[v] = dist[u] + w;\n    dist = nxt;\n  }\n  return Number.isFinite(dist[dst]) ? dist[dst] : -1;\n}',
      cpp: 'class Solution {\npublic:\n    int cheapestWithinKStops(int n, vector<vector<int>>& flights, int src, int dst, int k) {\n        const int INF = 1e9;\n        vector<int> dist(n, INF); dist[src] = 0;\n        for (int i = 0; i <= k; i++) {\n            vector<int> nxt = dist;\n            for (const auto& f : flights) {\n                if (dist[f[0]] < INF && dist[f[0]] + f[2] < nxt[f[1]]) nxt[f[1]] = dist[f[0]] + f[2];\n            }\n            dist = move(nxt);\n        }\n        return dist[dst] >= INF ? -1 : dist[dst];\n    }\n};',
    },
  }),
  fnProblem({
    id: 'sp-floyd-threshold',
    title: 'City With Smallest Reachable Neighborhood',
    topicId: 'shortest-paths',
    difficulty: 'Medium',
    description:
      'There are n cities 0..n-1 with undirected weighted edges [u, v, w]. Return the city i with the fewest OTHER reachable cities whose shortest-path distance <= threshold. If multiple tie, return the city with the largest city ID.',
    input: 'Integer n, undirected weighted edges, and threshold.',
    output: 'Best city ID.',
    constraints: ['1 <= n <= 100'],
    examples: [
      {
        input: '{"n":4,"edges":[[0,1,3],[1,2,1],[1,3,4],[2,3,1]],"threshold":4}',
        output: '3',
        explanation: 'Cities 0 and 3 each reach 2 neighbors <= 4; tie chooses 3.',
      },
      {
        input: '{"n":2,"edges":[[0,1,10]],"threshold":5}',
        output: '1',
        explanation: 'Neither reaches other; largest ID is 1.',
      },
    ],
    edgeCases: ['Exclude self (j == i)', 'Disconnected graph handled cleanly via INF guard'],
    signature: {
      method: 'findCityWithinThreshold',
      params: [
        { name: 'n', type: 'int' },
        { name: 'edges', type: 'int[][]' },
        { name: 'threshold', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['shortest-paths'],
    hints: [
      'Run Floyd-Warshall d[i][j] = min(d[i][j], d[i][k] + d[k][j]).',
      'Use <= in the tie-breaking comparison to automatically prefer higher city indices!',
    ],
    pattern: 'Floyd-Warshall All-Pairs Shortest Paths',
    complexity: {
      time: 'O(n^3)',
      space: 'O(n^2)',
      explanation: 'Triple loop builds exact all-pairs matrix.',
    },
    solution: {
      python:
        'class Solution:\n    def findCityWithinThreshold(self, n: int, edges: list[list[int]], threshold: int) -> int:\n        INF = 10**9\n        d = [[INF] * n for _ in range(n)]\n        for i in range(n): d[i][i] = 0\n        for u, v, w in edges: d[u][v] = min(d[u][v], w); d[v][u] = min(d[v][u], w)\n        for k in range(n):\n            for i in range(n):\n                for j in range(n):\n                    if d[i][k] + d[k][j] < d[i][j]: d[i][j] = d[i][k] + d[k][j]\n        best, ans = n + 1, 0\n        for i in range(n):\n            cnt = sum(1 for j in range(n) if j != i and d[i][j] <= threshold)\n            if cnt <= best: best = cnt; ans = i\n        return ans',
      javascript:
        'function findCityWithinThreshold(n, edges, threshold) {\n  const d = Array.from({ length: n }, () => new Array(n).fill(Infinity));\n  for (let i = 0; i < n; i++) d[i][i] = 0;\n  for (const [u, v, w] of edges) { d[u][v] = Math.min(d[u][v], w); d[v][u] = Math.min(d[v][u], w); }\n  for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++)\n    if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];\n  let best = n + 1, ans = 0;\n  for (let i = 0; i < n; i++) {\n    let cnt = 0; for (let j = 0; j < n; j++) if (j !== i && d[i][j] <= threshold) cnt++;\n    if (cnt <= best) { best = cnt; ans = i; }\n  }\n  return ans;\n}',
      cpp: 'class Solution {\npublic:\n    int findCityWithinThreshold(int n, vector<vector<int>>& edges, int threshold) {\n        const int INF = 1e9;\n        vector<vector<int>> d(n, vector<int>(n, INF));\n        for (int i = 0; i < n; i++) d[i][i] = 0;\n        for (const auto& e : edges) { d[e[0]][e[1]] = min(d[e[0]][e[1]], e[2]); d[e[1]][e[0]] = min(d[e[1]][e[0]], e[2]); }\n        for (int k = 0; k < n; k++) for (int i = 0; i < n; i++) for (int j = 0; j < n; j++)\n            d[i][j] = min(d[i][j], d[i][k] + d[k][j]);\n        int best = n + 1, ans = 0;\n        for (int i = 0; i < n; i++) {\n            int cnt = 0;\n            for (int j = 0; j < n; j++) if (j != i && d[i][j] <= threshold) cnt++;\n            if (cnt <= best) { best = cnt; ans = i; }\n        }\n        return ans;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'sp-network-delay',
    title: 'Broadcast Signal Delay Time (0-Indexed)',
    topicId: 'shortest-paths',
    difficulty: 'Medium',
    description:
      'Given n nodes 0..n-1, directed edges [u, v, time], and source k, return the minimum time for ALL n nodes to receive a signal originating at k, or -1 if any node is unreachable.',
    input: 'Integers n, source k, and directed weighted edges times.',
    output: 'Maximum shortest-path distance across all vertices, or -1.',
    constraints: ['1 <= n <= 500', '0 <= k < n'],
    examples: [
      {
        input: '{"n":4,"times":[[2,1,1],[2,3,1],[3,0,1]],"k":2}',
        output: '2',
        explanation: 'Distances: 2:0, 1:1, 3:1, 0:2; max is 2.',
      },
      {
        input: '{"n":2,"times":[[0,1,1]],"k":1}',
        output: '-1',
        explanation: 'Node 0 unreachable from 1.',
      },
    ],
    edgeCases: ['Unreachable node forces -1', 'n == 1 returns 0'],
    signature: {
      method: 'networkDelay',
      params: [
        { name: 'n', type: 'int' },
        { name: 'times', type: 'int[][]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['shortest-paths'],
    hints: ['Run Dijkstra from k and return max(dist) if all dist[i] < INF else -1.'],
    pattern: "Dijkstra's Single-Source All-Reach",
    complexity: {
      time: 'O((V + E) log V)',
      space: 'O(V + E)',
      explanation: 'Priority queue finds exact shortest arrival times.',
    },
    solution: {
      python:
        'class Solution:\n    def networkDelay(self, n: int, times: list[list[int]], k: int) -> int:\n        adj = [[] for _ in range(n)]\n        for u, v, w in times: adj[u].append((v, w))\n        INF = 10**15; dist = [INF] * n; dist[k] = 0; pq = [(0, k)]\n        while pq:\n            d, u = heapq.heappop(pq)\n            if d > dist[u]: continue\n            for v, w in adj[u]:\n                if d + w < dist[v]: dist[v] = d + w; heapq.heappush(pq, (dist[v], v))\n        mx = max(dist)\n        return -1 if mx >= INF else mx',
      javascript:
        'function networkDelay(n, times, k) {\n  const adj = Array.from({ length: n }, () => []);\n  for (const [u, v, w] of times) adj[u].push([v, w]);\n  const dist = new Array(n).fill(Infinity); dist[k] = 0;\n  const pq = [[0, k]];\n  while (pq.length) {\n    pq.sort((a, b) => a[0] - b[0]);\n    const [d, u] = pq.shift();\n    if (d > dist[u]) continue;\n    for (const [v, w] of adj[u]) if (d + w < dist[v]) { dist[v] = d + w; pq.push([dist[v], v]); }\n  }\n  const mx = Math.max(...dist);\n  return Number.isFinite(mx) ? mx : -1;\n}',
      cpp: 'class Solution {\npublic:\n    int networkDelay(int n, vector<vector<int>>& times, int k) {\n        vector<vector<pair<int, int>>> adj(n);\n        for (const auto& t : times) adj[t[0]].push_back({t[1], t[2]});\n        const int INF = 1e9;\n        vector<int> dist(n, INF); dist[k] = 0;\n        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;\n        pq.push({0, k});\n        while (!pq.empty()) {\n            auto [d, u] = pq.top(); pq.pop();\n            if (d > dist[u]) continue;\n            for (auto [v, w] : adj[u]) if (d + w < dist[v]) { dist[v] = d + w; pq.push({dist[v], v}); }\n        }\n        int mx = *max_element(dist.begin(), dist.end());\n        return mx >= INF ? -1 : mx;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-sp-count-shortest-ways',
    title: 'Boss: Number of Shortest Paths Modulo 10^9+7',
    topicId: 'shortest-paths',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Given n intersections 0..n-1 connected by undirected weighted roads [u, v, time], count how many distinct shortest-time paths go from 0 to n - 1, modulo 1,000,000,007.',
    input: 'Integer n and undirected weighted roads ([u, v, time]).',
    output: 'Way count modulo 10^9 + 7.',
    constraints: ['1 <= n <= 1000', '1 <= time <= 10^9'],
    examples: [
      {
        input: '{"n":4,"roads":[[0,1,2],[0,2,2],[1,3,2],[2,3,2]]}',
        output: '2',
        explanation: 'Both 0-1-3 and 0-2-3 achieve cost 4.',
      },
      {
        input: '{"n":3,"roads":[[0,1,5],[1,2,5],[0,2,10]]}',
        output: '2',
        explanation: 'Direct 10 ties 5 + 5 = 10.',
      },
    ],
    edgeCases: ['Long 64-bit path durations up to 10^12', 'n == 1 has 1 trivial path'],
    signature: {
      method: 'countShortestPaths',
      params: [
        { name: 'n', type: 'int' },
        { name: 'roads', type: 'int[][]' },
      ],
      returnType: 'int',
    },
    prerequisites: ['shortest-paths'],
    hints: [
      'Run 64-bit Dijkstra tracking ways[v] alongside dist[v].',
      'If newDist < dist[v]: ways[v] = ways[u]; if newDist == dist[v]: ways[v] = (ways[v] + ways[u]) % MOD.',
    ],
    pattern: 'Dijkstra + Path-Counting DP',
    complexity: {
      time: 'O((V + E) log V)',
      space: 'O(V + E)',
      explanation: 'Counts shortest-path DAG multiplicities inline during Dijkstra.',
    },
    solution: {
      python:
        'class Solution:\n    def countShortestPaths(self, n: int, roads: list[list[int]]) -> int:\n        MOD = 10**9 + 7\n        adj = [[] for _ in range(n)]\n        for u, v, w in roads: adj[u].append((v, w)); adj[v].append((u, w))\n        INF = 10**18; dist = [INF] * n; ways = [0] * n\n        dist[0] = 0; ways[0] = 1; pq = [(0, 0)]\n        while pq:\n            d, u = heapq.heappop(pq)\n            if d > dist[u]: continue\n            for v, w in adj[u]:\n                nd = d + w\n                if nd < dist[v]: dist[v] = nd; ways[v] = ways[u]; heapq.heappush(pq, (nd, v))\n                elif nd == dist[v]: ways[v] = (ways[v] + ways[u]) % MOD\n        return ways[n - 1] % MOD',
      javascript:
        'function countShortestPaths(n, roads) {\n  const MOD = 1000000007;\n  const adj = Array.from({ length: n }, () => []);\n  for (const [u, v, w] of roads) { adj[u].push([v, w]); adj[v].push([u, w]); }\n  const dist = new Array(n).fill(Infinity), ways = new Array(n).fill(0);\n  dist[0] = 0; ways[0] = 1;\n  const pq = [[0, 0]];\n  while (pq.length) {\n    pq.sort((a, b) => a[0] - b[0]);\n    const [d, u] = pq.shift();\n    if (d > dist[u]) continue;\n    for (const [v, w] of adj[u]) {\n      const nd = d + w;\n      if (nd < dist[v]) { dist[v] = nd; ways[v] = ways[u]; pq.push([nd, v]); }\n      else if (nd === dist[v]) ways[v] = (ways[v] + ways[u]) % MOD;\n    }\n  }\n  return ways[n - 1] % MOD;\n}',
      cpp: 'class Solution {\npublic:\n    int countShortestPaths(int n, vector<vector<int>>& roads) {\n        const long long MOD = 1000000007LL, INF = 4e18;\n        vector<vector<pair<int, long long>>> adj(n);\n        for (const auto& r : roads) { adj[r[0]].push_back({r[1], r[2]}); adj[r[1]].push_back({r[0], r[2]}); }\n        vector<long long> dist(n, INF), ways(n, 0);\n        dist[0] = 0; ways[0] = 1;\n        priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> pq;\n        pq.push({0, 0});\n        while (!pq.empty()) {\n            auto [d, u] = pq.top(); pq.pop();\n            if (d > dist[u]) continue;\n            for (auto [v, w] : adj[u]) {\n                long long nd = d + w;\n                if (nd < dist[v]) { dist[v] = nd; ways[v] = ways[u]; pq.push({nd, v}); }\n                else if (nd == dist[v]) ways[v] = (ways[v] + ways[u]) % MOD;\n            }\n        }\n        return (int)(ways[n - 1] % MOD);\n    }\n};',
    },
  }),

  // ======================== UNION-FIND / DSU (4 + 1 legacy = 5) ========================
  fnProblem({
    id: 'uf-redundant-edge',
    title: 'Find Cycle-Creating Tree Edge',
    topicId: 'union-find',
    difficulty: 'Medium',
    description:
      'Starting from an undirected 1-indexed tree of nodes 1..n, one extra edge was added creating a cycle. Given n edges [u, v], return the LAST edge in the input whose union connects two nodes already in the same component.',
    input: '2D array edges of 1-based endpoints [u, v].',
    output: '2-element array [u, v].',
    constraints: ['3 <= edges.length <= 10^4'],
    examples: [
      {
        input: '{"edges":[[1,2],[1,3],[2,3]]}',
        output: '[2,3]',
        explanation: '2 and 3 are already connected via 1.',
      },
      {
        input: '{"edges":[[1,2],[2,3],[3,4],[1,4],[1,5]]}',
        output: '[1,4]',
        explanation: 'Last cycle edge.',
      },
    ],
    edgeCases: ['Cycle closed cleanly even if tree branches extend after cycle edge'],
    signature: {
      method: 'findRedundantEdge',
      params: [{ name: 'edges', type: 'int[][]' }],
      returnType: 'int[]',
    },
    prerequisites: ['union-find'],
    hints: ['Process edges in order checking find(u) == find(v) via path compression DSU.'],
    pattern: 'DSU Cycle Detection Edge',
    complexity: {
      time: 'O(n alpha(n))',
      space: 'O(n)',
      explanation: 'Stops immediately at first redundant edge.',
    },
    solution: {
      python:
        'class Solution:\n    def findRedundantEdge(self, edges: list[list[int]]) -> list[int]:\n        p = list(range(len(edges) + 1))\n        def find(x): \n            while p[x] != x: p[x] = p[p[x]]; x = p[x]\n            return x\n        for u, v in edges:\n            ru, rv = find(u), find(v)\n            if ru == rv: return [u, v]\n            p[rv] = ru\n        return []',
      javascript:
        'function findRedundantEdge(edges) {\n  const p = Array.from({ length: edges.length + 1 }, (_, i) => i);\n  const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));\n  for (const [u, v] of edges) {\n    const ru = find(u), rv = find(v);\n    if (ru === rv) return [u, v];\n    p[rv] = ru;\n  }\n  return [];\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> findRedundantEdge(vector<vector<int>>& edges) {\n        vector<int> p(edges.size() + 1);\n        iota(p.begin(), p.end(), 0);\n        function<int(int)> find = [&](int x) -> int { return p[x] == x ? x : (p[x] = find(p[x])); };\n        for (const auto& e : edges) {\n            int ru = find(e[0]), rv = find(e[1]);\n            if (ru == rv) return e;\n            p[rv] = ru;\n        }\n        return {};\n    }\n};',
    },
  }),
  fnProblem({
    id: 'uf-satisfiability-eq',
    title: 'Equality Equations Satisfiability',
    topicId: 'union-find',
    difficulty: 'Medium',
    description:
      'Given equations of form "a==b" or "a!=b" involving single lowercase letters a..z, return true if consistent assignments exist for all 26 variables.',
    input: 'String array equations.',
    output: 'Boolean consistency.',
    constraints: ['0 <= equations.length <= 5000'],
    examples: [
      {
        input: '{"equations":["a==b","b!=a"]}',
        output: 'false',
        explanation: 'Union contradicts inequality.',
      },
      { input: '{"equations":["b==a","a==b"]}', output: 'true', explanation: 'Consistent.' },
    ],
    edgeCases: ['Self inequality like "a!=a" returns false', 'Union all == BEFORE checking any !='],
    signature: {
      method: 'equationsPossible',
      params: [{ name: 'equations', type: 'string[]' }],
      returnType: 'bool',
    },
    prerequisites: ['union-find'],
    hints: [
      'Two passes: first union all == edges; second verify find(x) != find(y) for every != constraint.',
    ],
    pattern: 'Two-Pass Equivalence Class DSU',
    complexity: {
      time: 'O(n alpha(26)) = O(n)',
      space: 'O(1)',
      explanation: 'Fixed 26-element Disjoint Set.',
    },
    solution: {
      python:
        'class Solution:\n    def equationsPossible(self, equations: list[str]) -> bool:\n        p = list(range(26))\n        def find(x): return x if p[x] == x else find(p[x])\n        for eq in equations:\n            if eq[1] == "=": p[find(ord(eq[3]) - 97)] = find(ord(eq[0]) - 97)\n        return all(find(ord(eq[0]) - 97) != find(ord(eq[3]) - 97) for eq in equations if eq[1] == "!")',
      javascript:
        'function equationsPossible(equations) {\n  const p = Array.from({ length: 26 }, (_, i) => i);\n  const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));\n  for (const eq of equations) if (eq[1] === "=") p[find(eq.charCodeAt(3) - 97)] = find(eq.charCodeAt(0) - 97);\n  for (const eq of equations) if (eq[1] === "!" && find(eq.charCodeAt(0) - 97) === find(eq.charCodeAt(3) - 97)) return false;\n  return true;\n}',
      cpp: "class Solution {\npublic:\n    bool equationsPossible(vector<string>& equations) {\n        int p[26]; iota(p, p + 26, 0);\n        function<int(int)> find = [&](int x) -> int { return p[x] == x ? x : (p[x] = find(p[x])); };\n        for (const auto& eq : equations) if (eq[1] == '=') p[find(eq[3] - 'a')] = find(eq[0] - 'a');\n        for (const auto& eq : equations) if (eq[1] == '!' && find(eq[0] - 'a') == find(eq[3] - 'a')) return false;\n        return true;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'uf-earliest-friends',
    title: 'Earliest Moment All Nodes Connect',
    topicId: 'union-find',
    difficulty: 'Medium',
    description:
      'Given n people 0..n-1 and timestamped logs [timestamp, a, b] indicating when a and b became friends (unsorted by time), return the earliest timestamp when everyone belongs to one connected group, or -1 if never.',
    input: 'Integer n and 2D array logs ([time, u, v]).',
    output: 'Earliest full-connection timestamp or -1.',
    constraints: ['1 <= n <= 10^4', '0 <= logs.length <= 10^5'],
    examples: [
      {
        input: '{"n":4,"logs":[[20,0,1],[10,1,2],[30,2,3],[40,0,3]]}',
        output: '30',
        explanation: 'Sorted timestamps 10, 20, 30 unify all 4 nodes at 30.',
      },
      {
        input: '{"n":4,"logs":[[5,0,1],[9,2,3]]}',
        output: '-1',
        explanation: '2 disconnected components remain.',
      },
    ],
    edgeCases: [
      'n == 1 already connected at timestamp 0? Check n == 1 -> 0!',
      'Unsorted timestamps',
    ],
    signature: {
      method: 'earliestAcqTime',
      params: [
        { name: 'n', type: 'int' },
        { name: 'logs', type: 'int[][]' },
      ],
      returnType: 'int',
    },
    prerequisites: ['union-find', 'sorting'],
    hints: [
      'Sort logs by timestamp ascending.',
      'Track components = n; decrement on each merge until components == 1.',
    ],
    pattern: 'Time-Ordered DSU Merging',
    complexity: { time: 'O(m log m + n)', space: 'O(n)', explanation: 'Sorting logs dominates.' },
    solution: {
      python:
        'class Solution:\n    def earliestAcqTime(self, n: int, logs: list[list[int]]) -> int:\n        if n <= 1: return 0\n        p = list(range(n)); comp = n\n        def find(x):\n            while p[x] != x: p[x] = p[p[x]]; x = p[x]\n            return x\n        for t, a, b in sorted(logs):\n            ra, rb = find(a), find(b)\n            if ra != rb:\n                p[rb] = ra; comp -= 1\n                if comp == 1: return t\n        return -1',
      javascript:
        'function earliestAcqTime(n, logs) {\n  if (n <= 1) return 0;\n  const p = Array.from({ length: n }, (_, i) => i);\n  let comp = n;\n  const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));\n  for (const [t, a, b] of [...logs].sort((x, y) => x[0] - y[0])) {\n    const ra = find(a), rb = find(b);\n    if (ra !== rb) { p[rb] = ra; if (--comp === 1) return t; }\n  }\n  return -1;\n}',
      cpp: 'class Solution {\npublic:\n    int earliestAcqTime(int n, vector<vector<int>>& logs) {\n        if (n <= 1) return 0;\n        sort(logs.begin(), logs.end(), [](const auto& a, const auto& b) { return a[0] < b[0]; });\n        vector<int> p(n); iota(p.begin(), p.end(), 0);\n        int comp = n;\n        function<int(int)> find = [&](int x) -> int { return p[x] == x ? x : (p[x] = find(p[x])); };\n        for (const auto& l : logs) {\n            int ra = find(l[1]), rb = find(l[2]);\n            if (ra != rb) { p[rb] = ra; if (--comp == 1) return l[0]; }\n        }\n        return -1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-uf-dynamic-islands',
    title: 'Boss: Dynamic Land Additions Island Count',
    topicId: 'union-find',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Start with an m x n all-water grid. Process a list of cell positions [r, c] converting water to land one at a time (if already land, count stays unchanged). Return an array giving the number of 4-connected land islands after each operation.',
    input: 'Integers m, n and 2D coordinate array positions ([r, c]).',
    output: 'Array of island counts after each addition.',
    constraints: ['1 <= m, n <= 1000', '0 <= positions.length <= 50,000'],
    examples: [
      {
        input: '{"m":3,"n":3,"positions":[[0,0],[0,1],[1,2],[2,1]]}',
        output: '[1,1,2,3]',
        explanation: 'Adjacent (0,1) merges with (0,0); diagonal (2,1) stays separate.',
      },
      {
        input: '{"m":2,"n":2,"positions":[[0,0],[0,0]]}',
        output: '[1,1]',
        explanation: 'Duplicate land position handled idempotently.',
      },
    ],
    edgeCases: [
      'Duplicate coordinates in positions',
      'New land bridging 2, 3, or 4 previously distinct islands simultaneously',
    ],
    signature: {
      method: 'dynamicIslandCounts',
      params: [
        { name: 'm', type: 'int' },
        { name: 'n', type: 'int' },
        { name: 'positions', type: 'int[][]' },
      ],
      returnType: 'int[]',
    },
    prerequisites: ['union-find', 'matrices'],
    hints: [
      'Assign cell ID r * n + c inside sparse hash map or size m*n parent array initialized to -1 (water).',
      'When adding water cell: set parent[id] = id, islands++, and try unioning all 4 active land neighbors!',
    ],
    pattern: 'Dynamic 2D Grid DSU Component Tracking',
    complexity: {
      time: 'O(m * n + k alpha(mn))',
      space: 'O(m * n)',
      explanation: 'Each cell unions at most 4 neighbors in amortized near-O(1).',
    },
    solution: {
      python:
        'class Solution:\n    def dynamicIslandCounts(self, m: int, n: int, positions: list[list[int]]) -> list[int]:\n        p = [-1] * (m * n)\n        def find(x):\n            while p[x] != x: p[x] = p[p[x]]; x = p[x]\n            return x\n        cnt = 0; out = []\n        for r, c in positions:\n            id0 = r * n + c\n            if p[id0] == -1:\n                p[id0] = id0; cnt += 1\n                for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):\n                    nr, nc = r + dr, c + dc\n                    if 0 <= nr < m and 0 <= nc < n and p[nr * n + nc] != -1:\n                        ra, rb = find(id0), find(nr * n + nc)\n                        if ra != rb: p[rb] = ra; cnt -= 1\n            out.append(cnt)\n        return out',
      javascript:
        'function dynamicIslandCounts(m, n, positions) {\n  const p = new Int32Array(m * n).fill(-1);\n  const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));\n  let cnt = 0; const out = [];\n  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];\n  for (const [r, c] of positions) {\n    const id0 = r * n + c;\n    if (p[id0] === -1) {\n      p[id0] = id0; cnt++;\n      for (const [dr, dc] of dirs) {\n        const nr = r + dr, nc = c + dc;\n        if (nr >= 0 && nr < m && nc >= 0 && nc < n && p[nr * n + nc] !== -1) {\n          const ra = find(id0), rb = find(nr * n + nc);\n          if (ra !== rb) { p[rb] = ra; cnt--; }\n        }\n      }\n    }\n    out.push(cnt);\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> dynamicIslandCounts(int m, int n, vector<vector<int>>& positions) {\n        vector<int> p(m * n, -1);\n        function<int(int)> find = [&](int x) -> int { return p[x] == x ? x : (p[x] = find(p[x])); };\n        int cnt = 0; vector<int> out;\n        out.reserve(positions.size());\n        const int dr[4] = {1,-1,0,0}, dc[4] = {0,0,1,-1};\n        for (const auto& pos : positions) {\n            int r = pos[0], c = pos[1], id0 = r * n + c;\n            if (p[id0] == -1) {\n                p[id0] = id0; cnt++;\n                for (int d = 0; d < 4; d++) {\n                    int nr = r + dr[d], nc = c + dc[d];\n                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && p[nr * n + nc] != -1) {\n                        int ra = find(id0), rb = find(nr * n + nc);\n                        if (ra != rb) { p[rb] = ra; cnt--; }\n                    }\n                }\n            }\n            out.push_back(cnt);\n        }\n        return out;\n    }\n};',
    },
  }),
];
