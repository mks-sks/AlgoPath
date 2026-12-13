import type { Problem } from '@/lib/types';
import { fnProblem, stdioProblem } from './builder';

export const expansion2Problems: Problem[] = [
  fnProblem({
    id: 'lsearch-check-rotated-sorted',
    title: 'Check If Array Is Non-Decreasing & Rotated',
    topicId: 'linear-search',
    difficulty: 'Easy',
    description:
      'Return true if nums was originally non-decreasing and then cyclically rotated any number of steps (including 0).',
    input: 'Integer array nums.',
    output: 'Boolean.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[3,4,5,1,2]}',
        output: 'true',
        explanation: 'Only 1 circular drop (5 -> 1).',
      },
      {
        input: '{"nums":[2,1,3,4]}',
        output: 'false',
        explanation: 'Two circular drops (2->1 and 4->2).',
      },
    ],
    edgeCases: ['Empty or single element -> true', 'Check wrap edge nums[-1] > nums[0] too'],
    signature: {
      method: 'checkRotatedSorted',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'bool',
    },
    prerequisites: ['linear-search'],
    hints: ['Count circular indices i where nums[i] > nums[(i + 1) % n]; valid iff count <= 1.'],
    pattern: 'Circular Descent Count',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Counts adjacent inversions around circle.',
    },
    solution: {
      python:
        'class Solution:\n    def checkRotatedSorted(self, nums: list[int]) -> bool:\n        n = len(nums)\n        return sum(1 for i in range(n) if nums[i] > nums[(i + 1) % n]) <= 1',
      javascript:
        'function checkRotatedSorted(nums) {\n  let drops = 0, n = nums.length;\n  for (let i = 0; i < n; i++) if (nums[i] > nums[(i + 1) % n]) drops++;\n  return drops <= 1;\n}',
      cpp: 'class Solution {\npublic:\n    bool checkRotatedSorted(vector<int>& nums) {\n        int drops = 0, n = (int)nums.size();\n        for (int i = 0; i < n; i++) if (nums[i] > nums[(i + 1) % n]) drops++;\n        return drops <= 1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'lsearch-find-disappeared',
    title: 'Find All Missing Values 1..N In-Place',
    topicId: 'linear-search',
    difficulty: 'Easy',
    description:
      'Given nums of length n containing integers in [1, n], return all integers in [1, n] absent from nums in ascending order using O(1) extra space (excluding output).',
    input: 'Array nums with values 1..n.',
    output: 'Ascending list of missing integers.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[4,3,2,7,8,2,3,1]}',
        output: '[5,6]',
        explanation: '5 and 6 never appeared.',
      },
      { input: '{"nums":[1,1]}', output: '[2]', explanation: '2 is missing.' },
    ],
    edgeCases: ['Empty list returns []', 'Multiple duplicates'],
    signature: {
      method: 'findDisappeared',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[]',
    },
    prerequisites: ['linear-search'],
    hints: ['Negate nums[abs(x) - 1] in pass 1, then collect indices i + 1 where nums[i] > 0!'],
    pattern: 'In-Place Sign Bit Marking',
    complexity: {
      time: 'O(n)',
      space: 'O(1) extra',
      explanation: 'Uses sign bits of existing array elements.',
    },
    solution: {
      python:
        'class Solution:\n    def findDisappeared(self, nums: list[int]) -> list[int]:\n        for x in nums:\n            idx = abs(x) - 1\n            if nums[idx] > 0: nums[idx] = -nums[idx]\n        return [i + 1 for i, v in enumerate(nums) if v > 0]',
      javascript:
        'function findDisappeared(nums) {\n  for (const x of nums) { const idx = Math.abs(x) - 1; if (nums[idx] > 0) nums[idx] = -nums[idx]; }\n  const out = [];\n  for (let i = 0; i < nums.length; i++) if (nums[i] > 0) out.push(i + 1);\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> findDisappeared(vector<int>& nums) {\n        for (int x : nums) { int idx = abs(x) - 1; if (nums[idx] > 0) nums[idx] = -nums[idx]; }\n        vector<int> out;\n        for (int i = 0; i < (int)nums.size(); i++) if (nums[i] > 0) out.push_back(i + 1);\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'sort-largest-number',
    title: 'Form Largest Concatenated Number String',
    topicId: 'sorting',
    difficulty: 'Medium',
    description:
      'Given non-negative integers nums, arrange them to form the largest possible decimal integer string.',
    input: 'Non-negative integer array nums.',
    output: 'Largest concatenated integer string.',
    constraints: ['1 <= nums.length <= 10^4', '0 <= nums[i] <= 10^9'],
    examples: [
      {
        input: '{"nums":[3,30,34,5,9]}',
        output: '"9534330"',
        explanation: 'Compare ab > ba as strings.',
      },
      { input: '{"nums":[0,0]}', output: '"0"', explanation: 'Collapse all-zero results to "0".' },
    ],
    edgeCases: [
      'All zeros ["0","0"] -> "0"',
      'Concatenation comparator a + b > b + a is transitive',
    ],
    signature: {
      method: 'largestConcatNumber',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'string',
    },
    prerequisites: ['sorting'],
    hints: [
      'Convert numbers to strings and sort with comparator (a + b) > (b + a).',
      'Return "0" if strs[0] == "0".',
    ],
    pattern: 'Pairwise String-Concat Comparator',
    complexity: {
      time: 'O(n log n * d)',
      space: 'O(n * d)',
      explanation: 'String comparison sort.',
    },
    solution: {
      python:
        'class Solution:\n    def largestConcatNumber(self, nums: list[int]) -> str:\n        from functools import cmp_to_key\n        s = [str(x) for x in nums]\n        s.sort(key=cmp_to_key(lambda a, b: -1 if a + b > b + a else (1 if a + b < b + a else 0)))\n        return "0" if s[0] == "0" else "".join(s)',
      javascript:
        'function largestConcatNumber(nums) {\n  const s = nums.map(String).sort((a, b) => (b + a).localeCompare(a + b));\n  return s[0] === "0" ? "0" : s.join("");\n}',
      cpp: 'class Solution {\npublic:\n    string largestConcatNumber(vector<int>& nums) {\n        vector<string> s; for (int x : nums) s.push_back(to_string(x));\n        sort(s.begin(), s.end(), [](const string& a, const string& b) { return a + b > b + a; });\n        if (s[0] == "0") return "0";\n        string out; for (const auto& w : s) out += w; return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'sort-h-index',
    title: 'Compute Researcher Citation H-Index',
    topicId: 'sorting',
    difficulty: 'Medium',
    description:
      'Given citation counts citations, return the maximum h such that at least h papers have >= h citations each.',
    input: 'Non-negative array citations.',
    output: 'Integer H-index.',
    constraints: ['0 <= citations.length <= 10^5'],
    examples: [
      {
        input: '{"citations":[3,0,6,1,5]}',
        output: '3',
        explanation: '3 papers (3,5,6) have >= 3 citations.',
      },
      {
        input: '{"citations":[1,3,1]}',
        output: '1',
        explanation: 'Only h=1 satisfies count >= h.',
      },
    ],
    edgeCases: ['All zeros -> 0', 'Bucket/counting sort solves in O(n) too!'],
    signature: {
      method: 'hIndex',
      params: [{ name: 'citations', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['sorting'],
    hints: ['Sort descending; count papers where citations[i] >= i + 1!'],
    pattern: 'Sorted Rank Threshold / Bucket Counting',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Counting buckets capped at n.' },
    solution: {
      python:
        'class Solution:\n    def hIndex(self, citations: list[int]) -> int:\n        c = sorted(citations, reverse=True)\n        h = 0\n        for i, v in enumerate(c):\n            if v >= i + 1: h = i + 1\n            else: break\n        return h',
      javascript:
        'function hIndex(citations) {\n  const c = [...citations].sort((a, b) => b - a);\n  let h = 0;\n  for (let i = 0; i < c.length && c[i] >= i + 1; i++) h = i + 1;\n  return h;\n}',
      cpp: 'class Solution {\npublic:\n    int hIndex(vector<int>& citations) {\n        sort(citations.rbegin(), citations.rend());\n        int h = 0;\n        for (int i = 0; i < (int)citations.size() && citations[i] >= i + 1; i++) h = i + 1;\n        return h;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'sort-car-fleet',
    title: 'Count Distinct Highway Arrival Fleets',
    topicId: 'sorting',
    difficulty: 'Medium',
    description:
      'Cars start at unique positions < target traveling at speeds speed[i]. Faster cars catching up merge into the slower lead car fleet ahead. Return total number of fleets arriving at target.',
    input: 'Integer target and arrays position, speed.',
    output: 'Number of distinct fleets.',
    constraints: ['0 <= position.length <= 10^5'],
    examples: [
      {
        input: '{"target":12,"position":[10,8,0,5,3],"speed":[2,4,1,1,3]}',
        output: '3',
        explanation: '[10,8] merge, [5,3] merge, [0] solo = 3 fleets.',
      },
      {
        input: '{"target":100,"position":[0,2,4],"speed":[4,2,1]}',
        output: '1',
        explanation: 'All merge into lead slowest car at 4.',
      },
    ],
    edgeCases: [
      'Compare times using exact multiplication (d1*s2 > d2*s1) or double',
      'Empty car list -> 0',
    ],
    signature: {
      method: 'carFleetCount',
      params: [
        { name: 'target', type: 'int' },
        { name: 'position', type: 'int[]' },
        { name: 'speed', type: 'int[]' },
      ],
      returnType: 'int',
    },
    prerequisites: ['sorting', 'monotonic-stacks'],
    hints: [
      'Sort cars from closest to target downward.',
      'New car behind lead catches lead iff its time to target <= current lead fleet time; otherwise increment fleets!',
    ],
    pattern: 'Descending Position + Arrival Time Monotone',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Sorting positions dominates linear sweep.',
    },
    solution: {
      python:
        'class Solution:\n    def carFleetCount(self, target: int, position: list[int], speed: list[int]) -> int:\n        cars = sorted(zip(position, speed), reverse=True)\n        fleets, lead = 0, -1.0\n        for p, s in cars:\n            t = (target - p) / s\n            if t > lead: fleets += 1; lead = t\n        return fleets',
      javascript:
        'function carFleetCount(target, position, speed) {\n  const cars = position.map((p, i) => [p, speed[i]]).sort((a, b) => b[0] - a[0]);\n  let fleets = 0, lead = -1;\n  for (const [p, s] of cars) { const t = (target - p) / s; if (t > lead) { fleets++; lead = t; } }\n  return fleets;\n}',
      cpp: 'class Solution {\npublic:\n    int carFleetCount(int target, vector<int>& position, vector<int>& speed) {\n        int n = (int)position.size();\n        vector<pair<int, int>> cars(n);\n        for (int i = 0; i < n; i++) cars[i] = {position[i], speed[i]};\n        sort(cars.rbegin(), cars.rend());\n        int fleets = 0; double lead = -1.0;\n        for (auto [p, s] : cars) { double t = (double)(target - p) / s; if (t > lead) { fleets++; lead = t; } }\n        return fleets;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bsearch-min-rotated',
    title: 'Minimum Element in Rotated Sorted Array',
    topicId: 'binary-search',
    difficulty: 'Medium',
    description:
      'Find the minimum value in a rotated strictly increasing array nums in O(log n) time.',
    input: 'Non-empty distinct rotated sorted array nums.',
    output: 'Minimum integer.',
    constraints: ['1 <= nums.length <= 10^5'],
    examples: [
      { input: '{"nums":[3,4,5,1,2]}', output: '1', explanation: 'Pivot drops to 1.' },
      {
        input: '{"nums":[11,13,15,17]}',
        output: '11',
        explanation: 'Unrotated sorted array returns first element.',
      },
    ],
    edgeCases: ['Already sorted array', 'Single element'],
    signature: {
      method: 'findMinRotated',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['binary-search'],
    hints: [
      'Compare nums[mid] with nums[hi]; if nums[mid] > nums[hi] minimum sits in [mid + 1, hi], else [lo, mid].',
    ],
    pattern: 'Pivot-Halving Against Right Endpoint',
    complexity: {
      time: 'O(log n)',
      space: 'O(1)',
      explanation: 'Narrowing range cleanly to single point.',
    },
    solution: {
      python:
        'class Solution:\n    def findMinRotated(self, nums: list[int]) -> int:\n        lo, hi = 0, len(nums) - 1\n        while lo < hi:\n            mid = (lo + hi) // 2\n            if nums[mid] > nums[hi]: lo = mid + 1\n            else: hi = mid\n        return nums[lo]',
      javascript:
        'function findMinRotated(nums) {\n  let lo = 0, hi = nums.length - 1;\n  while (lo < hi) { const mid = (lo + hi) >> 1; if (nums[mid] > nums[hi]) lo = mid + 1; else hi = mid; }\n  return nums[lo];\n}',
      cpp: 'class Solution {\npublic:\n    int findMinRotated(vector<int>& nums) {\n        int lo = 0, hi = (int)nums.size() - 1;\n        while (lo < hi) { int mid = lo + (hi - lo) / 2; if (nums[mid] > nums[hi]) lo = mid + 1; else hi = mid; }\n        return nums[lo];\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bsearch-single-non-dup',
    title: 'Single Non-Duplicate in Sorted Array',
    topicId: 'binary-search',
    difficulty: 'Medium',
    description:
      'Every value in sorted array nums appears twice consecutively except ONE unique value appearing once. Find it in O(log n) time and O(1) space.',
    input: 'Non-empty odd-length sorted array nums.',
    output: 'Unique single value.',
    constraints: ['1 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[1,1,2,3,3,4,4,8,8]}',
        output: '2',
        explanation: 'Before 2 pairs align (even, odd); after 2 they flip to (odd, even).',
      },
      {
        input: '{"nums":[3,3,7,7,10,11,11]}',
        output: '10',
        explanation: 'Found via parity check at even midpoint.',
      },
    ],
    edgeCases: ['Single element at start or end'],
    signature: {
      method: 'singleNonDuplicate',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['binary-search'],
    hints: [
      'Force mid even (mid -= mid & 1); if nums[mid] == nums[mid + 1], the single element must sit strictly at >= mid + 2!',
    ],
    pattern: 'Pair-Parity Binary Search',
    complexity: { time: 'O(log n)', space: 'O(1)', explanation: 'Logarithmic parity halving.' },
    solution: {
      python:
        'class Solution:\n    def singleNonDuplicate(self, nums: list[int]) -> int:\n        lo, hi = 0, len(nums) - 1\n        while lo < hi:\n            mid = (lo + hi) // 2\n            if mid & 1: mid -= 1\n            if nums[mid] == nums[mid + 1]: lo = mid + 2\n            else: hi = mid\n        return nums[lo]',
      javascript:
        'function singleNonDuplicate(nums) {\n  let lo = 0, hi = nums.length - 1;\n  while (lo < hi) {\n    let mid = (lo + hi) >> 1; if (mid & 1) mid--;\n    if (nums[mid] === nums[mid + 1]) lo = mid + 2; else hi = mid;\n  }\n  return nums[lo];\n}',
      cpp: 'class Solution {\npublic:\n    int singleNonDuplicate(vector<int>& nums) {\n        int lo = 0, hi = (int)nums.size() - 1;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2; if (mid & 1) mid--;\n            if (nums[mid] == nums[mid + 1]) lo = mid + 2; else hi = mid;\n        }\n        return nums[lo];\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bsearch-peak-mountain',
    title: 'Binary Search Any Peak Element Index',
    topicId: 'binary-search',
    difficulty: 'Medium',
    description:
      'Given nums where adjacent elements are unequal (nums[i] != nums[i+1]), return the index of ANY strict local peak (nums[i] > neighbors, treating out-of-bounds as -inf) — deterministically return the smallest peak index when strict mountain or unique, here guarantee single peak mountain!',
    input: 'Mountain array nums with nums.length >= 3.',
    output: 'Unique peak index.',
    constraints: ['3 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[0,2,5,3,1]}',
        output: '2',
        explanation: '5 is the mountain peak at index 2.',
      },
      { input: '{"nums":[0,10,5,2]}', output: '1', explanation: 'Index 1 holds 10.' },
    ],
    edgeCases: ['Compare nums[mid] < nums[mid + 1] cleanly without going out of bounds'],
    signature: {
      method: 'peakIndexInMountain',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['binary-search'],
    hints: [
      'While lo < hi, if nums[mid] < nums[mid + 1] move lo = mid + 1 (rising slope); else hi = mid (peak or falling slope).',
    ],
    pattern: 'Derivative-Sign Binary Search',
    complexity: {
      time: 'O(log n)',
      space: 'O(1)',
      explanation: 'Follows ascending slope toward peak.',
    },
    solution: {
      python:
        'class Solution:\n    def peakIndexInMountain(self, nums: list[int]) -> int:\n        lo, hi = 0, len(nums) - 1\n        while lo < hi:\n            m = (lo + hi) // 2\n            if nums[m] < nums[m + 1]: lo = m + 1\n            else: hi = m\n        return lo',
      javascript:
        'function peakIndexInMountain(nums) {\n  let lo = 0, hi = nums.length - 1;\n  while (lo < hi) { const m = (lo + hi) >> 1; if (nums[m] < nums[m + 1]) lo = m + 1; else hi = m; }\n  return lo;\n}',
      cpp: 'class Solution {\npublic:\n    int peakIndexInMountain(vector<int>& nums) {\n        int lo = 0, hi = (int)nums.size() - 1;\n        while (lo < hi) { int m = lo + (hi - lo) / 2; if (nums[m] < nums[m + 1]) lo = m + 1; else hi = m; }\n        return lo;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'rec-decode-ways-count',
    title: 'Memoized Digit String Decoding Count',
    topicId: 'recursion',
    difficulty: 'Medium',
    description:
      'Letters A..Z map to 1..26. Given digit string s, return how many ways s can be decoded into letters modulo 10^9 + 7 (note leading "0" cannot decode alone).',
    input: 'Digit string s.',
    output: 'Decoding count mod 10^9 + 7.',
    constraints: ['0 <= s.length <= 10^4'],
    examples: [
      {
        input: '{"s":"226"}',
        output: '3',
        explanation: '"BZ" (2,26), "VF" (22,6), "BBF" (2,2,6).',
      },
      { input: '{"s":"06"}', output: '0', explanation: '"06" is invalid.' },
    ],
    edgeCases: ['Leading "0" or uncoupled "0" returns 0', 'Valid 2-digit codes only 10..26'],
    signature: {
      method: 'numDecodings',
      params: [{ name: 's', type: 'string' }],
      returnType: 'int',
    },
    prerequisites: ['recursion', 'dynamic-programming'],
    hints: ['dp[i] accumulates dp[i+1] if s[i] != "0", plus dp[i+2] if 10 <= twoDigit <= 26.'],
    pattern: '1-Step / 2-Step Memoized Parsing',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Linear scan rolling two lookahead counts.',
    },
    solution: {
      python:
        'class Solution:\n    def numDecodings(self, s: str) -> int:\n        if not s or s[0] == "0": return 0\n        MOD = 10**9 + 7; a, b = 1, 1\n        for i in range(1, len(s)):\n            c = 0\n            if s[i] != "0": c = b\n            two = int(s[i - 1:i + 1])\n            if 10 <= two <= 26: c = (c + a) % MOD\n            a, b = b, c\n        return b',
      javascript:
        'function numDecodings(s) {\n  if (!s.length || s[0] === "0") return 0;\n  const MOD = 1000000007; let a = 1, b = 1;\n  for (let i = 1; i < s.length; i++) {\n    let c = s[i] !== "0" ? b : 0;\n    const two = Number(s.slice(i - 1, i + 1));\n    if (two >= 10 && two <= 26) c = (c + a) % MOD;\n    a = b; b = c;\n  }\n  return b;\n}',
      cpp: "class Solution {\npublic:\n    int numDecodings(string s) {\n        if (s.empty() || s[0] == '0') return 0;\n        const int MOD = 1000000007; int a = 1, b = 1;\n        for (int i = 1; i < (int)s.size(); i++) {\n            int c = (s[i] != '0' ? b : 0);\n            int two = (s[i - 1] - '0') * 10 + (s[i] - '0');\n            if (two >= 10 && two <= 26) c = (c + a) % MOD;\n            a = b; b = c;\n        }\n        return b;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'bit-hamming-distance',
    title: 'Bitwise Hamming Distance Between Two Integers',
    topicId: 'bit-manipulation',
    difficulty: 'Easy',
    description:
      'Return the number of bit positions at which non-negative integers x and y differ.',
    input: 'Non-negative integers x and y.',
    output: 'Differing bit count.',
    constraints: ['0 <= x, y <= 2^31 - 1'],
    examples: [
      { input: '{"x":1,"y":4}', output: '2', explanation: '001 vs 100 differ at 2 bit positions.' },
      { input: '{"x":7,"y":7}', output: '0', explanation: 'Identical bit patterns.' },
    ],
    edgeCases: ['x == y -> 0', 'XOR highlights exactly differing bits cleanly'],
    signature: {
      method: 'hammingDistance',
      params: [
        { name: 'x', type: 'int' },
        { name: 'y', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['bit-manipulation'],
    hints: ['Count set bits in d = x ^ y using d &= (d - 1).'],
    pattern: 'XOR + Kernighan Popcount',
    complexity: { time: 'O(k)', space: 'O(1)', explanation: 'Linear in number of differing bits.' },
    solution: {
      python:
        'class Solution:\n    def hammingDistance(self, x: int, y: int) -> int:\n        d = x ^ y; c = 0\n        while d: d &= d - 1; c += 1\n        return c',
      javascript:
        'function hammingDistance(x, y) {\n  let d = x ^ y, c = 0;\n  while (d) { d &= d - 1; c++; }\n  return c;\n}',
      cpp: 'class Solution {\npublic:\n    int hammingDistance(int x, int y) {\n        unsigned int d = static_cast<unsigned int>(x ^ y); int c = 0;\n        while (d) { d &= (d - 1); c++; }\n        return c;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bit-power-of-four',
    title: 'Constant-Time Power of Four Check',
    topicId: 'bit-manipulation',
    difficulty: 'Easy',
    description:
      'Return true if signed integer n is strictly positive and a power of 4 (1, 4, 16, ...) without loops.',
    input: 'Signed integer n.',
    output: 'Boolean.',
    constraints: ['-2^31 <= n <= 2^31 - 1'],
    examples: [
      {
        input: '{"n":16}',
        output: 'true',
        explanation: 'Single set bit sits at even bit index (16 = 1 << 4).',
      },
      {
        input: '{"n":8}',
        output: 'false',
        explanation: 'Power of 2 at odd bit index (8 = 1 << 3) is not power of 4.',
      },
    ],
    edgeCases: ['n <= 0 returns false', 'Powers of 2 vs powers of 4'],
    signature: {
      method: 'isPowerOfFour',
      params: [{ name: 'n', type: 'int' }],
      returnType: 'bool',
    },
    prerequisites: ['bit-manipulation'],
    hints: ['n > 0, (n & (n - 1)) == 0, AND (n & 0x55555555) != 0 (or n % 3 == 1)!'],
    pattern: 'Single-Bit Even-Position Mask',
    complexity: { time: 'O(1)', space: 'O(1)', explanation: 'Pure bitwise expression.' },
    solution: {
      python:
        'class Solution:\n    def isPowerOfFour(self, n: int) -> bool:\n        return n > 0 and (n & (n - 1)) == 0 and (n & 0x55555555) != 0',
      javascript:
        'function isPowerOfFour(n) {\n  return n > 0 && (n & (n - 1)) === 0 && (n & 0x55555555) !== 0;\n}',
      cpp: 'class Solution {\npublic:\n    bool isPowerOfFour(int n) {\n        return n > 0 && (n & (n - 1)) == 0 && (n & 0x55555555) != 0;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'tp-shortest-unsorted-subarray',
    title: 'Shortest Subarray Needed to Sort Array',
    topicId: 'two-pointers',
    difficulty: 'Medium',
    description:
      'Find the shortest contiguous subarray of nums such that sorting only that slice makes the entire array sorted ascending. Return 0 if already sorted.',
    input: 'Integer array nums.',
    output: 'Minimum length to sort.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[2,6,4,8,10,9,15]}',
        output: '5',
        explanation: 'Sorting [6,4,8,10,9] makes whole array sorted.',
      },
      { input: '{"nums":[1,2,3,4]}', output: '0', explanation: 'Already sorted.' },
    ],
    edgeCases: ['Empty/single element -> 0', 'Out-of-order minimum propagating leftward'],
    signature: {
      method: 'findUnsortedSubarray',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['two-pointers'],
    hints: [
      'Sweep left-to-right tracking maxSoFar to find rightmost element strictly < maxSoFar (right bound).',
      'Sweep right-to-left tracking minSoFar to find leftmost element strictly > minSoFar (left bound)!',
    ],
    pattern: 'Two-Pass Extrema Violation Bounds',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Linear passes replace O(n log n) copy+sort.',
    },
    solution: {
      python:
        'class Solution:\n    def findUnsortedSubarray(self, nums: list[int]) -> int:\n        n = len(nums)\n        if n < 2: return 0\n        r, l = -1, 0; mx, mn = nums[0], nums[-1]\n        for i in range(1, n):\n            if nums[i] < mx: r = i\n            else: mx = nums[i]\n        for i in range(n - 2, -1, -1):\n            if nums[i] > mn: l = i\n            else: mn = nums[i]\n        return 0 if r == -1 else r - l + 1',
      javascript:
        'function findUnsortedSubarray(nums) {\n  const n = nums.length; if (n < 2) return 0;\n  let r = -1, l = 0, mx = nums[0], mn = nums[n - 1];\n  for (let i = 1; i < n; i++) { if (nums[i] < mx) r = i; else mx = nums[i]; }\n  for (let i = n - 2; i >= 0; i--) { if (nums[i] > mn) l = i; else mn = nums[i]; }\n  return r === -1 ? 0 : r - l + 1;\n}',
      cpp: 'class Solution {\npublic:\n    int findUnsortedSubarray(vector<int>& nums) {\n        int n = (int)nums.size(); if (n < 2) return 0;\n        int r = -1, l = 0, mx = nums[0], mn = nums.back();\n        for (int i = 1; i < n; i++) { if (nums[i] < mx) r = i; else mx = nums[i]; }\n        for (int i = n - 2; i >= 0; i--) { if (nums[i] > mn) l = i; else mn = nums[i]; }\n        return r == -1 ? 0 : r - l + 1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'sw-max-vowels-k',
    title: 'Maximum Vowels in Any Length-K Substring',
    topicId: 'sliding-window',
    difficulty: 'Easy',
    description:
      'Return the maximum number of lowercase vowels (a,e,i,o,u) in any contiguous substring of s of exact length k.',
    input: 'Lowercase string s and positive integer k <= s.length.',
    output: 'Maximum vowel count in a k-window.',
    constraints: ['1 <= k <= s.length <= 10^5'],
    examples: [
      { input: '{"s":"abciiidef","k":3}', output: '3', explanation: '"iii" contains 3 vowels.' },
      { input: '{"s":"rhythms","k":3}', output: '0', explanation: 'Zero vowels.' },
    ],
    edgeCases: ['k == s.length', 'Window hits max k -> early return k possible'],
    signature: {
      method: 'maxVowelsWindow',
      params: [
        { name: 's', type: 'string' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['sliding-window'],
    hints: [
      'Slide length-k window incrementing on incoming vowel and decrementing on outgoing s[i - k] vowel.',
    ],
    pattern: 'Fixed-Width Character Window',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Single linear pass.' },
    solution: {
      python:
        'class Solution:\n    def maxVowelsWindow(self, s: str, k: int) -> int:\n        v = set("aeiou"); cur = sum(1 for c in s[:k] if c in v); best = cur\n        for i in range(k, len(s)):\n            cur += (s[i] in v) - (s[i - k] in v)\n            if cur > best: best = cur\n        return best',
      javascript:
        'function maxVowelsWindow(s, k) {\n  const isV = (c) => c === "a" || c === "e" || c === "i" || c === "o" || c === "u";\n  let cur = 0; for (let i = 0; i < k; i++) if (isV(s[i])) cur++;\n  let best = cur;\n  for (let i = k; i < s.length; i++) { cur += (isV(s[i]) ? 1 : 0) - (isV(s[i - k]) ? 1 : 0); if (cur > best) best = cur; }\n  return best;\n}',
      cpp: "class Solution {\npublic:\n    int maxVowelsWindow(string s, int k) {\n        auto isV = [](char c) { return c=='a'||c=='e'||c=='i'||c=='o'||c=='u'; };\n        int cur = 0; for (int i = 0; i < k; i++) cur += isV(s[i]);\n        int best = cur;\n        for (int i = k; i < (int)s.size(); i++) { cur += isV(s[i]) - isV(s[i - k]); best = max(best, cur); }\n        return best;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'sw-permutation-in-string',
    title: 'Check If Permutation Exists as Substring',
    topicId: 'sliding-window',
    difficulty: 'Medium',
    description:
      'Return true if s2 contains any contiguous substring that is a permutation (anagram) of s1.',
    input: 'Lowercase strings s1 and s2.',
    output: 'Boolean.',
    constraints: ['1 <= s1.length <= 10^4', '0 <= s2.length <= 10^5'],
    examples: [
      {
        input: '{"s1":"ab","s2":"eidbaooo"}',
        output: 'true',
        explanation: '"ba" matches permutation of "ab".',
      },
      { input: '{"s1":"ab","s2":"eidboaoo"}', output: 'false', explanation: 'Not contiguous.' },
    ],
    edgeCases: ['s2 shorter than s1 returns false'],
    signature: {
      method: 'checkInclusion',
      params: [
        { name: 's1', type: 'string' },
        { name: 's2', type: 'string' },
      ],
      returnType: 'bool',
    },
    prerequisites: ['sliding-window', 'strings'],
    hints: [
      'Compare 26-letter frequency histograms of a sliding window of exact width len(s1) across s2.',
    ],
    pattern: 'Fixed-Length Frequency Histogram Match',
    complexity: {
      time: 'O(|s2| * 26) = O(n)',
      space: 'O(1)',
      explanation: 'Fixed-size alphabet counters.',
    },
    solution: {
      python:
        'class Solution:\n    def checkInclusion(self, s1: str, s2: str) -> bool:\n        k = len(s1)\n        if len(s2) < k: return False\n        c1 = [0] * 26; c2 = [0] * 26\n        for i in range(k): c1[ord(s1[i]) - 97] += 1; c2[ord(s2[i]) - 97] += 1\n        if c1 == c2: return True\n        for i in range(k, len(s2)):\n            c2[ord(s2[i]) - 97] += 1; c2[ord(s2[i - k]) - 97] -= 1\n            if c1 == c2: return True\n        return False',
      javascript:
        'function checkInclusion(s1, s2) {\n  const k = s1.length; if (s2.length < k) return false;\n  const diff = new Int32Array(26);\n  for (let i = 0; i < k; i++) { diff[s1.charCodeAt(i) - 97]++; diff[s2.charCodeAt(i) - 97]--; }\n  const eq = () => diff.every((x) => x === 0);\n  if (eq()) return true;\n  for (let i = k; i < s2.length; i++) {\n    diff[s2.charCodeAt(i) - 97]--; diff[s2.charCodeAt(i - k) - 97]++;\n    if (eq()) return true;\n  }\n  return false;\n}',
      cpp: "class Solution {\npublic:\n    bool checkInclusion(string s1, string s2) {\n        int k = (int)s1.size(); if ((int)s2.size() < k) return false;\n        array<int, 26> c1{}, c2{};\n        for (int i = 0; i < k; i++) { c1[s1[i] - 'a']++; c2[s2[i] - 'a']++; }\n        if (c1 == c2) return true;\n        for (int i = k; i < (int)s2.size(); i++) {\n            c2[s2[i] - 'a']++; c2[s2[i - k] - 'a']--;\n            if (c1 == c2) return true;\n        }\n        return false;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'ps-max-subarray-sum-k',
    title: 'Longest Subarray Summing Exactly to K',
    topicId: 'prefix-sums',
    difficulty: 'Medium',
    description:
      'Given integer array nums (including negative values) and target k, find the length of the longest contiguous subarray summing to k (0 if none exists).',
    input: 'Array nums and integer k.',
    output: 'Maximum subarray length.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[1,-1,5,-2,3],"k":3}',
        output: '4',
        explanation: '[1,-1,5,-2] sums to 3 with length 4.',
      },
      { input: '{"nums":[-2,-1,2,1],"k":1}', output: '2', explanation: '[-1,2] sums to 1.' },
    ],
    edgeCases: ['Store ONLY earliest index per prefix sum (never overwrite!)'],
    signature: {
      method: 'maxSubArrayLenK',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['prefix-sums'],
    hints: ['Track earliest index of each prefix sum starting with {0: -1}.'],
    pattern: 'Earliest-Index Prefix Hash Map',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Linear pass with map.' },
    solution: {
      python:
        'class Solution:\n    def maxSubArrayLenK(self, nums: list[int], k: int) -> int:\n        first = {0: -1}; cur = best = 0\n        for i, x in enumerate(nums):\n            cur += x\n            if cur - k in first: best = max(best, i - first[cur - k])\n            if cur not in first: first[cur] = i\n        return best',
      javascript:
        'function maxSubArrayLenK(nums, k) {\n  const first = new Map([[0, -1]]); let cur = 0, best = 0;\n  for (let i = 0; i < nums.length; i++) {\n    cur += nums[i];\n    if (first.has(cur - k)) best = Math.max(best, i - first.get(cur - k));\n    if (!first.has(cur)) first.set(cur, i);\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    int maxSubArrayLenK(vector<int>& nums, int k) {\n        unordered_map<long long, int> first; first[0] = -1;\n        long long cur = 0; int best = 0;\n        for (int i = 0; i < (int)nums.size(); i++) {\n            cur += nums[i];\n            auto it = first.find(cur - k); if (it != first.end()) best = max(best, i - it->second);\n            if (!first.count(cur)) first[cur] = i;\n        }\n        return best;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'greedy-lemonade-change',
    title: 'Exact Change Register Feasibility',
    topicId: 'greedy',
    difficulty: 'Easy',
    description:
      'Customers buy a $5 item paying with 5, 10, or 20 bills starting with empty register. Return true if you can return exact change for every customer in order.',
    input: 'Array bills containing 5, 10, or 20.',
    output: 'Boolean.',
    constraints: ['0 <= bills.length <= 10^5'],
    examples: [
      {
        input: '{"bills":[5,5,5,10,20]}',
        output: 'true',
        explanation: 'Exact change stays feasible; prefer $10+$5 for $20.',
      },
      {
        input: '{"bills":[5,5,10,10,20]}',
        output: 'false',
        explanation: 'Last 20 needs $15 with zero $5 bills left.',
      },
    ],
    edgeCases: [
      'For $20 always spend a $10+$5 before three $5 bills because $5 bills are strictly more flexible!',
    ],
    signature: {
      method: 'lemonadeChange',
      params: [{ name: 'bills', type: 'int[]' }],
      returnType: 'bool',
    },
    prerequisites: ['greedy'],
    hints: ['Keep counts five and ten; prefer giving ten+five over five*3 when breaking a 20.'],
    pattern: 'Denomination Flexibility Greedy',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Two counters.' },
    solution: {
      python:
        'class Solution:\n    def lemonadeChange(self, bills: list[int]) -> bool:\n        fives = tens = 0\n        for b in bills:\n            if b == 5: fives += 1\n            elif b == 10:\n                if not fives: return False\n                fives -= 1; tens += 1\n            else:\n                if tens and fives: tens -= 1; fives -= 1\n                elif fives >= 3: fives -= 3\n                else: return False\n        return True',
      javascript:
        'function lemonadeChange(bills) {\n  let f = 0, t = 0;\n  for (const b of bills) {\n    if (b === 5) f++;\n    else if (b === 10) { if (!f) return false; f--; t++; }\n    else if (t && f) { t--; f--; }\n    else if (f >= 3) f -= 3;\n    else return false;\n  }\n  return true;\n}',
      cpp: 'class Solution {\npublic:\n    bool lemonadeChange(vector<int>& bills) {\n        int f = 0, t = 0;\n        for (int b : bills) {\n            if (b == 5) f++;\n            else if (b == 10) { if (!f) return false; f--; t++; }\n            else if (t && f) { t--; f--; }\n            else if (f >= 3) f -= 3;\n            else return false;\n        }\n        return true;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bt-subsets-with-dups',
    title: 'Unique Power-Set Subsets With Duplicates',
    topicId: 'backtracking',
    difficulty: 'Medium',
    description:
      'Given integers nums that MAY contain duplicate numbers, return all distinct subsets sorted ascending internally and lexicographically.',
    input: 'Integer array nums (may contain duplicates).',
    output: 'Sorted unique 2D subsets list.',
    constraints: ['0 <= nums.length <= 10'],
    examples: [
      {
        input: '{"nums":[1,2,2]}',
        output: '[[],[1],[1,2],[1,2,2],[2],[2,2]]',
        explanation: 'Duplicate [2] skipped at same depth.',
      },
      { input: '{"nums":[0]}', output: '[[],[0]]', explanation: 'Single element.' },
    ],
    edgeCases: [
      'Multiple duplicates at depth i skipped only when i > start && nums[i] == nums[i - 1]',
    ],
    signature: {
      method: 'subsetsWithDup',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[][]',
    },
    prerequisites: ['backtracking'],
    hints: [
      'Sort nums first; inside loop for i from start to n-1, skip when i > start and nums[i] == nums[i - 1].',
    ],
    pattern: 'Sorted Level-Deduplicated Backtracking',
    complexity: {
      time: 'O(n * 2^n)',
      space: 'O(n)',
      explanation: 'Prunes duplicate subtrees at origin.',
    },
    solution: {
      python:
        'class Solution:\n    def subsetsWithDup(self, nums: list[int]) -> list[list[int]]:\n        nums = sorted(nums); out, cur = [], []\n        def dfs(s):\n            out.append(list(cur))\n            for i in range(s, len(nums)):\n                if i > s and nums[i] == nums[i - 1]: continue\n                cur.append(nums[i]); dfs(i + 1); cur.pop()\n        dfs(0); return out',
      javascript:
        'function subsetsWithDup(nums) {\n  nums = [...nums].sort((a, b) => a - b);\n  const out = [], cur = [];\n  function dfs(s) {\n    out.push([...cur]);\n    for (let i = s; i < nums.length; i++) {\n      if (i > s && nums[i] === nums[i - 1]) continue;\n      cur.push(nums[i]); dfs(i + 1); cur.pop();\n    }\n  }\n  dfs(0); return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<vector<int>> subsetsWithDup(vector<int>& nums) {\n        sort(nums.begin(), nums.end());\n        vector<vector<int>> out; vector<int> cur;\n        function<void(int)> dfs = [&](int s) {\n            out.push_back(cur);\n            for (int i = s; i < (int)nums.size(); i++) {\n                if (i > s && nums[i] == nums[i - 1]) continue;\n                cur.push_back(nums[i]); dfs(i + 1); cur.pop_back();\n            }\n        };\n        dfs(0); return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bt-letter-combinations',
    title: 'Phone Keypad Letter Combinations',
    topicId: 'backtracking',
    difficulty: 'Medium',
    description:
      'Given digits containing digits 2..9 (mapping 2:"abc",3:"def",4:"ghi",5:"jkl",6:"mno",7:"pqrs",8:"tuv",9:"wxyz"), return all possible letter combinations in lexicographical order ([] if digits is empty).',
    input: 'Digit string digits (only chars 2-9).',
    output: 'Lexicographically sorted string array.',
    constraints: ['0 <= digits.length <= 7'],
    examples: [
      {
        input: '{"digits":"23"}',
        output: '["ad","ae","af","bd","be","bf","cd","ce","cf"]',
        explanation: 'Cartesian product ordered a..z.',
      },
      { input: '{"digits":""}', output: '[]', explanation: 'Empty input returns [].' },
    ],
    edgeCases: ['Empty input digits == "" returns [] (NOT [""]!)'],
    signature: {
      method: 'letterCombinations',
      params: [{ name: 'digits', type: 'string' }],
      returnType: 'string[]',
    },
    prerequisites: ['backtracking'],
    hints: [
      'Guard digits.empty() first returning empty array.',
      'Iterate letters for digits[i] cleanly in DFS.',
    ],
    pattern: 'Mapped Choice Backtracking',
    complexity: {
      time: 'O(n * 4^n)',
      space: 'O(n)',
      explanation: 'Branches up to 4 choices per digit.',
    },
    solution: {
      python:
        'class Solution:\n    def letterCombinations(self, digits: str) -> list[str]:\n        if not digits: return []\n        pad = {"2":"abc","3":"def","4":"ghi","5":"jkl","6":"mno","7":"pqrs","8":"tuv","9":"wxyz"}\n        out = []\n        def dfs(i, path):\n            if i == len(digits): out.append(path); return\n            for ch in pad[digits[i]]: dfs(i + 1, path + ch)\n        dfs(0, ""); return out',
      javascript:
        'function letterCombinations(digits) {\n  if (!digits) return [];\n  const pad = { 2:"abc",3:"def",4:"ghi",5:"jkl",6:"mno",7:"pqrs",8:"tuv",9:"wxyz" };\n  const out = [];\n  const dfs = (i, path) => { if (i === digits.length) { out.push(path); return; } for (const c of pad[digits[i]]) dfs(i + 1, path + c); };\n  dfs(0, ""); return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<string> letterCombinations(string digits) {\n        if (digits.empty()) return {};\n        const string pad[10] = {"","","abc","def","ghi","jkl","mno","pqrs","tuv","wxyz"};\n        vector<string> out; string cur;\n        function<void(int)> dfs = [&](int i) {\n            if (i == (int)digits.size()) { out.push_back(cur); return; }\n            for (char c : pad[digits[i] - \'0\']) { cur.push_back(c); dfs(i + 1); cur.pop_back(); }\n        };\n        dfs(0); return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'tree-same-tree',
    title: 'Identical Binary Trees Check',
    topicId: 'trees',
    difficulty: 'Easy',
    description:
      'Return true if binary trees p and q are structurally identical and have identical node values everywhere.',
    input: 'Two binary tree roots p and q.',
    output: 'Boolean.',
    constraints: ['0 <= nodes <= 5000'],
    examples: [
      { input: '{"p":[1,2,3],"q":[1,2,3]}', output: 'true', explanation: 'Exact match.' },
      {
        input: '{"p":[1,2],"q":[1,null,2]}',
        output: 'false',
        explanation: 'Left vs right child differs.',
      },
    ],
    edgeCases: ['Both null -> true; exactly one null -> false'],
    signature: {
      method: 'isSameTree',
      params: [
        { name: 'p', type: 'TreeNode' },
        { name: 'q', type: 'TreeNode' },
      ],
      returnType: 'bool',
    },
    prerequisites: ['trees'],
    hints: [
      'Check !p && !q -> true; !p || !q || p->val != q->val -> false; recurse on left and right pairs.',
    ],
    pattern: 'Parallel Dual-Tree DFS',
    complexity: {
      time: 'O(n)',
      space: 'O(h)',
      explanation: 'Visits corresponding node pairs once.',
    },
    solution: {
      python:
        'class Solution:\n    def isSameTree(self, p: Optional[TreeNode], q: Optional[TreeNode]) -> bool:\n        if not p and not q: return True\n        if not p or not q or p.val != q.val: return False\n        return self.isSameTree(p.left, q.left) and self.isSameTree(p.right, q.right)',
      javascript:
        'function isSameTree(p, q) {\n  if (!p && !q) return true;\n  if (!p || !q || p.val !== q.val) return false;\n  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);\n}',
      cpp: 'class Solution {\npublic:\n    bool isSameTree(TreeNode* p, TreeNode* q) {\n        if (!p && !q) return true;\n        if (!p || !q || p->val != q->val) return false;\n        return isSameTree(p->left, q->left) && isSameTree(p->right, q->right);\n    }\n};',
    },
  }),
  fnProblem({
    id: 'tree-kth-smallest-bst',
    title: 'K-th Smallest Value in BST',
    topicId: 'trees',
    difficulty: 'Medium',
    description:
      'Given a valid Binary Search Tree root and positive integer k (1 <= k <= nodes), return the k-th smallest element using iterative in-order traversal.',
    input: 'BST root and integer k.',
    output: 'k-th smallest node value.',
    constraints: ['1 <= k <= nodes <= 10^4'],
    examples: [
      {
        input: '{"root":[5,3,6,2,4,null,null,1],"k":3}',
        output: '3',
        explanation: 'In-order sequence 1,2,3... stops at 3rd item.',
      },
      {
        input: '{"root":[3,1,4,null,2],"k":1}',
        output: '1',
        explanation: 'Leftmost leaf is smallest.',
      },
    ],
    edgeCases: ['Early stop once k pops occur'],
    signature: {
      method: 'kthSmallestBST',
      params: [
        { name: 'root', type: 'TreeNode' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['trees', 'stacks'],
    hints: [
      'Simulate in-order traversal with explicit stack pushing left spine and counting pops down from k.',
    ],
    pattern: 'Iterative Stack In-Order Stop',
    complexity: {
      time: 'O(h + k)',
      space: 'O(h)',
      explanation: 'Stops immediately after visiting k smallest items.',
    },
    solution: {
      python:
        'class Solution:\n    def kthSmallestBST(self, root: Optional[TreeNode], k: int) -> int:\n        st, cur = [], root\n        while cur or st:\n            while cur: st.append(cur); cur = cur.left\n            cur = st.pop(); k -= 1\n            if k == 0: return cur.val\n            cur = cur.right\n        return -1',
      javascript:
        'function kthSmallestBST(root, k) {\n  const st = []; let cur = root;\n  while (cur || st.length) {\n    while (cur) { st.push(cur); cur = cur.left; }\n    cur = st.pop(); if (--k === 0) return cur.val;\n    cur = cur.right;\n  }\n  return -1;\n}',
      cpp: 'class Solution {\npublic:\n    int kthSmallestBST(TreeNode* root, int k) {\n        vector<TreeNode*> st; TreeNode* cur = root;\n        while (cur || !st.empty()) {\n            while (cur) { st.push_back(cur); cur = cur->left; }\n            cur = st.back(); st.pop_back();\n            if (--k == 0) return cur->val;\n            cur = cur->right;\n        }\n        return -1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'heap-k-closest-origin',
    title: 'K Closest Points to Origin (Sorted ID/Coord)',
    topicId: 'heaps',
    difficulty: 'Medium',
    description:
      'Given points [[x, y], ...], return the k closest points to (0, 0) sorted ascending by squared distance (tie-breaking by smaller x, then smaller y).',
    input: '2D array points ([x, y]) and integer k.',
    output: 'Sorted k closest [x, y] pairs.',
    constraints: ['0 <= k <= points.length <= 10^4'],
    examples: [
      {
        input: '{"points":[[3,3],[5,-1],[-2,4]],"k":2}',
        output: '[[3,3],[-2,4]]',
        explanation: 'Distances: 18, 26, 20 -> smallest two are [3,3] and [-2,4].',
      },
      { input: '{"points":[[1,3],[-2,2]],"k":1}', output: '[[-2,2]]', explanation: '8 < 10.' },
    ],
    edgeCases: ['k == 0 returns []', 'Squared distance fits safely in 64-bit long long'],
    signature: {
      method: 'kClosestPoints',
      params: [
        { name: 'points', type: 'int[][]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int[][]',
    },
    prerequisites: ['heaps'],
    hints: ['Keep max-heap of size k by (x*x + y*y) OR sort by (d2, x, y) and take prefix k.'],
    pattern: 'Metric Distance Max-Heap / Sort',
    complexity: { time: 'O(n log k)', space: 'O(k)', explanation: 'Priority selection.' },
    solution: {
      python:
        'class Solution:\n    def kClosestPoints(self, points: list[list[int]], k: int) -> list[list[int]]:\n        return sorted(points, key=lambda p: (p[0]*p[0] + p[1]*p[1], p[0], p[1]))[:k]',
      javascript:
        'function kClosestPoints(points, k) {\n  return [...points].sort((a, b) => (a[0]*a[0]+a[1]*a[1]) - (b[0]*b[0]+b[1]*b[1]) || a[0] - b[0] || a[1] - b[1]).slice(0, k);\n}',
      cpp: 'class Solution {\npublic:\n    vector<vector<int>> kClosestPoints(vector<vector<int>>& points, int k) {\n        sort(points.begin(), points.end(), [](const auto& a, const auto& b) {\n            long long d1 = 1LL*a[0]*a[0] + 1LL*a[1]*a[1], d2 = 1LL*b[0]*b[0] + 1LL*b[1]*b[1];\n            if (d1 != d2) return d1 < d2;\n            if (a[0] != b[0]) return a[0] < b[0];\n            return a[1] < b[1];\n        });\n        points.resize(k);\n        return points;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'graph-all-paths-dag',
    title: 'All Root-to-Target Paths in DAG Sorted',
    topicId: 'graph-traversal',
    difficulty: 'Medium',
    description:
      'Given a directed acyclic graph graph of n vertices 0..n-1, return all directed paths from node 0 to node n - 1 sorted lexicographically.',
    input: 'Adjacency list graph.',
    output: 'Sorted list of paths.',
    constraints: ['2 <= graph.length <= 15'],
    examples: [
      {
        input: '{"graph":[[1,2],[3],[3],[]]}',
        output: '[[0,1,3],[0,2,3]]',
        explanation: 'Two valid routes from 0 to 3.',
      },
      { input: '{"graph":[[1],[]]}', output: '[[0,1]]', explanation: 'Direct path.' },
    ],
    edgeCases: ['Sort neighbors or resulting path list cleanly'],
    signature: {
      method: 'allPathsSourceTarget',
      params: [{ name: 'graph', type: 'int[][]' }],
      returnType: 'int[][]',
    },
    prerequisites: ['graph-traversal', 'backtracking'],
    hints: [
      'Explore sorted neighbors graph[u] recursively appending target path whenever u == n - 1.',
    ],
    pattern: 'DAG Path-Enumeration DFS',
    complexity: { time: 'O(2^n * n)', space: 'O(n)', explanation: 'Enumerates simple DAG routes.' },
    solution: {
      python:
        'class Solution:\n    def allPathsSourceTarget(self, graph: list[list[int]]) -> list[list[int]]:\n        n = len(graph); out = []; path = [0]\n        def dfs(u):\n            if u == n - 1: out.append(list(path)); return\n            for v in sorted(graph[u]): path.append(v); dfs(v); path.pop()\n        dfs(0); return out',
      javascript:
        'function allPathsSourceTarget(graph) {\n  const n = graph.length, out = [], path = [0];\n  function dfs(u) {\n    if (u === n - 1) { out.push([...path]); return; }\n    for (const v of [...graph[u]].sort((a, b) => a - b)) { path.push(v); dfs(v); path.pop(); }\n  }\n  dfs(0); return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<vector<int>> allPathsSourceTarget(vector<vector<int>>& graph) {\n        int n = (int)graph.size(); vector<vector<int>> out; vector<int> path = {0};\n        function<void(int)> dfs = [&](int u) {\n            if (u == n - 1) { out.push_back(path); return; }\n            vector<int> nbr = graph[u]; sort(nbr.begin(), nbr.end());\n            for (int v : nbr) { path.push_back(v); dfs(v); path.pop_back(); }\n        };\n        dfs(0); return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'sp-min-effort-grid',
    title: 'Path With Minimum Height Effort (Grid Dijkstra)',
    topicId: 'shortest-paths',
    difficulty: 'Hard',
    description:
      "In an m x n grid heights, a route from top-left (0, 0) to bottom-right (m-1, n-1) can step in 4 directions. A route's effort is the MAXIMUM absolute height difference |h[r1][c1] - h[r2][c2]| along any edge in the route. Find the minimum possible effort.",
    input: '2D matrix heights.',
    output: 'Minimum minimax edge effort.',
    constraints: ['1 <= m, n <= 100'],
    examples: [
      {
        input: '{"heights":[[1,2,2],[3,8,2],[5,3,5]]}',
        output: '2',
        explanation: '1->3->5->3->5 has max jump |3-1| = 2.',
      },
      {
        input: '{"heights":[[1,2,3],[3,8,4],[5,3,5]]}',
        output: '1',
        explanation: 'Right-down edges have steps <= 1.',
      },
    ],
    edgeCases: ['1x1 grid requires 0 effort', 'Relax edge using max(d, abs(diff)) instead of sum!'],
    signature: {
      method: 'minimumEffortPath',
      params: [{ name: 'heights', type: 'int[][]' }],
      returnType: 'int',
    },
    prerequisites: ['shortest-paths'],
    hints: [
      'Run Dijkstra over grid cells storing effort[r][c]; relax neighbor edge cost max(curEffort, abs(h[nr][nc] - h[r][c])).',
    ],
    pattern: "Minimax Bottleneck Dijkstra's",
    complexity: {
      time: 'O(mn log(mn))',
      space: 'O(mn)',
      explanation: 'Priority queue relaxes minimum bottleneck path first.',
    },
    solution: {
      python:
        'class Solution:\n    def minimumEffortPath(self, heights: list[list[int]]) -> int:\n        m, n = len(heights), len(heights[0])\n        INF = 10**9; dist = [[INF] * n for _ in range(m)]\n        dist[0][0] = 0; pq = [(0, 0, 0)]\n        while pq:\n            d, r, c = heapq.heappop(pq)\n            if r == m - 1 and c == n - 1: return d\n            if d > dist[r][c]: continue\n            for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):\n                nr, nc = r + dr, c + dc\n                if 0 <= nr < m and 0 <= nc < n:\n                    nd = max(d, abs(heights[nr][nc] - heights[r][c]))\n                    if nd < dist[nr][nc]: dist[nr][nc] = nd; heapq.heappush(pq, (nd, nr, nc))\n        return 0',
      javascript:
        'function minimumEffortPath(heights) {\n  const m = heights.length, n = heights[0].length;\n  const dist = Array.from({ length: m }, () => new Int32Array(n).fill(1e9));\n  dist[0][0] = 0; const pq = [[0, 0, 0]];\n  while (pq.length) {\n    let bestIdx = 0; for (let i = 1; i < pq.length; i++) if (pq[i][0] < pq[bestIdx][0]) bestIdx = i;\n    const [d, r, c] = pq.splice(bestIdx, 1)[0];\n    if (r === m - 1 && c === n - 1) return d;\n    if (d > dist[r][c]) continue;\n    for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) {\n      const nr = r + dr, nc = c + dc;\n      if (nr >= 0 && nr < m && nc >= 0 && nc < n) {\n        const nd = Math.max(d, Math.abs(heights[nr][nc] - heights[r][c]));\n        if (nd < dist[nr][nc]) { dist[nr][nc] = nd; pq.push([nd, nr, nc]); }\n      }\n    }\n  }\n  return 0;\n}',
      cpp: 'class Solution {\npublic:\n    int minimumEffortPath(vector<vector<int>>& heights) {\n        int m = (int)heights.size(), n = (int)heights[0].size();\n        vector<vector<int>> dist(m, vector<int>(n, 1e9)); dist[0][0] = 0;\n        using T = tuple<int, int, int>;\n        priority_queue<T, vector<T>, greater<T>> pq; pq.push({0, 0, 0});\n        const int dr[4] = {1,-1,0,0}, dc[4] = {0,0,1,-1};\n        while (!pq.empty()) {\n            auto [d, r, c] = pq.top(); pq.pop();\n            if (r == m - 1 && c == n - 1) return d;\n            if (d > dist[r][c]) continue;\n            for (int k = 0; k < 4; k++) {\n                int nr = r + dr[k], nc = c + dc[k];\n                if (nr >= 0 && nr < m && nc >= 0 && nc < n) {\n                    int nd = max(d, abs(heights[nr][nc] - heights[r][c]));\n                    if (nd < dist[nr][nc]) { dist[nr][nc] = nd; pq.push({nd, nr, nc}); }\n                }\n            }\n        }\n        return 0;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'dp-partition-equal-subset',
    title: 'Equal Subset Sum Partition Check',
    topicId: 'dynamic-programming',
    difficulty: 'Medium',
    description:
      'Return true if positive integers nums can be partitioned into two subsets with equal total sums.',
    input: 'Positive integer array nums.',
    output: 'Boolean.',
    constraints: ['0 <= nums.length <= 200', 'sum <= 20,000'],
    examples: [
      {
        input: '{"nums":[1,5,11,5]}',
        output: 'true',
        explanation: '[1,5,5] and [11] both sum to 11.',
      },
      {
        input: '{"nums":[1,2,3,5]}',
        output: 'false',
        explanation: 'Odd total sum 11 cannot split evenly.',
      },
    ],
    edgeCases: [
      'Odd total sum returns false immediately',
      'Reverse loop over subset sum capacity in 1D DP',
    ],
    signature: {
      method: 'canPartitionEqualSum',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'bool',
    },
    prerequisites: ['dynamic-programming'],
    hints: [
      'If total is odd return false; otherwise solve Subset Sum = total / 2 iterating sums backwards.',
    ],
    pattern: '0/1 Boolean Subset-Sum DP',
    complexity: {
      time: 'O(n * sum)',
      space: 'O(sum)',
      explanation: '1D reachability bit/boolean DP.',
    },
    solution: {
      python:
        'class Solution:\n    def canPartitionEqualSum(self, nums: list[int]) -> bool:\n        tot = sum(nums)\n        if tot & 1: return False\n        t = tot // 2; dp = [False] * (t + 1); dp[0] = True\n        for x in nums:\n            for s in range(t, x - 1, -1):\n                if dp[s - x]: dp[s] = True\n        return dp[t]',
      javascript:
        'function canPartitionEqualSum(nums) {\n  const tot = nums.reduce((a, b) => a + b, 0);\n  if (tot & 1) return false;\n  const t = tot >> 1, dp = new Uint8Array(t + 1); dp[0] = 1;\n  for (const x of nums) for (let s = t; s >= x; s--) if (dp[s - x]) dp[s] = 1;\n  return Boolean(dp[t]);\n}',
      cpp: 'class Solution {\npublic:\n    bool canPartitionEqualSum(vector<int>& nums) {\n        int tot = accumulate(nums.begin(), nums.end(), 0);\n        if (tot & 1) return false;\n        int t = tot / 2; vector<char> dp(t + 1, 0); dp[0] = 1;\n        for (int x : nums) for (int s = t; s >= x; s--) if (dp[s - x]) dp[s] = 1;\n        return dp[t];\n    }\n};',
    },
  }),
  fnProblem({
    id: 'dp-longest-palindromic-subseq',
    title: 'Longest Palindromic Subsequence Length',
    topicId: 'dynamic-programming',
    difficulty: 'Medium',
    description: 'Given string s, return the length of its longest palindromic subsequence.',
    input: 'Lowercase string s.',
    output: 'Maximum subsequence palindrome length.',
    constraints: ['0 <= s.length <= 2000'],
    examples: [
      { input: '{"s":"bbbab"}', output: '4', explanation: '"bbbb" is a palindromic subsequence.' },
      { input: '{"s":"cbbd"}', output: '2', explanation: '"bb".' },
    ],
    edgeCases: ['Equivalent cleanly to LCS(s, reverse(s))!'],
    signature: {
      method: 'longestPalindromeSubseq',
      params: [{ name: 's', type: 'string' }],
      returnType: 'int',
    },
    prerequisites: ['dynamic-programming'],
    hints: ['Compute LCS between s and reverse(s) in O(n) space!'],
    pattern: 'Palindrome-LCS Reduction',
    complexity: {
      time: 'O(n^2)',
      space: 'O(n)',
      explanation: 'Rolling-row LCS with reversed self.',
    },
    solution: {
      python:
        'class Solution:\n    def longestPalindromeSubseq(self, s: str) -> int:\n        r = s[::-1]; n = len(s); dp = [0] * (n + 1)\n        for i in range(1, n + 1):\n            prev = 0\n            for j in range(1, n + 1):\n                cur = dp[j]\n                dp[j] = prev + 1 if s[i - 1] == r[j - 1] else max(dp[j], dp[j - 1])\n                prev = cur\n        return dp[n]',
      javascript:
        'function longestPalindromeSubseq(s) {\n  const r = [...s].reverse().join(""), n = s.length, dp = new Int32Array(n + 1);\n  for (let i = 1; i <= n; i++) { let prev = 0; for (let j = 1; j <= n; j++) { const c = dp[j]; dp[j] = s[i-1] === r[j-1] ? prev + 1 : Math.max(dp[j], dp[j-1]); prev = c; } }\n  return dp[n];\n}',
      cpp: 'class Solution {\npublic:\n    int longestPalindromeSubseq(string s) {\n        string r(s.rbegin(), s.rend()); int n = (int)s.size(); vector<int> dp(n + 1, 0);\n        for (int i = 1; i <= n; i++) { int prev = 0; for (int j = 1; j <= n; j++) { int c = dp[j]; dp[j] = (s[i-1] == r[j-1] ? prev + 1 : max(dp[j], dp[j-1])); prev = c; } }\n        return dp[n];\n    }\n};',
    },
  }),
  fnProblem({
    id: 'pattern-product-subarray-max',
    title: 'Maximum Product Contiguous Subarray',
    topicId: 'interview-patterns',
    difficulty: 'Medium',
    description:
      'Given integer array nums (possibly including negatives and zeros), find the contiguous non-empty subarray having the largest product.',
    input: 'Non-empty integer array nums.',
    output: '64-bit maximum product.',
    constraints: ['1 <= nums.length <= 10^4', 'Products fit safely in 64-bit signed integers.'],
    examples: [
      { input: '{"nums":[2,3,-2,4]}', output: '6', explanation: '[2,3] produces 6.' },
      { input: '{"nums":[-2,0,-1]}', output: '0', explanation: 'Zero beats negative singletons.' },
    ],
    edgeCases: [
      'Even count of negative numbers flips sign back positive! Track BOTH running maxProd and minProd.',
    ],
    signature: {
      method: 'maxProductSubarray',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'long',
    },
    prerequisites: ['interview-patterns', 'dynamic-programming'],
    hints: [
      'Maintain both hi and lo running products at each index; swap/recompute max(x, x*hi, x*lo) and min(x, x*hi, x*lo).',
    ],
    pattern: 'Dual-Extremum Product Sign Tracking',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Constant state variables.' },
    solution: {
      python:
        'class Solution:\n    def maxProductSubarray(self, nums: list[int]) -> int:\n        hi = lo = ans = nums[0]\n        for x in nums[1:]:\n            a, b = hi * x, lo * x\n            hi = max(x, a, b); lo = min(x, a, b)\n            ans = max(ans, hi)\n        return ans',
      javascript:
        'function maxProductSubarray(nums) {\n  let hi = nums[0], lo = nums[0], ans = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    const x = nums[i], a = hi * x, b = lo * x;\n    hi = Math.max(x, a, b); lo = Math.min(x, a, b);\n    ans = Math.max(ans, hi);\n  }\n  return ans;\n}',
      cpp: 'class Solution {\npublic:\n    long long maxProductSubarray(vector<int>& nums) {\n        long long hi = nums[0], lo = nums[0], ans = nums[0];\n        for (size_t i = 1; i < nums.size(); i++) {\n            long long x = nums[i], a = hi * x, b = lo * x;\n            hi = max({x, a, b}); lo = min({x, a, b});\n            ans = max(ans, hi);\n        }\n        return ans;\n    }\n};',
    },
  }),
  stdioProblem({
    id: 'oa-stdio-balance-parens',
    title: 'OA Bracket Stress Validator (Stdio)',
    topicId: 'oa-readiness',
    difficulty: 'Easy',
    description:
      'Read integer T followed by T strings of (), [], {} on separate lines. For each line print YES if balanced, or NO if unbalanced.',
    input: 'Line 1: T. Next T lines: bracket strings.',
    output: 'T lines of YES or NO.',
    constraints: ['1 <= T <= 100', '1 <= length <= 10^4'],
    examples: [
      {
        input: '3\n()[]{}\n([)]\n{[]}\n',
        output: 'YES\nNO\nYES',
        explanation: 'Standard balanced bracket rules per line.',
      },
      { input: '1\n](\n', output: 'NO', explanation: 'Unmatched closer.' },
    ],
    edgeCases: ['Re-use fast line scanning cleanly across T queries'],
    prerequisites: ['oa-readiness', 'stacks'],
    hints: ['Check each query independently with an empty char stack and clear output lines.'],
    pattern: 'Multi-Case Stack Validation Stdio',
    complexity: { time: 'O(sum(len))', space: 'O(max len)', explanation: 'Linear scan per line.' },
    solution: {
      python:
        'import sys\nlines = [l.strip() for l in sys.stdin.read().splitlines() if l.strip()]\nif lines:\n    t = int(lines[0]); out = []\n    p = {"(":")","[":"]","{":"}"}\n    for s in lines[1:1+t]:\n        st = []; ok = True\n        for c in s:\n            if c in p: st.append(p[c])\n            elif not st or st.pop() != c: ok = False; break\n        out.append("YES" if ok and not st else "NO")\n    print("\\n".join(out))',
      javascript:
        'const fs = require("fs");\nconst lines = fs.readFileSync(0, "utf8").split(/\\r?\\n/).map((s) => s.trim()).filter(Boolean);\nif (lines.length) {\n  const t = Number(lines[0]), out = [];\n  const p = { "(":")", "[":"]", "{":"}" };\n  for (let i = 1; i <= t && i < lines.length; i++) {\n    const st = []; let ok = true;\n    for (const c of lines[i]) { if (p[c]) st.push(p[c]); else if (!st.length || st.pop() !== c) { ok = false; break; } }\n    out.push(ok && !st.length ? "YES" : "NO");\n  }\n  console.log(out.join("\\n"));\n}',
      cpp: "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int T; if (!(cin >> T)) return 0;\n    while (T--) {\n        string s, st; cin >> s; bool ok = true;\n        for (char c : s) {\n            if (c == '(') st.push_back(')');\n            else if (c == '[') st.push_back(']');\n            else if (c == '{') st.push_back('}');\n            else { if (st.empty() || st.back() != c) { ok = false; break; } st.pop_back(); }\n        }\n        cout << (ok && st.empty() ? \"YES\" : \"NO\") << \"\\n\";\n    }\n    return 0;\n}",
    },
  }),
];
