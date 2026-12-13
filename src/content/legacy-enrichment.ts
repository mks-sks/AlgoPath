import type { Language, ProblemComplexity, ProblemSignature } from '@/lib/types';

export interface ProblemUpgrade {
  signature: ProblemSignature;
  pattern: string;
  edgeCases: string[];
  complexity: ProblemComplexity;
  solution: Record<Language, string>;
  starterOverride?: Record<Language, string>;
}

export const LEGACY_UPGRADES: Record<string, ProblemUpgrade> = {
  greeting: {
    signature: {
      method: 'greeting',
      params: [{ name: 'name', type: 'string' }],
      returnType: 'string',
    },
    pattern: 'String Formatting',
    edgeCases: ['Single-character names', 'Names with spaces or punctuation'],
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Concatenating the greeting scans the input string of length n once.',
    },
    solution: {
      python:
        'class Solution:\n    def greeting(self, name: str) -> str:\n        return f"Hello, {name}!"',
      javascript: 'function greeting(name) {\n  return `Hello, ${name}!`;\n}',
      cpp: 'class Solution {\npublic:\n    string greeting(string name) {\n        return "Hello, " + name + "!";\n    }\n};',
    },
  },
  'double-score': {
    signature: {
      method: 'doubleScore',
      params: [{ name: 'score', type: 'int' }],
      returnType: 'int',
    },
    pattern: 'Arithmetic Operations',
    edgeCases: ['Zero score', 'Negative delta or large values'],
    complexity: {
      time: 'O(1)',
      space: 'O(1)',
      explanation: 'Single integer multiplication.',
    },
    solution: {
      python:
        'class Solution:\n    def doubleScore(self, score: int) -> int:\n        return score * 2',
      javascript: 'function doubleScore(score) {\n  return score * 2;\n}',
      cpp: 'class Solution {\npublic:\n    int doubleScore(int score) {\n        return score * 2;\n    }\n};',
    },
  },
  'temperature-label': {
    signature: {
      method: 'temperatureLabel',
      params: [{ name: 'temperature', type: 'int' }],
      returnType: 'string',
    },
    pattern: 'Ordered Branching',
    edgeCases: ['Boundary at 0 and 20 degrees', 'Sub-zero negative values'],
    complexity: {
      time: 'O(1)',
      space: 'O(1)',
      explanation: 'At most two integer comparisons are executed.',
    },
    solution: {
      python:
        'class Solution:\n    def temperatureLabel(self, temperature: int) -> str:\n        if temperature < 0:\n            return "freezing"\n        if temperature < 20:\n            return "cool"\n        return "warm"',
      javascript:
        'function temperatureLabel(temperature) {\n  if (temperature < 0) return "freezing";\n  if (temperature < 20) return "cool";\n  return "warm";\n}',
      cpp: 'class Solution {\npublic:\n    string temperatureLabel(int temperature) {\n        if (temperature < 0) return "freezing";\n        if (temperature < 20) return "cool";\n        return "warm";\n    }\n};',
    },
  },
  'ticket-price': {
    signature: {
      method: 'ticketPrice',
      params: [{ name: 'age', type: 'int' }],
      returnType: 'int',
    },
    pattern: 'Ordered Branching',
    edgeCases: ['Age 0 (infant)', 'Exact cutoffs 4, 5, 17, 18'],
    complexity: {
      time: 'O(1)',
      space: 'O(1)',
      explanation: 'Evaluates age thresholds in constant time.',
    },
    solution: {
      python:
        'class Solution:\n    def ticketPrice(self, age: int) -> int:\n        if age < 5:\n            return 0\n        if age < 18:\n            return 6\n        return 10',
      javascript:
        'function ticketPrice(age) {\n  if (age < 5) return 0;\n  if (age < 18) return 6;\n  return 10;\n}',
      cpp: 'class Solution {\npublic:\n    int ticketPrice(int age) {\n        if (age < 5) return 0;\n        if (age < 18) return 6;\n        return 10;\n    }\n};',
    },
  },
  'sum-to-n': {
    signature: {
      method: 'sumToN',
      params: [{ name: 'n', type: 'int' }],
      returnType: 'long',
    },
    pattern: 'Loops & Accumulation',
    edgeCases: ['n = 0 returns 0', 'n = 1 returns 1', 'Large n without overflow'],
    complexity: {
      time: 'O(n) loop or O(1) formula',
      space: 'O(1)',
      explanation:
        'Closed-form triangular identity n*(n+1)/2 runs in O(1); iterative accumulation runs in O(n).',
    },
    solution: {
      python:
        'class Solution:\n    def sumToN(self, n: int) -> int:\n        return n * (n + 1) // 2',
      javascript: 'function sumToN(n) {\n  return (n * (n + 1)) / 2;\n}',
      cpp: 'class Solution {\npublic:\n    long long sumToN(int n) {\n        return 1LL * n * (n + 1) / 2;\n    }\n};',
    },
  },
  'count-positive': {
    signature: {
      method: 'countPositive',
      params: [{ name: 'values', type: 'int[]' }],
      returnType: 'int',
    },
    pattern: 'Linear Filtering',
    edgeCases: ['Empty array returns 0', 'Zero is excluded (> 0)', 'All negative array'],
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Examines every element in a single linear pass with one counter.',
    },
    solution: {
      python:
        'class Solution:\n    def countPositive(self, values: list[int]) -> int:\n        return sum(1 for v in values if v > 0)',
      javascript:
        'function countPositive(values) {\n  let c = 0;\n  for (const v of values) if (v > 0) c++;\n  return c;\n}',
      cpp: 'class Solution {\npublic:\n    int countPositive(vector<int>& values) {\n        int c = 0;\n        for (int v : values) if (v > 0) c++;\n        return c;\n    }\n};',
    },
  },
  'word-length': {
    signature: {
      method: 'wordLength',
      params: [{ name: 'text', type: 'string' }],
      returnType: 'int',
    },
    pattern: 'String Measurement',
    edgeCases: ['Empty string returns 0', 'Spaces count toward total length'],
    complexity: {
      time: 'O(1) or O(n)',
      space: 'O(1)',
      explanation: 'Reads the stored length directly.',
    },
    solution: {
      python:
        'class Solution:\n    def wordLength(self, text: str) -> int:\n        return len(text)',
      javascript: 'function wordLength(text) {\n  return text.length;\n}',
      cpp: 'class Solution {\npublic:\n    int wordLength(string text) {\n        return static_cast<int>(text.size());\n    }\n};',
    },
  },
  'first-match': {
    signature: {
      method: 'firstMatch',
      params: [
        { name: 'values', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'int',
    },
    pattern: 'Linear Scan',
    edgeCases: [
      'Empty array returns -1',
      'Duplicate target returns earliest index',
      'Target absent returns -1',
    ],
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Stops at the first matching index and scans at most n elements.',
    },
    solution: {
      python:
        'class Solution:\n    def firstMatch(self, values: list[int], target: int) -> int:\n        for i, v in enumerate(values):\n            if v == target:\n                return i\n        return -1',
      javascript:
        'function firstMatch(values, target) {\n  for (let i = 0; i < values.length; i++) {\n    if (values[i] === target) return i;\n  }\n  return -1;\n}',
      cpp: 'class Solution {\npublic:\n    int firstMatch(vector<int>& values, int target) {\n        for (int i = 0; i < (int)values.size(); i++) {\n            if (values[i] == target) return i;\n        }\n        return -1;\n    }\n};',
    },
  },
  'sorted-position': {
    signature: {
      method: 'sortedPosition',
      params: [
        { name: 'values', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'int',
    },
    pattern: 'Binary Search',
    edgeCases: [
      'Empty array',
      'Single element match/mismatch',
      'Target smaller than all or larger than all',
    ],
    complexity: {
      time: 'O(log n)',
      space: 'O(1)',
      explanation: 'Each comparison halves the remaining closed interval [low, high].',
    },
    solution: {
      python:
        'class Solution:\n    def sortedPosition(self, values: list[int], target: int) -> int:\n        lo, hi = 0, len(values) - 1\n        while lo <= hi:\n            mid = (lo + hi) // 2\n            if values[mid] == target:\n                return mid\n            if values[mid] < target:\n                lo = mid + 1\n            else:\n                hi = mid - 1\n        return -1',
      javascript:
        'function sortedPosition(values, target) {\n  let lo = 0, hi = values.length - 1;\n  while (lo <= hi) {\n    const mid = (lo + hi) >> 1;\n    if (values[mid] === target) return mid;\n    if (values[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}',
      cpp: 'class Solution {\npublic:\n    int sortedPosition(vector<int>& values, int target) {\n        int lo = 0, hi = (int)values.size() - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (values[mid] == target) return mid;\n            if (values[mid] < target) lo = mid + 1;\n            else hi = mid - 1;\n        }\n        return -1;\n    }\n};',
    },
  },
  'sort-scores': {
    signature: {
      method: 'sortScores',
      params: [{ name: 'values', type: 'int[]' }],
      returnType: 'int[]',
    },
    pattern: 'Comparison Sorting',
    edgeCases: [
      'Empty array',
      'Negative numbers and duplicates',
      'Already sorted or reverse-sorted',
    ],
    complexity: {
      time: 'O(n log n)',
      space: 'O(log n)',
      explanation: 'Standard library introsort / Timsort orders the array in O(n log n) time.',
    },
    solution: {
      python:
        'class Solution:\n    def sortScores(self, values: list[int]) -> list[int]:\n        return sorted(values)',
      javascript: 'function sortScores(values) {\n  return [...values].sort((a, b) => a - b);\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> sortScores(vector<int>& values) {\n        sort(values.begin(), values.end());\n        return values;\n    }\n};',
    },
  },
  'budget-pair': {
    signature: {
      method: 'budgetPair',
      params: [
        { name: 'prices', type: 'int[]' },
        { name: 'budget', type: 'int' },
      ],
      returnType: 'int[]',
    },
    pattern: 'Hash Map Complement',
    edgeCases: [
      'Duplicate price values summing to budget',
      'Zero-price items or budget = 0',
      'No valid pair returns empty list',
    ],
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation:
        'Stores earliest index of each seen price in a hash map for O(1) complement lookup.',
    },
    solution: {
      python:
        'class Solution:\n    def budgetPair(self, prices: list[int], budget: int) -> list[int]:\n        seen = {}\n        for i, p in enumerate(prices):\n            need = budget - p\n            if need in seen:\n                return [seen[need], i]\n            if p not in seen:\n                seen[p] = i\n        return []',
      javascript:
        'function budgetPair(prices, budget) {\n  const seen = new Map();\n  for (let i = 0; i < prices.length; i++) {\n    const need = budget - prices[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    if (!seen.has(prices[i])) seen.set(prices[i], i);\n  }\n  return [];\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> budgetPair(vector<int>& prices, int budget) {\n        unordered_map<int, int> seen;\n        for (int i = 0; i < (int)prices.size(); i++) {\n            int need = budget - prices[i];\n            auto it = seen.find(need);\n            if (it != seen.end()) return {it->second, i};\n            if (!seen.count(prices[i])) seen[prices[i]] = i;\n        }\n        return {};\n    }\n};',
    },
  },
  'best-streak': {
    signature: {
      method: 'bestStreak',
      params: [
        { name: 'values', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int',
    },
    pattern: 'Fixed Sliding Window',
    edgeCases: [
      'All negative values (initialize best from first window, never 0)',
      'k equals array length',
      'k = 1',
    ],
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation:
        'Maintains the current window sum incrementally by adding the incoming element and subtracting the outgoing element.',
    },
    solution: {
      python:
        'class Solution:\n    def bestStreak(self, values: list[int], k: int) -> int:\n        window = sum(values[:k])\n        best = window\n        for i in range(k, len(values)):\n            window += values[i] - values[i - k]\n            if window > best:\n                best = window\n        return best',
      javascript:
        'function bestStreak(values, k) {\n  let windowSum = 0;\n  for (let i = 0; i < k; i++) windowSum += values[i];\n  let best = windowSum;\n  for (let i = k; i < values.length; i++) {\n    windowSum += values[i] - values[i - k];\n    if (windowSum > best) best = windowSum;\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    int bestStreak(vector<int>& values, int k) {\n        int window = 0;\n        for (int i = 0; i < k; i++) window += values[i];\n        int best = window;\n        for (int i = k; i < (int)values.size(); i++) {\n            window += values[i] - values[i - k];\n            best = max(best, window);\n        }\n        return best;\n    }\n};',
    },
  },
  'balanced-brackets': {
    signature: {
      method: 'balancedBrackets',
      params: [{ name: 'text', type: 'string' }],
      returnType: 'bool',
    },
    pattern: 'Stack / Balance Tracking',
    edgeCases: [
      'Empty string is balanced',
      'Closing parenthesis before any opening',
      'Unclosed left parentheses at end',
    ],
    complexity: {
      time: 'O(n)',
      space: 'O(n) stack or O(1) counter',
      explanation:
        'Processes each character once and rejects immediately when depth drops below zero.',
    },
    solution: {
      python:
        'class Solution:\n    def balancedBrackets(self, text: str) -> bool:\n        depth = 0\n        for ch in text:\n            if ch == "(" :\n                depth += 1\n            elif ch == ")":\n                depth -= 1\n                if depth < 0:\n                    return False\n        return depth == 0',
      javascript:
        'function balancedBrackets(text) {\n  let depth = 0;\n  for (const ch of text) {\n    if (ch === "(") depth++;\n    else if (ch === ")") {\n      depth--;\n      if (depth < 0) return false;\n    }\n  }\n  return depth === 0;\n}',
      cpp: "class Solution {\npublic:\n    bool balancedBrackets(string text) {\n        int depth = 0;\n        for (char ch : text) {\n            if (ch == '(') depth++;\n            else if (ch == ')') {\n                if (--depth < 0) return false;\n            }\n        }\n        return depth == 0;\n    }\n};",
    },
  },
  'countdown-sum': {
    signature: {
      method: 'countdownSum',
      params: [{ name: 'n', type: 'int' }],
      returnType: 'long',
    },
    pattern: 'Linear Recursion',
    edgeCases: [
      'Base case n = 0 returns 0',
      'Avoid stack overflow for large inputs via tail/iterative equivalence',
    ],
    complexity: {
      time: 'O(n)',
      space: 'O(n) call stack',
      explanation: 'Makes one recursive call per step until reaching the base case n = 0.',
    },
    solution: {
      python:
        'class Solution:\n    def countdownSum(self, n: int) -> int:\n        if n <= 0:\n            return 0\n        return n + self.countdownSum(n - 1)',
      javascript:
        'function countdownSum(n) {\n  if (n <= 0) return 0;\n  return n + countdownSum(n - 1);\n}',
      cpp: 'class Solution {\npublic:\n    long long countdownSum(int n) {\n        if (n <= 0) return 0;\n        return n + countdownSum(n - 1);\n    }\n};',
    },
  },
  'round-bonus': {
    signature: {
      method: 'addRoundBonus',
      params: [
        { name: 'score', type: 'int' },
        { name: 'bonus', type: 'int' },
      ],
      returnType: 'int',
    },
    pattern: 'Variable Combination',
    edgeCases: ['Zero bonus leaves score unchanged', 'Zero score with positive bonus'],
    complexity: {
      time: 'O(1)',
      space: 'O(1)',
      explanation: 'Single addition operation.',
    },
    starterOverride: {
      python:
        'class Solution:\n    def addRoundBonus(self, score: int, bonus: int) -> int:\n        # Replace ___ with the second parameter.\n        return score + ___',
      javascript:
        'function addRoundBonus(score, bonus) {\n  // Replace ___ with the second parameter.\n  return score + ___;\n}',
      cpp: 'class Solution {\npublic:\n    int addRoundBonus(int score, int bonus) {\n        // Replace ___ with the second parameter.\n        return score + ___;\n    }\n};',
    },
    solution: {
      python:
        'class Solution:\n    def addRoundBonus(self, score: int, bonus: int) -> int:\n        return score + bonus',
      javascript: 'function addRoundBonus(score, bonus) {\n  return score + bonus;\n}',
      cpp: 'class Solution {\npublic:\n    int addRoundBonus(int score, int bonus) {\n        return score + bonus;\n    }\n};',
    },
  },
  'last-reading': {
    signature: {
      method: 'lastReading',
      params: [{ name: 'values', type: 'int[]' }],
      returnType: 'int',
    },
    pattern: 'Zero-Based Indexing',
    edgeCases: ['Single-element array (index 0)', 'Negative values'],
    complexity: {
      time: 'O(1)',
      space: 'O(1)',
      explanation: 'Direct random access at index length - 1.',
    },
    starterOverride: {
      python:
        'class Solution:\n    def lastReading(self, values: list[int]) -> int:\n        # Fix the out-of-bounds index bug below.\n        return values[len(values)]',
      javascript:
        'function lastReading(values) {\n  // Fix the out-of-bounds index bug below.\n  return values[values.length];\n}',
      cpp: 'class Solution {\npublic:\n    int lastReading(vector<int>& values) {\n        // Fix the out-of-bounds index bug below.\n        return values.at(values.size());\n    }\n};',
    },
    solution: {
      python:
        'class Solution:\n    def lastReading(self, values: list[int]) -> int:\n        return values[len(values) - 1]',
      javascript: 'function lastReading(values) {\n  return values[values.length - 1];\n}',
      cpp: 'class Solution {\npublic:\n    int lastReading(vector<int>& values) {\n        return values.back();\n    }\n};',
    },
  },
  'days-at-goal': {
    signature: {
      method: 'daysAtGoal',
      params: [
        { name: 'values', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'int',
    },
    pattern: 'Threshold Counting',
    edgeCases: ['Empty array', 'Target equals 0', 'Value equals target counts'],
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Scans every reading once comparing against target.',
    },
    starterOverride: {
      python:
        'class Solution:\n    def daysAtGoal(self, values: list[int], target: int) -> int:\n        count = 0\n        for value in values:\n            if value > 0:\n                count += 1\n        return count',
      javascript:
        'function daysAtGoal(values, target) {\n  let count = 0;\n  for (const value of values) {\n    if (value > 0) count += 1;\n  }\n  return count;\n}',
      cpp: 'class Solution {\npublic:\n    int daysAtGoal(vector<int>& values, int target) {\n        int count = 0;\n        for (int value : values) {\n            if (value > 0) count += 1;\n        }\n        return count;\n    }\n};',
    },
    solution: {
      python:
        'class Solution:\n    def daysAtGoal(self, values: list[int], target: int) -> int:\n        return sum(1 for v in values if v >= target)',
      javascript:
        'function daysAtGoal(values, target) {\n  let count = 0;\n  for (const v of values) if (v >= target) count++;\n  return count;\n}',
      cpp: 'class Solution {\npublic:\n    int daysAtGoal(vector<int>& values, int target) {\n        int count = 0;\n        for (int v : values) if (v >= target) count++;\n        return count;\n    }\n};',
    },
  },
  'relay-hops': {
    signature: {
      method: 'relayHops',
      params: [
        { name: 'graph', type: 'int[][]' },
        { name: 'start', type: 'int' },
        { name: 'end', type: 'int' },
      ],
      returnType: 'int',
    },
    pattern: 'BFS Shortest Unweighted Path',
    edgeCases: [
      'start equals end returns 0',
      'Disconnected components return -1',
      'Cycles must not cause infinite loop',
    ],
    complexity: {
      time: 'O(V + E)',
      space: 'O(V)',
      explanation:
        'BFS visits every reachable vertex once and traverses every incident edge at most twice.',
    },
    solution: {
      python:
        'class Solution:\n    def relayHops(self, graph: list[list[int]], start: int, end: int) -> int:\n        if start == end:\n            return 0\n        dist = [-1] * len(graph)\n        dist[start] = 0\n        q = deque([start])\n        while q:\n            u = q.popleft()\n            for v in graph[u]:\n                if dist[v] == -1:\n                    dist[v] = dist[u] + 1\n                    if v == end:\n                        return dist[v]\n                    q.append(v)\n        return -1',
      javascript:
        'function relayHops(graph, start, end) {\n  if (start === end) return 0;\n  const dist = new Array(graph.length).fill(-1);\n  dist[start] = 0;\n  const q = [start];\n  for (let head = 0; head < q.length; head++) {\n    const u = q[head];\n    for (const v of graph[u]) {\n      if (dist[v] === -1) {\n        dist[v] = dist[u] + 1;\n        if (v === end) return dist[v];\n        q.push(v);\n      }\n    }\n  }\n  return -1;\n}',
      cpp: 'class Solution {\npublic:\n    int relayHops(vector<vector<int>>& graph, int start, int end) {\n        if (start == end) return 0;\n        vector<int> dist(graph.size(), -1);\n        dist[start] = 0;\n        queue<int> q;\n        q.push(start);\n        while (!q.empty()) {\n            int u = q.front(); q.pop();\n            for (int v : graph[u]) {\n                if (dist[v] == -1) {\n                    dist[v] = dist[u] + 1;\n                    if (v == end) return dist[v];\n                    q.push(v);\n                }\n            }\n        }\n        return -1;\n    }\n};',
    },
  },
  'network-islands': {
    signature: {
      method: 'networkIslands',
      params: [{ name: 'graph', type: 'int[][]' }],
      returnType: 'int',
    },
    pattern: 'DFS Connected Components',
    edgeCases: ['Empty graph returns 0', 'Isolated single-node components', 'Graph with cycles'],
    complexity: {
      time: 'O(V + E)',
      space: 'O(V)',
      explanation: 'Each vertex and edge is explored once across all DFS traversals.',
    },
    solution: {
      python:
        'class Solution:\n    def networkIslands(self, graph: list[list[int]]) -> int:\n        seen = [False] * len(graph)\n        count = 0\n        for i in range(len(graph)):\n            if seen[i]:\n                continue\n            count += 1\n            stack = [i]\n            seen[i] = True\n            while stack:\n                u = stack.pop()\n                for v in graph[u]:\n                    if not seen[v]:\n                        seen[v] = True\n                        stack.append(v)\n        return count',
      javascript:
        'function networkIslands(graph) {\n  const seen = new Array(graph.length).fill(false);\n  let count = 0;\n  for (let i = 0; i < graph.length; i++) {\n    if (seen[i]) continue;\n    count++;\n    const stack = [i];\n    seen[i] = true;\n    while (stack.length) {\n      const u = stack.pop();\n      for (const v of graph[u]) {\n        if (!seen[v]) { seen[v] = true; stack.push(v); }\n      }\n    }\n  }\n  return count;\n}',
      cpp: 'class Solution {\npublic:\n    int networkIslands(vector<vector<int>>& graph) {\n        vector<char> seen(graph.size(), 0);\n        int count = 0;\n        for (int i = 0; i < (int)graph.size(); i++) {\n            if (seen[i]) continue;\n            count++;\n            vector<int> st = {i};\n            seen[i] = 1;\n            while (!st.empty()) {\n                int u = st.back(); st.pop_back();\n                for (int v : graph[u]) {\n                    if (!seen[v]) { seen[v] = 1; st.push_back(v); }\n                }\n            }\n        }\n        return count;\n    }\n};',
    },
  },
  'label-repairs': {
    signature: {
      method: 'labelRepairs',
      params: [
        { name: 'source', type: 'string' },
        { name: 'target', type: 'string' },
      ],
      returnType: 'int',
    },
    pattern: '2D String Edit Distance DP',
    edgeCases: [
      'One or both strings empty',
      'Identical strings return 0',
      'Swapping adjacent letters takes 2 edits',
    ],
    complexity: {
      time: 'O(m * n)',
      space: 'O(n)',
      explanation: 'Iterative 1D DP computes Levenshtein edit distance row by row.',
    },
    solution: {
      python:
        'class Solution:\n    def labelRepairs(self, source: str, target: str) -> int:\n        m, n = len(source), len(target)\n        dp = list(range(n + 1))\n        for i in range(1, m + 1):\n            prev = dp[0]\n            dp[0] = i\n            for j in range(1, n + 1):\n                cur = dp[j]\n                if source[i - 1] == target[j - 1]:\n                    dp[j] = prev\n                else:\n                    dp[j] = 1 + min(prev, dp[j], dp[j - 1])\n                prev = cur\n        return dp[n]',
      javascript:
        'function labelRepairs(source, target) {\n  const m = source.length, n = target.length;\n  const dp = Array.from({ length: n + 1 }, (_, j) => j);\n  for (let i = 1; i <= m; i++) {\n    let prev = dp[0];\n    dp[0] = i;\n    for (let j = 1; j <= n; j++) {\n      const cur = dp[j];\n      dp[j] = source[i - 1] === target[j - 1] ? prev : 1 + Math.min(prev, dp[j], dp[j - 1]);\n      prev = cur;\n    }\n  }\n  return dp[n];\n}',
      cpp: 'class Solution {\npublic:\n    int labelRepairs(string source, string target) {\n        int m = source.size(), n = target.size();\n        vector<int> dp(n + 1);\n        iota(dp.begin(), dp.end(), 0);\n        for (int i = 1; i <= m; i++) {\n            int prev = dp[0];\n            dp[0] = i;\n            for (int j = 1; j <= n; j++) {\n                int cur = dp[j];\n                if (source[i - 1] == target[j - 1]) dp[j] = prev;\n                else dp[j] = 1 + min({prev, dp[j], dp[j - 1]});\n                prev = cur;\n            }\n        }\n        return dp[n];\n    }\n};',
    },
  },
  'inspection-rounds': {
    signature: {
      method: 'inspectionRounds',
      params: [{ name: 'n', type: 'int' }],
      returnType: 'int',
    },
    pattern: 'Logarithmic Halving',
    edgeCases: ['n = 0 returns 0', 'Exact power of 2 vs non-power of 2'],
    complexity: {
      time: 'O(log n)',
      space: 'O(1)',
      explanation: 'Integer division by 2 terminates in floor(log2(n)) + 1 iterations for n > 0.',
    },
    solution: {
      python:
        'class Solution:\n    def inspectionRounds(self, n: int) -> int:\n        rounds = 0\n        while n > 0:\n            rounds += 1\n            n //= 2\n        return rounds',
      javascript:
        'function inspectionRounds(n) {\n  let rounds = 0;\n  while (n > 0) { rounds++; n = Math.floor(n / 2); }\n  return rounds;\n}',
      cpp: 'class Solution {\npublic:\n    int inspectionRounds(int n) {\n        int rounds = 0;\n        while (n > 0) { rounds++; n /= 2; }\n        return rounds;\n    }\n};',
    },
  },
  'sorted-budget': {
    signature: {
      method: 'sortedBudget',
      params: [
        { name: 'values', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'bool',
    },
    pattern: 'Opposite-End Two Pointers',
    edgeCases: [
      'Empty or single-element list returns false',
      'Negative numbers',
      'Using same index twice disallowed',
    ],
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Left and right pointers converge at most n steps without extra allocation.',
    },
    solution: {
      python:
        'class Solution:\n    def sortedBudget(self, values: list[int], target: int) -> bool:\n        lo, hi = 0, len(values) - 1\n        while lo < hi:\n            s = values[lo] + values[hi]\n            if s == target:\n                return True\n            if s < target:\n                lo += 1\n            else:\n                hi -= 1\n        return False',
      javascript:
        'function sortedBudget(values, target) {\n  let lo = 0, hi = values.length - 1;\n  while (lo < hi) {\n    const s = values[lo] + values[hi];\n    if (s === target) return true;\n    if (s < target) lo++;\n    else hi--;\n  }\n  return false;\n}',
      cpp: 'class Solution {\npublic:\n    bool sortedBudget(vector<int>& values, int target) {\n        int lo = 0, hi = (int)values.size() - 1;\n        while (lo < hi) {\n            int s = values[lo] + values[hi];\n            if (s == target) return true;\n            if (s < target) lo++;\n            else hi--;\n        }\n        return false;\n    }\n};',
    },
  },
  'interval-total': {
    signature: {
      method: 'intervalTotal',
      params: [
        { name: 'values', type: 'int[]' },
        { name: 'left', type: 'int' },
        { name: 'right', type: 'int' },
      ],
      returnType: 'long',
    },
    pattern: 'Prefix Sums',
    edgeCases: ['left == 0', 'left == right single element', 'Negative array values'],
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation:
        'Prefix array precomputes cumulative sums for O(1) range difference pref[right+1] - pref[left].',
    },
    solution: {
      python:
        'class Solution:\n    def intervalTotal(self, values: list[int], left: int, right: int) -> int:\n        pref = [0]\n        for v in values:\n            pref.append(pref[-1] + v)\n        return pref[right + 1] - pref[left]',
      javascript:
        'function intervalTotal(values, left, right) {\n  const pref = [0];\n  for (const v of values) pref.push(pref[pref.length - 1] + v);\n  return pref[right + 1] - pref[left];\n}',
      cpp: 'class Solution {\npublic:\n    long long intervalTotal(vector<int>& values, int left, int right) {\n        vector<long long> pref(values.size() + 1, 0);\n        for (size_t i = 0; i < values.size(); i++) pref[i + 1] = pref[i] + values[i];\n        return pref[right + 1] - pref[left];\n    }\n};',
    },
  },
  'reverse-links': {
    signature: {
      method: 'reverseLinks',
      params: [
        { name: 'next', type: 'int[]' },
        { name: 'head', type: 'int' },
      ],
      returnType: 'int[]',
    },
    pattern: 'In-Place Pointer Reversal',
    edgeCases: [
      'Empty list (head = -1)',
      'Single-node chain',
      'Disconnected tail entries outside head chain remain untouched',
    ],
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Maintains prev, curr, and after pointers across one chain traversal.',
    },
    solution: {
      python:
        'class Solution:\n    def reverseLinks(self, next: list[int], head: int) -> list[int]:\n        res = list(next)\n        prev, cur = -1, head\n        while cur != -1:\n            nxt = res[cur]\n            res[cur] = prev\n            prev = cur\n            cur = nxt\n        return res',
      javascript:
        'function reverseLinks(next, head) {\n  const res = [...next];\n  let prev = -1, cur = head;\n  while (cur !== -1) {\n    const nxt = res[cur];\n    res[cur] = prev;\n    prev = cur;\n    cur = nxt;\n  }\n  return res;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> reverseLinks(vector<int>& next, int head) {\n        vector<int> res = next;\n        int prev = -1, cur = head;\n        while (cur != -1) {\n            int nxt = res[cur];\n            res[cur] = prev;\n            prev = cur;\n            cur = nxt;\n        }\n        return res;\n    }\n};',
    },
  },
  'service-line': {
    signature: {
      method: 'serviceLine',
      params: [{ name: 'events', type: 'string_opt[]' }],
      returnType: 'string[]',
    },
    pattern: 'FIFO Queue Simulation',
    edgeCases: [
      'Empty-queue poll (null on empty queue ignored)',
      'All enqueues without any serve events',
    ],
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation:
        'Each enqueued ticket is pushed once and popped at most once in O(1) amortized time.',
    },
    solution: {
      python:
        'class Solution:\n    def serviceLine(self, events: list[Optional[str]]) -> list[str]:\n        q = deque()\n        out = []\n        for e in events:\n            if e is None:\n                if q:\n                    out.append(q.popleft())\n            else:\n                q.append(e)\n        return out',
      javascript:
        'function serviceLine(events) {\n  const q = [], out = [];\n  let head = 0;\n  for (const e of events) {\n    if (e === null) {\n      if (head < q.length) out.push(q[head++]);\n    } else q.push(e);\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<string> serviceLine(vector<optional<string>>& events) {\n        queue<string> q;\n        vector<string> out;\n        for (const auto& e : events) {\n            if (!e.has_value()) {\n                if (!q.empty()) { out.push_back(q.front()); q.pop(); }\n            } else q.push(*e);\n        }\n        return out;\n    }\n};',
    },
  },
  'tree-verification': {
    signature: {
      method: 'verifyBst',
      params: [{ name: 'values', type: 'int_opt[]' }],
      returnType: 'bool',
    },
    pattern: 'BST Range Bounds / In-Order',
    edgeCases: [
      'Empty tree is valid BST',
      'Duplicate values violate strict BST property',
      'Deep subtree violating ancestor bound',
    ],
    complexity: {
      time: 'O(n)',
      space: 'O(h)',
      explanation: 'Validates strictly increasing in-order sequence across all non-null nodes.',
    },
    solution: {
      python:
        'class Solution:\n    def verifyBst(self, values: list[Optional[int]]) -> bool:\n        prev = None\n        def walk(i: int) -> bool:\n            nonlocal prev\n            if i >= len(values) or values[i] is None:\n                return True\n            if not walk(2 * i + 1):\n                return False\n            if prev is not None and values[i] <= prev:\n                return False\n            prev = values[i]\n            return walk(2 * i + 2)\n        return walk(0)',
      javascript:
        'function verifyBst(values) {\n  let prev = -Infinity;\n  function walk(i) {\n    if (i >= values.length || values[i] == null) return true;\n    if (!walk(2 * i + 1)) return false;\n    if (values[i] <= prev) return false;\n    prev = values[i];\n    return walk(2 * i + 2);\n  }\n  return walk(0);\n}',
      cpp: 'class Solution {\npublic:\n    bool verifyBst(vector<optional<int>>& values) {\n        long long prev = LLONG_MIN;\n        function<bool(int)> walk = [&](int i) -> bool {\n            if (i >= (int)values.size() || !values[i].has_value()) return true;\n            if (!walk(2 * i + 1)) return false;\n            if (*values[i] <= prev) return false;\n            prev = *values[i];\n            return walk(2 * i + 2);\n        };\n        return walk(0);\n    }\n};',
    },
  },
  'smallest-deadlines': {
    signature: {
      method: 'smallestDeadlines',
      params: [
        { name: 'values', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int[]',
    },
    pattern: 'Min-Heap / Partial Selection',
    edgeCases: ['k = 0 returns empty array', 'Duplicates preserved in result'],
    complexity: {
      time: 'O(n log k)',
      space: 'O(k)',
      explanation:
        'A size-k heap (or min-heap extraction) yields the smallest k items in ascending order.',
    },
    solution: {
      python:
        'class Solution:\n    def smallestDeadlines(self, values: list[int], k: int) -> list[int]:\n        if k <= 0:\n            return []\n        return heapq.nsmallest(k, values)',
      javascript:
        'function smallestDeadlines(values, k) {\n  if (k <= 0) return [];\n  return [...values].sort((a, b) => a - b).slice(0, k);\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> smallestDeadlines(vector<int>& values, int k) {\n        if (k <= 0) return {};\n        priority_queue<int, vector<int>, greater<int>> pq(values.begin(), values.end());\n        vector<int> out;\n        while (k-- > 0 && !pq.empty()) { out.push_back(pq.top()); pq.pop(); }\n        return out;\n    }\n};',
    },
  },
  'target-selections': {
    signature: {
      method: 'targetSelections',
      params: [
        { name: 'values', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'int',
    },
    pattern: 'Include / Exclude Backtracking',
    edgeCases: ['Zeros in input double subset count', 'Empty input matches target 0 once'],
    complexity: {
      time: 'O(2^n)',
      space: 'O(n)',
      explanation: 'Explores both include and exclude decisions per element.',
    },
    solution: {
      python:
        'class Solution:\n    def targetSelections(self, values: list[int], target: int) -> int:\n        def dfs(i: int, s: int) -> int:\n            if i == len(values):\n                return 1 if s == target else 0\n            return dfs(i + 1, s) + dfs(i + 1, s + values[i])\n        return dfs(0, 0)',
      javascript:
        'function targetSelections(values, target) {\n  function dfs(i, s) {\n    if (i === values.length) return s === target ? 1 : 0;\n    return dfs(i + 1, s) + dfs(i + 1, s + values[i]);\n  }\n  return dfs(0, 0);\n}',
      cpp: 'class Solution {\npublic:\n    int targetSelections(vector<int>& values, int target) {\n        function<int(int, int)> dfs = [&](int i, int s) -> int {\n            if (i == (int)values.size()) return s == target ? 1 : 0;\n            return dfs(i + 1, s) + dfs(i + 1, s + values[i]);\n        };\n        return dfs(0, 0);\n    }\n};',
    },
  },
  'meeting-slots': {
    signature: {
      method: 'meetingSlots',
      params: [{ name: 'slots', type: 'int[][]' }],
      returnType: 'int',
    },
    pattern: 'Greedy Interval Scheduling',
    edgeCases: ['Empty slots list', 'Touching boundaries [1,3] and [3,5] do not overlap'],
    complexity: {
      time: 'O(n log n)',
      space: 'O(1)',
      explanation: 'Sorting intervals by earliest finish time greedily maximizes compatible slots.',
    },
    solution: {
      python:
        'class Solution:\n    def meetingSlots(self, slots: list[list[int]]) -> int:\n        slots = sorted(slots, key=lambda s: s[1])\n        count, end = 0, float("-inf")\n        for a, b in slots:\n            if a >= end:\n                count += 1\n                end = b\n        return count',
      javascript:
        'function meetingSlots(slots) {\n  const sorted = [...slots].sort((a, b) => a[1] - b[1]);\n  let count = 0, end = -Infinity;\n  for (const [a, b] of sorted) {\n    if (a >= end) { count++; end = b; }\n  }\n  return count;\n}',
      cpp: 'class Solution {\npublic:\n    int meetingSlots(vector<vector<int>>& slots) {\n        sort(slots.begin(), slots.end(), [](const auto& a, const auto& b) { return a[1] < b[1]; });\n        int count = 0, end = INT_MIN;\n        for (const auto& s : slots) {\n            if (s[0] >= end) { count++; end = s[1]; }\n        }\n        return count;\n    }\n};',
    },
  },
  'prefix-count': {
    signature: {
      method: 'prefixCount',
      params: [
        { name: 'words', type: 'string[]' },
        { name: 'prefixes', type: 'string[]' },
      ],
      returnType: 'int[]',
    },
    pattern: 'Trie Prefix Frequencies',
    edgeCases: [
      'Duplicate words must each increment path count',
      'Query prefix longer than all words returns 0',
    ],
    complexity: {
      time: 'O(total chars in words and prefixes)',
      space: 'O(total trie characters)',
      explanation:
        'Inserts every word while tracking subtree counts, then answers each prefix query in O(|prefix|) time.',
    },
    solution: {
      python:
        'class Solution:\n    def prefixCount(self, words: list[str], prefixes: list[str]) -> list[int]:\n        class T:\n            def __init__(self): self.ch = {}; self.cnt = 0\n        r = T()\n        for w in words:\n            cur = r\n            cur.cnt += 1\n            for ch in w:\n                if ch not in cur.ch: cur.ch[ch] = T()\n                cur = cur.ch[ch]\n                cur.cnt += 1\n        ans = []\n        for p in prefixes:\n            cur = r\n            for ch in p:\n                cur = cur.ch.get(ch)\n                if cur is None: break\n            ans.append(cur.cnt if cur else 0)\n        return ans',
      javascript:
        'function prefixCount(words, prefixes) {\n  const root = { cnt: 0, ch: {} };\n  for (const w of words) {\n    let cur = root;\n    cur.cnt++;\n    for (const ch of w) {\n      if (!cur.ch[ch]) cur.ch[ch] = { cnt: 0, ch: {} };\n      cur = cur.ch[ch];\n      cur.cnt++;\n    }\n  }\n  return prefixes.map((p) => {\n    let cur = root;\n    for (const ch of p) {\n      if (!cur.ch[ch]) return 0;\n      cur = cur.ch[ch];\n    }\n    return cur.cnt;\n  });\n}',
      cpp: "class Solution {\n    struct Node {\n        int cnt = 0;\n        int nxt[26] = {};\n    };\npublic:\n    vector<int> prefixCount(vector<string>& words, vector<string>& prefixes) {\n        vector<Node> trie(1);\n        for (const string& w : words) {\n            int cur = 0;\n            trie[0].cnt++;\n            for (char ch : w) {\n                int c = ch - 'a';\n                if (c < 0 || c >= 26) continue;\n                if (!trie[cur].nxt[c]) {\n                    trie[cur].nxt[c] = (int)trie.size();\n                    trie.emplace_back();\n                }\n                cur = trie[cur].nxt[c];\n                trie[cur].cnt++;\n            }\n        }\n        vector<int> ans;\n        for (const string& p : prefixes) {\n            int cur = 0;\n            bool ok = true;\n            for (char ch : p) {\n                int c = ch - 'a';\n                if (c < 0 || c >= 26 || !trie[cur].nxt[c]) { ok = false; break; }\n                cur = trie[cur].nxt[c];\n            }\n            ans.push_back(ok ? trie[cur].cnt : 0);\n        }\n        return ans;\n    }\n};",
    },
  },
  'travel-time': {
    signature: {
      method: 'travelTime',
      params: [
        { name: 'n', type: 'int' },
        { name: 'edges', type: 'int[][]' },
      ],
      returnType: 'int',
    },
    pattern: "Dijkstra's Shortest Path",
    edgeCases: [
      'Destination unreachable returns -1',
      'n = 1 returns 0',
      'Multiple edges between the same nodes',
    ],
    complexity: {
      time: 'O((V + E) log V)',
      space: 'O(V + E)',
      explanation:
        'Min-heap Dijkstra pops vertices in non-decreasing distance order for non-negative edge weights.',
    },
    solution: {
      python:
        'class Solution:\n    def travelTime(self, n: int, edges: list[list[int]]) -> int:\n        adj = [[] for _ in range(n)]\n        for a, b, w in edges:\n            adj[a].append((b, w))\n        dist = [float("inf")] * n\n        dist[0] = 0\n        pq = [(0, 0)]\n        while pq:\n            d, u = heapq.heappop(pq)\n            if d > dist[u]:\n                continue\n            for v, w in adj[u]:\n                if d + w < dist[v]:\n                    dist[v] = d + w\n                    heapq.heappush(pq, (dist[v], v))\n        return -1 if dist[n - 1] == float("inf") else dist[n - 1]',
      javascript:
        'function travelTime(n, edges) {\n  const adj = Array.from({ length: n }, () => []);\n  for (const [a, b, w] of edges) adj[a].push([b, w]);\n  const dist = new Array(n).fill(Infinity);\n  dist[0] = 0;\n  const pq = [[0, 0]];\n  while (pq.length) {\n    pq.sort((x, y) => x[0] - y[0]);\n    const [d, u] = pq.shift();\n    if (d > dist[u]) continue;\n    for (const [v, w] of adj[u]) {\n      if (d + w < dist[v]) { dist[v] = d + w; pq.push([dist[v], v]); }\n    }\n  }\n  return Number.isFinite(dist[n - 1]) ? dist[n - 1] : -1;\n}',
      cpp: 'class Solution {\npublic:\n    int travelTime(int n, vector<vector<int>>& edges) {\n        vector<vector<pair<int, int>>> adj(n);\n        for (const auto& e : edges) adj[e[0]].push_back({e[1], e[2]});\n        const int INF = 1e9;\n        vector<int> dist(n, INF);\n        dist[0] = 0;\n        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;\n        pq.push({0, 0});\n        while (!pq.empty()) {\n            auto [d, u] = pq.top(); pq.pop();\n            if (d > dist[u]) continue;\n            for (auto [v, w] : adj[u]) {\n                if (d + w < dist[v]) {\n                    dist[v] = d + w;\n                    pq.push({dist[v], v});\n                }\n            }\n        }\n        return dist[n - 1] >= INF ? -1 : dist[n - 1];\n    }\n};',
    },
  },
  'merge-stations': {
    signature: {
      method: 'mergeStations',
      params: [
        { name: 'n', type: 'int' },
        { name: 'links', type: 'int[][]' },
      ],
      returnType: 'int[]',
    },
    pattern: 'Disjoint Set Union (Union-Find)',
    edgeCases: [
      'Redundant edges inside the same component leave group count unchanged',
      'Zero links returns empty list',
    ],
    complexity: {
      time: 'O(n + m alpha(n))',
      space: 'O(n)',
      explanation: 'Path compression and union by size/rank keep each merge amortized nearly O(1).',
    },
    solution: {
      python:
        'class Solution:\n    def mergeStations(self, n: int, links: list[list[int]]) -> list[int]:\n        p = list(range(n))\n        groups = n\n        def find(x: int) -> int:\n            while p[x] != x:\n                p[x] = p[p[x]]\n                x = p[x]\n            return x\n        out = []\n        for a, b in links:\n            ra, rb = find(a), find(b)\n            if ra != rb:\n                p[rb] = ra\n                groups -= 1\n            out.append(groups)\n        return out',
      javascript:
        'function mergeStations(n, links) {\n  const p = Array.from({ length: n }, (_, i) => i);\n  let groups = n;\n  const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));\n  return links.map(([a, b]) => {\n    const ra = find(a), rb = find(b);\n    if (ra !== rb) { p[rb] = ra; groups--; }\n    return groups;\n  });\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> mergeStations(int n, vector<vector<int>>& links) {\n        vector<int> p(n);\n        iota(p.begin(), p.end(), 0);\n        int groups = n;\n        function<int(int)> find = [&](int x) -> int { return p[x] == x ? x : (p[x] = find(p[x])); };\n        vector<int> out;\n        for (const auto& l : links) {\n            int ra = find(l[0]), rb = find(l[1]);\n            if (ra != rb) { p[rb] = ra; groups--; }\n            out.push_back(groups);\n        }\n        return out;\n    }\n};',
    },
  },
  'live-prefix': {
    signature: {
      method: 'livePrefix',
      params: [
        { name: 'n', type: 'int' },
        { name: 'ops', type: 'string[][]' },
      ],
      returnType: 'int[]',
    },
    pattern: 'Binary Indexed Tree (Fenwick Tree)',
    edgeCases: ['Negative delta updates', 'Repeated queries on the same index'],
    complexity: {
      time: 'O(q log n)',
      space: 'O(n)',
      explanation:
        'Point additions and prefix queries climb/descend bit positions i += i & -i in O(log n).',
    },
    solution: {
      python:
        'class Solution:\n    def livePrefix(self, n: int, ops: list[list]) -> list[int]:\n        bit = [0] * (n + 1)\n        def add(i: int, d: int):\n            i += 1\n            while i <= n:\n                bit[i] += d\n                i += i & -i\n        def query(i: int) -> int:\n            s = 0\n            i += 1\n            while i > 0:\n                s += bit[i]\n                i -= i & -i\n            return s\n        out = []\n        for op in ops:\n            if op[0] == "add":\n                add(int(op[1]), int(op[2]))\n            else:\n                out.append(query(int(op[1])))\n        return out',
      javascript:
        'function livePrefix(n, ops) {\n  const bit = new Array(n + 1).fill(0);\n  const add = (i, d) => { for (i++; i <= n; i += i & -i) bit[i] += d; };\n  const query = (i) => { let s = 0; for (i++; i > 0; i -= i & -i) s += bit[i]; return s; };\n  const out = [];\n  for (const op of ops) {\n    if (op[0] === "add") add(Number(op[1]), Number(op[2]));\n    else out.push(query(Number(op[1])));\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> livePrefix(int n, vector<vector<string>>& ops) {\n        vector<int> bit(n + 1, 0);\n        auto add = [&](int i, int d) { for (i++; i <= n; i += i & -i) bit[i] += d; };\n        auto query = [&](int i) { int s = 0; for (i++; i > 0; i -= i & -i) s += bit[i]; return s; };\n        vector<int> out;\n        for (const auto& op : ops) {\n            if (op[0] == "add") add(stoi(op[1]), stoi(op[2]));\n            else out.push_back(query(stoi(op[1])));\n        }\n        return out;\n    }\n};',
    },
  },
  'overlap-count': {
    signature: {
      method: 'overlapCount',
      params: [
        { name: 'text', type: 'string' },
        { name: 'pattern', type: 'string' },
      ],
      returnType: 'int',
    },
    pattern: 'KMP Prefix Function',
    edgeCases: [
      'Overlapping matches like "ana" in "banana" or "aa" in "aaaa"',
      'Pattern longer than text returns 0',
    ],
    complexity: {
      time: 'O(n + m)',
      space: 'O(m)',
      explanation: 'Computes the failure table lps in O(m) and streams text without backtracking.',
    },
    solution: {
      python:
        'class Solution:\n    def overlapCount(self, text: str, pattern: str) -> int:\n        m = len(pattern)\n        lps = [0] * m\n        j = 0\n        for i in range(1, m):\n            while j and pattern[i] != pattern[j]:\n                j = lps[j - 1]\n            if pattern[i] == pattern[j]:\n                j += 1\n            lps[i] = j\n        count = j = 0\n        for ch in text:\n            while j and ch != pattern[j]:\n                j = lps[j - 1]\n            if ch == pattern[j]:\n                j += 1\n            if j == m:\n                count += 1\n                j = lps[j - 1]\n        return count',
      javascript:
        'function overlapCount(text, pattern) {\n  const m = pattern.length;\n  const lps = new Array(m).fill(0);\n  for (let i = 1, j = 0; i < m; i++) {\n    while (j && pattern[i] !== pattern[j]) j = lps[j - 1];\n    if (pattern[i] === pattern[j]) j++;\n    lps[i] = j;\n  }\n  let count = 0;\n  for (let i = 0, j = 0; i < text.length; i++) {\n    while (j && text[i] !== pattern[j]) j = lps[j - 1];\n    if (text[i] === pattern[j]) j++;\n    if (j === m) { count++; j = lps[j - 1]; }\n  }\n  return count;\n}',
      cpp: 'class Solution {\npublic:\n    int overlapCount(string text, string pattern) {\n        int m = (int)pattern.size();\n        vector<int> lps(m, 0);\n        for (int i = 1, j = 0; i < m; i++) {\n            while (j && pattern[i] != pattern[j]) j = lps[j - 1];\n            if (pattern[i] == pattern[j]) j++;\n            lps[i] = j;\n        }\n        int count = 0;\n        for (int i = 0, j = 0; i < (int)text.size(); i++) {\n            while (j && text[i] != pattern[j]) j = lps[j - 1];\n            if (text[i] == pattern[j]) j++;\n            if (j == m) { count++; j = lps[j - 1]; }\n        }\n        return count;\n    }\n};',
    },
  },
  'first-capacity': {
    signature: {
      method: 'firstCapacity',
      params: [
        { name: 'values', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'int',
    },
    pattern: 'Lower Bound Binary Search',
    edgeCases: [
      'Duplicates return the earliest matching index',
      'All elements < target returns values.length',
    ],
    complexity: {
      time: 'O(log n)',
      space: 'O(1)',
      explanation:
        'Half-open [lo, hi) lower_bound converges directly to the first index with values[i] >= target.',
    },
    solution: {
      python:
        'class Solution:\n    def firstCapacity(self, values: list[int], target: int) -> int:\n        return bisect.bisect_left(values, target)',
      javascript:
        'function firstCapacity(values, target) {\n  let lo = 0, hi = values.length;\n  while (lo < hi) {\n    const mid = (lo + hi) >> 1;\n    if (values[mid] >= target) hi = mid;\n    else lo = mid + 1;\n  }\n  return lo;\n}',
      cpp: 'class Solution {\npublic:\n    int firstCapacity(vector<int>& values, int target) {\n        return (int)(lower_bound(values.begin(), values.end(), target) - values.begin());\n    }\n};',
    },
  },
  'zone-peak': {
    signature: {
      method: 'zonePeak',
      params: [
        { name: 'values', type: 'int[]' },
        { name: 'ops', type: 'string[][]' },
      ],
      returnType: 'int[]',
    },
    pattern: 'Segment Tree Range Max',
    edgeCases: [
      'Negative numbers in values and updates (initialize identity to INT_MIN)',
      'Single-element query l == r',
    ],
    complexity: {
      time: 'O(n + q log n)',
      space: 'O(n)',
      explanation:
        'Builds an iterative/recursive max segment tree for logarithmic point updates and range maximums.',
    },
    solution: {
      python:
        'class Solution:\n    def zonePeak(self, values: list[int], ops: list[list]) -> list[int]:\n        n = len(values)\n        tree = [float("-inf")] * (2 * n)\n        for i in range(n):\n            tree[n + i] = values[i]\n        for i in range(n - 1, 0, -1):\n            tree[i] = max(tree[2 * i], tree[2 * i + 1])\n        out = []\n        for op in ops:\n            if op[0] == "set":\n                p, v = int(op[1]) + n, int(op[2])\n                tree[p] = v\n                while p > 1:\n                    p //= 2\n                    tree[p] = max(tree[2 * p], tree[2 * p + 1])\n            else:\n                l, r = int(op[1]) + n, int(op[2]) + n\n                ans = float("-inf")\n                while l <= r:\n                    if l & 1: ans = max(ans, tree[l]); l += 1\n                    if not (r & 1): ans = max(ans, tree[r]); r -= 1\n                    l //= 2; r //= 2\n                out.append(ans)\n        return out',
      javascript:
        'function zonePeak(values, ops) {\n  const n = values.length;\n  const tree = new Array(2 * n).fill(-Infinity);\n  for (let i = 0; i < n; i++) tree[n + i] = values[i];\n  for (let i = n - 1; i > 0; i--) tree[i] = Math.max(tree[2 * i], tree[2 * i + 1]);\n  const out = [];\n  for (const op of ops) {\n    if (op[0] === "set") {\n      let p = Number(op[1]) + n;\n      tree[p] = Number(op[2]);\n      for (p >>= 1; p > 0; p >>= 1) tree[p] = Math.max(tree[2 * p], tree[2 * p + 1]);\n    } else {\n      let l = Number(op[1]) + n, r = Number(op[2]) + n, ans = -Infinity;\n      while (l <= r) {\n        if (l & 1) ans = Math.max(ans, tree[l++]);\n        if (!(r & 1)) ans = Math.max(ans, tree[r--]);\n        l >>= 1; r >>= 1;\n      }\n      out.push(ans);\n    }\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> zonePeak(vector<int>& values, vector<vector<string>>& ops) {\n        int n = (int)values.size();\n        vector<int> tree(2 * n, INT_MIN);\n        for (int i = 0; i < n; i++) tree[n + i] = values[i];\n        for (int i = n - 1; i > 0; i--) tree[i] = max(tree[2 * i], tree[2 * i + 1]);\n        vector<int> out;\n        for (const auto& op : ops) {\n            if (op[0] == "set") {\n                int p = stoi(op[1]) + n;\n                tree[p] = stoi(op[2]);\n                for (p >>= 1; p > 0; p >>= 1) tree[p] = max(tree[2 * p], tree[2 * p + 1]);\n            } else {\n                int l = stoi(op[1]) + n, r = stoi(op[2]) + n, ans = INT_MIN;\n                while (l <= r) {\n                    if (l & 1) ans = max(ans, tree[l++]);\n                    if (!(r & 1)) ans = max(ans, tree[r--]);\n                    l >>= 1; r >>= 1;\n                }\n                out.push_back(ans);\n            }\n        }\n        return out;\n    }\n};',
    },
  },
};
