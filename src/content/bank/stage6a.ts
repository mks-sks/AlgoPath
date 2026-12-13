import type { Problem } from '@/lib/types';
import { fnProblem } from './builder';

export const stage6aProblems: Problem[] = [
  // ======================== DYNAMIC PROGRAMMING (10 + 1 legacy = 11) ========================
  fnProblem({
    id: 'dp-climbing-stairs',
    title: 'Staircase Ways (1 or 2 Steps)',
    topicId: 'dynamic-programming',
    difficulty: 'Starter',
    description:
      'You are climbing n stairs taking 1 or 2 steps at a time. Return the number of distinct ways to reach top step n (modulo 10^9 + 7).',
    input: 'Non-negative integer n.',
    output: 'Way count modulo 10^9 + 7.',
    constraints: ['0 <= n <= 10^5'],
    examples: [
      { input: '{"n":3}', output: '3', explanation: '1+1+1, 1+2, 2+1.' },
      { input: '{"n":5}', output: '8', explanation: 'Fibonacci recurrence with O(1) space.' },
    ],
    edgeCases: ['n = 0 returns 1', 'Large n modulo 10^9+7 avoids 64-bit overflow'],
    signature: { method: 'climbStairs', params: [{ name: 'n', type: 'int' }], returnType: 'int' },
    prerequisites: ['dynamic-programming'],
    hints: ['dp[i] = (dp[i-1] + dp[i-2]) % MOD with base a = 1, b = 1.'],
    pattern: '1D Rolling Variable DP',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Stores only previous two states.' },
    solution: {
      python:
        'class Solution:\n    def climbStairs(self, n: int) -> int:\n        MOD = 10**9 + 7\n        a, b = 1, 1\n        for _ in range(n): a, b = b, (a + b) % MOD\n        return a',
      javascript:
        'function climbStairs(n) {\n  const MOD = 1000000007;\n  let a = 1, b = 1;\n  for (let i = 0; i < n; i++) { const c = (a + b) % MOD; a = b; b = c; }\n  return a;\n}',
      cpp: 'class Solution {\npublic:\n    int climbStairs(int n) {\n        const int MOD = 1000000007;\n        int a = 1, b = 1;\n        for (int i = 0; i < n; i++) { int c = (a + b) % MOD; a = b; b = c; }\n        return a;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'dp-house-robber',
    title: 'Maximum Non-Adjacent Sum (House Robber)',
    topicId: 'dynamic-programming',
    difficulty: 'Medium',
    description:
      'Given non-negative stash values nums along a street, return the maximum sum achievable without selecting two adjacent indices.',
    input: 'Non-negative integer array nums.',
    output: '64-bit maximum non-adjacent sum.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      { input: '{"nums":[2,7,9,3,1]}', output: '12', explanation: '2 + 9 + 1 = 12.' },
      { input: '{"nums":[1,2,3,1]}', output: '4', explanation: '1 + 3 = 4.' },
    ],
    edgeCases: ['Empty array -> 0', 'Single house -> nums[0]'],
    signature: {
      method: 'robHouses',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'long',
    },
    prerequisites: ['dynamic-programming'],
    hints: ['At index i choose max(prev1, prev2 + nums[i]).'],
    pattern: 'Space-Optimized 1D Exclusion DP',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Two rolling variables.' },
    solution: {
      python:
        'class Solution:\n    def robHouses(self, nums: list[int]) -> int:\n        p2 = p1 = 0\n        for x in nums: p2, p1 = p1, max(p1, p2 + x)\n        return p1',
      javascript:
        'function robHouses(nums) {\n  let p2 = 0, p1 = 0;\n  for (const x of nums) { const cur = Math.max(p1, p2 + x); p2 = p1; p1 = cur; }\n  return p1;\n}',
      cpp: 'class Solution {\npublic:\n    long long robHouses(vector<int>& nums) {\n        long long p2 = 0, p1 = 0;\n        for (int x : nums) { long long cur = max(p1, p2 + x); p2 = p1; p1 = cur; }\n        return p1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'dp-unique-paths-obstacles',
    title: 'Grid Paths With Obstacles Modulo 10^9+7',
    topicId: 'dynamic-programming',
    difficulty: 'Medium',
    description:
      'In an m x n grid (0 = open cell, 1 = obstacle), a robot moves only RIGHT or DOWN from (0, 0) to (m-1, n-1). Return the number of unique paths modulo 1,000,000,007.',
    input: 'Binary obstacle grid.',
    output: 'Path count modulo 10^9 + 7.',
    constraints: ['1 <= m, n <= 200'],
    examples: [
      {
        input: '{"grid":[[0,0,0],[0,1,0],[0,0,0]]}',
        output: '2',
        explanation: 'Two detours avoid center obstacle.',
      },
      { input: '{"grid":[[1,0]]}', output: '0', explanation: 'Start cell blocked.' },
    ],
    edgeCases: ['Start or destination cell is blocked (1) -> 0'],
    signature: {
      method: 'uniquePathsWithObstacles',
      params: [{ name: 'grid', type: 'int[][]' }],
      returnType: 'int',
    },
    prerequisites: ['dynamic-programming', 'matrices'],
    hints: [
      'Use 1D row DP: if grid[r][c] == 1 set dp[c] = 0; else if c > 0 set dp[c] = (dp[c] + dp[c - 1]) % MOD.',
    ],
    pattern: '1D Compressed Grid DP',
    complexity: {
      time: 'O(m * n)',
      space: 'O(n)',
      explanation: 'Rolls single row DP table left-to-right.',
    },
    solution: {
      python:
        'class Solution:\n    def uniquePathsWithObstacles(self, grid: list[list[int]]) -> int:\n        MOD = 10**9 + 7\n        m, n = len(grid), len(grid[0])\n        dp = [0] * n; dp[0] = 0 if grid[0][0] else 1\n        for r in range(m):\n            for c in range(n):\n                if grid[r][c]: dp[c] = 0\n                elif c > 0: dp[c] = (dp[c] + dp[c - 1]) % MOD\n        return dp[-1]',
      javascript:
        'function uniquePathsWithObstacles(grid) {\n  const MOD = 1000000007, m = grid.length, n = grid[0].length;\n  const dp = new Int32Array(n); dp[0] = grid[0][0] ? 0 : 1;\n  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) {\n    if (grid[r][c]) dp[c] = 0;\n    else if (c > 0) dp[c] = (dp[c] + dp[c - 1]) % MOD;\n  }\n  return dp[n - 1];\n}',
      cpp: 'class Solution {\npublic:\n    int uniquePathsWithObstacles(vector<vector<int>>& grid) {\n        const int MOD = 1000000007;\n        int m = (int)grid.size(), n = (int)grid[0].size();\n        vector<int> dp(n, 0); dp[0] = grid[0][0] ? 0 : 1;\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) {\n            if (grid[r][c]) dp[c] = 0;\n            else if (c > 0) dp[c] = (dp[c] + dp[c - 1]) % MOD;\n        }\n        return dp.back();\n    }\n};',
    },
  }),
  fnProblem({
    id: 'dp-coin-change',
    title: 'Minimum Coins to Make Amount',
    topicId: 'dynamic-programming',
    difficulty: 'Medium',
    description:
      'Given coin denominations coins and total target amount, find the minimum number of coins required to form amount (infinite supply per coin), or -1 if impossible.',
    input: 'Positive array coins and non-negative integer amount.',
    output: 'Minimum coin count or -1.',
    constraints: ['1 <= coins.length <= 50', '0 <= amount <= 10^4'],
    examples: [
      { input: '{"coins":[1,2,5],"amount":11}', output: '3', explanation: '5 + 5 + 1 = 11.' },
      { input: '{"coins":[2],"amount":3}', output: '-1', explanation: 'Odd amount unreachable.' },
    ],
    edgeCases: ['amount == 0 returns 0'],
    signature: {
      method: 'minCoinsChange',
      params: [
        { name: 'coins', type: 'int[]' },
        { name: 'amount', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['dynamic-programming'],
    hints: [
      'dp[a] = min over coin c <= a of dp[a - c] + 1, with dp[0] = 0 and initial sentinel amount + 1.',
    ],
    pattern: 'Unbounded Knapsack Min-Count DP',
    complexity: {
      time: 'O(amount * coins)',
      space: 'O(amount)',
      explanation: 'Bottom-up tabulation up to amount.',
    },
    solution: {
      python:
        'class Solution:\n    def minCoinsChange(self, coins: list[int], amount: int) -> int:\n        INF = amount + 1\n        dp = [INF] * (amount + 1); dp[0] = 0\n        for a in range(1, amount + 1):\n            for c in coins:\n                if c <= a and dp[a - c] + 1 < dp[a]: dp[a] = dp[a - c] + 1\n        return -1 if dp[amount] > amount else dp[amount]',
      javascript:
        'function minCoinsChange(coins, amount) {\n  const dp = new Int32Array(amount + 1).fill(amount + 1); dp[0] = 0;\n  for (let a = 1; a <= amount; a++) for (const c of coins)\n    if (c <= a && dp[a - c] + 1 < dp[a]) dp[a] = dp[a - c] + 1;\n  return dp[amount] > amount ? -1 : dp[amount];\n}',
      cpp: 'class Solution {\npublic:\n    int minCoinsChange(vector<int>& coins, int amount) {\n        vector<int> dp(amount + 1, amount + 1); dp[0] = 0;\n        for (int a = 1; a <= amount; a++) for (int c : coins)\n            if (c <= a) dp[a] = min(dp[a], dp[a - c] + 1);\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n};',
    },
  }),
  fnProblem({
    id: 'dp-01-knapsack',
    title: '0/1 Knapsack Maximum Value',
    topicId: 'dynamic-programming',
    difficulty: 'Medium',
    description:
      'Each item i has positive weight weights[i] and value values[i]. Maximize total value of a subset whose combined weight <= capacity using each item at most once.',
    input: 'Arrays weights, values, and integer capacity.',
    output: '64-bit maximum achievable value.',
    constraints: ['0 <= weights.length <= 200', '0 <= capacity <= 10^4'],
    examples: [
      {
        input: '{"weights":[1,3,4,5],"values":[1,4,5,7],"capacity":7}',
        output: '9',
        explanation: 'Items weights 3 & 4 yield 4 + 5 = 9.',
      },
      {
        input: '{"weights":[5],"values":[10],"capacity":3}',
        output: '0',
        explanation: 'Nothing fits.',
      },
    ],
    edgeCases: [
      'Reverse iterate w from capacity down to weight[i] in 1D DP so items cannot be reused twice!',
    ],
    signature: {
      method: 'knapsackZeroOne',
      params: [
        { name: 'weights', type: 'int[]' },
        { name: 'values', type: 'int[]' },
        { name: 'capacity', type: 'int' },
      ],
      returnType: 'long',
    },
    prerequisites: ['dynamic-programming'],
    hints: ['In 1D dp[0..capacity], loop w backwards from capacity down to weights[i].'],
    pattern: '0/1 Reverse-Weight Knapsack DP',
    complexity: {
      time: 'O(n * capacity)',
      space: 'O(capacity)',
      explanation: 'Single capacity row updated backwards per item.',
    },
    solution: {
      python:
        'class Solution:\n    def knapsackZeroOne(self, weights: list[int], values: list[int], capacity: int) -> int:\n        dp = [0] * (capacity + 1)\n        for w, v in zip(weights, values):\n            for c in range(capacity, w - 1, -1):\n                if dp[c - w] + v > dp[c]: dp[c] = dp[c - w] + v\n        return dp[capacity]',
      javascript:
        'function knapsackZeroOne(weights, values, capacity) {\n  const dp = new Array(capacity + 1).fill(0);\n  for (let i = 0; i < weights.length; i++) {\n    const w = weights[i], v = values[i];\n    for (let c = capacity; c >= w; c--) dp[c] = Math.max(dp[c], dp[c - w] + v);\n  }\n  return dp[capacity];\n}',
      cpp: 'class Solution {\npublic:\n    long long knapsackZeroOne(vector<int>& weights, vector<int>& values, int capacity) {\n        vector<long long> dp(capacity + 1, 0);\n        for (size_t i = 0; i < weights.size(); i++) {\n            int w = weights[i], v = values[i];\n            for (int c = capacity; c >= w; c--) dp[c] = max(dp[c], dp[c - w] + v);\n        }\n        return dp[capacity];\n    }\n};',
    },
  }),
  fnProblem({
    id: 'dp-lis-length',
    title: 'Longest Strictly Increasing Subsequence (O(n log n))',
    topicId: 'dynamic-programming',
    difficulty: 'Medium',
    description:
      'Return the length of the longest strictly increasing subsequence in nums using O(n log n) patience tails + binary search.',
    input: 'Integer array nums.',
    output: 'Maximum LIS length.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[10,9,2,5,3,7,101,18]}',
        output: '4',
        explanation: '[2,3,7,101] has length 4.',
      },
      {
        input: '{"nums":[7,7,7,7]}',
        output: '1',
        explanation: 'Strict increasing prevents repeats.',
      },
    ],
    edgeCases: [
      'Empty list -> 0',
      'Equal elements use lower_bound (not upper_bound!) to replace rather than extend',
    ],
    signature: {
      method: 'lengthOfLIS',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['dynamic-programming', 'binary-search'],
    hints: [
      'Keep tails[k] = smallest tail element of an increasing subsequence of length k + 1.',
      'Use lower_bound(tails, x) to overwrite the first tail >= x, or push_back if x exceeds all tails.',
    ],
    pattern: 'Patience Sorting Tails + lower_bound',
    complexity: { time: 'O(n log n)', space: 'O(n)', explanation: 'Binary search per element.' },
    solution: {
      python:
        'class Solution:\n    def lengthOfLIS(self, nums: list[int]) -> int:\n        tails = []\n        for x in nums:\n            i = bisect.bisect_left(tails, x)\n            if i == len(tails): tails.append(x)\n            else: tails[i] = x\n        return len(tails)',
      javascript:
        'function lengthOfLIS(nums) {\n  const tails = [];\n  for (const x of nums) {\n    let l = 0, r = tails.length;\n    while (l < r) { const m = (l + r) >> 1; if (tails[m] >= x) r = m; else l = m + 1; }\n    if (l === tails.length) tails.push(x); else tails[l] = x;\n  }\n  return tails.length;\n}',
      cpp: 'class Solution {\npublic:\n    int lengthOfLIS(vector<int>& nums) {\n        vector<int> tails;\n        for (int x : nums) {\n            auto it = lower_bound(tails.begin(), tails.end(), x);\n            if (it == tails.end()) tails.push_back(x);\n            else *it = x;\n        }\n        return (int)tails.size();\n    }\n};',
    },
  }),
  fnProblem({
    id: 'dp-lcs-length',
    title: 'Longest Common Subsequence Length',
    topicId: 'dynamic-programming',
    difficulty: 'Medium',
    description:
      'Given strings text1 and text2, return the length of their longest common subsequence.',
    input: 'Strings text1 and text2.',
    output: 'Maximum LCS length.',
    constraints: ['0 <= text1.length, text2.length <= 2000'],
    examples: [
      {
        input: '{"text1":"abcde","text2":"ace"}',
        output: '3',
        explanation: '"ace" matches in relative order.',
      },
      { input: '{"text1":"abc","text2":"def"}', output: '0', explanation: 'Disjoint characters.' },
    ],
    edgeCases: ['Empty string returns 0', 'Rolling 1D row saves memory cleanly'],
    signature: {
      method: 'longestCommonSubsequence',
      params: [
        { name: 'text1', type: 'string' },
        { name: 'text2', type: 'string' },
      ],
      returnType: 'int',
    },
    prerequisites: ['dynamic-programming'],
    hints: ['If a[i-1] == b[j-1], take 1 + diag; else take max(up, left).'],
    pattern: 'Two-Sequence 2D/1D Subsequence DP',
    complexity: {
      time: 'O(m * n)',
      space: 'O(n)',
      explanation: 'Saves space keeping one rolling array.',
    },
    solution: {
      python:
        'class Solution:\n    def longestCommonSubsequence(self, text1: str, text2: str) -> int:\n        m, n = len(text1), len(text2)\n        dp = [0] * (n + 1)\n        for i in range(1, m + 1):\n            prev = 0\n            for j in range(1, n + 1):\n                cur = dp[j]\n                if text1[i - 1] == text2[j - 1]: dp[j] = prev + 1\n                else: dp[j] = max(dp[j], dp[j - 1])\n                prev = cur\n        return dp[n]',
      javascript:
        'function longestCommonSubsequence(text1, text2) {\n  const m = text1.length, n = text2.length, dp = new Int32Array(n + 1);\n  for (let i = 1; i <= m; i++) {\n    let prev = 0;\n    for (let j = 1; j <= n; j++) {\n      const cur = dp[j];\n      dp[j] = text1[i - 1] === text2[j - 1] ? prev + 1 : Math.max(dp[j], dp[j - 1]);\n      prev = cur;\n    }\n  }\n  return dp[n];\n}',
      cpp: 'class Solution {\npublic:\n    int longestCommonSubsequence(string text1, string text2) {\n        int m = (int)text1.size(), n = (int)text2.size();\n        vector<int> dp(n + 1, 0);\n        for (int i = 1; i <= m; i++) {\n            int prev = 0;\n            for (int j = 1; j <= n; j++) {\n                int cur = dp[j];\n                dp[j] = (text1[i - 1] == text2[j - 1] ? prev + 1 : max(dp[j], dp[j - 1]));\n                prev = cur;\n            }\n        }\n        return dp[n];\n    }\n};',
    },
  }),
  fnProblem({
    id: 'dp-stock-cooldown',
    title: 'Best Time to Trade Stock With Cooldown (State Machine)',
    topicId: 'dynamic-programming',
    difficulty: 'Hard',
    description:
      'You may complete unlimited buy/sell transactions (at most 1 stock held at once), except after selling on day i you must wait day i+1 (cooldown) before buying again. Maximize profit.',
    input: 'Non-negative integer array prices.',
    output: '64-bit maximum profit.',
    constraints: ['0 <= prices.length <= 10^5'],
    examples: [
      {
        input: '{"prices":[1,2,3,0,2]}',
        output: '3',
        explanation:
          'Buy at 1, sell at 2 (+1), cooldown on 3, buy at 0, sell at 2 (+2) -> total profit 3.',
      },
      { input: '{"prices":[1]}', output: '0', explanation: 'Cannot complete buy+sell on one day.' },
    ],
    edgeCases: [
      'Empty or single price returns 0',
      'Three daily states: hold, justSold (cooldown next), ready (free to buy)',
    ],
    signature: {
      method: 'maxProfitCooldown',
      params: [{ name: 'prices', type: 'int[]' }],
      returnType: 'long',
    },
    prerequisites: ['dynamic-programming'],
    hints: [
      'Track three states per day: hold = max(hold, ready - p), sold = hold + p, ready = max(ready, sold).',
    ],
    pattern: 'State-Machine Transition DP',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Constant 3-state transitions per day.',
    },
    solution: {
      python:
        'class Solution:\n    def maxProfitCooldown(self, prices: list[int]) -> int:\n        hold, sold, ready = -10**18, 0, 0\n        for p in prices:\n            nh = max(hold, ready - p)\n            ns = hold + p\n            nr = max(ready, sold)\n            hold, sold, ready = nh, ns, nr\n        return max(sold, ready)',
      javascript:
        'function maxProfitCooldown(prices) {\n  let hold = -1e15, sold = 0, ready = 0;\n  for (const p of prices) {\n    const nh = Math.max(hold, ready - p);\n    const ns = hold + p;\n    const nr = Math.max(ready, sold);\n    hold = nh; sold = ns; ready = nr;\n  }\n  return Math.max(sold, ready);\n}',
      cpp: 'class Solution {\npublic:\n    long long maxProfitCooldown(vector<int>& prices) {\n        long long hold = -4e18, sold = 0, ready = 0;\n        for (int p : prices) {\n            long long nh = max(hold, ready - p);\n            long long ns = hold + p;\n            long long nr = max(ready, sold);\n            hold = nh; sold = ns; ready = nr;\n        }\n        return max(sold, ready);\n    }\n};',
    },
  }),
  fnProblem({
    id: 'dp-interval-burst-balloons',
    title: 'Maximum Score From Interval Merge (Burst Balloons)',
    topicId: 'dynamic-programming',
    difficulty: 'Hard',
    description:
      'Given n integers nums, imagine implicit 1s at both ends [-1] and [n]. When you burst index k last in interval (l, r), you gain nums[l] * nums[k] * nums[r] (where out-of-bounds nums = 1). Find maximum total coins.',
    input: 'Non-negative integer array nums.',
    output: '64-bit maximum coins.',
    constraints: ['0 <= nums.length <= 150'],
    examples: [
      {
        input: '{"nums":[3,1,5,8]}',
        output: '167',
        explanation: '3*1*5 + 3*5*8 + 1*3*8 + 1*8*1 = 167.',
      },
      {
        input: '{"nums":[1,5]}',
        output: '10',
        explanation: 'Burst 1 (1*1*5) then 5 (1*5*1) = 10.',
      },
    ],
    edgeCases: ['Empty input returns 0', 'Pad 1 at start and end so boundaries stay uniform'],
    signature: {
      method: 'maxBalloonCoins',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'long',
    },
    prerequisites: ['dynamic-programming'],
    hints: [
      'Think of which balloon k is burst LAST inside open interval (l, r).',
      'dp[l][r] = max over l < k < r of a[l]*a[k]*a[r] + dp[l][k] + dp[k][r].',
    ],
    pattern: 'Interval Last-Split DP',
    complexity: {
      time: 'O(n^3)',
      space: 'O(n^2)',
      explanation: 'Bottom-up by increasing interval span.',
    },
    solution: {
      python:
        'class Solution:\n    def maxBalloonCoins(self, nums: list[int]) -> int:\n        a = [1] + nums + [1]\n        n = len(a)\n        dp = [[0] * n for _ in range(n)]\n        for length in range(2, n):\n            for l in range(0, n - length):\n                r = l + length; best = 0\n                for k in range(l + 1, r):\n                    val = a[l] * a[k] * a[r] + dp[l][k] + dp[k][r]\n                    if val > best: best = val\n                dp[l][r] = best\n        return dp[0][n - 1]',
      javascript:
        'function maxBalloonCoins(nums) {\n  const a = [1, ...nums, 1], n = a.length;\n  const dp = Array.from({ length: n }, () => new Array(n).fill(0));\n  for (let len = 2; len < n; len++) for (let l = 0; l < n - len; l++) {\n    const r = l + len; let best = 0;\n    for (let k = l + 1; k < r; k++) best = Math.max(best, a[l] * a[k] * a[r] + dp[l][k] + dp[k][r]);\n    dp[l][r] = best;\n  }\n  return dp[0][n - 1];\n}',
      cpp: 'class Solution {\npublic:\n    long long maxBalloonCoins(vector<int>& nums) {\n        vector<long long> a = {1};\n        for (int x : nums) a.push_back(x);\n        a.push_back(1);\n        int n = (int)a.size();\n        vector<vector<long long>> dp(n, vector<long long>(n, 0));\n        for (int len = 2; len < n; len++) for (int l = 0; l < n - len; l++) {\n            int r = l + len; long long best = 0;\n            for (int k = l + 1; k < r; k++) best = max(best, a[l] * a[k] * a[r] + dp[l][k] + dp[k][r]);\n            dp[l][r] = best;\n        }\n        return dp[0][n - 1];\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-dp-bitmask-tsp',
    title: 'Boss: Minimum Cost Bitmask Hamiltonian Tour',
    topicId: 'dynamic-programming',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Given an n x n distance matrix dist where dist[u][v] is the cost from city u to city v, find the minimum total cost of starting at city 0, visiting every city 0..n-1 exactly once, and returning to city 0.',
    input: 'Square 2D integer cost matrix dist.',
    output: '64-bit minimum round-trip tour cost.',
    constraints: ['1 <= n <= 14'],
    examples: [
      {
        input: '{"dist":[[0,10,15,20],[10,0,35,25],[15,35,0,30],[20,25,30,0]]}',
        output: '80',
        explanation: '0 -> 1 -> 3 -> 2 -> 0 = 10 + 25 + 30 + 15 = 80.',
      },
      { input: '{"dist":[[0]]}', output: '0', explanation: 'Single city self-loop costs 0.' },
    ],
    edgeCases: ['n == 1 returns 0', 'Asymmetric directed cost matrices'],
    signature: {
      method: 'minHamiltonianTour',
      params: [{ name: 'dist', type: 'int[][]' }],
      returnType: 'long',
    },
    prerequisites: ['dynamic-programming', 'bit-manipulation'],
    hints: [
      'dp[mask][u] = minimum cost to visit subset mask ending at city u (always starting from bit 1 = city 0).',
      'Answer is min over u of dp[FULL][u] + dist[u][0].',
    ],
    pattern: 'Held-Karp Subset Bitmask DP',
    complexity: {
      time: 'O(n^2 * 2^n)',
      space: 'O(n * 2^n)',
      explanation: 'Bitmask state encodes visited city subset.',
    },
    solution: {
      python:
        'class Solution:\n    def minHamiltonianTour(self, dist: list[list[int]]) -> int:\n        n = len(dist)\n        if n == 1: return 0\n        INF = 10**18; N = 1 << n\n        dp = [[INF] * n for _ in range(N)]\n        dp[1][0] = 0\n        for mask in range(1, N):\n            for u in range(n):\n                if dp[mask][u] >= INF: continue\n                for v in range(n):\n                    if mask & (1 << v) == 0:\n                        nm = mask | (1 << v)\n                        if dp[mask][u] + dist[u][v] < dp[nm][v]: dp[nm][v] = dp[mask][u] + dist[u][v]\n        return min(dp[N - 1][u] + dist[u][0] for u in range(1, n))',
      javascript:
        'function minHamiltonianTour(dist) {\n  const n = dist.length;\n  if (n === 1) return 0;\n  const INF = 1e15, N = 1 << n;\n  const dp = Array.from({ length: N }, () => new Array(n).fill(INF));\n  dp[1][0] = 0;\n  for (let m = 1; m < N; m++) for (let u = 0; u < n; u++) {\n    if (dp[m][u] >= INF) continue;\n    for (let v = 0; v < n; v++) if (!(m & (1 << v))) {\n      const nm = m | (1 << v);\n      if (dp[m][u] + dist[u][v] < dp[nm][v]) dp[nm][v] = dp[m][u] + dist[u][v];\n    }\n  }\n  let ans = INF;\n  for (let u = 1; u < n; u++) ans = Math.min(ans, dp[N - 1][u] + dist[u][0]);\n  return ans;\n}',
      cpp: 'class Solution {\npublic:\n    long long minHamiltonianTour(vector<vector<int>>& dist) {\n        int n = (int)dist.size();\n        if (n == 1) return 0;\n        const long long INF = 4e18; int N = 1 << n;\n        vector<vector<long long>> dp(N, vector<long long>(n, INF));\n        dp[1][0] = 0;\n        for (int m = 1; m < N; m++) for (int u = 0; u < n; u++) {\n            if (dp[m][u] >= INF) continue;\n            for (int v = 0; v < n; v++) if (!(m & (1 << v))) {\n                int nm = m | (1 << v);\n                dp[nm][v] = min(dp[nm][v], dp[m][u] + dist[u][v]);\n            }\n        }\n        long long ans = INF;\n        for (int u = 1; u < n; u++) ans = min(ans, dp[N - 1][u] + dist[u][0]);\n        return ans;\n    }\n};',
    },
  }),
];
