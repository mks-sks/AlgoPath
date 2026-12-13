import type { Lesson, Topic } from '@/lib/types';

export const newTopics: Topic[] = [
  {
    id: 'matrices',
    moduleId: 'essential-structures',
    title: '2D Matrices & Grids',
    description: 'Navigate rows, columns, diagonals, and in-place grid transformations.',
    why: 'Images, game boards, spreadsheets, and grid maps are all stored as 2D arrays where clean coordinate indexing avoids off-by-one bugs.',
    analogy: 'A spreadsheet uses a row number and column letter to pinpoint every cell.',
    prerequisites: ['arrays'],
    objectives: [
      'Traverse grids row-by-row, column-by-column, and diagonally.',
      'Use direction vectors dr/dc cleanly with bounds checks.',
      'Rotate and transpose square matrices in place.',
    ],
    lessonIds: ['matrix-traversal', 'matrix-rotations'],
    icon: 'boxes',
    color: 'blue',
    stage: 2,
  },
  {
    id: 'strings',
    moduleId: 'essential-structures',
    title: 'Strings & Character Patterns',
    description: 'Manipulate text efficiently with frequency arrays, two-end scans, and builders.',
    why: 'String parsing, validation, anagram grouping, and palindrome detection appear in every stage of technical interviews.',
    analogy:
      'Think of a word as an indexed strip of letter tiles where a 26-slot frequency tray tracks letter counts.',
    prerequisites: ['arrays'],
    objectives: [
      'Avoid O(n^2) repeated string concatenation inside loops.',
      'Check palindromes and anagrams using frequency arrays.',
      'Process substrings and tokens cleanly in C++, Python, and JavaScript.',
    ],
    lessonIds: ['string-manipulation', 'string-anagrams-palindromes'],
    icon: 'code',
    color: 'sage',
    stage: 2,
  },
  {
    id: 'monotonic-stacks',
    moduleId: 'essential-structures',
    title: 'Monotonic Stacks',
    description: 'Find the nearest greater or smaller element in O(n) single pass.',
    why: 'Maintaining elements in strictly increasing or decreasing order inside a stack eliminates nested scans for span and histogram problems.',
    analogy:
      'Look across a skyline of buildings: a taller building permanently blocks shorter buildings behind it from view.',
    prerequisites: ['stacks'],
    objectives: [
      'Maintain a monotonic stack invariant.',
      'Solve Next Greater Element and span problems in linear time.',
      'Explain why amortized cost is O(n) despite an inner while loop.',
    ],
    lessonIds: ['monotonic-stack-nge'],
    icon: 'layers',
    color: 'violet',
    stage: 2,
  },
  {
    id: 'bit-manipulation',
    moduleId: 'fundamental-algorithms',
    title: 'Bit Manipulation & Masks',
    description: 'Use binary operators, XOR properties, and bitmasks for compact state.',
    why: 'Bit operations execute in a single CPU cycle, power parity/mask tricks, and encode small subsets for dynamic programming.',
    analogy:
      'A row of 32 light switches fits inside a single integer where each bit turns one option on or off.',
    prerequisites: ['arrays', 'complexity'],
    objectives: [
      'Apply &, |, ^, ~, <<, and >> cleanly.',
      'Use XOR self-cancellation to find unique items in O(1) space.',
      'Check, set, clear, and iterate subset bitmasks.',
    ],
    lessonIds: ['bit-basics-masks', 'bit-xor-tricks'],
    icon: 'code',
    color: 'amber',
    stage: 3,
  },
  {
    id: 'advanced-graphs',
    moduleId: 'advanced-algorithms',
    title: 'MST, SCC & Eulerian Paths',
    description: 'Connect networks cheaply, decompose directed cycles, and traverse every edge.',
    why: 'Real network layout, dependency condensation, and routing require spanning trees, strongly connected components, and Eulerian tours.',
    analogy:
      'Connecting all neighborhoods with minimum cable length is an MST; collapsing mutually reachable one-way blocks gives SCCs.',
    prerequisites: ['graph-traversal', 'union-find', 'shortest-paths'],
    objectives: [
      'Build Minimum Spanning Trees with Kruskal and Prim.',
      'Identify Strongly Connected Components using Kosaraju/Tarjan.',
      'Recognize degree conditions for Eulerian trails and circuits.',
    ],
    lessonIds: ['mst-kruskal-prim', 'scc-eulerian-paths'],
    icon: 'network',
    color: 'blue',
    stage: 6,
  },
  {
    id: 'interview-patterns',
    moduleId: 'interview-mastery',
    title: 'Multi-Concept Synthesis',
    description: 'Combine hash maps, linked lists, heaps, and sweep lines in design problems.',
    why: 'Senior interview and hard OA problems rarely use one pattern alone; they compose two structures to meet O(1) or O(log n) bounds.',
    analogy:
      'A high-speed cache pairs an index card box (hash map) with a prioritized conveyor belt (doubly linked list).',
    prerequisites: ['dynamic-programming', 'heaps', 'linked-lists', 'two-sum'],
    objectives: [
      'Combine Hash Map + Doubly Linked List for O(1) LRU eviction.',
      'Use event sorting and sweep-line invariants on intervals.',
      'Compose binary search with greedy feasibility checks.',
    ],
    lessonIds: ['lru-lfu-design', 'sweep-line-synthesis'],
    icon: 'workflow',
    color: 'violet',
    stage: 7,
  },
  {
    id: 'oa-readiness',
    moduleId: 'interview-mastery',
    title: 'OA Speed & Constraints Mastery',
    description:
      'Infer complexity targets from constraints and write bulletproof standard I/O solutions.',
    why: 'Timed online assessments penalize integer overflow, slow I/O, and missed corner cases just as much as wrong algorithms.',
    analogy:
      'Reading constraint bounds before coding is like checking bridge weight limits before picking a vehicle.',
    prerequisites: ['interview-patterns', 'advanced-graphs'],
    objectives: [
      'Map constraint sizes (n <= 20, 10^3, 10^5, 10^9) to target Big-O.',
      'Parse multi-line stdio inputs accurately in C++17, Python, and JS.',
      'Verify boundary cases systematically before submitting.',
    ],
    lessonIds: ['oa-constraints-complexity', 'oa-stdio-patterns'],
    icon: 'code',
    color: 'sage',
    stage: 7,
  },
];

export const expandedTopicLessons: Record<string, string[]> = {
  queues: ['queues-walkthrough', 'monotonic-queue-window'],
  sorting: [
    'sorting-neighbors',
    'sorting-selection-insertion',
    'sorting-merge-sort',
    'sorting-quick-sort',
    'sorting-counting-comparators',
  ],
  'binary-search': [
    'binary-search-halves',
    'first-capacity-walkthrough',
    'binary-search-bounds',
    'binary-search-rotated',
    'binary-search-on-answer',
  ],
  trees: ['trees-walkthrough', 'tree-traversals-depth', 'bst-lca-paths'],
  'graph-traversal': [
    'graph-representations',
    'bfs-first-arrival',
    'dfs-components',
    'graph-cycle-bipartite',
    'graph-topological-sort',
  ],
  'shortest-paths': [
    'shortest-paths-walkthrough',
    'bellman-ford-negative',
    'floyd-warshall-all-pairs',
  ],
  'dynamic-programming': [
    'dp-memo-tabulation',
    'dp-1d-2d-grid',
    'dp-knapsack-subsequence',
    'dp-lis-lcs',
    'edit-distance-prefixes',
    'dp-interval-state-bitmask',
  ],
  'advanced-strings': ['advanced-strings-walkthrough', 'string-rolling-hash'],
};

const cppMain = (body: string) =>
  `#include <algorithm>\n#include <iostream>\n#include <queue>\n#include <stack>\n#include <string>\n#include <unordered_map>\n#include <vector>\nusing namespace std;\n\n${body}`;

export const expandedLessons: Lesson[] = [
  {
    id: 'matrix-traversal',
    topicId: 'matrices',
    title: 'Grid traversal and direction vectors',
    subtitle: 'Visit 2D grids cleanly without repeating four if-statements.',
    minutes: 10,
    objective:
      'Index a 2D matrix by (row, col) and visit orthogonal neighbors with direction arrays.',
    explanation: [
      'A matrix stores R rows and C columns as a list of lists (vector<vector<int>> in C++). Always check grid.empty() before reading grid[0].size().',
      'Row-major traversal visits row r from 0 to R-1 and column c from 0 to C-1. Diagonal checks examine r == c (main diagonal) or r + c == n - 1 (anti-diagonal).',
      'When stepping up, down, left, or right from (r, c), store dr = {-1, 1, 0, 0} and dc = {0, 0, -1, 1} in an array instead of copy-pasting four movement blocks. Verify 0 <= nr < R and 0 <= nc < C before accessing grid[nr][nc].',
    ],
    analogy:
      'Moving on a chessboard uses a compact table of allowed row and column offsets rather than separate rules for each direction.',
    example: {
      cpp: cppMain(
        'int sumNeighbors(const vector<vector<int>>& g, int r, int c) {\n    int R = g.size(), C = g[0].size(), sum = 0;\n    int dr[] = {-1, 1, 0, 0}, dc[] = {0, 0, -1, 1};\n    for (int d = 0; d < 4; d++) {\n        int nr = r + dr[d], nc = c + dc[d];\n        if (nr >= 0 && nr < R && nc >= 0 && nc < C) sum += g[nr][nc];\n    }\n    return sum;\n}',
      ),
      python:
        'def sum_neighbors(g, r, c):\n    R, C = len(g), len(g[0])\n    total = 0\n    for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:\n        nr, nc = r + dr, c + dc\n        if 0 <= nr < R and 0 <= nc < C:\n            total += g[nr][nc]\n    return total',
      javascript:
        'function sumNeighbors(g, r, c) {\n  const R = g.length, C = g[0].length;\n  let total = 0;\n  for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {\n    const nr = r + dr, nc = c + dc;\n    if (nr >= 0 && nr < R && nc >= 0 && nc < C) total += g[nr][nc];\n  }\n  return total;\n}',
    },
    walkthrough: [
      'Read dimensions R and C once at the start.',
      'Loop over the 4 direction pairs (dr, dc).',
      'Guard nr and nc against [0, R) and [0, C) before reading g[nr][nc].',
    ],
    question: {
      prompt:
        'For a 4x4 grid indexed 0..3, which cells lie on the anti-diagonal from top-right to bottom-left?',
      options: ['Cells with r == c', 'Cells with r + c == 3', 'Cells with r - c == 1'],
      answer: 1,
      explanation: 'At (0, 3), (1, 2), (2, 1), and (3, 0), the sum r + c is always n - 1 = 3.',
    },
    challenge:
      'Walk the outer boundary of an R×C matrix in spiral order without revisiting corners.',
    summary: [
      'Check empty grids before accessing g[0].',
      'Use direction offset pairs for 4-way and 8-way moves.',
      'Validate both row and column bounds before indexing.',
    ],
    glossary: ['matrix', 'index', 'traversal'],
    visualizer: 'array',
    problemId: 'matrix-diagonal-sum',
  },
  {
    id: 'matrix-rotations',
    topicId: 'matrices',
    title: 'Transpose and in-place matrix rotation',
    subtitle: 'Rotate an n×n grid 90 degrees with O(1) extra space.',
    minutes: 12,
    objective:
      'Decompose a 90-degree clockwise matrix rotation into transpose followed by row reversal.',
    explanation: [
      'Rotating an n×n matrix clockwise by 90 degrees moves element (r, c) to (c, n - 1 - r). Allocating a copy uses O(n^2) extra space, which works, yet an in-place rotation uses O(1) auxiliary space.',
      'First transpose the matrix across its main diagonal by swapping m[i][j] and m[j][i] for every pair with j > i. Remember to loop j from i + 1 to n - 1; swapping across the full matrix swaps twice and undoes itself!',
      'Second, reverse each row from left to right. Transpose maps (r, c) to (c, r), and row reversal maps (c, r) to (c, n - 1 - r) — the exact clockwise rotation.',
    ],
    analogy:
      'Flipping a square photo diagonally and then horizontally leaves it rotated a quarter-turn clockwise.',
    example: {
      cpp: cppMain(
        'void rotate90(vector<vector<int>>& m) {\n    int n = m.size();\n    for (int i = 0; i < n; i++)\n        for (int j = i + 1; j < n; j++) swap(m[i][j], m[j][i]);\n    for (auto& row : m) reverse(row.begin(), row.end());\n}',
      ),
      python:
        'def rotate90(m):\n    n = len(m)\n    for i in range(n):\n        for j in range(i + 1, n):\n            m[i][j], m[j][i] = m[j][i], m[i][j]\n    for row in m:\n        row.reverse()',
      javascript:
        'function rotate90(m) {\n  const n = m.length;\n  for (let i = 0; i < n; i++) {\n    for (let j = i + 1; j < n; j++) [m[i][j], m[j][i]] = [m[j][i], m[i][j]];\n  }\n  for (const row of m) row.reverse();\n}',
    },
    walkthrough: [
      'Loop j = i + 1 .. n - 1 so each pair above the diagonal swaps once.',
      'Row i becomes column i after transposing.',
      'Reversing every row produces the final 90-degree clockwise orientation.',
    ],
    question: {
      prompt: 'What happens if your transpose loop starts j at 0 instead of i + 1?',
      options: [
        'It rotates counter-clockwise.',
        'Each off-diagonal pair is swapped twice, leaving the matrix unchanged.',
        'It skips the last column.',
      ],
      answer: 1,
      explanation:
        'Swapping (i, j) with (j, i) and later swapping (j, i) with (i, j) cancels the transpose.',
    },
    challenge: 'Derive the two-step operation for a 90-degree counter-clockwise rotation.',
    summary: [
      'Swap only the upper triangle (j > i) during transpose.',
      'Clockwise 90 degrees equals transpose + reverse rows.',
      'In-place matrix transformations achieve O(1) extra space.',
    ],
    glossary: ['matrix', 'in-place', 'traversal'],
    problemId: 'matrix-rotate-clockwise',
  },
  {
    id: 'string-manipulation',
    topicId: 'strings',
    title: 'String construction and two-end scanning',
    subtitle: 'Avoid hidden quadratic concatenation and check palindromes in O(1) space.',
    minutes: 10,
    objective: 'Build strings in linear time and scan alphanumeric characters from both ends.',
    explanation: [
      'In Python and JavaScript, strings are immutable, so doing result += char inside a loop of length n can copy up to n characters repeatedly. Collect pieces in a list/array and join once at the end. In C++, std::string::push_back is amortized O(1).',
      'To test whether a string is a palindrome while ignoring punctuation or case, place left at 0 and right at n - 1. Advance past ignored characters and compare lowercase equivalents.',
      "ASCII character arithmetic works cleanly across languages: in C++, c - 'a' maps 'a'..'z' to 0..25; in Python use ord(c) - ord('a'); in JS use c.charCodeAt(0) - 97.",
    ],
    analogy:
      'Checking a palindrome from both ends is like comparing the first and last letters on a folded ribbon simultaneously.',
    example: {
      cpp: cppMain(
        'bool isPalindrome(const string& s) {\n    int l = 0, r = (int)s.size() - 1;\n    while (l < r) {\n        while (l < r && !isalnum((unsigned char)s[l])) l++;\n        while (l < r && !isalnum((unsigned char)s[r])) r--;\n        if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r])) return false;\n        l++; r--;\n    }\n    return true;\n}',
      ),
      python:
        'def is_palindrome(s: str) -> bool:\n    l, r = 0, len(s) - 1\n    while l < r:\n        while l < r and not s[l].isalnum(): l += 1\n        while l < r and not s[r].isalnum(): r -= 1\n        if s[l].lower() != s[r].lower(): return False\n        l += 1; r -= 1\n    return True',
      javascript:
        'function isPalindrome(s) {\n  let l = 0, r = s.length - 1;\n  const alnum = (c) => /[a-z0-9]/i.test(c);\n  while (l < r) {\n    while (l < r && !alnum(s[l])) l++;\n    while (l < r && !alnum(s[r])) r--;\n    if (s[l].toLowerCase() !== s[r].toLowerCase()) return false;\n    l++; r--;\n  }\n  return true;\n}',
    },
    walkthrough: [
      'Skip non-alphanumeric characters while preserving l < r.',
      'Compare case-insensitive characters at l and r.',
      'Any mismatch returns false immediately in O(n) time and O(1) space.',
    ],
    question: {
      prompt: 'Why does C++ pass (unsigned char)s[l] to tolower() and isalnum()?',
      options: [
        'To make the string immutable.',
        'Standard <cctype> functions have undefined behavior on negative signed char values.',
        'It converts digits into letters.',
      ],
      answer: 1,
      explanation:
        'On platforms where char is signed, casting to unsigned char prevents negative byte values from causing undefined behavior.',
    },
    challenge: 'Compress consecutive identical characters into char+count when shorter.',
    summary: [
      'Use list/join in Python/JS and push_back in C++ for O(n) string building.',
      'Two-end scanning checks palindromes in O(1) extra space.',
      'Use fixed 26-slot frequency arrays for lowercase ASCII letters.',
    ],
    glossary: ['string', 'immutable', 'traversal'],
    visualizer: 'two-pointers',
    problemId: 'string-clean-palindrome',
  },
  {
    id: 'string-anagrams-palindromes',
    topicId: 'strings',
    title: 'Frequency signatures and anagram grouping',
    subtitle: 'Compare character counts in O(n) instead of O(n log n) sorting.',
    minutes: 12,
    objective: 'Build fixed-size character frequency arrays as canonical anagram keys.',
    explanation: [
      'Two strings are anagrams if every character appears the same number of times in both. Sorting both strings takes O(n log n); counting characters in a 26-element array takes O(n) time and O(1) space.',
      "Increment freq[c - 'a'] for the first string and decrement for the second. If lengths match and every count returns to zero, they are anagrams.",
      'To group anagrams across a list of words, encode each word’s 26-element count vector as a canonical key (such as "#1#0#2...") or sorted copy and bucket into a hash map.',
    ],
    analogy:
      'Sorting Scrabble tiles takes time; counting how many of each letter are in two bags checks equality in one pass.',
    example: {
      cpp: cppMain(
        "bool isAnagram(const string& a, const string& b) {\n    if (a.size() != b.size()) return false;\n    int cnt[26] = {0};\n    for (size_t i = 0; i < a.size(); i++) {\n        cnt[a[i] - 'a']++;\n        cnt[b[i] - 'a']--;\n    }\n    for (int c : cnt) if (c != 0) return false;\n    return true;\n}",
      ),
      python:
        'def is_anagram(a: str, b: str) -> bool:\n    if len(a) != len(b): return False\n    cnt = [0] * 26\n    for x, y in zip(a, b):\n        cnt[ord(x) - 97] += 1\n        cnt[ord(y) - 97] -= 1\n    return all(c == 0 for c in cnt)',
      javascript:
        'function isAnagram(a, b) {\n  if (a.length !== b.length) return false;\n  const cnt = new Array(26).fill(0);\n  for (let i = 0; i < a.length; i++) {\n    cnt[a.charCodeAt(i) - 97]++;\n    cnt[b.charCodeAt(i) - 97]--;\n  }\n  return cnt.every((c) => c === 0);\n}',
    },
    walkthrough: [
      'Reject unequal lengths in O(1) immediately.',
      'Add 1 for characters in a and subtract 1 for characters in b.',
      'Confirm all 26 buckets equal zero.',
    ],
    question: {
      prompt: 'What is the time complexity of checking anagrams via a 26-element frequency array?',
      options: ['O(n log n)', 'O(n)', 'O(n^2)'],
      answer: 1,
      explanation:
        'Scanning both strings once and checking 26 fixed buckets runs in O(n) time and O(1) auxiliary space.',
    },
    challenge: 'Check whether a string’s characters can be rearranged into a palindrome.',
    summary: [
      'A 26-element array counts lowercase English letters in O(1) space.',
      'Subtracting counts avoids allocating two separate frequency tables.',
      'Canonical frequency keys group anagrams without sorting.',
    ],
    glossary: ['string', 'hash map', 'complexity'],
    problemId: 'string-valid-anagram',
  },
  {
    id: 'monotonic-stack-nge',
    topicId: 'monotonic-stacks',
    title: 'Next greater element with a monotonic stack',
    subtitle: 'Resolve waiting indices in one pass when a larger value arrives.',
    minutes: 14,
    objective:
      'Maintain a decreasing stack of indices to find each element’s next greater element in O(n).',
    explanation: [
      'Brute force searches rightward from each index in O(n^2). Instead, hold indices waiting for a warmer/larger future value on a stack.',
      'While the stack is nonempty and nums[i] > nums[stack.top()], the current element nums[i] IS the first greater element to the right of stack.top()! Pop and record the answer.',
      'Even though there is a while loop inside a for loop, each index is pushed at most once and popped at most once, so total work across the entire array is O(n).',
    ],
    analogy:
      'People stand in line holding numbered tickets until someone taller arrives behind them; everyone shorter finally sees their next taller person and sits down.',
    example: {
      cpp: cppMain(
        'vector<int> nextGreater(const vector<int>& a) {\n    vector<int> ans(a.size(), -1);\n    stack<int> st;\n    for (int i = 0; i < (int)a.size(); i++) {\n        while (!st.empty() && a[i] > a[st.top()]) {\n            ans[st.top()] = a[i];\n            st.pop();\n        }\n        st.push(i);\n    }\n    return ans;\n}',
      ),
      python:
        'def next_greater(a):\n    ans = [-1] * len(a)\n    st = []\n    for i, val in enumerate(a):\n        while st and val > a[st[-1]]:\n            ans[st.pop()] = val\n        st.append(i)\n    return ans',
      javascript:
        'function nextGreater(a) {\n  const ans = new Array(a.length).fill(-1), st = [];\n  for (let i = 0; i < a.length; i++) {\n    while (st.length && a[i] > a[st[st.length - 1]]) ans[st.pop()] = a[i];\n    st.push(i);\n  }\n  return ans;\n}',
    },
    walkthrough: [
      'Store indices, not just values, so you know where to write answers and compute distances.',
      'Pop any smaller top element because current a[i] resolves it.',
      'Push i onto the decreasing stack; remaining indices stay -1.',
    ],
    question: {
      prompt:
        'Why is the nested while loop inside a monotonic stack algorithm still O(n) total time?',
      options: [
        'The stack size never exceeds 2.',
        'Each element is pushed once and popped at most once across the entire loop.',
        'The array is automatically sorted first.',
      ],
      answer: 1,
      explanation:
        'Total pop operations across all iterations cannot exceed total pushes (n), giving O(n) amortized and worst-case work.',
    },
    challenge:
      'Adapt the loop to compute days until a warmer temperature instead of the value itself.',
    summary: [
      'Store indices in the stack to compute distances or fill results.',
      'Pop elements whose monotonic invariant is broken by the incoming value.',
      'Amortized O(1) per element gives O(n) total time.',
    ],
    glossary: ['monotonic stack', 'stack', 'invariant'],
    visualizer: 'monotonic-stack',
    problemId: 'monotonic-next-greater',
  },
  {
    id: 'monotonic-queue-window',
    topicId: 'queues',
    title: 'Sliding window maximum with a monotonic deque',
    subtitle: 'Track window extremes in O(n) using a double-ended queue.',
    minutes: 14,
    objective: 'Maintain a decreasing deque of indices inside a sliding window of width k.',
    explanation: [
      'A plain queue tracks arrival order, while a double-ended queue (deque) pops from both ends in O(1). To query the maximum of every k-length window in O(n), keep indices in decreasing value order.',
      'First, pop from the front if the oldest index fell outside the window (dq.front() <= i - k). Second, pop from the back while nums[dq.back()] <= nums[i] because older smaller values can never beat nums[i] while nums[i] remains in the window.',
      'Push i at the back. Once i >= k - 1, dq.front() is guaranteed to hold the maximum of the current window.',
    ],
    analogy:
      'Among runners still in a race window, an older slower runner can never become the fastest once a newer, faster runner enters.',
    example: {
      cpp: cppMain(
        'vector<int> maxWindow(const vector<int>& a, int k) {\n    deque<int> dq;\n    vector<int> out;\n    for (int i = 0; i < (int)a.size(); i++) {\n        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();\n        while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();\n        dq.push_back(i);\n        if (i >= k - 1) out.push_back(a[dq.front()]);\n    }\n    return out;\n}',
      ),
      python:
        'from collections import deque\ndef max_window(a, k):\n    dq, out = deque(), []\n    for i, x in enumerate(a):\n        if dq and dq[0] <= i - k: dq.popleft()\n        while dq and a[dq[-1]] <= x: dq.pop()\n        dq.append(i)\n        if i >= k - 1: out.append(a[dq[0]])\n    return out',
      javascript:
        'function maxWindow(a, k) {\n  const dq = [], out = [];\n  let head = 0;\n  for (let i = 0; i < a.length; i++) {\n    if (head < dq.length && dq[head] <= i - k) head++;\n    while (head < dq.length && a[dq[dq.length - 1]] <= a[i]) dq.pop();\n    dq.push(i);\n    if (i >= k - 1) out.push(a[dq[head]]);\n  }\n  return out;\n}',
    },
    walkthrough: [
      'Expire the front index when it slides past i - k.',
      'Discard smaller or equal elements from the back.',
      'Record a[dq.front()] once the first full window of size k completes.',
    ],
    question: {
      prompt: 'Which end of the deque stores the maximum element of the current window?',
      options: ['The back', 'The front', 'The middle'],
      answer: 1,
      explanation:
        'Because elements smaller than incoming ones are popped from the back, the largest remaining element stays at the front.',
    },
    challenge: 'Adapt the monotonic deque to find the minimum of every k-element window.',
    summary: [
      'A monotonic deque supports O(1) window max/min queries.',
      'Front pops remove out-of-window indices; back pops preserve monotonicity.',
      'Total time across n elements is O(n).',
    ],
    glossary: ['monotonic queue', 'queue', 'sliding window'],
    visualizer: 'sliding-window',
    problemId: 'queue-window-max',
  },
  {
    id: 'sorting-selection-insertion',
    topicId: 'sorting',
    title: 'Selection Sort & Insertion Sort',
    subtitle:
      'Compare quadratic sorting invariants and see why insertion sort shines on nearly sorted data.',
    minutes: 12,
    objective:
      'Implement selection sort and insertion sort and compare their behavior on sorted input.',
    explanation: [
      'Selection sort repeatedly scans the unsorted suffix [i..n-1], finds the minimum index, and swaps it into position i. It performs O(n^2) comparisons even if the array is already sorted, though at most n swaps.',
      'Insertion sort maintains a sorted prefix [0..i-1]. It takes key = a[i] and shifts larger elements one slot right until finding the spot where key fits. On already-sorted or nearly-sorted arrays, the inner loop finishes in O(1), making insertion sort O(n) best case!',
      'Because insertion sort has tiny overhead and O(n) nearly-sorted behavior, standard library hybrid sorts like Timsort and Introsort use it as their small-subarray base case.',
    ],
    analogy:
      'Insertion sort is like sorting playing cards in your hand: pick up one new card and slide it left past larger cards into place.',
    example: {
      cpp: cppMain(
        'void insertionSort(vector<int>& a) {\n    for (int i = 1; i < (int)a.size(); i++) {\n        int key = a[i], j = i - 1;\n        while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }\n        a[j + 1] = key;\n    }\n}',
      ),
      python:
        'def insertion_sort(a):\n    for i in range(1, len(a)):\n        key, j = a[i], i - 1\n        while j >= 0 and a[j] > key:\n            a[j + 1] = a[j]; j -= 1\n        a[j + 1] = key',
      javascript:
        'function insertionSort(a) {\n  for (let i = 1; i < a.length; i++) {\n    const key = a[i]; let j = i - 1;\n    while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }\n    a[j + 1] = key;\n  }\n}',
    },
    walkthrough: [
      'Save key = a[i] before shifting elements right.',
      'Shift each element larger than key one position to the right.',
      'Insert key into gap j + 1.',
    ],
    question: {
      prompt: 'Which quadratic sort achieves O(n) time on an already sorted array?',
      options: ['Selection sort', 'Insertion sort', 'Both take O(n^2)'],
      answer: 1,
      explanation:
        'Insertion sort compares a[i] with a[i-1] once per element and skips shifting completely when sorted.',
    },
    challenge: 'Count shifts performed by insertion sort on a reverse-sorted array of size n.',
    summary: [
      'Selection sort minimizes swaps (O(n)) but always runs O(n^2) comparisons.',
      'Insertion sort is stable and adaptive: O(n) on sorted input.',
      'Hybrid sorting algorithms fall back to insertion sort on tiny slices.',
    ],
    glossary: ['sorting', 'in-place', 'invariant'],
    visualizer: 'insertion-sort',
    problemId: 'sort-nearly-sorted',
  },
  {
    id: 'sorting-merge-sort',
    topicId: 'sorting',
    title: 'Merge Sort: stable O(n log n) divide & conquer',
    subtitle: 'Split the array, sort halves recursively, and merge sorted runs.',
    minutes: 14,
    objective: 'Implement top-down merge sort and use its merge step to count inversions.',
    explanation: [
      'Merge sort splits an array at mid into two halves, recursively sorts each half, and merges two sorted halves into one sorted range in O(n).',
      'Because halving occurs O(log n) levels deep and each level merges O(n) elements total, merge sort guarantees O(n log n) time in best, average, and worst cases, using O(n) auxiliary merge buffer space.',
      'Merge sort is stable (preserving equal keys’ relative order) and adapts naturally to external disk sorting and counting inversions (whenever a right-half element precedes remaining left-half elements).',
    ],
    analogy:
      'Two already alphabetized stacks of exam papers combine into one sorted stack by repeatedly picking the smaller top paper.',
    example: {
      cpp: cppMain(
        'void mergeRange(vector<int>& a, int l, int m, int r) {\n    vector<int> tmp;\n    int i = l, j = m + 1;\n    while (i <= m && j <= r) tmp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);\n    while (i <= m) tmp.push_back(a[i++]);\n    while (j <= r) tmp.push_back(a[j++]);\n    for (int k = 0; k < (int)tmp.size(); k++) a[l + k] = tmp[k];\n}',
      ),
      python:
        'def merge_sort(a):\n    if len(a) <= 1: return a\n    mid = len(a) // 2\n    L, R = merge_sort(a[:mid]), merge_sort(a[mid:])\n    out, i, j = [], 0, 0\n    while i < len(L) and j < len(R):\n        if L[i] <= R[j]: out.append(L[i]); i += 1\n        else: out.append(R[j]); j += 1\n    return out + L[i:] + R[j:]',
      javascript:
        'function mergeSort(a) {\n  if (a.length <= 1) return a;\n  const mid = a.length >> 1;\n  const L = mergeSort(a.slice(0, mid)), R = mergeSort(a.slice(mid));\n  const out = []; let i = 0, j = 0;\n  while (i < L.length && j < R.length) out.push(L[i] <= R[j] ? L[i++] : R[j++]);\n  return out.concat(L.slice(i), R.slice(j));\n}',
    },
    walkthrough: [
      'Base case: size <= 1 is already sorted.',
      'Sort left [l..m] and right [m+1..r].',
      'Use <= when picking from left to preserve stability.',
    ],
    question: {
      prompt:
        'During merge, using a[i] <= a[j] instead of a[i] < a[j] gives merge sort what property?',
      options: ['O(1) space', 'Stability for equal elements', 'Linear worst-case time'],
      answer: 1,
      explanation:
        'Taking the left element first on ties preserves original input order among equal keys.',
    },
    challenge: 'Count how many pairs (i < j) have a[i] > a[j] during the merge step.',
    summary: [
      'Guaranteed O(n log n) worst-case time.',
      'Requires O(n) temporary storage for array merging.',
      'Ideal for linked-list sorting and counting inversions.',
    ],
    glossary: ['sorting', 'recursion', 'complexity'],
    visualizer: 'merge-sort',
    problemId: 'sort-count-inversions',
  },
  {
    id: 'sorting-quick-sort',
    topicId: 'sorting',
    title: 'Quick Sort & Quickselect partitioning',
    subtitle: 'Partition around a pivot in place for O(n log n) expected sort and O(n) k-th order.',
    minutes: 14,
    objective:
      'Partition an array around a pivot and explain average vs worst-case pivot selection.',
    explanation: [
      'Quick sort chooses a pivot, rearranges elements so values <= pivot sit on the left and > pivot sit on the right, and recursively sorts both sides in O(1) extra heap space (O(log n) stack average).',
      'Always picking the last element as pivot hits O(n^2) on already-sorted input! Choosing a random pivot or median-of-three reduces worst-case patterns to negligible probability.',
      'Partitioning also powers Quickselect: to find the k-th smallest element, recurse ONLY into the half containing index k, achieving O(n) expected time without sorting the whole array.',
    ],
    analogy:
      'Line up students shorter than the volunteer on the left and taller on the right; the volunteer now stands in their final sorted rank.',
    example: {
      cpp: cppMain(
        'int partitionArr(vector<int>& a, int l, int r) {\n    int pivot = a[r], i = l;\n    for (int j = l; j < r; j++) {\n        if (a[j] <= pivot) swap(a[i++], a[j]);\n    }\n    swap(a[i], a[r]);\n    return i;\n}',
      ),
      python:
        'def partition(a, l, r):\n    pivot, i = a[r], l\n    for j in range(l, r):\n        if a[j] <= pivot:\n            a[i], a[j] = a[j], a[i]\n            i += 1\n    a[i], a[r] = a[r], a[i]\n    return i',
      javascript:
        'function partition(a, l, r) {\n  const pivot = a[r]; let i = l;\n  for (let j = l; j < r; j++) {\n    if (a[j] <= pivot) { [a[i], a[j]] = [a[j], a[i]]; i++; }\n  }\n  [a[i], a[r]] = [a[r], a[i]];\n  return i;\n}',
    },
    walkthrough: [
      'i tracks the boundary where values <= pivot end.',
      'Swap each a[j] <= pivot into slot i and advance i.',
      'Swap the pivot from r into final index i.',
    ],
    question: {
      prompt: 'How does Quickselect achieve O(n) expected time to find the k-th smallest element?',
      options: [
        'It sorts the whole array with counting sort.',
        'After partitioning, it recurses into only one side containing index k.',
        'It skips partitioning completely.',
      ],
      answer: 1,
      explanation:
        'Dropping half the array each step gives n + n/2 + n/4 + ... = O(2n) = O(n) expected work.',
    },
    challenge:
      'Implement three-way Dutch National Flag partitioning for arrays containing 0, 1, and 2.',
    summary: [
      'Partitioning places the pivot at its exact final sorted position.',
      'Randomized pivots prevent O(n^2) degradation on sorted inputs.',
      'Quickselect finds the k-th element in O(n) expected time.',
    ],
    glossary: ['sorting', 'in-place', 'recursion'],
    visualizer: 'quick-sort',
    problemId: 'sort-kth-element',
  },
  {
    id: 'sorting-counting-comparators',
    topicId: 'sorting',
    title: 'Counting Sort & Custom Comparators',
    subtitle: 'Beat O(n log n) on bounded integers and design custom ordering rules.',
    minutes: 12,
    objective:
      'Sort bounded integers in O(n + K) via frequencies and write strict weak ordering comparators.',
    explanation: [
      'Comparison-based sorts need at least Omega(n log n) comparisons in the worst case. When keys come from a small integer range [0..K], counting sort tallies frequencies in O(n + K) without comparing elements.',
      'When sorting objects, intervals, or strings with custom rules (such as largest concatenated number or multi-key ranking), supply a comparator to std::sort (C++), key= (Python), or .sort(cmp) (JS).',
      'In C++, comparators MUST enforce strict weak ordering: cmp(a, a) must return false! Returning <= instead of < triggers memory corruption or crashes.',
    ],
    analogy:
      'Sorting test scores between 0 and 100 is faster by tallying counts in 101 buckets than comparing pairs of students.',
    example: {
      cpp: cppMain(
        'vector<string> sortCustom(vector<int>& nums) {\n    vector<string> s;\n    for (int x : nums) s.push_back(to_string(x));\n    sort(s.begin(), s.end(), [](const string& a, const string& b) {\n        return a + b > b + a;\n    });\n    return s;\n}',
      ),
      python:
        'from functools import cmp_to_key\ndef largest_order(nums):\n    s = list(map(str, nums))\n    s.sort(key=cmp_to_key(lambda a, b: -1 if a + b > b + a else (1 if a + b < b + a else 0)))\n    return s',
      javascript:
        'function largestOrder(nums) {\n  return nums.map(String).sort((a, b) => (b + a).localeCompare(a + b));\n}',
    },
    walkthrough: [
      'Convert integers to strings when comparing concatenated order.',
      'Compare a + b against b + a rather than raw dictionary order.',
      'Note C++ comparator returns true iff a strictly precedes b.',
    ],
    question: {
      prompt: 'What happens if a C++ std::sort comparator returns a <= b instead of a < b?',
      options: [
        'It makes std::sort stable.',
        'It violates strict weak ordering and can cause out-of-bounds undefined behavior.',
        'It sorts in descending order safely.',
      ],
      answer: 1,
      explanation: 'Strict weak ordering requires irreflexivity: comp(x, x) must be false.',
    },
    challenge: 'Sort intervals by start ascending and tie-break by end descending.',
    summary: [
      'Counting sort runs in O(n + K) for bounded integer ranges.',
      'Custom comparators define problem-specific total orderings.',
      'Always verify strict weak ordering (comp(x, x) == false).',
    ],
    glossary: ['sorting', 'comparator', 'complexity'],
    problemId: 'sort-custom-rank',
  },
  {
    id: 'binary-search-bounds',
    topicId: 'binary-search',
    title: 'First/last occurrence, lower_bound & upper_bound',
    subtitle: 'Locate duplicates and insertion slots cleanly without off-by-one bugs.',
    minutes: 12,
    objective:
      'Compute lower_bound (first >= target) and upper_bound (first > target) on sorted arrays with duplicates.',
    explanation: [
      'Basic binary search stops on any matching index. When duplicates exist, you often need the leftmost match (lower_bound: first index with a[i] >= target) or rightmost boundary (upper_bound: first index with a[i] > target).',
      'Use a half-open search range [lo, hi) starting with lo = 0, hi = n. If a[mid] < target, mid cannot be >= target so set lo = mid + 1; otherwise keep mid as a candidate by setting hi = mid.',
      'When lo == hi, lo is the lower bound! Flipping < to <= yields upper_bound. The count of target equals upper_bound - lower_bound, and the last occurrence is upper_bound - 1 (when target is present).',
    ],
    analogy:
      'Lower bound finds the first seat reserved for group B; upper bound finds the first seat after group B ends.',
    example: {
      cpp: cppMain(
        'pair<int,int> firstLast(const vector<int>& a, int t) {\n    int lo = lower_bound(a.begin(), a.end(), t) - a.begin();\n    if (lo == (int)a.size() || a[lo] != t) return {-1, -1};\n    int hi = upper_bound(a.begin(), a.end(), t) - a.begin() - 1;\n    return {lo, hi};\n}',
      ),
      python:
        'import bisect\ndef first_last(a, t):\n    lo = bisect.bisect_left(a, t)\n    if lo == len(a) or a[lo] != t:\n        return [-1, -1]\n    return [lo, bisect.bisect_right(a, t) - 1]',
      javascript:
        'function lowerBound(a, t) {\n  let lo = 0, hi = a.length;\n  while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] < t) lo = m + 1; else hi = m; }\n  return lo;\n}',
    },
    walkthrough: [
      'lower_bound returns the first index >= target (or n if all are smaller).',
      'Verify lo < n and a[lo] == target to confirm target actually exists.',
      'upper_bound - 1 points to the final occurrence.',
    ],
    question: {
      prompt: 'If a = [1, 3, 5, 7] and target = 4, what does lower_bound return?',
      options: ['1', '2', '4'],
      answer: 1,
      explanation: 'Index 2 holds 5, which is the first element >= 4.',
    },
    challenge: 'Write both lowerBound and upperBound from scratch without library calls.',
    summary: [
      'lower_bound finds first >= target; upper_bound finds first > target.',
      'Half-open [0, n) loops terminate cleanly at lo == hi.',
      'Always check bounds and equality before concluding target exists.',
    ],
    glossary: ['binary search', 'lower_bound', 'upper_bound'],
    visualizer: 'binary-search',
    problemId: 'bsearch-first-last',
  },
  {
    id: 'binary-search-rotated',
    topicId: 'binary-search',
    title: 'Search in rotated sorted arrays',
    subtitle: 'Identify which half stays sorted to discard the other half in O(log n).',
    minutes: 14,
    objective: 'Locate a target or minimum in a rotated sorted array without linear scanning.',
    explanation: [
      'When an ascending array is rotated at a pivot (e.g. [4, 5, 6, 7, 0, 1, 2]), cutting at mid always leaves AT LEAST ONE half ([lo..mid] or [mid..hi]) sorted in ascending order.',
      'Compare a[lo] <= a[mid] to see if the left half is sorted. If it is sorted AND a[lo] <= target < a[mid], move hi = mid - 1; otherwise discard the left half via lo = mid + 1.',
      'If the right half [mid..hi] is sorted, check if a[mid] < target <= a[hi] to decide between lo = mid + 1 and hi = mid - 1.',
    ],
    analogy:
      'A torn circular calendar still reads monotonically from the start to mid or from mid to the end — check whichever segment is intact.',
    example: {
      cpp: cppMain(
        'int searchRotated(const vector<int>& a, int t) {\n    int lo = 0, hi = (int)a.size() - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == t) return mid;\n        if (a[lo] <= a[mid]) {\n            if (a[lo] <= t && t < a[mid]) hi = mid - 1;\n            else lo = mid + 1;\n        } else {\n            if (a[mid] < t && t <= a[hi]) lo = mid + 1;\n            else hi = mid - 1;\n        }\n    }\n    return -1;\n}',
      ),
      python:
        'def search_rotated(a, t):\n    lo, hi = 0, len(a) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if a[mid] == t: return mid\n        if a[lo] <= a[mid]:\n            if a[lo] <= t < a[mid]: hi = mid - 1\n            else: lo = mid + 1\n        else:\n            if a[mid] < t <= a[hi]: lo = mid + 1\n            else: hi = mid - 1\n    return -1',
      javascript:
        'function searchRotated(a, t) {\n  let lo = 0, hi = a.length - 1;\n  while (lo <= hi) {\n    const mid = (lo + hi) >> 1;\n    if (a[mid] === t) return mid;\n    if (a[lo] <= a[mid]) {\n      if (a[lo] <= t && t < a[mid]) hi = mid - 1;\n      else lo = mid + 1;\n    } else {\n      if (a[mid] < t && t <= a[hi]) lo = mid + 1;\n      else hi = mid - 1;\n    }\n  }\n  return -1;\n}',
    },
    walkthrough: [
      'Check a[mid] == t first.',
      'Use a[lo] <= a[mid] (inclusive <= handles 2-element slices when lo == mid).',
      'Test whether target falls inside the sorted half’s endpoints.',
    ],
    question: {
      prompt: 'Why is a[lo] <= a[mid] rather than a[lo] < a[mid] important?',
      options: [
        'When lo == mid (two items left), a[lo] == a[mid], so the left half is trivially sorted.',
        'It makes the array sorted in descending order.',
        'It prevents integer division.',
      ],
      answer: 0,
      explanation:
        'When only two elements remain, mid equals lo; using <= ensures the trivial 1-element left side is treated as sorted.',
    },
    challenge: 'Find the minimum element in a rotated sorted array in O(log n).',
    summary: [
      'At least one side of mid is always sorted in a rotated array.',
      'Use the sorted side’s endpoints to decide which half to discard.',
      'Runs in O(log n) time for distinct values.',
    ],
    glossary: ['binary search', 'invariant', 'complexity'],
    visualizer: 'binary-search',
    problemId: 'bsearch-rotated-array',
  },
  {
    id: 'binary-search-on-answer',
    topicId: 'binary-search',
    title: 'Binary search on answer & monotonic predicates',
    subtitle:
      'Search over feasible capacities, speeds, or thresholds when you cannot index an array.',
    minutes: 16,
    objective: 'Identify a monotonic predicate f(x) and binary search the smallest valid answer x.',
    explanation: [
      'Binary search does not need an explicit array! Whenever a yes/no helper canAchieve(x) transitions monotonically from false..false to true..true (or true..true to false..false), you can binary search the answer x directly.',
      'For example: "What is the minimum ship capacity needed to ship all packages within D days?" If capacity C succeeds, any capacity > C also succeeds — a monotonic predicate!',
      'Set lo to the minimum plausible answer (e.g. max item weight), hi to the maximum plausible answer (sum of weights), and check feasible(mid) in O(n) to reach O(n log(hi - lo)) overall.',
    ],
    analogy:
      'Testing what water pressure fills a tank in under 10 minutes: if 50 PSI works, 60 PSI works too, so halve the pressure range.',
    example: {
      cpp: cppMain(
        'bool canShip(const vector<int>& w, int days, int cap) {\n    int used = 1, cur = 0;\n    for (int x : w) {\n        if (cur + x > cap) { used++; cur = 0; }\n        cur += x;\n    }\n    return used <= days;\n}',
      ),
      python:
        'def can_ship(w, days, cap):\n    used, cur = 1, 0\n    for x in w:\n        if cur + x > cap:\n            used += 1; cur = 0\n        cur += x\n    return used <= days',
      javascript:
        'function canShip(w, days, cap) {\n  let used = 1, cur = 0;\n  for (const x of w) {\n    if (cur + x > cap) { used++; cur = 0; }\n    cur += x;\n  }\n  return used <= days;\n}',
    },
    walkthrough: [
      'Define lo = max(weights), hi = sum(weights).',
      'If canShip(mid) is true, record/keep hi = mid to look for a smaller valid capacity.',
      'Otherwise increase lo = mid + 1.',
    ],
    question: {
      prompt: 'When does binary search on answer apply?',
      options: [
        'Only when the input array is sorted.',
        'Whenever feasibility f(x) is monotonic: false up to some boundary, then true afterward (or vice versa).',
        'Whenever n is smaller than 20.',
      ],
      answer: 1,
      explanation:
        'Monotonicity of the feasibility predicate is what lets discarding half the answer space stay valid.',
    },
    challenge:
      'Apply binary search on answer to find minimum eating speed k to finish all piles in h hours.',
    summary: [
      'Search the answer space [lo, hi] instead of array indices.',
      'Write a deterministic O(n) feasibility checker.',
      'Total complexity is O(n log(maxAnswer - minAnswer)).',
    ],
    glossary: ['binary search', 'invariant', 'complexity'],
    visualizer: 'binary-search',
    problemId: 'bsearch-ship-capacity',
  },
  {
    id: 'bit-basics-masks',
    topicId: 'bit-manipulation',
    title: 'Bitwise operators and bitmasks',
    subtitle: 'Read, set, toggle, and enumerate bits cleanly.',
    minutes: 12,
    objective: 'Manipulate individual bits using shifts and masks in C++, Python, and JavaScript.',
    explanation: [
      'An integer’s binary representation stores bit i at weight 2^i. Check bit i with (x >> i) & 1. Set bit i with x | (1 << i). Clear bit i with x & ~(1 << i).',
      'Use 1LL << i in C++ when i >= 31 so shifting does not overflow a signed 32-bit int!',
      'A classic low-bit identity is x & (x - 1), which clears the lowest set bit. Thus x > 0 && (x & (x - 1)) == 0 checks whether x is a power of two in O(1).',
    ],
    analogy:
      'Think of bit i as switch i on a 32-switch control board; AND reads a switch, OR turns it on, and XOR flips it.',
    example: {
      cpp: cppMain(
        'int countBits(int n) {\n    int ones = 0;\n    while (n > 0) { n &= (n - 1); ones++; }\n    return ones;\n}',
      ),
      python:
        'def count_bits(n: int) -> int:\n    ones = 0\n    while n > 0:\n        n &= n - 1\n        ones += 1\n    return ones',
      javascript:
        'function countBits(n) {\n  let ones = 0;\n  while (n > 0) { n &= n - 1; ones++; }\n  return ones;\n}',
    },
    walkthrough: [
      'n & (n - 1) strips the rightmost 1-bit on each loop step.',
      'A number with 3 set bits executes the loop exactly 3 times.',
      'Powers of two clear their only 1-bit in a single step.',
    ],
    question: {
      prompt: 'What does n & (n - 1) compute for positive integer n = 12 (binary 1100)?',
      options: ['13 (1101)', '8 (1000)', '4 (0100)'],
      answer: 1,
      explanation: 'n - 1 is 11 (1011); 1100 & 1011 clears the lowest set bit, leaving 1000 = 8.',
    },
    challenge: 'Check whether a positive integer is a power of two in a single expression.',
    summary: [
      'Test bit i with (x >> i) & 1.',
      'x & (x - 1) removes the lowest set bit.',
      'Use 1LL << i in C++ for shifts >= 31.',
    ],
    glossary: ['bitmask', 'operator', 'complexity'],
    problemId: 'bit-count-ones',
  },
  {
    id: 'bit-xor-tricks',
    topicId: 'bit-manipulation',
    title: 'XOR properties and subset masks',
    subtitle: 'Cancel duplicates with a ^ a = 0 and iterate subsets with bitmasks.',
    minutes: 12,
    objective: 'Apply XOR self-cancellation and enumerate all 2^n subsets iteratively.',
    explanation: [
      'Exclusive-OR (^) satisfies x ^ x = 0, x ^ 0 = x, and commutativity/associativity. XORing an array where every value appears twice except one cancels all pairs in O(n) time and O(1) space!',
      'Iterating mask from 0 to (1 << n) - 1 generates every subset of n items without recursion: item i is included iff (mask >> i) & 1.',
      'Remember to parenthesize bitwise operators in C++/JS because == has higher precedence than & and ^!',
    ],
    analogy:
      'Flipping a light switch twice returns it to off; only the switch flipped an odd number of times remains on.',
    example: {
      cpp: cppMain(
        'int singleNumber(const vector<int>& a) {\n    int x = 0;\n    for (int v : a) x ^= v;\n    return x;\n}',
      ),
      python: 'def single_number(a):\n    x = 0\n    for v in a: x ^= v\n    return x',
      javascript:
        'function singleNumber(a) {\n  let x = 0;\n  for (const v of a) x ^= v;\n  return x;\n}',
    },
    walkthrough: [
      'Initialize accumulator x = 0.',
      'Every duplicate pair cancels out since v ^ v = 0.',
      'The lone value remains in x at the end.',
    ],
    question: {
      prompt: 'What is 7 ^ 9 ^ 7?',
      options: ['0', '9', '16'],
      answer: 1,
      explanation: 'XOR is commutative and associative: (7 ^ 7) ^ 9 = 0 ^ 9 = 9.',
    },
    challenge: 'Find the missing integer in [0..n] from an array of n distinct numbers using XOR.',
    summary: [
      'XOR cancels identical pairs in O(1) memory.',
      'Bitmasks 0..(1<<n)-1 encode all subsets of n items.',
      'Always parenthesize bitwise expressions near comparisons.',
    ],
    glossary: ['bitmask', 'operator', 'auxiliary space'],
    problemId: 'bit-single-number',
  },
  {
    id: 'tree-traversals-depth',
    topicId: 'trees',
    title: 'Tree traversals, height, and level order',
    subtitle: 'Process trees recursively (pre/in/post-order) and by level with BFS.',
    minutes: 14,
    objective:
      'Compute tree height, diameter/balanced state, and level-order traversal using queues and recursion.',
    explanation: [
      'A binary tree node stores a value and left/right child pointers. Most recursive tree questions ask a smaller question of left and right subtrees and combine their answers at the root (post-order).',
      'For example, height(node) = 0 if null else 1 + max(height(left), height(right)). Level-order traversal instead pushes root into a queue and drains levelSize = q.size() nodes per level.',
      'Checking height balance naively calls height() at every node in O(n^2). Returning -1 as an unbalanced sentinel from a single bottom-up DFS finishes in O(n).',
    ],
    analogy:
      'To know a company’s maximum reporting depth, each manager asks their two direct leads and adds one for themselves.',
    example: {
      cpp: cppMain(
        'struct TreeNode { int val; TreeNode *left, *right; };\nint maxDepth(TreeNode* root) {\n    if (!root) return 0;\n    return 1 + max(maxDepth(root->left), maxDepth(root->right));\n}',
      ),
      python:
        'def max_depth(root):\n    if not root: return 0\n    return 1 + max(max_depth(root.left), max_depth(root.right))',
      javascript:
        'function maxDepth(root) {\n  if (!root) return 0;\n  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}',
    },
    walkthrough: [
      'Base case: nullptr returns depth 0.',
      'Compute left and right subtree depths recursively.',
      'Combine with 1 + max(left, right) in O(n) time.',
    ],
    question: {
      prompt:
        'Why should level-order BFS snapshot levelSize = queue.size() before looping over one level?',
      options: [
        'Because pushing children grows queue.size() during the level loop.',
        'To sort the nodes inside the level.',
        'To empty the queue in reverse order.',
      ],
      answer: 0,
      explanation:
        'Children added for the next level increase queue length; snapshotting size separates each level cleanly.',
    },
    challenge: 'Collect nodes grouped into one array per tree level.',
    summary: [
      'Post-order DFS computes subtree height, sums, and balance in O(n).',
      'Snapshot queue size before iterating each BFS level.',
      'Base case on nullptr prevents null dereferences.',
    ],
    glossary: ['recursion', 'queue', 'call stack'],
    visualizer: 'inorder',
    problemId: 'tree-max-depth',
  },
  {
    id: 'bst-lca-paths',
    topicId: 'trees',
    title: 'BST search, lowest common ancestor & properties',
    subtitle: 'Exploit ordered subtrees for O(h) lookup and ancestor splitting.',
    minutes: 14,
    objective: 'Find Lowest Common Ancestor in both BSTs and general binary trees.',
    explanation: [
      'In a Binary Search Tree, every node in the left subtree is smaller than node->val and every node in the right subtree is larger. An in-order traversal visits all keys in sorted ascending order.',
      'To find the Lowest Common Ancestor (LCA) of p and q in a BST: if both p and q are smaller than cur->val, go left; if both are larger, go right; the first split point is the LCA in O(h) time and O(1) space!',
      'In a general binary tree (not a BST), recursively search left and right subtrees: a node is the LCA when both left and right return non-null, or the node itself matches p or q.',
    ],
    analogy:
      'On a sorted family tree, two cousins share an ancestor at the exact branch point where one goes to smaller IDs and one goes to larger IDs.',
    example: {
      cpp: cppMain(
        'struct TreeNode { int val; TreeNode *left, *right; };\nTreeNode* lcaBST(TreeNode* cur, int p, int q) {\n    while (cur) {\n        if (p < cur->val && q < cur->val) cur = cur->left;\n        else if (p > cur->val && q > cur->val) cur = cur->right;\n        else return cur;\n    }\n    return nullptr;\n}',
      ),
      python:
        'def lca_bst(cur, p, q):\n    while cur:\n        if p < cur.val and q < cur.val: cur = cur.left\n        elif p > cur.val and q > cur.val: cur = cur.right\n        else: return cur',
      javascript:
        'function lcaBST(cur, p, q) {\n  while (cur) {\n    if (p < cur.val && q < cur.val) cur = cur.left;\n    else if (p > cur.val && q > cur.val) cur = cur.right;\n    else return cur;\n  }\n  return null;\n}',
    },
    walkthrough: [
      'While both targets fall strictly left, walk left.',
      'While both targets fall strictly right, walk right.',
      'Once they diverge (or match cur), cur is the lowest common ancestor.',
    ],
    question: {
      prompt:
        'Which traversal visits all keys of a valid Binary Search Tree in ascending sorted order?',
      options: ['Pre-order', 'In-order', 'Post-order'],
      answer: 1,
      explanation:
        'In-order visits left (smaller), then current, then right (larger), yielding ascending order.',
    },
    challenge: 'Find the k-th smallest key in a BST using iterative in-order traversal.',
    summary: [
      'In-order traversal of a BST produces sorted keys.',
      'BST LCA runs iteratively in O(h) time and O(1) space.',
      'General binary tree LCA takes O(n) post-order DFS.',
    ],
    glossary: ['binary search', 'recursion', 'traversal'],
    visualizer: 'inorder',
    problemId: 'tree-lca-bst',
  },
  {
    id: 'graph-representations',
    topicId: 'graph-traversal',
    title: 'Graph representations: adjacency list vs matrix',
    subtitle: 'Build directed, undirected, and grid graphs cleanly from edge lists.',
    minutes: 10,
    objective:
      'Choose between adjacency lists and adjacency matrices and build them from edge arrays.',
    explanation: [
      'Graphs are usually given as n vertices and a list of edges [u, v]. An adjacency list vector<vector<int>> adj(n) uses O(V + E) memory and iterates neighbors in time proportional to degree.',
      'An adjacency matrix uses O(V^2) space, which enables O(1) edge existence checks when V <= 1000, yet wastes time scanning non-edges on sparse graphs.',
      'For undirected edges [u, v], append BOTH adj[u].push_back(v) and adj[v].push_back(u). For directed edges, append only adj[u].push_back(v).',
    ],
    analogy:
      'An adjacency list is an address book per person; an adjacency matrix is an N×N spreadsheet marking every possible pair.',
    example: {
      cpp: cppMain(
        'vector<vector<int>> buildAdj(int n, const vector<vector<int>>& edges, bool directed) {\n    vector<vector<int>> adj(n);\n    for (const auto& e : edges) {\n        adj[e[0]].push_back(e[1]);\n        if (!directed) adj[e[1]].push_back(e[0]);\n    }\n    return adj;\n}',
      ),
      python:
        'def build_adj(n, edges, directed=False):\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v)\n        if not directed: adj[v].append(u)\n    return adj',
      javascript:
        'function buildAdj(n, edges, directed = false) {\n  const adj = Array.from({ length: n }, () => []);\n  for (const [u, v] of edges) {\n    adj[u].push(v);\n    if (!directed) adj[v].push(u);\n  }\n  return adj;\n}',
    },
    walkthrough: [
      'Allocate n empty neighbor lists up front.',
      'Insert u -> v for every edge.',
      'Add v -> u as well when edges are two-way.',
    ],
    question: {
      prompt:
        'For a sparse graph with V = 100,000 vertices and E = 200,000 edges, which representation fits memory?',
      options: ['Adjacency matrix (O(V^2))', 'Adjacency list (O(V + E))', 'Neither'],
      answer: 1,
      explanation:
        'A 10^5 × 10^5 matrix needs 10^10 entries (gigabytes), whereas an adjacency list stores only O(V + E) entries.',
    },
    challenge: 'Compute the in-degree and out-degree of every node in a directed graph.',
    summary: [
      'Adjacency lists use O(V + E) space and suit almost all sparse graph tasks.',
      'Remember to add both directions for undirected graphs.',
      'Isolated vertices still appear as empty lists in adj.',
    ],
    glossary: ['vertex', 'edge', 'traversal'],
    visualizer: 'bfs',
    problemId: 'graph-indegree-sink',
  },
  {
    id: 'graph-cycle-bipartite',
    topicId: 'graph-traversal',
    title: 'Cycle detection & bipartite graph coloring',
    subtitle: 'Distinguish undirected parent checks from directed 3-color DFS and 2-coloring.',
    minutes: 16,
    objective:
      'Detect cycles in undirected/directed graphs and verify bipartiteness with BFS 2-coloring.',
    explanation: [
      'In an undirected graph, seeing an already visited neighbor v != parent proves a cycle. You MUST ignore the immediate edge back to parent so a single undirected edge isn’t mistaken for a cycle!',
      'In a directed graph, a visited node from an earlier finished branch is NOT a cycle! Track 3 states: 0 = unvisited, 1 = on active recursion path (visiting), 2 = finished. A cycle exists iff you meet a state-1 node.',
      'A graph is bipartite (2-colorable, containing no odd-length cycle) if BFS/DFS colors every neighbor with the opposite color (1 - color[u]) across all connected components without conflict.',
    ],
    analogy:
      'Scheduling two opposing teams without conflicts is 2-coloring; detecting a circular prerequisite is spotting a node still open on your active stack.',
    example: {
      cpp: cppMain(
        'bool isBipartite(const vector<vector<int>>& g) {\n    int n = g.size();\n    vector<int> col(n, -1);\n    for (int s = 0; s < n; s++) {\n        if (col[s] != -1) continue;\n        queue<int> q; q.push(s); col[s] = 0;\n        while (!q.empty()) {\n            int u = q.front(); q.pop();\n            for (int v : g[u]) {\n                if (col[v] == -1) { col[v] = 1 - col[u]; q.push(v); }\n                else if (col[v] == col[u]) return false;\n            }\n        }\n    }\n    return true;\n}',
      ),
      python:
        'from collections import deque\ndef is_bipartite(g):\n    col = [-1] * len(g)\n    for s in range(len(g)):\n        if col[s] != -1: continue\n        col[s] = 0; q = deque([s])\n        while q:\n            u = q.popleft()\n            for v in g[u]:\n                if col[v] == -1: col[v] = 1 - col[u]; q.append(v)\n                elif col[v] == col[u]: return False\n    return True',
      javascript:
        'function isBipartite(g) {\n  const col = new Array(g.length).fill(-1);\n  for (let s = 0; s < g.length; s++) {\n    if (col[s] !== -1) continue;\n    col[s] = 0; const q = [s];\n    for (let h = 0; h < q.length; h++) {\n      const u = q[h];\n      for (const v of g[u]) {\n        if (col[v] === -1) { col[v] = 1 - col[u]; q.push(v); }\n        else if (col[v] === col[u]) return false;\n      }\n    }\n  }\n  return true;\n}',
    },
    walkthrough: [
      'Loop over all vertices to handle disconnected components.',
      'Assign unvisited neighbors the opposite color 1 - col[u].',
      'Seeing a neighbor with col[v] == col[u] proves an odd cycle (not bipartite).',
    ],
    question: {
      prompt:
        'In directed DFS cycle detection, why are two states (unvisited/visited) insufficient?',
      options: [
        'A diamond A->B, A->C, B->D, C->D reaches already-finished D twice without forming a cycle.',
        'Directed graphs always have odd cycles.',
        'Stacks cannot hold directed edges.',
      ],
      answer: 0,
      explanation:
        'Reaching an already-finished vertex (state 2) is a cross/forward edge, not a back edge to an active ancestor (state 1).',
    },
    challenge: 'Detect whether a course prerequisite graph contains a directed cycle.',
    summary: [
      'Undirected cycle check skips parent; directed cycle check needs active-path state.',
      'Bipartite graphs equal 2-colorable graphs (no odd cycles).',
      'Always iterate over all components.',
    ],
    glossary: ['bipartite', 'vertex', 'edge'],
    visualizer: 'bfs',
    problemId: 'graph-bipartite-check',
  },
  {
    id: 'graph-topological-sort',
    topicId: 'graph-traversal',
    title: 'Topological sorting (Kahn’s algorithm)',
    subtitle: 'Order dependent tasks in O(V + E) and detect cycles simultaneously.',
    minutes: 14,
    objective: 'Compute a topological ordering of a DAG using in-degrees and a FIFO queue.',
    explanation: [
      'A topological ordering arranges vertices of a directed graph so every edge u -> v places u before v. Only Directed Acyclic Graphs (DAGs) have a valid topological order.',
      'Kahn’s algorithm counts the incoming edges (indegree) of every node. Push all nodes with indegree == 0 (no unmet prerequisites) into a queue.',
      'Pop node u, append it to the output, and decrement indegree[v] for each outgoing edge u -> v. Whenever indegree[v] hits 0, push v. If fewer than V nodes leave the queue, the graph contains a cycle!',
    ],
    analogy:
      'Take courses with zero unmet prerequisites first; passing a course unlocks the next courses that depended on it.',
    example: {
      cpp: cppMain(
        'vector<int> topoSort(int n, const vector<vector<int>>& edges) {\n    vector<vector<int>> adj(n);\n    vector<int> indeg(n, 0), order;\n    for (auto& e : edges) { adj[e[0]].push_back(e[1]); indeg[e[1]]++; }\n    queue<int> q;\n    for (int i = 0; i < n; i++) if (indeg[i] == 0) q.push(i);\n    while (!q.empty()) {\n        int u = q.front(); q.pop();\n        order.push_back(u);\n        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);\n    }\n    return (int)order.size() == n ? order : vector<int>{};\n}',
      ),
      python:
        'from collections import deque\ndef topo_sort(n, edges):\n    adj, indeg = [[] for _ in range(n)], [0] * n\n    for u, v in edges: adj[u].append(v); indeg[v] += 1\n    q = deque(i for i in range(n) if indeg[i] == 0)\n    order = []\n    while q:\n        u = q.popleft(); order.append(u)\n        for v in adj[u]:\n            indeg[v] -= 1\n            if indeg[v] == 0: q.append(v)\n    return order if len(order) == n else []',
      javascript:
        'function topoSort(n, edges) {\n  const adj = Array.from({ length: n }, () => []), indeg = new Array(n).fill(0);\n  for (const [u, v] of edges) { adj[u].push(v); indeg[v]++; }\n  const q = [], order = [];\n  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);\n  for (let h = 0; h < q.length; h++) {\n    const u = q[h]; order.push(u);\n    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);\n  }\n  return order.length === n ? order : [];\n}',
    },
    walkthrough: [
      'Count in-degrees across all directed edges u -> v.',
      'Seed queue with all zero-indegree nodes.',
      'Compare output length with n at the end to detect cycles.',
    ],
    question: {
      prompt: 'If Kahn’s algorithm finishes with order.size() < n, what does that prove?',
      options: [
        'The graph is disconnected.',
        'The graph contains at least one directed cycle.',
        'The graph is bipartite.',
      ],
      answer: 1,
      explanation:
        'Vertices inside or downstream of a cycle never reach indegree 0, so fewer than n vertices enter the order.',
    },
    challenge:
      'Adapt Kahn’s algorithm with a min-heap to return the lexicographically smallest topological order.',
    summary: [
      'Kahn’s algorithm runs in O(V + E) using in-degree counts.',
      'Checking order.size() == n detects cycles cleanly.',
      'Topological order enables DP on DAGs.',
    ],
    glossary: ['topological sort', 'queue', 'vertex'],
    visualizer: 'topological-sort',
    problemId: 'graph-course-order',
  },
  {
    id: 'bellman-ford-negative',
    topicId: 'shortest-paths',
    title: 'Bellman-Ford & negative edge weights',
    subtitle: 'Relax all edges V−1 times and detect negative-weight cycles.',
    minutes: 14,
    objective: 'Compute single-source shortest paths when negative edge weights exist.',
    explanation: [
      'Dijkstra’s greedy assumption fails when negative edge weights exist because a later negative edge can improve an already-settled vertex.',
      'Bellman-Ford makes no greedy assumption: initialize dist[start] = 0 and others to INF, then run V - 1 rounds relaxing every edge (u, v, w): if dist[u] != INF and dist[u] + w < dist[v], update dist[v].',
      'Since any simple shortest path uses at most V - 1 edges, V - 1 rounds finalize all true shortest distances. Running a V-th round that still improves any distance proves a reachable negative cycle!',
    ],
    analogy:
      'If passing a message along every road V−1 times still reveals a cheaper shortcut on round V, a cost-reducing loop exists.',
    example: {
      cpp: cppMain(
        'vector<long long> bellmanFord(int n, int src, const vector<vector<int>>& edges) {\n    const long long INF = 1e18;\n    vector<long long> d(n, INF); d[src] = 0;\n    for (int i = 0; i < n - 1; i++) {\n        bool changed = false;\n        for (auto& e : edges) {\n            if (d[e[0]] < INF && d[e[0]] + e[2] < d[e[1]]) {\n                d[e[1]] = d[e[0]] + e[2]; changed = true;\n            }\n        }\n        if (!changed) break;\n    }\n    return d;\n}',
      ),
      python:
        'def bellman_ford(n, src, edges):\n    INF = 10**18\n    d = [INF] * n; d[src] = 0\n    for _ in range(n - 1):\n        changed = False\n        for u, v, w in edges:\n            if d[u] < INF and d[u] + w < d[v]:\n                d[v] = d[u] + w; changed = True\n        if not changed: break\n    return d',
      javascript:
        'function bellmanFord(n, src, edges) {\n  const d = new Array(n).fill(Infinity); d[src] = 0;\n  for (let i = 0; i < n - 1; i++) {\n    let changed = false;\n    for (const [u, v, w] of edges) {\n      if (d[u] + w < d[v]) { d[v] = d[u] + w; changed = true; }\n    }\n    if (!changed) break;\n  }\n  return d;\n}',
    },
    walkthrough: [
      'Guard d[u] < INF before adding weight w to avoid integer overflow or fake improvements from INF.',
      'Early exit when a full pass makes zero relaxations.',
      'A V-th pass detects negative cycles in O(VE) total time.',
    ],
    question: {
      prompt: 'Why is dist[u] < INF checked before relaxing edge (u, v, w) when w can be negative?',
      options: [
        'Because INF + (-5) would become smaller than INF, falsely marking unreachable v as reachable.',
        'To reverse the edge direction.',
        'Because negative weights cannot exist on source 0.',
      ],
      answer: 0,
      explanation:
        'Adding a negative weight to a finite INF sentinel makes it less than INF even though u was unreachable.',
    },
    challenge:
      'Find the cheapest flight from src to dst using at most k stops (k+1 relaxation rounds using prior-round distances).',
    summary: [
      'Bellman-Ford handles negative edge weights in O(VE).',
      'Copy distances per round when capping path edge count (at most k stops).',
      'V-th round relaxation indicates a negative cycle.',
    ],
    glossary: ['Bellman-Ford', 'edge', 'complexity'],
    visualizer: 'shortest-path',
    problemId: 'sp-bellman-k-stops',
  },
  {
    id: 'floyd-warshall-all-pairs',
    topicId: 'shortest-paths',
    title: 'Floyd-Warshall all-pairs shortest paths',
    subtitle: 'Compute shortest distances between every pair of vertices in O(V^3).',
    minutes: 12,
    objective: 'Implement Floyd-Warshall with the intermediate vertex loop k outermost.',
    explanation: [
      'When you need the shortest distance between EVERY pair (i, j) on a dense graph with small V (typically V <= 400), Floyd-Warshall fills an n×n matrix cleanly in three nested loops.',
      'The DP idea: let d[i][j] be the shortest path using only intermediate vertices in {0..k}. Allowing vertex k yields d[i][j] = min(d[i][j], d[i][k] + d[k][j]).',
      'Crucial order rule: the intermediate vertex loop k MUST be the OUTERMOST loop! Putting i or j outside k computes incomplete shortcuts.',
    ],
    analogy:
      'Upgrade a city mileage table one hub city k at a time: check if routing via hub k beats every current direct trip i -> j.',
    example: {
      cpp: cppMain(
        'void floydWarshall(vector<vector<long long>>& d) {\n    int n = d.size();\n    const long long INF = 1e15;\n    for (int k = 0; k < n; k++)\n        for (int i = 0; i < n; i++)\n            for (int j = 0; j < n; j++)\n                if (d[i][k] < INF && d[k][j] < INF)\n                    d[i][j] = min(d[i][j], d[i][k] + d[k][j]);\n}',
      ),
      python:
        'def floyd_warshall(d):\n    n = len(d)\n    for k in range(n):\n        for i in range(n):\n            for j in range(n):\n                if d[i][k] + d[k][j] < d[i][j]:\n                    d[i][j] = d[i][k] + d[k][j]',
      javascript:
        'function floydWarshall(d) {\n  const n = d.length;\n  for (let k = 0; k < n; k++)\n    for (let i = 0; i < n; i++)\n      for (let j = 0; j < n; j++)\n        if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];\n}',
    },
    walkthrough: [
      'Initialize d[i][i] = 0 and missing edges to INF.',
      'Iterate intermediate vertex k from 0 to n - 1 on the outside.',
      'Check d[i][i] < 0 afterward to detect negative cycles.',
    ],
    question: {
      prompt: 'Which loop variable MUST be outermost in Floyd-Warshall?',
      options: ['Source i', 'Destination j', 'Intermediate vertex k'],
      answer: 2,
      explanation:
        'All pairs must incorporate intermediate vertices {0..k-1} before using k as a bridge.',
    },
    challenge: 'Find the city with the fewest reachable neighbors within distance threshold.',
    summary: [
      'Floyd-Warshall runs in O(V^3) time and O(V^2) space.',
      'Always place intermediate loop k outermost.',
      'Ideal when V <= 400 and all-pairs queries are needed.',
    ],
    glossary: ['Floyd-Warshall', 'dynamic programming', 'matrix'],
    visualizer: 'shortest-path',
    problemId: 'sp-floyd-threshold',
  },
  {
    id: 'dp-memo-tabulation',
    topicId: 'dynamic-programming',
    title: 'From recursion to memoization & tabulation',
    subtitle: 'Eliminate exponential recomputation and optimize space down to O(1).',
    minutes: 14,
    objective:
      'Transform a naive recursion into top-down memoization, bottom-up tabulation, and O(1)-space state compression.',
    explanation: [
      'Naive recursion like climbing stairs ways(n) = ways(n-1) + ways(n-2) solves the same subproblems exponentially many times in O(2^n).',
      'Memoization (top-down DP) keeps the exact recursive structure and caches each computed answer in a memo array, dropping runtime to O(n).',
      'Tabulation (bottom-up DP) fills a dp array iteratively from base cases upward, eliminating recursion overhead. When dp[i] only depends on dp[i-1] and dp[i-2], two variables replace the entire array for O(1) space!',
    ],
    analogy:
      'Instead of re-calculating tomorrow’s cost from scratch every day, keep a two-line notepad holding yesterday and the day before.',
    example: {
      cpp: cppMain(
        'int climbStairs(int n) {\n    if (n <= 1) return 1;\n    int prev2 = 1, prev1 = 1;\n    for (int i = 2; i <= n; i++) {\n        int cur = prev1 + prev2;\n        prev2 = prev1; prev1 = cur;\n    }\n    return prev1;\n}',
      ),
      python:
        'def climb_stairs(n: int) -> int:\n    if n <= 1: return 1\n    prev2, prev1 = 1, 1\n    for _ in range(2, n + 1):\n        prev2, prev1 = prev1, prev1 + prev2\n    return prev1',
      javascript:
        'function climbStairs(n) {\n  if (n <= 1) return 1;\n  let prev2 = 1, prev1 = 1;\n  for (let i = 2; i <= n; i++) [prev2, prev1] = [prev1, prev1 + prev2];\n  return prev1;\n}',
    },
    walkthrough: [
      'Base cases: dp[0] = 1, dp[1] = 1.',
      'Recurrence: dp[i] = dp[i - 1] + dp[i - 2].',
      'Rolling variables compress O(n) table memory to O(1).',
    ],
    question: {
      prompt: 'When can bottom-up 1D DP space be reduced from O(n) to O(1)?',
      options: [
        'Whenever n is odd.',
        'When each state dp[i] depends only on a fixed constant number of recent states.',
        'Only when memoization fails.',
      ],
      answer: 1,
      explanation:
        'Depending only on k recent states (e.g. i-1 and i-2) lets us retain just k variables.',
    },
    challenge: 'Apply rolling variables to House Robber: dp[i] = max(dp[i-1], dp[i-2] + nums[i]).',
    summary: [
      'Memoization = recursion + cache; Tabulation = iterative bottom-up table.',
      'Always identify state meaning, base cases, and transition order.',
      'Compress state storage when transitions only look back a fixed window.',
    ],
    glossary: ['memoization', 'tabulation', 'dynamic programming'],
    visualizer: 'dp',
    problemId: 'dp-house-robber',
  },
  {
    id: 'dp-1d-2d-grid',
    topicId: 'dynamic-programming',
    title: '1D & 2D Grid DP',
    subtitle: 'Count paths and compute minimum path costs across rectangular grids.',
    minutes: 14,
    objective: 'Formulate 2D grid transitions and compress 2D DP tables into a single 1D row.',
    explanation: [
      'In grid DP, state dp[r][c] answers a question for cell (r, c), such as minimum cost or path count from (0, 0).',
      'When movement is restricted to right and down, cell (r, c) transitions cleanly from above dp[r-1][c] and left dp[r][c-1]. Obstacles simply zero out path count or set cost to INF.',
      'Because filling row r only reads row r-1 (currently stored in a 1D row vector dp[c]) and the already updated dp[c-1], a single 1D array of size C handles the whole grid in O(C) space!',
    ],
    analogy:
      'To reach any street intersection moving only east or south, add the ways to arrive from the north block and the west block.',
    example: {
      cpp: cppMain(
        'int minPathSum(const vector<vector<int>>& g) {\n    int R = g.size(), C = g[0].size();\n    vector<int> dp(C, 1e9); dp[0] = 0;\n    for (int r = 0; r < R; r++) {\n        dp[0] += g[r][0];\n        for (int c = 1; c < C; c++) dp[c] = min(dp[c], dp[c - 1]) + g[r][c];\n    }\n    return dp[C - 1];\n}',
      ),
      python:
        'def min_path_sum(g):\n    R, C = len(g), len(g[0])\n    dp = [10**9] * C; dp[0] = 0\n    for r in range(R):\n        dp[0] += g[r][0]\n        for c in range(1, C): dp[c] = min(dp[c], dp[c - 1]) + g[r][c]\n    return dp[-1]',
      javascript:
        'function minPathSum(g) {\n  const R = g.length, C = g[0].length, dp = new Array(C).fill(Infinity);\n  dp[0] = 0;\n  for (let r = 0; r < R; r++) {\n    dp[0] += g[r][0];\n    for (let c = 1; c < C; c++) dp[c] = Math.min(dp[c], dp[c - 1]) + g[r][c];\n  }\n  return dp[C - 1];\n}',
    },
    walkthrough: [
      'Before row 0, dp[0] = 0 and dp[1..C-1] = INF so row 0 sums left-to-right naturally.',
      'For each row, dp[0] accumulates downward along column 0.',
      'dp[c] before update represents above; dp[c-1] represents left.',
    ],
    question: {
      prompt:
        'In the 1D space-optimized grid DP loop from c = 1 to C - 1, what does dp[c] hold BEFORE updating it?',
      options: [
        'The value from the left cell (r, c - 1)',
        'The value from the cell above (r - 1, c)',
        'Always zero',
      ],
      answer: 1,
      explanation:
        'At column c, dp[c] still contains the previous row’s value, while dp[c - 1] was just updated for row r.',
    },
    challenge: 'Count unique paths from top-left to bottom-right around blocked obstacle cells.',
    summary: [
      'Define grid DP states cleanly at cell (r, c).',
      'Left-to-right 1D row updates compress O(RC) space to O(C).',
      'Watch out for row 0 / col 0 boundary rules and obstacle cells.',
    ],
    glossary: ['dynamic programming', 'matrix', 'tabulation'],
    visualizer: 'dp',
    problemId: 'dp-unique-paths-obstacles',
  },
  {
    id: 'dp-knapsack-subsequence',
    topicId: 'dynamic-programming',
    title: '0/1 Knapsack, Unbounded Knapsack & Subset Sum',
    subtitle: 'Understand why loop direction distinguishes using an item once vs infinitely.',
    minutes: 16,
    objective:
      'Write 1D DP for 0/1 Knapsack (reverse loop) and Unbounded/Coin Change (forward loop).',
    explanation: [
      'In 0/1 Knapsack, each item i with weight w and value v may be chosen AT MOST ONCE. In 1D DP, dp[c] stores best value for capacity c. Loop capacity c BACKWARD from W down to w so each item is only combined with states from previous items!',
      'In Unbounded Knapsack (such as Coin Change), each item may be reused UNLIMITED times. Simply looping capacity c FORWARD from w to W allows item i to build upon already-updated states containing itself.',
      'Subset Sum, Partition Equal Subset Sum, and Target Sum all reduce directly to 0/1 Knapsack!',
    ],
    analogy:
      'Backward capacity updates lock earlier items from the previous shelf; forward updates let you reach back into the same item bin again.',
    example: {
      cpp: cppMain(
        'int knapsack01(const vector<int>& wt, const vector<int>& val, int W) {\n    vector<int> dp(W + 1, 0);\n    for (int i = 0; i < (int)wt.size(); i++) {\n        for (int c = W; c >= wt[i]; c--) {\n            dp[c] = max(dp[c], dp[c - wt[i]] + val[i]);\n        }\n    }\n    return dp[W];\n}',
      ),
      python:
        'def knapsack01(wt, val, W):\n    dp = [0] * (W + 1)\n    for w, v in zip(wt, val):\n        for c in range(W, w - 1, -1):\n            dp[c] = max(dp[c], dp[c - w] + v)\n    return dp[W]',
      javascript:
        'function knapsack01(wt, val, W) {\n  const dp = new Array(W + 1).fill(0);\n  for (let i = 0; i < wt.length; i++) {\n    for (let c = W; c >= wt[i]; c--) dp[c] = Math.max(dp[c], dp[c - wt[i]] + val[i]);\n  }\n  return dp[W];\n}',
    },
    walkthrough: [
      'Initialize dp[0..W] = 0.',
      'Iterate over items on the outer loop.',
      'Loop c downward from W to wt[i] for 0/1; upward for unbounded.',
    ],
    question: {
      prompt: 'What happens if you loop c FORWARD from wt[i] to W in 0/1 Knapsack?',
      options: [
        'It computes the exact 0/1 answer faster.',
        'It mistakenly allows the same item i to be chosen multiple times (unbounded knapsack).',
        'It always produces 0.',
      ],
      answer: 1,
      explanation:
        'Updating smaller capacities first means dp[c - wt[i]] may already include item i in the same iteration.',
    },
    challenge: 'Implement Coin Change (minimum coins to reach amount) using a forward loop.',
    summary: [
      '0/1 Knapsack iterates capacity backward in 1D DP.',
      'Unbounded Knapsack / Coin Change iterates capacity forward.',
      'Total complexity is O(N * W) time and O(W) space.',
    ],
    glossary: ['knapsack', 'dynamic programming', 'tabulation'],
    visualizer: 'knapsack-dp',
    problemId: 'dp-coin-change',
  },
  {
    id: 'dp-lis-lcs',
    topicId: 'dynamic-programming',
    title: 'Subsequence DP: LIS & LCS',
    subtitle: 'Find Longest Increasing Subsequence (O(n log n)) and Longest Common Subsequence.',
    minutes: 16,
    objective:
      'Compute LIS in O(n^2) and O(n log n) with lower_bound, and compute LCS on two strings.',
    explanation: [
      'Longest Increasing Subsequence (LIS) tracks either dp[i] (longest increasing subsequence ending at i, O(n^2)) or tails[len] (smallest possible tail value of an increasing subsequence of length len + 1). Since tails stays strictly increasing, lower_bound updates it in O(n log n)!',
      'Longest Common Subsequence (LCS) compares two strings a and b with dp[i][j] = length of LCS for prefixes a[0..i-1], b[0..j-1].',
      'If a[i-1] == b[j-1], extend diagonal 1 + dp[i-1][j-1]; else take max(dp[i-1][j], dp[i][j-1]). Notice how LCS and Edit Distance share the exact same 2D prefix table structure!',
    ],
    analogy:
      'Building LIS tails is like dealing patience solitaire piles: place each card onto the leftmost pile whose top card is >= it.',
    example: {
      cpp: cppMain(
        'int lengthOfLIS(const vector<int>& nums) {\n    vector<int> tails;\n    for (int x : nums) {\n        auto it = lower_bound(tails.begin(), tails.end(), x);\n        if (it == tails.end()) tails.push_back(x);\n        else *it = x;\n    }\n    return tails.size();\n}',
      ),
      python:
        'import bisect\ndef length_of_lis(nums):\n    tails = []\n    for x in nums:\n        i = bisect.bisect_left(tails, x)\n        if i == len(tails): tails.append(x)\n        else: tails[i] = x\n    return len(tails)',
      javascript:
        'function lengthOfLIS(nums) {\n  const tails = [];\n  for (const x of nums) {\n    let l = 0, r = tails.length;\n    while (l < r) { const m = (l + r) >> 1; if (tails[m] < x) l = m + 1; else r = m; }\n    tails[l] = x;\n  }\n  return tails.length;\n}',
    },
    walkthrough: [
      'tails maintains minimum possible endings for each length.',
      'Strictly increasing requirement uses lower_bound (first >= x).',
      'Replacing *it with smaller x opens more room for later elements.',
    ],
    question: {
      prompt: 'For strictly increasing LIS, should you use lower_bound or upper_bound on tails?',
      options: ['lower_bound (>= x)', 'upper_bound (> x)', 'Either works identically'],
      answer: 0,
      explanation:
        'Using lower_bound overwrites an equal value x rather than appending after an equal x, preserving strict increase.',
    },
    challenge:
      'Compute Longest Common Subsequence length between two strings in O(min(m, n)) space.',
    summary: [
      'Patience binary search solves LIS in O(n log n).',
      'LCS compares prefix pairs in O(mn) time.',
      'Use upper_bound for non-decreasing subsequences.',
    ],
    glossary: ['dynamic programming', 'lower_bound', 'prefix'],
    visualizer: 'edit-distance-dp',
    problemId: 'dp-lis-length',
  },
  {
    id: 'dp-interval-state-bitmask',
    topicId: 'dynamic-programming',
    title: 'Interval DP, State-Machine DP & Bitmask DP',
    subtitle: 'Tackle split intervals, stock cooldown states, and small-subset TSP tours.',
    minutes: 18,
    objective:
      'Formulate interval split DP[l][r], multi-state DP transitions, and bitmask DP[mask][last].',
    explanation: [
      'Interval DP fills dp[l][r] by increasing interval length len = 2..n, splitting [l..r] at every k to combine dp[l][k] and dp[k+1][r] (e.g. burst balloons, matrix chain multiplication, palindromic partitions).',
      'State-Machine DP tracks distinct modes at step i — such as stock trading with hold, sold, and cooldown states: hold = max(hold, rest - price), sold = hold + price, rest = max(rest, sold).',
      'Bitmask DP encodes which subset of N <= 20 items has been visited in an integer mask: dp[mask | (1 << next)][next] transitions across subsets in O(2^n * n^2).',
    ],
    analogy:
      'State-machine DP tracks whether you hold an umbrella, just folded it, or walked empty-handed yesterday; bitmask DP tracks which cities on a checklist are ticked off.',
    example: {
      cpp: cppMain(
        'int maxProfitCooldown(const vector<int>& prices) {\n    int hold = -1e9, sold = 0, rest = 0;\n    for (int p : prices) {\n        int prevSold = sold;\n        sold = hold + p;\n        hold = max(hold, rest - p);\n        rest = max(rest, prevSold);\n    }\n    return max(sold, rest);\n}',
      ),
      python:
        'def max_profit_cooldown(prices):\n    hold, sold, rest = -10**9, 0, 0\n    for p in prices:\n        hold, sold, rest = max(hold, rest - p), hold + p, max(rest, sold)\n    return max(sold, rest)',
      javascript:
        'function maxProfitCooldown(prices) {\n  let hold = -Infinity, sold = 0, rest = 0;\n  for (const p of prices) {\n    const prevSold = sold;\n    sold = hold + p;\n    hold = Math.max(hold, rest - p);\n    rest = Math.max(rest, prevSold);\n  }\n  return Math.max(sold, rest);\n}',
    },
    walkthrough: [
      'Save prevSold before updating sold so rest reads yesterday’s state.',
      'Interval DP iterates by ascending range length.',
      'Bitmask DP requires N <= 20 because 2^N grows exponentially.',
    ],
    question: {
      prompt: 'In Interval DP for dp[l][r], in what order should you compute subproblems?',
      options: [
        'Increasing interval length (r - l + 1)',
        'Decreasing left endpoint l only',
        'Random order',
      ],
      answer: 0,
      explanation:
        'dp[l][r] depends on shorter sub-intervals inside [l..r], so computing shorter lengths first guarantees dependencies are ready.',
    },
    challenge: 'Write TSP shortest tour visiting all n <= 12 cities using dp[mask][u].',
    summary: [
      'Interval DP iterates length outward.',
      'State-machine DP separates mutually exclusive modes per step.',
      'Bitmask DP solves subset-order problems for N <= 20.',
    ],
    glossary: ['dynamic programming', 'bitmask', 'tabulation'],
    visualizer: 'dp',
    problemId: 'dp-stock-cooldown',
  },
  {
    id: 'mst-kruskal-prim',
    topicId: 'advanced-graphs',
    title: 'Minimum Spanning Trees: Kruskal & Prim',
    subtitle: 'Connect all vertices with minimum total edge weight without cycles.',
    minutes: 15,
    objective: 'Build an MST using Kruskal’s sorted edges + Union-Find and Prim’s min-heap.',
    explanation: [
      'A Spanning Tree of a connected undirected graph of V vertices picks V - 1 edges connecting every vertex with no cycles. A Minimum Spanning Tree (MST) minimizes total edge weight.',
      'Kruskal’s algorithm sorts all E edges by ascending weight in O(E log E), then scans them with Disjoint Set Union (DSU). Add edge (u, v) iff find(u) != find(v), stopping once V - 1 edges are added.',
      'Prim’s algorithm starts at node 0 and repeatedly picks the cheapest edge crossing from the visited set to an unvisited node using a min-heap in O((V + E) log V).',
    ],
    analogy:
      'To wire V buildings with minimum total cable, sort proposed cables shortest-first and lay each cable only if it joins two disconnected clusters.',
    example: {
      cpp: cppMain(
        'int kruskalMST(int n, vector<vector<int>>& edges) {\n    sort(edges.begin(), edges.end(), [](auto& a, auto& b) { return a[2] < b[2]; });\n    vector<int> p(n); iota(p.begin(), p.end(), 0);\n    function<int(int)> find = [&](int x) { return p[x] == x ? x : p[x] = find(p[x]); };\n    int total = 0, used = 0;\n    for (auto& e : edges) {\n        int a = find(e[0]), b = find(e[1]);\n        if (a != b) { p[b] = a; total += e[2]; used++; }\n    }\n    return used == n - 1 ? total : -1;\n}',
      ),
      python:
        'def kruskal_mst(n, edges):\n    edges.sort(key=lambda e: e[2])\n    p = list(range(n))\n    def find(x):\n        while p[x] != x: p[x] = p[p[x]]; x = p[x]\n        return x\n    total = used = 0\n    for u, v, w in edges:\n        a, b = find(u), find(v)\n        if a != b: p[b] = a; total += w; used += 1\n    return total if used == n - 1 else -1',
      javascript:
        'function kruskalMST(n, edges) {\n  edges.sort((a, b) => a[2] - b[2]);\n  const p = Array.from({ length: n }, (_, i) => i);\n  const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));\n  let total = 0, used = 0;\n  for (const [u, v, w] of edges) {\n    const a = find(u), b = find(v);\n    if (a !== b) { p[b] = a; total += w; used++; }\n  }\n  return used === n - 1 ? total : -1;\n}',
    },
    walkthrough: [
      'Sort edges by ascending weight.',
      'Check connectivity with DSU before merging.',
      'Confirm exactly n - 1 edges were chosen (otherwise the graph was disconnected).',
    ],
    question: {
      prompt: 'When does Kruskal’s algorithm reject an edge (u, v, w)?',
      options: [
        'When w is positive.',
        'When find(u) == find(v), meaning adding it creates a cycle.',
        'When u < v.',
      ],
      answer: 1,
      explanation:
        'Vertices already in the same component have a path between them, so adding another edge forms a redundant cycle.',
    },
    challenge: 'Use Kruskal to find the minimum cost to connect points on a 2D plane.',
    summary: [
      'Kruskal sorts edges and uses DSU in O(E log E).',
      'Prim grows one tree using a min-heap in O(E log V).',
      'Check used == V - 1 to detect disconnected graphs.',
    ],
    glossary: ['spanning tree', 'union-find', 'greedy'],
    visualizer: 'union-find',
    problemId: 'adv-graph-mst-cost',
  },
  {
    id: 'scc-eulerian-paths',
    topicId: 'advanced-graphs',
    title: 'Strongly Connected Components & Eulerian Paths',
    subtitle: 'Collapse directed cycles with Kosaraju and trace every edge once with Hierholzer.',
    minutes: 16,
    objective:
      'Count SCCs via two-pass Kosaraju DFS and verify Eulerian trail/circuit degree conditions.',
    explanation: [
      'In a directed graph, a Strongly Connected Component (SCC) is a maximal subset where every vertex can reach every other vertex. Kosaraju’s algorithm pushes vertices onto a finish stack in DFS 1, reverses all edges, and runs DFS 2 in reverse finish order to peel off one SCC per start.',
      'An Eulerian path visits every EDGE exactly once (unlike Hamiltonian paths which visit every vertex). Hierholzer’s algorithm walks unused edges until stuck and pushes vertices in post-order.',
      'An undirected connected graph has an Eulerian circuit iff every vertex has even degree, and an Eulerian trail iff 0 or 2 vertices have odd degree. Directed graphs require indeg == outdeg (or one start with out - in = 1 and one end with in - out = 1).',
    ],
    analogy:
      'Collapsing SCCs turns tangled one-way roundabouts into a clean one-way highway DAG; an Eulerian walk sketches a drawing without lifting the pen or retracing any line.',
    example: {
      cpp: cppMain(
        'int countSCC(int n, const vector<vector<int>>& edges) {\n    vector<vector<int>> adj(n), radj(n);\n    for (auto& e : edges) { adj[e[0]].push_back(e[1]); radj[e[1]].push_back(e[0]); }\n    vector<int> vis(n, 0), order;\n    function<void(int)> dfs1 = [&](int u) { vis[u] = 1; for (int v : adj[u]) if (!vis[v]) dfs1(v); order.push_back(u); };\n    for (int i = 0; i < n; i++) if (!vis[i]) dfs1(i);\n    fill(vis.begin(), vis.end(), 0);\n    int sccs = 0;\n    function<void(int)> dfs2 = [&](int u) { vis[u] = 1; for (int v : radj[u]) if (!vis[v]) dfs2(v); };\n    for (int i = n - 1; i >= 0; i--) if (!vis[order[i]]) { sccs++; dfs2(order[i]); }\n    return sccs;\n}',
      ),
      python:
        'def count_scc(n, edges):\n    adj, radj = [[] for _ in range(n)], [[] for _ in range(n)]\n    for u, v in edges: adj[u].append(v); radj[v].append(u)\n    vis, order = [False] * n, []\n    def dfs1(u):\n        vis[u] = True\n        for v in adj[u]:\n            if not vis[v]: dfs1(v)\n        order.append(u)\n    for i in range(n):\n        if not vis[i]: dfs1(i)\n    vis = [False] * n; sccs = 0\n    def dfs2(u):\n        vis[u] = True\n        for v in radj[u]:\n            if not vis[v]: dfs2(v)\n    for u in reversed(order):\n        if not vis[u]: sccs += 1; dfs2(u)\n    return sccs',
      javascript:
        'function countSCC(n, edges) {\n  const adj = Array.from({ length: n }, () => []), radj = Array.from({ length: n }, () => []);\n  for (const [u, v] of edges) { adj[u].push(v); radj[v].push(u); }\n  const vis = new Array(n).fill(false), order = [];\n  const dfs1 = (u) => { vis[u] = true; for (const v of adj[u]) if (!vis[v]) dfs1(v); order.push(u); };\n  for (let i = 0; i < n; i++) if (!vis[i]) dfs1(i);\n  vis.fill(false); let sccs = 0;\n  const dfs2 = (u) => { vis[u] = true; for (const v of radj[u]) if (!vis[v]) dfs2(v); };\n  for (let i = n - 1; i >= 0; i--) if (!vis[order[i]]) { sccs++; dfs2(order[i]); }\n  return sccs;\n}',
    },
    walkthrough: [
      'Pass 1 computes post-order completion sequence across the forward graph.',
      'Pass 2 traverses the transposed (reversed) graph in reverse post-order.',
      'Each DFS 2 call discovers exactly one Strongly Connected Component in O(V + E).',
    ],
    question: {
      prompt:
        'How many vertices of odd degree can a connected undirected graph have and still admit an Eulerian path?',
      options: ['0 or 2', 'Any even number', 'Exactly 1'],
      answer: 0,
      explanation:
        'Every intermediate vertex enters and exits in pairs (even degree); only the start and end may have odd degree.',
    },
    challenge:
      'Reconstruct a valid flight itinerary using every ticket once via Hierholzer’s algorithm.',
    summary: [
      'Kosaraju finds all SCCs in two O(V + E) DFS passes.',
      'Eulerian circuits require balanced degrees on every vertex.',
      'Hierholzer builds Eulerian paths in O(E) time.',
    ],
    glossary: ['strongly connected component', 'Eulerian path', 'vertex'],
    visualizer: 'dfs',
    problemId: 'adv-graph-scc-count',
  },
  {
    id: 'string-rolling-hash',
    topicId: 'advanced-strings',
    title: 'Rolling Hash (Rabin-Karp) & Z-Algorithm',
    subtitle: 'Compare substrings in O(1) using polynomial hashes or Z-boxes.',
    minutes: 15,
    objective:
      'Compute sliding polynomial rolling hashes modulo a large prime for O(n) substring matching.',
    explanation: [
      'Comparing two length-m substrings directly takes O(m). A polynomial rolling hash encodes string s[0..m-1] as (s[0]*B^(m-1) + ... + s[m-1]) mod M.',
      'Sliding the window right by 1 character drops s[l]*B^(m-1), multiplies by B, and adds s[r] in O(1)! Compare characters directly on hash hits (or use double hashing with two mod primes) to eliminate collision false positives.',
      'Rolling hashing shines when checking whether ANY duplicate substring of length L exists inside binary search on L!',
    ],
    analogy:
      'Like updating a rolling multi-digit number when sliding a window across digits: drop the leading digit, shift left ×10, and add the new ones digit.',
    example: {
      cpp: cppMain(
        'int rabinKarpCount(const string& t, const string& p) {\n    if (p.size() > t.size()) return 0;\n    const long long B = 131, M = 1000000007;\n    long long ph = 0, th = 0, pw = 1;\n    int m = p.size(), n = t.size(), hits = 0;\n    for (int i = 0; i < m; i++) {\n        ph = (ph * B + p[i]) % M;\n        th = (th * B + t[i]) % M;\n        if (i + 1 < m) pw = (pw * B) % M;\n    }\n    for (int i = 0; i <= n - m; i++) {\n        if (th == ph && t.compare(i, m, p) == 0) hits++;\n        if (i + m < n) {\n            th = (th - t[i] * pw % M + M) % M;\n            th = (th * B + t[i + m]) % M;\n        }\n    }\n    return hits;\n}',
      ),
      python:
        'def rabin_karp_count(t, p):\n    if len(p) > len(t): return 0\n    B, M, m, n = 131, 10**9 + 7, len(p), len(t)\n    ph = th = 0; pw = pow(B, m - 1, M); hits = 0\n    for i in range(m):\n        ph = (ph * B + ord(p[i])) % M\n        th = (th * B + ord(t[i])) % M\n    for i in range(n - m + 1):\n        if th == ph and t[i:i + m] == p: hits += 1\n        if i + m < n: th = ((th - ord(t[i]) * pw) * B + ord(t[i + m])) % M\n    return hits',
      javascript:
        'function rabinKarpCount(t, p) {\n  if (p.length > t.length) return 0;\n  const B = 131n, M = 1000000007n, m = p.length;\n  let ph = 0n, th = 0n, pw = 1n, hits = 0;\n  for (let i = 0; i < m; i++) {\n    ph = (ph * B + BigInt(p.charCodeAt(i))) % M;\n    th = (th * B + BigInt(t.charCodeAt(i))) % M;\n    if (i + 1 < m) pw = (pw * B) % M;\n  }\n  for (let i = 0; i <= t.length - m; i++) {\n    if (th === ph && t.slice(i, i + m) === p) hits++;\n    if (i + m < t.length) th = (((th - BigInt(t.charCodeAt(i)) * pw) % M + M) * B + BigInt(t.charCodeAt(i + m))) % M;\n  }\n  return hits;\n}',
    },
    walkthrough: [
      'Precompute B^(m-1) mod M to subtract the outgoing character cleanly.',
      'Add M before taking % M in C++/JS so subtraction never stays negative.',
      'Verify exact equality on hash match (or use two independent moduli).',
    ],
    question: {
      prompt: 'Why should you add M before applying % M after subtracting an outgoing term in C++?',
      options: [
        'C++ % can produce a negative remainder when the left operand is negative.',
        'It doubles the hash range.',
        'Otherwise C++ refuses to compile.',
      ],
      answer: 0,
      explanation:
        'In C++ and JS, (-3) % 7 is -3 rather than 4, so adding M guarantees a nonnegative canonical residue.',
    },
    challenge:
      'Check if string b is a substring of repeated rotations of a using rolling hash or KMP.',
    summary: [
      'Rolling hash updates window hashes in O(1).',
      'Always handle negative modulo residues carefully in C++/JS.',
      'Combine with binary search to find longest repeated substrings.',
    ],
    glossary: ['rolling hash', 'string', 'sliding window'],
    visualizer: 'kmp',
    problemId: 'str-repeated-dna-hash',
  },
  {
    id: 'lru-lfu-design',
    topicId: 'interview-patterns',
    title: 'Design an LRU Cache (Hash Map + Doubly Linked List)',
    subtitle: 'Achieve O(1) get and O(1) put with key-to-node indexing.',
    minutes: 16,
    objective: 'Pair a hash map with a doubly linked list using sentinel head/tail nodes.',
    explanation: [
      'An LRU (Least Recently Used) cache supports get(key) and put(key, val) in O(1). A plain array takes O(n) to move an accessed item to the front, and a hash map alone has no recency order.',
      'Store (key, val) inside doubly linked list nodes ordered from most recent (after dummy head) to least recent (before dummy tail). The hash map maps key -> node pointer/reference!',
      'Using dummy head and tail sentinel nodes eliminates every empty-list or single-node null check during remove() and insertAfterHead().',
    ],
    analogy:
      'Keep an alphabetical phonebook pointing directly to bookmarks in a recency-ordered notebook so any page moves to the front instantly.',
    example: {
      cpp: cppMain(
        'struct Node { int k, v; Node *prev, *next; Node(int k=0,int v=0):k(k),v(v),prev(nullptr),next(nullptr){} };\n// Unlink node in O(1): node->prev->next = node->next; node->next->prev = node->prev;',
      ),
      python:
        'from collections import OrderedDict\n# OrderedDict.move_to_end(key) and popitem(last=False) implement the same map+DLL internally.',
      javascript:
        '// JavaScript Map preserves insertion order: delete(k) + set(k, v) moves an entry to most-recent in O(1).',
    },
    walkthrough: [
      'Create dummy head <-> dummy tail so edge removals never handle null.',
      'On get(k): unlink node and insert right after head.',
      'On put(k, v) at capacity: evict tail->prev and erase its key from the map.',
    ],
    question: {
      prompt: 'Why must the DLL node store BOTH key and value instead of only value?',
      options: [
        'To sort the hash map.',
        'So when evicting tail->prev, you know which key to delete from the hash map.',
        'To count cache hits.',
      ],
      answer: 1,
      explanation:
        'Eviction starts at the tail node; storing the key inside the node lets you erase map[tail->prev->key] in O(1).',
    },
    challenge: 'Simulate an LRU cache sequence of get/put operations and return get outputs.',
    summary: [
      'Hash Map + Doubly Linked List gives O(1) lookup and O(1) recency updates.',
      'Sentinel head/tail nodes eliminate null edge cases.',
      'Store keys in nodes for O(1) map eviction.',
    ],
    glossary: ['hash map', 'complexity', 'pointer'],
    visualizer: 'linked-list',
    problemId: 'design-lru-sim',
  },
  {
    id: 'sweep-line-synthesis',
    topicId: 'interview-patterns',
    title: 'Sweep Line & Interval Events',
    subtitle: 'Convert overlapping intervals into sorted (+1 / -1) timestamp events.',
    minutes: 14,
    objective:
      'Solve maximum concurrent meetings and interval coverage via sorted boundary events.',
    explanation: [
      'Many interval problems ask for peak overlap, total covered length, or minimum rooms required. Instead of comparing every pair in O(n^2), split each [start, end) interval into two events: (start, +1) and (end, -1).',
      'Sort all 2n events by time ascending. Crucially, if one interval ends at t and another starts at t, process -1 BEFORE +1 so touching intervals do not count as overlapping!',
      'Scan the sorted events accumulating active += delta; the running maximum gives peak simultaneous intervals in O(n log n).',
    ],
    analogy:
      'Count guests in a conference hall by recording +1 when someone enters and -1 when someone leaves.',
    example: {
      cpp: cppMain(
        'int minRooms(const vector<vector<int>>& intervals) {\n    vector<pair<int, int>> ev;\n    for (auto& iv : intervals) { ev.push_back({iv[0], 1}); ev.push_back({iv[1], -1}); }\n    sort(ev.begin(), ev.end());\n    int cur = 0, best = 0;\n    for (auto [t, d] : ev) { cur += d; best = max(best, cur); }\n    return best;\n}',
      ),
      python:
        'def min_rooms(intervals):\n    ev = []\n    for s, e in intervals: ev.extend([(s, 1), (e, -1)])\n    ev.sort()\n    cur = best = 0\n    for _, d in ev: cur += d; best = max(best, cur)\n    return best',
      javascript:
        'function minRooms(intervals) {\n  const ev = [];\n  for (const [s, e] of intervals) ev.push([s, 1], [e, -1]);\n  ev.sort((a, b) => a[0] - b[0] || a[1] - b[1]);\n  let cur = 0, best = 0;\n  for (const [, d] of ev) { cur += d; best = Math.max(best, cur); }\n  return best;\n}',
    },
    walkthrough: [
      'Emit (start, +1) and (end, -1) for every interval.',
      'Sorting pairs naturally places -1 before +1 on equal timestamps.',
      'Scan once tracking the maximum running active count.',
    ],
    question: {
      prompt: 'When intervals [1, 5) and [5, 8) meet at t = 5, why must (5, -1) precede (5, +1)?',
      options: [
        'Because the first meeting vacates the room at t = 5 before the next starts.',
        'Because negative timestamps are invalid.',
        'It doubles the active count.',
      ],
      answer: 0,
      explanation:
        'Processing departures (-1) before arrivals (+1) frees the room immediately when intervals are half-open.',
    },
    challenge: 'Merge overlapping intervals and compute total covered duration.',
    summary: [
      'Sweep line transforms 2D interval overlap into 1D sorted events.',
      'Tie-break departures before arrivals for half-open intervals.',
      'Runs in O(n log n) time.',
    ],
    glossary: ['sorting', 'greedy', 'complexity'],
    visualizer: 'greedy',
    problemId: 'pattern-min-rooms',
  },
  {
    id: 'oa-constraints-complexity',
    topicId: 'oa-readiness',
    title: 'Choosing algorithms from input constraints',
    subtitle: 'Estimate operation budgets (~10^7 ops/sec) before writing code.',
    minutes: 10,
    objective:
      'Infer safe maximum Big-O time complexity and integer width directly from constraints.',
    explanation: [
      'Competitive and OA judges execute roughly 10^7 to 10^8 simple operations within a 1–2 second time limit. Reading the constraints first immediately rules out invalid approaches!',
      'Quick guide: N <= 20 allows O(2^N) backtracking/bitmask; N <= 500 allows O(N^3) Floyd-Warshall/interval DP; N <= 5,000 allows O(N^2) DP; N <= 2×10^5 requires O(N log N) or O(N); N <= 10^9 requires O(log N), O(sqrt N), or O(1).',
      'Also check value ranges: if answers can reach N * maxVal = 10^5 * 10^9 = 10^14, C++ MUST use long long (64-bit) rather than 32-bit int!',
    ],
    analogy:
      'Checking constraints before coding is like checking travel time before choosing to walk, drive, or fly.',
    example: {
      cpp: cppMain(
        'long long maxSubarraySum(const vector<int>& a) {\n    long long best = a[0], cur = 0;\n    for (int x : a) {\n        cur = max<long long>(x, cur + x);\n        best = max(best, cur);\n    }\n    return best;\n}',
      ),
      python:
        'def max_subarray_sum(a):\n    best = a[0]; cur = 0\n    for x in a:\n        cur = max(x, cur + x)\n        best = max(best, cur)\n    return best',
      javascript:
        'function maxSubarraySum(a) {\n  let best = a[0], cur = 0;\n  for (const x of a) { cur = Math.max(x, cur + x); best = Math.max(best, cur); }\n  return best;\n}',
    },
    walkthrough: [
      'N up to 10^5 demands an O(n) or O(n log n) algorithm like Kadane’s.',
      'Running sums use long long so 10^5 × 10^9 cannot overflow 32-bit int.',
      'Initialize best to a[0] so all-negative arrays still work.',
    ],
    question: {
      prompt: 'If a problem gives N <= 100,000 and a 1-second limit, which complexity will TLE?',
      options: ['O(N)', 'O(N log N)', 'O(N^2)'],
      answer: 2,
      explanation: 'N^2 = 10^10 operations, roughly 1000× slower than a 1-second execution budget.',
    },
    challenge:
      'Check constraints for 32-bit overflow and empty/single-element inputs before submitting.',
    summary: [
      'Map constraint N to target Big-O before coding.',
      'Use 64-bit long long when products or sums exceed 2×10^9.',
      'Test edge cases: minimum N, negative numbers, duplicates.',
    ],
    glossary: ['complexity', 'constraint', 'overflow'],
    visualizer: 'array',
    problemId: 'oa-kadane-max-subarray',
  },
  {
    id: 'oa-stdio-patterns',
    topicId: 'oa-readiness',
    title: 'Standard I/O & multi-test OA parsing',
    subtitle: 'Read t test cases, space-separated arrays, and graphs cleanly via stdin/stdout.',
    minutes: 12,
    objective:
      'Write fast, complete C++17, Python, and JavaScript programs using standard input and output.',
    explanation: [
      'Many online assessments and Codeforces-style platforms do NOT wrap your code in a Solution class — they feed raw lines into standard input (cin / sys.stdin / fs.readFileSync(0)) and compare standard output.',
      'A common OA header reads t test cases, then for each test reads n followed by n integers (or m edges). Always reset per-test-case containers inside the loop so state never leaks from test 1 into test 2!',
      'In C++, enable ios::sync_with_stdio(false); cin.tie(nullptr); and output "\\n" instead of endl.',
    ],
    analogy:
      'Reading raw stdin is like unloading shipping crates directly from a truck instead of waiting for someone to unpack each box.',
    example: {
      cpp: cppMain(
        'int main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int t; if (!(cin >> t)) return 0;\n    while (t--) {\n        int n; cin >> n;\n        long long total = 0;\n        for (int i = 0; i < n; i++) { long long x; cin >> x; total += x; }\n        cout << total << "\\n";\n    }\n    return 0;\n}',
      ),
      python:
        'import sys\ndata = sys.stdin.read().split()\nif data:\n    it = iter(data)\n    t = int(next(it))\n    out = []\n    for _ in range(t):\n        n = int(next(it))\n        out.append(str(sum(int(next(it)) for _ in range(n))))\n    print("\\n".join(out))',
      javascript:
        'const fs = require("fs");\nconst tokens = fs.readFileSync(0, "utf8").trim().split(/\\s+/);\nif (tokens[0]) {\n  let idx = 0;\n  const t = Number(tokens[idx++]);\n  const out = [];\n  for (let tc = 0; tc < t; tc++) {\n    const n = Number(tokens[idx++]);\n    let sum = 0;\n    for (let i = 0; i < n; i++) sum += Number(tokens[idx++]);\n    out.push(sum);\n  }\n  console.log(out.join("\\n"));\n}',
    },
    walkthrough: [
      'Tokenizing sys.stdin.read().split() in Python/JS handles arbitrary newlines and extra spaces cleanly.',
      'C++ cin >> var automatically skips whitespace across spaces and newlines.',
      'Reset total inside the while (t--) loop on every test case.',
    ],
    question: {
      prompt:
        'What bug happens if you forget to clear a global visited array inside a multi-test while (t--) loop?',
      options: [
        'Compilation error.',
        'Visited flags from test case 1 poison test case 2.',
        'cin stops reading numbers.',
      ],
      answer: 1,
      explanation: 'Leftover state across test cases causes later cases to skip nodes or miscount.',
    },
    challenge:
      'Write a complete stdio program that reads t test cases and computes prefix queries.',
    summary: [
      'Tokenized reading handles varying whitespace cleanly across languages.',
      'Always reinitialize state per test case.',
      'Keep fast I/O active and flush once at exit.',
    ],
    glossary: ['input', 'output', 'syntax'],
    problemId: 'oa-stdio-query-sums',
  },
];
