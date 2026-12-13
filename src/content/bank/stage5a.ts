import type { Problem } from '@/lib/types';
import { fnProblem } from './builder';

export const stage5aProblems: Problem[] = [
  // ======================== TREES & BST (6 + 1 legacy = 7) ========================
  fnProblem({
    id: 'tree-max-depth',
    title: 'Maximum Binary Tree Depth',
    topicId: 'trees',
    difficulty: 'Easy',
    description:
      'Given the root of a binary tree, return its maximum depth (number of nodes along the longest root-to-leaf path). Return 0 for an empty tree.',
    input: 'Binary tree root.',
    output: 'Maximum depth integer.',
    constraints: ['0 <= nodes <= 10^4'],
    examples: [
      {
        input: '{"root":[3,9,20,null,null,15,7]}',
        output: '3',
        explanation: 'Longest branch 3->20->15 or 7 has 3 nodes.',
      },
      { input: '{"root":[]}', output: '0', explanation: 'Empty tree depth is 0.' },
    ],
    edgeCases: ['Empty tree returns 0', 'Single node returns 1', 'Skewed chain of nodes'],
    signature: {
      method: 'maxDepth',
      params: [{ name: 'root', type: 'TreeNode' }],
      returnType: 'int',
    },
    prerequisites: ['trees'],
    hints: ['Base case root == null returns 0; return 1 + max(maxDepth(left), maxDepth(right)).'],
    pattern: 'Post-Order Height Recursion',
    complexity: { time: 'O(n)', space: 'O(h)', explanation: 'Visits every tree node once.' },
    solution: {
      python:
        'class Solution:\n    def maxDepth(self, root: Optional[TreeNode]) -> int:\n        if not root: return 0\n        return 1 + max(self.maxDepth(root.left), self.maxDepth(root.right))',
      javascript:
        'function maxDepth(root) {\n  if (!root) return 0;\n  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}',
      cpp: 'class Solution {\npublic:\n    int maxDepth(TreeNode* root) {\n        if (!root) return 0;\n        return 1 + max(maxDepth(root->left), maxDepth(root->right));\n    }\n};',
    },
  }),
  fnProblem({
    id: 'tree-invert',
    title: 'Invert Binary Tree Mirror',
    topicId: 'trees',
    difficulty: 'Easy',
    description:
      'Swap the left and right subtrees of every node in the binary tree and return its root.',
    input: 'Binary tree root.',
    output: 'Mirrored binary tree root.',
    constraints: ['0 <= nodes <= 10^4'],
    examples: [
      {
        input: '{"root":[4,2,7,1,3,6,9]}',
        output: '[4,7,2,9,6,3,1]',
        explanation: 'Every node swaps left and right children.',
      },
      { input: '{"root":[]}', output: '[]', explanation: 'Empty tree unchanged.' },
    ],
    edgeCases: ['Single-child asymmetric nodes preserve null gaps in level order'],
    signature: {
      method: 'invertTree',
      params: [{ name: 'root', type: 'TreeNode' }],
      returnType: 'TreeNode',
    },
    prerequisites: ['trees'],
    hints: ['Recursively invert left and right children, then swap node.left and node.right.'],
    pattern: 'Symmetric Tree Swap DFS',
    complexity: { time: 'O(n)', space: 'O(h)', explanation: 'Swaps links at every node.' },
    solution: {
      python:
        'class Solution:\n    def invertTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]:\n        if not root: return None\n        root.left, root.right = self.invertTree(root.right), self.invertTree(root.left)\n        return root',
      javascript:
        'function invertTree(root) {\n  if (!root) return null;\n  const l = invertTree(root.right);\n  const r = invertTree(root.left);\n  root.left = l; root.right = r;\n  return root;\n}',
      cpp: 'class Solution {\npublic:\n    TreeNode* invertTree(TreeNode* root) {\n        if (!root) return nullptr;\n        TreeNode* l = invertTree(root->right);\n        TreeNode* r = invertTree(root->left);\n        root->left = l; root->right = r;\n        return root;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'tree-level-order',
    title: 'Level-Order Traversal Values',
    topicId: 'trees',
    difficulty: 'Medium',
    description:
      'Return the node values of binary tree root grouped level by level from top to bottom (left-to-right per level).',
    input: 'Binary tree root.',
    output: '2D array of node values per depth.',
    constraints: ['0 <= nodes <= 10^4'],
    examples: [
      {
        input: '{"root":[3,9,20,null,null,15,7]}',
        output: '[[3],[9,20],[15,7]]',
        explanation: 'Three depth levels.',
      },
      { input: '{"root":[]}', output: '[]', explanation: 'Empty tree returns empty list.' },
    ],
    edgeCases: ['Empty tree returns []', 'Sparse tree with missing left/right children'],
    signature: {
      method: 'levelOrder',
      params: [{ name: 'root', type: 'TreeNode' }],
      returnType: 'int[][]',
    },
    prerequisites: ['trees', 'queues'],
    hints: ['Use a FIFO queue; capture levelSize = queue.size() before iterating each depth.'],
    pattern: 'Level-Snapshotted BFS',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Enqueues and visits each node once.' },
    solution: {
      python:
        'class Solution:\n    def levelOrder(self, root: Optional[TreeNode]) -> list[list[int]]:\n        if not root: return []\n        q, out = deque([root]), []\n        while q:\n            lvl = []\n            for _ in range(len(q)):\n                cur = q.popleft(); lvl.append(cur.val)\n                if cur.left: q.append(cur.left)\n                if cur.right: q.append(cur.right)\n            out.append(lvl)\n        return out',
      javascript:
        'function levelOrder(root) {\n  if (!root) return [];\n  const q = [root], out = [];\n  let head = 0;\n  while (head < q.length) {\n    const end = q.length, lvl = [];\n    while (head < end) {\n      const cur = q[head++]; lvl.push(cur.val);\n      if (cur.left) q.push(cur.left);\n      if (cur.right) q.push(cur.right);\n    }\n    out.push(lvl);\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<vector<int>> levelOrder(TreeNode* root) {\n        if (!root) return {};\n        queue<TreeNode*> q; q.push(root);\n        vector<vector<int>> out;\n        while (!q.empty()) {\n            int sz = (int)q.size();\n            vector<int> lvl;\n            lvl.reserve(sz);\n            while (sz--) {\n                TreeNode* cur = q.front(); q.pop();\n                lvl.push_back(cur->val);\n                if (cur->left) q.push(cur->left);\n                if (cur->right) q.push(cur->right);\n            }\n            out.push_back(move(lvl));\n        }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'tree-lca-bst',
    title: 'Lowest Common Ancestor in a BST',
    topicId: 'trees',
    difficulty: 'Medium',
    description:
      'Given a valid Binary Search Tree root with distinct values and two integer node values p and q guaranteed to exist inside the BST, return the value of their lowest common ancestor (LCA).',
    input: 'BST root and integers p, q.',
    output: 'Integer value of the LCA node.',
    constraints: ['1 <= nodes <= 10^4'],
    examples: [
      {
        input: '{"root":[6,2,8,0,4,7,9],"p":2,"q":8}',
        output: '6',
        explanation: 'Split occurs at root 6.',
      },
      {
        input: '{"root":[6,2,8,0,4,7,9],"p":2,"q":4}',
        output: '2',
        explanation: 'Node 2 is ancestor of both 2 and 4.',
      },
    ],
    edgeCases: ['One target equals ancestor of the other', 'p > q vs p < q handled symmetrically'],
    signature: {
      method: 'lowestCommonAncestorBST',
      params: [
        { name: 'root', type: 'TreeNode' },
        { name: 'p', type: 'int' },
        { name: 'q', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['trees'],
    hints: [
      'Walk downward iteratively: if both p and q < cur.val move left; if both > cur.val move right; otherwise cur is the split point!',
    ],
    pattern: 'BST Order-Guided Split Search',
    complexity: {
      time: 'O(h)',
      space: 'O(1)',
      explanation: 'Follows a single root-to-LCA path iteratively.',
    },
    solution: {
      python:
        'class Solution:\n    def lowestCommonAncestorBST(self, root: Optional[TreeNode], p: int, q: int) -> int:\n        cur = root\n        while cur:\n            if p < cur.val and q < cur.val: cur = cur.left\n            elif p > cur.val and q > cur.val: cur = cur.right\n            else: return cur.val\n        return -1',
      javascript:
        'function lowestCommonAncestorBST(root, p, q) {\n  let cur = root;\n  while (cur) {\n    if (p < cur.val && q < cur.val) cur = cur.left;\n    else if (p > cur.val && q > cur.val) cur = cur.right;\n    else return cur.val;\n  }\n  return -1;\n}',
      cpp: 'class Solution {\npublic:\n    int lowestCommonAncestorBST(TreeNode* root, int p, int q) {\n        while (root) {\n            if (p < root->val && q < root->val) root = root->left;\n            else if (p > root->val && q > root->val) root = root->right;\n            else return root->val;\n        }\n        return -1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'tree-diameter',
    title: 'Binary Tree Diameter (Edges)',
    topicId: 'trees',
    difficulty: 'Medium',
    description:
      'Return the length (edge count) of the longest path between any two nodes in a binary tree (not necessarily passing through root). Return 0 for empty/single-node trees.',
    input: 'Binary tree root.',
    output: 'Maximum edge distance between any pair of nodes.',
    constraints: ['0 <= nodes <= 10^4'],
    examples: [
      {
        input: '{"root":[1,2,3,4,5]}',
        output: '3',
        explanation: 'Path 4-2-1-3 or 5-2-1-3 has 3 edges.',
      },
      { input: '{"root":[1,2]}', output: '1', explanation: '1 edge.' },
    ],
    edgeCases: ['Longest path entirely inside left or right subtree ignoring root'],
    signature: {
      method: 'diameterOfBinaryTree',
      params: [{ name: 'root', type: 'TreeNode' }],
      returnType: 'int',
    },
    prerequisites: ['trees'],
    hints: [
      'For each node, longest path turning at node equals leftHeight + rightHeight.',
      'Return height 1 + max(leftHeight, rightHeight) upward.',
    ],
    pattern: 'Bottom-Up Height + Global Path Max',
    complexity: { time: 'O(n)', space: 'O(h)', explanation: 'Single post-order DFS.' },
    solution: {
      python:
        'class Solution:\n    def diameterOfBinaryTree(self, root: Optional[TreeNode]) -> int:\n        best = 0\n        def h(node):\n            nonlocal best\n            if not node: return 0\n            l, r = h(node.left), h(node.right)\n            best = max(best, l + r)\n            return 1 + max(l, r)\n        h(root)\n        return best',
      javascript:
        'function diameterOfBinaryTree(root) {\n  let best = 0;\n  function h(node) {\n    if (!node) return 0;\n    const l = h(node.left), r = h(node.right);\n    best = Math.max(best, l + r);\n    return 1 + Math.max(l, r);\n  }\n  h(root);\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    int diameterOfBinaryTree(TreeNode* root) {\n        int best = 0;\n        function<int(TreeNode*)> h = [&](TreeNode* n) -> int {\n            if (!n) return 0;\n            int l = h(n->left), r = h(n->right);\n            best = max(best, l + r);\n            return 1 + max(l, r);\n        };\n        h(root);\n        return best;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-tree-max-path-sum',
    title: 'Boss: Binary Tree Maximum Path Sum',
    topicId: 'trees',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Find the maximum possible sum of node values along any non-empty simple path between two nodes in a binary tree (node values may be negative).',
    input: 'Non-empty binary tree root.',
    output: '64-bit maximum path sum.',
    constraints: ['1 <= nodes <= 10^4', '-10^4 <= node.val <= 10^4'],
    examples: [
      {
        input: '{"root":[-10,9,20,null,null,15,7]}',
        output: '42',
        explanation: '15 -> 20 -> 7 sums to 42.',
      },
      { input: '{"root":[-3]}', output: '-3', explanation: 'At least one node must be selected.' },
    ],
    edgeCases: [
      'All negative node values (cannot return 0 empty path!)',
      'Clamp negative downward gains to 0 before combining',
    ],
    signature: {
      method: 'maxPathSum',
      params: [{ name: 'root', type: 'TreeNode' }],
      returnType: 'long',
    },
    prerequisites: ['trees'],
    hints: [
      'Initialize ans = root.val (NOT 0).',
      'Left/right branch gains = max(0, dfs(child)); update ans = max(ans, node.val + lg + rg); return node.val + max(lg, rg).',
    ],
    pattern: 'Post-Order Clamped-Gain Tree DP',
    complexity: {
      time: 'O(n)',
      space: 'O(h)',
      explanation: 'Each tree node evaluates split vs single-branch return once.',
    },
    solution: {
      python:
        'class Solution:\n    def maxPathSum(self, root: Optional[TreeNode]) -> int:\n        best = root.val\n        def dfs(n):\n            nonlocal best\n            if not n: return 0\n            l = max(0, dfs(n.left)); r = max(0, dfs(n.right))\n            best = max(best, n.val + l + r)\n            return n.val + max(l, r)\n        dfs(root)\n        return best',
      javascript:
        'function maxPathSum(root) {\n  let best = root.val;\n  function dfs(n) {\n    if (!n) return 0;\n    const l = Math.max(0, dfs(n.left)), r = Math.max(0, dfs(n.right));\n    best = Math.max(best, n.val + l + r);\n    return n.val + Math.max(l, r);\n  }\n  dfs(root);\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    long long maxPathSum(TreeNode* root) {\n        long long best = root->val;\n        function<long long(TreeNode*)> dfs = [&](TreeNode* n) -> long long {\n            if (!n) return 0;\n            long long l = max(0LL, dfs(n->left)), r = max(0LL, dfs(n->right));\n            best = max(best, n->val + l + r);\n            return n->val + max(l, r);\n        };\n        dfs(root);\n        return best;\n    }\n};',
    },
  }),

  // ======================== HEAPS & PRIORITY QUEUES (5 + 1 legacy = 6) ========================
  fnProblem({
    id: 'heap-last-stone',
    title: 'Last Remaining Stone Weight',
    topicId: 'heaps',
    difficulty: 'Easy',
    description:
      'Repeatedly smash the two heaviest stones x and y together: if x == y both break; otherwise replace with stone |x - y|. Return the weight of the last remaining stone, or 0 if none remains.',
    input: 'Positive integer array stones.',
    output: 'Final stone weight or 0.',
    constraints: ['0 <= stones.length <= 10^4'],
    examples: [
      {
        input: '{"stones":[2,7,4,1,8,1]}',
        output: '1',
        explanation: '8 & 7 -> 1, 4 & 2 -> 2, 2 & 1 -> 1, 1 & 1 -> 0, remaining 1.',
      },
      { input: '{"stones":[5,5]}', output: '0', explanation: 'Equal stones cancel cleanly.' },
    ],
    edgeCases: ['Empty list returns 0', 'Odd number of equal stones leaves 1 stone'],
    signature: {
      method: 'lastStoneWeight',
      params: [{ name: 'stones', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['heaps'],
    hints: ['Store values inside a max-heap; push x - y whenever x != y.'],
    pattern: 'Max-Heap Iterative Simulation',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Each smash shrinks stone count by at least 1.',
    },
    solution: {
      python:
        'class Solution:\n    def lastStoneWeight(self, stones: list[int]) -> int:\n        h = [-s for s in stones]\n        heapq.heapify(h)\n        while len(h) > 1:\n            y = -heapq.heappop(h); x = -heapq.heappop(h)\n            if y != x: heapq.heappush(h, -(y - x))\n        return -h[0] if h else 0',
      javascript:
        'function lastStoneWeight(stones) {\n  const a = [...stones];\n  while (a.length > 1) {\n    a.sort((x, y) => y - x);\n    const y = a.shift(), x = a.shift();\n    if (y !== x) a.push(y - x);\n  }\n  return a.length ? a[0] : 0;\n}',
      cpp: 'class Solution {\npublic:\n    int lastStoneWeight(vector<int>& stones) {\n        priority_queue<int> pq(stones.begin(), stones.end());\n        while (pq.size() > 1) {\n            int y = pq.top(); pq.pop(); int x = pq.top(); pq.pop();\n            if (y != x) pq.push(y - x);\n        }\n        return pq.empty() ? 0 : pq.top();\n    }\n};',
    },
  }),
  fnProblem({
    id: 'heap-top-k-freq',
    title: 'Top K Most Frequent Sorted',
    topicId: 'heaps',
    difficulty: 'Medium',
    description:
      'Return the k most frequent distinct values in nums. Order the returned values by frequency descending (and smaller value first on frequency ties).',
    input: 'Array nums and integer k >= 1.',
    output: 'List of top k frequent values.',
    constraints: ['1 <= k <= distinct count <= 10^4'],
    examples: [
      {
        input: '{"nums":[1,1,1,2,2,3],"k":2}',
        output: '[1,2]',
        explanation: '1 appears 3 times, 2 appears twice.',
      },
      {
        input: '{"nums":[4,5,5,4],"k":2}',
        output: '[4,5]',
        explanation: 'Tied frequency breaks smaller value first.',
      },
    ],
    edgeCases: ['Frequency ties deterministically broken by smaller value'],
    signature: {
      method: 'topKFrequent',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int[]',
    },
    prerequisites: ['heaps', 'two-sum'],
    hints: ['Count frequencies, then maintain size-k heap / sort by (-freq, value).'],
    pattern: 'Frequency Table + Top-K Selection',
    complexity: {
      time: 'O(n log k)',
      space: 'O(n)',
      explanation: 'Priority queue bounds distinct entries cleanly.',
    },
    solution: {
      python:
        'class Solution:\n    def topKFrequent(self, nums: list[int], k: int) -> list[int]:\n        cnt = Counter(nums)\n        return [v for v, _ in sorted(cnt.items(), key=lambda p: (-p[1], p[0]))[:k]]',
      javascript:
        'function topKFrequent(nums, k) {\n  const cnt = new Map();\n  for (const x of nums) cnt.set(x, (cnt.get(x) || 0) + 1);\n  return [...cnt.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, k).map((e) => e[0]);\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> topKFrequent(vector<int>& nums, int k) {\n        unordered_map<int, int> cnt;\n        for (int x : nums) cnt[x]++;\n        vector<pair<int, int>> items;\n        for (auto& [val, f] : cnt) items.push_back({f, val});\n        sort(items.begin(), items.end(), [](const auto& a, const auto& b) {\n            if (a.first != b.first) return a.first > b.first;\n            return a.second < b.second;\n        });\n        vector<int> out;\n        for (int i = 0; i < k; i++) out.push_back(items[i].second);\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'heap-reorganize-string',
    title: 'Verify No-Adjacent-Repeat Feasibility Check',
    topicId: 'heaps',
    difficulty: 'Medium',
    description:
      'Given lowercase string s, return the alphabetically earliest valid rearrangement where no two adjacent characters are equal, or "" if impossible.',
    input: 'Lowercase string s.',
    output: 'Lexicographically smallest valid rearrangement or "".',
    constraints: ['0 <= s.length <= 2000'],
    examples: [
      {
        input: '{"s":"aab"}',
        output: '"aba"',
        explanation: 'a-b-a separates the two a characters.',
      },
      {
        input: '{"s":"aaab"}',
        output: '""',
        explanation: '3 a characters cannot fit in length 4 without adjacency.',
      },
    ],
    edgeCases: ['Empty string -> ""', 'Max freq > ceil(n/2) returns "" immediately'],
    signature: {
      method: 'reorganizeSmallest',
      params: [{ name: 's', type: 'string' }],
      returnType: 'string',
    },
    prerequisites: ['heaps'],
    hints: [
      'Valid iff maxFreq <= (n + 1) // 2.',
      'For deterministic smallest string, at each position i check letters a..z that differ from prev whose remaining count leaves the rest feasible (remaining maxFreq <= ceil(remLen/2))!',
    ],
    pattern: 'Greedy Feasibility Checking / Heap Placement',
    complexity: {
      time: 'O(26 * n)',
      space: 'O(n)',
      explanation: 'Picks smallest legal letter cleanly each index.',
    },
    solution: {
      python:
        'class Solution:\n    def reorganizeSmallest(self, s: str) -> str:\n        n = len(s)\n        if not n: return ""\n        cnt = [0] * 26\n        for c in s: cnt[ord(c) - 97] += 1\n        if max(cnt) > (n + 1) // 2: return ""\n        out = []; prev = -1\n        for rem in range(n, 0, -1):\n            for c in range(26):\n                if c == prev or cnt[c] == 0: continue\n                cnt[c] -= 1\n                if max(cnt) <= rem // 2:\n                    out.append(chr(97 + c)); prev = c; break\n                cnt[c] += 1\n        return "".join(out)',
      javascript:
        'function reorganizeSmallest(s) {\n  const n = s.length;\n  if (!n) return "";\n  const cnt = new Int32Array(26);\n  for (let i = 0; i < n; i++) cnt[s.charCodeAt(i) - 97]++;\n  if (Math.max(...cnt) > Math.floor((n + 1) / 2)) return "";\n  const out = []; let prev = -1;\n  for (let rem = n; rem > 0; rem--) {\n    for (let c = 0; c < 26; c++) {\n      if (c === prev || cnt[c] === 0) continue;\n      cnt[c]--;\n      if (Math.max(...cnt) <= Math.floor(rem / 2)) { out.push(String.fromCharCode(97 + c)); prev = c; break; }\n      cnt[c]++;\n    }\n  }\n  return out.join("");\n}',
      cpp: 'class Solution {\npublic:\n    string reorganizeSmallest(string s) {\n        int n = (int)s.size();\n        if (!n) return "";\n        int cnt[26] = {};\n        for (char c : s) cnt[c - \'a\']++;\n        if (*max_element(cnt, cnt + 26) > (n + 1) / 2) return "";\n        string out; int prev = -1;\n        for (int rem = n; rem > 0; rem--) {\n            for (int c = 0; c < 26; c++) {\n                if (c == prev || cnt[c] == 0) continue;\n                cnt[c]--;\n                if (*max_element(cnt, cnt + 26) <= rem / 2) { out.push_back(\'a\' + c); prev = c; break; }\n                cnt[c]++;\n            }\n        }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'heap-connect-sticks',
    title: 'Minimum Cost to Connect Ropes',
    topicId: 'heaps',
    difficulty: 'Medium',
    description:
      'Given sticks of positive lengths sticks, merging two sticks of lengths x and y costs x + y and leaves one stick of length x + y. Return the minimum total cost to connect all sticks into one (0 if <= 1 stick).',
    input: 'Positive integer array sticks.',
    output: '64-bit minimum connection cost.',
    constraints: ['0 <= sticks.length <= 10^5', '1 <= sticks[i] <= 10^6'],
    examples: [
      {
        input: '{"sticks":[2,4,3]}',
        output: '14',
        explanation: 'Connect 2+3=5 (cost 5), then 5+4=9 (cost 9) -> total 14.',
      },
      {
        input: '{"sticks":[1,8,3,5]}',
        output: '30',
        explanation: 'Huffman merge order minimizes repeated weight sums.',
      },
    ],
    edgeCases: ['Empty or single stick costs 0', 'Sums exceed 32-bit int for large lengths'],
    signature: {
      method: 'connectSticksCost',
      params: [{ name: 'sticks', type: 'int[]' }],
      returnType: 'long',
    },
    prerequisites: ['heaps'],
    hints: ['Always merge the two smallest current lengths in a min-heap (Huffman greedy)!'],
    pattern: 'Min-Heap Huffman Merge',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Uses O(n) heap construction and n-1 merges.',
    },
    solution: {
      python:
        'class Solution:\n    def connectSticksCost(self, sticks: list[int]) -> int:\n        h = list(sticks); heapq.heapify(h); total = 0\n        while len(h) > 1:\n            c = heapq.heappop(h) + heapq.heappop(h)\n            total += c; heapq.heappush(h, c)\n        return total',
      javascript:
        'function connectSticksCost(sticks) {\n  const h = [...sticks].sort((a, b) => a - b);\n  let total = 0;\n  const ins = (v) => { let l = 0, r = h.length; while (l < r) { const m = (l + r) >> 1; if (h[m] < v) l = m + 1; else r = m; } h.splice(l, 0, v); };\n  for (let i = 0; i + 1 < h.length; ) { const c = h[i] + h[i + 1]; i += 2; total += c; ins(c); }\n  return total;\n}',
      cpp: 'class Solution {\npublic:\n    long long connectSticksCost(vector<int>& sticks) {\n        priority_queue<long long, vector<long long>, greater<long long>> pq(sticks.begin(), sticks.end());\n        long long total = 0;\n        while (pq.size() > 1) {\n            long long a = pq.top(); pq.pop(); long long b = pq.top(); pq.pop();\n            total += a + b; pq.push(a + b);\n        }\n        return total;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-heap-median-stream',
    title: 'Boss: Running Integer Median Stream (Doubled)',
    topicId: 'heaps',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Maintain a running collection as integers nums[0], nums[1], ... arrive one by one. After each insertion, record TWICE the current median (so an odd-length window outputs 2 * mid, and an even-length window outputs mid1 + mid2 accurately as integers without floating point!).',
    input: 'Integer array nums.',
    output: 'Array of doubled running medians (64-bit integers).',
    constraints: ['0 <= nums.length <= 50,000', '-10^9 <= nums[i] <= 10^9'],
    examples: [
      {
        input: '{"nums":[1,2,3]}',
        output: '[2,3,4]',
        explanation: 'Medians are 1 (->2), 1.5 (->3), 2 (->4).',
      },
      {
        input: '{"nums":[5,15,1,3]}',
        output: '[10,20,10,8]',
        explanation: 'Sorted prefixes yield exact doubled medians.',
      },
    ],
    edgeCases: ['Empty array -> []', 'Large integers require 64-bit sum 1LL * lo.top() + hi.top()'],
    signature: {
      method: 'runningDoubleMedians',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'long[]',
    },
    prerequisites: ['heaps'],
    hints: [
      'Keep lower half in max-heap lo and upper half in min-heap hi, balancing so lo.size() == hi.size() or lo.size() == hi.size() + 1.',
      'When sizes equal return lo.top() + hi.top(); else return 2 * lo.top().',
    ],
    pattern: 'Balanced Dual-Heap Median Stream',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Two balanced heaps maintain exact middle in O(log n) per stream arrival.',
    },
    solution: {
      python:
        'class Solution:\n    def runningDoubleMedians(self, nums: list[int]) -> list[int]:\n        lo, hi, out = [], [], []\n        for x in nums:\n            heapq.heappush(lo, -x)\n            heapq.heappush(hi, -heapq.heappop(lo))\n            if len(hi) > len(lo): heapq.heappush(lo, -heapq.heappop(hi))\n            out.append(-2 * lo[0] if len(lo) > len(hi) else -lo[0] + hi[0])\n        return out',
      javascript:
        'function runningDoubleMedians(nums) {\n  const arr = [], out = [];\n  for (const x of nums) {\n    let l = 0, r = arr.length;\n    while (l < r) { const m = (l + r) >> 1; if (arr[m] < x) l = m + 1; else r = m; }\n    arr.splice(l, 0, x);\n    const n = arr.length;\n    out.push(n % 2 ? 2 * arr[n >> 1] : arr[(n >> 1) - 1] + arr[n >> 1]);\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<long long> runningDoubleMedians(vector<int>& nums) {\n        priority_queue<long long> lo;\n        priority_queue<long long, vector<long long>, greater<long long>> hi;\n        vector<long long> out;\n        out.reserve(nums.size());\n        for (int x : nums) {\n            lo.push(x);\n            hi.push(lo.top()); lo.pop();\n            if (hi.size() > lo.size()) { lo.push(hi.top()); hi.pop(); }\n            out.push_back(lo.size() > hi.size() ? 2LL * lo.top() : lo.top() + hi.top());\n        }\n        return out;\n    }\n};',
    },
  }),

  // ======================== TRIES (5 + 1 legacy = 6) ========================
  fnProblem({
    id: 'trie-replace-roots',
    title: 'Replace Words With Shortest Dictionary Root',
    topicId: 'tries',
    difficulty: 'Medium',
    description:
      'Given a dictionary of lowercase root words roots and a space-separated lowercase sentence, replace each word in sentence with its shortest prefix found in roots (if any), keeping words without matching prefixes intact.',
    input: 'String array roots and string sentence.',
    output: 'Transformed sentence string.',
    constraints: ['0 <= roots.length <= 1000', '1 <= sentence.length <= 10^4'],
    examples: [
      {
        input: '{"roots":["cat","bat","rat"],"sentence":"the cattle was rattled by the battery"}',
        output: '"the cat was rat by the bat"',
        explanation: 'Short dictionary roots shorten matching words.',
      },
      {
        input: '{"roots":["a","aa","aaa"],"sentence":"a aa a aaaa"}',
        output: '"a a a a"',
        explanation: 'Shortest prefix "a" stops immediately upon reaching terminal.',
      },
    ],
    edgeCases: [
      'Multiple roots can be prefixes of same word -> choose shortest',
      'Word shares prefix partially but no root stops cleanly',
    ],
    signature: {
      method: 'replaceWordsWithRoots',
      params: [
        { name: 'roots', type: 'string[]' },
        { name: 'sentence', type: 'string' },
      ],
      returnType: 'string',
    },
    prerequisites: ['tries'],
    hints: [
      'Insert roots into a Trie marking terminal nodes.',
      'For each token, walk Trie character by character returning on the FIRST terminal reached!',
    ],
    pattern: 'Shortest-Terminal Trie Prefix Lookup',
    complexity: {
      time: 'O(sum(roots) + len(sentence))',
      space: 'O(sum(roots))',
      explanation: 'Each sentence character walks Trie once.',
    },
    solution: {
      python:
        'class Solution:\n    def replaceWordsWithRoots(self, roots: list[str], sentence: str) -> str:\n        trie = {}\n        for r in roots:\n            cur = trie\n            for c in r: cur = cur.setdefault(c, {})\n            cur["#"] = r\n        out = []\n        for w in sentence.split(" "):\n            cur, rep = trie, w\n            for c in w:\n                if "#" in cur: rep = cur["#"]; break\n                if c not in cur: break\n                cur = cur[c]\n            else:\n                if "#" in cur: rep = cur["#"]\n            out.append(rep)\n        return " ".join(out)',
      javascript:
        'function replaceWordsWithRoots(roots, sentence) {\n  const trie = {};\n  for (const r of roots) { let cur = trie; for (const c of r) cur = (cur[c] = cur[c] || {}); cur["#"] = r; }\n  return sentence.split(" ").map((w) => {\n    let cur = trie;\n    for (const c of w) { if (cur["#"]) return cur["#"]; if (!cur[c]) return w; cur = cur[c]; }\n    return cur["#"] || w;\n  }).join(" ");\n}',
      cpp: "class Solution {\n    struct Node { int nxt[26] = {}; string end; };\npublic:\n    string replaceWordsWithRoots(vector<string>& roots, string sentence) {\n        vector<Node> tr(1);\n        for (const auto& r : roots) {\n            int u = 0;\n            for (char c : r) {\n                if (!tr[u].nxt[c - 'a']) { tr[u].nxt[c - 'a'] = (int)tr.size(); tr.emplace_back(); }\n                u = tr[u].nxt[c - 'a'];\n            }\n            tr[u].end = r;\n        }\n        istringstream iss(sentence);\n        string w, out;\n        while (iss >> w) {\n            int u = 0; string rep = w;\n            for (char c : w) {\n                if (!tr[u].end.empty()) { rep = tr[u].end; break; }\n                if (!tr[u].nxt[c - 'a']) break;\n                u = tr[u].nxt[c - 'a'];\n                if (!tr[u].end.empty()) { rep = tr[u].end; break; }\n            }\n            if (!out.empty()) out.push_back(' ');\n            out += rep;\n        }\n        return out;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'trie-wildcard-search',
    title: 'Wildcard Dictionary Query (.)',
    topicId: 'tries',
    difficulty: 'Medium',
    description:
      'Build a dictionary from lowercase words, then answer queries where "." matches any single lowercase letter. Return boolean matching results per query.',
    input: 'String array words and string array queries.',
    output: 'Boolean array matching queries.',
    constraints: ['0 <= words.length, queries.length <= 2000', '1 <= length <= 25'],
    examples: [
      {
        input: '{"words":["bad","dad","mad"],"queries":["pad","bad",".ad","b.."]}',
        output: '[false,true,true,true]',
        explanation: '".ad" matches "bad"/"dad"/"mad"; "b.." matches "bad".',
      },
      {
        input: '{"words":["a"],"queries":["."]}',
        output: '[true]',
        explanation: 'Single wildcard character matches.',
      },
    ],
    edgeCases: [
      'Shorter word sharing prefix must not match longer query unless terminal matches exact length',
    ],
    signature: {
      method: 'wildcardMatches',
      params: [
        { name: 'words', type: 'string[]' },
        { name: 'queries', type: 'string[]' },
      ],
      returnType: 'bool[]',
    },
    prerequisites: ['tries'],
    hints: [
      'Insert words into Trie with isEnd flags.',
      'On ".", branch DFS across all active children at current Trie node.',
    ],
    pattern: 'Branching Trie Wildcard DFS',
    complexity: {
      time: 'O(sum(words) + q * 26^dots)',
      space: 'O(sum(words))',
      explanation: 'Direct child traversal except on wildcards.',
    },
    solution: {
      python:
        'class Solution:\n    def wildcardMatches(self, words: list[str], queries: list[str]) -> list[bool]:\n        root = {}\n        for w in words:\n            cur = root\n            for c in w: cur = cur.setdefault(c, {})\n            cur["#"] = True\n        def match(node, q, i):\n            if i == len(q): return "#" in node\n            if q[i] == ".": return any(k != "#" and match(nxt, q, i + 1) for k, nxt in node.items())\n            return q[i] in node and match(node[q[i]], q, i + 1)\n        return [match(root, q, 0) for q in queries]',
      javascript:
        'function wildcardMatches(words, queries) {\n  const root = {};\n  for (const w of words) { let c = root; for (const ch of w) c = (c[ch] = c[ch] || {}); c["#"] = true; }\n  const match = (n, q, i) => {\n    if (i === q.length) return Boolean(n["#"]);\n    if (q[i] === ".") return Object.keys(n).some((k) => k !== "#" && match(n[k], q, i + 1));\n    return Boolean(n[q[i]]) && match(n[q[i]], q, i + 1);\n  };\n  return queries.map((q) => match(root, q, 0));\n}',
      cpp: "class Solution {\n    struct Node { int nxt[26] = {}; bool end = false; };\npublic:\n    vector<bool> wildcardMatches(vector<string>& words, vector<string>& queries) {\n        vector<Node> tr(1);\n        for (const auto& w : words) {\n            int u = 0;\n            for (char c : w) { if (!tr[u].nxt[c - 'a']) { tr[u].nxt[c - 'a'] = (int)tr.size(); tr.emplace_back(); } u = tr[u].nxt[c - 'a']; }\n            tr[u].end = true;\n        }\n        function<bool(int, const string&, int)> dfs = [&](int u, const string& q, int i) -> bool {\n            if (i == (int)q.size()) return tr[u].end;\n            if (q[i] == '.') {\n                for (int c = 0; c < 26; c++) if (tr[u].nxt[c] && dfs(tr[u].nxt[c], q, i + 1)) return true;\n                return false;\n            }\n            int nx = tr[u].nxt[q[i] - 'a'];\n            return nx && dfs(nx, q, i + 1);\n        };\n        vector<bool> out;\n        for (const auto& q : queries) out.push_back(dfs(0, q, 0));\n        return out;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'trie-longest-word-prefix',
    title: 'Longest Word Built One Char at a Time',
    topicId: 'tries',
    difficulty: 'Medium',
    description:
      'Find the longest word in lowercase array words such that EVERY non-empty prefix of that word also appears in words. On length ties, return the lexicographically smallest word ("" if none).',
    input: 'String array words.',
    output: 'Longest valid chain word.',
    constraints: ['0 <= words.length <= 5000'],
    examples: [
      {
        input: '{"words":["w","wo","wor","worl","world"]}',
        output: '"world"',
        explanation: 'All prefixes exist in dictionary.',
      },
      {
        input: '{"words":["a","banana","app","appl","ap","apply","apple"]}',
        output: '"apple"',
        explanation: 'Both "apple" and "apply" tie length 5; "apple" < "apply".',
      },
    ],
    edgeCases: ['Empty words returns ""', 'Tie breaking favors smaller lexicographical string'],
    signature: {
      method: 'longestChainWord',
      params: [{ name: 'words', type: 'string[]' }],
      returnType: 'string',
    },
    prerequisites: ['tries'],
    hints: [
      'Insert all words into Trie; DFS from root only through nodes where isEnd == true!',
      'Traverse children in alphabetical a..z order so strict > best length handles ties naturally.',
    ],
    pattern: 'End-Constrained Trie DFS',
    complexity: {
      time: 'O(sum(len))',
      space: 'O(sum(len))',
      explanation: 'DFS touches only continuous terminal paths.',
    },
    solution: {
      python:
        'class Solution:\n    def longestChainWord(self, words: list[str]) -> str:\n        valid = {""}\n        best = ""\n        for w in sorted(words):\n            if w[:-1] in valid:\n                valid.add(w)\n                if len(w) > len(best): best = w\n        return best',
      javascript:
        'function longestChainWord(words) {\n  const valid = new Set([""]);\n  let best = "";\n  for (const w of [...words].sort()) {\n    if (valid.has(w.slice(0, -1))) {\n      valid.add(w);\n      if (w.length > best.length) best = w;\n    }\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    string longestChainWord(vector<string>& words) {\n        sort(words.begin(), words.end());\n        unordered_set<string> valid = {""};\n        string best;\n        for (const auto& w : words) {\n            if (valid.count(w.substr(0, w.size() - 1))) {\n                valid.insert(w);\n                if (w.size() > best.size()) best = w;\n            }\n        }\n        return best;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'trie-distinct-substrings',
    title: 'Count Distinct Non-Empty Substrings',
    topicId: 'tries',
    difficulty: 'Medium',
    description:
      'Using a suffix trie (inserting all suffixes of s), count the total number of distinct non-empty substrings of lowercase string s.',
    input: 'Lowercase string s.',
    output: 'Count of distinct non-empty substrings.',
    constraints: ['0 <= s.length <= 500'],
    examples: [
      {
        input: '{"s":"abab"}',
        output: '7',
        explanation: 'a, ab, aba, abab, b, ba, bab -> 7 distinct.',
      },
      { input: '{"s":"aaa"}', output: '3', explanation: 'a, aa, aaa -> 3.' },
    ],
    edgeCases: ['Empty string returns 0'],
    signature: {
      method: 'countDistinctSubstrings',
      params: [{ name: 's', type: 'string' }],
      returnType: 'int',
    },
    prerequisites: ['tries'],
    hints: [
      'Each newly created Trie node across inserting every suffix s[i..] corresponds bijectively to one unique substring!',
    ],
    pattern: 'Suffix-Insertion Trie Node Counting',
    complexity: {
      time: 'O(n^2)',
      space: 'O(n^2)',
      explanation: 'Counts unique Trie nodes excluding root.',
    },
    solution: {
      python:
        'class Solution:\n    def countDistinctSubstrings(self, s: str) -> int:\n        root = {}\n        nodes = 0\n        for i in range(len(s)):\n            cur = root\n            for j in range(i, len(s)):\n                c = s[j]\n                if c not in cur:\n                    cur[c] = {}; nodes += 1\n                cur = cur[c]\n        return nodes',
      javascript:
        'function countDistinctSubstrings(s) {\n  const root = {};\n  let nodes = 0;\n  for (let i = 0; i < s.length; i++) {\n    let cur = root;\n    for (let j = i; j < s.length; j++) {\n      const c = s[j];\n      if (!cur[c]) { cur[c] = {}; nodes++; }\n      cur = cur[c];\n    }\n  }\n  return nodes;\n}',
      cpp: "class Solution {\n    struct Node { int nxt[26] = {}; };\npublic:\n    int countDistinctSubstrings(string s) {\n        vector<Node> tr(1);\n        for (int i = 0; i < (int)s.size(); i++) {\n            int u = 0;\n            for (int j = i; j < (int)s.size(); j++) {\n                int c = s[j] - 'a';\n                if (!tr[u].nxt[c]) { tr[u].nxt[c] = (int)tr.size(); tr.emplace_back(); }\n                u = tr[u].nxt[c];\n            }\n        }\n        return (int)tr.size() - 1;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'boss-trie-max-xor',
    title: 'Boss: Maximum Bitwise XOR of Two Integers',
    topicId: 'tries',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Given non-empty array of non-negative integers nums, find the maximum possible bitwise XOR value nums[i] ^ nums[j] across any pair (i, j) in O(n * 31) time using a Binary Bitwise Trie.',
    input: 'Non-empty non-negative integer array nums.',
    output: 'Maximum pair XOR integer.',
    constraints: ['1 <= nums.length <= 50,000', '0 <= nums[i] <= 2^30'],
    examples: [
      { input: '{"nums":[3,10,5,25,2,8]}', output: '28', explanation: '5 ^ 25 = 28.' },
      {
        input: '{"nums":[14,70,53,83,49,91,36,80,92,51,66,70]}',
        output: '127',
        explanation: 'Matches optimal MSB divergence.',
      },
    ],
    edgeCases: ['Single-element array returns 0 (num ^ num)', 'Avoid quadratic nested loop'],
    signature: {
      method: 'maxPairXor',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['tries', 'bit-manipulation'],
    hints: [
      'Insert every integer MSB-first (bit 30 down to 0) into a 0/1 binary Trie.',
      'For each number, greedily walk the OPPOSITE bit (1 - b) at every level if child exists!',
    ],
    pattern: 'Binary MSB Bitwise Trie',
    complexity: {
      time: 'O(n * 31)',
      space: 'O(n * 31)',
      explanation: 'Constant 31 bit levels per array item.',
    },
    solution: {
      python:
        'class Solution:\n    def maxPairXor(self, nums: list[int]) -> int:\n        ch = [[-1, -1]]\n        for x in nums:\n            u = 0\n            for b in range(30, -1, -1):\n                bit = (x >> b) & 1\n                if ch[u][bit] == -1:\n                    ch[u][bit] = len(ch); ch.append([-1, -1])\n                u = ch[u][bit]\n        best = 0\n        for x in nums:\n            u = cur = 0\n            for b in range(30, -1, -1):\n                want = ((x >> b) & 1) ^ 1\n                if ch[u][want] != -1: cur |= (1 << b); u = ch[u][want]\n                else: u = ch[u][want ^ 1]\n            if cur > best: best = cur\n        return best',
      javascript:
        'function maxPairXor(nums) {\n  const left = [-1], right = [-1];\n  for (const x of nums) {\n    let u = 0;\n    for (let b = 30; b >= 0; b--) {\n      const bit = (x >> b) & 1;\n      const arr = bit ? right : left;\n      if (arr[u] === -1) { arr[u] = left.length; left.push(-1); right.push(-1); }\n      u = arr[u];\n    }\n  }\n  let best = 0;\n  for (const x of nums) {\n    let u = 0, cur = 0;\n    for (let b = 30; b >= 0; b--) {\n      const want = ((x >> b) & 1) ^ 1;\n      const wArr = want ? right : left;\n      const fArr = want ? left : right;\n      if (wArr[u] !== -1) { cur |= (1 << b); u = wArr[u]; } else u = fArr[u];\n    }\n    if (cur > best) best = cur;\n  }\n  return best;\n}',
      cpp: 'class Solution {\n    struct Node { int nxt[2] = {-1, -1}; };\npublic:\n    int maxPairXor(vector<int>& nums) {\n        vector<Node> tr(1);\n        for (int x : nums) {\n            int u = 0;\n            for (int b = 30; b >= 0; b--) {\n                int bit = (x >> b) & 1;\n                if (tr[u].nxt[bit] == -1) { tr[u].nxt[bit] = (int)tr.size(); tr.emplace_back(); }\n                u = tr[u].nxt[bit];\n            }\n        }\n        int best = 0;\n        for (int x : nums) {\n            int u = 0, cur = 0;\n            for (int b = 30; b >= 0; b--) {\n                int want = ((x >> b) & 1) ^ 1;\n                if (tr[u].nxt[want] != -1) { cur |= (1 << b); u = tr[u].nxt[want]; }\n                else u = tr[u].nxt[want ^ 1];\n            }\n            best = max(best, cur);\n        }\n        return best;\n    }\n};',
    },
  }),
];
