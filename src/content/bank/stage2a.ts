import type { Problem } from '@/lib/types';
import { fnProblem } from './builder';

export const stage2aProblems: Problem[] = [
  // ======================== ARRAYS (7 + 2 legacy = 9) ========================
  fnProblem({
    id: 'arr-running-max',
    title: 'Running Prefix Maximum',
    topicId: 'arrays',
    difficulty: 'Starter',
    description: 'Given an integer array nums, return a list out where out[i] is max(nums[0..i]).',
    input: 'Integer array nums.',
    output: 'Array of running maximums.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[3,1,4,2,5]}',
        output: '[3,3,4,4,5]',
        explanation: 'Tracks peak value seen from left up to i.',
      },
      {
        input: '{"nums":[-4,-2,-9]}',
        output: '[-4,-2,-2]',
        explanation: 'Negative values tracked accurately.',
      },
    ],
    edgeCases: ['Empty input returns []', 'All negative elements'],
    signature: {
      method: 'runningMax',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[]',
    },
    prerequisites: ['arrays'],
    hints: ['Initialize cur = nums[0] if non-empty.', 'Update cur = max(cur, x) and append cur.'],
    pattern: 'Running Array State',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'One linear scan producing output array.',
    },
    solution: {
      python:
        'class Solution:\n    def runningMax(self, nums: list[int]) -> list[int]:\n        if not nums: return []\n        cur = nums[0]\n        out = []\n        for x in nums:\n            if x > cur: cur = x\n            out.append(cur)\n        return out',
      javascript:
        'function runningMax(nums) {\n  if (!nums.length) return [];\n  let cur = nums[0];\n  return nums.map((x) => (cur = Math.max(cur, x)));\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> runningMax(vector<int>& nums) {\n        if (nums.empty()) return {};\n        int cur = nums[0];\n        vector<int> out;\n        out.reserve(nums.size());\n        for (int x : nums) { cur = max(cur, x); out.push_back(cur); }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'arr-move-zeroes',
    title: 'Move Zeroes Preserving Order',
    topicId: 'arrays',
    difficulty: 'Easy',
    description:
      'Move all 0 values in nums to the end in place while maintaining the relative order of non-zero elements.',
    input: 'Integer array nums.',
    output: 'Mutated nums array.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[0,1,0,3,12]}',
        output: '[1,3,12,0,0]',
        explanation: '1, 3, 12 stay in order; two zeros placed at end.',
      },
      { input: '{"nums":[0,0]}', output: '[0,0]', explanation: 'All zeros stay valid.' },
    ],
    edgeCases: ['No zeros present', 'Leading zeros only', 'Empty array'],
    signature: {
      method: 'moveZeroes',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[]',
      inPlace: true,
    },
    prerequisites: ['arrays'],
    hints: [
      'Keep write pointer w = 0 for next non-zero destination.',
      'Swap nums[w] and nums[r] whenever nums[r] != 0.',
    ],
    pattern: 'Read/Write In-Place Partition',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Single pass with write cursor.' },
    solution: {
      python:
        'class Solution:\n    def moveZeroes(self, nums: list[int]) -> None:\n        w = 0\n        for r in range(len(nums)):\n            if nums[r] != 0:\n                nums[w], nums[r] = nums[r], nums[w]\n                w += 1',
      javascript:
        'function moveZeroes(nums) {\n  let w = 0;\n  for (let r = 0; r < nums.length; r++) {\n    if (nums[r] !== 0) { [nums[w], nums[r]] = [nums[r], nums[w]]; w++; }\n  }\n}',
      cpp: 'class Solution {\npublic:\n    void moveZeroes(vector<int>& nums) {\n        int w = 0;\n        for (int r = 0; r < (int)nums.size(); r++) {\n            if (nums[r] != 0) swap(nums[w++], nums[r]);\n        }\n    }\n};',
    },
  }),
  fnProblem({
    id: 'arr-rotate-right',
    title: 'Cyclic Rotate Right by K',
    topicId: 'arrays',
    difficulty: 'Easy',
    description: 'Rotate nums right by k positions in place using O(1) extra space.',
    input: 'Array nums and non-negative integer k.',
    output: 'Rotated array nums.',
    constraints: ['0 <= nums.length <= 10^5', '0 <= k <= 10^9'],
    examples: [
      {
        input: '{"nums":[1,2,3,4,5],"k":2}',
        output: '[4,5,1,2,3]',
        explanation: 'Last 2 elements wrap to front.',
      },
      { input: '{"nums":[1,2],"k":5}', output: '[2,1]', explanation: '5 % 2 = 1 right shift.' },
    ],
    edgeCases: ['k >= nums.length', 'k == 0', 'Empty array'],
    signature: {
      method: 'rotateRight',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int[]',
      inPlace: true,
    },
    prerequisites: ['arrays'],
    hints: ['Reduce k %= n first.', 'Reverse all elements, reverse [0, k), then reverse [k, n).'],
    pattern: 'Triple Array Reversal',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Three in-place reversals.' },
    solution: {
      python:
        'class Solution:\n    def rotateRight(self, nums: list[int], k: int) -> None:\n        n = len(nums)\n        if n == 0: return\n        k %= n\n        nums[:] = nums[-k:] + nums[:-k] if k else nums[:]',
      javascript:
        'function rotateRight(nums, k) {\n  const n = nums.length;\n  if (!n) return;\n  k %= n;\n  const rev = (l, r) => { while (l < r) { [nums[l], nums[r]] = [nums[r], nums[l]]; l++; r--; } };\n  rev(0, n - 1); rev(0, k - 1); rev(k, n - 1);\n}',
      cpp: 'class Solution {\npublic:\n    void rotateRight(vector<int>& nums, int k) {\n        int n = (int)nums.size();\n        if (!n) return;\n        k %= n;\n        reverse(nums.begin(), nums.end());\n        reverse(nums.begin(), nums.begin() + k);\n        reverse(nums.begin() + k, nums.end());\n    }\n};',
    },
  }),
  fnProblem({
    id: 'arr-product-except-self',
    title: 'Product Excluding Current Index',
    topicId: 'arrays',
    difficulty: 'Medium',
    description:
      'Return an array ans where ans[i] equals the product of all elements of nums except nums[i], without using division.',
    input: 'Integer array nums.',
    output: 'Array of 64-bit products.',
    constraints: ['2 <= nums.length <= 10^5', 'Products fit in 64-bit signed integer.'],
    examples: [
      {
        input: '{"nums":[1,2,3,4]}',
        output: '[24,12,8,6]',
        explanation: 'Prefix * suffix at every index.',
      },
      {
        input: '{"nums":[-1,1,0,-3,3]}',
        output: '[0,0,9,0,0]',
        explanation: 'Zero kills every other product except its own position.',
      },
    ],
    edgeCases: ['One zero in array', 'Two zeros yield all zeros'],
    signature: {
      method: 'productExceptSelf',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'long[]',
    },
    prerequisites: ['arrays'],
    hints: [
      'First fill ans[i] with product of elements strictly left of i.',
      'Sweep right-to-left multiplying by a running suffix product.',
    ],
    pattern: 'Prefix * Suffix Split',
    complexity: {
      time: 'O(n)',
      space: 'O(1) extra',
      explanation: 'Two linear passes over output buffer.',
    },
    solution: {
      python:
        'class Solution:\n    def productExceptSelf(self, nums: list[int]) -> list[int]:\n        n = len(nums)\n        out = [1] * n\n        p = 1\n        for i in range(n):\n            out[i] = p\n            p *= nums[i]\n        s = 1\n        for i in range(n - 1, -1, -1):\n            out[i] *= s\n            s *= nums[i]\n        return out',
      javascript:
        'function productExceptSelf(nums) {\n  const n = nums.length, out = new Array(n).fill(1);\n  let p = 1;\n  for (let i = 0; i < n; i++) { out[i] = p; p *= nums[i]; }\n  let s = 1;\n  for (let i = n - 1; i >= 0; i--) { out[i] *= s; s *= nums[i]; }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<long long> productExceptSelf(vector<int>& nums) {\n        int n = (int)nums.size();\n        vector<long long> out(n, 1);\n        long long p = 1;\n        for (int i = 0; i < n; i++) { out[i] = p; p *= nums[i]; }\n        long long s = 1;\n        for (int i = n - 1; i >= 0; i--) { out[i] *= s; s *= nums[i]; }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'arr-longest-mountain',
    title: 'Longest Strict Mountain Length',
    topicId: 'arrays',
    difficulty: 'Medium',
    description:
      'A mountain subarray has length >= 3 with strictly increasing elements up to a peak, followed by strictly decreasing elements down from that peak. Return the length of the longest mountain subarray, or 0 if none exists.',
    input: 'Integer array arr.',
    output: 'Maximum mountain length.',
    constraints: ['0 <= arr.length <= 10^5'],
    examples: [
      { input: '{"arr":[2,1,4,7,3,2,5]}', output: '5', explanation: '[1,4,7,3,2] peaks at 7.' },
      { input: '{"arr":[2,2,2]}', output: '0', explanation: 'Flat plateaus are not strict peaks.' },
    ],
    edgeCases: ['Purely monotonic array returns 0', 'Multiple valleys back-to-back share endpoint'],
    signature: {
      method: 'longestMountain',
      params: [{ name: 'arr', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['arrays'],
    hints: [
      'Only expand outward from strict local peaks arr[i-1] < arr[i] > arr[i+1].',
      'Skip the descending right slope when advancing i to maintain O(n) total work.',
    ],
    pattern: 'Peak Expansion Traversal',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Disjoint slopes ensure linear runtime.',
    },
    solution: {
      python:
        'class Solution:\n    def longestMountain(self, arr: list[int]) -> int:\n        n, best, i = len(arr), 0, 1\n        while i < n - 1:\n            if arr[i - 1] < arr[i] > arr[i + 1]:\n                l, r = i - 1, i + 1\n                while l > 0 and arr[l - 1] < arr[l]: l -= 1\n                while r < n - 1 and arr[r] > arr[r + 1]: r += 1\n                best = max(best, r - l + 1)\n                i = r + 1\n            else:\n                i += 1\n        return best',
      javascript:
        'function longestMountain(arr) {\n  let best = 0, n = arr.length;\n  for (let i = 1; i < n - 1; ) {\n    if (arr[i - 1] < arr[i] && arr[i] > arr[i + 1]) {\n      let l = i - 1, r = i + 1;\n      while (l > 0 && arr[l - 1] < arr[l]) l--;\n      while (r < n - 1 && arr[r] > arr[r + 1]) r++;\n      best = Math.max(best, r - l + 1);\n      i = r + 1;\n    } else i++;\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    int longestMountain(vector<int>& arr) {\n        int n = (int)arr.size(), best = 0;\n        for (int i = 1; i < n - 1;) {\n            if (arr[i - 1] < arr[i] && arr[i] > arr[i + 1]) {\n                int l = i - 1, r = i + 1;\n                while (l > 0 && arr[l - 1] < arr[l]) l--;\n                while (r < n - 1 && arr[r] > arr[r + 1]) r++;\n                best = max(best, r - l + 1);\n                i = r + 1;\n            } else i++;\n        }\n        return best;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'arr-first-missing-positive',
    title: 'Smallest Missing Positive Integer',
    topicId: 'arrays',
    difficulty: 'Hard',
    description:
      'Given an unsorted array nums, find the smallest positive integer (>= 1) missing from nums in O(n) time and O(1) extra space.',
    input: 'Integer array nums.',
    output: 'Smallest missing positive integer.',
    constraints: ['0 <= nums.length <= 10^5', '-10^9 <= nums[i] <= 10^9'],
    examples: [
      { input: '{"nums":[3,4,-1,1]}', output: '2', explanation: '1 is present, 2 is absent.' },
      { input: '{"nums":[1,2,3]}', output: '4', explanation: 'All 1..n exist, so n + 1 = 4.' },
    ],
    edgeCases: [
      'Empty array returns 1',
      'Duplicates causing swap infinite loops if not guarded by nums[idx] != nums[i]',
    ],
    signature: {
      method: 'firstMissingPositive',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['arrays'],
    hints: [
      'Cyclic placement: while 1 <= x <= n and nums[x - 1] != x, swap nums[i] into index x - 1.',
      'Scan for the first index i with nums[i] != i + 1.',
    ],
    pattern: 'Cyclic Index Placement',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Each swap places at least one number in its final home index.',
    },
    solution: {
      python:
        'class Solution:\n    def firstMissingPositive(self, nums: list[int]) -> int:\n        n = len(nums)\n        for i in range(n):\n            while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:\n                j = nums[i] - 1\n                nums[i], nums[j] = nums[j], nums[i]\n        for i in range(n):\n            if nums[i] != i + 1:\n                return i + 1\n        return n + 1',
      javascript:
        'function firstMissingPositive(nums) {\n  const n = nums.length;\n  for (let i = 0; i < n; i++) {\n    while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {\n      const j = nums[i] - 1;\n      [nums[i], nums[j]] = [nums[j], nums[i]];\n    }\n  }\n  for (let i = 0; i < n; i++) if (nums[i] !== i + 1) return i + 1;\n  return n + 1;\n}',
      cpp: 'class Solution {\npublic:\n    int firstMissingPositive(vector<int>& nums) {\n        int n = (int)nums.size();\n        for (int i = 0; i < n; i++) {\n            while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {\n                swap(nums[i], nums[nums[i] - 1]);\n            }\n        }\n        for (int i = 0; i < n; i++) if (nums[i] != i + 1) return i + 1;\n        return n + 1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-arrays-merge-overlap-max',
    title: 'Boss: Split Into Max Sorted Chunks',
    topicId: 'arrays',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Given an array chunks representing a permutation of 0..n-1 (or arbitrary integers where sorting each piece independently sorts the whole array), find the maximum number of contiguous chunks you can partition nums into so that individually sorting every chunk and concatenating equals sorting the entire array.',
    input: 'Integer array nums.',
    output: 'Maximum number of valid partitions.',
    constraints: ['1 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[2,1,3,4,4]}',
        output: '4',
        explanation: 'Split [2,1] | [3] | [4] | [4] -> [1,2,3,4,4].',
      },
      {
        input: '{"nums":[5,4,3,2,1]}',
        output: '1',
        explanation: 'Reverse order requires 1 whole chunk.',
      },
    ],
    edgeCases: ['All identical values allow n chunks', 'Single element gives 1'],
    signature: {
      method: 'maxSortedChunks',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['arrays'],
    hints: [
      'Precompute suffixMin[i] = min of nums[i..n-1].',
      'A cut after i is valid iff prefixMax[i] <= suffixMin[i+1].',
    ],
    pattern: 'Prefix-Max / Suffix-Min Partition Invariant',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Precomputes suffix minima then counts valid partition boundaries in O(n).',
    },
    solution: {
      python:
        'class Solution:\n    def maxSortedChunks(self, nums: list[int]) -> int:\n        n = len(nums)\n        smin = [0] * n\n        smin[-1] = nums[-1]\n        for i in range(n - 2, -1, -1):\n            smin[i] = min(smin[i + 1], nums[i])\n        cuts, pmax = 1, nums[0]\n        for i in range(n - 1):\n            pmax = max(pmax, nums[i])\n            if pmax <= smin[i + 1]:\n                cuts += 1\n        return cuts',
      javascript:
        'function maxSortedChunks(nums) {\n  const n = nums.length;\n  const smin = new Array(n);\n  smin[n - 1] = nums[n - 1];\n  for (let i = n - 2; i >= 0; i--) smin[i] = Math.min(smin[i + 1], nums[i]);\n  let cuts = 1, pmax = nums[0];\n  for (let i = 0; i < n - 1; i++) {\n    pmax = Math.max(pmax, nums[i]);\n    if (pmax <= smin[i + 1]) cuts++;\n  }\n  return cuts;\n}',
      cpp: 'class Solution {\npublic:\n    int maxSortedChunks(vector<int>& nums) {\n        int n = (int)nums.size();\n        vector<int> smin(n);\n        smin[n - 1] = nums[n - 1];\n        for (int i = n - 2; i >= 0; i--) smin[i] = min(smin[i + 1], nums[i]);\n        int cuts = 1, pmax = nums[0];\n        for (int i = 0; i < n - 1; i++) {\n            pmax = max(pmax, nums[i]);\n            if (pmax <= smin[i + 1]) cuts++;\n        }\n        return cuts;\n    }\n};',
    },
  }),

  // ======================== 2D MATRICES & GRIDS (7) ========================
  fnProblem({
    id: 'matrix-diagonal-sum',
    title: 'Matrix Diagonals Total',
    topicId: 'matrices',
    difficulty: 'Easy',
    description:
      'Given an n x n square matrix mat, return the sum of the main diagonal and anti-diagonal elements without double-counting the center cell when n is odd.',
    input: 'Square 2D integer matrix mat.',
    output: 'Integer diagonal sum.',
    constraints: ['1 <= n <= 500'],
    examples: [
      {
        input: '{"mat":[[1,2,3],[4,5,6],[7,8,9]]}',
        output: '25',
        explanation: '(1+5+9)+(3+7) = 25; center 5 counted once.',
      },
      { input: '{"mat":[[5]]}', output: '5', explanation: '1x1 center counted once.' },
    ],
    edgeCases: ['1x1 matrix', 'Even n has no shared center', 'Negative cell values'],
    signature: {
      method: 'diagonalSum',
      params: [{ name: 'mat', type: 'int[][]' }],
      returnType: 'int',
    },
    prerequisites: ['matrices'],
    hints: [
      'Add mat[i][i] and mat[i][n - 1 - i] for each row i.',
      'Subtract mat[n/2][n/2] if n is odd.',
    ],
    pattern: 'Diagonal Coordinate Mapping',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Touches only 2n diagonal entries instead of n^2.',
    },
    solution: {
      python:
        'class Solution:\n    def diagonalSum(self, mat: list[list[int]]) -> int:\n        n = len(mat)\n        total = sum(mat[i][i] + mat[i][n - 1 - i] for i in range(n))\n        if n % 2:\n            total -= mat[n // 2][n // 2]\n        return total',
      javascript:
        'function diagonalSum(mat) {\n  const n = mat.length;\n  let total = 0;\n  for (let i = 0; i < n; i++) total += mat[i][i] + mat[i][n - 1 - i];\n  if (n % 2 === 1) total -= mat[n >> 1][n >> 1];\n  return total;\n}',
      cpp: 'class Solution {\npublic:\n    int diagonalSum(vector<vector<int>>& mat) {\n        int n = (int)mat.size(), total = 0;\n        for (int i = 0; i < n; i++) total += mat[i][i] + mat[i][n - 1 - i];\n        if (n % 2) total -= mat[n / 2][n / 2];\n        return total;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'matrix-rotate-clockwise',
    title: 'Rotate Square Matrix 90 Degrees',
    topicId: 'matrices',
    difficulty: 'Medium',
    description: 'Rotate an n x n square matrix 90 degrees clockwise in place.',
    input: 'Square 2D integer matrix matrix.',
    output: 'Mutated 90-degree rotated matrix.',
    constraints: ['1 <= n <= 200'],
    examples: [
      {
        input: '{"matrix":[[1,2,3],[4,5,6],[7,8,9]]}',
        output: '[[7,4,1],[8,5,2],[9,6,3]]',
        explanation: 'Transpose then reverse each row.',
      },
      {
        input: '{"matrix":[[1,2],[3,4]]}',
        output: '[[3,1],[4,2]]',
        explanation: '2x2 rotated clockwise.',
      },
    ],
    edgeCases: ['1x1 matrix stays unchanged', 'Only swap upper triangle j > i during transpose'],
    signature: {
      method: 'rotateClockwise',
      params: [{ name: 'matrix', type: 'int[][]' }],
      returnType: 'int[][]',
      inPlace: true,
    },
    prerequisites: ['matrices'],
    hints: [
      'Step 1: swap matrix[r][c] with matrix[c][r] for c > r.',
      'Step 2: reverse each row horizontally.',
    ],
    pattern: 'Transpose + Row Reflection',
    complexity: { time: 'O(n^2)', space: 'O(1)', explanation: 'Two in-place matrix symmetries.' },
    solution: {
      python:
        'class Solution:\n    def rotateClockwise(self, matrix: list[list[int]]) -> None:\n        n = len(matrix)\n        for r in range(n):\n            for c in range(r + 1, n):\n                matrix[r][c], matrix[c][r] = matrix[c][r], matrix[r][c]\n        for row in matrix:\n            row.reverse()',
      javascript:
        'function rotateClockwise(matrix) {\n  const n = matrix.length;\n  for (let r = 0; r < n; r++)\n    for (let c = r + 1; c < n; c++) [matrix[r][c], matrix[c][r]] = [matrix[c][r], matrix[r][c]];\n  for (const row of matrix) row.reverse();\n}',
      cpp: 'class Solution {\npublic:\n    void rotateClockwise(vector<vector<int>>& matrix) {\n        int n = (int)matrix.size();\n        for (int r = 0; r < n; r++)\n            for (int c = r + 1; c < n; c++) swap(matrix[r][c], matrix[c][r]);\n        for (auto& row : matrix) reverse(row.begin(), row.end());\n    }\n};',
    },
  }),
  fnProblem({
    id: 'matrix-transpose-rect',
    title: 'Transpose Rectangular Grid',
    topicId: 'matrices',
    difficulty: 'Easy',
    description: 'Given an m x n grid, return its n x m transpose where out[c][r] = grid[r][c].',
    input: 'Rectangular 2D array grid.',
    output: 'Transposed 2D array.',
    constraints: ['1 <= m, n <= 500'],
    examples: [
      {
        input: '{"grid":[[1,2,3],[4,5,6]]}',
        output: '[[1,4],[2,5],[3,6]]',
        explanation: '2x3 becomes 3x2.',
      },
      { input: '{"grid":[[7]]}', output: '[[7]]', explanation: '1x1 unchanged.' },
    ],
    edgeCases: ['Non-square dimensions m != n'],
    signature: {
      method: 'transposeGrid',
      params: [{ name: 'grid', type: 'int[][]' }],
      returnType: 'int[][]',
    },
    prerequisites: ['matrices'],
    hints: ['Allocate c rows each of size r.', 'Assign out[c][r] = grid[r][c].'],
    pattern: 'Coordinate Remapping',
    complexity: {
      time: 'O(m * n)',
      space: 'O(m * n)',
      explanation: 'Allocates transposed n x m output matrix.',
    },
    solution: {
      python:
        'class Solution:\n    def transposeGrid(self, grid: list[list[int]]) -> list[list[int]]:\n        m, n = len(grid), len(grid[0])\n        return [[grid[r][c] for r in range(m)] for c in range(n)]',
      javascript:
        'function transposeGrid(grid) {\n  const m = grid.length, n = grid[0].length;\n  return Array.from({ length: n }, (_, c) => Array.from({ length: m }, (_, r) => grid[r][c]));\n}',
      cpp: 'class Solution {\npublic:\n    vector<vector<int>> transposeGrid(vector<vector<int>>& grid) {\n        int m = (int)grid.size(), n = (int)grid[0].size();\n        vector<vector<int>> out(n, vector<int>(m));\n        for (int r = 0; r < m; r++)\n            for (int c = 0; c < n; c++) out[c][r] = grid[r][c];\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'matrix-search-sorted-grid',
    title: 'Search Row-Col Sorted Matrix',
    topicId: 'matrices',
    difficulty: 'Medium',
    description:
      'Every row is sorted left-to-right and every column is sorted top-to-bottom. Return true if target appears in mat in O(m + n) time.',
    input: 'Sorted 2D integer matrix mat and integer target.',
    output: 'Boolean indicating presence of target.',
    constraints: ['1 <= m, n <= 500'],
    examples: [
      {
        input: '{"mat":[[1,4,7],[2,5,8],[3,6,9]],"target":5}',
        output: 'true',
        explanation: 'Top-right staircase search finds 5.',
      },
      {
        input: '{"mat":[[1,4],[2,5]],"target":3}',
        output: 'false',
        explanation: 'Eliminates rows and columns cleanly.',
      },
    ],
    edgeCases: ['Target smaller than top-left or larger than bottom-right', '1xn or mx1 strip'],
    signature: {
      method: 'searchSortedMatrix',
      params: [
        { name: 'mat', type: 'int[][]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'bool',
    },
    prerequisites: ['matrices'],
    hints: [
      'Start at top-right corner r = 0, c = cols - 1.',
      'If mat[r][c] > target decrement c--; if < target increment r++.',
    ],
    pattern: 'Staircase Elimination',
    complexity: {
      time: 'O(m + n)',
      space: 'O(1)',
      explanation: 'Each step discards an entire row or column.',
    },
    solution: {
      python:
        'class Solution:\n    def searchSortedMatrix(self, mat: list[list[int]], target: int) -> bool:\n        r, c = 0, len(mat[0]) - 1\n        while r < len(mat) and c >= 0:\n            if mat[r][c] == target: return True\n            if mat[r][c] > target: c -= 1\n            else: r += 1\n        return False',
      javascript:
        'function searchSortedMatrix(mat, target) {\n  let r = 0, c = mat[0].length - 1;\n  while (r < mat.length && c >= 0) {\n    if (mat[r][c] === target) return true;\n    if (mat[r][c] > target) c--; else r++;\n  }\n  return false;\n}',
      cpp: 'class Solution {\npublic:\n    bool searchSortedMatrix(vector<vector<int>>& mat, int target) {\n        int r = 0, c = (int)mat[0].size() - 1;\n        while (r < (int)mat.size() && c >= 0) {\n            if (mat[r][c] == target) return true;\n            if (mat[r][c] > target) c--;\n            else r++;\n        }\n        return false;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'matrix-set-zeroes',
    title: 'Zero Out Rows and Columns',
    topicId: 'matrices',
    difficulty: 'Medium',
    description: 'If any element grid[r][c] is 0, set its entire row and column to 0 in place.',
    input: '2D matrix grid.',
    output: 'Mutated grid with zeroed rows and columns.',
    constraints: ['1 <= m, n <= 300'],
    examples: [
      {
        input: '{"grid":[[1,1,1],[1,0,1],[1,1,1]]}',
        output: '[[1,0,1],[0,0,0],[1,0,1]]',
        explanation: 'Center 0 clears row 1 and column 1.',
      },
      {
        input: '{"grid":[[0,1,2,0],[3,4,5,2],[1,3,1,5]]}',
        output: '[[0,0,0,0],[0,4,5,0],[0,3,1,0]]',
        explanation: 'Zeros at (0,0) and (0,3) propagate.',
      },
    ],
    edgeCases: ['Zero in first row/column must not prematurely overwrite markers'],
    signature: {
      method: 'setMatrixZeroes',
      params: [{ name: 'grid', type: 'int[][]' }],
      returnType: 'int[][]',
      inPlace: true,
    },
    prerequisites: ['matrices'],
    hints: [
      'Store row0 and col0 boolean flags before using row 0 / col 0 as in-place marker arrays.',
    ],
    pattern: 'First-Row/Col Marker Compression',
    complexity: {
      time: 'O(m * n)',
      space: 'O(1)',
      explanation: 'Marks row/column state in boundary row/column.',
    },
    solution: {
      python:
        'class Solution:\n    def setMatrixZeroes(self, grid: list[list[int]]) -> None:\n        m, n = len(grid), len(grid[0])\n        r0 = any(grid[0][c] == 0 for c in range(n))\n        c0 = any(grid[r][0] == 0 for r in range(m))\n        for r in range(1, m):\n            for c in range(1, n):\n                if grid[r][c] == 0: grid[r][0] = grid[0][c] = 0\n        for r in range(1, m):\n            for c in range(1, n):\n                if grid[r][0] == 0 or grid[0][c] == 0: grid[r][c] = 0\n        if r0:\n            for c in range(n): grid[0][c] = 0\n        if c0:\n            for r in range(m): grid[r][0] = 0',
      javascript:
        'function setMatrixZeroes(grid) {\n  const m = grid.length, n = grid[0].length;\n  let r0 = false, c0 = false;\n  for (let c = 0; c < n; c++) if (grid[0][c] === 0) r0 = true;\n  for (let r = 0; r < m; r++) if (grid[r][0] === 0) c0 = true;\n  for (let r = 1; r < m; r++) for (let c = 1; c < n; c++) if (grid[r][c] === 0) { grid[r][0] = 0; grid[0][c] = 0; }\n  for (let r = 1; r < m; r++) for (let c = 1; c < n; c++) if (grid[r][0] === 0 || grid[0][c] === 0) grid[r][c] = 0;\n  if (r0) for (let c = 0; c < n; c++) grid[0][c] = 0;\n  if (c0) for (let r = 0; r < m; r++) grid[r][0] = 0;\n}',
      cpp: 'class Solution {\npublic:\n    void setMatrixZeroes(vector<vector<int>>& grid) {\n        int m = (int)grid.size(), n = (int)grid[0].size();\n        bool r0 = false, c0 = false;\n        for (int c = 0; c < n; c++) if (grid[0][c] == 0) r0 = true;\n        for (int r = 0; r < m; r++) if (grid[r][0] == 0) c0 = true;\n        for (int r = 1; r < m; r++)\n            for (int c = 1; c < n; c++) if (grid[r][c] == 0) grid[r][0] = grid[0][c] = 0;\n        for (int r = 1; r < m; r++)\n            for (int c = 1; c < n; c++) if (grid[r][0] == 0 || grid[0][c] == 0) grid[r][c] = 0;\n        if (r0) for (int c = 0; c < n; c++) grid[0][c] = 0;\n        if (c0) for (int r = 0; r < m; r++) grid[r][0] = 0;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'matrix-spiral-order',
    title: 'Spiral Boundary Traversal',
    topicId: 'matrices',
    difficulty: 'Medium',
    description:
      'Return all elements of an m x n matrix in clockwise spiral order starting at top-left.',
    input: '2D integer matrix matrix.',
    output: 'Flat list of elements in spiral order.',
    constraints: ['1 <= m, n <= 300'],
    examples: [
      {
        input: '{"matrix":[[1,2,3],[4,5,6],[7,8,9]]}',
        output: '[1,2,3,6,9,8,7,4,5]',
        explanation: 'Right, down, left, up peeling boundaries.',
      },
      {
        input: '{"matrix":[[1,2,3,4]]}',
        output: '[1,2,3,4]',
        explanation: 'Single row requires guarding bottom >= top before going left.',
      },
    ],
    edgeCases: ['Single row or single column without double-visiting on return sweep'],
    signature: {
      method: 'spiralOrder',
      params: [{ name: 'matrix', type: 'int[][]' }],
      returnType: 'int[]',
    },
    prerequisites: ['matrices'],
    hints: [
      'Maintain top, bottom, left, right boundaries.',
      'Re-check top <= bottom and left <= right before peeling left and up sides.',
    ],
    pattern: 'Four-Boundary Shrinking Box',
    complexity: {
      time: 'O(m * n)',
      space: 'O(1) extra',
      explanation: 'Visits each matrix cell exactly once.',
    },
    solution: {
      python:
        'class Solution:\n    def spiralOrder(self, matrix: list[list[int]]) -> list[int]:\n        t, b, l, r = 0, len(matrix) - 1, 0, len(matrix[0]) - 1\n        out = []\n        while t <= b and l <= r:\n            for c in range(l, r + 1): out.append(matrix[t][c])\n            t += 1\n            for row in range(t, b + 1): out.append(matrix[row][r])\n            r -= 1\n            if t <= b:\n                for c in range(r, l - 1, -1): out.append(matrix[b][c])\n                b -= 1\n            if l <= r:\n                for row in range(b, t - 1, -1): out.append(matrix[row][l])\n                l += 1\n        return out',
      javascript:
        'function spiralOrder(matrix) {\n  let t = 0, b = matrix.length - 1, l = 0, r = matrix[0].length - 1;\n  const out = [];\n  while (t <= b && l <= r) {\n    for (let c = l; c <= r; c++) out.push(matrix[t][c]);\n    t++;\n    for (let row = t; row <= b; row++) out.push(matrix[row][r]);\n    r--;\n    if (t <= b) { for (let c = r; c >= l; c--) out.push(matrix[b][c]); b--; }\n    if (l <= r) { for (let row = b; row >= t; row--) out.push(matrix[row][l]); l++; }\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> spiralOrder(vector<vector<int>>& matrix) {\n        int t = 0, b = (int)matrix.size() - 1, l = 0, r = (int)matrix[0].size() - 1;\n        vector<int> out;\n        while (t <= b && l <= r) {\n            for (int c = l; c <= r; c++) out.push_back(matrix[t][c]);\n            t++;\n            for (int row = t; row <= b; row++) out.push_back(matrix[row][r]);\n            r--;\n            if (t <= b) { for (int c = r; c >= l; c--) out.push_back(matrix[b][c]); b--; }\n            if (l <= r) { for (int row = b; row >= t; row--) out.push_back(matrix[row][l]); l++; }\n        }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-matrix-diagonal-zigzag',
    title: 'Boss: Alternating Anti-Diagonal Scan',
    topicId: 'matrices',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Traverse all elements of an m x n matrix grouped by anti-diagonal d = r + c from d = 0 to m + n - 2. Alternate direction: when d is even, traverse upward-right (decreasing row r); when d is odd, traverse downward-left (increasing row r).',
    input: '2D matrix mat.',
    output: 'Flat list in alternating anti-diagonal order.',
    constraints: ['1 <= m, n <= 300'],
    examples: [
      {
        input: '{"mat":[[1,2,3],[4,5,6],[7,8,9]]}',
        output: '[1,2,4,7,5,3,6,8,9]',
        explanation: 'd=0:[1], d=1:[2,4], d=2:[7,5,3], d=3:[6,8], d=4:[9].',
      },
      { input: '{"mat":[[1,2],[3,4]]}', output: '[1,2,3,4]', explanation: '2x2 zigzag trace.' },
    ],
    edgeCases: ['Rectangular grids where m != n', 'Single cell'],
    signature: {
      method: 'diagonalZigzag',
      params: [{ name: 'mat', type: 'int[][]' }],
      returnType: 'int[]',
    },
    prerequisites: ['matrices'],
    hints: [
      'On anti-diagonal d, column is determined as c = d - r.',
      'Row bounds satisfy max(0, d - (n - 1)) <= r <= min(m - 1, d).',
    ],
    pattern: 'Coordinate Sum Invariant r + c = d',
    complexity: {
      time: 'O(m * n)',
      space: 'O(1) extra',
      explanation: 'Computes exact row bounds directly per diagonal.',
    },
    solution: {
      python:
        'class Solution:\n    def diagonalZigzag(self, mat: list[list[int]]) -> list[int]:\n        m, n = len(mat), len(mat[0])\n        out = []\n        for d in range(m + n - 1):\n            r_lo, r_hi = max(0, d - n + 1), min(m - 1, d)\n            rows = range(r_hi, r_lo - 1, -1) if d % 2 == 0 else range(r_lo, r_hi + 1)\n            for r in rows:\n                out.append(mat[r][d - r])\n        return out',
      javascript:
        'function diagonalZigzag(mat) {\n  const m = mat.length, n = mat[0].length, out = [];\n  for (let d = 0; d < m + n - 1; d++) {\n    const rLo = Math.max(0, d - n + 1), rHi = Math.min(m - 1, d);\n    if (d % 2 === 0) for (let r = rHi; r >= rLo; r--) out.push(mat[r][d - r]);\n    else for (let r = rLo; r <= rHi; r++) out.push(mat[r][d - r]);\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> diagonalZigzag(vector<vector<int>>& mat) {\n        int m = (int)mat.size(), n = (int)mat[0].size();\n        vector<int> out;\n        out.reserve(m * n);\n        for (int d = 0; d < m + n - 1; d++) {\n            int rLo = max(0, d - n + 1), rHi = min(m - 1, d);\n            if (d % 2 == 0) for (int r = rHi; r >= rLo; r--) out.push_back(mat[r][d - r]);\n            else for (int r = rLo; r <= rHi; r++) out.push_back(mat[r][d - r]);\n        }\n        return out;\n    }\n};',
    },
  }),

  // ======================== STRINGS (7) ========================
  fnProblem({
    id: 'string-clean-palindrome',
    title: 'Alphanumeric Clean Palindrome',
    topicId: 'strings',
    difficulty: 'Easy',
    description:
      'Considering only ASCII letters and digits and ignoring case, return true if text reads identically forward and backward.',
    input: 'String text.',
    output: 'Boolean palindrome check.',
    constraints: ['0 <= text.length <= 10^5'],
    examples: [
      {
        input: '{"text":"A man, a plan, a canal: Panama"}',
        output: 'true',
        explanation: '"amanaplanacanalpanama" matches both ways.',
      },
      { input: '{"text":"race a car"}', output: 'false', explanation: '"raceacar" mismatches.' },
    ],
    edgeCases: [
      'Empty or punctuation-only string is true',
      'Digits must be preserved, not skipped',
    ],
    signature: {
      method: 'isCleanPalindrome',
      params: [{ name: 'text', type: 'string' }],
      returnType: 'bool',
    },
    prerequisites: ['strings'],
    hints: [
      'Walk l from left and r from right, skipping non-alphanumeric chars.',
      'Use isalnum/tolower cleanly on unsigned char.',
    ],
    pattern: 'In-Place Bidirectional Filtering Scan',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Compares inward pointers in place.' },
    solution: {
      python:
        'class Solution:\n    def isCleanPalindrome(self, text: str) -> bool:\n        l, r = 0, len(text) - 1\n        while l < r:\n            while l < r and not text[l].isalnum(): l += 1\n            while l < r and not text[r].isalnum(): r -= 1\n            if text[l].lower() != text[r].lower(): return False\n            l += 1; r -= 1\n        return True',
      javascript:
        'function isCleanPalindrome(text) {\n  const s = text.toLowerCase().replace(/[^a-z0-9]/g, "");\n  for (let l = 0, r = s.length - 1; l < r; l++, r--) if (s[l] !== s[r]) return false;\n  return true;\n}',
      cpp: 'class Solution {\npublic:\n    bool isCleanPalindrome(string text) {\n        int l = 0, r = (int)text.size() - 1;\n        while (l < r) {\n            while (l < r && !isalnum((unsigned char)text[l])) l++;\n            while (l < r && !isalnum((unsigned char)text[r])) r--;\n            if (tolower((unsigned char)text[l]) != tolower((unsigned char)text[r])) return false;\n            l++; r--;\n        }\n        return true;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'string-valid-anagram',
    title: 'Exact Lowercase Anagram Check',
    topicId: 'strings',
    difficulty: 'Easy',
    description: 'Return true if string t is a rearrangement of all characters in string s.',
    input: 'Lowercase strings s and t.',
    output: 'Boolean.',
    constraints: ['0 <= s.length, t.length <= 10^5', 'Lowercase a-z characters.'],
    examples: [
      {
        input: '{"s":"anagram","t":"nagaram"}',
        output: 'true',
        explanation: 'Exact letter counts agree.',
      },
      { input: '{"s":"rat","t":"car"}', output: 'false', explanation: 'Different letters.' },
    ],
    edgeCases: ['Mismatched lengths immediately false', 'Empty strings true'],
    signature: {
      method: 'isValidAnagram',
      params: [
        { name: 's', type: 'string' },
        { name: 't', type: 'string' },
      ],
      returnType: 'bool',
    },
    prerequisites: ['strings'],
    hints: [
      'Check length equality first.',
      'Use a fixed int[26] array incrementing for s and decrementing for t.',
    ],
    pattern: 'Fixed Alphabet Frequency Array',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Constant 26-slot array.' },
    solution: {
      python:
        'class Solution:\n    def isValidAnagram(self, s: str, t: str) -> bool:\n        return len(s) == len(t) and Counter(s) == Counter(t)',
      javascript:
        'function isValidAnagram(s, t) {\n  if (s.length !== t.length) return false;\n  const cnt = new Int32Array(26);\n  for (let i = 0; i < s.length; i++) {\n    cnt[s.charCodeAt(i) - 97]++;\n    cnt[t.charCodeAt(i) - 97]--;\n  }\n  return cnt.every((c) => c === 0);\n}',
      cpp: "class Solution {\npublic:\n    bool isValidAnagram(string s, string t) {\n        if (s.size() != t.size()) return false;\n        int cnt[26] = {};\n        for (size_t i = 0; i < s.size(); i++) {\n            cnt[s[i] - 'a']++;\n            cnt[t[i] - 'a']--;\n        }\n        for (int c : cnt) if (c != 0) return false;\n        return true;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'string-first-unique',
    title: 'First Non-Repeating Character Index',
    topicId: 'strings',
    difficulty: 'Easy',
    description:
      'Return the index of the earliest character in lowercase string s that appears only once, or -1 if every character repeats.',
    input: 'Lowercase string s.',
    output: 'Earliest unique index, or -1.',
    constraints: ['0 <= s.length <= 10^5'],
    examples: [
      {
        input: '{"s":"algopath"}',
        output: '1',
        explanation: '"a" appears twice (0 and 5); "l" at index 1 occurs once.',
      },
      { input: '{"s":"aabb"}', output: '-1', explanation: 'No unique letters.' },
    ],
    edgeCases: ['Empty string returns -1', 'Unique letter at final index'],
    signature: {
      method: 'firstUniqueChar',
      params: [{ name: 's', type: 'string' }],
      returnType: 'int',
    },
    prerequisites: ['strings'],
    hints: [
      'Count letter frequencies first in int[26].',
      'Second pass returns first i with freq[s[i]] == 1.',
    ],
    pattern: 'Two-Pass Frequency Scan',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Two O(n) sweeps with fixed 26 counters.',
    },
    solution: {
      python:
        'class Solution:\n    def firstUniqueChar(self, s: str) -> int:\n        cnt = Counter(s)\n        for i, ch in enumerate(s):\n            if cnt[ch] == 1: return i\n        return -1',
      javascript:
        'function firstUniqueChar(s) {\n  const cnt = new Int32Array(26);\n  for (let i = 0; i < s.length; i++) cnt[s.charCodeAt(i) - 97]++;\n  for (let i = 0; i < s.length; i++) if (cnt[s.charCodeAt(i) - 97] === 1) return i;\n  return -1;\n}',
      cpp: "class Solution {\npublic:\n    int firstUniqueChar(string s) {\n        int cnt[26] = {};\n        for (char c : s) cnt[c - 'a']++;\n        for (int i = 0; i < (int)s.size(); i++) if (cnt[s[i] - 'a'] == 1) return i;\n        return -1;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'string-reverse-words',
    title: 'Reverse Word Sequence Cleanly',
    topicId: 'strings',
    difficulty: 'Medium',
    description:
      'Given an input sentence containing words separated by one or more spaces (possibly leading or trailing), reverse the word order with single spaces between words.',
    input: 'String text.',
    output: 'Normalized sentence with reversed words.',
    constraints: ['0 <= text.length <= 10^4'],
    examples: [
      {
        input: '{"text":"  hello   algo path  "}',
        output: '"path algo hello"',
        explanation: 'Extra spaces trimmed and collapsed.',
      },
      { input: '{"text":"   "}', output: '""', explanation: 'Whitespace-only returns empty.' },
    ],
    edgeCases: ['Multiple consecutive spaces', 'Leading/trailing spaces', 'All spaces'],
    signature: {
      method: 'reverseWords',
      params: [{ name: 'text', type: 'string' }],
      returnType: 'string',
    },
    prerequisites: ['strings'],
    hints: [
      'Parse tokens backwards or collect tokens then reverse join with a single space.',
      'In C++, stringstream extracts whitespace-separated words directly!',
    ],
    pattern: 'Token Extraction & Reassembly',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Extracts tokens once and joins in linear time.',
    },
    solution: {
      python:
        'class Solution:\n    def reverseWords(self, text: str) -> str:\n        return " ".join(text.split()[::-1])',
      javascript:
        'function reverseWords(text) {\n  return text.trim().split(/\\s+/).filter(Boolean).reverse().join(" ");\n}',
      cpp: "class Solution {\npublic:\n    string reverseWords(string text) {\n        istringstream iss(text);\n        vector<string> words;\n        string w;\n        while (iss >> w) words.push_back(w);\n        string out;\n        for (int i = (int)words.size() - 1; i >= 0; i--) {\n            if (!out.empty()) out.push_back(' ');\n            out += words[i];\n        }\n        return out;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'string-isomorphic-map',
    title: 'Isomorphic Character Bijection',
    topicId: 'strings',
    difficulty: 'Medium',
    description:
      'Return true if the characters of s can be replaced one-to-one (bijectively) to produce t while preserving order. Two distinct characters may not map to the same character.',
    input: 'Strings s and t of equal or varying length.',
    output: 'Boolean bijection test.',
    constraints: ['0 <= s.length, t.length <= 10^4'],
    examples: [
      { input: '{"s":"egg","t":"add"}', output: 'true', explanation: 'e->a, g->d is one-to-one.' },
      {
        input: '{"s":"foo","t":"bar"}',
        output: 'false',
        explanation: 'o cannot map to both a and r.',
      },
    ],
    edgeCases: ['Different lengths return false', 'Reverse collision ("ab" -> "aa") rejected'],
    signature: {
      method: 'areIsomorphic',
      params: [
        { name: 's', type: 'string' },
        { name: 't', type: 'string' },
      ],
      returnType: 'bool',
    },
    prerequisites: ['strings'],
    hints: ['Track both forward mapping s->t and reverse mapping t->s (or last seen positions).'],
    pattern: 'Bidirectional Map Verification',
    complexity: {
      time: 'O(n)',
      space: 'O(1) bounded ASCII',
      explanation: 'Checks forward and reverse arrays in one sweep.',
    },
    solution: {
      python:
        'class Solution:\n    def areIsomorphic(self, s: str, t: str) -> bool:\n        if len(s) != len(t): return False\n        st, ts = {}, {}\n        for a, b in zip(s, t):\n            if (a in st and st[a] != b) or (b in ts and ts[b] != a): return False\n            st[a] = b; ts[b] = a\n        return True',
      javascript:
        'function areIsomorphic(s, t) {\n  if (s.length !== t.length) return false;\n  const st = new Map(), ts = new Map();\n  for (let i = 0; i < s.length; i++) {\n    const a = s[i], b = t[i];\n    if ((st.has(a) && st.get(a) !== b) || (ts.has(b) && ts.get(b) !== a)) return false;\n    st.set(a, b); ts.set(b, a);\n  }\n  return true;\n}',
      cpp: 'class Solution {\npublic:\n    bool areIsomorphic(string s, string t) {\n        if (s.size() != t.size()) return false;\n        int m1[256] = {}, m2[256] = {};\n        for (int i = 0; i < (int)s.size(); i++) {\n            unsigned char a = s[i], b = t[i];\n            if (m1[a] != m2[b]) return false;\n            m1[a] = m2[b] = i + 1;\n        }\n        return true;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'string-roman-value',
    title: 'Roman Numeral Decoder',
    topicId: 'strings',
    difficulty: 'Easy',
    description:
      'Convert a valid uppercase Roman numeral string s (using I, V, X, L, C, D, M) into its integer value.',
    input: 'Roman numeral string s.',
    output: 'Decoded integer.',
    constraints: ['1 <= s.length <= 20', 'Result in [1, 3999].'],
    examples: [
      {
        input: '{"s":"MCMXCIV"}',
        output: '1994',
        explanation: '1000 + (1000-100) + (100-10) + (5-1).',
      },
      { input: '{"s":"IX"}', output: '9', explanation: 'I < X subtracts 1.' },
    ],
    edgeCases: ['Subtractive pairs IV, IX, XL, XC, CD, CM'],
    signature: { method: 'romanToInt', params: [{ name: 's', type: 'string' }], returnType: 'int' },
    prerequisites: ['strings'],
    hints: ['If value(s[i]) < value(s[i+1]), subtract value(s[i]); otherwise add it.'],
    pattern: 'Lookahead Sign Accumulation',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Single pass comparing adjacent symbol values.',
    },
    solution: {
      python:
        'class Solution:\n    def romanToInt(self, s: str) -> int:\n        val = {"I":1,"V":5,"X":10,"L":50,"C":100,"D":500,"M":1000}\n        ans = 0\n        for i, ch in enumerate(s):\n            if i + 1 < len(s) and val[ch] < val[s[i + 1]]: ans -= val[ch]\n            else: ans += val[ch]\n        return ans',
      javascript:
        'function romanToInt(s) {\n  const val = { I:1, V:5, X:10, L:50, C:100, D:500, M:1000 };\n  let ans = 0;\n  for (let i = 0; i < s.length; i++) {\n    if (i + 1 < s.length && val[s[i]] < val[s[i + 1]]) ans -= val[s[i]];\n    else ans += val[s[i]];\n  }\n  return ans;\n}',
      cpp: "class Solution {\npublic:\n    int romanToInt(string s) {\n        auto val = [](char c) {\n            switch (c) {\n                case 'I': return 1; case 'V': return 5; case 'X': return 10;\n                case 'L': return 50; case 'C': return 100; case 'D': return 500; default: return 1000;\n            }\n        };\n        int ans = 0;\n        for (int i = 0; i < (int)s.size(); i++) {\n            int v = val(s[i]);\n            if (i + 1 < (int)s.size() && v < val(s[i + 1])) ans -= v;\n            else ans += v;\n        }\n        return ans;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'boss-strings-decode-nested',
    title: 'Boss: Nested Repeat String Decoder',
    topicId: 'strings',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Decode an encoded string following k[encoded], where the encoded string inside square brackets is repeated k positive integer times. Brackets may nest arbitrarily.',
    input: 'Encoded string s.',
    output: 'Decoded plain string.',
    constraints: ['1 <= s.length <= 500', 'Decoded length <= 10,000'],
    examples: [
      {
        input: '{"s":"3[a2[c]]"}',
        output: '"accaccacc"',
        explanation: 'Inner 2[c] expands to cc, then 3 repeats acc.',
      },
      {
        input: '{"s":"2[abc]3[cd]ef"}',
        output: '"abcabccdcdcdef"',
        explanation: 'Sequential chunks concatenated.',
      },
    ],
    edgeCases: [
      'Multi-digit repeat counts like 12[x]',
      'Deep nested multipliers',
      'Plain characters outside brackets',
    ],
    signature: {
      method: 'decodeNestedString',
      params: [{ name: 's', type: 'string' }],
      returnType: 'string',
    },
    prerequisites: ['strings', 'stacks'],
    hints: [
      'Keep stacks for pending (count, previousString) when encountering "[".',
      'On "]", pop count and prev, setting cur = prev + repeat(cur, count).',
    ],
    pattern: 'Nested Bracket Parser Stack',
    complexity: {
      time: 'O(output length)',
      space: 'O(output length)',
      explanation: 'Constructs each decoded segment cleanly using a context stack.',
    },
    solution: {
      python:
        'class Solution:\n    def decodeNestedString(self, s: str) -> str:\n        st, cur, num = [], "", 0\n        for ch in s:\n            if ch.isdigit(): num = num * 10 + int(ch)\n            elif ch == "[":\n                st.append((cur, num)); cur, num = "", 0\n            elif ch == "]":\n                prev, k = st.pop()\n                cur = prev + cur * k\n            else:\n                cur += ch\n        return cur',
      javascript:
        'function decodeNestedString(s) {\n  const st = [];\n  let cur = "", num = 0;\n  for (const ch of s) {\n    if (ch >= "0" && ch <= "9") num = num * 10 + Number(ch);\n    else if (ch === "[") { st.push([cur, num]); cur = ""; num = 0; }\n    else if (ch === "]") { const [prev, k] = st.pop(); cur = prev + cur.repeat(k); }\n    else cur += ch;\n  }\n  return cur;\n}',
      cpp: "class Solution {\npublic:\n    string decodeNestedString(string s) {\n        vector<pair<string, int>> st;\n        string cur;\n        int num = 0;\n        for (char ch : s) {\n            if (isdigit((unsigned char)ch)) num = num * 10 + (ch - '0');\n            else if (ch == '[') { st.push_back({cur, num}); cur.clear(); num = 0; }\n            else if (ch == ']') {\n                auto [prev, k] = move(st.back()); st.pop_back();\n                string block;\n                block.reserve(prev.size() + cur.size() * k);\n                block = prev;\n                for (int i = 0; i < k; i++) block += cur;\n                cur = move(block);\n            } else cur.push_back(ch);\n        }\n        return cur;\n    }\n};",
    },
  }),

  // ======================== HASH MAPS & TWO SUM (7 + 1 legacy = 8; independent boss!) ========================
  fnProblem({
    id: 'map-contains-duplicate',
    title: 'Detect Any Duplicate Entry',
    topicId: 'two-sum',
    difficulty: 'Starter',
    description:
      'Return true if any integer value appears at least twice in nums, false if all entries are distinct.',
    input: 'Integer array nums.',
    output: 'Boolean.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      { input: '{"nums":[1,2,3,1]}', output: 'true', explanation: '1 repeats.' },
      { input: '{"nums":[1,2,3,4]}', output: 'false', explanation: 'All distinct.' },
    ],
    edgeCases: ['Empty array returns false', 'Negative values'],
    signature: {
      method: 'containsDuplicate',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'bool',
    },
    prerequisites: ['two-sum'],
    hints: ['Insert values into a hash set and return true as soon as an element already exists.'],
    pattern: 'Hash Set Membership',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Expected O(1) lookup per insertion.' },
    solution: {
      python:
        'class Solution:\n    def containsDuplicate(self, nums: list[int]) -> bool:\n        return len(set(nums)) < len(nums)',
      javascript:
        'function containsDuplicate(nums) {\n  return new Set(nums).size < nums.length;\n}',
      cpp: 'class Solution {\npublic:\n    bool containsDuplicate(vector<int>& nums) {\n        unordered_set<int> seen;\n        seen.reserve(nums.size());\n        for (int x : nums) if (!seen.insert(x).second) return true;\n        return false;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'map-pair-diff-k',
    title: 'Count Pairs With Difference K',
    topicId: 'two-sum',
    difficulty: 'Easy',
    description: 'Count the number of pairs (i, j) with i < j such that |nums[i] - nums[j]| == k.',
    input: 'Array nums and non-negative integer k.',
    output: '64-bit pair count.',
    constraints: ['0 <= nums.length <= 10^5', '0 <= k <= 10^9'],
    examples: [
      { input: '{"nums":[1,2,2,1],"k":1}', output: '4', explanation: 'Both 1s pair with both 2s.' },
      {
        input: '{"nums":[3,3,3],"k":0}',
        output: '3',
        explanation: 'When k=0 check frequency of x only once!',
      },
    ],
    edgeCases: [
      'k == 0 requires adding freq[x] without double-counting x - 0 vs x + 0',
      'Duplicate values',
    ],
    signature: {
      method: 'countDiffPairs',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'long',
    },
    prerequisites: ['two-sum'],
    hints: ['Add freq[x - k] and (when k != 0) freq[x + k] before incrementing freq[x].'],
    pattern: 'Streaming Complement Counting',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Single pass over hash frequency map.',
    },
    solution: {
      python:
        'class Solution:\n    def countDiffPairs(self, nums: list[int], k: int) -> int:\n        cnt, ans = {}, 0\n        for x in nums:\n            ans += cnt.get(x - k, 0)\n            if k != 0: ans += cnt.get(x + k, 0)\n            cnt[x] = cnt.get(x, 0) + 1\n        return ans',
      javascript:
        'function countDiffPairs(nums, k) {\n  const cnt = new Map();\n  let ans = 0;\n  for (const x of nums) {\n    ans += cnt.get(x - k) || 0;\n    if (k !== 0) ans += cnt.get(x + k) || 0;\n    cnt.set(x, (cnt.get(x) || 0) + 1);\n  }\n  return ans;\n}',
      cpp: 'class Solution {\npublic:\n    long long countDiffPairs(vector<int>& nums, int k) {\n        unordered_map<long long, long long> cnt;\n        long long ans = 0;\n        for (int x : nums) {\n            ans += cnt[1LL * x - k];\n            if (k != 0) ans += cnt[1LL * x + k];\n            cnt[x]++;\n        }\n        return ans;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'map-subarray-sum-zero',
    title: 'Exists Zero-Sum Subarray',
    topicId: 'two-sum',
    difficulty: 'Medium',
    description: 'Return true if nums contains any contiguous non-empty subarray whose sum is 0.',
    input: 'Integer array nums.',
    output: 'Boolean.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      { input: '{"nums":[4,2,-3,1,6]}', output: 'true', explanation: '[2, -3, 1] sums to 0.' },
      { input: '{"nums":[1,2,3]}', output: 'false', explanation: 'Strictly increasing prefixes.' },
    ],
    edgeCases: ['Single 0 element returns true', 'Running prefix returns to 0 (seed set with {0})'],
    signature: {
      method: 'hasZeroSumSubarray',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'bool',
    },
    prerequisites: ['two-sum'],
    hints: [
      'If the same running prefix sum appears twice, the subarray between them sums to 0.',
      'Insert prefix 0 initially before looping.',
    ],
    pattern: 'Prefix Sum + Hash Set',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Checks repeated prefix totals in O(1) expected time.',
    },
    solution: {
      python:
        'class Solution:\n    def hasZeroSumSubarray(self, nums: list[int]) -> bool:\n        seen = {0}\n        s = 0\n        for x in nums:\n            s += x\n            if s in seen: return True\n            seen.add(s)\n        return False',
      javascript:
        'function hasZeroSumSubarray(nums) {\n  const seen = new Set([0]);\n  let s = 0;\n  for (const x of nums) {\n    s += x;\n    if (seen.has(s)) return true;\n    seen.add(s);\n  }\n  return false;\n}',
      cpp: 'class Solution {\npublic:\n    bool hasZeroSumSubarray(vector<int>& nums) {\n        unordered_set<long long> seen = {0};\n        long long s = 0;\n        for (int x : nums) {\n            s += x;\n            if (!seen.insert(s).second) return true;\n        }\n        return false;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'map-longest-consecutive',
    title: 'Longest Consecutive Integer Run',
    topicId: 'two-sum',
    difficulty: 'Medium',
    description:
      'Find the length of the longest sequence of consecutive integers present anywhere in unsorted array nums in expected O(n) time.',
    input: 'Integer array nums.',
    output: 'Maximum consecutive run length.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[100,4,200,1,3,2]}',
        output: '4',
        explanation: 'Consecutive sequence [1,2,3,4].',
      },
      { input: '{"nums":[]}', output: '0', explanation: 'Empty input yields 0.' },
    ],
    edgeCases: ['Empty list', 'Duplicate elements do not increase run length', 'Negative integers'],
    signature: {
      method: 'longestConsecutive',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['two-sum'],
    hints: [
      'Put all elements in a hash set.',
      'Only start counting upward from x when x - 1 is NOT in the set.',
    ],
    pattern: 'Hash Set Run-Start Expansion',
    complexity: {
      time: 'O(n) expected',
      space: 'O(n)',
      explanation: 'Each sequence item is expanded only from its left endpoint.',
    },
    solution: {
      python:
        'class Solution:\n    def longestConsecutive(self, nums: list[int]) -> int:\n        st = set(nums)\n        best = 0\n        for x in st:\n            if x - 1 not in st:\n                y = x + 1\n                while y in st: y += 1\n                best = max(best, y - x)\n        return best',
      javascript:
        'function longestConsecutive(nums) {\n  const st = new Set(nums);\n  let best = 0;\n  for (const x of st) {\n    if (!st.has(x - 1)) {\n      let y = x + 1;\n      while (st.has(y)) y++;\n      best = Math.max(best, y - x);\n    }\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    int longestConsecutive(vector<int>& nums) {\n        unordered_set<int> st(nums.begin(), nums.end());\n        int best = 0;\n        for (int x : st) {\n            if (!st.count(x - 1)) {\n                int y = x + 1;\n                while (st.count(y)) y++;\n                best = max(best, y - x);\n            }\n        }\n        return best;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'map-group-anagrams',
    title: 'Largest Anagram Bucket Size',
    topicId: 'two-sum',
    difficulty: 'Medium',
    description:
      'Group words that are anagrams of each other and return the size of the largest group (0 if empty).',
    input: 'Array of lowercase strings words.',
    output: 'Maximum anagram group size.',
    constraints: ['0 <= words.length <= 20,000'],
    examples: [
      {
        input: '{"words":["eat","tea","tan","ate","nat","bat"]}',
        output: '3',
        explanation: '{"eat","tea","ate"} has size 3.',
      },
      { input: '{"words":[]}', output: '0', explanation: 'Empty input.' },
    ],
    edgeCases: ['Empty strings count as valid group keys', 'All singletons return 1'],
    signature: {
      method: 'largestAnagramGroup',
      params: [{ name: 'words', type: 'string[]' }],
      returnType: 'int',
    },
    prerequisites: ['two-sum', 'strings'],
    hints: ['Canonicalize each word by sorting its characters and use it as the map key.'],
    pattern: 'Canonical Hash Key Grouping',
    complexity: {
      time: 'O(n * L log L)',
      space: 'O(n * L)',
      explanation: 'Counts frequencies per canonical sorted key.',
    },
    solution: {
      python:
        'class Solution:\n    def largestAnagramGroup(self, words: list[str]) -> int:\n        cnt = Counter("".join(sorted(w)) for w in words)\n        return max(cnt.values(), default=0)',
      javascript:
        'function largestAnagramGroup(words) {\n  const cnt = new Map();\n  let best = 0;\n  for (const w of words) {\n    const k = [...w].sort().join("");\n    const v = (cnt.get(k) || 0) + 1;\n    cnt.set(k, v);\n    if (v > best) best = v;\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    int largestAnagramGroup(vector<string>& words) {\n        unordered_map<string, int> cnt;\n        int best = 0;\n        for (string w : words) {\n            sort(w.begin(), w.end());\n            best = max(best, ++cnt[w]);\n        }\n        return best;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-two-sum-subarray-modulo',
    title: 'Boss: Divisible Subarray Balance',
    topicId: 'two-sum',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Count how many contiguous non-empty subarrays of nums have a sum divisible by k (handling negative values accurately). Distinct from standard two-sum pair lookups.',
    input: 'Integer array nums and positive integer k.',
    output: '64-bit count of subarrays whose sum % k == 0.',
    constraints: ['1 <= nums.length <= 10^5', '1 <= k <= 10^4', '-10^9 <= nums[i] <= 10^9'],
    examples: [
      {
        input: '{"nums":[4,5,0,-2,-3,1],"k":5}',
        output: '7',
        explanation: '7 subarrays sum to multiples of 5.',
      },
      { input: '{"nums":[-2],"k":2}', output: '1', explanation: '-2 is divisible by 2.' },
    ],
    edgeCases: [
      'Negative remainders normalized via ((rem % k) + k) % k',
      'Single divisible element',
    ],
    signature: {
      method: 'subarraysDivByK',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'long',
    },
    prerequisites: ['two-sum'],
    hints: [
      'Two prefixes with the same remainder mod k bound a divisible subarray.',
      'In C++ and JS, remainder can be negative unless normalized: ((s % k) + k) % k.',
    ],
    pattern: 'Modular Prefix Congruence Map',
    complexity: {
      time: 'O(n)',
      space: 'O(min(n, k))',
      explanation: 'Tracks remainder frequencies in O(n).',
    },
    solution: {
      python:
        'class Solution:\n    def subarraysDivByK(self, nums: list[int], k: int) -> int:\n        cnt = {0: 1}\n        rem = ans = 0\n        for x in nums:\n            rem = (rem + x) % k\n            ans += cnt.get(rem, 0)\n            cnt[rem] = cnt.get(rem, 0) + 1\n        return ans',
      javascript:
        'function subarraysDivByK(nums, k) {\n  const cnt = new Map([[0, 1]]);\n  let rem = 0, ans = 0;\n  for (const x of nums) {\n    rem = (((rem + x) % k) + k) % k;\n    const c = cnt.get(rem) || 0;\n    ans += c;\n    cnt.set(rem, c + 1);\n  }\n  return ans;\n}',
      cpp: 'class Solution {\npublic:\n    long long subarraysDivByK(vector<int>& nums, int k) {\n        unordered_map<int, long long> cnt;\n        cnt[0] = 1;\n        int rem = 0;\n        long long ans = 0;\n        for (int x : nums) {\n            rem = ((rem + x % k) % k + k) % k;\n            ans += cnt[rem]++;\n        }\n        return ans;\n    }\n};',
    },
  }),
];
