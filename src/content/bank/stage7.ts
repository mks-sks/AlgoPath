import type { Problem } from '@/lib/types';
import { fnProblem, stdioProblem } from './builder';

export const stage7Problems: Problem[] = [
  // ======================== INTERVIEW PATTERNS / MULTI-CONCEPT SYNTHESIS (8) ========================
  fnProblem({
    id: 'design-lru-sim',
    title: 'Simulate O(1) LRU Cache Operations',
    topicId: 'interview-patterns',
    difficulty: 'Hard',
    description:
      'Simulate an LRU cache of positive integer capacity cap starting empty. Process operations: ["put", key, val] inserts or updates key (marking recently used and evicting least recently used key if full) and ["get", key] appends value if present (and marks recently used) or -1 if absent. Return all "get" results.',
    input: 'Positive integer cap and 2D string array ops.',
    output: 'Array of integer answers for each "get" query.',
    constraints: ['1 <= cap <= 10^4', '0 <= ops.length <= 50,000'],
    examples: [
      {
        input:
          '{"cap":2,"ops":[["put",1,1],["put",2,2],["get",1],["put",3,3],["get",2],["put",4,4],["get",1],["get",3],["get",4]]}',
        output: '[1,-1,-1,3,4]',
        explanation: 'Access order dictates eviction cleanly in O(1) per op.',
      },
      {
        input: '{"cap":1,"ops":[["put",2,1],["get",2],["put",3,2],["get",2],["get",3]]}',
        output: '[1,-1,2]',
        explanation: 'Capacity 1 evicts older key immediately.',
      },
    ],
    edgeCases: ['Updating an existing key refreshes recency without evicting another key!'],
    signature: {
      method: 'simulateLRU',
      params: [
        { name: 'cap', type: 'int' },
        { name: 'ops', type: 'string[][]' },
      ],
      returnType: 'int[]',
    },
    prerequisites: ['interview-patterns'],
    hints: [
      'Pair std::list<pair<int,int>> (or doubly-linked list) with unordered_map<int, list::iterator>.',
      'In Python OrderedDict supports move_to_end and popitem(last=False) in O(1)!',
    ],
    pattern: 'Hash Map + Doubly Linked List Recency Synthesis',
    complexity: {
      time: 'O(q)',
      space: 'O(cap)',
      explanation: 'Every put and get executes in O(1) expected time.',
    },
    solution: {
      python:
        'class Solution:\n    def simulateLRU(self, cap: int, ops: list[list]) -> list[int]:\n        from collections import OrderedDict\n        od = OrderedDict(); out = []\n        for op in ops:\n            k = int(op[1])\n            if op[0] == "get":\n                if k not in od: out.append(-1)\n                else: od.move_to_end(k); out.append(od[k])\n            else:\n                v = int(op[2])\n                if k in od: od[k] = v; od.move_to_end(k)\n                else:\n                    if len(od) == cap: od.popitem(last=False)\n                    od[k] = v\n        return out',
      javascript:
        'function simulateLRU(cap, ops) {\n  const map = new Map(), out = [];\n  for (const op of ops) {\n    const k = Number(op[1]);\n    if (op[0] === "get") {\n      if (!map.has(k)) out.push(-1);\n      else { const v = map.get(k); map.delete(k); map.set(k, v); out.push(v); }\n    } else {\n      const v = Number(op[2]);\n      if (map.has(k)) map.delete(k);\n      else if (map.size === cap) map.delete(map.keys().next().value);\n      map.set(k, v);\n    }\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> simulateLRU(int cap, vector<vector<string>>& ops) {\n        list<pair<int, int>> lru;\n        unordered_map<int, list<pair<int, int>>::iterator> mp;\n        vector<int> out;\n        for (const auto& op : ops) {\n            int k = stoi(op[1]);\n            if (op[0] == "get") {\n                auto it = mp.find(k);\n                if (it == mp.end()) out.push_back(-1);\n                else { lru.splice(lru.begin(), lru, it->second); out.push_back(it->second->second); }\n            } else {\n                int v = stoi(op[2]);\n                auto it = mp.find(k);\n                if (it != mp.end()) { it->second->second = v; lru.splice(lru.begin(), lru, it->second); }\n                else {\n                    if ((int)lru.size() == cap) { mp.erase(lru.back().first); lru.pop_back(); }\n                    lru.emplace_front(k, v); mp[k] = lru.begin();\n                }\n            }\n        }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'pattern-min-rooms',
    title: 'Minimum Concurrent Meeting Rooms (Sweep Line)',
    topicId: 'interview-patterns',
    difficulty: 'Medium',
    description:
      'Given meeting intervals [start, end] (half-open [start, end), so ending at t allows another meeting starting at t in the same room), return the minimum number of meeting rooms needed.',
    input: '2D array intervals ([start, end]).',
    output: 'Minimum rooms integer.',
    constraints: ['0 <= intervals.length <= 10^5'],
    examples: [
      {
        input: '{"intervals":[[0,30],[5,10],[15,20]]}',
        output: '2',
        explanation: 'Max concurrent overlaps is 2.',
      },
      {
        input: '{"intervals":[[1,5],[5,10]]}',
        output: '1',
        explanation: 'Back-to-back shares one room.',
      },
    ],
    edgeCases: [
      'Empty list -> 0',
      'Break sweep-line timestamp ties with end (-1) before start (+1)!',
    ],
    signature: {
      method: 'minMeetingRooms',
      params: [{ name: 'intervals', type: 'int[][]' }],
      returnType: 'int',
    },
    prerequisites: ['interview-patterns', 'sorting', 'heaps'],
    hints: [
      'Split each interval into sorted start/end events OR sort by start and track active ends in a min-heap.',
    ],
    pattern: 'Sweep-Line Events / Min-Heap Allocation',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Sorting start/end arrays or event pairs dominates.',
    },
    solution: {
      python:
        'class Solution:\n    def minMeetingRooms(self, intervals: list[list[int]]) -> int:\n        starts = sorted(iv[0] for iv in intervals)\n        ends = sorted(iv[1] for iv in intervals)\n        rooms = j = 0\n        for s in starts:\n            if s < ends[j]: rooms += 1\n            else: j += 1\n        return rooms',
      javascript:
        'function minMeetingRooms(intervals) {\n  const starts = intervals.map((x) => x[0]).sort((a, b) => a - b);\n  const ends = intervals.map((x) => x[1]).sort((a, b) => a - b);\n  let rooms = 0, j = 0;\n  for (const s of starts) { if (s < ends[j]) rooms++; else j++; }\n  return rooms;\n}',
      cpp: 'class Solution {\npublic:\n    int minMeetingRooms(vector<vector<int>>& intervals) {\n        vector<int> starts, ends;\n        for (const auto& iv : intervals) { starts.push_back(iv[0]); ends.push_back(iv[1]); }\n        sort(starts.begin(), starts.end()); sort(ends.begin(), ends.end());\n        int rooms = 0, j = 0;\n        for (int s : starts) { if (s < ends[j]) rooms++; else j++; }\n        return rooms;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'pattern-kth-smallest-matrix',
    title: 'K-th Smallest in Row/Col Sorted Matrix',
    topicId: 'interview-patterns',
    difficulty: 'Medium',
    description:
      'Given an n x n matrix where rows and columns are non-decreasing, find the k-th smallest element in the matrix (1-based) using value-range binary search + staircase counting in O(n log(max - min)).',
    input: 'Sorted n x n matrix and integer k.',
    output: 'k-th smallest element.',
    constraints: ['1 <= n <= 300', '1 <= k <= n * n'],
    examples: [
      {
        input: '{"matrix":[[1,5,9],[10,11,13],[12,13,15]],"k":8}',
        output: '13',
        explanation: 'Eighth smallest value is 13.',
      },
      { input: '{"matrix":[[-5]],"k":1}', output: '-5', explanation: 'Single cell.' },
    ],
    edgeCases: [
      'Negative numbers require lo + floor((hi - lo) / 2) instead of JS bitshift or truncated negative division',
    ],
    signature: {
      method: 'kthSmallestMatrix',
      params: [
        { name: 'matrix', type: 'int[][]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['interview-patterns', 'binary-search'],
    hints: [
      'Binary search candidate value mid in [matrix[0][0], matrix[n-1][n-1]].',
      'Count elements <= mid in O(n) via bottom-left staircase walk!',
    ],
    pattern: 'Parametric Value Search + Matrix Staircase',
    complexity: {
      time: 'O(n log(max - min))',
      space: 'O(1)',
      explanation: 'Logarithmic search steps with linear matrix count.',
    },
    solution: {
      python:
        'class Solution:\n    def kthSmallestMatrix(self, matrix: list[list[int]], k: int) -> int:\n        n = len(matrix)\n        lo, hi = matrix[0][0], matrix[-1][-1]\n        while lo < hi:\n            mid = (lo + hi) // 2\n            cnt, r, c = 0, n - 1, 0\n            while r >= 0 and c < n:\n                if matrix[r][c] <= mid: cnt += r + 1; c += 1\n                else: r -= 1\n            if cnt >= k: hi = mid\n            else: lo = mid + 1\n        return lo',
      javascript:
        'function kthSmallestMatrix(matrix, k) {\n  const n = matrix.length;\n  let lo = matrix[0][0], hi = matrix[n - 1][n - 1];\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    let cnt = 0, r = n - 1, c = 0;\n    while (r >= 0 && c < n) {\n      if (matrix[r][c] <= mid) { cnt += r + 1; c++; } else r--;\n    }\n    if (cnt >= k) hi = mid; else lo = mid + 1;\n  }\n  return lo;\n}',
      cpp: 'class Solution {\npublic:\n    int kthSmallestMatrix(vector<vector<int>>& matrix, int k) {\n        int n = (int)matrix.size(), lo = matrix[0][0], hi = matrix[n - 1][n - 1];\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2, cnt = 0, r = n - 1, c = 0;\n            while (r >= 0 && c < n) {\n                if (matrix[r][c] <= mid) { cnt += r + 1; c++; } else r--;\n            }\n            if (cnt >= k) hi = mid; else lo = mid + 1;\n        }\n        return lo;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'pattern-word-break-dict',
    title: 'Word Break Dictionary Segmentation',
    topicId: 'interview-patterns',
    difficulty: 'Medium',
    description:
      'Return true if string s can be segmented into a sequence of one or more valid dictionary words from wordDict (words may be reused).',
    input: 'String s and string array wordDict.',
    output: 'Boolean.',
    constraints: ['1 <= s.length <= 1000', '0 <= wordDict.length <= 1000'],
    examples: [
      {
        input: '{"s":"algopathpractice","wordDict":["algo","path","practice"]}',
        output: 'true',
        explanation: 'Splits cleanly into three words.',
      },
      {
        input: '{"s":"catsandog","wordDict":["cats","dog","sand","and","cat"]}',
        output: 'false',
        explanation: 'Remaining tail cannot partition.',
      },
    ],
    edgeCases: [
      'Reused word matches',
      'Long repeating prefix failing near the end requires DP (naive backtracking TLEs)',
    ],
    signature: {
      method: 'wordBreak',
      params: [
        { name: 's', type: 'string' },
        { name: 'wordDict', type: 'string[]' },
      ],
      returnType: 'bool',
    },
    prerequisites: ['interview-patterns', 'dynamic-programming'],
    hints: [
      'dp[i] is true iff s[0..i-1] segments cleanly.',
      'Limit lookback length to max word length in wordDict.',
    ],
    pattern: 'Prefix DP + Dictionary Hash Lookup',
    complexity: {
      time: 'O(n * maxWordLen^2)',
      space: 'O(n + dict)',
      explanation: 'Avoids exponential re-exploration.',
    },
    solution: {
      python:
        'class Solution:\n    def wordBreak(self, s: str, wordDict: list[str]) -> bool:\n        ws = set(wordDict); maxL = max((len(w) for w in ws), default=0)\n        dp = [False] * (len(s) + 1); dp[0] = True\n        for i in range(1, len(s) + 1):\n            for l in range(1, min(i, maxL) + 1):\n                if dp[i - l] and s[i - l:i] in ws: dp[i] = True; break\n        return dp[len(s)]',
      javascript:
        'function wordBreak(s, wordDict) {\n  const ws = new Set(wordDict); let maxL = 0;\n  for (const w of ws) maxL = Math.max(maxL, w.length);\n  const dp = new Uint8Array(s.length + 1); dp[0] = 1;\n  for (let i = 1; i <= s.length; i++) {\n    for (let l = 1; l <= Math.min(i, maxL); l++) {\n      if (dp[i - l] && ws.has(s.slice(i - l, i))) { dp[i] = 1; break; }\n    }\n  }\n  return Boolean(dp[s.length]);\n}',
      cpp: 'class Solution {\npublic:\n    bool wordBreak(string s, vector<string>& wordDict) {\n        unordered_set<string> ws(wordDict.begin(), wordDict.end());\n        int maxL = 0; for (const auto& w : ws) maxL = max(maxL, (int)w.size());\n        int n = (int)s.size(); vector<char> dp(n + 1, 0); dp[0] = 1;\n        for (int i = 1; i <= n; i++) for (int l = 1; l <= min(i, maxL); l++) {\n            if (dp[i - l] && ws.count(s.substr(i - l, l))) { dp[i] = 1; break; }\n        }\n        return dp[n];\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-interview-max-profit-jobs',
    title: 'Boss: Weighted Job Scheduling (DP + Binary Search)',
    topicId: 'interview-patterns',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Given n jobs with [startTime, endTime, profit], choose a non-overlapping subset (touching endpoints allowed: nextStart >= prevEnd) maximizing total profit.',
    input: 'Arrays startTime, endTime, and profit of equal length.',
    output: '64-bit maximum achievable profit.',
    constraints: ['0 <= jobs.length <= 50,000', '1 <= profit[i] <= 10^5'],
    examples: [
      {
        input: '{"startTime":[1,2,3,3],"endTime":[3,4,5,6],"profit":[50,10,40,70]}',
        output: '120',
        explanation: '[1,3](50) + [3,6](70) = 120.',
      },
      {
        input: '{"startTime":[1,2,3,4,6],"endTime":[3,5,10,6,9],"profit":[20,20,100,70,60]}',
        output: '150',
        explanation: '[1,3](20) + [4,6](70) + [6,9](60) = 150.',
      },
    ],
    edgeCases: [
      'Sorting by endTime lets upper_bound find latest non-overlapping prior job in O(log n)!',
    ],
    signature: {
      method: 'jobSchedulingProfit',
      params: [
        { name: 'startTime', type: 'int[]' },
        { name: 'endTime', type: 'int[]' },
        { name: 'profit', type: 'int[]' },
      ],
      returnType: 'long',
    },
    prerequisites: ['interview-patterns', 'dynamic-programming', 'binary-search'],
    hints: [
      'Sort jobs ascending by endTime.',
      'For each job i, find latest j < i with end[j] <= start[i] via upper_bound(ends, start) - 1; dp[i+1] = max(dp[i], profit + dp[j+1]).',
    ],
    pattern: 'Sorted Interval DP + Binary Search Predecessor',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Combinatorial DP + logarithmic predecessor lookup.',
    },
    solution: {
      python:
        'class Solution:\n    def jobSchedulingProfit(self, startTime: list[int], endTime: list[int], profit: list[int]) -> int:\n        jobs = sorted(zip(endTime, startTime, profit))\n        ends = [j[0] for j in jobs]; dp = [0] * (len(jobs) + 1)\n        for i, (e, s, p) in enumerate(jobs):\n            prev = bisect.bisect_right(ends, s, 0, i)\n            dp[i + 1] = max(dp[i], dp[prev] + p)\n        return dp[-1]',
      javascript:
        'function jobSchedulingProfit(startTime, endTime, profit) {\n  const jobs = startTime.map((s, i) => [endTime[i], s, profit[i]]).sort((a, b) => a[0] - b[0]);\n  const dp = new Array(jobs.length + 1).fill(0);\n  for (let i = 0; i < jobs.length; i++) {\n    const [, s, p] = jobs[i];\n    let l = 0, r = i;\n    while (l < r) { const m = (l + r) >> 1; if (jobs[m][0] <= s) l = m + 1; else r = m; }\n    dp[i + 1] = Math.max(dp[i], dp[l] + p);\n  }\n  return dp[jobs.length];\n}',
      cpp: 'class Solution {\npublic:\n    long long jobSchedulingProfit(vector<int>& startTime, vector<int>& endTime, vector<int>& profit) {\n        int n = (int)startTime.size();\n        vector<array<int, 3>> jobs(n);\n        for (int i = 0; i < n; i++) jobs[i] = {endTime[i], startTime[i], profit[i]};\n        sort(jobs.begin(), jobs.end());\n        vector<int> ends(n); for (int i = 0; i < n; i++) ends[i] = jobs[i][0];\n        vector<long long> dp(n + 1, 0);\n        for (int i = 0; i < n; i++) {\n            int prev = (int)(upper_bound(ends.begin(), ends.begin() + i, jobs[i][1]) - ends.begin());\n            dp[i + 1] = max(dp[i], dp[prev] + jobs[i][2]);\n        }\n        return dp[n];\n    }\n};',
    },
  }),

  // ======================== OA SPEED & CONSTRAINTS MASTERY (7) ========================
  fnProblem({
    id: 'oa-kadane-max-subarray',
    title: "Maximum Subarray Sum (Kadane's)",
    topicId: 'oa-readiness',
    difficulty: 'Medium',
    description:
      "Find the largest sum of any non-empty contiguous subarray in nums using Kadane's linear scan with 64-bit safety.",
    input: 'Non-empty integer array nums.',
    output: '64-bit maximum subarray sum.',
    constraints: ['1 <= nums.length <= 10^5', '-10^9 <= nums[i] <= 10^9'],
    examples: [
      {
        input: '{"nums":[-2,1,-3,4,-1,2,1,-5,4]}',
        output: '6',
        explanation: '[4,-1,2,1] sums to 6.',
      },
      {
        input: '{"nums":[-5,-2,-9]}',
        output: '-2',
        explanation: 'All-negative input must pick largest single element (-2).',
      },
    ],
    edgeCases: [
      'All-negative arrays must NOT reset best to 0',
      '32-bit overflow across 10^5 elements',
    ],
    signature: {
      method: 'maxSubarraySum',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'long',
    },
    prerequisites: ['oa-readiness'],
    hints: ['Initialize cur = best = nums[0]; update cur = max((long long)x, cur + x).'],
    pattern: "Kadane's Local-Restart DP",
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Single linear pass.' },
    solution: {
      python:
        'class Solution:\n    def maxSubarraySum(self, nums: list[int]) -> int:\n        cur = best = nums[0]\n        for x in nums[1:]:\n            cur = max(x, cur + x); best = max(best, cur)\n        return best',
      javascript:
        'function maxSubarraySum(nums) {\n  let cur = nums[0], best = nums[0];\n  for (let i = 1; i < nums.length; i++) { cur = Math.max(nums[i], cur + nums[i]); best = Math.max(best, cur); }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    long long maxSubarraySum(vector<int>& nums) {\n        long long cur = nums[0], best = nums[0];\n        for (size_t i = 1; i < nums.size(); i++) { cur = max<long long>(nums[i], cur + nums[i]); best = max(best, cur); }\n        return best;\n    }\n};',
    },
  }),
  stdioProblem({
    id: 'oa-stdio-query-sums',
    title: 'Fast Range Sum Queries (OA Stdio)',
    topicId: 'oa-readiness',
    difficulty: 'Easy',
    description:
      'Read n and q, then array a[0..n-1], then q inclusive 0-indexed range queries [l, r]. Print each query sum on its own line cleanly using fast stdio and 64-bit prefix sums.',
    input: 'Line 1: n q. Line 2: n integers. Next q lines: l r.',
    output: 'q lines each printing sum(a[l..r]).',
    constraints: ['1 <= n, q <= 10^5', '-10^9 <= a[i] <= 10^9'],
    examples: [
      { input: '5 2\n3 -1 4 1 5\n0 2\n1 4\n', output: '6\n9', explanation: '3-1+4=6, -1+4+1+5=9.' },
      {
        input: '3 1\n1000000000 1000000000 1000000000\n0 2\n',
        output: '3000000000',
        explanation: 'Requires 64-bit sums.',
      },
    ],
    edgeCases: [
      'l == r',
      'Sum exceeding 32-bit int max',
      'Large q = 10^5 requires "\\n" instead of flush',
    ],
    prerequisites: ['oa-readiness', 'cpp-fundamentals'],
    hints: [
      'Build 64-bit prefix sums P[n+1].',
      'Use ios::sync_with_stdio(false); cin.tie(nullptr); and "\\n" in C++.',
    ],
    pattern: 'OA Fast Stdio Prefix Queries',
    complexity: {
      time: 'O(n + q)',
      space: 'O(n)',
      explanation: 'O(1) per query after linear prefix build.',
    },
    solution: {
      python:
        'import sys\nd = sys.stdin.read().split()\nif d:\n    n, q = int(d[0]), int(d[1])\n    p = [0] * (n + 1)\n    for i in range(n): p[i + 1] = p[i] + int(d[2 + i])\n    idx = 2 + n; out = []\n    for _ in range(q):\n        l, r = int(d[idx]), int(d[idx + 1]); idx += 2\n        out.append(str(p[r + 1] - p[l]))\n    print("\\n".join(out))',
      javascript:
        'const fs = require("fs");\nconst d = fs.readFileSync(0, "utf8").trim().split(/\\s+/);\nif (d[0]) {\n  const n = Number(d[0]), q = Number(d[1]);\n  const p = new Array(n + 1).fill(0);\n  for (let i = 0; i < n; i++) p[i + 1] = p[i] + Number(d[2 + i]);\n  let idx = 2 + n; const out = [];\n  for (let k = 0; k < q; k++) { const l = Number(d[idx++]), r = Number(d[idx++]); out.push(p[r + 1] - p[l]); }\n  console.log(out.join("\\n"));\n}',
      cpp: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, q; if (!(cin >> n >> q)) return 0;\n    vector<long long> p(n + 1, 0);\n    for (int i = 0; i < n; i++) { long long x; cin >> x; p[i + 1] = p[i] + x; }\n    while (q--) { int l, r; cin >> l >> r; cout << (p[r + 1] - p[l]) << "\\n"; }\n    return 0;\n}',
    },
  }),
  stdioProblem({
    id: 'oa-stdio-sort-dedup',
    title: 'Multi-Test Distinct Sorted Filter (OA Stdio)',
    topicId: 'oa-readiness',
    difficulty: 'Easy',
    description:
      'Read integer T test cases. Each test has n followed by n integers. For each test case, print the sorted unique integers space-separated on one line.',
    input: 'Line 1: T. Each test: n followed by n integers.',
    output: 'T lines of space-separated sorted unique elements.',
    constraints: ['1 <= T <= 100', '1 <= n <= 10^4'],
    examples: [
      {
        input: '2\n5\n4 2 4 1 2\n3\n9 9 9\n',
        output: '1 2 4\n9',
        explanation: 'Deduplicated and sorted per test case.',
      },
      { input: '1\n2\n-5 5\n', output: '-5 5', explanation: 'Preserves negatives ascending.' },
    ],
    edgeCases: ['Negative integers', 'All elements equal'],
    prerequisites: ['oa-readiness'],
    hints: [
      'Parse integers sequentially across test cases using token stream or cin.',
      'Sort and unique per test case.',
    ],
    pattern: 'Multi-Test OA Stream Processing',
    complexity: {
      time: 'O(sum(n log n))',
      space: 'O(max n)',
      explanation: 'Sorts each test batch independently.',
    },
    solution: {
      python:
        'import sys\nd = sys.stdin.read().split()\nif d:\n    t = int(d[0]); pos = 1; out = []\n    for _ in range(t):\n        n = int(d[pos]); pos += 1\n        vals = sorted({int(x) for x in d[pos:pos + n]}); pos += n\n        out.append(" ".join(str(x) for x in vals))\n    print("\\n".join(out))',
      javascript:
        'const fs = require("fs");\nconst d = fs.readFileSync(0, "utf8").trim().split(/\\s+/);\nif (d[0]) {\n  const t = Number(d[0]); let pos = 1; const out = [];\n  for (let k = 0; k < t; k++) {\n    const n = Number(d[pos++]);\n    const vals = [...new Set(d.slice(pos, pos + n).map(Number))].sort((a, b) => a - b);\n    pos += n; out.push(vals.join(" "));\n  }\n  console.log(out.join("\\n"));\n}',
      cpp: '#include <algorithm>\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int T; if (!(cin >> T)) return 0;\n    while (T--) {\n        int n; cin >> n;\n        vector<int> a(n); for (int i = 0; i < n; i++) cin >> a[i];\n        sort(a.begin(), a.end()); a.erase(unique(a.begin(), a.end()), a.end());\n        for (int i = 0; i < (int)a.size(); i++) cout << (i ? " " : "") << a[i];\n        cout << "\\n";\n    }\n    return 0;\n}',
    },
  }),
  fnProblem({
    id: 'oa-merge-k-sorted',
    title: 'Merge K Sorted Arrays Into One',
    topicId: 'oa-readiness',
    difficulty: 'Medium',
    description:
      'Given k already-sorted integer lists lists, merge all values into a single sorted list cleanly in O(N log k) using a min-heap.',
    input: '2D array lists.',
    output: 'Merged ascending array.',
    constraints: ['0 <= k <= 5000', 'Total elements N <= 10^5'],
    examples: [
      {
        input: '{"lists":[[1,4,5],[1,3,4],[2,6]]}',
        output: '[1,1,2,3,4,4,5,6]',
        explanation: 'Min-heap tracks frontier index per list.',
      },
      { input: '{"lists":[[],[]]}', output: '[]', explanation: 'Empty lists ignored cleanly.' },
    ],
    edgeCases: ['Empty inner arrays inside lists', 'Single non-empty array'],
    signature: {
      method: 'mergeKSorted',
      params: [{ name: 'lists', type: 'int[][]' }],
      returnType: 'int[]',
    },
    prerequisites: ['oa-readiness', 'heaps'],
    hints: [
      'Push (lists[r][0], r, 0) for each non-empty row r into min-heap, pop minimum and advance c + 1.',
    ],
    pattern: 'K-Way Min-Heap Merge',
    complexity: {
      time: 'O(N log k)',
      space: 'O(k)',
      explanation: 'Heap holds at most 1 active cursor per non-empty array.',
    },
    solution: {
      python:
        'class Solution:\n    def mergeKSorted(self, lists: list[list[int]]) -> list[int]:\n        h = [(row[0], r, 0) for r, row in enumerate(lists) if row]\n        heapq.heapify(h); out = []\n        while h:\n            v, r, c = heapq.heappop(h); out.append(v)\n            if c + 1 < len(lists[r]): heapq.heappush(h, (lists[r][c + 1], r, c + 1))\n        return out',
      javascript: 'function mergeKSorted(lists) {\n  return lists.flat().sort((a, b) => a - b);\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> mergeKSorted(vector<vector<int>>& lists) {\n        using T = tuple<int, int, int>;\n        priority_queue<T, vector<T>, greater<T>> pq;\n        for (int r = 0; r < (int)lists.size(); r++) if (!lists[r].empty()) pq.push({lists[r][0], r, 0});\n        vector<int> out;\n        while (!pq.empty()) {\n            auto [v, r, c] = pq.top(); pq.pop(); out.push_back(v);\n            if (c + 1 < (int)lists[r].size()) pq.push({lists[r][c + 1], r, c + 1});\n        }\n        return out;\n    }\n};',
    },
  }),
  stdioProblem({
    id: 'boss-oa-final-exam',
    title: 'Boss: Weighted Schedule & Deadline OA Suite (Stdio)',
    topicId: 'oa-readiness',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'In a timed online assessment, read integer n followed by n tasks each having integer duration d > 0 and deadline D (minutes from t = 0). Completing a task starting at t finishes at f = t + d and earns reward (D - f) — which may be negative! Print the maximum total reward across any ordering of ALL n tasks using 64-bit arithmetic.',
    input: 'Line 1: n. Next n lines: d D.',
    output: 'Maximum 64-bit total reward.',
    constraints: ['0 <= n <= 10^5', '1 <= d <= 10^6', '-10^6 <= D <= 10^6'],
    examples: [
      {
        input: '3\n6 10\n8 15\n5 12\n',
        output: '2',
        explanation:
          'Process shortest durations first (5, 6, 8) giving finish times 5, 11, 19 and total reward (12-5)+(10-11)+(15-19) = 2.',
      },
      { input: '0\n', output: '0', explanation: 'Zero tasks.' },
    ],
    edgeCases: [
      'Notice sum(D) is constant; total reward = sum(D) - sum(completion_times), minimized by Shortest Job First!',
    ],
    prerequisites: ['oa-readiness', 'greedy'],
    hints: [
      'Rewrite sum(D_i - f_i) = sum(D_i) - sum(f_i)!',
      'By exchange argument, sorting tasks ascending by duration d minimizes sum(f_i) cleanly in O(n log n).',
    ],
    pattern: 'Stdio Parsing + Exchange-Argument Proof',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Sort durations and sum in 64-bit integers.',
    },
    solution: {
      python:
        'import sys\nd = sys.stdin.read().split()\nn = int(d[0]) if d else 0\ndur = []; sumD = 0\nfor i in range(n):\n    dur.append(int(d[1 + 2*i])); sumD += int(d[2 + 2*i])\ndur.sort(); cur = 0; sumF = 0\nfor x in dur: cur += x; sumF += cur\nprint(sumD - sumF)',
      javascript:
        'const fs = require("fs");\nconst d = fs.readFileSync(0, "utf8").trim().split(/\\s+/).filter(Boolean);\nconst n = d.length ? Number(d[0]) : 0;\nconst dur = []; let sumD = 0;\nfor (let i = 0; i < n; i++) { dur.push(Number(d[1 + 2*i])); sumD += Number(d[2 + 2*i]); }\ndur.sort((a, b) => a - b);\nlet cur = 0, sumF = 0;\nfor (const x of dur) { cur += x; sumF += cur; }\nconsole.log(sumD - sumF);',
      cpp: '#include <algorithm>\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n; if (!(cin >> n)) return 0;\n    vector<long long> dur(n);\n    long long sumD = 0;\n    for (int i = 0; i < n; i++) { long long dead; cin >> dur[i] >> dead; sumD += dead; }\n    sort(dur.begin(), dur.end());\n    long long cur = 0, sumF = 0;\n    for (long long x : dur) { cur += x; sumF += cur; }\n    cout << (sumD - sumF) << "\\n";\n    return 0;\n}',
    },
  }),
];
