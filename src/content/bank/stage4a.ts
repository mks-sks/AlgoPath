import type { Problem } from '@/lib/types';
import { fnProblem } from './builder';

export const stage4aProblems: Problem[] = [
  // ======================== TWO POINTERS (6 + 1 legacy = 7) ========================
  fnProblem({
    id: 'tp-sorted-squares',
    title: 'Squares of a Sorted Array',
    topicId: 'two-pointers',
    difficulty: 'Easy',
    description:
      'Given a non-decreasing array nums (possibly containing negative integers), return an array of the squares of each number sorted in non-decreasing order in O(n) time.',
    input: 'Sorted integer array nums.',
    output: '64-bit sorted squared values.',
    constraints: ['0 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    examples: [
      {
        input: '{"nums":[-4,-1,0,3,10]}',
        output: '[0,1,9,16,100]',
        explanation: 'Largest magnitudes sit at ends (-4, 10).',
      },
      {
        input: '{"nums":[-7,-3,2,3,11]}',
        output: '[4,9,9,49,121]',
        explanation: 'Equal squares placed cleanly.',
      },
    ],
    edgeCases: ['All negative values', 'Empty array'],
    signature: {
      method: 'sortedSquares',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'long[]',
    },
    prerequisites: ['two-pointers'],
    hints: [
      'Compare |nums[l]| vs |nums[r]| from outermost pointers inward.',
      'Write larger square at the back of the output array.',
    ],
    pattern: 'Outward-to-Inward Two Pointers',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Merges negative and non-negative squares in one pass.',
    },
    solution: {
      python:
        'class Solution:\n    def sortedSquares(self, nums: list[int]) -> list[int]:\n        n = len(nums)\n        out = [0] * n\n        l, r = 0, n - 1\n        for i in range(n - 1, -1, -1):\n            if abs(nums[l]) > abs(nums[r]): out[i] = nums[l] * nums[l]; l += 1\n            else: out[i] = nums[r] * nums[r]; r -= 1\n        return out',
      javascript:
        'function sortedSquares(nums) {\n  const n = nums.length, out = new Array(n);\n  let l = 0, r = n - 1;\n  for (let i = n - 1; i >= 0; i--) {\n    if (Math.abs(nums[l]) > Math.abs(nums[r])) { out[i] = nums[l] * nums[l]; l++; }\n    else { out[i] = nums[r] * nums[r]; r--; }\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<long long> sortedSquares(vector<int>& nums) {\n        int n = (int)nums.size(), l = 0, r = n - 1;\n        vector<long long> out(n);\n        for (int i = n - 1; i >= 0; i--) {\n            if (llabs(nums[l]) > llabs(nums[r])) { out[i] = 1LL * nums[l] * nums[l]; l++; }\n            else { out[i] = 1LL * nums[r] * nums[r]; r--; }\n        }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'tp-container-water',
    title: 'Container With Most Water',
    topicId: 'two-pointers',
    difficulty: 'Medium',
    description:
      'Given bar heights height, find two lines i < j that form the container holding the maximum water: (j - i) * min(height[i], height[j]).',
    input: 'Non-negative integer array height.',
    output: '64-bit maximum water area.',
    constraints: ['0 <= height.length <= 10^5'],
    examples: [
      {
        input: '{"height":[1,8,6,2,5,4,8,3,7]}',
        output: '49',
        explanation: 'Lines at indices 1 (8) and 8 (7): 7 * 7 = 49.',
      },
      { input: '{"height":[1,1]}', output: '1', explanation: 'Width 1 * height 1.' },
    ],
    edgeCases: ['Fewer than 2 bars returns 0', 'Tied endpoint heights'],
    signature: {
      method: 'maxWaterArea',
      params: [{ name: 'height', type: 'int[]' }],
      returnType: 'long',
    },
    prerequisites: ['two-pointers'],
    hints: [
      'Start at widest interval [0, n-1].',
      'Always move the shorter wall inward because keeping it while narrowing width can never improve area.',
    ],
    pattern: 'Opposite-End Greedy Shrinking',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Moves one wall inward each step.' },
    solution: {
      python:
        'class Solution:\n    def maxWaterArea(self, height: list[int]) -> int:\n        l, r, best = 0, len(height) - 1, 0\n        while l < r:\n            h = min(height[l], height[r])\n            best = max(best, (r - l) * h)\n            if height[l] < height[r]: l += 1\n            else: r -= 1\n        return best',
      javascript:
        'function maxWaterArea(height) {\n  let l = 0, r = height.length - 1, best = 0;\n  while (l < r) {\n    best = Math.max(best, (r - l) * Math.min(height[l], height[r]));\n    if (height[l] < height[r]) l++; else r--;\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    long long maxWaterArea(vector<int>& height) {\n        int l = 0, r = (int)height.size() - 1;\n        long long best = 0;\n        while (l < r) {\n            best = max(best, 1LL * (r - l) * min(height[l], height[r]));\n            if (height[l] < height[r]) l++; else r--;\n        }\n        return best;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'tp-remove-dup-sorted',
    title: 'Compress Sorted Duplicates In-Place',
    topicId: 'two-pointers',
    difficulty: 'Easy',
    description:
      'Given sorted non-decreasing array nums, keep at most two copies of each distinct element at the front in-place, returning the kept elements slice.',
    input: 'Sorted array nums.',
    output: 'Array containing at most two duplicates of each number.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[1,1,1,2,2,3]}',
        output: '[1,1,2,2,3]',
        explanation: 'Third 1 dropped cleanly.',
      },
      {
        input: '{"nums":[0,0,1,1,1,1,2,3,3]}',
        output: '[0,0,1,1,2,3,3]',
        explanation: 'At most 2 of any number kept.',
      },
    ],
    edgeCases: ['Length <= 2 returned intact', 'Empty array'],
    signature: {
      method: 'keepAtMostTwo',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[]',
    },
    prerequisites: ['two-pointers'],
    hints: ['Write index w compares incoming x against nums[w - 2] (when w >= 2).'],
    pattern: 'Slow-Fast Write Pointer Invariant',
    complexity: { time: 'O(n)', space: 'O(1) extra', explanation: 'Single linear pass.' },
    solution: {
      python:
        'class Solution:\n    def keepAtMostTwo(self, nums: list[int]) -> list[int]:\n        w = 0\n        for x in nums:\n            if w < 2 or x != nums[w - 2]:\n                nums[w] = x; w += 1\n        return nums[:w]',
      javascript:
        'function keepAtMostTwo(nums) {\n  let w = 0;\n  for (const x of nums) if (w < 2 || x !== nums[w - 2]) nums[w++] = x;\n  return nums.slice(0, w);\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> keepAtMostTwo(vector<int>& nums) {\n        int w = 0;\n        for (int x : nums) if (w < 2 || x != nums[w - 2]) nums[w++] = x;\n        nums.resize(w);\n        return nums;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'tp-three-sum-unique',
    title: 'Unique Triplets Summing to Zero',
    topicId: 'two-pointers',
    difficulty: 'Medium',
    description:
      'Find all distinct triplets [a, b, c] from nums (a <= b <= c) such that a + b + c == 0, returned sorted lexicographically with no duplicate triplets.',
    input: 'Integer array nums.',
    output: 'Sorted 2D array of unique zero-sum triplets.',
    constraints: ['0 <= nums.length <= 3000'],
    examples: [
      {
        input: '{"nums":[-1,0,1,2,-1,-4]}',
        output: '[[-1,-1,2],[-1,0,1]]',
        explanation: 'Duplicates skipped after matching.',
      },
      { input: '{"nums":[0,1,1]}', output: '[]', explanation: 'No zero sum.' },
    ],
    edgeCases: ['Multiple duplicate values', 'All zeros [0,0,0,0] produces single [0,0,0]'],
    signature: {
      method: 'threeSum',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[][]',
    },
    prerequisites: ['two-pointers', 'sorting'],
    hints: [
      'Sort nums first.',
      'Fix i (skipping nums[i] == nums[i-1]) and run sorted 2-sum with l, r advancing past duplicates.',
    ],
    pattern: 'Sort + Anchored Two Pointers',
    complexity: {
      time: 'O(n^2)',
      space: 'O(1) extra',
      explanation: 'Outer anchor + linear inner pointer sweep.',
    },
    solution: {
      python:
        'class Solution:\n    def threeSum(self, nums: list[int]) -> list[list[int]]:\n        nums.sort()\n        res, n = [], len(nums)\n        for i in range(n - 2):\n            if i > 0 and nums[i] == nums[i - 1]: continue\n            l, r = i + 1, n - 1\n            while l < r:\n                s = nums[i] + nums[l] + nums[r]\n                if s < 0: l += 1\n                elif s > 0: r -= 1\n                else:\n                    res.append([nums[i], nums[l], nums[r]])\n                    while l < r and nums[l] == nums[l + 1]: l += 1\n                    while l < r and nums[r] == nums[r - 1]: r -= 1\n                    l += 1; r -= 1\n        return res',
      javascript:
        'function threeSum(nums) {\n  nums = [...nums].sort((a, b) => a - b);\n  const res = [], n = nums.length;\n  for (let i = 0; i < n - 2; i++) {\n    if (i > 0 && nums[i] === nums[i - 1]) continue;\n    let l = i + 1, r = n - 1;\n    while (l < r) {\n      const s = nums[i] + nums[l] + nums[r];\n      if (s < 0) l++; else if (s > 0) r--;\n      else {\n        res.push([nums[i], nums[l], nums[r]]);\n        while (l < r && nums[l] === nums[l + 1]) l++;\n        while (l < r && nums[r] === nums[r - 1]) r--;\n        l++; r--;\n      }\n    }\n  }\n  return res;\n}',
      cpp: 'class Solution {\npublic:\n    vector<vector<int>> threeSum(vector<int>& nums) {\n        sort(nums.begin(), nums.end());\n        vector<vector<int>> res;\n        int n = (int)nums.size();\n        for (int i = 0; i < n - 2; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;\n            int l = i + 1, r = n - 1;\n            while (l < r) {\n                long long s = 0LL + nums[i] + nums[l] + nums[r];\n                if (s < 0) l++; else if (s > 0) r--;\n                else {\n                    res.push_back({nums[i], nums[l], nums[r]});\n                    while (l < r && nums[l] == nums[l + 1]) l++;\n                    while (l < r && nums[r] == nums[r - 1]) r--;\n                    l++; r--;\n                }\n            }\n        }\n        return res;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'tp-rescue-boats',
    title: 'Minimum Rescue Boats (Weight Limit)',
    topicId: 'two-pointers',
    difficulty: 'Medium',
    description:
      'Each boat holds at most TWO people with combined weight <= limit. Given weights people, return the minimum number of boats needed to carry everyone.',
    input: 'Positive array people and positive integer limit >= max(people).',
    output: 'Minimum boat count.',
    constraints: ['0 <= people.length <= 10^5'],
    examples: [
      {
        input: '{"people":[3,2,2,1],"limit":3}',
        output: '3',
        explanation: '(3), (2), (2+1) -> 3 boats.',
      },
      { input: '{"people":[3,5,3,4],"limit":5}', output: '4', explanation: 'No two fit together.' },
    ],
    edgeCases: ['Empty list returns 0', 'Exact capacity pairing lightest + heaviest'],
    signature: {
      method: 'minRescueBoats',
      params: [
        { name: 'people', type: 'int[]' },
        { name: 'limit', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['two-pointers'],
    hints: [
      'Sort weights ascending; pair heaviest r with lightest l whenever people[l] + people[r] <= limit.',
    ],
    pattern: 'Heavy-Light Greedy Pairing',
    complexity: {
      time: 'O(n log n)',
      space: 'O(1) extra',
      explanation: 'Sorting + linear pairing pass.',
    },
    solution: {
      python:
        'class Solution:\n    def minRescueBoats(self, people: list[int], limit: int) -> int:\n        p = sorted(people)\n        l, r, boats = 0, len(p) - 1, 0\n        while l <= r:\n            if p[l] + p[r] <= limit: l += 1\n            r -= 1; boats += 1\n        return boats',
      javascript:
        'function minRescueBoats(people, limit) {\n  const p = [...people].sort((a, b) => a - b);\n  let l = 0, r = p.length - 1, boats = 0;\n  while (l <= r) { if (p[l] + p[r] <= limit) l++; r--; boats++; }\n  return boats;\n}',
      cpp: 'class Solution {\npublic:\n    int minRescueBoats(vector<int>& people, int limit) {\n        sort(people.begin(), people.end());\n        int l = 0, r = (int)people.size() - 1, boats = 0;\n        while (l <= r) { if (people[l] + people[r] <= limit) l++; r--; boats++; }\n        return boats;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-two-pointers-closest-triple',
    title: 'Boss: Triplet Sum Closest to Target',
    topicId: 'two-pointers',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Given integer array nums (length >= 3) and target, find three distinct indices whose sum is closest to target. If two sums tie in absolute distance, pick the smaller sum.',
    input: 'Array nums and integer target.',
    output: '64-bit closest triplet sum.',
    constraints: ['3 <= nums.length <= 3000'],
    examples: [
      {
        input: '{"nums":[-1,2,1,-4],"target":1}',
        output: '2',
        explanation: '-1 + 2 + 1 = 2 has distance 1.',
      },
      { input: '{"nums":[0,1,2],"target":0}', output: '3', explanation: 'Only triplet sum.' },
    ],
    edgeCases: [
      'Tie in absolute distance prefers smaller sum',
      'Exact target match terminates early',
    ],
    signature: {
      method: 'threeSumClosest',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'long',
    },
    prerequisites: ['two-pointers', 'sorting'],
    hints: [
      'Sort nums, anchor i, and sweep l, r toward target.',
      'Update best whenever |sum - target| < |best - target|, or tied with sum < best.',
    ],
    pattern: 'Sorted 3-Pointer Optimization',
    complexity: {
      time: 'O(n^2)',
      space: 'O(1) extra',
      explanation: 'Quadratic pointer convergence.',
    },
    solution: {
      python:
        'class Solution:\n    def threeSumClosest(self, nums: list[int], target: int) -> int:\n        nums.sort()\n        best = nums[0] + nums[1] + nums[2]\n        for i in range(len(nums) - 2):\n            l, r = i + 1, len(nums) - 1\n            while l < r:\n                s = nums[i] + nums[l] + nums[r]\n                if abs(s - target) < abs(best - target) or (abs(s - target) == abs(best - target) and s < best):\n                    best = s\n                if s == target: return target\n                if s < target: l += 1\n                else: r -= 1\n        return best',
      javascript:
        'function threeSumClosest(nums, target) {\n  nums = [...nums].sort((a, b) => a - b);\n  let best = nums[0] + nums[1] + nums[2];\n  for (let i = 0; i < nums.length - 2; i++) {\n    let l = i + 1, r = nums.length - 1;\n    while (l < r) {\n      const s = nums[i] + nums[l] + nums[r];\n      const dS = Math.abs(s - target), dB = Math.abs(best - target);\n      if (dS < dB || (dS === dB && s < best)) best = s;\n      if (s === target) return target;\n      if (s < target) l++; else r--;\n    }\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    long long threeSumClosest(vector<int>& nums, int target) {\n        sort(nums.begin(), nums.end());\n        long long best = 0LL + nums[0] + nums[1] + nums[2];\n        for (int i = 0; i < (int)nums.size() - 2; i++) {\n            int l = i + 1, r = (int)nums.size() - 1;\n            while (l < r) {\n                long long s = 0LL + nums[i] + nums[l] + nums[r];\n                long long ds = llabs(s - target), db = llabs(best - target);\n                if (ds < db || (ds == db && s < best)) best = s;\n                if (s == target) return target;\n                if (s < target) l++; else r--;\n            }\n        }\n        return best;\n    }\n};',
    },
  }),

  // ======================== SLIDING WINDOW (6 + 1 legacy = 7) ========================
  fnProblem({
    id: 'sw-longest-unique-substr',
    title: 'Longest Substring Without Repeating Characters',
    topicId: 'sliding-window',
    difficulty: 'Medium',
    description:
      'Return the length of the longest substring of s that contains zero duplicate characters.',
    input: 'ASCII string s.',
    output: 'Maximum unique substring length.',
    constraints: ['0 <= s.length <= 10^5'],
    examples: [
      { input: '{"s":"abcabcbb"}', output: '3', explanation: '"abc" has length 3.' },
      { input: '{"s":"bbbbb"}', output: '1', explanation: '"b" only.' },
    ],
    edgeCases: ['Empty string returns 0', 'Space and symbol characters in ASCII'],
    signature: {
      method: 'lengthOfLongestSubstring',
      params: [{ name: 's', type: 'string' }],
      returnType: 'int',
    },
    prerequisites: ['sliding-window'],
    hints: [
      'Store last seen index per character.',
      'Jump left = max(left, last[ch] + 1) when ch repeats inside current window.',
    ],
    pattern: 'Variable Shrinkable Window + Last-Seen Table',
    complexity: {
      time: 'O(n)',
      space: 'O(1) ASCII',
      explanation: 'Single pass advancing right boundary and jumping left.',
    },
    solution: {
      python:
        'class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        last = {}\n        l = best = 0\n        for r, ch in enumerate(s):\n            if ch in last and last[ch] >= l: l = last[ch] + 1\n            last[ch] = r\n            best = max(best, r - l + 1)\n        return best',
      javascript:
        'function lengthOfLongestSubstring(s) {\n  const last = new Map();\n  let l = 0, best = 0;\n  for (let r = 0; r < s.length; r++) {\n    const ch = s[r];\n    if (last.has(ch) && last.get(ch) >= l) l = last.get(ch) + 1;\n    last.set(ch, r);\n    if (r - l + 1 > best) best = r - l + 1;\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        int last[256];\n        fill(begin(last), end(last), -1);\n        int l = 0, best = 0;\n        for (int r = 0; r < (int)s.size(); r++) {\n            unsigned char c = s[r];\n            if (last[c] >= l) l = last[c] + 1;\n            last[c] = r;\n            best = max(best, r - l + 1);\n        }\n        return best;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'sw-min-subarray-target',
    title: 'Smallest Subarray Meeting Target Sum',
    topicId: 'sliding-window',
    difficulty: 'Medium',
    description:
      'Given positive integers nums and positive target, return the minimal length of a contiguous subarray whose sum >= target, or 0 if none qualifies.',
    input: 'Positive array nums and positive integer target.',
    output: 'Minimum length or 0.',
    constraints: ['0 <= nums.length <= 10^5', '1 <= nums[i], target <= 10^9'],
    examples: [
      {
        input: '{"nums":[2,3,1,2,4,3],"target":7}',
        output: '2',
        explanation: '[4,3] has length 2.',
      },
      { input: '{"nums":[1,1,1,1],"target":11}', output: '0', explanation: 'Total sum < target.' },
    ],
    edgeCases: ['No qualifying subarray returns 0', 'Single element >= target returns 1'],
    signature: {
      method: 'minSubArrayLen',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['sliding-window'],
    hints: [
      'Because all numbers are positive, adding grows sum and removing shrinks sum monotonically.',
      'While sum >= target, record r - l + 1 and advance l++.',
    ],
    pattern: 'Shrink-While-Valid Sliding Window',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Both l and r move at most n times.' },
    solution: {
      python:
        'class Solution:\n    def minSubArrayLen(self, nums: list[int], target: int) -> int:\n        l = 0; s = 0; best = len(nums) + 1\n        for r, x in enumerate(nums):\n            s += x\n            while s >= target:\n                best = min(best, r - l + 1)\n                s -= nums[l]; l += 1\n        return 0 if best > len(nums) else best',
      javascript:
        'function minSubArrayLen(nums, target) {\n  let l = 0, s = 0, best = nums.length + 1;\n  for (let r = 0; r < nums.length; r++) {\n    s += nums[r];\n    while (s >= target) { best = Math.min(best, r - l + 1); s -= nums[l++]; }\n  }\n  return best > nums.length ? 0 : best;\n}',
      cpp: 'class Solution {\npublic:\n    int minSubArrayLen(vector<int>& nums, int target) {\n        int l = 0, n = (int)nums.size(), best = n + 1;\n        long long s = 0;\n        for (int r = 0; r < n; r++) {\n            s += nums[r];\n            while (s >= target) { best = min(best, r - l + 1); s -= nums[l++]; }\n        }\n        return best > n ? 0 : best;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'sw-char-replacement',
    title: 'Longest Repeating Character With K Replacements',
    topicId: 'sliding-window',
    difficulty: 'Medium',
    description:
      'Given uppercase string s and integer k, you can change at most k characters to any uppercase letter. Return the longest substring containing all identical letters.',
    input: 'Uppercase string s and non-negative integer k.',
    output: 'Maximum length achievable.',
    constraints: ['0 <= s.length <= 10^5'],
    examples: [
      {
        input: '{"s":"AABABBA","k":1}',
        output: '4',
        explanation: 'Replace A or B to form AAAA or BBBB length 4.',
      },
      { input: '{"s":"ABAB","k":2}', output: '4', explanation: 'Convert all to AAAA.' },
    ],
    edgeCases: [
      'k == 0',
      'Window only needs to stay maxFreq + k without shrinking maxFreq explicitly',
    ],
    signature: {
      method: 'characterReplacement',
      params: [
        { name: 's', type: 'string' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['sliding-window'],
    hints: ['Window [l..r] is valid if (r - l + 1) - maxFreq <= k.'],
    pattern: 'Frequency-Capped Non-Shrinking Window',
    complexity: {
      time: 'O(n)',
      space: 'O(1) bounded alphabet',
      explanation: 'Window never shrinks below best length seen.',
    },
    solution: {
      python:
        'class Solution:\n    def characterReplacement(self, s: str, k: int) -> int:\n        cnt = [0] * 26\n        l = maxf = best = 0\n        for r, ch in enumerate(s):\n            idx = ord(ch) - 65\n            cnt[idx] += 1\n            if cnt[idx] > maxf: maxf = cnt[idx]\n            if r - l + 1 - maxf > k:\n                cnt[ord(s[l]) - 65] -= 1; l += 1\n            best = max(best, r - l + 1)\n        return best',
      javascript:
        'function characterReplacement(s, k) {\n  const cnt = new Int32Array(26);\n  let l = 0, maxf = 0, best = 0;\n  for (let r = 0; r < s.length; r++) {\n    const idx = s.charCodeAt(r) - 65;\n    maxf = Math.max(maxf, ++cnt[idx]);\n    if (r - l + 1 - maxf > k) cnt[s.charCodeAt(l++) - 65]--;\n    best = Math.max(best, r - l + 1);\n  }\n  return best;\n}',
      cpp: "class Solution {\npublic:\n    int characterReplacement(string s, int k) {\n        int cnt[26] = {}, l = 0, maxf = 0, best = 0;\n        for (int r = 0; r < (int)s.size(); r++) {\n            maxf = max(maxf, ++cnt[s[r] - 'A']);\n            if (r - l + 1 - maxf > k) cnt[s[l++] - 'A']--;\n            best = max(best, r - l + 1);\n        }\n        return best;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'sw-k-distinct-subarrays',
    title: 'At Most K Distinct Integers Longest Window',
    topicId: 'sliding-window',
    difficulty: 'Easy',
    description:
      'Find the length of the longest contiguous subarray of items containing at most k distinct integer types.',
    input: 'Integer array items and integer k >= 0.',
    output: 'Maximum window length.',
    constraints: ['0 <= items.length <= 10^5', '0 <= k <= 10^5'],
    examples: [
      {
        input: '{"items":[1,2,1,2,3],"k":2}',
        output: '4',
        explanation: '[1,2,1,2] has only 2 distinct values.',
      },
      { input: '{"items":[1,2,3],"k":0}', output: '0', explanation: 'Zero types allowed gives 0.' },
    ],
    edgeCases: ['k == 0 returns 0', 'Empty list returns 0'],
    signature: {
      method: 'longestAtMostKDistinct',
      params: [
        { name: 'items', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['sliding-window'],
    hints: ['Track active map size; shrink left whenever distinct count > k.'],
    pattern: 'Distinct-Count Sliding Window',
    complexity: {
      time: 'O(n)',
      space: 'O(k)',
      explanation: 'Hash map holds at most k + 1 entries.',
    },
    solution: {
      python:
        'class Solution:\n    def longestAtMostKDistinct(self, items: list[int], k: int) -> int:\n        cnt = {}; l = best = 0\n        for r, x in enumerate(items):\n            cnt[x] = cnt.get(x, 0) + 1\n            while len(cnt) > k:\n                y = items[l]; cnt[y] -= 1\n                if cnt[y] == 0: del cnt[y]\n                l += 1\n            best = max(best, r - l + 1)\n        return best',
      javascript:
        'function longestAtMostKDistinct(items, k) {\n  const cnt = new Map(); let l = 0, best = 0;\n  for (let r = 0; r < items.length; r++) {\n    cnt.set(items[r], (cnt.get(items[r]) || 0) + 1);\n    while (cnt.size > k) {\n      const y = items[l++], v = cnt.get(y) - 1;\n      if (v === 0) cnt.delete(y); else cnt.set(y, v);\n    }\n    if (r - l + 1 > best) best = r - l + 1;\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    int longestAtMostKDistinct(vector<int>& items, int k) {\n        unordered_map<int, int> cnt;\n        int l = 0, best = 0;\n        for (int r = 0; r < (int)items.size(); r++) {\n            cnt[items[r]]++;\n            while ((int)cnt.size() > k) {\n                int y = items[l++];\n                if (--cnt[y] == 0) cnt.erase(y);\n            }\n            best = max(best, r - l + 1);\n        }\n        return best;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-sw-min-window-sub',
    title: 'Boss: Minimum Window Covering Required Multiset',
    topicId: 'sliding-window',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Given strings s and t, return the shortest contiguous substring of s that contains every character of t including multiplicity. If tied on length, return the leftmost one; if impossible, return "".',
    input: 'Strings s and t.',
    output: 'Minimum covering substring or "".',
    constraints: ['0 <= s.length <= 10^5', '1 <= t.length <= 10^4'],
    examples: [
      {
        input: '{"s":"ADOBECODEBANC","t":"ABC"}',
        output: '"BANC"',
        explanation: 'Contains A, B, C in 4 characters.',
      },
      { input: '{"s":"a","t":"aa"}', output: '""', explanation: 'Cannot cover two a characters.' },
    ],
    edgeCases: ['Duplicate chars in target t', 't empty or absent characters'],
    signature: {
      method: 'minWindowSubstring',
      params: [
        { name: 's', type: 'string' },
        { name: 't', type: 'string' },
      ],
      returnType: 'string',
    },
    prerequisites: ['sliding-window'],
    hints: [
      'Track need[c] and remaining missing count.',
      'Expand r until remaining == 0, then shrink l greedily recording smallest span.',
    ],
    pattern: 'Shrink-to-Minimal Coverage Window',
    complexity: {
      time: 'O(|s| + |t|)',
      space: 'O(1) ASCII',
      explanation: 'Each pointer sweeps s at most once.',
    },
    solution: {
      python:
        'class Solution:\n    def minWindowSubstring(self, s: str, t: str) -> str:\n        if not t or len(s) < len(t): return ""\n        need = Counter(t); missing = len(t)\n        l = start = 0; best = len(s) + 1\n        for r, ch in enumerate(s):\n            if need[ch] > 0: missing -= 1\n            need[ch] -= 1\n            while missing == 0:\n                if r - l + 1 < best: best = r - l + 1; start = l\n                need[s[l]] += 1\n                if need[s[l]] > 0: missing += 1\n                l += 1\n        return "" if best > len(s) else s[start:start + best]',
      javascript:
        'function minWindowSubstring(s, t) {\n  if (!t.length || s.length < t.length) return "";\n  const need = new Int32Array(256);\n  for (let i = 0; i < t.length; i++) need[t.charCodeAt(i)]++;\n  let missing = t.length, l = 0, start = 0, best = s.length + 1;\n  for (let r = 0; r < s.length; r++) {\n    const c = s.charCodeAt(r);\n    if (need[c] > 0) missing--;\n    need[c]--;\n    while (missing === 0) {\n      if (r - l + 1 < best) { best = r - l + 1; start = l; }\n      const lc = s.charCodeAt(l++);\n      need[lc]++;\n      if (need[lc] > 0) missing++;\n    }\n  }\n  return best > s.length ? "" : s.slice(start, start + best);\n}',
      cpp: 'class Solution {\npublic:\n    string minWindowSubstring(string s, string t) {\n        if (t.empty() || s.size() < t.size()) return "";\n        int need[256] = {};\n        for (unsigned char c : t) need[c]++;\n        int missing = (int)t.size(), l = 0, start = 0, best = (int)s.size() + 1;\n        for (int r = 0; r < (int)s.size(); r++) {\n            unsigned char c = s[r];\n            if (need[c] > 0) missing--;\n            need[c]--;\n            while (missing == 0) {\n                if (r - l + 1 < best) { best = r - l + 1; start = l; }\n                unsigned char lc = s[l++];\n                if (++need[lc] > 0) missing++;\n            }\n        }\n        return best > (int)s.size() ? "" : s.substr(start, best);\n    }\n};',
    },
  }),

  // ======================== PREFIX SUMS (6 + 1 legacy = 7) ========================
  fnProblem({
    id: 'ps-pivot-index',
    title: 'Equilibrium Pivot Index',
    topicId: 'prefix-sums',
    difficulty: 'Easy',
    description:
      'Find the smallest index i where the sum strictly to the left of i equals the sum strictly to the right of i, or return -1 if none exists.',
    input: 'Integer array nums.',
    output: 'Earliest pivot index or -1.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[1,7,3,6,5,6]}',
        output: '3',
        explanation: 'Left [1,7,3] sums to 11; right [5,6] sums to 11.',
      },
      {
        input: '{"nums":[2,1,-1]}',
        output: '0',
        explanation: 'Left sum 0 == right sum 1 + (-1) = 0.',
      },
    ],
    edgeCases: ['Pivot at index 0 or n - 1', 'Negative integers', 'Empty array'],
    signature: {
      method: 'pivotIndex',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['prefix-sums'],
    hints: ['Total sum minus left minus nums[i] equals right sum.'],
    pattern: 'Total-Minus-Left Balance',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'No separate prefix array needed.' },
    solution: {
      python:
        'class Solution:\n    def pivotIndex(self, nums: list[int]) -> int:\n        total, left = sum(nums), 0\n        for i, x in enumerate(nums):\n            if left == total - left - x: return i\n            left += x\n        return -1',
      javascript:
        'function pivotIndex(nums) {\n  const total = nums.reduce((a, b) => a + b, 0);\n  let left = 0;\n  for (let i = 0; i < nums.length; i++) {\n    if (left === total - left - nums[i]) return i;\n    left += nums[i];\n  }\n  return -1;\n}',
      cpp: 'class Solution {\npublic:\n    int pivotIndex(vector<int>& nums) {\n        long long total = accumulate(nums.begin(), nums.end(), 0LL), left = 0;\n        for (int i = 0; i < (int)nums.size(); i++) {\n            if (left == total - left - nums[i]) return i;\n            left += nums[i];\n        }\n        return -1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'ps-subarray-sum-k',
    title: 'Count Subarrays Summing to K',
    topicId: 'prefix-sums',
    difficulty: 'Medium',
    description:
      'Given integer array nums (including negatives and zeros) and integer k, return the total number of contiguous subarrays summing exactly to k.',
    input: 'Integer array nums and integer k.',
    output: '64-bit subarray count.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      { input: '{"nums":[1,1,1],"k":2}', output: '2', explanation: 'Indices [0..1] and [1..2].' },
      { input: '{"nums":[1,-1,0],"k":0}', output: '3', explanation: '[1,-1], [0], [1,-1,0].' },
    ],
    edgeCases: ['Negatives break sliding-window monotonicity; prefix sum + map works in O(n)!'],
    signature: {
      method: 'subarraySumEqualsK',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'long',
    },
    prerequisites: ['prefix-sums', 'two-sum'],
    hints: [
      'Store frequency of seen prefix sums starting with {0: 1}.',
      'Add freq[cur - k] at each index.',
    ],
    pattern: 'Prefix Sum Difference Hash Map',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Linear scan regardless of negative elements.',
    },
    solution: {
      python:
        'class Solution:\n    def subarraySumEqualsK(self, nums: list[int], k: int) -> int:\n        cnt = {0: 1}\n        cur = ans = 0\n        for x in nums:\n            cur += x\n            ans += cnt.get(cur - k, 0)\n            cnt[cur] = cnt.get(cur, 0) + 1\n        return ans',
      javascript:
        'function subarraySumEqualsK(nums, k) {\n  const cnt = new Map([[0, 1]]);\n  let cur = 0, ans = 0;\n  for (const x of nums) {\n    cur += x;\n    ans += cnt.get(cur - k) || 0;\n    cnt.set(cur, (cnt.get(cur) || 0) + 1);\n  }\n  return ans;\n}',
      cpp: 'class Solution {\npublic:\n    long long subarraySumEqualsK(vector<int>& nums, int k) {\n        unordered_map<long long, long long> cnt;\n        cnt[0] = 1;\n        long long cur = 0, ans = 0;\n        for (int x : nums) {\n            cur += x;\n            auto it = cnt.find(cur - k);\n            if (it != cnt.end()) ans += it->second;\n            cnt[cur]++;\n        }\n        return ans;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'ps-diff-array-updates',
    title: 'Range Addition via Difference Array',
    topicId: 'prefix-sums',
    difficulty: 'Medium',
    description:
      'Start with an integer array of length n filled with zeros. Apply updates [l, r, val] adding val to every index in inclusive [l, r], then return the final array in O(n + q) time.',
    input: 'Integer n and 2D array updates ([l, r, val]).',
    output: 'Final length-n 64-bit array.',
    constraints: ['1 <= n <= 10^5', '0 <= updates.length <= 10^5'],
    examples: [
      {
        input: '{"n":5,"updates":[[1,3,2],[2,4,3],[0,2,-2]]}',
        output: '[-2,0,3,5,3]',
        explanation: 'Difference array adds at l and subtracts at r+1, then prefix sums.',
      },
      { input: '{"n":3,"updates":[]}', output: '[0,0,0]', explanation: 'No updates.' },
    ],
    edgeCases: ['r == n - 1 must not write out-of-bounds diff[n]', 'Negative deltas'],
    signature: {
      method: 'applyRangeUpdates',
      params: [
        { name: 'n', type: 'int' },
        { name: 'updates', type: 'int[][]' },
      ],
      returnType: 'long[]',
    },
    prerequisites: ['prefix-sums'],
    hints: [
      'diff[l] += val; if (r + 1 < n) diff[r + 1] -= val;',
      'Compute running prefix sum across diff.',
    ],
    pattern: 'Offline Difference Array + Prefix Sweep',
    complexity: { time: 'O(n + q)', space: 'O(n)', explanation: 'Constant time per range update.' },
    solution: {
      python:
        'class Solution:\n    def applyRangeUpdates(self, n: int, updates: list[list[int]]) -> list[int]:\n        diff = [0] * n\n        for l, r, v in updates:\n            diff[l] += v\n            if r + 1 < n: diff[r + 1] -= v\n        for i in range(1, n): diff[i] += diff[i - 1]\n        return diff',
      javascript:
        'function applyRangeUpdates(n, updates) {\n  const diff = new Array(n).fill(0);\n  for (const [l, r, v] of updates) { diff[l] += v; if (r + 1 < n) diff[r + 1] -= v; }\n  for (let i = 1; i < n; i++) diff[i] += diff[i - 1];\n  return diff;\n}',
      cpp: 'class Solution {\npublic:\n    vector<long long> applyRangeUpdates(int n, vector<vector<int>>& updates) {\n        vector<long long> diff(n, 0);\n        for (const auto& u : updates) {\n            diff[u[0]] += u[2];\n            if (u[1] + 1 < n) diff[u[1] + 1] -= u[2];\n        }\n        for (int i = 1; i < n; i++) diff[i] += diff[i - 1];\n        return diff;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'ps-2d-range-sum',
    title: '2D Submatrix Rectangle Queries',
    topicId: 'prefix-sums',
    difficulty: 'Medium',
    description:
      'Given an m x n integer matrix grid and queries [r1, c1, r2, c2], answer each inclusive rectangle sum query in O(1) time after O(mn) preprocessing.',
    input: '2D grid and 2D array queries.',
    output: '64-bit sums per query.',
    constraints: ['1 <= m, n <= 300', '0 <= queries.length <= 50,000'],
    examples: [
      {
        input: '{"grid":[[3,0,1],[5,6,3],[1,2,0]],"queries":[[0,0,1,1],[1,1,2,2]]}',
        output: '[14,11]',
        explanation: 'Precomputed inclusion-exclusion prefix matrix.',
      },
      { input: '{"grid":[[5]],"queries":[[0,0,0,0]]}', output: '[5]', explanation: 'Single cell.' },
    ],
    edgeCases: ['Row 0 or Col 0 handled uniformly with (m+1) x (n+1) 1-padded prefix array'],
    signature: {
      method: 'submatrixSums',
      params: [
        { name: 'grid', type: 'int[][]' },
        { name: 'queries', type: 'int[][]' },
      ],
      returnType: 'long[]',
    },
    prerequisites: ['prefix-sums', 'matrices'],
    hints: [
      'Build P of size (m+1) x (n+1): P[r+1][c+1] = grid[r][c] + P[r][c+1] + P[r+1][c] - P[r][c].',
    ],
    pattern: '2D Inclusion-Exclusion Prefix Matrix',
    complexity: {
      time: 'O(mn + q)',
      space: 'O(mn)',
      explanation: 'Constant time rectangle evaluation.',
    },
    solution: {
      python:
        'class Solution:\n    def submatrixSums(self, grid: list[list[int]], queries: list[list[int]]) -> list[int]:\n        m, n = len(grid), len(grid[0])\n        p = [[0] * (n + 1) for _ in range(m + 1)]\n        for r in range(m):\n            for c in range(n):\n                p[r + 1][c + 1] = grid[r][c] + p[r][c + 1] + p[r + 1][c] - p[r][c]\n        return [p[r2 + 1][c2 + 1] - p[r1][c2 + 1] - p[r2 + 1][c1] + p[r1][c1] for r1, c1, r2, c2 in queries]',
      javascript:
        'function submatrixSums(grid, queries) {\n  const m = grid.length, n = grid[0].length;\n  const p = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));\n  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++)\n    p[r + 1][c + 1] = grid[r][c] + p[r][c + 1] + p[r + 1][c] - p[r][c];\n  return queries.map(([r1, c1, r2, c2]) => p[r2 + 1][c2 + 1] - p[r1][c2 + 1] - p[r2 + 1][c1] + p[r1][c1]);\n}',
      cpp: 'class Solution {\npublic:\n    vector<long long> submatrixSums(vector<vector<int>>& grid, vector<vector<int>>& queries) {\n        int m = (int)grid.size(), n = (int)grid[0].size();\n        vector<vector<long long>> p(m + 1, vector<long long>(n + 1, 0));\n        for (int r = 0; r < m; r++)\n            for (int c = 0; c < n; c++)\n                p[r + 1][c + 1] = grid[r][c] + p[r][c + 1] + p[r + 1][c] - p[r][c];\n        vector<long long> out;\n        out.reserve(queries.size());\n        for (const auto& q : queries) {\n            int r1 = q[0], c1 = q[1], r2 = q[2], c2 = q[3];\n            out.push_back(p[r2 + 1][c2 + 1] - p[r1][c2 + 1] - p[r2 + 1][c1] + p[r1][c1]);\n        }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-ps-contiguous-binary',
    title: 'Boss: Longest Balanced 0-1 Subarray',
    topicId: 'prefix-sums',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Given a binary array bits containing only 0 and 1, find the maximum length of a contiguous subarray containing an equal number of 0s and 1s.',
    input: 'Binary integer array bits.',
    output: 'Maximum balanced subarray length.',
    constraints: ['0 <= bits.length <= 10^5'],
    examples: [
      {
        input: '{"bits":[0,1,0,0,1,1,0]}',
        output: '6',
        explanation: 'Subarray [0,1,0,0,1,1] has three 0s and three 1s.',
      },
      { input: '{"bits":[0,0,0]}', output: '0', explanation: 'Cannot balance without 1s.' },
    ],
    edgeCases: [
      'Empty or single-element array -> 0',
      'Transform 0 to -1 and track earliest prefix sum index',
    ],
    signature: {
      method: 'maxBalancedBinaryLen',
      params: [{ name: 'bits', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['prefix-sums', 'two-sum'],
    hints: [
      'Treat 0 as -1 and 1 as +1 so equal 0s & 1s means subarray sum 0.',
      'Store ONLY the FIRST index where each running balance occurs; seed balance 0 at index -1.',
    ],
    pattern: 'Signed Balance Transform + Earliest Prefix Index',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Single pass recording earliest index per running balance.',
    },
    solution: {
      python:
        'class Solution:\n    def maxBalancedBinaryLen(self, bits: list[int]) -> int:\n        first = {0: -1}\n        bal = best = 0\n        for i, b in enumerate(bits):\n            bal += 1 if b == 1 else -1\n            if bal in first: best = max(best, i - first[bal])\n            else: first[bal] = i\n        return best',
      javascript:
        'function maxBalancedBinaryLen(bits) {\n  const first = new Map([[0, -1]]);\n  let bal = 0, best = 0;\n  for (let i = 0; i < bits.length; i++) {\n    bal += bits[i] === 1 ? 1 : -1;\n    if (first.has(bal)) best = Math.max(best, i - first.get(bal));\n    else first.set(bal, i);\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    int maxBalancedBinaryLen(vector<int>& bits) {\n        unordered_map<int, int> first;\n        first[0] = -1;\n        int bal = 0, best = 0;\n        for (int i = 0; i < (int)bits.size(); i++) {\n            bal += (bits[i] == 1 ? 1 : -1);\n            auto it = first.find(bal);\n            if (it != first.end()) best = max(best, i - it->second);\n            else first[bal] = i;\n        }\n        return best;\n    }\n};',
    },
  }),
];
