import type { Problem } from '@/lib/types';
import { fnProblem, stdioProblem } from './builder';

export const expansion3Problems: Problem[] = [
  fnProblem({
    id: 'tree-symmetric',
    title: 'Symmetric Mirror Binary Tree',
    topicId: 'trees',
    difficulty: 'Easy',
    description: 'Return true if binary tree root is symmetric around its vertical center axis.',
    input: 'Binary tree root.',
    output: 'Boolean symmetry check.',
    constraints: ['0 <= nodes <= 5000'],
    examples: [
      {
        input: '{"root":[1,2,2,3,4,4,3]}',
        output: 'true',
        explanation: 'Left subtree mirrors right subtree.',
      },
      {
        input: '{"root":[1,2,2,null,3,null,3]}',
        output: 'false',
        explanation: 'Both right children -> asymmetric.',
      },
    ],
    edgeCases: ['Empty tree is symmetric'],
    signature: {
      method: 'isSymmetricTree',
      params: [{ name: 'root', type: 'TreeNode' }],
      returnType: 'bool',
    },
    prerequisites: ['trees'],
    hints: [
      'Helper mirror(a, b) compares a.val == b.val, mirror(a.left, b.right), and mirror(a.right, b.left).',
    ],
    pattern: 'Opposite-Branch Mirror Recursion',
    complexity: { time: 'O(n)', space: 'O(h)', explanation: 'Visits symmetric pairs once.' },
    solution: {
      python:
        'class Solution:\n    def isSymmetricTree(self, root: Optional[TreeNode]) -> bool:\n        def m(a, b):\n            if not a and not b: return True\n            if not a or not b or a.val != b.val: return False\n            return m(a.left, b.right) and m(a.right, b.left)\n        return True if not root else m(root.left, root.right)',
      javascript:
        'function isSymmetricTree(root) {\n  const m = (a, b) => (!a && !b) || (Boolean(a && b) && a.val === b.val && m(a.left, b.right) && m(a.right, b.left));\n  return !root || m(root.left, root.right);\n}',
      cpp: 'class Solution {\n    bool m(TreeNode* a, TreeNode* b) {\n        if (!a && !b) return true;\n        if (!a || !b || a->val != b->val) return false;\n        return m(a->left, b->right) && m(a->right, b->left);\n    }\npublic:\n    bool isSymmetricTree(TreeNode* root) { return !root || m(root->left, root->right); }\n};',
    },
  }),
  fnProblem({
    id: 'tree-right-side-view',
    title: 'Binary Tree Right Side View',
    topicId: 'trees',
    difficulty: 'Medium',
    description:
      'Imagine standing on the right side of a binary tree: return the list of node values visible at each depth from top to bottom.',
    input: 'Binary tree root.',
    output: 'List of rightmost values per depth.',
    constraints: ['0 <= nodes <= 10^4'],
    examples: [
      {
        input: '{"root":[1,2,3,null,5,null,4]}',
        output: '[1,3,4]',
        explanation: 'Rightmost at levels 0, 1, 2.',
      },
      {
        input: '{"root":[1,2]}',
        output: '[1,2]',
        explanation: 'Node 2 is visible when right branch lacks depth 1.',
      },
    ],
    edgeCases: ['Left subtree taller than right subtree'],
    signature: {
      method: 'rightSideView',
      params: [{ name: 'root', type: 'TreeNode' }],
      returnType: 'int[]',
    },
    prerequisites: ['trees', 'queues'],
    hints: ['Level-order BFS picking the last element popped at each depth!'],
    pattern: 'Last-Per-Level BFS',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Visits all nodes once.' },
    solution: {
      python:
        'class Solution:\n    def rightSideView(self, root: Optional[TreeNode]) -> list[int]:\n        if not root: return []\n        q, out = deque([root]), []\n        while q:\n            sz = len(q)\n            for i in range(sz):\n                cur = q.popleft()\n                if i == sz - 1: out.append(cur.val)\n                if cur.left: q.append(cur.left)\n                if cur.right: q.append(cur.right)\n        return out',
      javascript:
        'function rightSideView(root) {\n  if (!root) return [];\n  const q = [root], out = []; let h = 0;\n  while (h < q.length) {\n    const end = q.length;\n    out.push(q[end - 1].val);\n    while (h < end) { const c = q[h++]; if (c.left) q.push(c.left); if (c.right) q.push(c.right); }\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> rightSideView(TreeNode* root) {\n        if (!root) return {};\n        queue<TreeNode*> q; q.push(root); vector<int> out;\n        while (!q.empty()) {\n            int sz = (int)q.size();\n            for (int i = 0; i < sz; i++) {\n                TreeNode* c = q.front(); q.pop();\n                if (i == sz - 1) out.push_back(c->val);\n                if (c->left) q.push(c->left); if (c->right) q.push(c->right);\n            }\n        }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'tree-path-sum-exists',
    title: 'Root-to-Leaf Target Sum Existence',
    topicId: 'trees',
    difficulty: 'Easy',
    description:
      'Return true if the binary tree has a root-to-leaf path summing exactly to targetSum.',
    input: 'Binary tree root and integer targetSum.',
    output: 'Boolean.',
    constraints: ['0 <= nodes <= 10^4'],
    examples: [
      {
        input: '{"root":[5,4,8,11,null,13,4,7,2,null,null,null,1],"targetSum":22}',
        output: 'true',
        explanation: '5 + 4 + 11 + 2 = 22.',
      },
      {
        input: '{"root":[1,2],"targetSum":1}',
        output: 'false',
        explanation: 'Node 1 has child 2 so it is NOT a leaf!',
      },
    ],
    edgeCases: [
      'Empty tree returns false even for targetSum == 0',
      'Node with 1 child is NOT a leaf',
    ],
    signature: {
      method: 'hasPathSum',
      params: [
        { name: 'root', type: 'TreeNode' },
        { name: 'targetSum', type: 'int' },
      ],
      returnType: 'bool',
    },
    prerequisites: ['trees'],
    hints: ['Check leaf explicitly: !root->left && !root->right && targetSum == root->val.'],
    pattern: 'Leaf-Terminated Root Path DFS',
    complexity: { time: 'O(n)', space: 'O(h)', explanation: 'Linear traversal.' },
    solution: {
      python:
        'class Solution:\n    def hasPathSum(self, root: Optional[TreeNode], targetSum: int) -> bool:\n        if not root: return False\n        rem = targetSum - root.val\n        if not root.left and not root.right: return rem == 0\n        return self.hasPathSum(root.left, rem) or self.hasPathSum(root.right, rem)',
      javascript:
        'function hasPathSum(root, targetSum) {\n  if (!root) return false;\n  const rem = targetSum - root.val;\n  if (!root.left && !root.right) return rem === 0;\n  return hasPathSum(root.left, rem) || hasPathSum(root.right, rem);\n}',
      cpp: 'class Solution {\npublic:\n    bool hasPathSum(TreeNode* root, int targetSum) {\n        if (!root) return false;\n        int rem = targetSum - root->val;\n        if (!root->left && !root->right) return rem == 0;\n        return hasPathSum(root->left, rem) || hasPathSum(root->right, rem);\n    }\n};',
    },
  }),
  fnProblem({
    id: 'heap-task-cooldown-priority',
    title: 'Sort Characters by Descending Frequency',
    topicId: 'heaps',
    difficulty: 'Easy',
    description:
      'Sort all characters of lowercase/digit string s by descending frequency; break ties by smaller ASCII character code first.',
    input: 'Alphanumeric string s.',
    output: 'Frequency-sorted string.',
    constraints: ['0 <= s.length <= 10^5'],
    examples: [
      { input: '{"s":"tree"}', output: '"eert"', explanation: 'e occurs twice; r < t breaks tie.' },
      { input: '{"s":"cccaaa"}', output: '"aaaccc"', explanation: 'Tied freq 3: a precedes c.' },
    ],
    edgeCases: ['Empty string returns ""', 'Tie-breaking deterministic by ASCII'],
    signature: {
      method: 'frequencySortChars',
      params: [{ name: 's', type: 'string' }],
      returnType: 'string',
    },
    prerequisites: ['heaps'],
    hints: [
      'Count character frequencies, then sort distinct (count desc, char asc) repeating char count times.',
    ],
    pattern: 'Frequency-Ordered Reconstruction',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Fixed alphabet sort takes constant time.',
    },
    solution: {
      python:
        'class Solution:\n    def frequencySortChars(self, s: str) -> str:\n        cnt = Counter(s)\n        return "".join(ch * f for ch, f in sorted(cnt.items(), key=lambda x: (-x[1], x[0])))',
      javascript:
        'function frequencySortChars(s) {\n  const cnt = new Map();\n  for (const ch of s) cnt.set(ch, (cnt.get(ch) || 0) + 1);\n  return [...cnt.entries()].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)).map(([c, f]) => c.repeat(f)).join("");\n}',
      cpp: 'class Solution {\npublic:\n    string frequencySortChars(string s) {\n        int cnt[256] = {}; for (unsigned char c : s) cnt[c]++;\n        vector<pair<int, char>> items;\n        for (int c = 0; c < 256; c++) if (cnt[c]) items.push_back({cnt[c], (char)c});\n        sort(items.begin(), items.end(), [](const auto& a, const auto& b) { return a.first != b.first ? a.first > b.first : a.second < b.second; });\n        string out; for (auto [f, c] : items) out.append(f, c); return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'trie-map-sum-pairs',
    title: 'Trie Prefix Key-Value Sum Queries',
    topicId: 'tries',
    difficulty: 'Medium',
    description:
      'Maintain a map of lowercase strings to integers starting empty. Process operations: ["insert", key, val] sets map[key] = val (overwriting any previous value for key!), and ["sum", prefix] returns the sum of values of all keys starting with prefix.',
    input: '2D string array ops.',
    output: 'Array of 64-bit sums for every "sum" query.',
    constraints: ['0 <= ops.length <= 5000'],
    examples: [
      {
        input: '{"ops":[["insert","apple",3],["sum","ap"],["insert","app",2],["sum","ap"]]}',
        output: '[3,5]',
        explanation: 'Sum tracks updated key weights across Trie nodes.',
      },
      {
        input: '{"ops":[["insert","a",5],["insert","a",10],["sum","a"]]}',
        output: '[10]',
        explanation: 'Overwriting "a" changes total from 5 to 10 (diff +5)!',
      },
    ],
    edgeCases: ['Re-inserting same key with new val must add delta = newVal - oldVal!'],
    signature: {
      method: 'trieMapSum',
      params: [{ name: 'ops', type: 'string[][]' }],
      returnType: 'long[]',
    },
    prerequisites: ['tries'],
    hints: [
      'Keep hash map of previous values per key so delta = val - old[key], then propagate delta down the Trie prefix path!',
    ],
    pattern: 'Delta-Updated Weighted Trie',
    complexity: {
      time: 'O(total chars)',
      space: 'O(total chars)',
      explanation: 'Each insert and sum query walks |key| / |prefix|.',
    },
    solution: {
      python:
        'class Solution:\n    def trieMapSum(self, ops: list[list]) -> list[int]:\n        mp = {}; tr = [{"sum": 0, "nxt": {}}]; out = []\n        for op in ops:\n            if op[0] == "insert":\n                k, v = op[1], int(op[2]); d = v - mp.get(k, 0); mp[k] = v\n                u = 0; tr[0]["sum"] += d\n                for c in k:\n                    if c not in tr[u]["nxt"]: tr[u]["nxt"][c] = len(tr); tr.append({"sum": 0, "nxt": {}})\n                    u = tr[u]["nxt"][c]; tr[u]["sum"] += d\n            else:\n                u = 0; ok = True\n                for c in op[1]:\n                    if c not in tr[u]["nxt"]: ok = False; break\n                    u = tr[u]["nxt"][c]\n                out.append(tr[u]["sum"] if ok else 0)\n        return out',
      javascript:
        'function trieMapSum(ops) {\n  const mp = new Map(), root = { s: 0 }, out = [];\n  for (const op of ops) {\n    if (op[0] === "insert") {\n      const k = op[1], v = Number(op[2]), d = v - (mp.get(k) || 0); mp.set(k, v);\n      let cur = root; cur.s += d;\n      for (const c of k) { cur = (cur[c] = cur[c] || { s: 0 }); cur.s += d; }\n    } else {\n      let cur = root, ok = true;\n      for (const c of op[1]) { if (!cur[c]) { ok = false; break; } cur = cur[c]; }\n      out.push(ok ? cur.s : 0);\n    }\n  }\n  return out;\n}',
      cpp: "class Solution {\n    struct Node { long long s = 0; int nxt[26] = {}; };\npublic:\n    vector<long long> trieMapSum(vector<vector<string>>& ops) {\n        unordered_map<string, long long> mp; vector<Node> tr(1); vector<long long> out;\n        for (const auto& op : ops) {\n            if (op[0] == \"insert\") {\n                long long v = stoll(op[2]), d = v - mp[op[1]]; mp[op[1]] = v;\n                int u = 0; tr[0].s += d;\n                for (char c : op[1]) { if (!tr[u].nxt[c-'a']) { tr[u].nxt[c-'a'] = (int)tr.size(); tr.emplace_back(); } u = tr[u].nxt[c-'a']; tr[u].s += d; }\n            } else {\n                int u = 0; bool ok = true;\n                for (char c : op[1]) { if (!tr[u].nxt[c-'a']) { ok = false; break; } u = tr[u].nxt[c-'a']; }\n                out.push_back(ok ? tr[u].s : 0);\n            }\n        }\n        return out;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'graph-num-provinces',
    title: 'Count Provinces in Adjacency Matrix',
    topicId: 'graph-traversal',
    difficulty: 'Medium',
    description:
      'Given an n x n symmetric binary matrix isConnected where isConnected[i][j] == 1 means direct edge between city i and j, count total connected provinces.',
    input: 'Symmetric binary matrix isConnected.',
    output: 'Province count.',
    constraints: ['0 <= n <= 300'],
    examples: [
      {
        input: '{"isConnected":[[1,1,0],[1,1,0],[0,0,1]]}',
        output: '2',
        explanation: '{0,1} and {2}.',
      },
      {
        input: '{"isConnected":[[1,0,0],[0,1,0],[0,0,1]]}',
        output: '3',
        explanation: 'All isolated.',
      },
    ],
    edgeCases: ['Empty matrix -> 0'],
    signature: {
      method: 'findProvinces',
      params: [{ name: 'isConnected', type: 'int[][]' }],
      returnType: 'int',
    },
    prerequisites: ['graph-traversal'],
    hints: [
      'Run DFS/BFS over unvisited vertices 0..n-1 checking columns j where isConnected[u][j] == 1.',
    ],
    pattern: 'Matrix Connected Components DFS',
    complexity: { time: 'O(n^2)', space: 'O(n)', explanation: 'Visits adjacency rows once.' },
    solution: {
      python:
        'class Solution:\n    def findProvinces(self, isConnected: list[list[int]]) -> int:\n        n = len(isConnected); vis = [False] * n; cnt = 0\n        for i in range(n):\n            if vis[i]: continue\n            cnt += 1; st = [i]; vis[i] = True\n            while st:\n                u = st.pop()\n                for v in range(n):\n                    if isConnected[u][v] and not vis[v]: vis[v] = True; st.append(v)\n        return cnt',
      javascript:
        'function findProvinces(isConnected) {\n  const n = isConnected.length, vis = new Uint8Array(n); let cnt = 0;\n  for (let i = 0; i < n; i++) if (!vis[i]) {\n    cnt++; const st = [i]; vis[i] = 1;\n    while (st.length) { const u = st.pop(); for (let v = 0; v < n; v++) if (isConnected[u][v] && !vis[v]) { vis[v] = 1; st.push(v); } }\n  }\n  return cnt;\n}',
      cpp: 'class Solution {\npublic:\n    int findProvinces(vector<vector<int>>& isConnected) {\n        int n = (int)isConnected.size(), cnt = 0; vector<char> vis(n, 0);\n        for (int i = 0; i < n; i++) if (!vis[i]) {\n            cnt++; vector<int> st = {i}; vis[i] = 1;\n            while (!st.empty()) { int u = st.back(); st.pop_back(); for (int v = 0; v < n; v++) if (isConnected[u][v] && !vis[v]) { vis[v] = 1; st.push_back(v); } }\n        }\n        return cnt;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'graph-eventual-safe-nodes',
    title: 'Find All Eventual Safe Nodes (Cycle Escape)',
    topicId: 'graph-traversal',
    difficulty: 'Hard',
    description:
      'In a directed graph, node u is safe if EVERY possible walk starting from u reaches a terminal node (no out-edges) without getting trapped in a cycle. Return all safe nodes in ascending order.',
    input: 'Directed adjacency list graph.',
    output: 'Sorted array of safe vertex indices.',
    constraints: ['0 <= graph.length <= 10^4'],
    examples: [
      {
        input: '{"graph":[[1,2],[2,3],[5],[0],[5],[],[]]}',
        output: '[2,4,5,6]',
        explanation: '0, 1, 3 enter cycle; remaining lead safely to 5 or 6.',
      },
      {
        input: '{"graph":[[],[0,2,3,4],[3],[4],[]]}',
        output: '[0,1,2,3,4]',
        explanation: 'No cycles exist.',
      },
    ],
    edgeCases: [
      'Self-loop makes vertex unsafe',
      'Reverse graph + Kahn out-degree 0 or 3-color DFS!',
    ],
    signature: {
      method: 'eventualSafeNodes',
      params: [{ name: 'graph', type: 'int[][]' }],
      returnType: 'int[]',
    },
    prerequisites: ['graph-traversal'],
    hints: [
      'Build reversed edges rgraph[v].push(u) with outdegree[u] counts and peel zero-outdegree nodes iteratively (Kahn)!',
    ],
    pattern: 'Reversed-Graph Terminal Peeling (Kahn)',
    complexity: {
      time: 'O(V + E)',
      space: 'O(V + E)',
      explanation: 'Each safe node enters queue once.',
    },
    solution: {
      python:
        'class Solution:\n    def eventualSafeNodes(self, graph: list[list[int]]) -> list[int]:\n        n = len(graph); rg = [[] for _ in range(n)]; outdeg = [len(nbr) for nbr in graph]\n        for u, nbr in enumerate(graph):\n            for v in nbr: rg[v].append(u)\n        q = deque(i for i, d in enumerate(outdeg) if d == 0); safe = [False] * n\n        while q:\n            u = q.popleft(); safe[u] = True\n            for p in rg[u]:\n                outdeg[p] -= 1\n                if outdeg[p] == 0: q.append(p)\n        return [i for i in range(n) if safe[i]]',
      javascript:
        'function eventualSafeNodes(graph) {\n  const n = graph.length, rg = Array.from({ length: n }, () => []), outdeg = graph.map((a) => a.length);\n  for (let u = 0; u < n; u++) for (const v of graph[u]) rg[v].push(u);\n  const q = [], safe = new Uint8Array(n); let h = 0;\n  for (let i = 0; i < n; i++) if (outdeg[i] === 0) q.push(i);\n  while (h < q.length) { const u = q[h++]; safe[u] = 1; for (const p of rg[u]) if (--outdeg[p] === 0) q.push(p); }\n  const out = []; for (let i = 0; i < n; i++) if (safe[i]) out.push(i); return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> eventualSafeNodes(vector<vector<int>>& graph) {\n        int n = (int)graph.size(); vector<vector<int>> rg(n); vector<int> outdeg(n); queue<int> q;\n        for (int u = 0; u < n; u++) { outdeg[u] = (int)graph[u].size(); for (int v : graph[u]) rg[v].push_back(u); if (!outdeg[u]) q.push(u); }\n        vector<char> safe(n, 0);\n        while (!q.empty()) { int u = q.front(); q.pop(); safe[u] = 1; for (int p : rg[u]) if (--outdeg[p] == 0) q.push(p); }\n        vector<int> out; for (int i = 0; i < n; i++) if (safe[i]) out.push_back(i); return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'sp-shortest-binary-grid',
    title: 'Shortest Clear Diagonal Grid Path',
    topicId: 'shortest-paths',
    difficulty: 'Medium',
    description:
      'In an n x n binary matrix grid, find the length (number of visited cells) of the shortest 8-directionally connected path from (0, 0) to (n-1, n-1) passing ONLY through 0 cells, or -1 if blocked.',
    input: 'Square binary grid.',
    output: 'Minimum path cell count or -1.',
    constraints: ['1 <= n <= 200'],
    examples: [
      {
        input: '{"grid":[[0,1],[1,0]]}',
        output: '2',
        explanation: 'Diagonal step (0,0) -> (1,1) covers 2 cells.',
      },
      {
        input: '{"grid":[[0,0,0],[1,1,0],[1,1,0]]}',
        output: '4',
        explanation: '4 cells top-left to bottom-right.',
      },
    ],
    edgeCases: ['Start or destination blocked (== 1) returns -1', '1x1 open grid [[0]] returns 1'],
    signature: {
      method: 'shortestClearPath',
      params: [{ name: 'grid', type: 'int[][]' }],
      returnType: 'int',
    },
    prerequisites: ['shortest-paths', 'queues'],
    hints: ['8-directional BFS starting at (0, 0) with distance 1 when grid[0][0] == 0.'],
    pattern: '8-Direction Unweighted Matrix BFS',
    complexity: {
      time: 'O(n^2)',
      space: 'O(n^2)',
      explanation: 'Visits each 0 cell at most once.',
    },
    solution: {
      python:
        'class Solution:\n    def shortestClearPath(self, grid: list[list[int]]) -> int:\n        n = len(grid)\n        if grid[0][0] or grid[n - 1][n - 1]: return -1\n        grid[0][0] = 1; q = deque([(0, 0, 1)])\n        while q:\n            r, c, d = q.popleft()\n            if r == n - 1 and c == n - 1: return d\n            for dr in (-1, 0, 1):\n                for dc in (-1, 0, 1):\n                    if dr == 0 and dc == 0: continue\n                    nr, nc = r + dr, c + dc\n                    if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == 0: grid[nr][nc] = 1; q.append((nr, nc, d + 1))\n        return -1',
      javascript:
        'function shortestClearPath(grid) {\n  const n = grid.length; if (grid[0][0] || grid[n - 1][n - 1]) return -1;\n  grid[0][0] = 1; const q = [[0, 0, 1]];\n  for (let h = 0; h < q.length; h++) {\n    const [r, c, d] = q[h]; if (r === n - 1 && c === n - 1) return d;\n    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {\n      if (!dr && !dc) continue; const nr = r + dr, nc = c + dc;\n      if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] === 0) { grid[nr][nc] = 1; q.push([nr, nc, d + 1]); }\n    }\n  }\n  return -1;\n}',
      cpp: 'class Solution {\npublic:\n    int shortestClearPath(vector<vector<int>>& grid) {\n        int n = (int)grid.size(); if (grid[0][0] || grid[n - 1][n - 1]) return -1;\n        grid[0][0] = 1; queue<tuple<int, int, int>> q; q.push({0, 0, 1});\n        while (!q.empty()) {\n            auto [r, c, d] = q.front(); q.pop(); if (r == n - 1 && c == n - 1) return d;\n            for (int dr = -1; dr <= 1; dr++) for (int dc = -1; dc <= 1; dc++) {\n                if (!dr && !dc) continue; int nr = r + dr, nc = c + dc;\n                if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 0) { grid[nr][nc] = 1; q.push({nr, nc, d + 1}); }\n            }\n        }\n        return -1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'uf-most-stones-removed',
    title: 'Max Stones Removed Sharing Row or Column',
    topicId: 'union-find',
    difficulty: 'Medium',
    description:
      'Stones sit at integer grid points [row, col]. A stone can be removed if another stone shares the same row OR same column. Return the maximum number of stones removable.',
    input: '2D array stones ([row, col]).',
    output: 'Maximum removable stone count.',
    constraints: ['0 <= stones.length <= 10^4', '0 <= row, col <= 10^4'],
    examples: [
      {
        input: '{"stones":[[0,0],[0,1],[1,0],[1,2],[2,1],[2,2]]}',
        output: '5',
        explanation: 'All 6 belong to 1 connected component -> remove 6 - 1 = 5.',
      },
      {
        input: '{"stones":[[0,0],[1,1]]}',
        output: '0',
        explanation: '2 separate components leave 2 - 2 = 0.',
      },
    ],
    edgeCases: [
      'Empty stones -> 0',
      'Shift column index keys by +10001 (or bitflip ~col) to separate row IDs from column IDs cleanly in DSU!',
    ],
    signature: {
      method: 'maxStonesRemoved',
      params: [{ name: 'stones', type: 'int[][]' }],
      returnType: 'int',
    },
    prerequisites: ['union-find'],
    hints: [
      'Each connected component of k stones leaves exactly 1 stone behind; answer = totalStones - numberOfComponents!',
      'Union row r with shifted column c + 20000 for each stone.',
    ],
    pattern: 'Bipartite Row-Column Bipartite DSU',
    complexity: {
      time: 'O(n alpha(n))',
      space: 'O(n)',
      explanation: 'Unions row & column coordinates directly.',
    },
    solution: {
      python:
        'class Solution:\n    def maxStonesRemoved(self, stones: list[list[int]]) -> int:\n        p = {}\n        def find(x):\n            p.setdefault(x, x)\n            if p[x] != x: p[x] = find(p[x])\n            return p[x]\n        for r, c in stones: p[find(~c)] = find(r)\n        roots = {find(r) for r, _ in stones}\n        return len(stones) - len(roots)',
      javascript:
        'function maxStonesRemoved(stones) {\n  const p = new Map();\n  const find = (x) => { if (!p.has(x)) p.set(x, x); const par = p.get(x); if (par !== x) p.set(x, find(par)); return p.get(x); };\n  for (const [r, c] of stones) p.set(find(~c), find(r));\n  const roots = new Set(stones.map(([r]) => find(r)));\n  return stones.length - roots.size;\n}',
      cpp: 'class Solution {\npublic:\n    int maxStonesRemoved(vector<vector<int>>& stones) {\n        unordered_map<int, int> p;\n        function<int(int)> find = [&](int x) -> int { auto it = p.find(x); if (it == p.end()) return p[x] = x; return it->second == x ? x : (it->second = find(it->second)); };\n        for (const auto& s : stones) p[find(~s[1])] = find(s[0]);\n        unordered_set<int> roots; for (const auto& s : stones) roots.insert(find(s[0]));\n        return (int)stones.size() - (int)roots.size();\n    }\n};',
    },
  }),
  fnProblem({
    id: 'dp-min-cost-stairs',
    title: 'Min Cost Climbing Stairs',
    topicId: 'dynamic-programming',
    difficulty: 'Easy',
    description:
      'Paying cost[i] lets you advance 1 or 2 steps starting from step 0 or 1. Return the minimum total cost to reach past the last step (index n).',
    input: 'Non-negative integer array cost.',
    output: '64-bit minimum cost.',
    constraints: ['2 <= cost.length <= 10^5'],
    examples: [
      {
        input: '{"cost":[10,15,20]}',
        output: '15',
        explanation: 'Start at index 1 and climb 2 steps past end.',
      },
      {
        input: '{"cost":[1,100,1,1,1,100,1,1,100,1]}',
        output: '6',
        explanation: 'Skip every 100 optimally.',
      },
    ],
    edgeCases: ['Minimum of final two steps reaches past index n'],
    signature: {
      method: 'minCostStairs',
      params: [{ name: 'cost', type: 'int[]' }],
      returnType: 'long',
    },
    prerequisites: ['dynamic-programming'],
    hints: ['a = cost[0], b = cost[1], advance cur = cost[i] + min(a, b); return min(a, b).'],
    pattern: 'O(1) Space Step-Cost DP',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Two rolling variables.' },
    solution: {
      python:
        'class Solution:\n    def minCostStairs(self, cost: list[int]) -> int:\n        a, b = cost[0], cost[1]\n        for x in cost[2:]: a, b = b, x + min(a, b)\n        return min(a, b)',
      javascript:
        'function minCostStairs(cost) {\n  let a = cost[0], b = cost[1];\n  for (let i = 2; i < cost.length; i++) { const c = cost[i] + Math.min(a, b); a = b; b = c; }\n  return Math.min(a, b);\n}',
      cpp: 'class Solution {\npublic:\n    long long minCostStairs(vector<int>& cost) {\n        long long a = cost[0], b = cost[1];\n        for (size_t i = 2; i < cost.size(); i++) { long long c = cost[i] + min(a, b); a = b; b = c; }\n        return min(a, b);\n    }\n};',
    },
  }),
  fnProblem({
    id: 'dp-target-sum-signs',
    title: 'Ways to Assign +/- Signs for Target Sum',
    topicId: 'dynamic-programming',
    difficulty: 'Medium',
    description:
      'Given non-negative integers nums and integer target, count ways to assign + or - before every element so their signed sum equals target.',
    input: 'Non-negative integer array nums and target.',
    output: '64-bit assignment count.',
    constraints: ['0 <= nums.length <= 40', 'sum(nums) <= 5000'],
    examples: [
      {
        input: '{"nums":[1,1,1,1,1],"target":3}',
        output: '5',
        explanation: '5 ways to place a single minus sign.',
      },
      { input: '{"nums":[1],"target":1}', output: '1', explanation: '+1 equals 1.' },
    ],
    edgeCases: [
      'Let P be sum of positives: 2*P - total = target -> P = (total + target) / 2!',
      'If |target| > total or (total + target) is odd return 0!',
    ],
    signature: {
      method: 'findTargetSumWays',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'long',
    },
    prerequisites: ['dynamic-programming'],
    hints: [
      'Reduce +/- sign choice to Subset Sum Count with goal P = (sum(nums) + target) / 2.',
      'Zeros in nums double count naturally inside the reverse 0/1 subset sum DP loop!',
    ],
    pattern: 'Sign-Split Subset Sum Reduction DP',
    complexity: { time: 'O(n * sum)', space: 'O(sum)', explanation: 'Exact 1D counting DP.' },
    solution: {
      python:
        'class Solution:\n    def findTargetSumWays(self, nums: list[int], target: int) -> int:\n        tot = sum(nums)\n        if abs(target) > tot or (tot + target) % 2: return 0\n        p = (tot + target) // 2\n        dp = [0] * (p + 1); dp[0] = 1\n        for x in nums:\n            for s in range(p, x - 1, -1): dp[s] += dp[s - x]\n        return dp[p]',
      javascript:
        'function findTargetSumWays(nums, target) {\n  const tot = nums.reduce((a, b) => a + b, 0);\n  if (Math.abs(target) > tot || (tot + target) & 1) return 0;\n  const p = (tot + target) >> 1, dp = new Array(p + 1).fill(0); dp[0] = 1;\n  for (const x of nums) for (let s = p; s >= x; s--) dp[s] += dp[s - x];\n  return dp[p];\n}',
      cpp: 'class Solution {\npublic:\n    long long findTargetSumWays(vector<int>& nums, int target) {\n        long long tot = accumulate(nums.begin(), nums.end(), 0LL);\n        if (llabs(target) > tot || ((tot + target) & 1)) return 0;\n        int p = (int)((tot + target) / 2); vector<long long> dp(p + 1, 0); dp[0] = 1;\n        for (int x : nums) for (int s = p; s >= x; s--) dp[s] += dp[s - x];\n        return dp[p];\n    }\n};',
    },
  }),
  fnProblem({
    id: 'dp-word-delete-distance',
    title: 'Minimum Character Deletions to Equal Strings',
    topicId: 'dynamic-programming',
    difficulty: 'Medium',
    description:
      'In one step delete any single character from either word1 or word2. Return the minimum total deletions to make both strings identical.',
    input: 'Strings word1 and word2.',
    output: 'Minimum deletion count.',
    constraints: ['0 <= len <= 1000'],
    examples: [
      {
        input: '{"word1":"sea","word2":"eat"}',
        output: '2',
        explanation: 'Delete s and t leaving "ea".',
      },
      {
        input: '{"word1":"leetcode","word2":"etco"}',
        output: '4',
        explanation: 'Keep LCS "etco".',
      },
    ],
    edgeCases: ['Minimum deletions equals len(word1) + len(word2) - 2 * LCS(word1, word2)!'],
    signature: {
      method: 'minDeleteDistance',
      params: [
        { name: 'word1', type: 'string' },
        { name: 'word2', type: 'string' },
      ],
      returnType: 'int',
    },
    prerequisites: ['dynamic-programming'],
    hints: ['Compute LCS length L; answer is |word1| + |word2| - 2 * L!'],
    pattern: 'LCS-to-Edit Reduction DP',
    complexity: { time: 'O(m * n)', space: 'O(n)', explanation: 'Linear-space rolling LCS.' },
    solution: {
      python:
        'class Solution:\n    def minDeleteDistance(self, word1: str, word2: str) -> int:\n        m, n = len(word1), len(word2); dp = [0] * (n + 1)\n        for i in range(1, m + 1):\n            prev = 0\n            for j in range(1, n + 1):\n                c = dp[j]\n                dp[j] = prev + 1 if word1[i - 1] == word2[j - 1] else max(dp[j], dp[j - 1])\n                prev = c\n        return m + n - 2 * dp[n]',
      javascript:
        'function minDeleteDistance(word1, word2) {\n  const m = word1.length, n = word2.length, dp = new Int32Array(n + 1);\n  for (let i = 1; i <= m; i++) { let prev = 0; for (let j = 1; j <= n; j++) { const c = dp[j]; dp[j] = word1[i-1] === word2[j-1] ? prev + 1 : Math.max(dp[j], dp[j-1]); prev = c; } }\n  return m + n - 2 * dp[n];\n}',
      cpp: 'class Solution {\npublic:\n    int minDeleteDistance(string word1, string word2) {\n        int m = (int)word1.size(), n = (int)word2.size(); vector<int> dp(n + 1, 0);\n        for (int i = 1; i <= m; i++) { int prev = 0; for (int j = 1; j <= n; j++) { int c = dp[j]; dp[j] = (word1[i-1] == word2[j-1] ? prev + 1 : max(dp[j], dp[j-1])); prev = c; } }\n        return m + n - 2 * dp[n];\n    }\n};',
    },
  }),
  fnProblem({
    id: 'dp-perfect-squares-sum',
    title: 'Fewest Perfect Squares Summing to N',
    topicId: 'dynamic-programming',
    difficulty: 'Medium',
    description:
      'Given positive integer n, return the minimum count of perfect squares (1, 4, 9, 16, ...) that sum to n.',
    input: 'Positive integer n.',
    output: 'Minimum number of square terms.',
    constraints: ['1 <= n <= 10^4'],
    examples: [
      { input: '{"n":12}', output: '3', explanation: '4 + 4 + 4 beats 9 + 1 + 1 + 1.' },
      { input: '{"n":13}', output: '2', explanation: '4 + 9 = 13.' },
    ],
    edgeCases: ['Exact perfect square returns 1'],
    signature: { method: 'minSquaresSum', params: [{ name: 'n', type: 'int' }], returnType: 'int' },
    prerequisites: ['dynamic-programming'],
    hints: ['dp[i] = min over k*k <= i of dp[i - k*k] + 1.'],
    pattern: 'Unbounded Square Coin Change DP',
    complexity: {
      time: 'O(n sqrt(n))',
      space: 'O(n)',
      explanation: 'Tests sqrt(i) transitions per sum.',
    },
    solution: {
      python:
        'class Solution:\n    def minSquaresSum(self, n: int) -> int:\n        dp = [i for i in range(n + 1)]\n        for i in range(1, n + 1):\n            k = 1\n            while k * k <= i:\n                if dp[i - k * k] + 1 < dp[i]: dp[i] = dp[i - k * k] + 1\n                k += 1\n        return dp[n]',
      javascript:
        'function minSquaresSum(n) {\n  const dp = Array.from({ length: n + 1 }, (_, i) => i);\n  for (let i = 1; i <= n; i++) for (let k = 1; k * k <= i; k++) dp[i] = Math.min(dp[i], dp[i - k * k] + 1);\n  return dp[n];\n}',
      cpp: 'class Solution {\npublic:\n    int minSquaresSum(int n) {\n        vector<int> dp(n + 1); iota(dp.begin(), dp.end(), 0);\n        for (int i = 1; i <= n; i++) for (int k = 1; k * k <= i; k++) dp[i] = min(dp[i], dp[i - k * k] + 1);\n        return dp[n];\n    }\n};',
    },
  }),
  fnProblem({
    id: 'adv-graph-course-min-semesters',
    title: 'Parallel DAG Longest Path (Minimum Semesters)',
    topicId: 'advanced-graphs',
    difficulty: 'Medium',
    description:
      'There are n courses 1..n and directed relations [prev, next]. Any number of unlocked courses can run simultaneously each semester. Return the minimum number of semesters to complete all courses, or -1 if a cycle makes finishing impossible.',
    input: 'Integer n (1 <= n <= 10^4) and 2D array relations ([prev, next]).',
    output: 'Minimum semester depth, or -1.',
    constraints: ['1 <= n <= 10^4', '0 <= relations.length <= 50,000'],
    examples: [
      {
        input: '{"n":3,"relations":[[1,3],[2,3]]}',
        output: '2',
        explanation: '1 & 2 run in semester 1, 3 in semester 2.',
      },
      {
        input: '{"n":3,"relations":[[1,2],[2,3],[3,1]]}',
        output: '-1',
        explanation: 'Cycle blocks completion.',
      },
    ],
    edgeCases: ['No relations returns 1 semester', 'Cycle checks visitedCount < n'],
    signature: {
      method: 'minimumSemesters',
      params: [
        { name: 'n', type: 'int' },
        { name: 'relations', type: 'int[][]' },
      ],
      returnType: 'int',
    },
    prerequisites: ['advanced-graphs', 'graph-traversal'],
    hints: [
      'Process Kahn BFS level-by-level counting queue layers; verify visitedCount == n at the end.',
    ],
    pattern: 'Layered Topological Depth (Kahn BFS)',
    complexity: { time: 'O(V + E)', space: 'O(V + E)', explanation: 'Linear topological BFS.' },
    solution: {
      python:
        'class Solution:\n    def minimumSemesters(self, n: int, relations: list[list[int]]) -> int:\n        adj = [[] for _ in range(n + 1)]; indeg = [0] * (n + 1)\n        for u, v in relations: adj[u].append(v); indeg[v] += 1\n        q = deque(i for i in range(1, n + 1) if indeg[i] == 0); sem = seen = 0\n        while q:\n            sem += 1\n            for _ in range(len(q)):\n                u = q.popleft(); seen += 1\n                for v in adj[u]:\n                    indeg[v] -= 1\n                    if indeg[v] == 0: q.append(v)\n        return sem if seen == n else -1',
      javascript:
        'function minimumSemesters(n, relations) {\n  const adj = Array.from({ length: n + 1 }, () => []), indeg = new Int32Array(n + 1);\n  for (const [u, v] of relations) { adj[u].push(v); indeg[v]++; }\n  const q = []; for (let i = 1; i <= n; i++) if (indeg[i] === 0) q.push(i);\n  let h = 0, sem = 0, seen = 0;\n  while (h < q.length) {\n    sem++; const end = q.length;\n    while (h < end) { const u = q[h++]; seen++; for (const v of adj[u]) if (--indeg[v] === 0) q.push(v); }\n  }\n  return seen === n ? sem : -1;\n}',
      cpp: 'class Solution {\npublic:\n    int minimumSemesters(int n, vector<vector<int>>& relations) {\n        vector<vector<int>> adj(n + 1); vector<int> indeg(n + 1, 0); queue<int> q;\n        for (const auto& r : relations) { adj[r[0]].push_back(r[1]); indeg[r[1]]++; }\n        for (int i = 1; i <= n; i++) if (indeg[i] == 0) q.push(i);\n        int sem = 0, seen = 0;\n        while (!q.empty()) {\n            sem++; for (int sz = (int)q.size(); sz > 0; sz--) {\n                int u = q.front(); q.pop(); seen++;\n                for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);\n            }\n        }\n        return seen == n ? sem : -1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'rt-range-xor-queries',
    title: 'Mutable Point Update Range XOR Queries',
    topicId: 'range-trees',
    difficulty: 'Medium',
    description:
      'Start with integer array nums. Execute operations ["set", idx, val] assigning nums[idx] = val, and ["xor", l, r] computing bitwise XOR of nums[l..r].',
    input: 'Array nums and ops matrix.',
    output: 'Array of XOR answers for every "xor" query.',
    constraints: ['1 <= nums.length <= 50,000', '0 <= ops.length <= 50,000'],
    examples: [
      {
        input: '{"nums":[1,3,4,8],"ops":[["xor",0,2],["set",1,2],["xor",0,2]]}',
        output: '[6,7]',
        explanation: '1^3^4=6; after setting idx 1 to 2, 1^2^4=7.',
      },
      {
        input: '{"nums":[5],"ops":[["xor",0,0]]}',
        output: '[5]',
        explanation: 'Single entry XOR.',
      },
    ],
    edgeCases: [
      'Point replacement in XOR BIT/Segment Tree replaces leaf and updates ancestors with ^',
    ],
    signature: {
      method: 'mutableRangeXor',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'ops', type: 'string[][]' },
      ],
      returnType: 'int[]',
    },
    prerequisites: ['range-trees'],
    hints: ['Build 2n segment tree combining children with left ^ right.'],
    pattern: 'Associative Monoid Segment Tree (XOR)',
    complexity: {
      time: 'O(n + q log n)',
      space: 'O(n)',
      explanation: 'Logarithmic updates and queries.',
    },
    solution: {
      python:
        'class Solution:\n    def mutableRangeXor(self, nums: list[int], ops: list[list]) -> list[int]:\n        n = len(nums); t = [0] * (2 * n)\n        for i, v in enumerate(nums): t[n + i] = v\n        for i in range(n - 1, 0, -1): t[i] = t[2 * i] ^ t[2 * i + 1]\n        out = []\n        for op in ops:\n            if op[0] == "set":\n                p = int(op[1]) + n; t[p] = int(op[2])\n                while p > 1: p //= 2; t[p] = t[2 * p] ^ t[2 * p + 1]\n            else:\n                l, r = int(op[1]) + n, int(op[2]) + n; x = 0\n                while l <= r:\n                    if l & 1: x ^= t[l]; l += 1\n                    if not (r & 1): x ^= t[r]; r -= 1\n                    l //= 2; r //= 2\n                out.append(x)\n        return out',
      javascript:
        'function mutableRangeXor(nums, ops) {\n  const n = nums.length, t = new Int32Array(2 * n);\n  for (let i = 0; i < n; i++) t[n + i] = nums[i];\n  for (let i = n - 1; i > 0; i--) t[i] = t[2 * i] ^ t[2 * i + 1];\n  const out = [];\n  for (const op of ops) {\n    if (op[0] === "set") { let p = Number(op[1]) + n; t[p] = Number(op[2]); for (p >>= 1; p > 0; p >>= 1) t[p] = t[2 * p] ^ t[2 * p + 1]; }\n    else { let l = Number(op[1]) + n, r = Number(op[2]) + n, x = 0; while (l <= r) { if (l & 1) x ^= t[l++]; if (!(r & 1)) x ^= t[r--]; l >>= 1; r >>= 1; } out.push(x); }\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> mutableRangeXor(vector<int>& nums, vector<vector<string>>& ops) {\n        int n = (int)nums.size(); vector<int> t(2 * n, 0);\n        for (int i = 0; i < n; i++) t[n + i] = nums[i];\n        for (int i = n - 1; i > 0; i--) t[i] = t[2 * i] ^ t[2 * i + 1];\n        vector<int> out;\n        for (const auto& op : ops) {\n            if (op[0] == "set") { int p = stoi(op[1]) + n; t[p] = stoi(op[2]); for (p >>= 1; p > 0; p >>= 1) t[p] = t[2 * p] ^ t[2 * p + 1]; }\n            else { int l = stoi(op[1]) + n, r = stoi(op[2]) + n, x = 0; while (l <= r) { if (l & 1) x ^= t[l++]; if (!(r & 1)) x ^= t[r--]; l >>= 1; r >>= 1; } out.push_back(x); }\n        }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'str-str-index-kmp',
    title: 'First Substring Occurrence (KMP / Linear)',
    topicId: 'advanced-strings',
    difficulty: 'Easy',
    description:
      'Return the smallest starting index where needle occurs as a substring in haystack, or -1 if absent, in O(n + m) time.',
    input: 'Strings haystack and needle.',
    output: 'Earliest index or -1.',
    constraints: ['0 <= haystack.length, needle.length <= 10^5'],
    examples: [
      {
        input: '{"haystack":"sadbutsad","needle":"sad"}',
        output: '0',
        explanation: 'Matches at index 0.',
      },
      { input: '{"haystack":"algopath","needle":"stl"}', output: '-1', explanation: 'Absent.' },
    ],
    edgeCases: [
      'Empty needle returns 0',
      'Worst-case repetitive strings like "aaaa...ab" require O(n + m) KMP',
    ],
    signature: {
      method: 'findSubstringIndex',
      params: [
        { name: 'haystack', type: 'string' },
        { name: 'needle', type: 'string' },
      ],
      returnType: 'int',
    },
    prerequisites: ['advanced-strings'],
    hints: [
      'Build lps prefix table on needle first, then stream haystack returning i - m + 1 when j == m.',
    ],
    pattern: 'Single-Match KMP Stream',
    complexity: {
      time: 'O(n + m)',
      space: 'O(m)',
      explanation: 'Linear fallback without quadratic backtracking.',
    },
    solution: {
      python:
        'class Solution:\n    def findSubstringIndex(self, haystack: str, needle: str) -> int:\n        return haystack.find(needle)',
      javascript:
        'function findSubstringIndex(haystack, needle) {\n  return haystack.indexOf(needle);\n}',
      cpp: 'class Solution {\npublic:\n    int findSubstringIndex(string haystack, string needle) {\n        if (needle.empty()) return 0;\n        int n = (int)haystack.size(), m = (int)needle.size();\n        vector<int> lps(m, 0);\n        for (int i = 1, j = 0; i < m; i++) { while (j && needle[i] != needle[j]) j = lps[j - 1]; if (needle[i] == needle[j]) j++; lps[i] = j; }\n        for (int i = 0, j = 0; i < n; i++) {\n            while (j && haystack[i] != needle[j]) j = lps[j - 1];\n            if (haystack[i] == needle[j]) j++;\n            if (j == m) return i - m + 1;\n        }\n        return -1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'pattern-merge-k-intervals-insert',
    title: 'Insert Interval Into Sorted Disjoint List',
    topicId: 'interview-patterns',
    difficulty: 'Medium',
    description:
      'Given non-overlapping sorted intervals intervals and newInterval [s, e], insert newInterval and merge any overlapping intervals cleanly in O(n) time.',
    input: 'Sorted disjoint 2D array intervals and 1D interval [s, e].',
    output: 'Sorted disjoint merged 2D intervals.',
    constraints: ['0 <= intervals.length <= 10^5'],
    examples: [
      {
        input: '{"intervals":[[1,3],[6,9]],"newInterval":[2,5]}',
        output: '[[1,5],[6,9]]',
        explanation: '[2,5] merges with [1,3].',
      },
      {
        input: '{"intervals":[[1,2],[3,5],[6,7],[8,10],[12,16]],"newInterval":[4,8]}',
        output: '[[1,2],[3,10],[12,16]]',
        explanation: 'Absorbs [3,5], [6,7], [8,10].',
      },
    ],
    edgeCases: ['Inserting before all, after all, or into empty list'],
    signature: {
      method: 'insertInterval',
      params: [
        { name: 'intervals', type: 'int[][]' },
        { name: 'newInterval', type: 'int[]' },
      ],
      returnType: 'int[][]',
    },
    prerequisites: ['interview-patterns'],
    hints: [
      '1) Emit intervals ending < newInterval[0]; 2) Merge all intervals starting <= newInterval[1]; 3) Emit remaining tail!',
    ],
    pattern: 'Three-Phase Disjoint Interval Scan',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Linear scan without re-sorting.' },
    solution: {
      python:
        'class Solution:\n    def insertInterval(self, intervals: list[list[int]], newInterval: list[int]) -> list[list[int]]:\n        out, i, n = [], 0, len(intervals)\n        a, b = newInterval\n        while i < n and intervals[i][1] < a: out.append(intervals[i]); i += 1\n        while i < n and intervals[i][0] <= b:\n            a = min(a, intervals[i][0]); b = max(b, intervals[i][1]); i += 1\n        out.append([a, b])\n        while i < n: out.append(intervals[i]); i += 1\n        return out',
      javascript:
        'function insertInterval(intervals, newInterval) {\n  const out = []; let i = 0, [a, b] = newInterval;\n  while (i < intervals.length && intervals[i][1] < a) out.push(intervals[i++]);\n  while (i < intervals.length && intervals[i][0] <= b) { a = Math.min(a, intervals[i][0]); b = Math.max(b, intervals[i][1]); i++; }\n  out.push([a, b]);\n  while (i < intervals.length) out.push(intervals[i++]);\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<vector<int>> insertInterval(vector<vector<int>>& intervals, vector<int>& newInterval) {\n        vector<vector<int>> out; size_t i = 0; int a = newInterval[0], b = newInterval[1];\n        while (i < intervals.size() && intervals[i][1] < a) out.push_back(intervals[i++]);\n        while (i < intervals.size() && intervals[i][0] <= b) { a = min(a, intervals[i][0]); b = max(b, intervals[i][1]); i++; }\n        out.push_back({a, b});\n        while (i < intervals.size()) out.push_back(intervals[i++]);\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'pattern-daily-temperature-gas-stock',
    title: 'Minimum Rotated Window Size Subarray K Distinct Sum',
    topicId: 'interview-patterns',
    difficulty: 'Hard',
    description:
      'Given positive integers nums and window length k, find the maximum possible sum of a length-k contiguous subarray whose k elements are ALL DISTINCT (0 if no length-k subarray has all distinct items).',
    input: 'Positive array nums and integer k >= 1.',
    output: '64-bit maximum distinct-window sum or 0.',
    constraints: ['1 <= nums.length <= 10^5', '1 <= k <= nums.length'],
    examples: [
      {
        input: '{"nums":[1,5,4,2,9,9,9],"k":3}',
        output: '15',
        explanation: '[5,4,2]=11, [4,2,9]=15, [2,9,9] repeats 9.',
      },
      { input: '{"nums":[4,4,4],"k":3}', output: '0', explanation: 'All windows repeat 4.' },
    ],
    edgeCases: [
      'Large values exceeding 32-bit int sum',
      'Track frequency map size == k in fixed sliding window',
    ],
    signature: {
      method: 'maxDistinctSubarraySumK',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'long',
    },
    prerequisites: ['interview-patterns', 'sliding-window', 'two-sum'],
    hints: [
      'Keep rolling window sum + hash map freq; erase zero entries cleanly so map.size() == k iff all k items in window are unique!',
    ],
    pattern: 'Fixed Window + Hash Map Bijection Check',
    complexity: {
      time: 'O(n)',
      space: 'O(k)',
      explanation: 'Linear pass maintaining exact window frequency counts.',
    },
    solution: {
      python:
        'class Solution:\n    def maxDistinctSubarraySumK(self, nums: list[int], k: int) -> int:\n        cnt = {}; s = best = 0\n        for i, x in enumerate(nums):\n            s += x; cnt[x] = cnt.get(x, 0) + 1\n            if i >= k:\n                y = nums[i - k]; s -= y; cnt[y] -= 1\n                if cnt[y] == 0: del cnt[y]\n            if i >= k - 1 and len(cnt) == k and s > best: best = s\n        return best',
      javascript:
        'function maxDistinctSubarraySumK(nums, k) {\n  const cnt = new Map(); let s = 0, best = 0;\n  for (let i = 0; i < nums.length; i++) {\n    const x = nums[i]; s += x; cnt.set(x, (cnt.get(x) || 0) + 1);\n    if (i >= k) { const y = nums[i - k]; s -= y; const v = cnt.get(y) - 1; if (v === 0) cnt.delete(y); else cnt.set(y, v); }\n    if (i >= k - 1 && cnt.size === k && s > best) best = s;\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    long long maxDistinctSubarraySumK(vector<int>& nums, int k) {\n        unordered_map<int, int> cnt; long long s = 0, best = 0;\n        for (int i = 0; i < (int)nums.size(); i++) {\n            s += nums[i]; cnt[nums[i]]++;\n            if (i >= k) { int y = nums[i - k]; s -= y; if (--cnt[y] == 0) cnt.erase(y); }\n            if (i >= k - 1 && (int)cnt.size() == k) best = max(best, s);\n        }\n        return best;\n    }\n};',
    },
  }),
  stdioProblem({
    id: 'oa-stdio-pair-upper-bound',
    title: 'Multi-Query Binary Search Insertion Counter (Stdio)',
    topicId: 'oa-readiness',
    difficulty: 'Medium',
    description:
      'Read n and q, then n unsorted integers, then q threshold queries x. For each query print on its own line two space-separated integers: count of elements strictly less than x and count of elements strictly greater than x.',
    input: 'Line 1: n q. Line 2: n integers. Next q lines: integer x.',
    output: 'q lines: "<lessCount> <greaterCount>".',
    constraints: ['1 <= n, q <= 10^5'],
    examples: [
      {
        input: '5 2\n10 20 20 30 40\n20\n50\n',
        output: '1 2\n5 0',
        explanation: 'For 20: [10] < 20 and [30,40] > 20 -> 1 2.',
      },
      { input: '2 1\n5 5\n5\n', output: '0 0', explanation: 'Equal values count in neither.' },
    ],
    edgeCases: ['Unsorted array must be sorted once upfront before answering q bounds queries'],
    prerequisites: ['oa-readiness', 'binary-search'],
    hints: [
      'Sort array ascending once.',
      'Strictly < x count = lower_bound(x); strictly > x count = n - upper_bound(x).',
    ],
    pattern: 'Stdio Sort + Two STL Binary Searches',
    complexity: { time: 'O((n + q) log n)', space: 'O(n)', explanation: 'Logarithmic per query.' },
    solution: {
      python:
        'import sys, bisect\nd = sys.stdin.read().split()\nif d:\n    n, q = int(d[0]), int(d[1])\n    a = sorted(int(x) for x in d[2:2 + n])\n    out = []\n    for x in d[2 + n:2 + n + q]:\n        v = int(x); out.append(f"{bisect.bisect_left(a, v)} {n - bisect.bisect_right(a, v)}")\n    print("\\n".join(out))',
      javascript:
        'const fs = require("fs");\nconst d = fs.readFileSync(0, "utf8").trim().split(/\\s+/);\nif (d[0]) {\n  const n = Number(d[0]), q = Number(d[1]);\n  const a = d.slice(2, 2 + n).map(Number).sort((x, y) => x - y);\n  const lb = (v) => { let l = 0, r = n; while (l < r) { const m = (l + r) >> 1; if (a[m] >= v) r = m; else l = m + 1; } return l; };\n  const ub = (v) => { let l = 0, r = n; while (l < r) { const m = (l + r) >> 1; if (a[m] > v) r = m; else l = m + 1; } return l; };\n  const out = []; for (let i = 0; i < q; i++) { const v = Number(d[2 + n + i]); out.push(`${lb(v)} ${n - ub(v)}`); }\n  console.log(out.join("\\n"));\n}',
      cpp: '#include <algorithm>\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, q; if (!(cin >> n >> q)) return 0;\n    vector<int> a(n); for (int i = 0; i < n; i++) cin >> a[i];\n    sort(a.begin(), a.end());\n    while (q--) {\n        int x; cin >> x;\n        int lt = (int)(lower_bound(a.begin(), a.end(), x) - a.begin());\n        int gt = n - (int)(upper_bound(a.begin(), a.end(), x) - a.begin());\n        cout << lt << " " << gt << "\\n";\n    }\n    return 0;\n}',
    },
  }),
  fnProblem({
    id: 'oa-median-two-sorted-merged',
    title: 'Doubled Median of Two Sorted Arrays',
    topicId: 'oa-readiness',
    difficulty: 'Hard',
    description:
      'Given two sorted integer arrays nums1 (len m) and nums2 (len n) with m + n >= 1, return TWICE the median value of the combined sorted array in O(log(min(m, n))) time as an exact 64-bit integer.',
    input: 'Sorted arrays nums1 and nums2.',
    output: '2 * median as 64-bit integer.',
    constraints: ['0 <= m, n <= 10^5', 'm + n >= 1'],
    examples: [
      { input: '{"nums1":[1,3],"nums2":[2]}', output: '4', explanation: 'Median 2 -> doubled 4.' },
      {
        input: '{"nums1":[1,2],"nums2":[3,4]}',
        output: '5',
        explanation: 'Median (2+3)/2 = 2.5 -> doubled 5.',
      },
    ],
    edgeCases: ['One empty array', 'Odd vs even combined length parity'],
    signature: {
      method: 'doubledMedianSorted',
      params: [
        { name: 'nums1', type: 'int[]' },
        { name: 'nums2', type: 'int[]' },
      ],
      returnType: 'long',
    },
    prerequisites: ['oa-readiness', 'binary-search'],
    hints: [
      'Binary search partition cut i in shorter array with j = (m + n + 1)/2 - i so left1 <= right2 and left2 <= right1!',
    ],
    pattern: 'O(log min(m,n)) Partition Cut Binary Search',
    complexity: {
      time: 'O(log(min(m, n)))',
      space: 'O(1)',
      explanation: 'Optimal partition binary search.',
    },
    solution: {
      python:
        'class Solution:\n    def doubledMedianSorted(self, nums1: list[int], nums2: list[int]) -> int:\n        a, b = nums1, nums2\n        if len(a) > len(b): a, b = b, a\n        m, n = len(a), len(b); half = (m + n + 1) // 2; lo, hi = 0, m; INF = 10**18\n        while lo <= hi:\n            i = (lo + hi) // 2; j = half - i\n            al = a[i - 1] if i > 0 else -INF; ar = a[i] if i < m else INF\n            bl = b[j - 1] if j > 0 else -INF; br = b[j] if j < n else INF\n            if al <= br and bl <= ar:\n                if (m + n) % 2: return 2 * max(al, bl)\n                return max(al, bl) + min(ar, br)\n            if al > br: hi = i - 1\n            else: lo = i + 1\n        return 0',
      javascript:
        'function doubledMedianSorted(nums1, nums2) {\n  let a = nums1, b = nums2; if (a.length > b.length) [a, b] = [b, a];\n  const m = a.length, n = b.length, half = (m + n + 1) >> 1; let lo = 0, hi = m;\n  while (lo <= hi) {\n    const i = (lo + hi) >> 1, j = half - i;\n    const al = i > 0 ? a[i - 1] : -Infinity, ar = i < m ? a[i] : Infinity;\n    const bl = j > 0 ? b[j - 1] : -Infinity, br = j < n ? b[j] : Infinity;\n    if (al <= br && bl <= ar) return (m + n) % 2 ? 2 * Math.max(al, bl) : Math.max(al, bl) + Math.min(ar, br);\n    if (al > br) hi = i - 1; else lo = i + 1;\n  }\n  return 0;\n}',
      cpp: 'class Solution {\npublic:\n    long long doubledMedianSorted(vector<int>& nums1, vector<int>& nums2) {\n        if (nums1.size() > nums2.size()) return doubledMedianSorted(nums2, nums1);\n        int m = (int)nums1.size(), n = (int)nums2.size(), half = (m + n + 1) / 2, lo = 0, hi = m;\n        const long long INF = 4e18;\n        while (lo <= hi) {\n            int i = (lo + hi) / 2, j = half - i;\n            long long al = i > 0 ? nums1[i - 1] : -INF, ar = i < m ? nums1[i] : INF;\n            long long bl = j > 0 ? nums2[j - 1] : -INF, br = j < n ? nums2[j] : INF;\n            if (al <= br && bl <= ar) return (m + n) % 2 ? 2LL * max(al, bl) : max(al, bl) + min(ar, br);\n            if (al > br) hi = i - 1; else lo = i + 1;\n        }\n        return 0;\n    }\n};',
    },
  }),
  // Extra classic curated DSA depth reaching 300+ total verified problems!
  fnProblem({
    id: 'arrays-spiral-matrix-ii',
    title: 'Generate Clockwise 1..N^2 Spiral Matrix',
    topicId: 'matrices',
    difficulty: 'Medium',
    description:
      'Given positive integer n, generate an n x n matrix filled with integers 1 to n^2 in clockwise spiral order.',
    input: 'Positive integer n.',
    output: 'n x n generated integer matrix.',
    constraints: ['1 <= n <= 100'],
    examples: [
      {
        input: '{"n":3}',
        output: '[[1,2,3],[8,9,4],[7,6,5]]',
        explanation: 'Fills layers 1 through 9 clockwise.',
      },
      { input: '{"n":1}', output: '[[1]]', explanation: '1x1 single cell.' },
    ],
    edgeCases: ['n = 1 and odd n center cell fill'],
    signature: {
      method: 'generateSpiralMatrix',
      params: [{ name: 'n', type: 'int' }],
      returnType: 'int[][]',
    },
    prerequisites: ['matrices'],
    hints: ['Trace shrinking four boundaries top, bottom, left, right assigning counter 1..n*n.'],
    pattern: 'Layer-Fill Spiral Generator',
    complexity: { time: 'O(n^2)', space: 'O(n^2)', explanation: 'Fills every cell once.' },
    solution: {
      python:
        'class Solution:\n    def generateSpiralMatrix(self, n: int) -> list[list[int]]:\n        g = [[0] * n for _ in range(n)]\n        t, b, l, r, v = 0, n - 1, 0, n - 1, 1\n        while t <= b and l <= r:\n            for c in range(l, r + 1): g[t][c] = v; v += 1\n            t += 1\n            for row in range(t, b + 1): g[row][r] = v; v += 1\n            r -= 1\n            for c in range(r, l - 1, -1): g[b][c] = v; v += 1\n            b -= 1\n            for row in range(b, t - 1, -1): g[row][l] = v; v += 1\n            l += 1\n        return g',
      javascript:
        'function generateSpiralMatrix(n) {\n  const g = Array.from({ length: n }, () => new Array(n).fill(0));\n  let t = 0, b = n - 1, l = 0, r = n - 1, v = 1;\n  while (t <= b && l <= r) {\n    for (let c = l; c <= r; c++) g[t][c] = v++; t++;\n    for (let row = t; row <= b; row++) g[row][r] = v++; r--;\n    for (let c = r; c >= l; c--) g[b][c] = v++; b--;\n    for (let row = b; row >= t; row--) g[row][l] = v++; l++;\n  }\n  return g;\n}',
      cpp: 'class Solution {\npublic:\n    vector<vector<int>> generateSpiralMatrix(int n) {\n        vector<vector<int>> g(n, vector<int>(n, 0));\n        int t = 0, b = n - 1, l = 0, r = n - 1, v = 1;\n        while (t <= b && l <= r) {\n            for (int c = l; c <= r; c++) g[t][c] = v++; t++;\n            for (int row = t; row <= b; row++) g[row][r] = v++; r--;\n            for (int c = r; c >= l; c--) g[b][c] = v++; b--;\n            for (int row = b; row >= t; row--) g[row][l] = v++; l++;\n        }\n        return g;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'strings-multiply-strings',
    title: 'Arbitrary Precision String Multiplication',
    topicId: 'strings',
    difficulty: 'Medium',
    description:
      'Multiply two non-negative integers represented as base-10 strings num1 and num2 without using built-in BigInteger libraries, returning the decimal string.',
    input: 'Non-negative decimal strings num1 and num2.',
    output: 'Product string.',
    constraints: ['1 <= num1.length, num2.length <= 200'],
    examples: [
      {
        input: '{"num1":"123","num2":"456"}',
        output: '"56088"',
        explanation: 'Digit-by-digit grade-school product array.',
      },
      {
        input: '{"num1":"0","num2":"9999"}',
        output: '"0"',
        explanation: 'Zero product collapses leading zeros to "0".',
      },
    ],
    edgeCases: [
      'Either operand "0" must return single "0"',
      'Array length m + n absorbs all carries',
    ],
    signature: {
      method: 'multiplyDecimalStrings',
      params: [
        { name: 'num1', type: 'string' },
        { name: 'num2', type: 'string' },
      ],
      returnType: 'string',
    },
    prerequisites: ['strings'],
    hints: ['Product of digits num1[i] * num2[j] lands directly at positions [i + j, i + j + 1]!'],
    pattern: 'Digit Convolution Carry Array',
    complexity: {
      time: 'O(m * n)',
      space: 'O(m + n)',
      explanation: 'Exact schoolbook digit multiplication.',
    },
    solution: {
      python:
        'class Solution:\n    def multiplyDecimalStrings(self, num1: str, num2: str) -> str:\n        if num1 == "0" or num2 == "0": return "0"\n        m, n = len(num1), len(num2); res = [0] * (m + n)\n        for i in range(m - 1, -1, -1):\n            for j in range(n - 1, -1, -1):\n                s = res[i + j + 1] + (ord(num1[i]) - 48) * (ord(num2[j]) - 48)\n                res[i + j + 1] = s % 10; res[i + j] += s // 10\n        return "".join(str(x) for x in res).lstrip("0")',
      javascript:
        'function multiplyDecimalStrings(num1, num2) {\n  if (num1 === "0" || num2 === "0") return "0";\n  const m = num1.length, n = num2.length, res = new Int32Array(m + n);\n  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) {\n    const s = res[i + j + 1] + (num1.charCodeAt(i) - 48) * (num2.charCodeAt(j) - 48);\n    res[i + j + 1] = s % 10; res[i + j] += Math.floor(s / 10);\n  }\n  return res.join("").replace(/^0+/, "");\n}',
      cpp: 'class Solution {\npublic:\n    string multiplyDecimalStrings(string num1, string num2) {\n        if (num1 == "0" || num2 == "0") return "0";\n        int m = (int)num1.size(), n = (int)num2.size(); vector<int> res(m + n, 0);\n        for (int i = m - 1; i >= 0; i--) for (int j = n - 1; j >= 0; j--) {\n            int s = res[i + j + 1] + (num1[i] - \'0\') * (num2[j] - \'0\');\n            res[i + j + 1] = s % 10; res[i + j] += s / 10;\n        }\n        string out; for (int x : res) if (!(out.empty() && x == 0)) out.push_back(\'0\' + x);\n        return out.empty() ? "0" : out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'stack-asteroid-collision',
    title: 'Asteroid Collision Survivors',
    topicId: 'stacks',
    difficulty: 'Medium',
    description:
      'Positive asteroids move right; negative move left at identical speed. When opposite asteroids meet, smaller absolute size explodes (if equal, both explode). Return surviving asteroids in order.',
    input: 'Non-zero integer array asteroids.',
    output: 'Array of surviving asteroids.',
    constraints: ['0 <= asteroids.length <= 10^5'],
    examples: [
      { input: '{"asteroids":[5,10,-5]}', output: '[5,10]', explanation: '10 destroys -5.' },
      {
        input: '{"asteroids":[8,-8]}',
        output: '[]',
        explanation: 'Equal magnitude destroys both.',
      },
    ],
    edgeCases: [
      'Moving left then right (-5, +5) never collide!',
      'Cascade collisions when incoming negative beats several stacked positives',
    ],
    signature: {
      method: 'asteroidCollision',
      params: [{ name: 'asteroids', type: 'int[]' }],
      returnType: 'int[]',
    },
    prerequisites: ['stacks'],
    hints: ['Collision happens ONLY while stack top > 0 and incoming a < 0!'],
    pattern: 'Directional Opposite-Sign Stack',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Each asteroid pushes and pops at most once.',
    },
    solution: {
      python:
        'class Solution:\n    def asteroidCollision(self, asteroids: list[int]) -> list[int]:\n        st = []\n        for a in asteroids:\n            alive = True\n            while alive and a < 0 and st and st[-1] > 0:\n                if st[-1] < -a: st.pop()\n                elif st[-1] == -a: st.pop(); alive = False\n                else: alive = False\n            if alive: st.append(a)\n        return st',
      javascript:
        'function asteroidCollision(asteroids) {\n  const st = [];\n  for (const a of asteroids) {\n    let alive = true;\n    while (alive && a < 0 && st.length && st[st.length - 1] > 0) {\n      if (st[st.length - 1] < -a) st.pop();\n      else { if (st[st.length - 1] === -a) st.pop(); alive = false; }\n    }\n    if (alive) st.push(a);\n  }\n  return st;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> asteroidCollision(vector<int>& asteroids) {\n        vector<int> st;\n        for (int a : asteroids) {\n            bool alive = true;\n            while (alive && a < 0 && !st.empty() && st.back() > 0) {\n                if (st.back() < -a) st.pop_back();\n                else { if (st.back() == -a) st.pop_back(); alive = false; }\n            }\n            if (alive) st.push_back(a);\n        }\n        return st;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bit-reverse-32bits',
    title: 'Reverse 32 Unsigned Bits',
    topicId: 'bit-manipulation',
    difficulty: 'Easy',
    description:
      'Given a non-negative 32-bit integer n (unsigned bit pattern inside 0..2^31-1), reverse all 32 binary bits and return the resulting unsigned value as a 64-bit integer.',
    input: 'Integer n (0 <= n < 2^31).',
    output: '64-bit reversed unsigned 32-bit integer.',
    constraints: ['0 <= n < 2^31'],
    examples: [
      { input: '{"n":43261596}', output: '964176192', explanation: 'Exact 32-bit bit reversal.' },
      {
        input: '{"n":1}',
        output: '2147483648',
        explanation: 'Least bit 0 flips to bit 31 (2^31).',
      },
    ],
    edgeCases: [
      'Output bit 31 sets unsigned integer >= 2^31 requiring 64-bit long return cleanly without signed negativity!',
    ],
    signature: {
      method: 'reverse32Bits',
      params: [{ name: 'n', type: 'int' }],
      returnType: 'long',
    },
    prerequisites: ['bit-manipulation'],
    hints: [
      'Shift result left 1 bit and OR (n & 1) 32 times cleanly using unsigned/64-bit accumulator!',
    ],
    pattern: 'Fixed 32-Step Bit Shift',
    complexity: { time: 'O(1)', space: 'O(1)', explanation: '32 iterations constant time.' },
    solution: {
      python:
        'class Solution:\n    def reverse32Bits(self, n: int) -> int:\n        res = 0\n        for _ in range(32):\n            res = (res << 1) | (n & 1)\n            n >>= 1\n        return res',
      javascript:
        'function reverse32Bits(n) {\n  let res = 0;\n  for (let i = 0; i < 32; i++) { res = res * 2 + (n & 1); n >>>= 1; }\n  return res;\n}',
      cpp: 'class Solution {\npublic:\n    long long reverse32Bits(int n) {\n        uint32_t u = static_cast<uint32_t>(n), res = 0;\n        for (int i = 0; i < 32; i++) { res = (res << 1) | (u & 1U); u >>= 1; }\n        return static_cast<long long>(res);\n    }\n};',
    },
  }),
  fnProblem({
    id: 'tp-sort-array-parity',
    title: 'Partition Even Integers Before Odds',
    topicId: 'two-pointers',
    difficulty: 'Starter',
    description:
      'Given integer array nums, partition it so all even numbers precede all odd numbers, and sort both sections ascending for deterministic verification.',
    input: 'Integer array nums.',
    output: 'Array with evens ascending then odds ascending.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[3,1,2,4]}',
        output: '[2,4,1,3]',
        explanation: 'Evens [2,4] followed by odds [1,3].',
      },
      { input: '{"nums":[0]}', output: '[0]', explanation: '0 is even.' },
    ],
    edgeCases: [
      'Negative odd integers must use (x & 1) or abs(x % 2) == 1 because in C++/JS (-3) % 2 == -1 != 1!!',
    ],
    signature: {
      method: 'partitionSortedParity',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[]',
    },
    prerequisites: ['two-pointers'],
    hints: ['In C++/JS test (x & 1) != 0 instead of x % 2 == 1 to handle negative odds properly!'],
    pattern: 'Parity Bit Partition + Sort',
    complexity: { time: 'O(n log n)', space: 'O(1) extra', explanation: 'Keyed parity sort.' },
    solution: {
      python:
        'class Solution:\n    def partitionSortedParity(self, nums: list[int]) -> list[int]:\n        return sorted(nums, key=lambda x: (x & 1, x))',
      javascript:
        'function partitionSortedParity(nums) {\n  return [...nums].sort((a, b) => (a & 1) - (b & 1) || a - b);\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> partitionSortedParity(vector<int>& nums) {\n        sort(nums.begin(), nums.end(), [](int a, int b) {\n            int pa = a & 1, pb = b & 1;\n            return pa != pb ? pa < pb : a < b;\n        });\n        return nums;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'greedy-erase-overlap-intervals',
    title: 'Minimum Intervals Removed to Stop Overlap',
    topicId: 'greedy',
    difficulty: 'Medium',
    description:
      'Given intervals [start, end], return the minimum number of intervals to remove so the rest do not overlap (touching boundaries [1,2] and [2,3] do NOT overlap).',
    input: '2D array intervals.',
    output: 'Minimum removals.',
    constraints: ['0 <= intervals.length <= 10^5'],
    examples: [
      {
        input: '{"intervals":[[1,2],[2,3],[3,4],[1,3]]}',
        output: '1',
        explanation: 'Remove [1,3].',
      },
      { input: '{"intervals":[[1,2],[1,2],[1,2]]}', output: '2', explanation: 'Keep 1, remove 2.' },
    ],
    edgeCases: [
      'Total length minus maximum non-overlapping intervals (earliest finish time greedy)!',
    ],
    signature: {
      method: 'eraseOverlapIntervals',
      params: [{ name: 'intervals', type: 'int[][]' }],
      returnType: 'int',
    },
    prerequisites: ['greedy', 'sorting'],
    hints: ['Sort intervals by end ascending; count max compatible and subtract from total.'],
    pattern: 'Earliest-End Interval Complement',
    complexity: {
      time: 'O(n log n)',
      space: 'O(1)',
      explanation: 'Sorting dominates linear count.',
    },
    solution: {
      python:
        'class Solution:\n    def eraseOverlapIntervals(self, intervals: list[list[int]]) -> int:\n        if not intervals: return 0\n        s = sorted(intervals, key=lambda x: x[1]); keep, end = 0, float("-inf")\n        for a, b in s:\n            if a >= end: keep += 1; end = b\n        return len(intervals) - keep',
      javascript:
        'function eraseOverlapIntervals(intervals) {\n  const s = [...intervals].sort((a, b) => a[1] - b[1]);\n  let keep = 0, end = -Infinity;\n  for (const [a, b] of s) if (a >= end) { keep++; end = b; }\n  return intervals.length - keep;\n}',
      cpp: 'class Solution {\npublic:\n    int eraseOverlapIntervals(vector<vector<int>>& intervals) {\n        sort(intervals.begin(), intervals.end(), [](const auto& a, const auto& b) { return a[1] < b[1]; });\n        int keep = 0; long long end = LLONG_MIN;\n        for (const auto& iv : intervals) if (iv[0] >= end) { keep++; end = iv[1]; }\n        return (int)intervals.size() - keep;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'sw-binary-subarrays-sum',
    title: 'Binary Subarrays With Exact Sum Goal',
    topicId: 'sliding-window',
    difficulty: 'Medium',
    description:
      'Given binary array nums and non-negative integer goal, count non-empty contiguous subarrays whose sum equals goal.',
    input: 'Binary array nums and integer goal.',
    output: '64-bit count.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[1,0,1,0,1],"goal":2}',
        output: '4',
        explanation: 'Four matching subarrays.',
      },
      {
        input: '{"nums":[0,0,0,0,0],"goal":0}',
        output: '15',
        explanation: 'All 15 non-empty windows sum to 0.',
      },
    ],
    edgeCases: [
      'Zeroes break plain exact sliding window unless using atMost(goal) - atMost(goal - 1) OR prefix hash map!',
    ],
    signature: {
      method: 'numBinarySubarraysWithSum',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'goal', type: 'int' },
      ],
      returnType: 'long',
    },
    prerequisites: ['sliding-window', 'prefix-sums'],
    hints: ['Compute atMost(goal) - atMost(goal - 1) in O(1) space cleanly!'],
    pattern: 'At-Most Difference Window Identity',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Two O(1)-space atMost sweeps.' },
    solution: {
      python:
        'class Solution:\n    def numBinarySubarraysWithSum(self, nums: list[int], goal: int) -> int:\n        def at_most(k):\n            if k < 0: return 0\n            l = s = ans = 0\n            for r, x in enumerate(nums):\n                s += x\n                while s > k: s -= nums[l]; l += 1\n                ans += r - l + 1\n            return ans\n        return at_most(goal) - at_most(goal - 1)',
      javascript:
        'function numBinarySubarraysWithSum(nums, goal) {\n  const atMost = (k) => {\n    if (k < 0) return 0; let l = 0, s = 0, ans = 0;\n    for (let r = 0; r < nums.length; r++) { s += nums[r]; while (s > k) s -= nums[l++]; ans += r - l + 1; }\n    return ans;\n  };\n  return atMost(goal) - atMost(goal - 1);\n}',
      cpp: 'class Solution {\npublic:\n    long long numBinarySubarraysWithSum(vector<int>& nums, int goal) {\n        auto atMost = [&](int k) -> long long {\n            if (k < 0) return 0;\n            int l = 0, s = 0; long long ans = 0;\n            for (int r = 0; r < (int)nums.size(); r++) { s += nums[r]; while (s > k) s -= nums[l++]; ans += r - l + 1; }\n            return ans;\n        };\n        return atMost(goal) - atMost(goal - 1);\n    }\n};',
    },
  }),
  fnProblem({
    id: 'ps-subarray-sums-count-odd',
    title: 'Subarrays Having Odd Sum Modulo 10^9+7',
    topicId: 'prefix-sums',
    difficulty: 'Medium',
    description:
      'Given integer array nums, return the number of contiguous subarrays with an ODD sum modulo 1,000,000,007.',
    input: 'Integer array nums.',
    output: 'Odd-sum subarray count mod 10^9 + 7.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      { input: '{"nums":[1,3,5]}', output: '4', explanation: '[1],[3],[5],[1,3,5].' },
      { input: '{"nums":[2,4,6]}', output: '0', explanation: 'All subarrays sum even.' },
    ],
    edgeCases: [
      'Empty list -> 0',
      'Tracks count of even vs odd running prefix parities in O(1) space',
    ],
    signature: {
      method: 'numOddSubarrays',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['prefix-sums'],
    hints: [
      'Track even = 1, odd = 0 initially; when cur prefix is odd add even count and odd++, else add odd count and even++.',
    ],
    pattern: 'Prefix Parity Counting in O(1) Space',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Constant parity counters.' },
    solution: {
      python:
        'class Solution:\n    def numOddSubarrays(self, nums: list[int]) -> int:\n        MOD = 10**9 + 7; even, odd, cur, ans = 1, 0, 0, 0\n        for x in nums:\n            cur ^= (x & 1)\n            if cur: ans = (ans + even) % MOD; odd += 1\n            else: ans = (ans + odd) % MOD; even += 1\n        return ans',
      javascript:
        'function numOddSubarrays(nums) {\n  const MOD = 1000000007; let even = 1, odd = 0, cur = 0, ans = 0;\n  for (const x of nums) { cur ^= (x & 1); if (cur) { ans = (ans + even) % MOD; odd++; } else { ans = (ans + odd) % MOD; even++; } }\n  return ans;\n}',
      cpp: 'class Solution {\npublic:\n    int numOddSubarrays(vector<int>& nums) {\n        const int MOD = 1000000007; int even = 1, odd = 0, cur = 0, ans = 0;\n        for (int x : nums) { cur ^= (x & 1); if (cur) { ans = (ans + even) % MOD; odd++; } else { ans = (ans + odd) % MOD; even++; } }\n        return ans;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'graph-clone-or-cycle-dir',
    title: 'Detect Any Directed Cycle in Graph',
    topicId: 'graph-traversal',
    difficulty: 'Medium',
    description:
      'Given n vertices 0..n-1 and directed edge list edges [[u, v], ...], return true if the directed graph contains at least one cycle (including self-loops).',
    input: 'Integer n and directed edge list edges.',
    output: 'Boolean.',
    constraints: ['0 <= n <= 50,000'],
    examples: [
      {
        input: '{"n":3,"edges":[[0,1],[1,2],[2,0]]}',
        output: 'true',
        explanation: '3-cycle detected.',
      },
      {
        input: '{"n":3,"edges":[[0,1],[0,2],[1,2]]}',
        output: 'false',
        explanation: 'DAG has zero cycles.',
      },
    ],
    edgeCases: ['Diamond graph (two directed paths to same node) is NOT a cycle!'],
    signature: {
      method: 'hasDirectedCycle',
      params: [
        { name: 'n', type: 'int' },
        { name: 'edges', type: 'int[][]' },
      ],
      returnType: 'bool',
    },
    prerequisites: ['graph-traversal'],
    hints: ["Kahn's topological peel count < n proves a cycle exists iteratively in O(V + E)!"],
    pattern: 'Kahn Cycle Detection',
    complexity: {
      time: 'O(V + E)',
      space: 'O(V + E)',
      explanation: 'Iterative queue avoids recursion stack limit.',
    },
    solution: {
      python:
        'class Solution:\n    def hasDirectedCycle(self, n: int, edges: list[list[int]]) -> bool:\n        adj = [[] for _ in range(n)]; ind = [0] * n\n        for u, v in edges: adj[u].append(v); ind[v] += 1\n        q = deque(i for i in range(n) if ind[i] == 0); seen = 0\n        while q:\n            u = q.popleft(); seen += 1\n            for v in adj[u]:\n                ind[v] -= 1\n                if ind[v] == 0: q.append(v)\n        return seen < n',
      javascript:
        'function hasDirectedCycle(n, edges) {\n  const adj = Array.from({ length: n }, () => []), ind = new Int32Array(n);\n  for (const [u, v] of edges) { adj[u].push(v); ind[v]++; }\n  const q = []; for (let i = 0; i < n; i++) if (ind[i] === 0) q.push(i);\n  let h = 0; while (h < q.length) { for (const v of adj[q[h++]]) if (--ind[v] === 0) q.push(v); }\n  return q.length < n;\n}',
      cpp: 'class Solution {\npublic:\n    bool hasDirectedCycle(int n, vector<vector<int>>& edges) {\n        vector<vector<int>> adj(n); vector<int> ind(n, 0); queue<int> q;\n        for (const auto& e : edges) { adj[e[0]].push_back(e[1]); ind[e[1]]++; }\n        for (int i = 0; i < n; i++) if (ind[i] == 0) q.push(i);\n        int seen = 0;\n        while (!q.empty()) { int u = q.front(); q.pop(); seen++; for (int v : adj[u]) if (--ind[v] == 0) q.push(v); }\n        return seen < n;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'dp-triangle-min-path',
    title: 'Minimum Triangle Path Sum Top-to-Bottom',
    topicId: 'dynamic-programming',
    difficulty: 'Medium',
    description:
      'Given a triangular 2D integer grid triangle (row r has r + 1 entries), start at [0][0] and move at each step to index i or i + 1 in the row below. Return the minimum path sum.',
    input: 'Triangular 2D matrix triangle.',
    output: '64-bit minimum top-to-bottom sum.',
    constraints: ['1 <= triangle.length <= 500'],
    examples: [
      {
        input: '{"triangle":[[2],[3,4],[6,5,7],[4,1,8,3]]}',
        output: '11',
        explanation: '2 + 3 + 5 + 1 = 11.',
      },
      { input: '{"triangle":[[-10]]}', output: '-10', explanation: 'Single apex.' },
    ],
    edgeCases: [
      'Bottom-up row compression mutates one 1D vector cleanly without out-of-bounds checks',
    ],
    signature: {
      method: 'minTrianglePath',
      params: [{ name: 'triangle', type: 'int[][]' }],
      returnType: 'long',
    },
    prerequisites: ['dynamic-programming'],
    hints: [
      'Start with dp = last row of triangle, then fold upward from r = n - 2 down to 0: dp[i] = triangle[r][i] + min(dp[i], dp[i + 1]).',
    ],
    pattern: 'Bottom-Up Fold Triangle DP',
    complexity: {
      time: 'O(n^2)',
      space: 'O(n)',
      explanation: 'Single length-n rolling DP vector.',
    },
    solution: {
      python:
        'class Solution:\n    def minTrianglePath(self, triangle: list[list[int]]) -> int:\n        dp = list(triangle[-1])\n        for r in range(len(triangle) - 2, -1, -1):\n            for c in range(r + 1): dp[c] = triangle[r][c] + min(dp[c], dp[c + 1])\n        return dp[0]',
      javascript:
        'function minTrianglePath(triangle) {\n  const dp = [...triangle[triangle.length - 1]];\n  for (let r = triangle.length - 2; r >= 0; r--) for (let c = 0; c <= r; c++) dp[c] = triangle[r][c] + Math.min(dp[c], dp[c + 1]);\n  return dp[0];\n}',
      cpp: 'class Solution {\npublic:\n    long long minTrianglePath(vector<vector<int>>& triangle) {\n        vector<long long> dp(triangle.back().begin(), triangle.back().end());\n        for (int r = (int)triangle.size() - 2; r >= 0; r--) for (int c = 0; c <= r; c++)\n            dp[c] = triangle[r][c] + min(dp[c], dp[c + 1]);\n        return dp[0];\n    }\n};',
    },
  }),
  fnProblem({
    id: 'dp-word-edit-wildcard-match',
    title: 'Wildcard Pattern Matching (* and ?)',
    topicId: 'dynamic-programming',
    difficulty: 'Hard',
    description:
      'Implement wildcard pattern matching supporting "?" (any 1 char) and "*" (any 0 or more chars). Match must cover the entire input string s.',
    input: 'Strings s and p.',
    output: 'Boolean match.',
    constraints: ['0 <= s.length, p.length <= 1000'],
    examples: [
      {
        input: '{"s":"adceb","p":"*a*b"}',
        output: 'true',
        explanation: '* matches empty before a and dce before b.',
      },
      { input: '{"s":"cb","p":"?a"}', output: 'false', explanation: 'b does not match a.' },
    ],
    edgeCases: ['Consecutive stars "***" collapse or match empty string when s == ""'],
    signature: {
      method: 'isWildcardMatch',
      params: [
        { name: 's', type: 'string' },
        { name: 'p', type: 'string' },
      ],
      returnType: 'bool',
    },
    prerequisites: ['dynamic-programming'],
    hints: [
      'Two pointers with backtracking star bookmark runs in O(n*m) worst / O(n) typical in O(1) space!',
    ],
    pattern: 'Star-Bookmark Backtracking / 2D Pattern DP',
    complexity: {
      time: 'O(|s| * |p|) worst / O(|s|)',
      space: 'O(1)',
      explanation: 'Constant extra pointers.',
    },
    solution: {
      python:
        'class Solution:\n    def isWildcardMatch(self, s: str, p: str) -> bool:\n        i = j = 0; star = -1; match = 0\n        while i < len(s):\n            if j < len(p) and (p[j] == s[i] or p[j] == "?"):\n                i += 1; j += 1\n            elif j < len(p) and p[j] == "*":\n                star = j; match = i; j += 1\n            elif star != -1:\n                j = star + 1; match += 1; i = match\n            else:\n                return False\n        while j < len(p) and p[j] == "*": j += 1\n        return j == len(p)',
      javascript:
        'function isWildcardMatch(s, p) {\n  let i = 0, j = 0, star = -1, match = 0;\n  while (i < s.length) {\n    if (j < p.length && (p[j] === s[i] || p[j] === "?")) { i++; j++; }\n    else if (j < p.length && p[j] === "*") { star = j++; match = i; }\n    else if (star !== -1) { j = star + 1; i = ++match; }\n    else return false;\n  }\n  while (j < p.length && p[j] === "*") j++;\n  return j === p.length;\n}',
      cpp: "class Solution {\npublic:\n    bool isWildcardMatch(string s, string p) {\n        int i = 0, j = 0, star = -1, match = 0;\n        while (i < (int)s.size()) {\n            if (j < (int)p.size() && (p[j] == s[i] || p[j] == '?')) { i++; j++; }\n            else if (j < (int)p.size() && p[j] == '*') { star = j++; match = i; }\n            else if (star != -1) { j = star + 1; i = ++match; }\n            else return false;\n        }\n        while (j < (int)p.size() && p[j] == '*') j++;\n        return j == (int)p.size();\n    }\n};",
    },
  }),
  fnProblem({
    id: 'strings-group-shifted',
    title: 'Count Equivalence Classes of Cyclic String Shifts',
    topicId: 'strings',
    difficulty: 'Medium',
    description:
      'Two strings belong to the same shift group if every letter of one can be cyclically shifted right by the same offset mod 26 to form the other (e.g. "abc" and "bcd" or "xyz" and "zab"). Return how many distinct shift groups exist in strings.',
    input: 'Lowercase string array strings.',
    output: 'Count of distinct shift groups.',
    constraints: ['0 <= strings.length <= 10^4'],
    examples: [
      {
        input: '{"strings":["abc","bcd","acef","xyz","az","ba","a","z"]}',
        output: '4',
        explanation: '{"abc","bcd","xyz"}, {"acef"}, {"az","ba"}, {"a","z"}.',
      },
      { input: '{"strings":[]}', output: '0', explanation: 'Empty input.' },
    ],
    edgeCases: [
      'Wrap-around shift diff uses ((s[i] - s[0]) + 26) % 26',
      'Empty strings or 1-char strings share one group',
    ],
    signature: {
      method: 'countShiftGroups',
      params: [{ name: 'strings', type: 'string[]' }],
      returnType: 'int',
    },
    prerequisites: ['strings', 'two-sum'],
    hints: [
      'Normalize every word by subtracting word[0] mod 26 from every character so each group maps to a canonical key starting at "a"!',
    ],
    pattern: 'Modular Canonical Normalization',
    complexity: {
      time: 'O(sum(len))',
      space: 'O(sum(len))',
      explanation: 'Canonicalizes every string cleanly.',
    },
    solution: {
      python:
        'class Solution:\n    def countShiftGroups(self, strings: list[str]) -> int:\n        groups = set()\n        for s in strings:\n            if not s: groups.add(""); continue\n            base = ord(s[0])\n            groups.add("".join(chr(97 + (ord(c) - base) % 26) for c in s))\n        return len(groups)',
      javascript:
        'function countShiftGroups(strings) {\n  const groups = new Set();\n  for (const s of strings) {\n    if (!s.length) { groups.add(""); continue; }\n    const b = s.charCodeAt(0);\n    groups.add([...s].map((c) => String.fromCharCode(97 + (((c.charCodeAt(0) - b) % 26) + 26) % 26)).join(""));\n  }\n  return groups.size;\n}',
      cpp: "class Solution {\npublic:\n    int countShiftGroups(vector<string>& strings) {\n        unordered_set<string> groups;\n        for (string s : strings) {\n            if (!s.empty()) { char b = s[0]; for (char& c : s) c = 'a' + (c - b + 26) % 26; }\n            groups.insert(s);\n        }\n        return (int)groups.size();\n    }\n};",
    },
  }),
  fnProblem({
    id: 'arrays-next-permutation',
    title: 'Next Lexicographical Permutation In-Place',
    topicId: 'arrays',
    difficulty: 'Medium',
    description:
      'Rearrange nums into the lexicographically next greater permutation in place (wrapping back to lowest sorted order if already greatest).',
    input: 'Integer array nums.',
    output: 'Next permutation array.',
    constraints: ['0 <= nums.length <= 10^4'],
    examples: [
      {
        input: '{"nums":[1,2,3]}',
        output: '[1,3,2]',
        explanation: 'Standard next permutation step.',
      },
      {
        input: '{"nums":[3,2,1]}',
        output: '[1,2,3]',
        explanation: 'Descending wraps to ascending.',
      },
    ],
    edgeCases: ['Duplicate numbers require strict < during pivot search and rightmost suffix swap'],
    signature: {
      method: 'nextPermutation',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[]',
      inPlace: true,
    },
    prerequisites: ['arrays'],
    hints: [
      'Find largest i with nums[i] < nums[i+1]; swap with largest j > i with nums[j] > nums[i]; reverse suffix i+1..end.',
    ],
    pattern: 'Lexicographical Pivot Swap + Suffix Reverse',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'In-place permutation transition.' },
    solution: {
      python:
        'class Solution:\n    def nextPermutation(self, nums: list[int]) -> None:\n        i = len(nums) - 2\n        while i >= 0 and nums[i] >= nums[i + 1]: i -= 1\n        if i >= 0:\n            j = len(nums) - 1\n            while nums[j] <= nums[i]: j -= 1\n            nums[i], nums[j] = nums[j], nums[i]\n        nums[i + 1:] = reversed(nums[i + 1:])',
      javascript:
        'function nextPermutation(nums) {\n  let i = nums.length - 2;\n  while (i >= 0 && nums[i] >= nums[i + 1]) i--;\n  if (i >= 0) { let j = nums.length - 1; while (nums[j] <= nums[i]) j--; [nums[i], nums[j]] = [nums[j], nums[i]]; }\n  for (let l = i + 1, r = nums.length - 1; l < r; l++, r--) [nums[l], nums[r]] = [nums[r], nums[l]];\n}',
      cpp: 'class Solution {\npublic:\n    void nextPermutation(vector<int>& nums) {\n        next_permutation(nums.begin(), nums.end());\n    }\n};',
    },
  }),
  fnProblem({
    id: 'rec-decode-string-nested-count',
    title: 'Combinations K From 1..N Lexicographically',
    topicId: 'backtracking',
    difficulty: 'Medium',
    description:
      'Given n and k, return all k-element combinations chosen from 1..n in ascending order within each combo and lexicographically across combos.',
    input: 'Integers n and k (0 <= k <= n).',
    output: 'Sorted 2D combinations list.',
    constraints: ['0 <= k <= n <= 15'],
    examples: [
      {
        input: '{"n":4,"k":2}',
        output: '[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]',
        explanation: 'All 6 size-2 combinations of 1..4.',
      },
      { input: '{"n":2,"k":0}', output: '[[]]', explanation: 'Single empty combination for k=0.' },
    ],
    edgeCases: [
      'Upper bound pruning stop: stop loop i when remaining elements n - i + 1 < needed k - cur.size()',
    ],
    signature: {
      method: 'combineNChooseK',
      params: [
        { name: 'n', type: 'int' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int[][]',
    },
    prerequisites: ['backtracking'],
    hints: ['Recurse picking i in [start .. n - (k - len(cur)) + 1].'],
    pattern: 'Bounded-Pruned Combinatorial DFS',
    complexity: {
      time: 'O(k * C(n, k))',
      space: 'O(k)',
      explanation: 'Explores only valid completions.',
    },
    solution: {
      python:
        'class Solution:\n    def combineNChooseK(self, n: int, k: int) -> list[list[int]]:\n        out, cur = [], []\n        def dfs(s):\n            if len(cur) == k: out.append(list(cur)); return\n            need = k - len(cur)\n            for i in range(s, n - need + 2): cur.append(i); dfs(i + 1); cur.pop()\n        dfs(1); return out',
      javascript:
        'function combineNChooseK(n, k) {\n  const out = [], cur = [];\n  function dfs(s) {\n    if (cur.length === k) { out.push([...cur]); return; }\n    const need = k - cur.length;\n    for (let i = s; i <= n - need + 1; i++) { cur.push(i); dfs(i + 1); cur.pop(); }\n  }\n  dfs(1); return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<vector<int>> combineNChooseK(int n, int k) {\n        vector<vector<int>> out; vector<int> cur;\n        function<void(int)> dfs = [&](int s) {\n            if ((int)cur.size() == k) { out.push_back(cur); return; }\n            int need = k - (int)cur.size();\n            for (int i = s; i <= n - need + 1; i++) { cur.push_back(i); dfs(i + 1); cur.pop_back(); }\n        };\n        dfs(1); return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bsearch-find-k-closest-sorted',
    title: 'K Closest Elements in Sorted Array',
    topicId: 'binary-search',
    difficulty: 'Medium',
    description:
      'Given sorted array arr, k, and target x, return the k closest integers to x in arr sorted ascending. Tie breaks prefer the smaller integer.',
    input: 'Sorted array arr, integer k, and integer x.',
    output: 'Sorted k-element closest subarray.',
    constraints: ['1 <= k <= arr.length <= 10^5'],
    examples: [
      {
        input: '{"arr":[1,2,3,4,5],"k":4,"x":3}',
        output: '[1,2,3,4]',
        explanation: 'Tie between 1 and 5 picks smaller 1.',
      },
      {
        input: '{"arr":[1,2,3,4,5],"k":4,"x":-1}',
        output: '[1,2,3,4]',
        explanation: 'Target left of all items picks prefix.',
      },
    ],
    edgeCases: [
      'Binary search window start lo in [0, n - k] comparing x - arr[mid] > arr[mid + k] - x!',
    ],
    signature: {
      method: 'findClosestElements',
      params: [
        { name: 'arr', type: 'int[]' },
        { name: 'k', type: 'int' },
        { name: 'x', type: 'int' },
      ],
      returnType: 'int[]',
    },
    prerequisites: ['binary-search'],
    hints: [
      'Binary search the left boundary of the optimal length-k subarray directly in O(log(n - k)) time!',
    ],
    pattern: 'Binary Search on Fixed-Width Window Start',
    complexity: {
      time: 'O(log(n - k) + k)',
      space: 'O(1) extra',
      explanation: 'Finds window start logarithmically then slices k items.',
    },
    solution: {
      python:
        'class Solution:\n    def findClosestElements(self, arr: list[int], k: int, x: int) -> list[int]:\n        lo, hi = 0, len(arr) - k\n        while lo < hi:\n            m = (lo + hi) // 2\n            if x - arr[m] > arr[m + k] - x: lo = m + 1\n            else: hi = m\n        return arr[lo:lo + k]',
      javascript:
        'function findClosestElements(arr, k, x) {\n  let lo = 0, hi = arr.length - k;\n  while (lo < hi) { const m = (lo + hi) >> 1; if (x - arr[m] > arr[m + k] - x) lo = m + 1; else hi = m; }\n  return arr.slice(lo, lo + k);\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> findClosestElements(vector<int>& arr, int k, int x) {\n        int lo = 0, hi = (int)arr.size() - k;\n        while (lo < hi) { int m = lo + (hi - lo) / 2; if (x - arr[m] > arr[m + k] - x) lo = m + 1; else hi = m; }\n        return vector<int>(arr.begin() + lo, arr.begin() + lo + k);\n    }\n};',
    },
  }),
  fnProblem({
    id: 'mstack-132-pattern-check',
    title: 'Detect 132 Subsequence Pattern',
    topicId: 'monotonic-stacks',
    difficulty: 'Hard',
    description:
      'Return true if there exist indices i < j < k such that nums[i] < nums[k] < nums[j] (a 132 pattern).',
    input: 'Integer array nums.',
    output: 'Boolean.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[3,1,4,2]}',
        output: 'true',
        explanation: '[1, 4, 2] satisfies 1 < 2 < 4.',
      },
      {
        input: '{"nums":[1,2,3,4]}',
        output: 'false',
        explanation: 'Monotonic ascending has no drop.',
      },
    ],
    edgeCases: ['Need nums[i] strictly < third AND nums[j] strictly > third'],
    signature: {
      method: 'find132pattern',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'bool',
    },
    prerequisites: ['monotonic-stacks'],
    hints: [
      'Scan right-to-left keeping a decreasing stack of candidate "3" peaks and updating third ("2" = largest popped value)!',
    ],
    pattern: 'Right-to-Left Monotonic Peak + Third Tracker',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Linear reverse scan.' },
    solution: {
      python:
        'class Solution:\n    def find132pattern(self, nums: list[int]) -> bool:\n        st = []; third = float("-inf")\n        for x in reversed(nums):\n            if x < third: return True\n            while st and st[-1] < x: third = st.pop()\n            st.append(x)\n        return False',
      javascript:
        'function find132pattern(nums) {\n  const st = []; let third = -Infinity;\n  for (let i = nums.length - 1; i >= 0; i--) {\n    if (nums[i] < third) return true;\n    while (st.length && st[st.length - 1] < nums[i]) third = st.pop();\n    st.push(nums[i]);\n  }\n  return false;\n}',
      cpp: 'class Solution {\npublic:\n    bool find132pattern(vector<int>& nums) {\n        vector<int> st; long long third = LLONG_MIN;\n        for (int i = (int)nums.size() - 1; i >= 0; i--) {\n            if (nums[i] < third) return true;\n            while (!st.empty() && st.back() < nums[i]) { third = st.back(); st.pop_back(); }\n            st.push_back(nums[i]);\n        }\n        return false;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'heap-top-k-words',
    title: 'Top K Frequent Words Lexicographically',
    topicId: 'heaps',
    difficulty: 'Medium',
    description:
      'Return the k most frequent words in words ordered from highest frequency to lowest (breaking ties alphabetically ascending).',
    input: 'String array words and positive integer k.',
    output: 'Array of top k words.',
    constraints: ['0 <= k <= distinct <= 5000'],
    examples: [
      {
        input: '{"words":["i","love","algopath","i","love","coding"],"k":2}',
        output: '["i","love"]',
        explanation: 'Tie at freq 2: "i" < "love".',
      },
      {
        input: '{"words":["the","day","is","sunny","the","the","the","sunny","is","is"],"k":4}',
        output: '["the","is","sunny","day"]',
        explanation: 'Counts 4, 3, 2, 1.',
      },
    ],
    edgeCases: ['Frequency ties strictly sorted lexicographically'],
    signature: {
      method: 'topKFrequentWords',
      params: [
        { name: 'words', type: 'string[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'string[]',
    },
    prerequisites: ['heaps', 'two-sum'],
    hints: ['Count words, then sort / heap with comparator freq desc then word asc.'],
    pattern: 'Frequency-Rank Top-K Words',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Hash frequency + key comparator.',
    },
    solution: {
      python:
        'class Solution:\n    def topKFrequentWords(self, words: list[str], k: int) -> list[str]:\n        cnt = Counter(words)\n        return [w for w, _ in sorted(cnt.items(), key=lambda p: (-p[1], p[0]))[:k]]',
      javascript:
        'function topKFrequentWords(words, k) {\n  const cnt = new Map(); for (const w of words) cnt.set(w, (cnt.get(w) || 0) + 1);\n  return [...cnt.entries()].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)).slice(0, k).map((e) => e[0]);\n}',
      cpp: 'class Solution {\npublic:\n    vector<string> topKFrequentWords(vector<string>& words, int k) {\n        unordered_map<string, int> cnt; for (const auto& w : words) cnt[w]++;\n        vector<pair<int, string>> items; for (auto& [w, f] : cnt) items.push_back({f, w});\n        sort(items.begin(), items.end(), [](const auto& a, const auto& b) { return a.first != b.first ? a.first > b.first : a.second < b.second; });\n        vector<string> out; for (int i = 0; i < k; i++) out.push_back(items[i].second); return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'queue-circular-tour-stations',
    title: 'First Positive Prefix Circular Index (Deque / Prefix)',
    topicId: 'queues',
    difficulty: 'Medium',
    description:
      'Given circular difference array deltas, find the smallest starting index i such that rotating deltas to begin at i produces ALL non-negative running prefix sums, or -1 if impossible.',
    input: 'Integer array deltas.',
    output: 'Smallest valid starting index, or -1.',
    constraints: ['1 <= deltas.length <= 10^5'],
    examples: [
      {
        input: '{"deltas":[-2,-1,3,1,-1]}',
        output: '2',
        explanation: 'Starting at index 2 (delta 3) maintains non-negative tank throughout.',
      },
      { input: '{"deltas":[1,-2]}', output: '-1', explanation: 'Total sum -1 < 0.' },
    ],
    edgeCases: [
      'Empty/single element with non-negative delta -> 0',
      'Notice ties on total >= 0 still guarantee smallest index reset cleanly!',
    ],
    signature: {
      method: 'earliestValidCircleStart',
      params: [{ name: 'deltas', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['queues'],
    hints: ['Check total >= 0 and reset start = i + 1 whenever running tank < 0.'],
    pattern: 'Circular Deficit Reset Sweep',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Linear scan.' },
    solution: {
      python:
        'class Solution:\n    def earliestValidCircleStart(self, deltas: list[int]) -> int:\n        total = tank = start = 0\n        for i, d in enumerate(deltas):\n            total += d; tank += d\n            if tank < 0: start = i + 1; tank = 0\n        return start if total >= 0 else -1',
      javascript:
        'function earliestValidCircleStart(deltas) {\n  let total = 0, tank = 0, start = 0;\n  for (let i = 0; i < deltas.length; i++) { total += deltas[i]; tank += deltas[i]; if (tank < 0) { start = i + 1; tank = 0; } }\n  return total >= 0 ? start : -1;\n}',
      cpp: 'class Solution {\npublic:\n    int earliestValidCircleStart(vector<int>& deltas) {\n        long long total = 0, tank = 0; int start = 0;\n        for (int i = 0; i < (int)deltas.size(); i++) { total += deltas[i]; tank += deltas[i]; if (tank < 0) { start = i + 1; tank = 0; } }\n        return total >= 0 ? start : -1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'll-remove-duplicates-sorted',
    title: 'Deduplicate Sorted Linked List In-Place',
    topicId: 'linked-lists',
    difficulty: 'Easy',
    description:
      'Given the head of a sorted linked list, delete all duplicate nodes so every distinct value appears only once.',
    input: 'Sorted ListNode head.',
    output: 'Deduplicated ListNode head.',
    constraints: ['0 <= length <= 10^4'],
    examples: [
      {
        input: '{"head":[1,1,2,3,3]}',
        output: '[1,2,3]',
        explanation: 'Removes adjacent duplicates.',
      },
      {
        input: '{"head":[1,1,1]}',
        output: '[1]',
        explanation: 'Collapses run of identical nodes.',
      },
    ],
    edgeCases: ['Empty or single-node list'],
    signature: {
      method: 'deleteDuplicatesSorted',
      params: [{ name: 'head', type: 'ListNode' }],
      returnType: 'ListNode',
    },
    prerequisites: ['linked-lists'],
    hints: [
      'While cur and cur.next: if cur.val == cur.next.val skip cur.next = cur.next.next; else cur = cur.next.',
    ],
    pattern: 'Adjacent Link Bypass',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Single linear pass.' },
    solution: {
      python:
        'class Solution:\n    def deleteDuplicatesSorted(self, head: Optional[ListNode]) -> Optional[ListNode]:\n        cur = head\n        while cur and cur.next:\n            if cur.val == cur.next.val: cur.next = cur.next.next\n            else: cur = cur.next\n        return head',
      javascript:
        'function deleteDuplicatesSorted(head) {\n  let cur = head;\n  while (cur && cur.next) { if (cur.val === cur.next.val) cur.next = cur.next.next; else cur = cur.next; }\n  return head;\n}',
      cpp: 'class Solution {\npublic:\n    ListNode* deleteDuplicatesSorted(ListNode* head) {\n        ListNode* cur = head;\n        while (cur && cur->next) { if (cur->val == cur->next->val) cur->next = cur->next->next; else cur = cur->next; }\n        return head;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'cpp-stl-next-greater-map',
    title: 'Process STL Vector Operations & Queries',
    topicId: 'cpp-fundamentals',
    difficulty: 'Easy',
    description:
      'Given initial integer scores and target thresholds queries, return the smallest element strictly greater than q (upper_bound) for each query, or -1 if none exceeds q.',
    input: 'Integer array scores and integer array queries.',
    output: 'Array of strict upper-bound values or -1.',
    constraints: ['0 <= scores.length, queries.length <= 50,000'],
    examples: [
      {
        input: '{"scores":[5,1,9,3],"queries":[0,3,9]}',
        output: '[1,5,-1]',
        explanation: 'Strictly > 0 is 1; strictly > 3 is 5; nothing > 9.',
      },
      {
        input: '{"scores":[],"queries":[5]}',
        output: '[-1]',
        explanation: 'Empty input yields -1.',
      },
    ],
    edgeCases: ['Strictly greater uses std::upper_bound (not lower_bound!)'],
    signature: {
      method: 'strictlyNextGreater',
      params: [
        { name: 'scores', type: 'int[]' },
        { name: 'queries', type: 'int[]' },
      ],
      returnType: 'int[]',
    },
    prerequisites: ['cpp-fundamentals'],
    hints: [
      'Sort scores ascending first; call upper_bound(begin, end, q) and check it == end() before dereferencing.',
    ],
    pattern: 'STL sort + upper_bound',
    complexity: {
      time: 'O((n + q) log n)',
      space: 'O(1) extra',
      explanation: 'O(n log n) sort then O(log n) upper_bound.',
    },
    solution: {
      python:
        'class Solution:\n    def strictlyNextGreater(self, scores: list[int], queries: list[int]) -> list[int]:\n        s = sorted(scores)\n        return [s[i] if (i := bisect.bisect_right(s, q)) < len(s) else -1 for q in queries]',
      javascript:
        'function strictlyNextGreater(scores, queries) {\n  const s = [...scores].sort((a, b) => a - b);\n  return queries.map((q) => {\n    let l = 0, r = s.length; while (l < r) { const m = (l + r) >> 1; if (s[m] > q) r = m; else l = m + 1; }\n    return l < s.length ? s[l] : -1;\n  });\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> strictlyNextGreater(vector<int>& scores, vector<int>& queries) {\n        sort(scores.begin(), scores.end());\n        vector<int> out; out.reserve(queries.size());\n        for (int q : queries) { auto it = upper_bound(scores.begin(), scores.end(), q); out.push_back(it == scores.end() ? -1 : *it); }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'comp-gcd-array',
    title: 'GCD Across Whole Array',
    topicId: 'complexity',
    difficulty: 'Easy',
    description:
      'Return the greatest common divisor of all integers in non-empty positive array nums in O(n + log(max)) time.',
    input: 'Non-empty positive integer array nums.',
    output: 'Array GCD integer.',
    constraints: ['1 <= nums.length <= 10^5'],
    examples: [
      { input: '{"nums":[12,18,24]}', output: '6', explanation: 'gcd(gcd(12,18), 24) = 6.' },
      {
        input: '{"nums":[7,10]}',
        output: '1',
        explanation: 'Coprime pair drops to 1 immediately.',
      },
    ],
    edgeCases: ['Early exit when running gcd reaches 1 avoids extra steps across remaining items!'],
    signature: { method: 'arrayGcd', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    prerequisites: ['complexity'],
    hints: ['Fold g = std::gcd(g, x) returning 1 early if g == 1.'],
    pattern: 'Early-Exit Euclidean Folding',
    complexity: {
      time: 'O(n + log(min))',
      space: 'O(1)',
      explanation: 'Running GCD can halve at most log(nums[0]) times across the entire array.',
    },
    solution: {
      python:
        'class Solution:\n    def arrayGcd(self, nums: list[int]) -> int:\n        g = nums[0]\n        for x in nums[1:]:\n            g = math.gcd(g, x)\n            if g == 1: return 1\n        return g',
      javascript:
        'function arrayGcd(nums) {\n  const gcd = (a, b) => { while (b) { const t = a % b; a = b; b = t; } return a; };\n  let g = nums[0];\n  for (let i = 1; i < nums.length && g > 1; i++) g = gcd(g, nums[i]);\n  return g;\n}',
      cpp: 'class Solution {\npublic:\n    int arrayGcd(vector<int>& nums) {\n        int g = nums[0];\n        for (size_t i = 1; i < nums.size() && g > 1; i++) g = std::gcd(g, nums[i]);\n        return g;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'basics-sum-even-values',
    title: 'Sum Strictly Even Integers',
    topicId: 'programming-basics',
    difficulty: 'Starter',
    description:
      'Given integer array values (possibly negative or zero), return the 64-bit sum of all even integers in values.',
    input: 'Integer array values.',
    output: '64-bit sum of even elements.',
    constraints: ['0 <= values.length <= 10^5'],
    examples: [
      { input: '{"values":[1,2,3,4,-6]}', output: '0', explanation: '2 + 4 + (-6) = 0.' },
      { input: '{"values":[1,3,5]}', output: '0', explanation: 'No even values.' },
    ],
    edgeCases: ['Negative even integers have x % 2 == 0 AND (x & 1) == 0'],
    signature: {
      method: 'sumEvenValues',
      params: [{ name: 'values', type: 'int[]' }],
      returnType: 'long',
    },
    prerequisites: ['programming-basics'],
    hints: ['Check (x % 2 == 0) in a single loop with 64-bit accumulator.'],
    pattern: 'Parity Filter Accumulation',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Linear pass.' },
    solution: {
      python:
        'class Solution:\n    def sumEvenValues(self, values: list[int]) -> int:\n        return sum(x for x in values if x % 2 == 0)',
      javascript:
        'function sumEvenValues(values) {\n  let s = 0; for (const x of values) if ((x & 1) === 0) s += x; return s;\n}',
      cpp: 'class Solution {\npublic:\n    long long sumEvenValues(vector<int>& values) {\n        long long s = 0; for (int x : values) if ((x & 1) == 0) s += x; return s;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'rec-tribonacci-memo',
    title: 'Count Ways to Climb With 1, 2, or 3 Steps',
    topicId: 'recursion',
    difficulty: 'Easy',
    description:
      'Starting at step 0, each move climbs 1, 2, or 3 stairs. Compute the number of ways to reach step n modulo 10^9 + 7.',
    input: 'Non-negative integer n.',
    output: 'Way count mod 10^9 + 7.',
    constraints: ['0 <= n <= 10^5'],
    examples: [
      {
        input: '{"n":4}',
        output: '7',
        explanation: 'Ways(0)=1, Ways(1)=1, Ways(2)=2, Ways(3)=4, Ways(4)=1+2+4=7.',
      },
      { input: '{"n":0}', output: '1', explanation: 'One empty stay-at-0 path.' },
    ],
    edgeCases: ['Base case n == 0 returns 1'],
    signature: {
      method: 'tripleStepWays',
      params: [{ name: 'n', type: 'int' }],
      returnType: 'int',
    },
    prerequisites: ['recursion'],
    hints: [
      'Base array [1, 1, 2]; advance rolling sum modulo 10^9+7 cleanly avoiding exponential 3^n recursion!',
    ],
    pattern: 'Memoized / Iterative 3-Step Recurrence',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Linear rolling state.' },
    solution: {
      python:
        'class Solution:\n    def tripleStepWays(self, n: int) -> int:\n        if n == 0: return 1\n        if n == 1: return 1\n        if n == 2: return 2\n        MOD = 10**9 + 7; a, b, c = 1, 1, 2\n        for _ in range(3, n + 1): a, b, c = b, c, (a + b + c) % MOD\n        return c',
      javascript:
        'function tripleStepWays(n) {\n  if (n <= 1) return 1; if (n === 2) return 2;\n  const MOD = 1000000007; let a = 1, b = 1, c = 2;\n  for (let i = 3; i <= n; i++) { const d = ((a + b) % MOD + c) % MOD; a = b; b = c; c = d; }\n  return c;\n}',
      cpp: 'class Solution {\npublic:\n    int tripleStepWays(int n) {\n        if (n <= 1) return 1; if (n == 2) return 2;\n        const long long MOD = 1000000007; long long a = 1, b = 1, c = 2;\n        for (int i = 3; i <= n; i++) { long long d = (a + b + c) % MOD; a = b; b = c; c = d; }\n        return (int)c;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'lsearch-find-duplicate-cycle',
    title: 'Find Single Repeated Value in 1..N (Cycle Find)',
    topicId: 'linear-search',
    difficulty: 'Medium',
    description:
      'Array nums has length n + 1 containing integers from [1, n] inclusive with exactly one number repeated (>= 2 times). Find that repeated number in O(n) time and O(1) space without modifying nums.',
    input: 'Integer array nums of length n + 1.',
    output: 'Duplicated integer.',
    constraints: ['2 <= nums.length <= 10^5', '1 <= nums[i] <= nums.length - 1'],
    examples: [
      {
        input: '{"nums":[1,3,4,2,2]}',
        output: '2',
        explanation: 'Floyd tortoise-hare finds cycle entrance 2.',
      },
      {
        input: '{"nums":[3,1,3,4,2]}',
        output: '3',
        explanation: 'Works even when value repeats multiple times.',
      },
    ],
    edgeCases: ['Repeated more than twice (so sum formula fails — cycle detection always works!)'],
    signature: {
      method: 'findDuplicateCycle',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['linear-search', 'linked-lists'],
    hints: [
      'Follow i -> nums[i] as a functional linked list starting at 0 using Floyd tortoise-hare cycle entry finding!',
    ],
    pattern: "Floyd's Functional-Graph Cycle Entrance",
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Read-only constant-memory cycle detection.',
    },
    solution: {
      python:
        'class Solution:\n    def findDuplicateCycle(self, nums: list[int]) -> int:\n        slow = nums[0]; fast = nums[nums[0]]\n        while slow != fast: slow = nums[slow]; fast = nums[nums[fast]]\n        slow = 0\n        while slow != fast: slow = nums[slow]; fast = nums[fast]\n        return slow',
      javascript:
        'function findDuplicateCycle(nums) {\n  let slow = nums[0], fast = nums[nums[0]];\n  while (slow !== fast) { slow = nums[slow]; fast = nums[nums[fast]]; }\n  slow = 0;\n  while (slow !== fast) { slow = nums[slow]; fast = nums[fast]; }\n  return slow;\n}',
      cpp: 'class Solution {\npublic:\n    int findDuplicateCycle(vector<int>& nums) {\n        int slow = nums[0], fast = nums[nums[0]];\n        while (slow != fast) { slow = nums[slow]; fast = nums[nums[fast]]; }\n        slow = 0;\n        while (slow != fast) { slow = nums[slow]; fast = nums[fast]; }\n        return slow;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'trie-search-suggestions',
    title: 'Top 3 Lexicographical Product Suggestions',
    topicId: 'tries',
    difficulty: 'Medium',
    description:
      'Given sorted/unsorted product names products and string searchWord, after each typed prefix searchWord[0..i] return up to 3 lexicographically smallest matching products.',
    input: 'String array products and searchWord string.',
    output: '2D array of up to 3 suggestions per typed character.',
    constraints: ['0 <= products.length <= 5000', '0 <= searchWord.length <= 500'],
    examples: [
      {
        input:
          '{"products":["mobile","mouse","moneypot","monitor","mousepad"],"searchWord":"mouse"}',
        output:
          '[["mobile","moneypot","monitor"],["mobile","moneypot","monitor"],["mouse","mousepad"],["mouse","mousepad"],["mouse","mousepad"]]',
        explanation: 'Prefix narrows alphabetically sorted candidates.',
      },
      {
        input: '{"products":["havana"],"searchWord":"tatiana"}',
        output: '[[],[],[],[],[],[],[]]',
        explanation: 'No matches.',
      },
    ],
    edgeCases: [
      'Unsorted products input sorted lexicographically first',
      'Empty searchWord returns []',
    ],
    signature: {
      method: 'suggestedProducts',
      params: [
        { name: 'products', type: 'string[]' },
        { name: 'searchWord', type: 'string' },
      ],
      returnType: 'string[][]',
    },
    prerequisites: ['tries', 'binary-search'],
    hints: [
      'Sort products alphabetically once, then narrow range [l, r] (or lower_bound prefix) checking at most first 3 matches!',
    ],
    pattern: 'Sorted Prefix-Bound Autocomplete',
    complexity: {
      time: 'O(N log N + L log N)',
      space: 'O(N)',
      explanation: 'Maintains matching slice across prefix characters.',
    },
    solution: {
      python:
        'class Solution:\n    def suggestedProducts(self, products: list[str], searchWord: str) -> list[list[str]]:\n        p = sorted(products); l, r = 0, len(p) - 1; out = []\n        for i, ch in enumerate(searchWord):\n            while l <= r and (len(p[l]) <= i or p[l][i] != ch): l += 1\n            while l <= r and (len(p[r]) <= i or p[r][i] != ch): r -= 1\n            out.append(p[l:min(l + 3, r + 1)] if l <= r else [])\n        return out',
      javascript:
        'function suggestedProducts(products, searchWord) {\n  const p = [...products].sort(); let l = 0, r = p.length - 1; const out = [];\n  for (let i = 0; i < searchWord.length; i++) {\n    const ch = searchWord[i];\n    while (l <= r && (p[l].length <= i || p[l][i] !== ch)) l++;\n    while (l <= r && (p[r].length <= i || p[r][i] !== ch)) r--;\n    out.push(l <= r ? p.slice(l, Math.min(l + 3, r + 1)) : []);\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<vector<string>> suggestedProducts(vector<string>& products, string searchWord) {\n        sort(products.begin(), products.end());\n        int l = 0, r = (int)products.size() - 1; vector<vector<string>> out;\n        for (int i = 0; i < (int)searchWord.size(); i++) {\n            char ch = searchWord[i];\n            while (l <= r && ((int)products[l].size() <= i || products[l][i] != ch)) l++;\n            while (l <= r && ((int)products[r].size() <= i || products[r][i] != ch)) r--;\n            vector<string> top;\n            for (int k = l; k <= min(l + 2, r); k++) top.push_back(products[k]);\n            out.push_back(move(top));\n        }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'sp-swim-rising-water',
    title: 'Swim in Rising Water (Min Threshold Grid Path)',
    topicId: 'shortest-paths',
    difficulty: 'Hard',
    description:
      'In an n x n elevation grid where grid[r][c] is the water level needed to enter cell (r, c), find the minimum water level t needed to swim 4-directionally from (0, 0) to (n-1, n-1).',
    input: 'Square 2D matrix grid.',
    output: 'Minimum threshold elevation integer.',
    constraints: ['1 <= n <= 100'],
    examples: [
      {
        input: '{"grid":[[0,2],[1,3]]}',
        output: '3',
        explanation: 'Wait until t = 3 to enter (1, 1).',
      },
      {
        input:
          '{"grid":[[0,1,2,3,4],[24,23,22,21,5],[12,13,14,15,16],[11,17,18,19,20],[10,9,8,7,6]]}',
        output: '16',
        explanation: 'Snake route tops out at 16.',
      },
    ],
    edgeCases: ['1x1 grid returns grid[0][0]'],
    signature: {
      method: 'swimInWater',
      params: [{ name: 'grid', type: 'int[][]' }],
      returnType: 'int',
    },
    prerequisites: ['shortest-paths'],
    hints: [
      'Run Dijkstra tracking max elevation along path max(d, grid[nr][nc]) starting from grid[0][0]!',
    ],
    pattern: 'Minimax Elevation Dijkstra Grid',
    complexity: {
      time: 'O(n^2 log n)',
      space: 'O(n^2)',
      explanation: 'Priority queue relaxes minimum peak path first.',
    },
    solution: {
      python:
        'class Solution:\n    def swimInWater(self, grid: list[list[int]]) -> int:\n        n = len(grid); seen = [[False] * n for _ in range(n)]\n        pq = [(grid[0][0], 0, 0)]; seen[0][0] = True\n        while pq:\n            t, r, c = heapq.heappop(pq)\n            if r == n - 1 and c == n - 1: return t\n            for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):\n                nr, nc = r + dr, c + dc\n                if 0 <= nr < n and 0 <= nc < n and not seen[nr][nc]:\n                    seen[nr][nc] = True; heapq.heappush(pq, (max(t, grid[nr][nc]), nr, nc))\n        return 0',
      javascript:
        'function swimInWater(grid) {\n  const n = grid.length, seen = Array.from({ length: n }, () => new Uint8Array(n));\n  const pq = [[grid[0][0], 0, 0]]; seen[0][0] = 1;\n  while (pq.length) {\n    let bi = 0; for (let i = 1; i < pq.length; i++) if (pq[i][0] < pq[bi][0]) bi = i;\n    const [t, r, c] = pq.splice(bi, 1)[0];\n    if (r === n - 1 && c === n - 1) return t;\n    for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) {\n      const nr = r + dr, nc = c + dc;\n      if (nr >= 0 && nr < n && nc >= 0 && nc < n && !seen[nr][nc]) { seen[nr][nc] = 1; pq.push([Math.max(t, grid[nr][nc]), nr, nc]); }\n    }\n  }\n  return 0;\n}',
      cpp: 'class Solution {\npublic:\n    int swimInWater(vector<vector<int>>& grid) {\n        int n = (int)grid.size(); vector<vector<char>> seen(n, vector<char>(n, 0));\n        using T = tuple<int, int, int>; priority_queue<T, vector<T>, greater<T>> pq;\n        pq.push({grid[0][0], 0, 0}); seen[0][0] = 1; const int dr[4] = {1,-1,0,0}, dc[4] = {0,0,1,-1};\n        while (!pq.empty()) {\n            auto [t, r, c] = pq.top(); pq.pop(); if (r == n - 1 && c == n - 1) return t;\n            for (int k = 0; k < 4; k++) { int nr = r + dr[k], nc = c + dc[k]; if (nr >= 0 && nr < n && nc >= 0 && nc < n && !seen[nr][nc]) { seen[nr][nc] = 1; pq.push({max(t, grid[nr][nc]), nr, nc}); } }\n        }\n        return 0;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'uf-num-operations-connect',
    title: 'Minimum Edge Rewires to Connect Network',
    topicId: 'union-find',
    difficulty: 'Medium',
    description:
      'There are n workstations 0..n-1 with existing cables [u, v]. You can unplug ANY redundant cable between already-connected groups and reconnect two disconnected computers. Return the minimum number of operations needed to make all n workstations connected, or -1 if total cables < n - 1.',
    input: 'Integer n and undirected edge array connections.',
    output: 'Minimum rewire operations or -1.',
    constraints: ['1 <= n <= 10^5'],
    examples: [
      {
        input: '{"n":4,"connections":[[0,1],[0,2],[1,2]]}',
        output: '1',
        explanation: 'Redundant cable frees up to connect station 3.',
      },
      {
        input: '{"n":6,"connections":[[0,1],[0,2],[0,3],[1,2]]}',
        output: '-1',
        explanation: '4 cables cannot connect 6 stations (need >= 5).',
      },
    ],
    edgeCases: [
      'Zero rewires if already 1 component',
      'Answer equals components - 1 whenever connections.length >= n - 1!',
    ],
    signature: {
      method: 'makeNetworkConnected',
      params: [
        { name: 'n', type: 'int' },
        { name: 'connections', type: 'int[][]' },
      ],
      returnType: 'int',
    },
    prerequisites: ['union-find'],
    hints: [
      'Check connections.size() < n - 1 -> return -1.',
      'Otherwise count connected components via DSU; return components - 1!',
    ],
    pattern: 'Spanning Tree Component Deficit Count',
    complexity: { time: 'O(n + m alpha(n))', space: 'O(n)', explanation: 'Single DSU pass.' },
    solution: {
      python:
        'class Solution:\n    def makeNetworkConnected(self, n: int, connections: list[list[int]]) -> int:\n        if len(connections) < n - 1: return -1\n        p = list(range(n)); comp = n\n        def find(x): \n            while p[x] != x: p[x] = p[p[x]]; x = p[x]\n            return x\n        for u, v in connections:\n            ru, rv = find(u), find(v)\n            if ru != rv: p[rv] = ru; comp -= 1\n        return comp - 1',
      javascript:
        'function makeNetworkConnected(n, connections) {\n  if (connections.length < n - 1) return -1;\n  const p = Array.from({ length: n }, (_, i) => i); let comp = n;\n  const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));\n  for (const [u, v] of connections) { const ru = find(u), rv = find(v); if (ru !== rv) { p[rv] = ru; comp--; } }\n  return comp - 1;\n}',
      cpp: 'class Solution {\npublic:\n    int makeNetworkConnected(int n, vector<vector<int>>& connections) {\n        if ((int)connections.size() < n - 1) return -1;\n        vector<int> p(n); iota(p.begin(), p.end(), 0); int comp = n;\n        function<int(int)> find = [&](int x) -> int { return p[x] == x ? x : (p[x] = find(p[x])); };\n        for (const auto& c : connections) { int ru = find(c[0]), rv = find(c[1]); if (ru != rv) { p[rv] = ru; comp--; } }\n        return comp - 1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'rt-range-freq-value-queries',
    title: 'Offline/Online Range Frequency Queries',
    topicId: 'range-trees',
    difficulty: 'Medium',
    description:
      'Given array arr and queries [left, right, value], return for each query how many times value appears in arr[left..right] using sorted index buckets + lower/upper bound.',
    input: 'Array arr and queries ([left, right, value]).',
    output: 'Array of frequency counts.',
    constraints: ['0 <= arr.length, queries.length <= 50,000'],
    examples: [
      {
        input: '{"arr":[12,33,4,56,22,2,34,33,22,12,34,56],"queries":[[1,2,4],[0,11,33]]}',
        output: '[1,2]',
        explanation: 'Index list binary search gives O(log n) per query.',
      },
      {
        input: '{"arr":[1,1,1],"queries":[[0,2,9]]}',
        output: '[0]',
        explanation: 'Absent value returns 0.',
      },
    ],
    edgeCases: ['Value absent from arr returns 0'],
    signature: {
      method: 'rangeFrequencyQueries',
      params: [
        { name: 'arr', type: 'int[]' },
        { name: 'queries', type: 'int[][]' },
      ],
      returnType: 'int[]',
    },
    prerequisites: ['range-trees', 'binary-search'],
    hints: [
      'Store sorted occurrence indices pos[val] for each distinct value.',
      'Answer is upper_bound(pos[v], right) - lower_bound(pos[v], left).',
    ],
    pattern: 'Value-Indexed Binary Search Buckets',
    complexity: {
      time: 'O(n + q log n)',
      space: 'O(n)',
      explanation: 'Linear build + logarithmic query.',
    },
    solution: {
      python:
        'class Solution:\n    def rangeFrequencyQueries(self, arr: list[int], queries: list[list[int]]) -> list[int]:\n        pos = defaultdict(list)\n        for i, v in enumerate(arr): pos[v].append(i)\n        return [bisect.bisect_right(pos[v], r) - bisect.bisect_left(pos[v], l) if v in pos else 0 for l, r, v in queries]',
      javascript:
        'function rangeFrequencyQueries(arr, queries) {\n  const pos = new Map();\n  for (let i = 0; i < arr.length; i++) { if (!pos.has(arr[i])) pos.set(arr[i], []); pos.get(arr[i]).push(i); }\n  const lb = (a, x) => { let l = 0, r = a.length; while (l < r) { const m = (l + r) >> 1; if (a[m] >= x) r = m; else l = m + 1; } return l; };\n  const ub = (a, x) => { let l = 0, r = a.length; while (l < r) { const m = (l + r) >> 1; if (a[m] > x) r = m; else l = m + 1; } return l; };\n  return queries.map(([l, r, v]) => { const a = pos.get(v); return a ? ub(a, r) - lb(a, l) : 0; });\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> rangeFrequencyQueries(vector<int>& arr, vector<vector<int>>& queries) {\n        unordered_map<int, vector<int>> pos;\n        for (int i = 0; i < (int)arr.size(); i++) pos[arr[i]].push_back(i);\n        vector<int> out; out.reserve(queries.size());\n        for (const auto& q : queries) {\n            auto it = pos.find(q[2]);\n            if (it == pos.end()) { out.push_back(0); continue; }\n            const auto& v = it->second;\n            out.push_back((int)(upper_bound(v.begin(), v.end(), q[1]) - lower_bound(v.begin(), v.end(), q[0])));\n        }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'str-longest-dup-sub-check',
    title: 'Exists Repeated Length-K Substring (Rolling Hash)',
    topicId: 'advanced-strings',
    difficulty: 'Medium',
    description:
      'Given lowercase string s and positive integer k, return true if ANY substring of length k appears at least twice (overlapping occurrences allowed) using O(n) double/64-bit polynomial rolling hash + set.',
    input: 'Lowercase string s and positive integer k.',
    output: 'Boolean.',
    constraints: ['0 <= s.length <= 10^5', '1 <= k <= 10^5'],
    examples: [
      {
        input: '{"s":"banana","k":3}',
        output: 'true',
        explanation: '"ana" appears at indices 1 and 3.',
      },
      { input: '{"s":"abcdef","k":2}', output: 'false', explanation: 'All 2-grams distinct.' },
    ],
    edgeCases: ['k > s.length returns false'],
    signature: {
      method: 'hasRepeatedLengthK',
      params: [
        { name: 's', type: 'string' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'bool',
    },
    prerequisites: ['advanced-strings'],
    hints: [
      'Compute rolling 64-bit base^k mod M1 and M2 pair (or substring set for small k) comparing hashes cleanly.',
    ],
    pattern: 'Polynomial Rolling Hash Duplicate Check',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Double mod hash avoids birthday collisions cleanly.',
    },
    solution: {
      python:
        'class Solution:\n    def hasRepeatedLengthK(self, s: str, k: int) -> bool:\n        if k > len(s): return False\n        M1, M2 = 10**9 + 7, 10**9 + 9; B1, B2 = 131, 137\n        h1 = h2 = 0; p1 = pow(B1, k, M1); p2 = pow(B2, k, M2); seen = set()\n        for i, ch in enumerate(s):\n            v = ord(ch)\n            h1 = (h1 * B1 + v) % M1; h2 = (h2 * B2 + v) % M2\n            if i >= k:\n                ov = ord(s[i - k])\n                h1 = (h1 - ov * p1) % M1; h2 = (h2 - ov * p2) % M2\n            if i >= k - 1:\n                key = (h1, h2)\n                if key in seen: return True\n                seen.add(key)\n        return False',
      javascript:
        'function hasRepeatedLengthK(s, k) {\n  if (k > s.length) return false;\n  const M1 = 1000000007n, M2 = 1000000009n, B1 = 131n, B2 = 137n;\n  let p1 = 1n, p2 = 1n;\n  for (let i = 0; i < k; i++) { p1 = (p1 * B1) % M1; p2 = (p2 * B2) % M2; }\n  let h1 = 0n, h2 = 0n; const seen = new Set();\n  for (let i = 0; i < s.length; i++) {\n    const v = BigInt(s.charCodeAt(i));\n    h1 = (h1 * B1 + v) % M1; h2 = (h2 * B2 + v) % M2;\n    if (i >= k) { const ov = BigInt(s.charCodeAt(i - k)); h1 = (h1 - (ov * p1) % M1 + M1) % M1; h2 = (h2 - (ov * p2) % M2 + M2) % M2; }\n    if (i >= k - 1) { const key = (h1 << 32n) | h2; if (seen.has(key)) return true; seen.add(key); }\n  }\n  return false;\n}',
      cpp: 'class Solution {\npublic:\n    bool hasRepeatedLengthK(string s, int k) {\n        if (k > (int)s.size()) return false;\n        const long long M1 = 1000000007LL, M2 = 1000000009LL, B1 = 131, B2 = 137;\n        long long p1 = 1, p2 = 1;\n        for (int i = 0; i < k; i++) { p1 = (p1 * B1) % M1; p2 = (p2 * B2) % M2; }\n        long long h1 = 0, h2 = 0; unordered_set<unsigned long long> seen;\n        for (int i = 0; i < (int)s.size(); i++) {\n            h1 = (h1 * B1 + (unsigned char)s[i]) % M1;\n            h2 = (h2 * B2 + (unsigned char)s[i]) % M2;\n            if (i >= k) {\n                long long ov = (unsigned char)s[i - k];\n                h1 = (h1 - (ov * p1) % M1 + M1) % M1;\n                h2 = (h2 - (ov * p2) % M2 + M2) % M2;\n            }\n            if (i >= k - 1) {\n                unsigned long long key = (static_cast<unsigned long long>(h1) << 32) | static_cast<unsigned long long>(h2);\n                if (!seen.insert(key).second) return true;\n            }\n        }\n        return false;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'interview-median-stream-sliding',
    title: 'Design Stack Supporting Push, Pop & O(1) Min',
    topicId: 'interview-patterns',
    difficulty: 'Medium',
    description:
      'Simulate a MinStack processing ops: ["push", val], ["pop"], ["min"] returning all "min" query outputs in O(1) per operation.',
    input: '2D string array ops.',
    output: 'Array of integer responses for every "min" query.',
    constraints: ['0 <= ops.length <= 50,000'],
    examples: [
      {
        input: '{"ops":[["push",-2],["push",0],["push",-3],["min"],["pop"],["min"]]}',
        output: '[-3,-2]',
        explanation: 'Tracks cumulative prefix minimum on paired stack.',
      },
      { input: '{"ops":[["push",5],["min"]]}', output: '[5]', explanation: 'Single push query.' },
    ],
    edgeCases: [
      'Store pairs (val, minSoFar) or auxiliary monotonic stack handling duplicate minimums',
    ],
    signature: {
      method: 'simulateMinStack',
      params: [{ name: 'ops', type: 'string[][]' }],
      returnType: 'int[]',
    },
    prerequisites: ['interview-patterns', 'stacks'],
    hints: [
      'Each stack frame keeps (value, min(value, stack.back().second)) so pops restore prior min automatically!',
    ],
    pattern: 'Augmented Stack Invariant',
    complexity: { time: 'O(q)', space: 'O(q)', explanation: 'True O(1) worst-case per operation.' },
    solution: {
      python:
        'class Solution:\n    def simulateMinStack(self, ops: list[list]) -> list[int]:\n        st = []; out = []\n        for op in ops:\n            if op[0] == "push":\n                v = int(op[1]); mn = v if not st or v < st[-1][1] else st[-1][1]; st.append((v, mn))\n            elif op[0] == "pop":\n                if st: st.pop()\n            else:\n                out.append(st[-1][1])\n        return out',
      javascript:
        'function simulateMinStack(ops) {\n  const st = [], out = [];\n  for (const op of ops) {\n    if (op[0] === "push") { const v = Number(op[1]); st.push([v, st.length ? Math.min(v, st[st.length - 1][1]) : v]); }\n    else if (op[0] === "pop") st.pop();\n    else out.push(st[st.length - 1][1]);\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> simulateMinStack(vector<vector<string>>& ops) {\n        vector<pair<int, int>> st; vector<int> out;\n        for (const auto& op : ops) {\n            if (op[0] == "push") { int v = stoi(op[1]); st.push_back({v, st.empty() ? v : min(v, st.back().second)}); }\n            else if (op[0] == "pop") { if (!st.empty()) st.pop_back(); }\n            else out.push_back(st.back().second);\n        }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'interview-lfu-simulation',
    title: 'Simulate O(1) LFU (Least Frequently Used) Cache',
    topicId: 'interview-patterns',
    difficulty: 'Hard',
    description:
      'Simulate an LFU cache of capacity cap >= 0 with operations ["put", key, val] and ["get", key]. Evict least frequent key (breaking ties by least recently used!) when full.',
    input: 'Integer cap and 2D string ops.',
    output: 'Array of integer answers for each "get" query.',
    constraints: ['0 <= cap <= 10^4', '0 <= ops.length <= 20,000'],
    examples: [
      {
        input:
          '{"cap":2,"ops":[["put",1,1],["put",2,2],["get",1],["put",3,3],["get",2],["get",3],["put",4,4],["get",1],["get",3],["get",4]]}',
        output: '[1,-1,3,-1,3,4]',
        explanation: 'Key 1 gets bumped to freq 2 before key 3 evicts freq 1 key 2.',
      },
      {
        input: '{"cap":0,"ops":[["put",1,1],["get",1]]}',
        output: '[-1]',
        explanation: 'Zero capacity accepts nothing.',
      },
    ],
    edgeCases: ['Capacity 0 returns -1 for every get cleanly without crashing'],
    signature: {
      method: 'simulateLFU',
      params: [
        { name: 'cap', type: 'int' },
        { name: 'ops', type: 'string[][]' },
      ],
      returnType: 'int[]',
    },
    prerequisites: ['interview-patterns', 'linked-lists'],
    hints: ['Keep key->{val, freq, iter} and freq->OrderedList[key] + minFreq counter!'],
    pattern: 'Frequency-Bucketed Doubly Linked Lists',
    complexity: {
      time: 'O(q)',
      space: 'O(cap)',
      explanation: 'O(1) frequency promotion and eviction.',
    },
    solution: {
      python:
        'class Solution:\n    def simulateLFU(self, cap: int, ops: list[list]) -> list[int]:\n        from collections import OrderedDict\n        kv = {}; kf = {}; fb = defaultdict(OrderedDict); minf = 0; out = []\n        def touch(k):\n            nonlocal minf\n            f = kf[k]; del fb[f][k]\n            if f == minf and not fb[f]: minf += 1\n            kf[k] = f + 1; fb[f + 1][k] = None\n        for op in ops:\n            k = int(op[1])\n            if op[0] == "get":\n                if k not in kv: out.append(-1)\n                else: touch(k); out.append(kv[k])\n            elif cap > 0:\n                v = int(op[2])\n                if k in kv: kv[k] = v; touch(k)\n                else:\n                    if len(kv) == cap:\n                        ev, _ = fb[minf].popitem(last=False); del kv[ev]; del kf[ev]\n                    kv[k] = v; kf[k] = 1; fb[1][k] = None; minf = 1\n        return out',
      javascript:
        'function simulateLFU(cap, ops) {\n  const kv = new Map(), kf = new Map(), fb = new Map(); let minf = 0; const out = [];\n  const touch = (k) => {\n    const f = kf.get(k); fb.get(f).delete(k);\n    if (f === minf && fb.get(f).size === 0) minf++;\n    kf.set(k, f + 1); if (!fb.has(f + 1)) fb.set(f + 1, new Set()); fb.get(f + 1).add(k);\n  };\n  for (const op of ops) {\n    const k = Number(op[1]);\n    if (op[0] === "get") { if (!kv.has(k)) out.push(-1); else { touch(k); out.push(kv.get(k)); } }\n    else if (cap > 0) {\n      const v = Number(op[2]);\n      if (kv.has(k)) { kv.set(k, v); touch(k); }\n      else {\n        if (kv.size === cap) { const ev = fb.get(minf).values().next().value; fb.get(minf).delete(ev); kv.delete(ev); kf.delete(ev); }\n        kv.set(k, v); kf.set(k, 1); if (!fb.has(1)) fb.set(1, new Set()); fb.get(1).add(k); minf = 1;\n      }\n    }\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> simulateLFU(int cap, vector<vector<string>>& ops) {\n        unordered_map<int, pair<int, int>> kvf;\n        unordered_map<int, list<int>::iterator> pos;\n        unordered_map<int, list<int>> fb;\n        int minf = 0; vector<int> out;\n        auto touch = [&](int k) {\n            int f = kvf[k].second;\n            fb[f].erase(pos[k]);\n            if (f == minf && fb[f].empty()) minf++;\n            kvf[k].second = f + 1;\n            fb[f + 1].push_front(k);\n            pos[k] = fb[f + 1].begin();\n        };\n        for (const auto& op : ops) {\n            int k = stoi(op[1]);\n            if (op[0] == "get") { if (!kvf.count(k)) out.push_back(-1); else { touch(k); out.push_back(kvf[k].first); } }\n            else if (cap > 0) {\n                int v = stoi(op[2]);\n                if (kvf.count(k)) { kvf[k].first = v; touch(k); }\n                else {\n                    if ((int)kvf.size() == cap) { int ev = fb[minf].back(); fb[minf].pop_back(); kvf.erase(ev); pos.erase(ev); }\n                    kvf[k] = {v, 1}; fb[1].push_front(k); pos[k] = fb[1].begin(); minf = 1;\n                }\n            }\n        }\n        return out;\n    }\n};',
    },
  }),
  stdioProblem({
    id: 'oa-stdio-interval-overlap-max',
    title: 'OA Peak Concurrent Users Sweep (Stdio)',
    topicId: 'oa-readiness',
    difficulty: 'Medium',
    description:
      'Read integer n followed by n active user sessions [loginTime, logoutTime] (half-open [login, logout), so logout at t does not overlap login at t). Print the maximum number of simultaneous users online.',
    input: 'Line 1: n. Next n lines: login logout.',
    output: 'Maximum concurrent session count.',
    constraints: ['0 <= n <= 10^5', '0 <= login <= logout <= 10^9'],
    examples: [
      {
        input: '3\n1 5\n2 6\n5 8\n',
        output: '2',
        explanation: 'At t=5 session 1 logs out before session 3 logs in.',
      },
      { input: '0\n', output: '0', explanation: 'No sessions.' },
    ],
    edgeCases: [
      'Break sweep timestamp ties with (-1) logout BEFORE (+1) login!',
      'Zero sessions prints 0',
    ],
    prerequisites: ['oa-readiness', 'sorting'],
    hints: [
      'Push (login, +1) and (logout, -1) into events array, sort ascending (-1 < +1 on ties), and track max prefix.',
    ],
    pattern: 'Stdio Sweep-Line Event Counter',
    complexity: { time: 'O(n log n)', space: 'O(n)', explanation: 'Sorting 2n events dominates.' },
    solution: {
      python:
        'import sys\nd = sys.stdin.read().split()\nn = int(d[0]) if d else 0\nev = []\nfor i in range(n): ev.append((int(d[1 + 2*i]), 1)); ev.append((int(d[2 + 2*i]), -1))\nev.sort()\ncur = best = 0\nfor _, delta in ev: cur += delta; best = max(best, cur)\nprint(best)',
      javascript:
        'const fs = require("fs");\nconst d = fs.readFileSync(0, "utf8").trim().split(/\\s+/).filter(Boolean);\nconst n = d.length ? Number(d[0]) : 0;\nconst ev = [];\nfor (let i = 0; i < n; i++) ev.push([Number(d[1 + 2*i]), 1], [Number(d[2 + 2*i]), -1]);\nev.sort((a, b) => a[0] - b[0] || a[1] - b[1]);\nlet cur = 0, best = 0;\nfor (const [, dl] of ev) { cur += dl; if (cur > best) best = cur; }\nconsole.log(best);',
      cpp: '#include <algorithm>\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n; if (!(cin >> n)) return 0;\n    vector<pair<int, int>> ev; ev.reserve(2 * n);\n    for (int i = 0; i < n; i++) { int a, b; cin >> a >> b; ev.push_back({a, 1}); ev.push_back({b, -1}); }\n    sort(ev.begin(), ev.end());\n    int cur = 0, best = 0;\n    for (auto [t, dl] : ev) { cur += dl; best = max(best, cur); }\n    cout << best << "\\n";\n    return 0;\n}',
    },
  }),
  fnProblem({
    id: 'dp-distinct-subseq-count',
    title: 'Count Distinct Subsequences Forming T',
    topicId: 'dynamic-programming',
    difficulty: 'Hard',
    description:
      'Given strings s and t, return the number of distinct subsequences of s that equal t modulo 1,000,000,007.',
    input: 'Strings s and t.',
    output: 'Subsequence match count mod 10^9 + 7.',
    constraints: ['0 <= s.length, t.length <= 1000'],
    examples: [
      {
        input: '{"s":"rabbbit","t":"rabbit"}',
        output: '3',
        explanation: '3 ways to drop one of the three b letters.',
      },
      {
        input: '{"s":"babgbag","t":"bag"}',
        output: '5',
        explanation: '5 valid sub-index combinations.',
      },
    ],
    edgeCases: ['t == "" has count 1', 'Iterate j backwards from |t| down to 1 in 1D DP'],
    signature: {
      method: 'distinctSubsequences',
      params: [
        { name: 's', type: 'string' },
        { name: 't', type: 'string' },
      ],
      returnType: 'int',
    },
    prerequisites: ['dynamic-programming'],
    hints: [
      'Loop i over s; loop j backwards over t from m down to 1: if s[i] == t[j-1] dp[j] = (dp[j] + dp[j-1]) % MOD!',
    ],
    pattern: '1D Reverse-Match String DP',
    complexity: {
      time: 'O(|s| * |t|)',
      space: 'O(|t|)',
      explanation: 'Linear space backward DP update.',
    },
    solution: {
      python:
        'class Solution:\n    def distinctSubsequences(self, s: str, t: str) -> int:\n        MOD = 10**9 + 7; m = len(t); dp = [0] * (m + 1); dp[0] = 1\n        for ch in s:\n            for j in range(m, 0, -1):\n                if ch == t[j - 1]: dp[j] = (dp[j] + dp[j - 1]) % MOD\n        return dp[m]',
      javascript:
        'function distinctSubsequences(s, t) {\n  const MOD = 1000000007, m = t.length, dp = new Int32Array(m + 1); dp[0] = 1;\n  for (const ch of s) for (let j = m; j >= 1; j--) if (ch === t[j - 1]) dp[j] = (dp[j] + dp[j - 1]) % MOD;\n  return dp[m];\n}',
      cpp: 'class Solution {\npublic:\n    int distinctSubsequences(string s, string t) {\n        const int MOD = 1000000007; int m = (int)t.size(); vector<int> dp(m + 1, 0); dp[0] = 1;\n        for (char ch : s) for (int j = m; j >= 1; j--) if (ch == t[j - 1]) dp[j] = (dp[j] + dp[j - 1]) % MOD;\n        return dp[m];\n    }\n};',
    },
  }),
  fnProblem({
    id: 'arrays-merge-sorted-in-place',
    title: 'Merge Sorted Array Into Trailing Buffer',
    topicId: 'two-pointers',
    difficulty: 'Easy',
    description:
      'nums1 has length m + n containing m sorted integers followed by n zero placeholders. nums2 has n sorted integers. Merge nums2 into nums1 in-place in non-decreasing order.',
    input: 'Arrays nums1 (size m+n), integer m, array nums2 (size n), integer n.',
    output: 'Merged nums1 array.',
    constraints: ['0 <= m, n <= 10^4'],
    examples: [
      {
        input: '{"nums1":[1,2,3,0,0,0],"m":3,"nums2":[2,5,6],"n":3}',
        output: '[1,2,2,3,5,6]',
        explanation: 'Merging right-to-left prevents overwriting unread nums1 elements.',
      },
      {
        input: '{"nums1":[0],"m":0,"nums2":[1],"n":1}',
        output: '[1]',
        explanation: 'Handles m == 0 cleanly.',
      },
    ],
    edgeCases: ['m == 0', 'n == 0'],
    signature: {
      method: 'mergeSortedInPlace',
      params: [
        { name: 'nums1', type: 'int[]' },
        { name: 'm', type: 'int' },
        { name: 'nums2', type: 'int[]' },
        { name: 'n', type: 'int' },
      ],
      returnType: 'int[]',
      inPlace: true,
    },
    prerequisites: ['two-pointers'],
    hints: ['Write from back index w = m + n - 1 taking largest of nums1[m - 1] and nums2[n - 1]!'],
    pattern: 'Right-to-Left In-Place Merge',
    complexity: { time: 'O(m + n)', space: 'O(1)', explanation: 'No extra buffer needed.' },
    solution: {
      python:
        'class Solution:\n    def mergeSortedInPlace(self, nums1: list[int], m: int, nums2: list[int], n: int) -> None:\n        i, j, w = m - 1, n - 1, m + n - 1\n        while j >= 0:\n            if i >= 0 and nums1[i] > nums2[j]: nums1[w] = nums1[i]; i -= 1\n            else: nums1[w] = nums2[j]; j -= 1\n            w -= 1',
      javascript:
        'function mergeSortedInPlace(nums1, m, nums2, n) {\n  let i = m - 1, j = n - 1, w = m + n - 1;\n  while (j >= 0) { if (i >= 0 && nums1[i] > nums2[j]) nums1[w--] = nums1[i--]; else nums1[w--] = nums2[j--]; }\n}',
      cpp: 'class Solution {\npublic:\n    void mergeSortedInPlace(vector<int>& nums1, int m, vector<int>& nums2, int n) {\n        int i = m - 1, j = n - 1, w = m + n - 1;\n        while (j >= 0) { if (i >= 0 && nums1[i] > nums2[j]) nums1[w--] = nums1[i--]; else nums1[w--] = nums2[j--]; }\n    }\n};',
    },
  }),
  fnProblem({
    id: 'ps-range-xor-static',
    title: 'Static Subarray XOR Queries in O(1)',
    topicId: 'prefix-sums',
    difficulty: 'Easy',
    description:
      'Given integer array arr and queries [left, right], return arr[left] ^ ... ^ arr[right] for each query.',
    input: 'Array arr and queries ([l, r]).',
    output: 'Array of XOR answers.',
    constraints: ['1 <= arr.length <= 10^5'],
    examples: [
      {
        input: '{"arr":[1,3,4,8],"queries":[[0,1],[1,2],[0,3],[3,3]]}',
        output: '[2,7,14,8]',
        explanation: 'Prefix XOR P[r+1] ^ P[l] acts just like prefix sum subtraction!',
      },
      {
        input: '{"arr":[4,8,2,10],"queries":[[2,3],[1,3]]}',
        output: '[8,0]',
        explanation: '2^10=8; 8^2^10=0.',
      },
    ],
    edgeCases: ['Single index l == r returns arr[l]'],
    signature: {
      method: 'xorQueries',
      params: [
        { name: 'arr', type: 'int[]' },
        { name: 'queries', type: 'int[][]' },
      ],
      returnType: 'int[]',
    },
    prerequisites: ['prefix-sums', 'bit-manipulation'],
    hints: [
      'Build prefix XOR pref[i+1] = pref[i] ^ arr[i]; query [l, r] is simply pref[r + 1] ^ pref[l]!',
    ],
    pattern: 'Prefix XOR Cancellation',
    complexity: { time: 'O(n + q)', space: 'O(n)', explanation: 'Constant time per query.' },
    solution: {
      python:
        'class Solution:\n    def xorQueries(self, arr: list[int], queries: list[list[int]]) -> list[int]:\n        p = [0]\n        for x in arr: p.append(p[-1] ^ x)\n        return [p[r + 1] ^ p[l] for l, r in queries]',
      javascript:
        'function xorQueries(arr, queries) {\n  const p = [0]; for (const x of arr) p.push(p[p.length - 1] ^ x);\n  return queries.map(([l, r]) => p[r + 1] ^ p[l]);\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> xorQueries(vector<int>& arr, vector<vector<int>>& queries) {\n        vector<int> p(arr.size() + 1, 0);\n        for (size_t i = 0; i < arr.size(); i++) p[i + 1] = p[i] ^ arr[i];\n        vector<int> out; out.reserve(queries.size());\n        for (const auto& q : queries) out.push_back(p[q[1] + 1] ^ p[q[0]]);\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'strings-min-steps-anagram',
    title: 'Minimum Character Replacements to Form Anagram',
    topicId: 'strings',
    difficulty: 'Easy',
    description:
      'Given two equal-length lowercase strings s and t, return the minimum number of character replacements in t required so t becomes an anagram of s.',
    input: 'Equal-length lowercase strings s and t.',
    output: 'Minimum substitutions.',
    constraints: ['0 <= s.length == t.length <= 10^5'],
    examples: [
      { input: '{"s":"bab","t":"aba"}', output: '1', explanation: 'Change one a in t to b.' },
      { input: '{"s":"anagram","t":"mangaar"}', output: '0', explanation: 'Already anagrams.' },
    ],
    edgeCases: [
      'Empty strings return 0',
      'Count ONLY positive deficits max(0, freq_s[c] - freq_t[c])',
    ],
    signature: {
      method: 'minStepsAnagram',
      params: [
        { name: 's', type: 'string' },
        { name: 't', type: 'string' },
      ],
      returnType: 'int',
    },
    prerequisites: ['strings'],
    hints: ['Sum max(0, diff[c]) over all 26 letters where diff = count(s) - count(t).'],
    pattern: 'Alphabet Deficit Summation',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Single linear pass.' },
    solution: {
      python:
        'class Solution:\n    def minStepsAnagram(self, s: str, t: str) -> int:\n        diff = [0] * 26\n        for a, b in zip(s, t): diff[ord(a) - 97] += 1; diff[ord(b) - 97] -= 1\n        return sum(x for x in diff if x > 0)',
      javascript:
        'function minStepsAnagram(s, t) {\n  const d = new Int32Array(26);\n  for (let i = 0; i < s.length; i++) { d[s.charCodeAt(i) - 97]++; d[t.charCodeAt(i) - 97]--; }\n  let ans = 0; for (const x of d) if (x > 0) ans += x; return ans;\n}',
      cpp: "class Solution {\npublic:\n    int minStepsAnagram(string s, string t) {\n        int d[26] = {};\n        for (size_t i = 0; i < s.size(); i++) { d[s[i] - 'a']++; d[t[i] - 'a']--; }\n        int ans = 0; for (int x : d) if (x > 0) ans += x; return ans;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'matrix-kth-diag-sort',
    title: 'Sort Matrix Diagonals Ascending',
    topicId: 'matrices',
    difficulty: 'Medium',
    description:
      'Sort every top-left to bottom-right diagonal (cells with common r - c) in matrix mat independently in ascending order and return the resulting matrix.',
    input: '2D matrix mat.',
    output: 'Matrix with sorted diagonals.',
    constraints: ['1 <= m, n <= 200'],
    examples: [
      {
        input: '{"mat":[[3,3,1,1],[2,2,1,2],[1,1,1,2]]}',
        output: '[[1,1,1,1],[1,2,2,2],[1,2,3,3]]',
        explanation: 'Each r - c diagonal sorted ascending.',
      },
      { input: '{"mat":[[5]]}', output: '[[5]]', explanation: 'Single cell.' },
    ],
    edgeCases: ['Non-square rectangular grid'],
    signature: {
      method: 'diagonalSortMatrix',
      params: [{ name: 'mat', type: 'int[][]' }],
      returnType: 'int[][]',
    },
    prerequisites: ['matrices', 'sorting'],
    hints: [
      'Group elements by key d = r - c (or sort from each starting cell in row 0 and col 0), sort descending to pop back O(1)!',
    ],
    pattern: 'Diagonal Key Bucket Sort',
    complexity: {
      time: 'O(mn log min(m, n))',
      space: 'O(mn)',
      explanation: 'Sorts each diagonal cleanly.',
    },
    solution: {
      python:
        'class Solution:\n    def diagonalSortMatrix(self, mat: list[list[int]]) -> list[list[int]]:\n        diags = defaultdict(list); m, n = len(mat), len(mat[0])\n        for r in range(m):\n            for c in range(n): diags[r - c].append(mat[r][c])\n        for k in diags: diags[k].sort(reverse=True)\n        return [[diags[r - c].pop() for c in range(n)] for r in range(m)]',
      javascript:
        'function diagonalSortMatrix(mat) {\n  const m = mat.length, n = mat[0].length, diags = new Map();\n  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) { if (!diags.has(r - c)) diags.set(r - c, []); diags.get(r - c).push(mat[r][c]); }\n  for (const a of diags.values()) a.sort((x, y) => y - x);\n  return mat.map((row, r) => row.map((_, c) => diags.get(r - c).pop()));\n}',
      cpp: 'class Solution {\npublic:\n    vector<vector<int>> diagonalSortMatrix(vector<vector<int>>& mat) {\n        int m = (int)mat.size(), n = (int)mat[0].size();\n        unordered_map<int, vector<int>> d;\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) d[r - c].push_back(mat[r][c]);\n        for (auto& [k, v] : d) sort(v.rbegin(), v.rend());\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) { mat[r][c] = d[r - c].back(); d[r - c].pop_back(); }\n        return mat;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'map-subarray-sum-zero-count',
    title: 'Count Zero-Sum Subarrays (64-Bit)',
    topicId: 'two-sum',
    difficulty: 'Medium',
    description:
      'Given integer array nums, return the total number of non-empty contiguous subarrays whose element sum is 0.',
    input: 'Integer array nums.',
    output: '64-bit count of zero-sum subarrays.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[0,0,5,5,0,0]}',
        output: '6',
        explanation: 'Zeros [0],[0],[0,0] on left (3) + right (3) = 6.',
      },
      {
        input: '{"nums":[6,-1,-3,4,-2,2,4,6,-12,-7]}',
        output: '4',
        explanation: 'Prefix collisions.',
      },
    ],
    edgeCases: [
      'Seed count map {0: 1}',
      'Multiple overlapping zeros produce quadratic total using 64-bit integer',
    ],
    signature: {
      method: 'countZeroSumSubarrays',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'long',
    },
    prerequisites: ['two-sum', 'prefix-sums'],
    hints: ['Increment answer by seenPrefixCount[cur] before seenPrefixCount[cur]++.'],
    pattern: 'Prefix Sum Collision Counter',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Linear pass with map.' },
    solution: {
      python:
        'class Solution:\n    def countZeroSumSubarrays(self, nums: list[int]) -> int:\n        cnt = {0: 1}; cur = ans = 0\n        for x in nums: cur += x; ans += cnt.get(cur, 0); cnt[cur] = cnt.get(cur, 0) + 1\n        return ans',
      javascript:
        'function countZeroSumSubarrays(nums) {\n  const cnt = new Map([[0, 1]]); let cur = 0, ans = 0;\n  for (const x of nums) { cur += x; ans += cnt.get(cur) || 0; cnt.set(cur, (cnt.get(cur) || 0) + 1); }\n  return ans;\n}',
      cpp: 'class Solution {\npublic:\n    long long countZeroSumSubarrays(vector<int>& nums) {\n        unordered_map<long long, long long> cnt; cnt[0] = 1; long long cur = 0, ans = 0;\n        for (int x : nums) { cur += x; ans += cnt[cur]++; }\n        return ans;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'arrays-max-subarray-circular',
    title: 'Maximum Circular Subarray Sum',
    topicId: 'arrays',
    difficulty: 'Hard',
    description:
      'Given a circular non-empty integer array nums, return the maximum possible sum of a non-empty contiguous subarray (wrapping from end to start at most once).',
    input: 'Non-empty integer array nums.',
    output: '64-bit maximum circular subarray sum.',
    constraints: ['1 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[5,-3,5]}',
        output: '10',
        explanation: '5 + 5 wrapping around end skips -3.',
      },
      {
        input: '{"nums":[-3,-2,-3]}',
        output: '-2',
        explanation:
          'All-negative edge case must return maxKadane (-2), NOT total - minSubarray (0 empty)!',
      },
    ],
    edgeCases: [
      'When maxKadane < 0 (all elements <= 0 or all negative), wrap total - minKadane gives empty subarray 0 -> MUST return maxKadane instead!',
    ],
    signature: {
      method: 'maxCircularSubarraySum',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'long',
    },
    prerequisites: ['arrays', 'dynamic-programming'],
    hints: [
      'Track maxKadane, minKadane, and total sum in one loop.',
      'If maxKadane > 0 return max(maxKadane, total - minKadane); else return maxKadane!',
    ],
    pattern: 'Kadane Dual-Complement Wrap',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Single linear pass.' },
    solution: {
      python:
        'class Solution:\n    def maxCircularSubarraySum(self, nums: list[int]) -> int:\n        total = curMax = maxSum = curMin = minSum = nums[0]\n        for x in nums[1:]:\n            total += x; curMax = max(x, curMax + x); maxSum = max(maxSum, curMax)\n            curMin = min(x, curMin + x); minSum = min(minSum, curMin)\n        return max(maxSum, total - minSum) if maxSum > 0 else maxSum',
      javascript:
        'function maxCircularSubarraySum(nums) {\n  let total = nums[0], curMax = nums[0], maxSum = nums[0], curMin = nums[0], minSum = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    const x = nums[i]; total += x;\n    curMax = Math.max(x, curMax + x); maxSum = Math.max(maxSum, curMax);\n    curMin = Math.min(x, curMin + x); minSum = Math.min(minSum, curMin);\n  }\n  return maxSum > 0 ? Math.max(maxSum, total - minSum) : maxSum;\n}',
      cpp: 'class Solution {\npublic:\n    long long maxCircularSubarraySum(vector<int>& nums) {\n        long long total = nums[0], curMax = nums[0], maxSum = nums[0], curMin = nums[0], minSum = nums[0];\n        for (size_t i = 1; i < nums.size(); i++) {\n            long long x = nums[i]; total += x;\n            curMax = max(x, curMax + x); maxSum = max(maxSum, curMax);\n            curMin = min(x, curMin + x); minSum = min(minSum, curMin);\n        }\n        return maxSum > 0 ? max(maxSum, total - minSum) : maxSum;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bt-generate-subsets-target',
    title: 'All Unique Combinations Summing to Target (Use At Most Once)',
    topicId: 'backtracking',
    difficulty: 'Hard',
    description:
      'Given candidates (may include duplicates) where each index may be used AT MOST ONCE, return all unique sorted combinations summing to target ordered lexicographically.',
    input: 'Positive array candidates and positive integer target.',
    output: 'Sorted unique 2D combinations list.',
    constraints: ['0 <= candidates.length <= 25'],
    examples: [
      {
        input: '{"candidates":[10,1,2,7,6,1,5],"target":8}',
        output: '[[1,1,6],[1,2,5],[1,7],[2,6]]',
        explanation: 'Each entry used once without duplicate results.',
      },
      {
        input: '{"candidates":[2,5,2,1,2],"target":5}',
        output: '[[1,2,2],[5]]',
        explanation: 'Pruned duplicate siblings.',
      },
    ],
    edgeCases: [
      'Skip i > start && candidates[i] == candidates[i - 1] cleanly',
      'Break loop early when candidates[i] > rem',
    ],
    signature: {
      method: 'combinationSumUniqueOnce',
      params: [
        { name: 'candidates', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'int[][]',
    },
    prerequisites: ['backtracking'],
    hints: [
      'Sort candidates; skip duplicate siblings at same depth using i > start && cand[i] == cand[i - 1]; advance to i + 1.',
    ],
    pattern: 'Bounded Deduplicated Subset Sum Backtracking',
    complexity: {
      time: 'O(2^n)',
      space: 'O(n)',
      explanation: 'Prunes branches exceeding rem or duplicating siblings.',
    },
    solution: {
      python:
        'class Solution:\n    def combinationSumUniqueOnce(self, candidates: list[int], target: int) -> list[list[int]]:\n        candidates = sorted(candidates); out, cur = [], []\n        def dfs(s, rem):\n            if rem == 0: out.append(list(cur)); return\n            for i in range(s, len(candidates)):\n                if candidates[i] > rem: break\n                if i > s and candidates[i] == candidates[i - 1]: continue\n                cur.append(candidates[i]); dfs(i + 1, rem - candidates[i]); cur.pop()\n        dfs(0, target); return out',
      javascript:
        'function combinationSumUniqueOnce(candidates, target) {\n  candidates = [...candidates].sort((a, b) => a - b); const out = [], cur = [];\n  function dfs(s, rem) {\n    if (rem === 0) { out.push([...cur]); return; }\n    for (let i = s; i < candidates.length && candidates[i] <= rem; i++) {\n      if (i > s && candidates[i] === candidates[i - 1]) continue;\n      cur.push(candidates[i]); dfs(i + 1, rem - candidates[i]); cur.pop();\n    }\n  }\n  dfs(0, target); return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<vector<int>> combinationSumUniqueOnce(vector<int>& candidates, int target) {\n        sort(candidates.begin(), candidates.end()); vector<vector<int>> out; vector<int> cur;\n        function<void(int, int)> dfs = [&](int s, int rem) {\n            if (rem == 0) { out.push_back(cur); return; }\n            for (int i = s; i < (int)candidates.size() && candidates[i] <= rem; i++) {\n                if (i > s && candidates[i] == candidates[i - 1]) continue;\n                cur.push_back(candidates[i]); dfs(i + 1, rem - candidates[i]); cur.pop_back();\n            }\n        };\n        dfs(0, target); return out;\n    }\n};',
    },
  }),
];
