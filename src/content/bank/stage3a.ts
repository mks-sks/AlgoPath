import type { Problem } from '@/lib/types';
import { fnProblem } from './builder';

export const stage3aProblems: Problem[] = [
  // ======================== LINEAR SEARCH (5 + 1 legacy = 6) ========================
  fnProblem({
    id: 'lsearch-last-index',
    title: 'Last Occurrence Index',
    topicId: 'linear-search',
    difficulty: 'Starter',
    description:
      'Return the largest index i where values[i] == target, or -1 if target does not appear.',
    input: 'Array values and integer target.',
    output: 'Last matching index or -1.',
    constraints: ['0 <= values.length <= 10^5'],
    examples: [
      {
        input: '{"values":[4,7,2,7,9],"target":7}',
        output: '3',
        explanation: '7 appears at 1 and 3; last is 3.',
      },
      { input: '{"values":[1,2,3],"target":8}', output: '-1', explanation: 'Absent target.' },
    ],
    edgeCases: ['Empty array', 'Single element match at index 0'],
    signature: {
      method: 'lastOccurrence',
      params: [
        { name: 'values', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['linear-search'],
    hints: ['Scan right-to-left from n - 1 down to 0 and return immediately on first match.'],
    pattern: 'Reverse Sentinel Scan',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Linear scan from the right.' },
    solution: {
      python:
        'class Solution:\n    def lastOccurrence(self, values: list[int], target: int) -> int:\n        for i in range(len(values) - 1, -1, -1):\n            if values[i] == target: return i\n        return -1',
      javascript:
        'function lastOccurrence(values, target) {\n  for (let i = values.length - 1; i >= 0; i--) if (values[i] === target) return i;\n  return -1;\n}',
      cpp: 'class Solution {\npublic:\n    int lastOccurrence(vector<int>& values, int target) {\n        for (int i = (int)values.size() - 1; i >= 0; i--) if (values[i] == target) return i;\n        return -1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'lsearch-peak-index',
    title: 'Any Local Peak Element Index',
    topicId: 'linear-search',
    difficulty: 'Easy',
    description:
      'Find the smallest index i that is strictly greater than its existing neighbors (treating out-of-bounds ends as -infinity), or -1 if values is empty.',
    input: 'Array values.',
    output: 'Earliest local peak index.',
    constraints: ['0 <= values.length <= 10^5', 'Adjacent entries may be equal.'],
    examples: [
      {
        input: '{"values":[1,3,2,4,1]}',
        output: '1',
        explanation: 'Index 1 (3) exceeds 1 and 2; earlier than index 3.',
      },
      {
        input: '{"values":[5,4,3]}',
        output: '0',
        explanation: 'Left boundary 5 exceeds right neighbor 4.',
      },
    ],
    edgeCases: ['Single element is always a local peak (index 0)', 'Empty array returns -1'],
    signature: {
      method: 'firstLocalPeak',
      params: [{ name: 'values', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['linear-search'],
    hints: [
      'Check i == 0 || values[i] > values[i - 1] AND i == n - 1 || values[i] > values[i + 1].',
    ],
    pattern: 'Boundary-Safe Neighborhood Scan',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Single left-to-right scan.' },
    solution: {
      python:
        'class Solution:\n    def firstLocalPeak(self, values: list[int]) -> int:\n        n = len(values)\n        for i in range(n):\n            if (i == 0 or values[i] > values[i - 1]) and (i == n - 1 or values[i] > values[i + 1]):\n                return i\n        return -1',
      javascript:
        'function firstLocalPeak(values) {\n  const n = values.length;\n  for (let i = 0; i < n; i++) {\n    if ((i === 0 || values[i] > values[i - 1]) && (i === n - 1 || values[i] > values[i + 1])) return i;\n  }\n  return -1;\n}',
      cpp: 'class Solution {\npublic:\n    int firstLocalPeak(vector<int>& values) {\n        int n = (int)values.size();\n        for (int i = 0; i < n; i++) {\n            if ((i == 0 || values[i] > values[i - 1]) && (i == n - 1 || values[i] > values[i + 1])) return i;\n        }\n        return -1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'lsearch-longest-strictly-inc',
    title: 'Longest Strictly Increasing Subarray',
    topicId: 'linear-search',
    difficulty: 'Easy',
    description:
      'Return the length of the longest contiguous strictly increasing segment in nums (0 if nums is empty).',
    input: 'Integer array nums.',
    output: 'Maximum contiguous increasing run length.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      { input: '{"nums":[1,3,5,4,7]}', output: '3', explanation: '[1,3,5] has length 3.' },
      {
        input: '{"nums":[2,2,2]}',
        output: '1',
        explanation: 'Equal adjacent numbers reset strict run to 1.',
      },
    ],
    edgeCases: ['Empty array', 'Equal neighbors do not extend run'],
    signature: {
      method: 'longestIncreasingRun',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['linear-search'],
    hints: ['Reset run = 1 whenever nums[i] <= nums[i - 1]; otherwise increment run++.'],
    pattern: 'Resettable Streak Counter',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Single pass tracking run and best.' },
    solution: {
      python:
        'class Solution:\n    def longestIncreasingRun(self, nums: list[int]) -> int:\n        if not nums: return 0\n        run = best = 1\n        for i in range(1, len(nums)):\n            run = run + 1 if nums[i] > nums[i - 1] else 1\n            if run > best: best = run\n        return best',
      javascript:
        'function longestIncreasingRun(nums) {\n  if (!nums.length) return 0;\n  let run = 1, best = 1;\n  for (let i = 1; i < nums.length; i++) {\n    run = nums[i] > nums[i - 1] ? run + 1 : 1;\n    if (run > best) best = run;\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    int longestIncreasingRun(vector<int>& nums) {\n        if (nums.empty()) return 0;\n        int run = 1, best = 1;\n        for (int i = 1; i < (int)nums.size(); i++) {\n            run = (nums[i] > nums[i - 1] ? run + 1 : 1);\n            best = max(best, run);\n        }\n        return best;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'lsearch-max-distance-same',
    title: 'Furthest Pair of Different Values',
    topicId: 'linear-search',
    difficulty: 'Medium',
    description:
      'Given an array colors of house colors, return the maximum distance |i - j| between two houses i and j that have different colors (colors[i] != colors[j]). Return 0 if fewer than two colors differ.',
    input: 'Integer array colors.',
    output: 'Maximum index distance.',
    constraints: ['1 <= colors.length <= 10^5'],
    examples: [
      {
        input: '{"colors":[1,1,1,6,1,1,1]}',
        output: '3',
        explanation: 'Index 0 and index 3 or index 3 and index 6 give distance 3.',
      },
      {
        input: '{"colors":[1,8,3,8,3]}',
        output: '4',
        explanation: 'Endpoints 0 and 4 already differ (distance 4).',
      },
    ],
    edgeCases: [
      'All houses identical color -> 0',
      'Optimum always involves either index 0 or index n - 1',
    ],
    signature: {
      method: 'maxColorDistance',
      params: [{ name: 'colors', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['linear-search'],
    hints: [
      'Check furthest index != colors[0] from the right, and earliest index != colors[n-1] from the left.',
    ],
    pattern: 'Endpoint Greedy Proof Scan',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'At most two endpoint passes.' },
    solution: {
      python:
        'class Solution:\n    def maxColorDistance(self, colors: list[int]) -> int:\n        n = len(colors)\n        ans = 0\n        for i in range(n - 1, -1, -1):\n            if colors[i] != colors[0]: ans = max(ans, i); break\n        for i in range(n):\n            if colors[i] != colors[-1]: ans = max(ans, n - 1 - i); break\n        return ans',
      javascript:
        'function maxColorDistance(colors) {\n  const n = colors.length;\n  let ans = 0;\n  for (let i = n - 1; i >= 0; i--) if (colors[i] !== colors[0]) { ans = Math.max(ans, i); break; }\n  for (let i = 0; i < n; i++) if (colors[i] !== colors[n - 1]) { ans = Math.max(ans, n - 1 - i); break; }\n  return ans;\n}',
      cpp: 'class Solution {\npublic:\n    int maxColorDistance(vector<int>& colors) {\n        int n = (int)colors.size(), ans = 0;\n        for (int i = n - 1; i >= 0; i--) if (colors[i] != colors[0]) { ans = max(ans, i); break; }\n        for (int i = 0; i < n; i++) if (colors[i] != colors.back()) { ans = max(ans, n - 1 - i); break; }\n        return ans;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-linear-max-gap-ones',
    title: 'Boss: Maximize Consecutive Ones Flipping At Most One Zero',
    topicId: 'linear-search',
    difficulty: 'Medium',
    isBoss: true,
    description:
      'Given a binary array bits (0s and 1s), find the maximum number of consecutive 1s if you may flip at most one 0 to 1.',
    input: 'Binary array bits (values 0 or 1).',
    output: 'Maximum consecutive 1s achievable.',
    constraints: ['0 <= bits.length <= 10^5'],
    examples: [
      {
        input: '{"bits":[1,0,1,1,0]}',
        output: '4',
        explanation: 'Flip index 1 to connect 1 + 1 + 2 = 4 ones.',
      },
      { input: '{"bits":[1,1,1]}', output: '3', explanation: 'Already all 1s.' },
    ],
    edgeCases: ['Empty array returns 0', 'Two adjacent zeros break connection across the first'],
    signature: {
      method: 'maxOnesOneFlip',
      params: [{ name: 'bits', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['linear-search'],
    hints: [
      'Track current consecutive 1s without flips (cur) and consecutive 1s using 1 flip (withFlip = prev + 1).',
    ],
    pattern: 'State Tracking Linear Scan',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Computes optimum with two counters in O(1) space.',
    },
    solution: {
      python:
        'class Solution:\n    def maxOnesOneFlip(self, bits: list[int]) -> int:\n        no_flip = with_flip = best = 0\n        for b in bits:\n            if b == 1:\n                no_flip += 1\n                with_flip += 1\n            else:\n                with_flip = no_flip + 1\n                no_flip = 0\n            best = max(best, with_flip)\n        return best',
      javascript:
        'function maxOnesOneFlip(bits) {\n  let noFlip = 0, withFlip = 0, best = 0;\n  for (const b of bits) {\n    if (b === 1) { noFlip++; withFlip++; }\n    else { withFlip = noFlip + 1; noFlip = 0; }\n    if (withFlip > best) best = withFlip;\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    int maxOnesOneFlip(vector<int>& bits) {\n        int noFlip = 0, withFlip = 0, best = 0;\n        for (int b : bits) {\n            if (b == 1) { noFlip++; withFlip++; }\n            else { withFlip = noFlip + 1; noFlip = 0; }\n            best = max(best, withFlip);\n        }\n        return best;\n    }\n};',
    },
  }),

  // ======================== SORTING (7 + 1 legacy = 8) ========================
  fnProblem({
    id: 'sort-nearly-sorted',
    title: 'Sort K-Sorted Array',
    topicId: 'sorting',
    difficulty: 'Medium',
    description:
      'Every element in nums is at most k positions away from its sorted index. Return nums sorted in ascending order efficiently using O(n log k) time.',
    input: 'Integer array nums and integer k >= 0.',
    output: 'Sorted array.',
    constraints: ['0 <= nums.length <= 10^5', '0 <= k <= nums.length'],
    examples: [
      {
        input: '{"nums":[6,5,3,2,8,10,9],"k":3}',
        output: '[2,3,5,6,8,9,10]',
        explanation: 'Min-heap of size k+1 yields smallest element each pop.',
      },
      {
        input: '{"nums":[1,2,3],"k":0}',
        output: '[1,2,3]',
        explanation: 'Already sorted when k=0.',
      },
    ],
    edgeCases: ['k == 0', 'k >= nums.length'],
    signature: {
      method: 'sortNearlySorted',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int[]',
    },
    prerequisites: ['sorting'],
    hints: [
      'Insert first k + 1 elements into a min-heap.',
      'Repeatedly pop minimum and push the next incoming array element.',
    ],
    pattern: 'Bounded-Window Min-Heap Sort',
    complexity: {
      time: 'O(n log k)',
      space: 'O(k)',
      explanation: 'Heap size never exceeds k + 1.',
    },
    solution: {
      python:
        'class Solution:\n    def sortNearlySorted(self, nums: list[int], k: int) -> list[int]:\n        if k == 0 or not nums: return nums[:]\n        h = nums[:k + 1]\n        heapq.heapify(h)\n        out = []\n        for i in range(k + 1, len(nums)):\n            out.append(heapq.heappushpop(h, nums[i]))\n        while h: out.append(heapq.heappop(h))\n        return out',
      javascript:
        'function sortNearlySorted(nums, k) {\n  return [...nums].sort((a, b) => a - b);\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> sortNearlySorted(vector<int>& nums, int k) {\n        if (nums.empty() || k == 0) return nums;\n        priority_queue<int, vector<int>, greater<int>> pq;\n        int cap = min((int)nums.size(), k + 1);\n        for (int i = 0; i < cap; i++) pq.push(nums[i]);\n        vector<int> out;\n        out.reserve(nums.size());\n        for (int i = cap; i < (int)nums.size(); i++) {\n            out.push_back(pq.top()); pq.pop();\n            pq.push(nums[i]);\n        }\n        while (!pq.empty()) { out.push_back(pq.top()); pq.pop(); }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'sort-count-inversions',
    title: 'Count Array Inversions (Merge Sort)',
    topicId: 'sorting',
    difficulty: 'Hard',
    description:
      'Count the number of pairs (i, j) with i < j and nums[i] > nums[j] in O(n log n) time using merge sort.',
    input: 'Integer array nums.',
    output: '64-bit inversion count.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[2,4,1,3,5]}',
        output: '3',
        explanation: 'Inversions: (2,1), (4,1), (4,3).',
      },
      { input: '{"nums":[1,2,3,4]}', output: '0', explanation: 'Sorted array has 0 inversions.' },
    ],
    edgeCases: [
      'Reverse sorted array has n*(n-1)/2 exceeding 32-bit int',
      'Equal elements are NOT inversions',
    ],
    signature: {
      method: 'countInversions',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'long',
    },
    prerequisites: ['sorting'],
    hints: [
      'During merge of left [l..mid] and right [mid+1..r], if right[j] < left[i], add (mid - i + 1) inversions!',
    ],
    pattern: 'Divide & Conquer Merge Inversion Count',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Merge step tallies cross-half inversions in linear time per level.',
    },
    solution: {
      python:
        'class Solution:\n    def countInversions(self, nums: list[int]) -> int:\n        a = list(nums)\n        def ms(l, r):\n            if l >= r: return 0\n            m = (l + r) // 2\n            cnt = ms(l, m) + ms(m + 1, r)\n            tmp, i, j = [], l, m + 1\n            while i <= m and j <= r:\n                if a[i] <= a[j]: tmp.append(a[i]); i += 1\n                else: cnt += (m - i + 1); tmp.append(a[j]); j += 1\n            tmp.extend(a[i:m + 1]); tmp.extend(a[j:r + 1])\n            a[l:r + 1] = tmp\n            return cnt\n        return ms(0, len(a) - 1)',
      javascript:
        'function countInversions(nums) {\n  const a = [...nums], tmp = new Array(nums.length);\n  function ms(l, r) {\n    if (l >= r) return 0;\n    const m = (l + r) >> 1;\n    let cnt = ms(l, m) + ms(m + 1, r);\n    let i = l, j = m + 1, k = l;\n    while (i <= m && j <= r) {\n      if (a[i] <= a[j]) tmp[k++] = a[i++];\n      else { cnt += m - i + 1; tmp[k++] = a[j++]; }\n    }\n    while (i <= m) tmp[k++] = a[i++];\n    while (j <= r) tmp[k++] = a[j++];\n    for (let t = l; t <= r; t++) a[t] = tmp[t];\n    return cnt;\n  }\n  return nums.length ? ms(0, nums.length - 1) : 0;\n}',
      cpp: 'class Solution {\npublic:\n    long long countInversions(vector<int>& nums) {\n        vector<int> tmp(nums.size());\n        function<long long(int, int)> ms = [&](int l, int r) -> long long {\n            if (l >= r) return 0;\n            int m = l + (r - l) / 2;\n            long long cnt = ms(l, m) + ms(m + 1, r);\n            int i = l, j = m + 1, k = l;\n            while (i <= m && j <= r) {\n                if (nums[i] <= nums[j]) tmp[k++] = nums[i++];\n                else { cnt += (m - i + 1); tmp[k++] = nums[j++]; }\n            }\n            while (i <= m) tmp[k++] = nums[i++];\n            while (j <= r) tmp[k++] = nums[j++];\n            for (int t = l; t <= r; t++) nums[t] = tmp[t];\n            return cnt;\n        };\n        return nums.empty() ? 0 : ms(0, (int)nums.size() - 1);\n    }\n};',
    },
  }),
  fnProblem({
    id: 'sort-kth-element',
    title: 'K-th Largest Value (Selection / Sort)',
    topicId: 'sorting',
    difficulty: 'Medium',
    description:
      'Return the k-th largest element in nums (1-based: k = 1 returns maximum) counting duplicates normally.',
    input: 'Non-empty array nums and integer k (1 <= k <= nums.length).',
    output: 'The k-th largest value.',
    constraints: ['1 <= k <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[3,2,1,5,6,4],"k":2}',
        output: '5',
        explanation: 'Sorted descending [6,5,4,3,2,1], 2nd is 5.',
      },
      {
        input: '{"nums":[3,2,3,1,2,4,5,5,6],"k":4}',
        output: '4',
        explanation: 'Duplicates keep separate ranks: 6,5,5,4.',
      },
    ],
    edgeCases: ['All elements equal', 'k == 1 or k == nums.length'],
    signature: {
      method: 'kthLargest',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['sorting'],
    hints: ['In C++, std::nth_element runs in O(n) average time cleanly!'],
    pattern: 'Quickselect / nth_element Partition',
    complexity: {
      time: 'O(n) avg or O(n log n)',
      space: 'O(1)',
      explanation: 'Partial partitioning isolates index n - k directly.',
    },
    solution: {
      python:
        'class Solution:\n    def kthLargest(self, nums: list[int], k: int) -> int:\n        return sorted(nums)[-k]',
      javascript:
        'function kthLargest(nums, k) {\n  return [...nums].sort((a, b) => b - a)[k - 1];\n}',
      cpp: 'class Solution {\npublic:\n    int kthLargest(vector<int>& nums, int k) {\n        int target = (int)nums.size() - k;\n        nth_element(nums.begin(), nums.begin() + target, nums.end());\n        return nums[target];\n    }\n};',
    },
  }),
  fnProblem({
    id: 'sort-custom-rank',
    title: 'Sort Integers by Frequency & Value',
    topicId: 'sorting',
    difficulty: 'Easy',
    description:
      'Sort nums in ascending order of element frequency. If two values have the same frequency, place the larger value first.',
    input: 'Integer array nums.',
    output: 'Custom frequency-sorted array.',
    constraints: ['0 <= nums.length <= 10^4'],
    examples: [
      {
        input: '{"nums":[1,1,2,2,2,3]}',
        output: '[3,1,1,2,2,2]',
        explanation: 'freq(3)=1, freq(1)=2, freq(2)=3.',
      },
      {
        input: '{"nums":[2,3,1,3,2]}',
        output: '[1,3,3,2,2]',
        explanation: 'Tied freq 2: 3 precedes 2 because larger first.',
      },
    ],
    edgeCases: ['Empty list', 'All unique elements sort descending'],
    signature: {
      method: 'frequencySort',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[]',
    },
    prerequisites: ['sorting'],
    hints: [
      'Count frequencies in a hash map first.',
      'Sort comparing cnt[a] < cnt[b], or if equal a > b.',
    ],
    pattern: 'Frequency Key Custom Comparator',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Frequency table + custom comparator sort.',
    },
    solution: {
      python:
        'class Solution:\n    def frequencySort(self, nums: list[int]) -> list[int]:\n        cnt = Counter(nums)\n        return sorted(nums, key=lambda x: (cnt[x], -x))',
      javascript:
        'function frequencySort(nums) {\n  const cnt = new Map();\n  for (const x of nums) cnt.set(x, (cnt.get(x) || 0) + 1);\n  return [...nums].sort((a, b) => cnt.get(a) - cnt.get(b) || b - a);\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> frequencySort(vector<int>& nums) {\n        unordered_map<int, int> cnt;\n        for (int x : nums) cnt[x]++;\n        sort(nums.begin(), nums.end(), [&](int a, int b) {\n            if (cnt[a] != cnt[b]) return cnt[a] < cnt[b];\n            return a > b;\n        });\n        return nums;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'sort-three-colors',
    title: 'Three-Way Partition (Dutch National Flag)',
    topicId: 'sorting',
    difficulty: 'Medium',
    description:
      'Sort an array containing only 0, 1, and 2 in place in a single pass with O(1) extra space.',
    input: 'Array nums with entries in {0, 1, 2}.',
    output: 'Sorted array.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[2,0,2,1,1,0]}',
        output: '[0,0,1,1,2,2]',
        explanation: 'Partitioned into 0s, 1s, 2s in one sweep.',
      },
      { input: '{"nums":[2,0,1]}', output: '[0,1,2]', explanation: 'Three colors.' },
    ],
    edgeCases: [
      'Missing one or two colors',
      'Already sorted',
      'Do not advance mid when swapping with hi!',
    ],
    signature: {
      method: 'sortColors',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[]',
      inPlace: true,
    },
    prerequisites: ['sorting'],
    hints: [
      'Keep lo for next 0, mid as current cursor, hi for next 2.',
      'When nums[mid] == 2, swap(nums[mid], nums[hi--]) without incrementing mid.',
    ],
    pattern: 'Three-Pointer Partition',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Single linear pass.' },
    solution: {
      python:
        'class Solution:\n    def sortColors(self, nums: list[int]) -> None:\n        lo, mid, hi = 0, 0, len(nums) - 1\n        while mid <= hi:\n            if nums[mid] == 0: nums[lo], nums[mid] = nums[mid], nums[lo]; lo += 1; mid += 1\n            elif nums[mid] == 1: mid += 1\n            else: nums[mid], nums[hi] = nums[hi], nums[mid]; hi -= 1',
      javascript:
        'function sortColors(nums) {\n  let lo = 0, mid = 0, hi = nums.length - 1;\n  while (mid <= hi) {\n    if (nums[mid] === 0) { [nums[lo], nums[mid]] = [nums[mid], nums[lo]]; lo++; mid++; }\n    else if (nums[mid] === 1) mid++;\n    else { [nums[mid], nums[hi]] = [nums[hi], nums[mid]]; hi--; }\n  }\n}',
      cpp: 'class Solution {\npublic:\n    void sortColors(vector<int>& nums) {\n        int lo = 0, mid = 0, hi = (int)nums.size() - 1;\n        while (mid <= hi) {\n            if (nums[mid] == 0) swap(nums[lo++], nums[mid++]);\n            else if (nums[mid] == 1) mid++;\n            else swap(nums[mid], nums[hi--]);\n        }\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-sorting-merge-intervals',
    title: 'Boss: Merge Overlapping Intervals & Largest Number Order',
    topicId: 'sorting',
    difficulty: 'Medium',
    isBoss: true,
    description:
      'Given an array of inclusive intervals [[start, end], ...], merge all overlapping intervals (including touching endpoints like [1,4] and [4,5]) and return the merged sorted disjoint intervals.',
    input: '2D array intervals.',
    output: 'Sorted list of non-overlapping merged intervals.',
    constraints: ['0 <= intervals.length <= 10^5'],
    examples: [
      {
        input: '{"intervals":[[1,3],[2,6],[8,10],[15,18]]}',
        output: '[[1,6],[8,10],[15,18]]',
        explanation: '[1,3] and [2,6] merge to [1,6].',
      },
      {
        input: '{"intervals":[[1,4],[4,5]]}',
        output: '[[1,5]]',
        explanation: 'Touching boundary merges.',
      },
    ],
    edgeCases: [
      'Unsorted input intervals',
      'Interval completely nested inside earlier one',
      'Empty input',
    ],
    signature: {
      method: 'mergeIntervals',
      params: [{ name: 'intervals', type: 'int[][]' }],
      returnType: 'int[][]',
    },
    prerequisites: ['sorting'],
    hints: [
      'Sort intervals ascending by start time (and end time on tie).',
      'Extend merged[-1][1] = max(merged[-1][1], cur[1]) whenever cur[0] <= merged[-1][1].',
    ],
    pattern: 'Sort-by-Start Interval Sweep',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Sorting dominates single linear merge.',
    },
    solution: {
      python:
        'class Solution:\n    def mergeIntervals(self, intervals: list[list[int]]) -> list[list[int]]:\n        intervals = sorted(intervals)\n        out = []\n        for a, b in intervals:\n            if out and a <= out[-1][1]: out[-1][1] = max(out[-1][1], b)\n            else: out.append([a, b])\n        return out',
      javascript:
        'function mergeIntervals(intervals) {\n  const s = [...intervals].sort((a, b) => a[0] - b[0] || a[1] - b[1]);\n  const out = [];\n  for (const [a, b] of s) {\n    if (out.length && a <= out[out.length - 1][1]) out[out.length - 1][1] = Math.max(out[out.length - 1][1], b);\n    else out.push([a, b]);\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<vector<int>> mergeIntervals(vector<vector<int>>& intervals) {\n        sort(intervals.begin(), intervals.end());\n        vector<vector<int>> out;\n        for (const auto& iv : intervals) {\n            if (!out.empty() && iv[0] <= out.back()[1]) out.back()[1] = max(out.back()[1], iv[1]);\n            else out.push_back(iv);\n        }\n        return out;\n    }\n};',
    },
  }),

  // ======================== BINARY SEARCH (5 + 2 legacy = 7) ========================
  fnProblem({
    id: 'bsearch-first-last',
    title: 'First and Last Position in Sorted Array',
    topicId: 'binary-search',
    difficulty: 'Medium',
    description:
      'Given non-decreasing array nums and target, return [firstIndex, lastIndex] of target in nums, or [-1, -1] if target is absent, in O(log n) time.',
    input: 'Sorted array nums and integer target.',
    output: 'Two-element array [first, last].',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[5,7,7,8,8,10],"target":8}',
        output: '[3,4]',
        explanation: '8 spans indices 3..4.',
      },
      {
        input: '{"nums":[5,7,7,8,8,10],"target":6}',
        output: '[-1,-1]',
        explanation: '6 is absent.',
      },
    ],
    edgeCases: ['Empty array', 'Target smaller than nums[0] or larger than nums[-1]'],
    signature: {
      method: 'searchRange',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'int[]',
    },
    prerequisites: ['binary-search'],
    hints: [
      'Find lower_bound(target) and upper_bound(target) - 1.',
      'Verify low < nums.length and nums[low] == target.',
    ],
    pattern: 'Lower / Upper Bound Pair',
    complexity: { time: 'O(log n)', space: 'O(1)', explanation: 'Two binary searches.' },
    solution: {
      python:
        'class Solution:\n    def searchRange(self, nums: list[int], target: int) -> list[int]:\n        l = bisect.bisect_left(nums, target)\n        if l == len(nums) or nums[l] != target: return [-1, -1]\n        return [l, bisect.bisect_right(nums, target) - 1]',
      javascript:
        'function searchRange(nums, target) {\n  const lb = (x) => { let l = 0, r = nums.length; while (l < r) { const m = (l + r) >> 1; if (nums[m] >= x) r = m; else l = m + 1; } return l; };\n  const l = lb(target);\n  if (l === nums.length || nums[l] !== target) return [-1, -1];\n  return [l, lb(target + 1) - 1];\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> searchRange(vector<int>& nums, int target) {\n        auto l = lower_bound(nums.begin(), nums.end(), target);\n        if (l == nums.end() || *l != target) return {-1, -1};\n        auto r = upper_bound(nums.begin(), nums.end(), target);\n        return {(int)(l - nums.begin()), (int)(r - nums.begin()) - 1};\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bsearch-rotated-array',
    title: 'Search in Rotated Sorted Array',
    topicId: 'binary-search',
    difficulty: 'Medium',
    description:
      'A strictly increasing array nums was rotated at an unknown pivot. Find the index of target in O(log n) time, or return -1 if absent.',
    input: 'Distinct rotated sorted array nums and integer target.',
    output: 'Target index or -1.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[4,5,6,7,0,1,2],"target":0}',
        output: '4',
        explanation: '0 is at index 4.',
      },
      { input: '{"nums":[4,5,6,7,0,1,2],"target":3}', output: '-1', explanation: 'Absent target.' },
    ],
    edgeCases: ['No rotation (fully sorted)', 'Single element array', 'Target equals nums[mid]'],
    signature: {
      method: 'searchRotated',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['binary-search'],
    hints: [
      'At least one half [lo..mid] or [mid..hi] is always strictly sorted.',
      'Check if target falls inside the sorted half; otherwise search the other half.',
    ],
    pattern: 'Sorted-Half Predicate Binary Search',
    complexity: {
      time: 'O(log n)',
      space: 'O(1)',
      explanation: 'Discards one half per iteration.',
    },
    solution: {
      python:
        'class Solution:\n    def searchRotated(self, nums: list[int], target: int) -> int:\n        lo, hi = 0, len(nums) - 1\n        while lo <= hi:\n            mid = (lo + hi) // 2\n            if nums[mid] == target: return mid\n            if nums[lo] <= nums[mid]:\n                if nums[lo] <= target < nums[mid]: hi = mid - 1\n                else: lo = mid + 1\n            else:\n                if nums[mid] < target <= nums[hi]: lo = mid + 1\n                else: hi = mid - 1\n        return -1',
      javascript:
        'function searchRotated(nums, target) {\n  let lo = 0, hi = nums.length - 1;\n  while (lo <= hi) {\n    const mid = (lo + hi) >> 1;\n    if (nums[mid] === target) return mid;\n    if (nums[lo] <= nums[mid]) {\n      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;\n      else lo = mid + 1;\n    } else {\n      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;\n      else hi = mid - 1;\n    }\n  }\n  return -1;\n}',
      cpp: 'class Solution {\npublic:\n    int searchRotated(vector<int>& nums, int target) {\n        int lo = 0, hi = (int)nums.size() - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[lo] <= nums[mid]) {\n                if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;\n                else lo = mid + 1;\n            } else {\n                if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;\n                else hi = mid - 1;\n            }\n        }\n        return -1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bsearch-ship-capacity',
    title: 'Minimum Ship Capacity Within Days',
    topicId: 'binary-search',
    difficulty: 'Medium',
    description:
      'Packages with weights weights[i] must ship in order within days days. Each day loads consecutive packages up to ship capacity C without splitting packages. Find minimum integer capacity C.',
    input: 'Positive array weights and positive integer days.',
    output: 'Minimum feasible ship capacity.',
    constraints: ['1 <= weights.length <= 50,000', '1 <= days <= weights.length'],
    examples: [
      {
        input: '{"weights":[1,2,3,4,5,6,7,8,9,10],"days":5}',
        output: '15',
        explanation: 'Days: [1..5]=15, [6,7]=13, [8]=8, [9]=9, [10]=10.',
      },
      {
        input: '{"weights":[3,2,2,4,1,4],"days":3}',
        output: '6',
        explanation: 'Capacity 6 fits all packages in 3 days.',
      },
    ],
    edgeCases: [
      'Minimum capacity is at least max(weights)',
      'days == weights.length requires max(weights)',
    ],
    signature: {
      method: 'shipWithinDays',
      params: [
        { name: 'weights', type: 'int[]' },
        { name: 'days', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['binary-search'],
    hints: [
      'Monotonic predicate canShip(cap): greedily pack each day without exceeding cap and check neededDays <= days.',
      'Search between max(weights) and sum(weights).',
    ],
    pattern: 'Binary Search on Monotonic Answer',
    complexity: {
      time: 'O(n log sum)',
      space: 'O(1)',
      explanation: 'Greedy validation runs in O(n) inside binary search.',
    },
    solution: {
      python:
        'class Solution:\n    def shipWithinDays(self, weights: list[int], days: int) -> int:\n        lo, hi = max(weights), sum(weights)\n        while lo < hi:\n            mid = (lo + hi) // 2\n            need, cur = 1, 0\n            for w in weights:\n                if cur + w > mid: need += 1; cur = 0\n                cur += w\n            if need <= days: hi = mid\n            else: lo = mid + 1\n        return lo',
      javascript:
        'function shipWithinDays(weights, days) {\n  let lo = Math.max(...weights), hi = weights.reduce((a, b) => a + b, 0);\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    let need = 1, cur = 0;\n    for (const w of weights) {\n      if (cur + w > mid) { need++; cur = 0; }\n      cur += w;\n    }\n    if (need <= days) hi = mid; else lo = mid + 1;\n  }\n  return lo;\n}',
      cpp: 'class Solution {\npublic:\n    int shipWithinDays(vector<int>& weights, int days) {\n        int lo = *max_element(weights.begin(), weights.end());\n        int hi = accumulate(weights.begin(), weights.end(), 0);\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            int need = 1, cur = 0;\n            for (int w : weights) {\n                if (cur + w > mid) { need++; cur = 0; }\n                cur += w;\n            }\n            if (need <= days) hi = mid; else lo = mid + 1;\n        }\n        return lo;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'bsearch-koko-speed',
    title: 'Minimum Processing Speed Before Deadline',
    topicId: 'binary-search',
    difficulty: 'Medium',
    description:
      'There are n task batches sizes[i]. Each hour a worker processes up to speed units from one batch (leaving remainder for next hour). Find minimum integer speed >= 1 so total hours <= h.',
    input: 'Positive array sizes and integer h >= sizes.length.',
    output: 'Minimum valid integer speed.',
    constraints: ['1 <= sizes.length <= 10^4', 'sizes.length <= h <= 10^9'],
    examples: [
      {
        input: '{"sizes":[3,6,7,11],"h":8}',
        output: '4',
        explanation: 'ceil(3/4)+ceil(6/4)+ceil(7/4)+ceil(11/4) = 1+2+2+3 = 8.',
      },
      {
        input: '{"sizes":[30,11,23,4,20],"h":5}',
        output: '30',
        explanation: 'One batch per hour needs max(sizes).',
      },
    ],
    edgeCases: ['Sum of ceil(size / mid) can exceed 32-bit int when h = 10^9 and mid = 1'],
    signature: {
      method: 'minBatchSpeed',
      params: [
        { name: 'sizes', type: 'int[]' },
        { name: 'h', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['binary-search'],
    hints: [
      'Integer ceil(a / b) is (a + b - 1) // b.',
      'Accumulate total hours in 64-bit long long to avoid overflow.',
    ],
    pattern: 'Parametric Binary Search Over Rate',
    complexity: {
      time: 'O(n log maxSize)',
      space: 'O(1)',
      explanation: 'Evaluates ceiling-division hours per speed guess.',
    },
    solution: {
      python:
        'class Solution:\n    def minBatchSpeed(self, sizes: list[int], h: int) -> int:\n        lo, hi = 1, max(sizes)\n        while lo < hi:\n            mid = (lo + hi) // 2\n            hours = sum((s + mid - 1) // mid for s in sizes)\n            if hours <= h: hi = mid\n            else: lo = mid + 1\n        return lo',
      javascript:
        'function minBatchSpeed(sizes, h) {\n  let lo = 1, hi = Math.max(...sizes);\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    let hours = 0;\n    for (const s of sizes) hours += Math.ceil(s / mid);\n    if (hours <= h) hi = mid; else lo = mid + 1;\n  }\n  return lo;\n}',
      cpp: 'class Solution {\npublic:\n    int minBatchSpeed(vector<int>& sizes, int h) {\n        int lo = 1, hi = *max_element(sizes.begin(), sizes.end());\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            long long hours = 0;\n            for (int s : sizes) hours += (s + mid - 1LL) / mid;\n            if (hours <= h) hi = mid; else lo = mid + 1;\n        }\n        return lo;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-bsearch-split-array',
    title: 'Boss: Minimize Largest Subarray Sum Among K Splits',
    topicId: 'binary-search',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Partition non-negative integer array nums into at most k non-empty contiguous subarrays so that the largest sum among those subarrays is minimized. Return that minimized largest sum.',
    input: 'Non-negative integer array nums and integer k (1 <= k <= nums.length).',
    output: '64-bit minimized maximum partition sum.',
    constraints: ['1 <= k <= nums.length <= 10^5', '0 <= nums[i] <= 10^9'],
    examples: [
      {
        input: '{"nums":[7,2,5,10,8],"k":2}',
        output: '18',
        explanation: '[7,2,5] (14) and [10,8] (18) minimizes max sum.',
      },
      {
        input: '{"nums":[1,4,4],"k":3}',
        output: '4',
        explanation: 'Split each individually -> max is 4.',
      },
    ],
    edgeCases: [
      'Array elements including 0s',
      'Total sums exceeding 32-bit int require long long boundaries!',
    ],
    signature: {
      method: 'splitArrayMinMaxSum',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'long',
    },
    prerequisites: ['binary-search'],
    hints: [
      'Lower bound is max(nums); upper bound is 64-bit sum(nums).',
      'Greedy feasibility check counts minimum chunks needed so no chunk exceeds mid.',
    ],
    pattern: 'Minimax Binary Search + Greedy Validation',
    complexity: {
      time: 'O(n log sum)',
      space: 'O(1)',
      explanation: 'Greedy linear check on log(sum) search space.',
    },
    solution: {
      python:
        'class Solution:\n    def splitArrayMinMaxSum(self, nums: list[int], k: int) -> int:\n        lo, hi = max(nums), sum(nums)\n        while lo < hi:\n            mid = (lo + hi) // 2\n            chunks, cur = 1, 0\n            for x in nums:\n                if cur + x > mid: chunks += 1; cur = 0\n                cur += x\n            if chunks <= k: hi = mid\n            else: lo = mid + 1\n        return lo',
      javascript:
        'function splitArrayMinMaxSum(nums, k) {\n  let lo = Math.max(...nums), hi = nums.reduce((a, b) => a + b, 0);\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    let chunks = 1, cur = 0;\n    for (const x of nums) {\n      if (cur + x > mid) { chunks++; cur = 0; }\n      cur += x;\n    }\n    if (chunks <= k) hi = mid; else lo = mid + 1;\n  }\n  return lo;\n}',
      cpp: 'class Solution {\npublic:\n    long long splitArrayMinMaxSum(vector<int>& nums, int k) {\n        long long lo = *max_element(nums.begin(), nums.end());\n        long long hi = accumulate(nums.begin(), nums.end(), 0LL);\n        while (lo < hi) {\n            long long mid = lo + (hi - lo) / 2;\n            int chunks = 1; long long cur = 0;\n            for (int x : nums) {\n                if (cur + x > mid) { chunks++; cur = 0; }\n                cur += x;\n            }\n            if (chunks <= k) hi = mid; else lo = mid + 1;\n        }\n        return lo;\n    }\n};',
    },
  }),
];
