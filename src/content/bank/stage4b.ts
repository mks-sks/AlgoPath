import type { Problem } from '@/lib/types';
import { fnProblem } from './builder';

export const stage4bProblems: Problem[] = [
  // ======================== GREEDY (6 + 1 legacy = 7) ========================
  fnProblem({
    id: 'greedy-assign-cookies',
    title: 'Greedy Resource Assignment',
    topicId: 'greedy',
    difficulty: 'Easy',
    description:
      'Each request i needs resource >= demands[i]. Each available supply item supply[j] can satisfy at most one request. Maximize satisfied requests.',
    input: 'Arrays demands and supply.',
    output: 'Maximum number of satisfied requests.',
    constraints: ['0 <= demands.length, supply.length <= 10^5'],
    examples: [
      {
        input: '{"demands":[1,2,3],"supply":[1,1]}',
        output: '1',
        explanation: 'Only demand 1 matches.',
      },
      {
        input: '{"demands":[1,2],"supply":[1,2,3]}',
        output: '2',
        explanation: 'Smallest supply >= demand matches greedily.',
      },
    ],
    edgeCases: ['Empty demands or supply returns 0'],
    signature: {
      method: 'maxSatisfied',
      params: [
        { name: 'demands', type: 'int[]' },
        { name: 'supply', type: 'int[]' },
      ],
      returnType: 'int',
    },
    prerequisites: ['greedy'],
    hints: [
      'Sort both arrays ascending and use two pointers assigning smallest sufficient supply item.',
    ],
    pattern: 'Sorted Two-Pointer Greedy Matching',
    complexity: {
      time: 'O(n log n + m log m)',
      space: 'O(1) extra',
      explanation: 'Sorting + linear match.',
    },
    solution: {
      python:
        'class Solution:\n    def maxSatisfied(self, demands: list[int], supply: list[int]) -> int:\n        d = sorted(demands); s = sorted(supply)\n        i = j = 0\n        while i < len(d) and j < len(s):\n            if s[j] >= d[i]: i += 1\n            j += 1\n        return i',
      javascript:
        'function maxSatisfied(demands, supply) {\n  const d = [...demands].sort((a, b) => a - b), s = [...supply].sort((a, b) => a - b);\n  let i = 0, j = 0;\n  while (i < d.length && j < s.length) { if (s[j] >= d[i]) i++; j++; }\n  return i;\n}',
      cpp: 'class Solution {\npublic:\n    int maxSatisfied(vector<int>& demands, vector<int>& supply) {\n        sort(demands.begin(), demands.end()); sort(supply.begin(), supply.end());\n        int i = 0, j = 0;\n        while (i < (int)demands.size() && j < (int)supply.size()) { if (supply[j] >= demands[i]) i++; j++; }\n        return i;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'greedy-jump-game',
    title: 'Reach Final Index (Minimum Jumps)',
    topicId: 'greedy',
    difficulty: 'Medium',
    description:
      'Starting at index 0, nums[i] is your maximum jump distance forward. Return true if index n - 1 is reachable, false otherwise.',
    input: 'Non-negative array nums.',
    output: 'Boolean reachability.',
    constraints: ['1 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[2,3,1,1,4]}',
        output: 'true',
        explanation: 'Jump 1 to idx 1, then 3 to end.',
      },
      {
        input: '{"nums":[3,2,1,0,4]}',
        output: 'false',
        explanation: 'Always trapped at index 3 (0).',
      },
    ],
    edgeCases: ['Single-element array returns true', 'Leading 0 with n > 1 returns false'],
    signature: {
      method: 'canReachEnd',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'bool',
    },
    prerequisites: ['greedy'],
    hints: ['Track furthest reachable index; fail immediately if i > furthest.'],
    pattern: 'Furthest Reach Envelope',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Single linear pass.' },
    solution: {
      python:
        'class Solution:\n    def canReachEnd(self, nums: list[int]) -> bool:\n        reach = 0\n        for i, x in enumerate(nums):\n            if i > reach: return False\n            reach = max(reach, i + x)\n        return True',
      javascript:
        'function canReachEnd(nums) {\n  let reach = 0;\n  for (let i = 0; i < nums.length; i++) {\n    if (i > reach) return false;\n    reach = Math.max(reach, i + nums[i]);\n  }\n  return true;\n}',
      cpp: 'class Solution {\npublic:\n    bool canReachEnd(vector<int>& nums) {\n        int reach = 0;\n        for (int i = 0; i < (int)nums.size(); i++) {\n            if (i > reach) return false;\n            reach = max(reach, i + nums[i]);\n        }\n        return true;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'greedy-gas-circuit',
    title: 'Circular Route Starting Station',
    topicId: 'greedy',
    difficulty: 'Medium',
    description:
      'There are n stations along a circular loop. Station i grants gas[i] fuel and traveling i -> (i+1)%n consumes cost[i]. Return the unique smallest valid starting index (or -1 if total gas < total cost).',
    input: 'Integer arrays gas and cost of equal length.',
    output: 'Valid start index or -1.',
    constraints: ['1 <= gas.length <= 10^5'],
    examples: [
      {
        input: '{"gas":[1,2,3,4,5],"cost":[3,4,5,1,2]}',
        output: '3',
        explanation: 'Starting at 3 completes the full circuit.',
      },
      {
        input: '{"gas":[2,3,4],"cost":[3,4,3]}',
        output: '-1',
        explanation: 'Total gas 9 < total cost 10.',
      },
    ],
    edgeCases: [
      'Multiple ties choose earliest valid reset candidate',
      'Zero net balance across circuit still succeeds',
    ],
    signature: {
      method: 'canCompleteCircuit',
      params: [
        { name: 'gas', type: 'int[]' },
        { name: 'cost', type: 'int[]' },
      ],
      returnType: 'int',
    },
    prerequisites: ['greedy'],
    hints: [
      'If tank drops below 0 after i, no station between start and i can work; reset start = i + 1 and tank = 0.',
    ],
    pattern: 'Prefix-Minimum / Reset Circuit Greedy',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'One linear loop tracks total deficit and local tank.',
    },
    solution: {
      python:
        'class Solution:\n    def canCompleteCircuit(self, gas: list[int], cost: list[int]) -> int:\n        total = tank = start = 0\n        for i in range(len(gas)):\n            d = gas[i] - cost[i]\n            total += d; tank += d\n            if tank < 0: start = i + 1; tank = 0\n        return start if total >= 0 else -1',
      javascript:
        'function canCompleteCircuit(gas, cost) {\n  let total = 0, tank = 0, start = 0;\n  for (let i = 0; i < gas.length; i++) {\n    const d = gas[i] - cost[i];\n    total += d; tank += d;\n    if (tank < 0) { start = i + 1; tank = 0; }\n  }\n  return total >= 0 ? start : -1;\n}',
      cpp: 'class Solution {\npublic:\n    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {\n        long long total = 0, tank = 0;\n        int start = 0;\n        for (int i = 0; i < (int)gas.size(); i++) {\n            long long d = 0LL + gas[i] - cost[i];\n            total += d; tank += d;\n            if (tank < 0) { start = i + 1; tank = 0; }\n        }\n        return total >= 0 ? start : -1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'greedy-partition-labels',
    title: 'Split String Into Disjoint Letter Spans',
    topicId: 'greedy',
    difficulty: 'Medium',
    description:
      'Partition lowercase string s into as many pieces as possible so each letter appears in at most one piece, and return the piece lengths in order.',
    input: 'Lowercase string s.',
    output: 'Array of partition lengths.',
    constraints: ['0 <= s.length <= 10^5'],
    examples: [
      {
        input: '{"s":"ababcbacadefegdehijhklij"}',
        output: '[9,7,8]',
        explanation: 'a/b/c closes at 8, d/e/f/g at 15, rest at 23.',
      },
      {
        input: '{"s":"eccbbbbdec"}',
        output: '[10]',
        explanation: 'Outer e forces whole string into 1 piece.',
      },
    ],
    edgeCases: ['Empty string returns []', 'Single distinct letter repeated'],
    signature: {
      method: 'partitionLabels',
      params: [{ name: 's', type: 'string' }],
      returnType: 'int[]',
    },
    prerequisites: ['greedy'],
    hints: [
      'Record last[ch] first.',
      'Expand current segment end = max(end, last[s[i]]) and cut whenever i == end.',
    ],
    pattern: 'Last-Occurrence Interval Closure',
    complexity: { time: 'O(n)', space: 'O(1) ASCII', explanation: 'Two linear passes over s.' },
    solution: {
      python:
        'class Solution:\n    def partitionLabels(self, s: str) -> list[int]:\n        last = {c: i for i, c in enumerate(s)}\n        out, start, end = [], 0, 0\n        for i, c in enumerate(s):\n            end = max(end, last[c])\n            if i == end: out.append(end - start + 1); start = i + 1\n        return out',
      javascript:
        'function partitionLabels(s) {\n  const last = new Int32Array(26);\n  for (let i = 0; i < s.length; i++) last[s.charCodeAt(i) - 97] = i;\n  const out = []; let start = 0, end = 0;\n  for (let i = 0; i < s.length; i++) {\n    end = Math.max(end, last[s.charCodeAt(i) - 97]);\n    if (i === end) { out.push(end - start + 1); start = i + 1; }\n  }\n  return out;\n}',
      cpp: "class Solution {\npublic:\n    vector<int> partitionLabels(string s) {\n        int last[26] = {};\n        for (int i = 0; i < (int)s.size(); i++) last[s[i] - 'a'] = i;\n        vector<int> out;\n        int start = 0, end = 0;\n        for (int i = 0; i < (int)s.size(); i++) {\n            end = max(end, last[s[i] - 'a']);\n            if (i == end) { out.push_back(end - start + 1); start = i + 1; }\n        }\n        return out;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'greedy-jump-game-ii',
    title: 'Minimum Jumps to End (BFS Window Greedy)',
    topicId: 'greedy',
    difficulty: 'Medium',
    description:
      'Given nums where index n - 1 is reachable, return the minimum number of jumps from index 0 to n - 1.',
    input: 'Non-empty integer array nums.',
    output: 'Minimum jump count.',
    constraints: ['1 <= nums.length <= 10^5'],
    examples: [
      { input: '{"nums":[2,3,1,1,4]}', output: '2', explanation: 'Jump 0 -> 1 -> 4 in 2 steps.' },
      { input: '{"nums":[0]}', output: '0', explanation: 'Already at final index.' },
    ],
    edgeCases: ['Length 1 requires 0 jumps'],
    signature: { method: 'minJumps', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    prerequisites: ['greedy'],
    hints: [
      'Stop loop at n - 2.',
      'Track current jump boundary curEnd and next furthest reach; increment jumps whenever i == curEnd.',
    ],
    pattern: 'Level-Boundary Greedy',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Implicit 1D BFS without queue allocation.',
    },
    solution: {
      python:
        'class Solution:\n    def minJumps(self, nums: list[int]) -> int:\n        jumps = cur_end = far = 0\n        for i in range(len(nums) - 1):\n            far = max(far, i + nums[i])\n            if i == cur_end: jumps += 1; cur_end = far\n        return jumps',
      javascript:
        'function minJumps(nums) {\n  let jumps = 0, curEnd = 0, far = 0;\n  for (let i = 0; i < nums.length - 1; i++) {\n    far = Math.max(far, i + nums[i]);\n    if (i === curEnd) { jumps++; curEnd = far; }\n  }\n  return jumps;\n}',
      cpp: 'class Solution {\npublic:\n    int minJumps(vector<int>& nums) {\n        int jumps = 0, curEnd = 0, far = 0;\n        for (int i = 0; i < (int)nums.size() - 1; i++) {\n            far = max(far, i + nums[i]);\n            if (i == curEnd) { jumps++; curEnd = far; }\n        }\n        return jumps;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-greedy-task-scheduler',
    title: 'Boss: Minimum CPU Intervals With Cooldown',
    topicId: 'greedy',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Given uppercase task labels tasks and cooldown integer cooldown n (>= 0), identical tasks must be separated by at least n idle or other-task slots. Return the minimum total intervals required to complete all tasks.',
    input: 'Uppercase task letters tasks (string) and non-negative cooldown n.',
    output: 'Minimum CPU ticks integer.',
    constraints: ['0 <= tasks.length <= 10^5', '0 <= n <= 10^4'],
    examples: [
      {
        input: '{"tasks":"AAABBB","n":2}',
        output: '8',
        explanation: 'A B _ A B _ A B takes 8 intervals.',
      },
      { input: '{"tasks":"AAABBB","n":0}', output: '6', explanation: 'No cooldown -> len(tasks).' },
    ],
    edgeCases: [
      'Empty task string returns 0',
      'When enough diverse tasks fill idles, total time equals len(tasks)',
    ],
    signature: {
      method: 'leastTaskIntervals',
      params: [
        { name: 'tasks', type: 'string' },
        { name: 'n', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['greedy'],
    hints: [
      'Let maxFreq be highest frequency and maxCount be how many distinct tasks share maxFreq.',
      'Formula max(len(tasks), (maxFreq - 1) * (n + 1) + maxCount)!',
    ],
    pattern: 'Frequency-Frame Packing Formula',
    complexity: {
      time: 'O(N)',
      space: 'O(1)',
      explanation: 'Closed-form packing over 26 letter frequencies.',
    },
    solution: {
      python:
        'class Solution:\n    def leastTaskIntervals(self, tasks: str, n: int) -> int:\n        if not tasks: return 0\n        cnt = [0] * 26\n        for c in tasks: cnt[ord(c) - 65] += 1\n        mx = max(cnt)\n        mc = sum(1 for x in cnt if x == mx)\n        return max(len(tasks), (mx - 1) * (n + 1) + mc)',
      javascript:
        'function leastTaskIntervals(tasks, n) {\n  if (!tasks.length) return 0;\n  const cnt = new Int32Array(26);\n  for (let i = 0; i < tasks.length; i++) cnt[tasks.charCodeAt(i) - 65]++;\n  let mx = 0, mc = 0;\n  for (const x of cnt) { if (x > mx) { mx = x; mc = 1; } else if (x === mx) mc++; }\n  return Math.max(tasks.length, (mx - 1) * (n + 1) + mc);\n}',
      cpp: "class Solution {\npublic:\n    int leastTaskIntervals(string tasks, int n) {\n        if (tasks.empty()) return 0;\n        int cnt[26] = {}, mx = 0, mc = 0;\n        for (char c : tasks) mx = max(mx, ++cnt[c - 'A']);\n        for (int x : cnt) if (x == mx) mc++;\n        return max((int)tasks.size(), (mx - 1) * (n + 1) + mc);\n    }\n};",
    },
  }),

  // ======================== BACKTRACKING (6 + 1 legacy = 7) ========================
  fnProblem({
    id: 'bt-subsets',
    title: 'All Power-Set Subsets Sorted',
    topicId: 'backtracking',
    difficulty: 'Medium',
    description:
      'Given distinct integers nums sorted ascending, generate all 2^n subsets ordered lexicographically by backtracking choice order.',
    input: 'Sorted distinct array nums.',
    output: 'Lexicographically sorted 2D list of subsets.',
    constraints: ['0 <= nums.length <= 10'],
    examples: [
      {
        input: '{"nums":[1,2,3]}',
        output: '[[],[1],[1,2],[1,2,3],[1,3],[2],[2,3],[3]]',
        explanation: 'Pre-order DFS appending cur at entry produces exact lexicographical order.',
      },
      { input: '{"nums":[]}', output: '[[]]', explanation: 'Power set of empty set is [ [] ].' },
    ],
    edgeCases: ['Empty array returns [[]]'],
    signature: {
      method: 'subsetsSorted',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[][]',
    },
    prerequisites: ['backtracking'],
    hints: [
      'Record current path upon entering dfs(start), then loop i from start to n - 1 pushing nums[i] and recursing i + 1.',
    ],
    pattern: 'Lexicographical Loop Backtracking',
    complexity: { time: 'O(n * 2^n)', space: 'O(n) depth', explanation: 'Visits all 2^n states.' },
    solution: {
      python:
        'class Solution:\n    def subsetsSorted(self, nums: list[int]) -> list[list[int]]:\n        nums = sorted(nums)\n        out, cur = [], []\n        def dfs(s: int):\n            out.append(list(cur))\n            for i in range(s, len(nums)):\n                cur.append(nums[i]); dfs(i + 1); cur.pop()\n        dfs(0)\n        return out',
      javascript:
        'function subsetsSorted(nums) {\n  nums = [...nums].sort((a, b) => a - b);\n  const out = [], cur = [];\n  function dfs(s) {\n    out.push([...cur]);\n    for (let i = s; i < nums.length; i++) { cur.push(nums[i]); dfs(i + 1); cur.pop(); }\n  }\n  dfs(0);\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<vector<int>> subsetsSorted(vector<int>& nums) {\n        sort(nums.begin(), nums.end());\n        vector<vector<int>> out;\n        vector<int> cur;\n        function<void(int)> dfs = [&](int s) {\n            out.push_back(cur);\n            for (int i = s; i < (int)nums.size(); i++) { cur.push_back(nums[i]); dfs(i + 1); cur.pop_back(); }\n        };\n        dfs(0);\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bt-permutations',
    title: 'All Distinct Permutations Lexicographically',
    topicId: 'backtracking',
    difficulty: 'Medium',
    description: 'Given distinct integers nums, return all permutations in lexicographical order.',
    input: 'Distinct integer array nums.',
    output: 'Lexicographically sorted 2D list of permutations.',
    constraints: ['0 <= nums.length <= 7'],
    examples: [
      {
        input: '{"nums":[1,2,3]}',
        output: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]',
        explanation: 'Generated in sorted pick order.',
      },
      { input: '{"nums":[2,1]}', output: '[[1,2],[2,1]]', explanation: 'Sort nums first.' },
    ],
    edgeCases: ['Empty input returns [[]]', 'Unsorted input must be sorted before backtracking'],
    signature: {
      method: 'permutationsSorted',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[][]',
    },
    prerequisites: ['backtracking'],
    hints: [
      'Sort nums ascending first and track a boolean used[] array while building cur cleanly.',
    ],
    pattern: 'Used-Flag Backtracking',
    complexity: { time: 'O(n * n!)', space: 'O(n)', explanation: 'Generates n! permutations.' },
    solution: {
      python:
        'class Solution:\n    def permutationsSorted(self, nums: list[int]) -> list[list[int]]:\n        nums = sorted(nums)\n        out, cur, used = [], [], [False] * len(nums)\n        def dfs():\n            if len(cur) == len(nums): out.append(list(cur)); return\n            for i in range(len(nums)):\n                if used[i]: continue\n                used[i] = True; cur.append(nums[i]); dfs(); cur.pop(); used[i] = False\n        dfs()\n        return out',
      javascript:
        'function permutationsSorted(nums) {\n  nums = [...nums].sort((a, b) => a - b);\n  const out = [], cur = [], used = new Array(nums.length).fill(false);\n  function dfs() {\n    if (cur.length === nums.length) { out.push([...cur]); return; }\n    for (let i = 0; i < nums.length; i++) {\n      if (used[i]) continue;\n      used[i] = true; cur.push(nums[i]); dfs(); cur.pop(); used[i] = false;\n    }\n  }\n  dfs();\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<vector<int>> permutationsSorted(vector<int>& nums) {\n        sort(nums.begin(), nums.end());\n        vector<vector<int>> out; vector<int> cur; vector<char> used(nums.size(), 0);\n        function<void()> dfs = [&]() {\n            if (cur.size() == nums.size()) { out.push_back(cur); return; }\n            for (int i = 0; i < (int)nums.size(); i++) {\n                if (used[i]) continue;\n                used[i] = 1; cur.push_back(nums[i]); dfs(); cur.pop_back(); used[i] = 0;\n            }\n        };\n        dfs();\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bt-combination-sum',
    title: 'Combinations With Unlimited Reuse',
    topicId: 'backtracking',
    difficulty: 'Medium',
    description:
      'Given distinct positive integers candidates and target, return all unique sorted combinations (reusing numbers unlimited times) summing to target, sorted lexicographically.',
    input: 'Distinct positive array candidates and target.',
    output: 'Sorted 2D array of valid combinations.',
    constraints: ['1 <= candidates.length <= 20', '1 <= candidates[i] <= 40'],
    examples: [
      {
        input: '{"candidates":[2,3,6,7],"target":7}',
        output: '[[2,2,3],[7]]',
        explanation: 'Valid multisets in ascending order.',
      },
      { input: '{"candidates":[2],"target":1}', output: '[]', explanation: 'Impossible target.' },
    ],
    edgeCases: ['Unsorted candidates sorted first', 'Prune loop early when candidates[i] > rem'],
    signature: {
      method: 'combinationSum',
      params: [
        { name: 'candidates', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'int[][]',
    },
    prerequisites: ['backtracking'],
    hints: [
      'Sort candidates and prune when cand > rem.',
      'Recurse passing index i (not i + 1) to allow unlimited reuse while keeping non-decreasing combinations.',
    ],
    pattern: 'Unbounded Index-Preserving Backtracking',
    complexity: {
      time: 'O(candidates^(T/min))',
      space: 'O(T/min)',
      explanation: 'Prunes branches exceeding remaining target.',
    },
    solution: {
      python:
        'class Solution:\n    def combinationSum(self, candidates: list[int], target: int) -> list[list[int]]:\n        candidates = sorted(candidates)\n        out, cur = [], []\n        def dfs(s: int, rem: int):\n            if rem == 0: out.append(list(cur)); return\n            for i in range(s, len(candidates)):\n                if candidates[i] > rem: break\n                cur.append(candidates[i]); dfs(i, rem - candidates[i]); cur.pop()\n        dfs(0, target)\n        return out',
      javascript:
        'function combinationSum(candidates, target) {\n  candidates = [...candidates].sort((a, b) => a - b);\n  const out = [], cur = [];\n  function dfs(s, rem) {\n    if (rem === 0) { out.push([...cur]); return; }\n    for (let i = s; i < candidates.length && candidates[i] <= rem; i++) {\n      cur.push(candidates[i]); dfs(i, rem - candidates[i]); cur.pop();\n    }\n  }\n  dfs(0, target);\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {\n        sort(candidates.begin(), candidates.end());\n        vector<vector<int>> out; vector<int> cur;\n        function<void(int, int)> dfs = [&](int s, int rem) {\n            if (rem == 0) { out.push_back(cur); return; }\n            for (int i = s; i < (int)candidates.size() && candidates[i] <= rem; i++) {\n                cur.push_back(candidates[i]); dfs(i, rem - candidates[i]); cur.pop_back();\n            }\n        };\n        dfs(0, target);\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bt-word-search-grid',
    title: 'Word Path Search in Character Grid',
    topicId: 'backtracking',
    difficulty: 'Medium',
    description:
      'Given an array of strings board (each row string of equal width) and non-empty target string word, return true if word can be formed by 4-directionally adjacent cells without reusing any cell.',
    input: 'String array board and string word.',
    output: 'Boolean.',
    constraints: ['1 <= rows, cols <= 8', '1 <= word.length <= 25'],
    examples: [
      {
        input: '{"board":["ABCE","SFCS","ADEE"],"word":"ABCCED"}',
        output: 'true',
        explanation: 'Follows A->B->C->C->E->D without revisiting cells.',
      },
      {
        input: '{"board":["AB","CD"],"word":"ABDC"}',
        output: 'true',
        explanation: 'B moves down to D then left to C.',
      },
    ],
    edgeCases: ['Re-marking visited cells back on backtrack return!', 'Word longer than grid area'],
    signature: {
      method: 'wordExistsInGrid',
      params: [
        { name: 'board', type: 'string[]' },
        { name: 'word', type: 'string' },
      ],
      returnType: 'bool',
    },
    prerequisites: ['backtracking', 'matrices'],
    hints: [
      'Temporarily overwrite cell with "#" before exploring neighbors, then restore original letter on backtrack.',
    ],
    pattern: 'In-Place Grid Visited-Marker Backtracking',
    complexity: {
      time: 'O(mn * 3^L)',
      space: 'O(L)',
      explanation: 'Marks path in place without auxiliary matrix.',
    },
    solution: {
      python:
        'class Solution:\n    def wordExistsInGrid(self, board: list[str], word: str) -> bool:\n        g = [list(row) for row in board]\n        m, n = len(g), len(g[0])\n        def dfs(r: int, c: int, k: int) -> bool:\n            if k == len(word): return True\n            if not (0 <= r < m and 0 <= c < n) or g[r][c] != word[k]: return False\n            ch = g[r][c]; g[r][c] = "#"\n            ok = dfs(r+1,c,k+1) or dfs(r-1,c,k+1) or dfs(r,c+1,k+1) or dfs(r,c-1,k+1)\n            g[r][c] = ch\n            return ok\n        return any(dfs(r, c, 0) for r in range(m) for c in range(n))',
      javascript:
        'function wordExistsInGrid(board, word) {\n  const g = board.map((r) => [...r]), m = g.length, n = g[0].length;\n  function dfs(r, c, k) {\n    if (k === word.length) return true;\n    if (r < 0 || r >= m || c < 0 || c >= n || g[r][c] !== word[k]) return false;\n    const ch = g[r][c]; g[r][c] = "#";\n    const ok = dfs(r+1,c,k+1) || dfs(r-1,c,k+1) || dfs(r,c+1,k+1) || dfs(r,c-1,k+1);\n    g[r][c] = ch;\n    return ok;\n  }\n  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (dfs(r, c, 0)) return true;\n  return false;\n}',
      cpp: "class Solution {\npublic:\n    bool wordExistsInGrid(vector<string>& board, string word) {\n        int m = (int)board.size(), n = (int)board[0].size();\n        function<bool(int, int, int)> dfs = [&](int r, int c, int k) -> bool {\n            if (k == (int)word.size()) return true;\n            if (r < 0 || r >= m || c < 0 || c >= n || board[r][c] != word[k]) return false;\n            char ch = board[r][c]; board[r][c] = '#';\n            bool ok = dfs(r+1,c,k+1) || dfs(r-1,c,k+1) || dfs(r,c+1,k+1) || dfs(r,c-1,k+1);\n            board[r][c] = ch;\n            return ok;\n        };\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) if (dfs(r, c, 0)) return true;\n        return false;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'bt-palindrome-partitions',
    title: 'Count Palindromic String Splits',
    topicId: 'backtracking',
    difficulty: 'Medium',
    description:
      'Return the total number of ways to partition non-empty lowercase string s such that every piece is a palindrome.',
    input: 'Lowercase string s.',
    output: 'Total number of palindromic partitions.',
    constraints: ['1 <= s.length <= 16'],
    examples: [
      { input: '{"s":"aab"}', output: '2', explanation: '["a","a","b"] and ["aa","b"].' },
      { input: '{"s":"aba"}', output: '2', explanation: '["a","b","a"] and ["aba"].' },
    ],
    edgeCases: ['Single character -> 1', 'All identical letters of length k -> 2^(k-1)'],
    signature: {
      method: 'countPalindromePartitions',
      params: [{ name: 's', type: 'string' }],
      returnType: 'int',
    },
    prerequisites: ['backtracking'],
    hints: ['Check palindrome validity of slice s[start..end] before recursing on end + 1.'],
    pattern: 'Prefix-Slice Backtracking',
    complexity: {
      time: 'O(n * 2^n)',
      space: 'O(n)',
      explanation: 'At most 2^(n-1) splits tested.',
    },
    solution: {
      python:
        'class Solution:\n    def countPalindromePartitions(self, s: str) -> int:\n        def pal(l: int, r: int) -> bool:\n            while l < r:\n                if s[l] != s[r]: return False\n                l += 1; r -= 1\n            return True\n        def dfs(i: int) -> int:\n            if i == len(s): return 1\n            return sum(dfs(j + 1) for j in range(i, len(s)) if pal(i, j))\n        return dfs(0)',
      javascript:
        'function countPalindromePartitions(s) {\n  const pal = (l, r) => { while (l < r) if (s[l++] !== s[r--]) return false; return true; };\n  const dfs = (i) => {\n    if (i === s.length) return 1;\n    let c = 0;\n    for (let j = i; j < s.length; j++) if (pal(i, j)) c += dfs(j + 1);\n    return c;\n  };\n  return dfs(0);\n}',
      cpp: 'class Solution {\npublic:\n    int countPalindromePartitions(string s) {\n        auto pal = [&](int l, int r) { while (l < r) if (s[l++] != s[r--]) return false; return true; };\n        function<int(int)> dfs = [&](int i) -> int {\n            if (i == (int)s.size()) return 1;\n            int c = 0;\n            for (int j = i; j < (int)s.size(); j++) if (pal(i, j)) c += dfs(j + 1);\n            return c;\n        };\n        return dfs(0);\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-bt-n-queens-count',
    title: 'Boss: N-Queens Safe Placement Count',
    topicId: 'backtracking',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Return the number of distinct ways to place n queens on an n x n chessboard so that no two queens share a row, column, or diagonal.',
    input: 'Integer n (1 <= n <= 12).',
    output: 'Total distinct N-Queens solutions.',
    constraints: ['1 <= n <= 12'],
    examples: [
      { input: '{"n":4}', output: '2', explanation: 'Classic 4-queens has 2 valid layouts.' },
      { input: '{"n":1}', output: '1', explanation: '1x1 has 1 valid cell.' },
    ],
    edgeCases: [
      'n = 2 and n = 3 return 0',
      'O(1) diagonal conflict tracking with row+col and row-col+n arrays or bitmasks',
    ],
    signature: { method: 'totalNQueens', params: [{ name: 'n', type: 'int' }], returnType: 'int' },
    prerequisites: ['backtracking'],
    hints: [
      'Track used column, main diagonal (r - c + n), and anti-diagonal (r + c) in O(1) per candidate square (or bitmasks!).',
    ],
    pattern: 'Diagonal-Constraint Backtracking',
    complexity: {
      time: 'O(n!)',
      space: 'O(n)',
      explanation: 'Prunes attacked columns and diagonals immediately.',
    },
    solution: {
      python:
        'class Solution:\n    def totalNQueens(self, n: int) -> int:\n        cols = [False] * n\n        d1 = [False] * (2 * n)\n        d2 = [False] * (2 * n)\n        def dfs(r: int) -> int:\n            if r == n: return 1\n            cnt = 0\n            for c in range(n):\n                if cols[c] or d1[r - c + n] or d2[r + c]: continue\n                cols[c] = d1[r - c + n] = d2[r + c] = True\n                cnt += dfs(r + 1)\n                cols[c] = d1[r - c + n] = d2[r + c] = False\n            return cnt\n        return dfs(0)',
      javascript:
        'function totalNQueens(n) {\n  const full = (1 << n) - 1;\n  function dfs(cols, d1, d2) {\n    if (cols === full) return 1;\n    let avail = full & ~(cols | d1 | d2), cnt = 0;\n    while (avail) {\n      const bit = avail & -avail;\n      avail -= bit;\n      cnt += dfs(cols | bit, (d1 | bit) << 1, (d2 | bit) >> 1);\n    }\n    return cnt;\n  }\n  return dfs(0, 0, 0);\n}',
      cpp: 'class Solution {\npublic:\n    int totalNQueens(int n) {\n        int full = (1 << n) - 1;\n        function<int(int, int, int)> dfs = [&](int cols, int d1, int d2) -> int {\n            if (cols == full) return 1;\n            int avail = full & ~(cols | d1 | d2), cnt = 0;\n            while (avail) {\n                int bit = avail & -avail;\n                avail -= bit;\n                cnt += dfs(cols | bit, (d1 | bit) << 1, (d2 | bit) >> 1);\n            }\n            return cnt;\n        };\n        return dfs(0, 0, 0);\n    }\n};',
    },
  }),
];
