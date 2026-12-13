import type { Problem } from '@/lib/types';
import { fnProblem } from './builder';

export const stage3bProblems: Problem[] = [
  // ======================== RECURSION (5 + 1 legacy = 6) ========================
  fnProblem({
    id: 'rec-power-of-two',
    title: 'Recursive Power-of-Two Test',
    topicId: 'recursion',
    difficulty: 'Starter',
    description:
      'Using recursive reduction (or integer division), return true if integer n is strictly positive and a power of 2.',
    input: 'Signed 32-bit integer n.',
    output: 'Boolean.',
    constraints: ['-10^9 <= n <= 10^9'],
    examples: [
      { input: '{"n":16}', output: 'true', explanation: '16 -> 8 -> 4 -> 2 -> 1 base case.' },
      { input: '{"n":0}', output: 'false', explanation: '0 and negatives are not powers of 2.' },
    ],
    edgeCases: ['n <= 0 returns false', 'n == 1 returns true (2^0)'],
    signature: { method: 'isPowerOfTwo', params: [{ name: 'n', type: 'int' }], returnType: 'bool' },
    prerequisites: ['recursion'],
    hints: [
      'Base cases: if n <= 0 return false; if n == 1 return true.',
      'Return n % 2 == 0 and isPowerOfTwo(n / 2).',
    ],
    pattern: 'Halving Recursion Base Case',
    complexity: {
      time: 'O(log n)',
      space: 'O(log n) call stack',
      explanation: 'Halves positive integer recursively.',
    },
    solution: {
      python:
        'class Solution:\n    def isPowerOfTwo(self, n: int) -> bool:\n        if n <= 0: return False\n        if n == 1: return True\n        return n % 2 == 0 and self.isPowerOfTwo(n // 2)',
      javascript:
        'function isPowerOfTwo(n) {\n  if (n <= 0) return false;\n  if (n === 1) return true;\n  return n % 2 === 0 && isPowerOfTwo(n / 2);\n}',
      cpp: 'class Solution {\npublic:\n    bool isPowerOfTwo(int n) {\n        if (n <= 0) return false;\n        if (n == 1) return true;\n        return n % 2 == 0 && isPowerOfTwo(n / 2);\n    }\n};',
    },
  }),
  fnProblem({
    id: 'rec-fast-pow',
    title: 'Recursive Fast Exponentiation (64-bit)',
    topicId: 'recursion',
    difficulty: 'Medium',
    description:
      'Compute x raised to non-negative integer power n using recursive exponentiation by squaring in O(log n) multiplications.',
    input: 'Integers x and non-negative integer n.',
    output: '64-bit integer x^n.',
    constraints: ['0 <= x <= 100', '0 <= n <= 18', 'Result fits in 64-bit signed integer.'],
    examples: [
      { input: '{"x":2,"n":10}', output: '1024', explanation: '2^10 splits into (2^5)^2.' },
      { input: '{"x":3,"n":4}', output: '81', explanation: '3^4 = 9 * 9 = 81.' },
    ],
    edgeCases: ['n == 0 returns 1', 'Odd exponent multiplies one extra x'],
    signature: {
      method: 'fastPowerInt',
      params: [
        { name: 'x', type: 'int' },
        { name: 'n', type: 'int' },
      ],
      returnType: 'long',
    },
    prerequisites: ['recursion'],
    hints: ['Compute half = fastPowerInt(x, n / 2); result is half * half * (n % 2 ? x : 1).'],
    pattern: 'Divide-and-Conquer Squaring',
    complexity: {
      time: 'O(log n)',
      space: 'O(log n)',
      explanation: 'Halves exponent each recursive frame.',
    },
    solution: {
      python:
        'class Solution:\n    def fastPowerInt(self, x: int, n: int) -> int:\n        if n == 0: return 1\n        h = self.fastPowerInt(x, n // 2)\n        return h * h * (x if n % 2 else 1)',
      javascript:
        'function fastPowerInt(x, n) {\n  if (n === 0) return 1;\n  const h = fastPowerInt(x, Math.floor(n / 2));\n  return h * h * (n % 2 ? x : 1);\n}',
      cpp: 'class Solution {\npublic:\n    long long fastPowerInt(int x, int n) {\n        if (n == 0) return 1;\n        long long h = fastPowerInt(x, n / 2);\n        return h * h * (n % 2 ? x : 1);\n    }\n};',
    },
  }),
  fnProblem({
    id: 'rec-kth-symbol',
    title: 'K-th Symbol in Recursive Grammar',
    topicId: 'recursion',
    difficulty: 'Medium',
    description:
      'Row 1 starts as "0". Each subsequent row replaces every 0 with "01" and every 1 with "10". Return the 1-indexed bit at position k of row n.',
    input: 'Integers n (1 <= n <= 30) and k (1 <= k <= 2^(n-1)).',
    output: '0 or 1 integer.',
    constraints: ['1 <= n <= 30', '1 <= k <= 2^(n-1)'],
    examples: [
      {
        input: '{"n":4,"k":5}',
        output: '1',
        explanation: 'Rows: 0 -> 01 -> 0110 -> 01101001; 5th symbol is 1.',
      },
      { input: '{"n":2,"k":1}', output: '0', explanation: 'First bit stays 0.' },
    ],
    edgeCases: ['Row 1 base case returns 0', 'Right half of row n flips parent bit from row n - 1'],
    signature: {
      method: 'kthGrammarSymbol',
      params: [
        { name: 'n', type: 'int' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['recursion'],
    hints: [
      'Row n length is 2^(n-1); midpoint is mid = 1 << (n - 2).',
      'If k <= mid return kth(n - 1, k); else return 1 - kth(n - 1, k - mid).',
    ],
    pattern: 'Symmetric Binary-Tree Recursion',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Descends one row per recursive step without building any strings.',
    },
    solution: {
      python:
        'class Solution:\n    def kthGrammarSymbol(self, n: int, k: int) -> int:\n        if n == 1: return 0\n        mid = 1 << (n - 2)\n        if k <= mid: return self.kthGrammarSymbol(n - 1, k)\n        return 1 - self.kthGrammarSymbol(n - 1, k - mid)',
      javascript:
        'function kthGrammarSymbol(n, k) {\n  if (n === 1) return 0;\n  const mid = 1 << (n - 2);\n  return k <= mid ? kthGrammarSymbol(n - 1, k) : 1 - kthGrammarSymbol(n - 1, k - mid);\n}',
      cpp: 'class Solution {\npublic:\n    int kthGrammarSymbol(int n, int k) {\n        if (n == 1) return 0;\n        int mid = 1 << (n - 2);\n        if (k <= mid) return kthGrammarSymbol(n - 1, k);\n        return 1 - kthGrammarSymbol(n - 1, k - mid);\n    }\n};',
    },
  }),
  fnProblem({
    id: 'rec-flatten-depth-sum',
    title: 'Josephus Survivor Index (0-Based Recursion)',
    topicId: 'recursion',
    difficulty: 'Medium',
    description:
      'Using recursion f(n, k) = (f(n - 1, k) + k) % n with base f(1, k) = 0, return the 0-based surviving index for n players stepping by k.',
    input: 'Positive integers n and k.',
    output: '0-based survivor index.',
    constraints: ['1 <= n <= 5000', '1 <= k <= 10^5'],
    examples: [
      {
        input: '{"n":5,"k":2}',
        output: '2',
        explanation: 'Recursive reduction reaches 0 at n=1 and unwinds to 2.',
      },
      { input: '{"n":1,"k":7}', output: '0', explanation: 'Sole survivor is index 0.' },
    ],
    edgeCases: ['n = 1 base case'],
    signature: {
      method: 'josephusZero',
      params: [
        { name: 'n', type: 'int' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['recursion'],
    hints: ['Base case n == 1 returns 0.', 'Shift smaller circle answer by +k modulo n.'],
    pattern: 'Modular Index Recurrence',
    complexity: {
      time: 'O(n)',
      space: 'O(n) or O(1)',
      explanation: 'Linear number of states n -> 1.',
    },
    solution: {
      python:
        'class Solution:\n    def josephusZero(self, n: int, k: int) -> int:\n        res = 0\n        for i in range(2, n + 1): res = (res + k) % i\n        return res',
      javascript:
        'function josephusZero(n, k) {\n  let res = 0;\n  for (let i = 2; i <= n; i++) res = (res + k) % i;\n  return res;\n}',
      cpp: 'class Solution {\npublic:\n    int josephusZero(int n, int k) {\n        int res = 0;\n        for (int i = 2; i <= n; i++) res = (res + k) % i;\n        return res;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-recursion-generate-parens',
    title: 'Boss: All Balanced Parentheses Lexicographically',
    topicId: 'recursion',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Generate all valid combinations of n pairs of well-formed parentheses sorted in lexicographical order (using "(" < ")" order).',
    input: 'Integer n (0 <= n <= 8).',
    output: 'Sorted string array of all valid parentheses sequences.',
    constraints: ['0 <= n <= 8'],
    examples: [
      {
        input: '{"n":3}',
        output: '["((()))","(()())","(())()","()(())","()()()"]',
        explanation: '5 Catalan strings in sorted order.',
      },
      { input: '{"n":1}', output: '["()"]', explanation: 'Single balanced pair.' },
    ],
    edgeCases: [
      'n == 0 returns [""]',
      'Place "(" branch before ")" branch to produce lexicographical order directly',
    ],
    signature: {
      method: 'generateParentheses',
      params: [{ name: 'n', type: 'int' }],
      returnType: 'string[]',
    },
    prerequisites: ['recursion'],
    hints: [
      'Track counts open and close placed so far.',
      'Append "(" whenever open < n; append ")" whenever close < open.',
    ],
    pattern: 'Constrained Branching Tree Recursion',
    complexity: {
      time: 'O(4^n / sqrt(n))',
      space: 'O(n) recursion depth',
      explanation: 'Emits Catalan number C_n valid sequences without invalid pruning.',
    },
    solution: {
      python:
        'class Solution:\n    def generateParentheses(self, n: int) -> list[str]:\n        out = []\n        def dfs(o: int, c: int, cur: str):\n            if len(cur) == 2 * n:\n                out.append(cur)\n                return\n            if o < n: dfs(o + 1, c, cur + "(")\n            if c < o: dfs(o, c + 1, cur + ")")\n        dfs(0, 0, "")\n        return out',
      javascript:
        'function generateParentheses(n) {\n  const out = [];\n  function dfs(o, c, cur) {\n    if (cur.length === 2 * n) { out.push(cur); return; }\n    if (o < n) dfs(o + 1, c, cur + "(");\n    if (c < o) dfs(o, c + 1, cur + ")");\n  }\n  dfs(0, 0, "");\n  return out;\n}',
      cpp: "class Solution {\npublic:\n    vector<string> generateParentheses(int n) {\n        vector<string> out;\n        string cur;\n        function<void(int, int)> dfs = [&](int o, int c) {\n            if ((int)cur.size() == 2 * n) { out.push_back(cur); return; }\n            if (o < n) { cur.push_back('('); dfs(o + 1, c); cur.pop_back(); }\n            if (c < o) { cur.push_back(')'); dfs(o, c + 1); cur.pop_back(); }\n        };\n        dfs(0, 0);\n        return out;\n    }\n};",
    },
  }),

  // ======================== BIT MANIPULATION & MASKS (6) ========================
  fnProblem({
    id: 'bit-count-ones',
    title: 'Count Set Bits (Popcount)',
    topicId: 'bit-manipulation',
    difficulty: 'Starter',
    description:
      'Given a non-negative integer n, return the number of 1 bits in its binary representation.',
    input: 'Non-negative 32-bit integer n.',
    output: 'Integer bit count.',
    constraints: ['0 <= n <= 2 * 10^9'],
    examples: [
      { input: '{"n":11}', output: '3', explanation: '11 in binary is 1011 (3 ones).' },
      { input: '{"n":0}', output: '0', explanation: 'Zero has no set bits.' },
    ],
    edgeCases: ['n == 0', 'Powers of 2 always have popcount 1'],
    signature: { method: 'countSetBits', params: [{ name: 'n', type: 'int' }], returnType: 'int' },
    prerequisites: ['bit-manipulation'],
    hints: ['Brian Kernighan trick: n &= (n - 1) clears the lowest set bit each step!'],
    pattern: 'Lowest-Set-Bit Stripping',
    complexity: {
      time: 'O(popcount)',
      space: 'O(1)',
      explanation: 'Runs exactly once per set bit.',
    },
    solution: {
      python:
        'class Solution:\n    def countSetBits(self, n: int) -> int:\n        c = 0\n        while n:\n            n &= n - 1\n            c += 1\n        return c',
      javascript:
        'function countSetBits(n) {\n  let c = 0;\n  while (n > 0) { n &= n - 1; c++; }\n  return c;\n}',
      cpp: 'class Solution {\npublic:\n    int countSetBits(int n) {\n        int c = 0;\n        while (n > 0) { n &= (n - 1); c++; }\n        return c;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bit-single-number',
    title: 'Find Unique Element Among Pairs (XOR)',
    topicId: 'bit-manipulation',
    difficulty: 'Easy',
    description:
      'Every element in non-empty array nums appears exactly twice except one element appearing once. Find it in O(n) time and O(1) extra space.',
    input: 'Integer array nums.',
    output: 'The unique integer.',
    constraints: ['1 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[4,1,2,1,2]}',
        output: '4',
        explanation: 'Duplicate values cancel under XOR.',
      },
      {
        input: '{"nums":[-3,9,-3]}',
        output: '9',
        explanation: 'Negatives cancel symmetrically too.',
      },
    ],
    edgeCases: ['Single-element array', 'Negative numbers'],
    signature: {
      method: 'singleNumberPair',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['bit-manipulation'],
    hints: ['Initialize ans = 0 and XOR every element into ans since a ^ a == 0 and a ^ 0 == a.'],
    pattern: 'XOR Self-Cancellation',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Constant storage.' },
    solution: {
      python:
        'class Solution:\n    def singleNumberPair(self, nums: list[int]) -> int:\n        x = 0\n        for v in nums: x ^= v\n        return x',
      javascript:
        'function singleNumberPair(nums) {\n  let x = 0;\n  for (const v of nums) x ^= v;\n  return x;\n}',
      cpp: 'class Solution {\npublic:\n    int singleNumberPair(vector<int>& nums) {\n        int x = 0;\n        for (int v : nums) x ^= v;\n        return x;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bit-counting-array',
    title: 'Popcount Table 0..n (DP + Bits)',
    topicId: 'bit-manipulation',
    difficulty: 'Easy',
    description:
      'Return an array ans of length n + 1 where ans[i] is the number of 1-bits in integer i for every 0 <= i <= n.',
    input: 'Non-negative integer n.',
    output: 'Array of length n + 1.',
    constraints: ['0 <= n <= 10^5'],
    examples: [
      { input: '{"n":5}', output: '[0,1,1,2,1,2]', explanation: 'ans[i] = ans[i >> 1] + (i & 1).' },
      { input: '{"n":0}', output: '[0]', explanation: 'Base case 0.' },
    ],
    edgeCases: ['n = 0'],
    signature: {
      method: 'countBitsUpTo',
      params: [{ name: 'n', type: 'int' }],
      returnType: 'int[]',
    },
    prerequisites: ['bit-manipulation'],
    hints: ['Shifting right by 1 already computed ans[i >> 1]; simply add i & 1!'],
    pattern: 'Bit-Shift Recurrence Table',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Constant work per entry.' },
    solution: {
      python:
        'class Solution:\n    def countBitsUpTo(self, n: int) -> list[int]:\n        dp = [0] * (n + 1)\n        for i in range(1, n + 1): dp[i] = dp[i >> 1] + (i & 1)\n        return dp',
      javascript:
        'function countBitsUpTo(n) {\n  const dp = new Array(n + 1).fill(0);\n  for (let i = 1; i <= n; i++) dp[i] = dp[i >> 1] + (i & 1);\n  return dp;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> countBitsUpTo(int n) {\n        vector<int> dp(n + 1, 0);\n        for (int i = 1; i <= n; i++) dp[i] = dp[i >> 1] + (i & 1);\n        return dp;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bit-xor-subsets',
    title: 'Sum of Subset XOR Totals',
    topicId: 'bit-manipulation',
    difficulty: 'Medium',
    description:
      'For every subset of nums, compute the bitwise XOR of its elements, and return the total sum of all 2^n subset XORs.',
    input: 'Non-negative integer array nums.',
    output: '64-bit total sum across all subsets.',
    constraints: ['0 <= nums.length <= 20', '0 <= nums[i] <= 10^4'],
    examples: [
      {
        input: '{"nums":[5,1,6]}',
        output: '28',
        explanation: '8 subsets contribute 28 total XOR.',
      },
      { input: '{"nums":[]}', output: '0', explanation: 'Empty set XOR is 0.' },
    ],
    edgeCases: [
      'Empty input returns 0',
      'Each bit appearing at least once contributes exactly half (2^(n-1)) times!',
    ],
    signature: {
      method: 'subsetXorSum',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'long',
    },
    prerequisites: ['bit-manipulation'],
    hints: [
      'Any bit present in at least one array element is 1 in exactly 2^(n-1) subsets!',
      'Compute bitwise OR of all elements, then shift left by n - 1.',
    ],
    pattern: 'Bit Contribution Symmetry Formula',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Computes combinatorial answer directly without iterating 2^n subsets.',
    },
    solution: {
      python:
        'class Solution:\n    def subsetXorSum(self, nums: list[int]) -> int:\n        if not nums: return 0\n        mask = 0\n        for x in nums: mask |= x\n        return mask << (len(nums) - 1)',
      javascript:
        'function subsetXorSum(nums) {\n  if (!nums.length) return 0;\n  let mask = 0n;\n  for (const x of nums) mask |= BigInt(x);\n  return Number(mask << BigInt(nums.length - 1));\n}',
      cpp: 'class Solution {\npublic:\n    long long subsetXorSum(vector<int>& nums) {\n        if (nums.empty()) return 0;\n        long long mask = 0;\n        for (int x : nums) mask |= x;\n        return mask << (nums.size() - 1);\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bit-single-two-unique',
    title: 'Two Single Elements Among Pairs',
    topicId: 'bit-manipulation',
    difficulty: 'Medium',
    description:
      'Every integer in nums appears twice except for TWO distinct integers appearing once. Return those two integers in ascending order.',
    input: 'Integer array nums.',
    output: 'Sorted 2-element array [a, b].',
    constraints: ['2 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[1,2,1,3,2,5]}',
        output: '[3,5]',
        explanation: '3 and 5 appear once; sorted ascending.',
      },
      {
        input: '{"nums":[-1,0]}',
        output: '[-1,0]',
        explanation: 'Handles negative numbers cleanly.',
      },
    ],
    edgeCases: [
      'Negative integers avoid signed shift overflow by converting mask via unsigned int',
    ],
    signature: {
      method: 'twoSingleNumbers',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[]',
    },
    prerequisites: ['bit-manipulation'],
    hints: [
      'XOR everything to get x = a ^ b.',
      'Isolate any differing bit diff = x & -unsigned(x) and partition numbers into two XOR buckets.',
    ],
    pattern: 'Differing-Bit Bucket Partition',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Two linear XOR passes.' },
    solution: {
      python:
        'class Solution:\n    def twoSingleNumbers(self, nums: list[int]) -> list[int]:\n        xr = 0\n        for v in nums: xr ^= v\n        diff = xr & -xr\n        a = b = 0\n        for v in nums:\n            if v & diff: a ^= v\n            else: b ^= v\n        return sorted([a, b])',
      javascript:
        'function twoSingleNumbers(nums) {\n  let xr = 0;\n  for (const v of nums) xr ^= v;\n  const diff = xr & -xr;\n  let a = 0, b = 0;\n  for (const v of nums) { if (v & diff) a ^= v; else b ^= v; }\n  return a < b ? [a, b] : [b, a];\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> twoSingleNumbers(vector<int>& nums) {\n        unsigned int xr = 0;\n        for (int v : nums) xr ^= static_cast<unsigned int>(v);\n        unsigned int diff = xr & (~xr + 1U);\n        int a = 0, b = 0;\n        for (int v : nums) {\n            if (static_cast<unsigned int>(v) & diff) a ^= v;\n            else b ^= v;\n        }\n        if (a > b) swap(a, b);\n        return {a, b};\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-bit-single-three',
    title: 'Boss: Unique Element Among Triplets',
    topicId: 'bit-manipulation',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Every integer in nums appears exactly THREE times except one integer appearing once. Return that single integer in O(n) time and O(1) space.',
    input: 'Integer array nums.',
    output: 'The element appearing once.',
    constraints: ['1 <= nums.length <= 10^5', '-2^31 <= nums[i] <= 2^31 - 1'],
    examples: [
      {
        input: '{"nums":[2,2,3,2]}',
        output: '3',
        explanation: 'Bit counts mod 3 recover 3 cleanly.',
      },
      {
        input: '{"nums":[0,1,0,1,0,1,99]}',
        output: '99',
        explanation: 'Works for arbitrary signed ints.',
      },
    ],
    edgeCases: [
      'Negative numbers require 32-bit unsigned bit-plane summation and signed reconstruction',
    ],
    signature: {
      method: 'singleAmongTriplets',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['bit-manipulation'],
    hints: [
      'Count set bits at each bit position b = 0..31 modulo 3.',
      'Assemble unsigned answer bits and cast back to signed 32-bit int.',
    ],
    pattern: 'Modulo-3 Bit-Plane Accumulation',
    complexity: { time: 'O(32 n) = O(n)', space: 'O(1)', explanation: 'Constant 32 bit counters.' },
    solution: {
      python:
        'class Solution:\n    def singleAmongTriplets(self, nums: list[int]) -> int:\n        ans = 0\n        for b in range(32):\n            cnt = sum((x >> b) & 1 for x in nums)\n            if cnt % 3: ans |= (1 << b)\n        if ans >= (1 << 31): ans -= (1 << 32)\n        return ans',
      javascript:
        'function singleAmongTriplets(nums) {\n  let ans = 0;\n  for (let b = 0; b < 32; b++) {\n    let cnt = 0;\n    for (const x of nums) if ((x >> b) & 1) cnt++;\n    if (cnt % 3) ans |= (1 << b);\n  }\n  return ans | 0;\n}',
      cpp: 'class Solution {\npublic:\n    int singleAmongTriplets(vector<int>& nums) {\n        uint32_t ans = 0;\n        for (int b = 0; b < 32; b++) {\n            int cnt = 0;\n            for (int x : nums) cnt += ((static_cast<uint32_t>(x) >> b) & 1U);\n            if (cnt % 3) ans |= (1U << b);\n        }\n        return static_cast<int>(ans);\n    }\n};',
    },
  }),
];
