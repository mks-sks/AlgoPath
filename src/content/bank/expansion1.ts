import type { Problem } from '@/lib/types';
import { fnProblem } from './builder';

export const expansion1Problems: Problem[] = [
  fnProblem({
    id: 'basics-is-prime',
    title: 'Trial Division Primality Test',
    topicId: 'programming-basics',
    difficulty: 'Easy',
    description:
      'Return true if integer n is a prime number (>= 2 with no divisors other than 1 and n), false otherwise.',
    input: 'Integer n.',
    output: 'Boolean.',
    constraints: ['-10^6 <= n <= 10^9'],
    examples: [
      { input: '{"n":29}', output: 'true', explanation: '29 has no factor in [2..5].' },
      { input: '{"n":1}', output: 'false', explanation: '1 is not prime.' },
    ],
    edgeCases: [
      'n <= 1 returns false',
      'Large composite perfect square uses d * d <= n safely in 64-bit',
    ],
    signature: { method: 'isPrime', params: [{ name: 'n', type: 'int' }], returnType: 'bool' },
    prerequisites: ['programming-basics'],
    hints: [
      'Check n < 2 -> false, n == 2 -> true, n % 2 == 0 -> false, then test odd d with 1LL * d * d <= n.',
    ],
    pattern: 'Bounded Factor Trial Division',
    complexity: {
      time: 'O(sqrt(n))',
      space: 'O(1)',
      explanation: 'Tests odd factors up to sqrt(n).',
    },
    solution: {
      python:
        'class Solution:\n    def isPrime(self, n: int) -> bool:\n        if n < 2: return False\n        if n == 2: return True\n        if n % 2 == 0: return False\n        d = 3\n        while d * d <= n:\n            if n % d == 0: return False\n            d += 2\n        return True',
      javascript:
        'function isPrime(n) {\n  if (n < 2) return false;\n  if (n === 2) return true;\n  if (n % 2 === 0) return false;\n  for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false;\n  return true;\n}',
      cpp: 'class Solution {\npublic:\n    bool isPrime(int n) {\n        if (n < 2) return false;\n        if (n == 2) return true;\n        if (n % 2 == 0) return false;\n        for (long long d = 3; d * d <= n; d += 2) if (n % d == 0) return false;\n        return true;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'cpp-pair-sum-count-sorted',
    title: 'Count Pairs <= Limit via upper_bound',
    topicId: 'cpp-fundamentals',
    difficulty: 'Medium',
    description:
      'Given integer array nums and integer limit, count pairs (i, j) with i < j and nums[i] + nums[j] <= limit using sorting + two pointers/STL bounds.',
    input: 'Array nums and integer limit.',
    output: '64-bit count of valid pairs.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[1,3,5,7],"limit":8}',
        output: '4',
        explanation: '(1,3),(1,5),(1,7),(3,5) all <= 8.',
      },
      {
        input: '{"nums":[5,5,5],"limit":9}',
        output: '0',
        explanation: 'Smallest pair sums to 10.',
      },
    ],
    edgeCases: ['Negative numbers included', 'n = 10^5 pair count needs long long'],
    signature: {
      method: 'countPairsAtMost',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'limit', type: 'int' },
      ],
      returnType: 'long',
    },
    prerequisites: ['cpp-fundamentals'],
    hints: [
      'Sort nums, then if nums[l] + nums[r] <= limit, all pairs (l, l+1..r) qualify -> ans += r - l; l++.',
    ],
    pattern: 'Sorted STL Bound / Window Pair Count',
    complexity: {
      time: 'O(n log n)',
      space: 'O(1) extra',
      explanation: 'Sort + linear pointer pass.',
    },
    solution: {
      python:
        'class Solution:\n    def countPairsAtMost(self, nums: list[int], limit: int) -> int:\n        a = sorted(nums); l, r, ans = 0, len(a) - 1, 0\n        while l < r:\n            if a[l] + a[r] <= limit: ans += r - l; l += 1\n            else: r -= 1\n        return ans',
      javascript:
        'function countPairsAtMost(nums, limit) {\n  const a = [...nums].sort((x, y) => x - y);\n  let l = 0, r = a.length - 1, ans = 0;\n  while (l < r) { if (a[l] + a[r] <= limit) { ans += r - l; l++; } else r--; }\n  return ans;\n}',
      cpp: 'class Solution {\npublic:\n    long long countPairsAtMost(vector<int>& nums, int limit) {\n        sort(nums.begin(), nums.end());\n        int l = 0, r = (int)nums.size() - 1; long long ans = 0;\n        while (l < r) { if (0LL + nums[l] + nums[r] <= limit) { ans += r - l; l++; } else r--; }\n        return ans;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'comp-tribonacci',
    title: 'Linear Tribonacci Sequence Term',
    topicId: 'complexity',
    difficulty: 'Easy',
    description:
      'T(0) = 0, T(1) = 1, T(2) = 1, and T(n) = T(n-1) + T(n-2) + T(n-3) mod 10^9+7. Compute T(n) in O(n) time and O(1) space.',
    input: 'Non-negative integer n.',
    output: 'T(n) modulo 10^9 + 7.',
    constraints: ['0 <= n <= 10^5'],
    examples: [
      { input: '{"n":4}', output: '4', explanation: 'T(3)=2, T(4)=1+1+2=4.' },
      { input: '{"n":0}', output: '0', explanation: 'Base case 0.' },
    ],
    edgeCases: ['n = 0, 1, 2 base cases', 'Large n modulo 10^9+7'],
    signature: { method: 'tribonacci', params: [{ name: 'n', type: 'int' }], returnType: 'int' },
    prerequisites: ['complexity'],
    hints: ['Naive 3-way recursion takes O(3^n); rotate three rolling variables in O(n) time!'],
    pattern: 'O(n) Rolling State Replacing O(3^n)',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Constant three-variable sliding state.',
    },
    solution: {
      python:
        'class Solution:\n    def tribonacci(self, n: int) -> int:\n        if n == 0: return 0\n        if n <= 2: return 1\n        MOD = 10**9 + 7; a, b, c = 0, 1, 1\n        for _ in range(3, n + 1): a, b, c = b, c, (a + b + c) % MOD\n        return c',
      javascript:
        'function tribonacci(n) {\n  if (n === 0) return 0; if (n <= 2) return 1;\n  const MOD = 1000000007; let a = 0, b = 1, c = 1;\n  for (let i = 3; i <= n; i++) { const d = ((a + b) % MOD + c) % MOD; a = b; b = c; c = d; }\n  return c;\n}',
      cpp: 'class Solution {\npublic:\n    int tribonacci(int n) {\n        if (n == 0) return 0; if (n <= 2) return 1;\n        const long long MOD = 1000000007; long long a = 0, b = 1, c = 1;\n        for (int i = 3; i <= n; i++) { long long d = (a + b + c) % MOD; a = b; b = c; c = d; }\n        return (int)c;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'arr-max-consecutive-ones',
    title: 'Longest Streak of 1s',
    topicId: 'arrays',
    difficulty: 'Starter',
    description: 'Return the maximum number of consecutive 1s in binary integer array nums.',
    input: 'Binary array nums.',
    output: 'Maximum consecutive 1s.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[1,1,0,1,1,1]}',
        output: '3',
        explanation: 'Trailing streak has length 3.',
      },
      { input: '{"nums":[0,0]}', output: '0', explanation: 'No ones present.' },
    ],
    edgeCases: ['Empty array', 'Trailing 1s'],
    signature: {
      method: 'maxConsecutiveOnes',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['arrays'],
    hints: ['Reset cur = 0 on 0; increment and track max on 1.'],
    pattern: 'Streak Counter',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Linear pass.' },
    solution: {
      python:
        'class Solution:\n    def maxConsecutiveOnes(self, nums: list[int]) -> int:\n        cur = best = 0\n        for x in nums: cur = cur + 1 if x == 1 else 0; best = max(best, cur)\n        return best',
      javascript:
        'function maxConsecutiveOnes(nums) {\n  let cur = 0, best = 0;\n  for (const x of nums) { cur = x === 1 ? cur + 1 : 0; if (cur > best) best = cur; }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    int maxConsecutiveOnes(vector<int>& nums) {\n        int cur = 0, best = 0;\n        for (int x : nums) { cur = (x == 1 ? cur + 1 : 0); best = max(best, cur); }\n        return best;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'arr-leaders-right',
    title: 'Elements Greater Than All Right Neighbors',
    topicId: 'arrays',
    difficulty: 'Easy',
    description:
      'An element nums[i] is a right-leader if it is strictly greater than every element to its right (the last element is always a leader). Return all leaders in left-to-right order.',
    input: 'Integer array nums.',
    output: 'Array of right-leaders in original relative order.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[16,17,4,3,5,2]}',
        output: '[17,5,2]',
        explanation: 'Leaders scanning right-to-left then reversing.',
      },
      {
        input: '{"nums":[5,5,5]}',
        output: '[5]',
        explanation: 'Strict inequality rejects earlier equal 5s.',
      },
    ],
    edgeCases: ['Empty array -> []', 'Strict > means ties are excluded except rightmost'],
    signature: {
      method: 'arrayLeaders',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[]',
    },
    prerequisites: ['arrays'],
    hints: [
      'Scan backward from right end maintaining maxSoFar; push whenever nums[i] > maxSoFar, then reverse output.',
    ],
    pattern: 'Right-to-Left Suffix Maximum Sweep',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Single reverse pass.' },
    solution: {
      python:
        'class Solution:\n    def arrayLeaders(self, nums: list[int]) -> list[int]:\n        out = []; mx = float("-inf")\n        for x in reversed(nums):\n            if x > mx: out.append(x); mx = x\n        out.reverse(); return out',
      javascript:
        'function arrayLeaders(nums) {\n  const out = []; let mx = -Infinity;\n  for (let i = nums.length - 1; i >= 0; i--) if (nums[i] > mx) { out.push(nums[i]); mx = nums[i]; }\n  return out.reverse();\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> arrayLeaders(vector<int>& nums) {\n        vector<int> out; long long mx = LLONG_MIN;\n        for (int i = (int)nums.size() - 1; i >= 0; i--) if (nums[i] > mx) { out.push_back(nums[i]); mx = nums[i]; }\n        reverse(out.begin(), out.end()); return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'arr-subarray-product-lt-k',
    title: 'Subarrays With Product Strictly Less Than K',
    topicId: 'arrays',
    difficulty: 'Medium',
    description:
      'Given positive integers nums and threshold k, count contiguous non-empty subarrays where the product of all elements is strictly less than k.',
    input: 'Positive array nums and integer k.',
    output: '64-bit subarray count.',
    constraints: ['0 <= nums.length <= 10^5', '1 <= nums[i] <= 1000', '0 <= k <= 10^9'],
    examples: [
      {
        input: '{"nums":[10,5,2,6],"k":100}',
        output: '8',
        explanation: 'All 10 subarrays except [10,5,2] and [10,5,2,6].',
      },
      { input: '{"nums":[1,2,3],"k":0}', output: '0', explanation: 'Positive product never < 1.' },
    ],
    edgeCases: ['k <= 1 returns 0 immediately (preventing infinite shrink loop!)'],
    signature: {
      method: 'subarrayProductLessThanK',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'long',
    },
    prerequisites: ['arrays', 'sliding-window'],
    hints: [
      'Guard k <= 1 -> return 0 upfront.',
      'Maintain product < k window [l..r], adding (r - l + 1) subarrays ending at r!',
    ],
    pattern: 'Product Sliding Window Count',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Linear pointer sweep.' },
    solution: {
      python:
        'class Solution:\n    def subarrayProductLessThanK(self, nums: list[int], k: int) -> int:\n        if k <= 1: return 0\n        prod, l, ans = 1, 0, 0\n        for r, x in enumerate(nums):\n            prod *= x\n            while prod >= k: prod //= nums[l]; l += 1\n            ans += r - l + 1\n        return ans',
      javascript:
        'function subarrayProductLessThanK(nums, k) {\n  if (k <= 1) return 0;\n  let prod = 1, l = 0, ans = 0;\n  for (let r = 0; r < nums.length; r++) {\n    prod *= nums[r];\n    while (prod >= k) prod /= nums[l++];\n    ans += r - l + 1;\n  }\n  return ans;\n}',
      cpp: 'class Solution {\npublic:\n    long long subarrayProductLessThanK(vector<int>& nums, int k) {\n        if (k <= 1) return 0;\n        long long prod = 1, ans = 0; int l = 0;\n        for (int r = 0; r < (int)nums.size(); r++) {\n            prod *= nums[r];\n            while (prod >= k) prod /= nums[l++];\n            ans += r - l + 1;\n        }\n        return ans;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'matrix-toeplitz',
    title: 'Verify Constant-Diagonal (Toeplitz) Matrix',
    topicId: 'matrices',
    difficulty: 'Easy',
    description:
      'A matrix is Toeplitz if every top-left to bottom-right diagonal shares identical values. Return true if grid is Toeplitz.',
    input: '2D integer grid.',
    output: 'Boolean.',
    constraints: ['1 <= m, n <= 500'],
    examples: [
      {
        input: '{"grid":[[1,2,3,4],[5,1,2,3],[9,5,1,2]]}',
        output: 'true',
        explanation: 'Each cell equals top-left neighbor.',
      },
      { input: '{"grid":[[1,2],[2,2]]}', output: 'false', explanation: '1 != 2 on main diagonal.' },
    ],
    edgeCases: ['1xn or mx1 grids are trivially Toeplitz'],
    signature: {
      method: 'isToeplitzMatrix',
      params: [{ name: 'grid', type: 'int[][]' }],
      returnType: 'bool',
    },
    prerequisites: ['matrices'],
    hints: ['Simply check grid[r][c] == grid[r - 1][c - 1] for all r >= 1, c >= 1.'],
    pattern: 'Local Diagonal Step Invariant',
    complexity: { time: 'O(m * n)', space: 'O(1)', explanation: 'Checks each interior cell once.' },
    solution: {
      python:
        'class Solution:\n    def isToeplitzMatrix(self, grid: list[list[int]]) -> bool:\n        return all(grid[r][c] == grid[r - 1][c - 1] for r in range(1, len(grid)) for c in range(1, len(grid[0])))',
      javascript:
        'function isToeplitzMatrix(grid) {\n  for (let r = 1; r < grid.length; r++) for (let c = 1; c < grid[0].length; c++) if (grid[r][c] !== grid[r - 1][c - 1]) return false;\n  return true;\n}',
      cpp: 'class Solution {\npublic:\n    bool isToeplitzMatrix(vector<vector<int>>& grid) {\n        for (int r = 1; r < (int)grid.size(); r++) for (int c = 1; c < (int)grid[0].size(); c++)\n            if (grid[r][c] != grid[r - 1][c - 1]) return false;\n        return true;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'matrix-island-perimeter',
    title: 'Single Island Perimeter Measurement',
    topicId: 'matrices',
    difficulty: 'Easy',
    description:
      'Given a grid where 1 = land and 0 = water, compute total boundary perimeter of all land cells (each land cell contributes 4 sides minus 1 per adjacent land side).',
    input: 'Binary grid.',
    output: 'Integer perimeter.',
    constraints: ['1 <= m, n <= 300'],
    examples: [
      {
        input: '{"grid":[[0,1,0,0],[1,1,1,0],[0,1,0,0],[1,1,0,0]]}',
        output: '16',
        explanation: '7 land cells contribute 28 sides minus 12 shared edges = 16.',
      },
      { input: '{"grid":[[1]]}', output: '4', explanation: '4 outer sides.' },
    ],
    edgeCases: [
      'Empty/all-water returns 0',
      'Check grid[r-1][c] and grid[r][c-1] to subtract 2 per shared edge',
    ],
    signature: {
      method: 'islandPerimeter',
      params: [{ name: 'grid', type: 'int[][]' }],
      returnType: 'int',
    },
    prerequisites: ['matrices'],
    hints: [
      'Each land cell adds +4; subtract 2 for shared top neighbor and 2 for shared left neighbor!',
    ],
    pattern: 'Shared-Edge Subtraction Grid Scan',
    complexity: { time: 'O(m * n)', space: 'O(1)', explanation: 'Constant work per cell.' },
    solution: {
      python:
        'class Solution:\n    def islandPerimeter(self, grid: list[list[int]]) -> int:\n        p = 0\n        for r in range(len(grid)):\n            for c in range(len(grid[0])):\n                if grid[r][c] == 1:\n                    p += 4\n                    if r > 0 and grid[r - 1][c] == 1: p -= 2\n                    if c > 0 and grid[r][c - 1] == 1: p -= 2\n        return p',
      javascript:
        'function islandPerimeter(grid) {\n  let p = 0;\n  for (let r = 0; r < grid.length; r++) for (let c = 0; c < grid[0].length; c++) if (grid[r][c] === 1) {\n    p += 4; if (r > 0 && grid[r - 1][c] === 1) p -= 2; if (c > 0 && grid[r][c - 1] === 1) p -= 2;\n  }\n  return p;\n}',
      cpp: 'class Solution {\npublic:\n    int islandPerimeter(vector<vector<int>>& grid) {\n        int p = 0;\n        for (int r = 0; r < (int)grid.size(); r++) for (int c = 0; c < (int)grid[0].size(); c++) if (grid[r][c] == 1) {\n            p += 4; if (r > 0 && grid[r - 1][c] == 1) p -= 2; if (c > 0 && grid[r][c - 1] == 1) p -= 2;\n        }\n        return p;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'matrix-max-area-island',
    title: 'Maximum Connected Island Area',
    topicId: 'matrices',
    difficulty: 'Medium',
    description:
      'Return the largest 4-connected area (cell count) of 1s in binary grid (0 if no land exists).',
    input: 'Binary grid.',
    output: 'Maximum island cell count.',
    constraints: ['0 <= m, n <= 300'],
    examples: [
      {
        input: '{"grid":[[0,0,1,0,0],[0,0,1,1,0],[0,1,0,0,0]]}',
        output: '3',
        explanation: 'Top-right cluster has 3 connected land cells.',
      },
      { input: '{"grid":[[0,0]]}', output: '0', explanation: 'No land.' },
    ],
    edgeCases: ['Empty grid returns 0', 'Flood fill safely mutates visited 1s to 0'],
    signature: {
      method: 'maxAreaOfIsland',
      params: [{ name: 'grid', type: 'int[][]' }],
      returnType: 'int',
    },
    prerequisites: ['matrices', 'graph-traversal'],
    hints: ['Track cell count inside iterative DFS/BFS flood fill from each unvisited 1.'],
    pattern: 'Area-Accumulating Flood Fill',
    complexity: { time: 'O(m * n)', space: 'O(m * n)', explanation: 'Visits each cell once.' },
    solution: {
      python:
        'class Solution:\n    def maxAreaOfIsland(self, grid: list[list[int]]) -> int:\n        if not grid: return 0\n        m, n, best = len(grid), len(grid[0]), 0\n        for r in range(m):\n            for c in range(n):\n                if grid[r][c] == 1:\n                    grid[r][c] = 0; st = [(r, c)]; area = 0\n                    while st:\n                        x, y = st.pop(); area += 1\n                        for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):\n                            nx, ny = x + dx, y + dy\n                            if 0 <= nx < m and 0 <= ny < n and grid[nx][ny] == 1: grid[nx][ny] = 0; st.append((nx, ny))\n                    best = max(best, area)\n        return best',
      javascript:
        'function maxAreaOfIsland(grid) {\n  if (!grid.length) return 0;\n  const m = grid.length, n = grid[0].length; let best = 0;\n  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (grid[r][c] === 1) {\n    grid[r][c] = 0; const st = [[r, c]]; let area = 0;\n    while (st.length) {\n      const [x, y] = st.pop(); area++;\n      for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {\n        const nx = x + dx, ny = y + dy;\n        if (nx >= 0 && nx < m && ny >= 0 && ny < n && grid[nx][ny] === 1) { grid[nx][ny] = 0; st.push([nx, ny]); }\n      }\n    }\n    if (area > best) best = area;\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    int maxAreaOfIsland(vector<vector<int>>& grid) {\n        if (grid.empty()) return 0;\n        int m = (int)grid.size(), n = (int)grid[0].size(), best = 0;\n        const int dr[4] = {1,-1,0,0}, dc[4] = {0,0,1,-1};\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) if (grid[r][c] == 1) {\n            grid[r][c] = 0; vector<pair<int, int>> st = {{r, c}}; int area = 0;\n            while (!st.empty()) {\n                auto [x, y] = st.back(); st.pop_back(); area++;\n                for (int d = 0; d < 4; d++) {\n                    int nx = x + dr[d], ny = y + dc[d];\n                    if (nx >= 0 && nx < m && ny >= 0 && ny < n && grid[nx][ny] == 1) { grid[nx][ny] = 0; st.push_back({nx, ny}); }\n                }\n            }\n            best = max(best, area);\n        }\n        return best;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'string-longest-common-prefix',
    title: 'Longest Common Prefix of Words',
    topicId: 'strings',
    difficulty: 'Easy',
    description:
      'Return the longest common prefix string shared by every string in strs ("" if empty or disjoint).',
    input: 'String array strs.',
    output: 'Common prefix string.',
    constraints: ['0 <= strs.length <= 5000'],
    examples: [
      {
        input: '{"strs":["flower","flow","flight"]}',
        output: '"fl"',
        explanation: 'Characters match up to index 1.',
      },
      { input: '{"strs":["dog","car"]}', output: '""', explanation: 'First characters differ.' },
    ],
    edgeCases: ['Empty array returns ""', 'Array containing "" returns ""'],
    signature: {
      method: 'longestCommonPrefix',
      params: [{ name: 'strs', type: 'string[]' }],
      returnType: 'string',
    },
    prerequisites: ['strings'],
    hints: [
      'Compare character column i across all strings stopping at the first mismatch or end of strs[0].',
    ],
    pattern: 'Vertical Column Prefix Scan',
    complexity: {
      time: 'O(sum(chars))',
      space: 'O(1) extra',
      explanation: 'Stops immediately at first discrepancy.',
    },
    solution: {
      python:
        'class Solution:\n    def longestCommonPrefix(self, strs: list[str]) -> str:\n        if not strs: return ""\n        for i, c in enumerate(strs[0]):\n            for w in strs[1:]:\n                if i >= len(w) or w[i] != c: return strs[0][:i]\n        return strs[0]',
      javascript:
        'function longestCommonPrefix(strs) {\n  if (!strs.length) return "";\n  for (let i = 0; i < strs[0].length; i++) {\n    for (let j = 1; j < strs.length; j++) if (i >= strs[j].length || strs[j][i] !== strs[0][i]) return strs[0].slice(0, i);\n  }\n  return strs[0];\n}',
      cpp: 'class Solution {\npublic:\n    string longestCommonPrefix(vector<string>& strs) {\n        if (strs.empty()) return "";\n        for (int i = 0; i < (int)strs[0].size(); i++) {\n            for (size_t j = 1; j < strs.size(); j++) {\n                if (i >= (int)strs[j].size() || strs[j][i] != strs[0][i]) return strs[0].substr(0, i);\n            }\n        }\n        return strs[0];\n    }\n};',
    },
  }),
  fnProblem({
    id: 'string-count-palindromic-substrings',
    title: 'Count All Palindromic Substrings',
    topicId: 'strings',
    difficulty: 'Medium',
    description:
      'Given string s, count how many substrings (counting different positions distinctly) are palindromes.',
    input: 'String s.',
    output: 'Total count of palindromic substrings.',
    constraints: ['0 <= s.length <= 2000'],
    examples: [
      { input: '{"s":"aaa"}', output: '6', explanation: 'a, a, a, aa, aa, aaa -> 6.' },
      { input: '{"s":"abc"}', output: '3', explanation: 'Each single character.' },
    ],
    edgeCases: [
      'Empty string returns 0',
      'Expand around both odd (c, c) and even (c, c+1) centers!',
    ],
    signature: {
      method: 'countPalindromicSubstrings',
      params: [{ name: 's', type: 'string' }],
      returnType: 'int',
    },
    prerequisites: ['strings'],
    hints: ['Expand outward from all 2n - 1 centers in O(1) space per center.'],
    pattern: 'Expand-Around-Center Enumeration',
    complexity: { time: 'O(n^2)', space: 'O(1)', explanation: 'Constant working memory.' },
    solution: {
      python:
        'class Solution:\n    def countPalindromicSubstrings(self, s: str) -> int:\n        n = len(s); cnt = 0\n        for center in range(2 * n):\n            l = center // 2; r = l + (center % 2)\n            while l >= 0 and r < n and s[l] == s[r]: cnt += 1; l -= 1; r += 1\n        return cnt',
      javascript:
        'function countPalindromicSubstrings(s) {\n  const n = s.length; let cnt = 0;\n  for (let c = 0; c < 2 * n; c++) {\n    let l = c >> 1, r = l + (c & 1);\n    while (l >= 0 && r < n && s[l] === s[r]) { cnt++; l--; r++; }\n  }\n  return cnt;\n}',
      cpp: 'class Solution {\npublic:\n    int countPalindromicSubstrings(string s) {\n        int n = (int)s.size(), cnt = 0;\n        for (int c = 0; c < 2 * n; c++) {\n            int l = c / 2, r = l + (c & 1);\n            while (l >= 0 && r < n && s[l] == s[r]) { cnt++; l--; r++; }\n        }\n        return cnt;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'string-valid-palindrome-one-del',
    title: 'Palindrome After Deleting At Most One Character',
    topicId: 'strings',
    difficulty: 'Easy',
    description:
      'Return true if lowercase string s can become a palindrome after deleting AT MOST one character.',
    input: 'String s.',
    output: 'Boolean.',
    constraints: ['0 <= s.length <= 10^5'],
    examples: [
      {
        input: '{"s":"abca"}',
        output: 'true',
        explanation: 'Delete c (or b) leaves "aba" / "aca".',
      },
      { input: '{"s":"abc"}', output: 'false', explanation: 'Needs at least 2 changes.' },
    ],
    edgeCases: [
      'Already palindrome returns true',
      'First mismatch branches to check (l+1..r) OR (l..r-1)',
    ],
    signature: {
      method: 'validPalindromeOneDelete',
      params: [{ name: 's', type: 'string' }],
      returnType: 'bool',
    },
    prerequisites: ['strings', 'two-pointers'],
    hints: [
      'Scan inward; at first mismatch s[l] != s[r], check if s[l+1..r] OR s[l..r-1] is palindromic.',
    ],
    pattern: 'Single-Branch Mismatch Recovery',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Linear verification after at most one mismatch.',
    },
    solution: {
      python:
        'class Solution:\n    def validPalindromeOneDelete(self, s: str) -> bool:\n        def ok(l, r):\n            while l < r:\n                if s[l] != s[r]: return False\n                l += 1; r -= 1\n            return True\n        l, r = 0, len(s) - 1\n        while l < r:\n            if s[l] != s[r]: return ok(l + 1, r) or ok(l, r - 1)\n            l += 1; r -= 1\n        return True',
      javascript:
        'function validPalindromeOneDelete(s) {\n  const ok = (l, r) => { while (l < r) if (s[l++] !== s[r--]) return false; return true; };\n  for (let l = 0, r = s.length - 1; l < r; l++, r--) if (s[l] !== s[r]) return ok(l + 1, r) || ok(l, r - 1);\n  return true;\n}',
      cpp: 'class Solution {\npublic:\n    bool validPalindromeOneDelete(string s) {\n        auto ok = [&](int l, int r) { while (l < r) if (s[l++] != s[r--]) return false; return true; };\n        for (int l = 0, r = (int)s.size() - 1; l < r; l++, r--) if (s[l] != s[r]) return ok(l + 1, r) || ok(l, r - 1);\n        return true;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'map-ransom-note',
    title: 'Can Construct Target From Pool',
    topicId: 'two-sum',
    difficulty: 'Starter',
    description:
      'Return true if string note can be formed using letters from string pool (each letter in pool usable at most once).',
    input: 'Lowercase strings note and pool.',
    output: 'Boolean.',
    constraints: ['0 <= note.length, pool.length <= 10^5'],
    examples: [
      {
        input: '{"note":"aa","pool":"aab"}',
        output: 'true',
        explanation: 'Pool has two a characters.',
      },
      { input: '{"note":"aa","pool":"ab"}', output: 'false', explanation: 'Short one a.' },
    ],
    edgeCases: ['Empty note always true'],
    signature: {
      method: 'canConstructNote',
      params: [
        { name: 'note', type: 'string' },
        { name: 'pool', type: 'string' },
      ],
      returnType: 'bool',
    },
    prerequisites: ['two-sum'],
    hints: [
      'Count letter supply in int[26] from pool, then decrement per letter of note checking < 0.',
    ],
    pattern: 'Frequency Supply Budget',
    complexity: { time: 'O(n + m)', space: 'O(1)', explanation: 'Fixed 26-slot budget array.' },
    solution: {
      python:
        'class Solution:\n    def canConstructNote(self, note: str, pool: str) -> bool:\n        c1, c2 = Counter(note), Counter(pool)\n        return all(c2[k] >= v for k, v in c1.items())',
      javascript:
        'function canConstructNote(note, pool) {\n  const cnt = new Int32Array(26);\n  for (let i = 0; i < pool.length; i++) cnt[pool.charCodeAt(i) - 97]++;\n  for (let i = 0; i < note.length; i++) if (--cnt[note.charCodeAt(i) - 97] < 0) return false;\n  return true;\n}',
      cpp: "class Solution {\npublic:\n    bool canConstructNote(string note, string pool) {\n        int cnt[26] = {};\n        for (char c : pool) cnt[c - 'a']++;\n        for (char c : note) if (--cnt[c - 'a'] < 0) return false;\n        return true;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'map-word-pattern',
    title: 'Word-Level Bijection Pattern Match',
    topicId: 'two-sum',
    difficulty: 'Easy',
    description:
      'Given lowercase character pattern and space-separated sentence s, return true if s follows the exact same one-to-one pattern bijection.',
    input: 'Strings pattern and s.',
    output: 'Boolean bijection test.',
    constraints: ['0 <= pattern.length <= 5000'],
    examples: [
      {
        input: '{"pattern":"abba","s":"dog cat cat dog"}',
        output: 'true',
        explanation: 'a<->dog, b<->cat bijectively.',
      },
      {
        input: '{"pattern":"abba","s":"dog dog dog dog"}',
        output: 'false',
        explanation: 'a and b cannot both map to dog.',
      },
    ],
    edgeCases: ['Mismatched token count vs pattern.length'],
    signature: {
      method: 'wordPattern',
      params: [
        { name: 'pattern', type: 'string' },
        { name: 's', type: 'string' },
      ],
      returnType: 'bool',
    },
    prerequisites: ['two-sum'],
    hints: [
      'Split s into words, verify words.size() == pattern.size(), and track bidirectional maps char->word and word->char.',
    ],
    pattern: 'Two-Way Bijective Hash Map',
    complexity: { time: 'O(N)', space: 'O(N)', explanation: 'Linear token comparison.' },
    solution: {
      python:
        'class Solution:\n    def wordPattern(self, pattern: str, s: str) -> bool:\n        words = s.split()\n        if len(words) != len(pattern): return False\n        cw, wc = {}, {}\n        for c, w in zip(pattern, words):\n            if cw.get(c, w) != w or wc.get(w, c) != c: return False\n            cw[c] = w; wc[w] = c\n        return True',
      javascript:
        'function wordPattern(pattern, s) {\n  const words = s.trim() ? s.trim().split(/\\s+/) : [];\n  if (words.length !== pattern.length) return false;\n  const cw = new Map(), wc = new Map();\n  for (let i = 0; i < pattern.length; i++) {\n    const c = pattern[i], w = words[i];\n    if ((cw.has(c) && cw.get(c) !== w) || (wc.has(w) && wc.get(w) !== c)) return false;\n    cw.set(c, w); wc.set(w, c);\n  }\n  return true;\n}',
      cpp: 'class Solution {\npublic:\n    bool wordPattern(string pattern, string s) {\n        istringstream iss(s); vector<string> words; string w;\n        while (iss >> w) words.push_back(w);\n        if (words.size() != pattern.size()) return false;\n        unordered_map<char, string> cw; unordered_map<string, char> wc;\n        for (size_t i = 0; i < pattern.size(); i++) {\n            char c = pattern[i]; const string& wd = words[i];\n            if ((cw.count(c) && cw[c] != wd) || (wc.count(wd) && wc[wd] != c)) return false;\n            cw[c] = wd; wc[wd] = c;\n        }\n        return true;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'll-odd-even-list',
    title: 'Group Odd Indices Before Even Indices',
    topicId: 'linked-lists',
    difficulty: 'Medium',
    description:
      'Group all nodes at 1-based odd positions together followed by all nodes at even positions in a singly linked list in O(1) space while preserving relative order.',
    input: 'ListNode head.',
    output: 'Reordered ListNode head.',
    constraints: ['0 <= length <= 10^4'],
    examples: [
      {
        input: '{"head":[1,2,3,4,5]}',
        output: '[1,3,5,2,4]',
        explanation: 'Positions 1,3,5 followed by 2,4.',
      },
      {
        input: '{"head":[2,1,3,5,6,4,7]}',
        output: '[2,3,6,7,1,5,4]',
        explanation: 'Relative order within odd and even chains preserved.',
      },
    ],
    edgeCases: ['Empty list, length 1, and length 2 return unchanged'],
    signature: {
      method: 'oddEvenList',
      params: [{ name: 'head', type: 'ListNode' }],
      returnType: 'ListNode',
    },
    prerequisites: ['linked-lists'],
    hints: [
      'Keep odd = head, even = head.next, evenHead = even; advance alternating odd.next = even.next; odd = odd.next; even.next = odd.next; even = even.next.',
      'Attach odd.next = evenHead.',
    ],
    pattern: 'Two-Chain Alternating Pointer Weave',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Rearranges pointers in place.' },
    solution: {
      python:
        'class Solution:\n    def oddEvenList(self, head: Optional[ListNode]) -> Optional[ListNode]:\n        if not head or not head.next: return head\n        odd, even, eh = head, head.next, head.next\n        while even and even.next:\n            odd.next = even.next; odd = odd.next\n            even.next = odd.next; even = even.next\n        odd.next = eh\n        return head',
      javascript:
        'function oddEvenList(head) {\n  if (!head || !head.next) return head;\n  let odd = head, even = head.next; const eh = even;\n  while (even && even.next) {\n    odd.next = even.next; odd = odd.next;\n    even.next = odd.next; even = even.next;\n  }\n  odd.next = eh;\n  return head;\n}',
      cpp: 'class Solution {\npublic:\n    ListNode* oddEvenList(ListNode* head) {\n        if (!head || !head->next) return head;\n        ListNode* odd = head; ListNode* even = head->next; ListNode* eh = even;\n        while (even && even->next) {\n            odd->next = even->next; odd = odd->next;\n            even->next = odd->next; even = even->next;\n        }\n        odd->next = eh;\n        return head;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'll-sort-list-values',
    title: 'Sort Linked List Values Ascending (Merge Sort)',
    topicId: 'linked-lists',
    difficulty: 'Hard',
    description: 'Sort a singly linked list head in ascending order in O(n log n) time.',
    input: 'ListNode head.',
    output: 'Sorted ListNode head.',
    constraints: ['0 <= length <= 5000'],
    examples: [
      {
        input: '{"head":[4,2,1,3]}',
        output: '[1,2,3,4]',
        explanation: 'Bottom-up/top-down linked merge sort.',
      },
      {
        input: '{"head":[-1,5,3,4,0]}',
        output: '[-1,0,3,4,5]',
        explanation: 'Negatives sorted cleanly.',
      },
    ],
    edgeCases: ['Empty or single-node list'],
    signature: {
      method: 'sortList',
      params: [{ name: 'head', type: 'ListNode' }],
      returnType: 'ListNode',
    },
    prerequisites: ['linked-lists', 'sorting'],
    hints: [
      'Split list in half using slow/fast (break mid.next = null), sort halves recursively, and merge!',
    ],
    pattern: 'Linked-List Merge Sort',
    complexity: {
      time: 'O(n log n)',
      space: 'O(log n)',
      explanation: 'Balanced split-and-merge recursion.',
    },
    solution: {
      python:
        'class Solution:\n    def sortList(self, head: Optional[ListNode]) -> Optional[ListNode]:\n        if not head or not head.next: return head\n        slow, fast = head, head.next\n        while fast and fast.next: slow = slow.next; fast = fast.next.next\n        mid = slow.next; slow.next = None\n        l, r = self.sortList(head), self.sortList(mid)\n        dummy = ListNode(); cur = dummy\n        while l and r:\n            if l.val <= r.val: cur.next = l; l = l.next\n            else: cur.next = r; r = r.next\n            cur = cur.next\n        cur.next = l or r\n        return dummy.next',
      javascript:
        'function sortList(head) {\n  if (!head || !head.next) return head;\n  let slow = head, fast = head.next;\n  while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }\n  const mid = slow.next; slow.next = null;\n  let l = sortList(head), r = sortList(mid);\n  const dummy = new ListNode(); let cur = dummy;\n  while (l && r) { if (l.val <= r.val) { cur.next = l; l = l.next; } else { cur.next = r; r = r.next; } cur = cur.next; }\n  cur.next = l || r; return dummy.next;\n}',
      cpp: 'class Solution {\npublic:\n    ListNode* sortList(ListNode* head) {\n        if (!head || !head->next) return head;\n        ListNode* slow = head; ListNode* fast = head->next;\n        while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }\n        ListNode* mid = slow->next; slow->next = nullptr;\n        ListNode* l = sortList(head); ListNode* r = sortList(mid);\n        ListNode dummy(0); ListNode* cur = &dummy;\n        while (l && r) { if (l->val <= r->val) { cur->next = l; l = l->next; } else { cur->next = r; r = r->next; } cur = cur->next; }\n        cur->next = l ? l : r; return dummy.next;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'stack-min-add-valid',
    title: 'Minimum Additions to Make Parentheses Valid',
    topicId: 'stacks',
    difficulty: 'Easy',
    description:
      'Given string s of "(" and ")", return the minimum number of parentheses you must insert anywhere so s becomes balanced.',
    input: 'Parenthesis string s.',
    output: 'Minimum insertions integer.',
    constraints: ['0 <= s.length <= 10^5'],
    examples: [
      { input: '{"s":"())"}', output: '1', explanation: 'One opening ( balances trailing ).' },
      { input: '{"s":"((("}', output: '3', explanation: 'Need 3 closing parentheses.' },
    ],
    edgeCases: ['Empty string -> 0', 'Unmatched ")(" returns 2'],
    signature: {
      method: 'minAddToMakeValid',
      params: [{ name: 's', type: 'string' }],
      returnType: 'int',
    },
    prerequisites: ['stacks'],
    hints: [
      'Track unmatched open count; if ")" encounters open == 0 increment fixes++, else open--.',
      'Answer is fixes + remaining open.',
    ],
    pattern: 'Unmatched Open/Close Counter',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Single linear pass.' },
    solution: {
      python:
        'class Solution:\n    def minAddToMakeValid(self, s: str) -> int:\n        open_cnt = fix = 0\n        for ch in s:\n            if ch == "(": open_cnt += 1\n            elif open_cnt > 0: open_cnt -= 1\n            else: fix += 1\n        return open_cnt + fix',
      javascript:
        'function minAddToMakeValid(s) {\n  let open = 0, fix = 0;\n  for (const ch of s) { if (ch === "(") open++; else if (open > 0) open--; else fix++; }\n  return open + fix;\n}',
      cpp: "class Solution {\npublic:\n    int minAddToMakeValid(string s) {\n        int open = 0, fix = 0;\n        for (char c : s) { if (c == '(') open++; else if (open > 0) open--; else fix++; }\n        return open + fix;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'mstack-next-greater-circular',
    title: 'Next Greater Element II (Circular Array)',
    topicId: 'monotonic-stacks',
    difficulty: 'Medium',
    description:
      'Given a circular array nums, return for each element i the first strictly greater number wrapping around circularly, or -1 if none exists.',
    input: 'Integer array nums.',
    output: 'Array of circular next greater values.',
    constraints: ['0 <= nums.length <= 50,000'],
    examples: [
      { input: '{"nums":[1,2,1]}', output: '[2,-1,2]', explanation: 'Index 2 wraps around to 2.' },
      {
        input: '{"nums":[5,4,3,2,1]}',
        output: '[-1,5,5,5,5]',
        explanation: 'Elements 4,3,2,1 wrap around to 5.',
      },
    ],
    edgeCases: [
      'Empty list -> []',
      'Second circular pass must only resolve, not push duplicate indices unnecessarily',
    ],
    signature: {
      method: 'nextGreaterCircular',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[]',
    },
    prerequisites: ['monotonic-stacks'],
    hints: [
      'Iterate i from 0 to 2*n - 1 indexing idx = i % n; only push indices during the first pass i < n.',
    ],
    pattern: '2N-Wrap Circular Monotonic Stack',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Double pass linear wrap.' },
    solution: {
      python:
        'class Solution:\n    def nextGreaterCircular(self, nums: list[int]) -> list[int]:\n        n = len(nums); ans = [-1] * n; st = []\n        for i in range(2 * n):\n            x = nums[i % n]\n            while st and nums[st[-1]] < x: ans[st.pop()] = x\n            if i < n: st.append(i)\n        return ans',
      javascript:
        'function nextGreaterCircular(nums) {\n  const n = nums.length, ans = new Array(n).fill(-1), st = [];\n  for (let i = 0; i < 2 * n; i++) {\n    const x = nums[i % n];\n    while (st.length && nums[st[st.length - 1]] < x) ans[st.pop()] = x;\n    if (i < n) st.push(i);\n  }\n  return ans;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> nextGreaterCircular(vector<int>& nums) {\n        int n = (int)nums.size(); vector<int> ans(n, -1), st;\n        for (int i = 0; i < 2 * n; i++) {\n            int x = nums[i % n];\n            while (!st.empty() && nums[st.back()] < x) { ans[st.back()] = x; st.pop_back(); }\n            if (i < n) st.push_back(i);\n        }\n        return ans;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'queue-deck-reveal',
    title: 'Deck Cards Reveal Order',
    topicId: 'queues',
    difficulty: 'Medium',
    description:
      'Sort cards ascending so that repeating "reveal top card, move next top card to bottom of deck" reveals the sorted deck in strictly increasing order. Return the initial top-to-bottom deck arrangement.',
    input: 'Distinct integer array deck.',
    output: 'Initial top-to-bottom deck order.',
    constraints: ['0 <= deck.length <= 10^4'],
    examples: [
      {
        input: '{"deck":[17,13,11,2,3,5,7]}',
        output: '[2,13,3,11,5,17,7]',
        explanation: 'Reveals 2,3,5,7,11,13,17 cleanly.',
      },
      { input: '{"deck":[1,100]}', output: '[1,100]', explanation: 'Reveals 1 then 100.' },
    ],
    edgeCases: ['Empty or single card'],
    signature: {
      method: 'deckRevealedIncreasing',
      params: [{ name: 'deck', type: 'int[]' }],
      returnType: 'int[]',
    },
    prerequisites: ['queues'],
    hints: [
      'Simulate the queue process using indices 0..n-1: pop index -> assign next sorted card, then pop-and-repush next index!',
    ],
    pattern: 'Index-Queue Simulation Inversion',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Sorting + linear queue index simulation.',
    },
    solution: {
      python:
        'class Solution:\n    def deckRevealedIncreasing(self, deck: list[int]) -> list[int]:\n        q = deque(range(len(deck)))\n        out = [0] * len(deck)\n        for card in sorted(deck):\n            out[q.popleft()] = card\n            if q: q.append(q.popleft())\n        return out',
      javascript:
        'function deckRevealedIncreasing(deck) {\n  const q = Array.from({ length: deck.length }, (_, i) => i);\n  const out = new Array(deck.length); let h = 0;\n  for (const card of [...deck].sort((a, b) => a - b)) {\n    out[q[h++]] = card;\n    if (h < q.length) q.push(q[h++]);\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> deckRevealedIncreasing(vector<int>& deck) {\n        sort(deck.begin(), deck.end());\n        queue<int> q; for (int i = 0; i < (int)deck.size(); i++) q.push(i);\n        vector<int> out(deck.size());\n        for (int c : deck) { out[q.front()] = c; q.pop(); if (!q.empty()) { q.push(q.front()); q.pop(); } }\n        return out;\n    }\n};',
    },
  }),
];
