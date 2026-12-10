import type { Language, VisualizerKind } from './types';

export interface VisualizerMeta {
  title: string;
  subtitle: string;
  category:
    | 'Arrays & Strings'
    | 'Searching'
    | 'Sorting'
    | 'Algorithmic Patterns'
    | 'Linked Lists'
    | 'Stacks & Queues'
    | 'Recursion & Backtracking'
    | 'Trees & Heaps'
    | 'Graph Algorithms'
    | 'Dynamic Programming'
    | 'Advanced Data Structures';
  complexity: string;
}

export const VISUALIZER_CATEGORIES: VisualizerMeta['category'][] = [
  'Arrays & Strings',
  'Searching',
  'Sorting',
  'Algorithmic Patterns',
  'Linked Lists',
  'Stacks & Queues',
  'Recursion & Backtracking',
  'Trees & Heaps',
  'Graph Algorithms',
  'Dynamic Programming',
  'Advanced Data Structures',
];

export const VISUALIZER_META: Record<VisualizerKind, VisualizerMeta> = {
  variables: {
    title: 'Variable State Accumulation',
    subtitle: 'Watch a variable update through assignment steps',
    category: 'Arrays & Strings',
    complexity: 'O(n) time · O(1) space',
  },
  array: {
    title: 'Array Indexing & Traversal',
    subtitle: 'Step across contiguous memory positions',
    category: 'Arrays & Strings',
    complexity: 'O(n) time · O(1) space',
  },
  prefix: {
    title: 'Prefix Sums Array',
    subtitle: 'Precompute running cumulative sums for O(1) queries',
    category: 'Arrays & Strings',
    complexity: 'O(n) build · O(1) query · O(n) space',
  },
  kmp: {
    title: 'KMP String Matching',
    subtitle: 'Reuse prefix-border fallbacks without backtracking',
    category: 'Arrays & Strings',
    complexity: 'O(n + m) time · O(m) space',
  },
  'linear-search': {
    title: 'Linear Search',
    subtitle: 'Scan unsorted elements sequentially until matching target',
    category: 'Searching',
    complexity: 'O(n) time · O(1) space',
  },
  'binary-search': {
    title: 'Binary Search',
    subtitle: 'Discard half the sorted search interval per comparison',
    category: 'Searching',
    complexity: 'O(log n) time · O(1) space',
  },
  'bubble-sort': {
    title: 'Bubble Sort',
    subtitle: 'Repeatedly bubble larger elements right via adjacent swaps',
    category: 'Sorting',
    complexity: 'O(n²) time · O(1) space',
  },
  'selection-sort': {
    title: 'Selection Sort',
    subtitle: 'Select minimum unsorted element into the sorted prefix',
    category: 'Sorting',
    complexity: 'O(n²) comparisons · O(n) swaps · O(1) space',
  },
  'insertion-sort': {
    title: 'Insertion Sort',
    subtitle: 'Slide each incoming value backward into its sorted slot',
    category: 'Sorting',
    complexity: 'O(n²) worst · O(n) nearly-sorted · O(1) space',
  },
  'merge-sort': {
    title: 'Merge Sort',
    subtitle: 'Split recursively and merge sorted halves cleanly',
    category: 'Sorting',
    complexity: 'O(n log n) time · O(n) auxiliary space',
  },
  'quick-sort': {
    title: 'Quick Sort (Lomuto Partition)',
    subtitle: 'Partition around a pivot into <= and > subarrays',
    category: 'Sorting',
    complexity: 'O(n log n) average · O(n²) worst · O(log n) stack',
  },
  'two-pointers': {
    title: 'Two Pointers',
    subtitle: 'Converge inward from sorted endpoints to match target',
    category: 'Algorithmic Patterns',
    complexity: 'O(n) scan on sorted array · O(1) space',
  },
  'sliding-window': {
    title: 'Fixed Sliding Window',
    subtitle: 'Slide fixed-width boundaries incrementally without rescanning',
    category: 'Algorithmic Patterns',
    complexity: 'O(n) time · O(1) space',
  },
  greedy: {
    title: 'Greedy Interval Scheduling',
    subtitle: 'Pick earliest-finishing compatible intervals',
    category: 'Algorithmic Patterns',
    complexity: 'O(n log n) sort + O(n) scan',
  },
  'linked-list': {
    title: 'In-Place Linked List Reversal',
    subtitle: 'Reverse next links iteratively with prev, curr, and next',
    category: 'Linked Lists',
    complexity: 'O(n) time · O(1) pointer space',
  },
  stack: {
    title: 'Stack (LIFO)',
    subtitle: 'Push items onto the top and pop most recent first',
    category: 'Stacks & Queues',
    complexity: 'O(1) push/pop · O(n) storage',
  },
  'monotonic-stack': {
    title: 'Monotonic Stack (Next Greater)',
    subtitle: 'Pop violated elements so stack stays strictly ordered',
    category: 'Stacks & Queues',
    complexity: 'O(n) amortized time · O(n) space',
  },
  queue: {
    title: 'Queue (FIFO)',
    subtitle: 'Enqueue at the back and dequeue from the front',
    category: 'Stacks & Queues',
    complexity: 'O(1) enqueue/dequeue · O(n) storage',
  },
  recursion: {
    title: 'Recursion Call Stack',
    subtitle: 'Unwind nested frames down to the base case',
    category: 'Recursion & Backtracking',
    complexity: 'O(n) time · O(n) stack frames',
  },
  backtracking: {
    title: 'Backtracking Subsets Tree',
    subtitle: 'Branch include/exclude choices and undo on return',
    category: 'Recursion & Backtracking',
    complexity: 'O(n · 2ⁿ) time · O(n) depth',
  },
  inorder: {
    title: 'Binary Tree In-Order Traversal',
    subtitle: 'Visit left subtree, emit root, then visit right subtree',
    category: 'Trees & Heaps',
    complexity: 'O(n) time · O(h) stack space',
  },
  heap: {
    title: 'Binary Min-Heap Sift-Up',
    subtitle: 'Maintain smallest priority element at root index 0',
    category: 'Trees & Heaps',
    complexity: 'O(log n) insert · O(n) array storage',
  },
  bfs: {
    title: 'Breadth-First Search (BFS)',
    subtitle: 'Explore level by level using a FIFO queue',
    category: 'Trees & Heaps',
    complexity: 'O(V + E) time · O(V) queue space',
  },
  dfs: {
    title: 'Depth-First Search (DFS)',
    subtitle: 'Dive down each branch before backtracking via stack',
    category: 'Trees & Heaps',
    complexity: 'O(V + E) time · O(V) stack space',
  },
  'topological-sort': {
    title: "Kahn's Topological Sort (DAG)",
    subtitle: 'Peel zero-indegree prerequisites layer by layer',
    category: 'Graph Algorithms',
    complexity: 'O(V + E) time · O(V + E) space',
  },
  'shortest-path': {
    title: "Dijkstra's Shortest Path",
    subtitle: 'Settle closest frontier node and relax weighted edges',
    category: 'Graph Algorithms',
    complexity: 'O((V + E) log V) time · O(V + E) space',
  },
  dp: {
    title: '1D Dynamic Programming (Fibonacci)',
    subtitle: 'Tabulate base cases iteratively without recomputation',
    category: 'Dynamic Programming',
    complexity: 'O(n) time · O(n) table space',
  },
  'knapsack-dp': {
    title: '0/1 Knapsack 2D DP Table',
    subtitle: 'Compare exclude dp[i-1][w] vs include dp[i-1][w-wt] + val',
    category: 'Dynamic Programming',
    complexity: 'O(n · W) time · O(n · W) table',
  },
  'edit-distance-dp': {
    title: 'Levenshtein Edit Distance DP',
    subtitle: 'Fill 2D prefix table over insert, delete, and replace costs',
    category: 'Dynamic Programming',
    complexity: 'O(m · n) time · O(m · n) table',
  },
  trie: {
    title: 'Trie (Prefix Tree)',
    subtitle: 'Share word prefixes across tree nodes with counts',
    category: 'Advanced Data Structures',
    complexity: 'O(L) insert/query · O(total chars) space',
  },
  'union-find': {
    title: 'Disjoint Set Union (Union-Find)',
    subtitle: 'Merge connected components with union by size',
    category: 'Advanced Data Structures',
    complexity: 'O(α(n)) amortized · O(n) parent array',
  },
  fenwick: {
    title: 'Fenwick Tree (Binary Indexed Tree)',
    subtitle: 'Accumulate prefix buckets climbing j += j & -j',
    category: 'Advanced Data Structures',
    complexity: 'O(log n) update & prefix query · O(n) space',
  },
  segment: {
    title: 'Segment Tree Range Max',
    subtitle: 'Combine disjoint subtree intervals Bottom-Up',
    category: 'Advanced Data Structures',
    complexity: 'O(n) build · O(log n) update & query',
  },
};

export const TRACE_CODE_LANG: Record<VisualizerKind, Record<Language, readonly string[]>> = {
  variables: {
    python: ['score = values[0]', 'score = score + value', 'print(score)'],
    javascript: ['let score = values[0];', 'score = score + value;', 'console.log(score);'],
    cpp: ['int score = values[0];', 'score = score + value;', 'cout << score << "\\n";'],
  },
  array: {
    python: ['total = 0', 'for index in range(len(values)):', '    value = values[index]', '    total += value'],
    javascript: ['let total = 0;', 'for (let index = 0; index < values.length; index++) {', '  const value = values[index];', '  total += value; }'],
    cpp: ['long long total = 0;', 'for (size_t i = 0; i < values.size(); i++) {', '    int value = values[i];', '    total += value; }'],
  },
  'linear-search': {
    python: ['for index, value in enumerate(values):', '    if value == target:', '        return index', 'return -1'],
    javascript: ['for (let i = 0; i < values.length; i++) {', '  if (values[i] === target)', '    return i;', '} return -1;'],
    cpp: ['for (int i = 0; i < (int)values.size(); i++) {', '    if (values[i] == target)', '        return i;', '} return -1;'],
  },
  'binary-search': {
    python: [
      'left, right = 0, len(values) - 1',
      'while left <= right:',
      '    mid = (left + right) // 2',
      '    if values[mid] == target: return mid',
      '    if values[mid] < target: left = mid + 1',
      '    else: right = mid - 1',
      'return -1',
    ],
    javascript: [
      'let left = 0, right = values.length - 1;',
      'while (left <= right) {',
      '  const mid = (left + right) >> 1;',
      '  if (values[mid] === target) return mid;',
      '  if (values[mid] < target) left = mid + 1;',
      '  else right = mid - 1;',
      '} return -1;',
    ],
    cpp: [
      'int left = 0, right = (int)values.size() - 1;',
      'while (left <= right) {',
      '    int mid = left + (right - left) / 2;',
      '    if (values[mid] == target) return mid;',
      '    if (values[mid] < target) left = mid + 1;',
      '    else right = mid - 1;',
      '} return -1;',
    ],
  },
  'bubble-sort': {
    python: [
      'for end in range(len(values)-1, 0, -1):',
      '    for index in range(end):',
      '        if values[index] > values[index+1]:',
      '            swap(values[index], values[index+1])',
    ],
    javascript: [
      'for (let end = values.length - 1; end > 0; end--)',
      '  for (let i = 0; i < end; i++)',
      '    if (values[i] > values[i + 1])',
      '      [values[i], values[i + 1]] = [values[i + 1], values[i]];',
    ],
    cpp: [
      'for (int end = (int)values.size() - 1; end > 0; end--)',
      '    for (int i = 0; i < end; i++)',
      '        if (values[i] > values[i + 1])',
      '            swap(values[i], values[i + 1]);',
    ],
  },
  'selection-sort': {
    python: [
      'for i in range(len(a) - 1):',
      '    min_i = i',
      '    for j in range(i + 1, len(a)):',
      '        if a[j] < a[min_i]: min_i = j',
      '    a[i], a[min_i] = a[min_i], a[i]',
    ],
    javascript: [
      'for (let i = 0; i < a.length - 1; i++) {',
      '  let minI = i;',
      '  for (let j = i + 1; j < a.length; j++)',
      '    if (a[j] < a[minI]) minI = j;',
      '  [a[i], a[minI]] = [a[minI], a[i]]; }',
    ],
    cpp: [
      'for (int i = 0; i < (int)a.size() - 1; i++) {',
      '    int minI = i;',
      '    for (int j = i + 1; j < (int)a.size(); j++)',
      '        if (a[j] < a[minI]) minI = j;',
      '    swap(a[i], a[minI]); }',
    ],
  },
  'insertion-sort': {
    python: [
      'for i in range(1, len(a)):',
      '    key, j = a[i], i - 1',
      '    while j >= 0 and a[j] > key:',
      '        a[j + 1] = a[j]; j -= 1',
      '    a[j + 1] = key',
    ],
    javascript: [
      'for (let i = 1; i < a.length; i++) {',
      '  const key = a[i]; let j = i - 1;',
      '  while (j >= 0 && a[j] > key) {',
      '    a[j + 1] = a[j]; j--; }',
      '  a[j + 1] = key; }',
    ],
    cpp: [
      'for (int i = 1; i < (int)a.size(); i++) {',
      '    int key = a[i], j = i - 1;',
      '    while (j >= 0 && a[j] > key) {',
      '        a[j + 1] = a[j]; j--; }',
      '    a[j + 1] = key; }',
    ],
  },
  'merge-sort': {
    python: [
      'def merge_sort(l, r):',
      '    if l >= r: return',
      '    mid = (l + r) // 2',
      '    merge_sort(l, mid); merge_sort(mid + 1, r)',
      '    merge_halves(a, l, mid, r)',
    ],
    javascript: [
      'function mergeSort(l, r) {',
      '  if (l >= r) return;',
      '  const mid = (l + r) >> 1;',
      '  mergeSort(l, mid); mergeSort(mid + 1, r);',
      '  mergeHalves(a, l, mid, r); }',
    ],
    cpp: [
      'void mergeSort(vector<int>& a, int l, int r) {',
      '    if (l >= r) return;',
      '    int mid = l + (r - l) / 2;',
      '    mergeSort(a, l, mid); mergeSort(a, mid + 1, r);',
      '    mergeHalves(a, l, mid, r); }',
    ],
  },
  'quick-sort': {
    python: [
      'def quicksort(lo, hi):',
      '    if lo >= hi: return',
      '    pivot = a[hi]; i = lo',
      '    for j in range(lo, hi): if a[j] <= pivot: swap(i, j); i += 1',
      '    swap(i, hi); quicksort(lo, i - 1); quicksort(i + 1, hi)',
    ],
    javascript: [
      'function quickSort(lo, hi) {',
      '  if (lo >= hi) return;',
      '  const pivot = a[hi]; let i = lo;',
      '  for (let j = lo; j < hi; j++) if (a[j] <= pivot) swap(i++, j);',
      '  swap(i, hi); quickSort(lo, i - 1); quickSort(i + 1, hi); }',
    ],
    cpp: [
      'void quickSort(vector<int>& a, int lo, int hi) {',
      '    if (lo >= hi) return;',
      '    int pivot = a[hi], i = lo;',
      '    for (int j = lo; j < hi; j++) if (a[j] <= pivot) swap(a[i++], a[j]);',
      '    swap(a[i], a[hi]); quickSort(a, lo, i - 1); quickSort(a, i + 1, hi); }',
    ],
  },
  'two-pointers': {
    python: [
      'left, right = 0, len(values) - 1',
      'while left < right:',
      '    total = values[left] + values[right]',
      '    if total == target: return left, right',
      '    if total < target: left += 1',
      '    else: right -= 1',
    ],
    javascript: [
      'let left = 0, right = values.length - 1;',
      'while (left < right) {',
      '  const total = values[left] + values[right];',
      '  if (total === target) return [left, right];',
      '  if (total < target) left++;',
      '  else right--; }',
    ],
    cpp: [
      'int left = 0, right = (int)values.size() - 1;',
      'while (left < right) {',
      '    int total = values[left] + values[right];',
      '    if (total == target) return {left, right};',
      '    if (total < target) left++;',
      '    else right--; }',
    ],
  },
  'sliding-window': {
    python: [
      'window = sum(values[:width])',
      'best = window',
      'for right in range(width, len(values)):',
      '    window += values[right] - values[right-width]',
      '    best = max(best, window)',
    ],
    javascript: [
      'let window = sum(values.slice(0, width));',
      'let best = window;',
      'for (let right = width; right < values.length; right++) {',
      '  window += values[right] - values[right - width];',
      '  best = Math.max(best, window); }',
    ],
    cpp: [
      'int window = accumulate(v.begin(), v.begin() + width, 0);',
      'int best = window;',
      'for (int right = width; right < (int)v.size(); right++) {',
      '    window += v[right] - v[right - width];',
      '    best = max(best, window); }',
    ],
  },
  stack: {
    python: ['stack = []', 'for value in values: stack.append(value)', 'while stack:', '    value = stack.pop()'],
    javascript: ['const stack = [];', 'for (const v of values) stack.push(v);', 'while (stack.length) {', '  const v = stack.pop(); }'],
    cpp: ['vector<int> st;', 'for (int v : values) st.push_back(v);', 'while (!st.empty()) {', '    int v = st.back(); st.pop_back(); }'],
  },
  'monotonic-stack': {
    python: [
      'st = []; nge = [-1] * len(a)',
      'for i, x in enumerate(a):',
      '    while st and a[st[-1]] < x:',
      '        nge[st.pop()] = x',
      '    st.append(i)',
    ],
    javascript: [
      'const st = [], nge = new Array(a.length).fill(-1);',
      'for (let i = 0; i < a.length; i++) {',
      '  while (st.length && a[st[st.length - 1]] < a[i])',
      '    nge[st.pop()] = a[i];',
      '  st.push(i); }',
    ],
    cpp: [
      'vector<int> st, nge(a.size(), -1);',
      'for (int i = 0; i < (int)a.size(); i++) {',
      '    while (!st.empty() && a[st.back()] < a[i]) {',
      '        nge[st.back()] = a[i]; st.pop_back(); }',
      '    st.push_back(i); }',
    ],
  },
  queue: {
    python: ['queue = deque()', 'for value in values: queue.append(value)', 'while queue:', '    value = queue.popleft()'],
    javascript: ['const queue = [];', 'for (const v of values) queue.push(v);', 'while (queue.length) {', '  const v = queue.shift(); }'],
    cpp: ['queue<int> q;', 'for (int v : values) q.push(v);', 'while (!q.empty()) {', '    int v = q.front(); q.pop(); }'],
  },
  recursion: {
    python: ['def factorial(n):', '    if n <= 1: return 1', '    return n * factorial(n - 1)'],
    javascript: ['function factorial(n) {', '  if (n <= 1) return 1;', '  return n * factorial(n - 1); }'],
    cpp: ['long long factorial(int n) {', '    if (n <= 1) return 1;', '    return n * factorial(n - 1); }'],
  },
  dfs: {
    python: ['stack = [0]', 'while stack:', '    node = stack.pop()', '    for child in (right(node), left(node)):', '        if child exists: stack.append(child)'],
    javascript: ['const stack = [0];', 'while (stack.length) {', '  const node = stack.pop();', '  for (const child of [right(node), left(node)])', '    if (child < n) stack.push(child); }'],
    cpp: ['vector<int> st = {0};', 'while (!st.empty()) {', '    int node = st.back(); st.pop_back();', '    for (int child : {2*node+2, 2*node+1})', '        if (child < n) st.push_back(child); }'],
  },
  bfs: {
    python: [
      'queue = deque([0]); seen = {0}',
      'while queue:',
      '    node = queue.popleft()',
      '    for neighbor in neighbors[node]:',
      '        if neighbor not in seen:',
      '            seen.add(neighbor); queue.append(neighbor)',
    ],
    javascript: [
      'const q = [0], seen = new Set([0]);',
      'while (q.length) {',
      '  const node = q.shift();',
      '  for (const nbr of adj[node])',
      '    if (!seen.has(nbr)) {',
      '      seen.add(nbr); q.push(nbr); } }',
    ],
    cpp: [
      'queue<int> q; q.push(0); seen[0] = true;',
      'while (!q.empty()) {',
      '    int node = q.front(); q.pop();',
      '    for (int nbr : adj[node])',
      '        if (!seen[nbr]) {',
      '            seen[nbr] = true; q.push(nbr); } }',
    ],
  },
  dp: {
    python: ['dp[0], dp[1] = 0, 1', 'for index in range(2, size):', '    dp[index] = dp[index-1] + dp[index-2]', 'return dp'],
    javascript: ['dp[0] = 0; dp[1] = 1;', 'for (let i = 2; i < size; i++)', '  dp[i] = dp[i - 1] + dp[i - 2];', 'return dp;'],
    cpp: ['dp[0] = 0; dp[1] = 1;', 'for (int i = 2; i < size; i++)', '    dp[i] = dp[i - 1] + dp[i - 2];', 'return dp;'],
  },
  'topological-sort': {
    python: [
      'q = deque(u for u in V if indeg[u] == 0)',
      'while q:',
      '    u = q.popleft(); order.append(u)',
      '    for v in adj[u]: indeg[v] -= 1',
      '        if indeg[v] == 0: q.append(v)',
    ],
    javascript: [
      'const q = vertices.filter((u) => indeg[u] === 0);',
      'while (q.length) {',
      '  const u = q.shift(); order.push(u);',
      '  for (const v of adj[u]) if (--indeg[v] === 0)',
      '    q.push(v); }',
    ],
    cpp: [
      'queue<int> q; for (int u : V) if (!indeg[u]) q.push(u);',
      'while (!q.empty()) {',
      '    int u = q.front(); q.pop(); order.push_back(u);',
      '    for (int v : adj[u]) if (--indeg[v] == 0)',
      '        q.push(v); }',
    ],
  },
  'knapsack-dp': {
    python: [
      'dp = [[0]*(cap+1) for _ in range(n+1)]',
      'for i in range(1, n + 1):',
      '    for w in range(cap + 1):',
      '        dp[i][w] = dp[i - 1][w]',
      '        if wt[i-1] <= w: dp[i][w] = max(dp[i][w], dp[i-1][w-wt[i-1]] + val[i-1])',
    ],
    javascript: [
      'const dp = Array.from({ length: n + 1 }, () => new Array(cap + 1).fill(0));',
      'for (let i = 1; i <= n; i++)',
      '  for (let w = 0; w <= cap; w++) {',
      '    dp[i][w] = dp[i - 1][w];',
      '    if (wt[i - 1] <= w) dp[i][w] = Math.max(dp[i][w], dp[i - 1][w - wt[i - 1]] + val[i - 1]); }',
    ],
    cpp: [
      'vector<vector<int>> dp(n + 1, vector<int>(cap + 1, 0));',
      'for (int i = 1; i <= n; i++)',
      '    for (int w = 0; w <= cap; w++) {',
      '        dp[i][w] = dp[i - 1][w];',
      '        if (wt[i - 1] <= w) dp[i][w] = max(dp[i][w], dp[i - 1][w - wt[i - 1]] + val[i - 1]); }',
    ],
  },
  'edit-distance-dp': {
    python: [
      'init base row dp[0][j] = j and col dp[i][0] = i',
      'for i in 1..m, j in 1..n:',
      '    if s[i-1] == t[j-1]: dp[i][j] = dp[i-1][j-1]',
      '    else: dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])',
      'return dp[m][n]',
    ],
    javascript: [
      'for (let i = 0; i <= m; i++) dp[i][0] = i; for (let j = 0; j <= n; j++) dp[0][j] = j;',
      'for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {',
      '  if (s[i - 1] === t[j - 1]) dp[i][j] = dp[i - 1][j - 1];',
      '  else dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]); }',
      'return dp[m][n];',
    ],
    cpp: [
      'for (int i = 0; i <= m; i++) dp[i][0] = i; for (int j = 0; j <= n; j++) dp[0][j] = j;',
      'for (int i = 1; i <= m; i++) for (int j = 1; j <= n; j++) {',
      '    if (s[i - 1] == t[j - 1]) dp[i][j] = dp[i - 1][j - 1];',
      '    else dp[i][j] = 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]}); }',
      'return dp[m][n];',
    ],
  },
  inorder: {
    python: ['def visit(i):', '    if i >= n: return', '    visit(2 * i + 1)', '    emit(values[i])', '    visit(2 * i + 2)'],
    javascript: ['function visit(i) {', '  if (i >= n) return;', '  visit(2 * i + 1);', '  emit(values[i]);', '  visit(2 * i + 2); }'],
    cpp: ['void visit(int i) {', '    if (i >= n) return;', '    visit(2 * i + 1);', '    out.push_back(values[i]);', '    visit(2 * i + 2); }'],
  },
  segment: {
    python: ['def build(l, r):', '    if l == r: return values[l]', '    mid = (l + r) // 2', '    a = build(l, mid); b = build(mid + 1, r)', '    return max(a, b)'],
    javascript: ['function build(l, r) {', '  if (l === r) return values[l];', '  const mid = (l + r) >> 1;', '  const a = build(l, mid), b = build(mid + 1, r);', '  return Math.max(a, b); }'],
    cpp: ['int build(int l, int r) {', '    if (l == r) return values[l];', '    int mid = l + (r - l) / 2;', '    int a = build(l, mid), b = build(mid + 1, r);', '    return max(a, b); }'],
  },
  greedy: {
    python: ['sort intervals by finish time', 'for start, finish in intervals:', '    if start < last_finish: continue', '    select(start, finish); last_finish = finish'],
    javascript: ['intervals.sort((a, b) => a[1] - b[1]);', 'for (const [s, f] of intervals) {', '  if (s < lastFinish) continue;', '  picked.push([s, f]); lastFinish = f; }'],
    cpp: ['sort(ivs.begin(), ivs.end(), cmpByEnd);', 'for (auto [s, f] : ivs) {', '    if (s < lastFinish) continue;', '    picked++; lastFinish = f; }', ],
  },
  trie: {
    python: ['root = Node()', 'for label in labels:', '    for ch in label: node = node.child(ch)', '        node.count += 1'],
    javascript: ['const root = new TrieNode();', 'for (const label of labels)', '  for (const ch of label) { node = node.child(ch);', '    node.count++; }'],
    cpp: ['int cur = 0;', 'for (const string& label : labels)', '    for (char ch : label) { cur = nextNode(cur, ch);', '        trie[cur].count++; }'],
  },
  kmp: {
    python: [
      'build lps border table for pattern',
      'for ch in text:',
      '    while j and ch != pattern[j]: j = lps[j - 1]',
      '    if ch == pattern[j]: j += 1',
      '    if j == m: matches += 1; j = lps[j - 1]',
    ],
    javascript: [
      'const lps = buildLPS(pattern);',
      'for (const ch of text) {',
      '  while (j && ch !== pattern[j]) j = lps[j - 1];',
      '  if (ch === pattern[j]) j++;',
      '  if (j === m) { matches++; j = lps[j - 1]; } }',
    ],
    cpp: [
      'vector<int> lps = buildLPS(pattern);',
      'for (char ch : text) {',
      '    while (j && ch != pattern[j]) j = lps[j - 1];',
      '    if (ch == pattern[j]) j++;',
      '    if (j == m) { matches++; j = lps[j - 1]; } }',
    ],
  },
  'linked-list': {
    python: ['prev, node = None, head', 'while node:', '    nxt = node.next', '    node.next = prev', '    prev, node = node, nxt', 'head = prev'],
    javascript: ['let prev = null, node = head;', 'while (node) {', '  const nxt = node.next;', '  node.next = prev;', '  prev = node; node = nxt; }', 'head = prev;'],
    cpp: ['ListNode *prev = nullptr, *node = head;', 'while (node) {', '    ListNode* nxt = node->next;', '    node->next = prev;', '    prev = node; node = nxt; }', 'head = prev;'],
  },
  backtracking: {
    python: ['def dfs(index, chosen):', '    if index == n: emit(chosen); return', '    dfs(index + 1, chosen)', '    chosen.append(values[index])', '    dfs(index + 1, chosen); chosen.pop()'],
    javascript: ['function dfs(index, chosen) {', '  if (index === n) { emit([...chosen]); return; }', '  dfs(index + 1, chosen);', '  chosen.push(values[index]);', '  dfs(index + 1, chosen); chosen.pop(); }'],
    cpp: ['void dfs(int index, vector<int>& chosen) {', '    if (index == n) { out.push_back(chosen); return; }', '    dfs(index + 1, chosen);', '    chosen.push_back(values[index]);', '    dfs(index + 1, chosen); chosen.pop_back(); }'],
  },
  'shortest-path': {
    python: ['dist[start] = 0', 'pick unsettled u with minimum dist[u]', 'mark u settled', 'for v, w in adj[u]:', '    dist[v] = min(dist[v], dist[u] + w)'],
    javascript: ['dist[start] = 0;', 'pick unsettled u with minimum dist[u];', 'settled[u] = true;', 'for (const [v, w] of adj[u])', '  dist[v] = Math.min(dist[v], dist[u] + w);'],
    cpp: ['dist[start] = 0;', 'auto [d, u] = pq.top(); pq.pop();', 'if (d > dist[u]) continue;', 'for (auto [v, w] : adj[u])', '    dist[v] = min(dist[v], dist[u] + w);'],
  },
  'union-find': {
    python: ['parent = list(range(n)); size = [1]*n', 'for u, v in edges:', '    a, b = find(u), find(v)', '    if a != b: union(a, b); comps -= 1', 'return comps'],
    javascript: ['init parent[i] = i, size[i] = 1;', 'for (const [u, v] of edges) {', '  const a = find(u), b = find(v);', '  if (a !== b) { mergeSmallerIntoLarger(a, b); comps--; }', '} return comps;'],
    cpp: ['iota(p.begin(), p.end(), 0); fill(sz.begin(), sz.end(), 1);', 'for (auto [u, v] : edges) {', '    int a = find(u), b = find(v);', '    if (a != b) { merge(a, b); comps--; }', '} return comps;'],
  },
  prefix: {
    python: ['prefix = [0]', 'for value in values:', '    prefix.append(prefix[-1] + value)', 'return prefix'],
    javascript: ['const prefix = [0];', 'for (const value of values)', '  prefix.push(prefix[prefix.length - 1] + value);', 'return prefix;'],
    cpp: ['vector<long long> pref(1, 0);', 'for (int x : values)', '    pref.push_back(pref.back() + x);', 'return pref;'],
  },
  heap: {
    python: ['heap = []', 'for value in values:', '    heap.append(value)', '    sift_up(heap, len(heap) - 1)'],
    javascript: ['const heap = [];', 'for (const value of values) {', '  heap.push(value);', '  while (parent > value) swap(child, parent); }'],
    cpp: ['vector<int> heap;', 'for (int v : values) {', '    heap.push_back(v);', '    push_heap(heap.begin(), heap.end(), greater<int>()); }'],
  },
  fenwick: {
    python: ['tree = [0] * (n + 1)', 'for i, v in enumerate(values):', '    j = i + 1', '    while j <= n: tree[j] += v; j += j & -j'],
    javascript: ['const tree = new Array(n + 1).fill(0);', 'for (let i = 0; i < n; i++) {', '  let j = i + 1;', '  while (j <= n) { tree[j] += values[i]; j += j & -j; } }'],
    cpp: ['vector<int> bit(n + 1, 0);', 'for (int i = 0; i < n; i++) {', '    int j = i + 1;', '    while (j <= n) { bit[j] += values[i]; j += j & -j; } }'],
  },
};
