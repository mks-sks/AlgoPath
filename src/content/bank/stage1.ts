import type { Problem } from '@/lib/types';
import { fnProblem, stdioProblem } from './builder';

export const stage1Problems: Problem[] = [
  // ======================== PROGRAMMING BASICS (10) ========================
  fnProblem({
    id: 'basics-clamp-value',
    title: 'Clamp to Safe Range',
    topicId: 'programming-basics',
    difficulty: 'Starter',
    description:
      'Given an integer value and inclusive bounds low and high, return low if value < low, high if value > high, otherwise value.',
    input: 'Three integers: value, low, and high.',
    output: 'An integer clamped into [low, high].',
    constraints: ['-10^6 <= low <= high <= 10^6', '-10^6 <= value <= 10^6'],
    examples: [
      {
        input: '{"value":15,"low":0,"high":10}',
        output: '10',
        explanation: '15 exceeds high = 10, so return 10.',
      },
      {
        input: '{"value":-3,"low":0,"high":10}',
        output: '0',
        explanation: '-3 is below low = 0, so return 0.',
      },
    ],
    edgeCases: ['value == low or value == high', 'low == high (only one valid output)'],
    signature: {
      method: 'clampValue',
      params: [
        { name: 'value', type: 'int' },
        { name: 'low', type: 'int' },
        { name: 'high', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: [],
    hints: [
      'Compare value against low first, then against high.',
      'In C++, std::clamp requires C++17; explicit if statements work clearly too.',
      'Return value when low <= value <= high.',
    ],
    pattern: 'Conditional Clamping',
    complexity: { time: 'O(1)', space: 'O(1)', explanation: 'Evaluates at most two comparisons.' },
    solution: {
      python:
        'class Solution:\n    def clampValue(self, value: int, low: int, high: int) -> int:\n        if value < low:\n            return low\n        if value > high:\n            return high\n        return value',
      javascript:
        'function clampValue(value, low, high) {\n  if (value < low) return low;\n  if (value > high) return high;\n  return value;\n}',
      cpp: 'class Solution {\npublic:\n    int clampValue(int value, int low, int high) {\n        if (value < low) return low;\n        if (value > high) return high;\n        return value;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'basics-fizz-label',
    title: 'Divisibility Tag Generator',
    topicId: 'programming-basics',
    difficulty: 'Starter',
    description:
      'For numbers 1 through n, produce a list where multiples of both 3 and 5 become "Both", multiples of 3 become "Three", multiples of 5 become "Five", and other numbers are formatted as decimal strings.',
    input: 'Positive integer n.',
    output: 'List of n strings.',
    constraints: ['1 <= n <= 1000'],
    examples: [
      {
        input: '{"n":5}',
        output: '["1","2","Three","4","Five"]',
        explanation: '3 is divisible by 3; 5 is divisible by 5.',
      },
      { input: '{"n":3}', output: '["1","2","Three"]', explanation: 'Stops at 3 inclusive.' },
    ],
    edgeCases: ['n = 15 produces "Both" at index 14', 'n = 1 returns ["1"]'],
    signature: {
      method: 'divisibilityTags',
      params: [{ name: 'n', type: 'int' }],
      returnType: 'string[]',
    },
    prerequisites: [],
    hints: [
      'Check divisibility by 15 before checking 3 or 5 alone.',
      'Convert integers using to_string (C++), str (Python), or String (JS).',
      'Collect results from 1 up to n inclusive.',
    ],
    pattern: 'Branch Ordering in Loops',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'One loop of n steps producing n labels.',
    },
    solution: {
      python:
        'class Solution:\n    def divisibilityTags(self, n: int) -> list[str]:\n        out = []\n        for i in range(1, n + 1):\n            if i % 15 == 0:\n                out.append("Both")\n            elif i % 3 == 0:\n                out.append("Three")\n            elif i % 5 == 0:\n                out.append("Five")\n            else:\n                out.append(str(i))\n        return out',
      javascript:
        'function divisibilityTags(n) {\n  const out = [];\n  for (let i = 1; i <= n; i++) {\n    if (i % 15 === 0) out.push("Both");\n    else if (i % 3 === 0) out.push("Three");\n    else if (i % 5 === 0) out.push("Five");\n    else out.push(String(i));\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<string> divisibilityTags(int n) {\n        vector<string> out;\n        out.reserve(n);\n        for (int i = 1; i <= n; i++) {\n            if (i % 15 == 0) out.push_back("Both");\n            else if (i % 3 == 0) out.push_back("Three");\n            else if (i % 5 == 0) out.push_back("Five");\n            else out.push_back(to_string(i));\n        }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'basics-count-vowels',
    title: 'Count Case-Insensitive Vowels',
    topicId: 'programming-basics',
    difficulty: 'Starter',
    description:
      'Count how many characters in text are English vowels (a, e, i, o, u), ignoring uppercase/lowercase differences.',
    input: 'String text.',
    output: 'Integer vowel count.',
    constraints: ['0 <= text.length <= 10,000'],
    examples: [
      { input: '{"text":"AlgoPath"}', output: '3', explanation: 'A, o, and a are vowels.' },
      { input: '{"text":"rhythm"}', output: '0', explanation: 'No standard vowels appear.' },
    ],
    edgeCases: ['Empty string returns 0', 'Mixed punctuation and uppercase letters'],
    signature: {
      method: 'countVowels',
      params: [{ name: 'text', type: 'string' }],
      returnType: 'int',
    },
    prerequisites: [],
    hints: [
      'Normalize each character to lowercase before testing.',
      'Check membership against aeiou.',
      'Return 0 automatically when the string is empty.',
    ],
    pattern: 'Character Scanning',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Checks each character once with constant extra space.',
    },
    solution: {
      python:
        'class Solution:\n    def countVowels(self, text: str) -> int:\n        return sum(1 for c in text.lower() if c in "aeiou")',
      javascript:
        'function countVowels(text) {\n  let c = 0;\n  for (const ch of text.toLowerCase()) if ("aeiou".includes(ch)) c++;\n  return c;\n}',
      cpp: "class Solution {\npublic:\n    int countVowels(string text) {\n        int count = 0;\n        for (unsigned char ch : text) {\n            char lo = static_cast<char>(tolower(ch));\n            if (lo == 'a' || lo == 'e' || lo == 'i' || lo == 'o' || lo == 'u') count++;\n        }\n        return count;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'basics-reverse-digits',
    title: 'Reverse Integer Digits',
    topicId: 'programming-basics',
    difficulty: 'Easy',
    description:
      'Given a non-negative integer n, return the integer formed by reversing its base-10 digits (leading zeros are dropped automatically).',
    input: 'Non-negative integer n.',
    output: 'Reversed integer.',
    constraints: ['0 <= n <= 10^9'],
    examples: [
      { input: '{"n":1204}', output: '4021', explanation: 'Digits reversed from right to left.' },
      {
        input: '{"n":1200}',
        output: '21',
        explanation: 'Trailing zeros become dropped leading zeros.',
      },
    ],
    edgeCases: ['n = 0 returns 0', 'Numbers ending in zero'],
    signature: {
      method: 'reverseDigits',
      params: [{ name: 'n', type: 'int' }],
      returnType: 'long',
    },
    prerequisites: ['programming-basics'],
    hints: [
      'Extract the last digit with n % 10 and remove it with n / 10.',
      'Accumulate rev = rev * 10 + digit inside a while loop.',
      'Use long / 64-bit accumulator in C++ so reversed 10-digit numbers never overflow int.',
    ],
    pattern: 'Digit Modulo Arithmetic',
    complexity: {
      time: 'O(log10 n)',
      space: 'O(1)',
      explanation: 'Processes one loop iteration per decimal digit.',
    },
    solution: {
      python:
        'class Solution:\n    def reverseDigits(self, n: int) -> int:\n        rev = 0\n        while n > 0:\n            rev = rev * 10 + (n % 10)\n            n //= 10\n        return rev',
      javascript:
        'function reverseDigits(n) {\n  let rev = 0;\n  while (n > 0) {\n    rev = rev * 10 + (n % 10);\n    n = Math.floor(n / 10);\n  }\n  return rev;\n}',
      cpp: 'class Solution {\npublic:\n    long long reverseDigits(int n) {\n        long long rev = 0;\n        while (n > 0) {\n            rev = rev * 10 + (n % 10);\n            n /= 10;\n        }\n        return rev;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'basics-second-largest',
    title: 'Second Largest Distinct Value',
    topicId: 'programming-basics',
    difficulty: 'Easy',
    description:
      'Given an integer list values, return the second largest distinct integer in values, or -1 if fewer than two distinct values exist.',
    input: 'Integer array values.',
    output: 'Second largest distinct integer, or -1 if absent.',
    constraints: ['0 <= values.length <= 10^5', '0 <= values[i] <= 10^9'],
    examples: [
      {
        input: '{"values":[4,9,9,7]}',
        output: '7',
        explanation: 'Largest is 9, second distinct largest is 7.',
      },
      {
        input: '{"values":[5,5,5]}',
        output: '-1',
        explanation: 'Only one distinct number exists.',
      },
    ],
    edgeCases: [
      'All elements equal returns -1',
      'Negative integers disallowed here, empty array returns -1',
      'Duplicate maximum values',
    ],
    signature: {
      method: 'secondLargest',
      params: [{ name: 'values', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['programming-basics'],
    hints: [
      'Track first = -1 and second = -1 in one pass.',
      'Only shift first to second when v > first strictly.',
      'If v < first and v > second, update second.',
    ],
    pattern: 'Single-Pass Ranking',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Finds top two distinct values without sorting.',
    },
    solution: {
      python:
        'class Solution:\n    def secondLargest(self, values: list[int]) -> int:\n        first = second = -1\n        for v in values:\n            if v > first:\n                first, second = v, first\n            elif v != first and v > second:\n                second = v\n        return second',
      javascript:
        'function secondLargest(values) {\n  let first = -1, second = -1;\n  for (const v of values) {\n    if (v > first) { second = first; first = v; }\n    else if (v !== first && v > second) second = v;\n  }\n  return second;\n}',
      cpp: 'class Solution {\npublic:\n    int secondLargest(vector<int>& values) {\n        int first = -1, second = -1;\n        for (int v : values) {\n            if (v > first) { second = first; first = v; }\n            else if (v != first && v > second) second = v;\n        }\n        return second;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'basics-run-length-check',
    title: 'Compress Equal Runs',
    topicId: 'programming-basics',
    difficulty: 'Easy',
    description:
      'Encode consecutive identical characters in text using "<char><count>" when count > 1 or "<char><1>"—always "<char><count>" for every run. Return the resulting encoded string.',
    input: 'String text.',
    output: 'Run-length encoded string.',
    constraints: ['0 <= text.length <= 5000', 'text consists of lowercase letters.'],
    examples: [
      { input: '{"text":"aaabbc"}', output: '"a3b2c1"', explanation: 'Three a, two b, one c.' },
      { input: '{"text":""}', output: '""', explanation: 'Empty input stays empty.' },
    ],
    edgeCases: [
      'Empty string',
      'Single character',
      'Repeated non-adjacent characters remain separate runs',
    ],
    signature: {
      method: 'compressRuns',
      params: [{ name: 'text', type: 'string' }],
      returnType: 'string',
    },
    prerequisites: ['programming-basics'],
    hints: [
      'Walk with index i; advance j while text[j] == text[i].',
      'Append text[i] and stringified run length j - i.',
      'Set i = j for the next run.',
    ],
    pattern: 'Group Consecutive Elements',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Each index is visited once.' },
    solution: {
      python:
        'class Solution:\n    def compressRuns(self, text: str) -> str:\n        out = []\n        i, n = 0, len(text)\n        while i < n:\n            j = i\n            while j < n and text[j] == text[i]:\n                j += 1\n            out.append(text[i] + str(j - i))\n            i = j\n        return "".join(out)',
      javascript:
        'function compressRuns(text) {\n  const out = [];\n  for (let i = 0; i < text.length; ) {\n    let j = i;\n    while (j < text.length && text[j] === text[i]) j++;\n    out.push(text[i] + String(j - i));\n    i = j;\n  }\n  return out.join("");\n}',
      cpp: 'class Solution {\npublic:\n    string compressRuns(string text) {\n        string out;\n        for (int i = 0, n = (int)text.size(); i < n;) {\n            int j = i;\n            while (j < n && text[j] == text[i]) j++;\n            out.push_back(text[i]);\n            out += to_string(j - i);\n            i = j;\n        }\n        return out;\n    }\n};',
    },
  }),
  stdioProblem({
    id: 'basics-stdio-receipt',
    title: 'Line-Item Cafe Receipt (Stdio)',
    topicId: 'programming-basics',
    difficulty: 'Easy',
    description:
      'Read n followed by n pairs (quantity, unitPrice) from standard input. Print the grand total on a single line.',
    input: 'Line 1: integer n. Next n lines: two integers qty and price.',
    output: 'A single 64-bit integer grand total.',
    constraints: ['0 <= n <= 10^5', '0 <= qty, price <= 10^6'],
    examples: [
      { input: '3\n2 5\n1 12\n4 3\n', output: '34', explanation: '2*5 + 1*12 + 4*3 = 34.' },
      { input: '0\n', output: '0', explanation: 'Zero items cost 0.' },
    ],
    edgeCases: ['n = 0 prints 0', 'Products up to 10^17 require 64-bit integer accumulation'],
    prerequisites: ['programming-basics'],
    hints: [
      'Read integer n first.',
      'Loop n times accumulating qty * price into a 64-bit total.',
      'Print the total followed by a newline.',
    ],
    pattern: 'Standard I/O Aggregation',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Streams input line-by-line with constant memory.',
    },
    solution: {
      python:
        'import sys\ndata = sys.stdin.read().split()\nn = int(data[0]) if data else 0\ntotal = 0\nfor i in range(n):\n    total += int(data[1 + 2 * i]) * int(data[2 + 2 * i])\nprint(total)',
      javascript:
        'const fs = require("fs");\nconst tokens = fs.readFileSync(0, "utf8").trim().split(/\\s+/).filter(Boolean);\nconst n = tokens.length ? Number(tokens[0]) : 0;\nlet total = 0;\nfor (let i = 0; i < n; i++) total += Number(tokens[1 + 2 * i]) * Number(tokens[2 + 2 * i]);\nconsole.log(total);',
      cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    long long total = 0;\n    for (int i = 0; i < n; i++) {\n        long long q, p;\n        cin >> q >> p;\n        total += q * p;\n    }\n    cout << total << "\\n";\n    return 0;\n}',
    },
  }),
  fnProblem({
    id: 'basics-digit-root',
    title: 'Repeated Digit Sum',
    topicId: 'programming-basics',
    difficulty: 'Easy',
    description:
      'Repeatedly sum the base-10 digits of non-negative integer n until a single-digit number remains.',
    input: 'Non-negative integer n.',
    output: 'Single-digit integer result.',
    constraints: ['0 <= n <= 10^9'],
    examples: [
      { input: '{"n":38}', output: '2', explanation: '3 + 8 = 11 -> 1 + 1 = 2.' },
      { input: '{"n":0}', output: '0', explanation: 'Zero already has one digit.' },
    ],
    edgeCases: ['n = 0 returns 0', 'Multiples of 9 > 0 return 9'],
    signature: {
      method: 'digitRoot',
      params: [{ name: 'n', type: 'int' }],
      returnType: 'int',
    },
    prerequisites: ['programming-basics'],
    hints: [
      'Loop while n >= 10, replacing n with the sum of its digits.',
      'Alternatively use digital root congruence: 1 + (n - 1) % 9 when n > 0.',
      'Handle n == 0 explicitly.',
    ],
    pattern: 'Loop Termination / Congruence',
    complexity: {
      time: 'O(1) or O(log n)',
      space: 'O(1)',
      explanation: 'Closed-form congruence runs in constant time.',
    },
    solution: {
      python:
        'class Solution:\n    def digitRoot(self, n: int) -> int:\n        return 0 if n == 0 else 1 + (n - 1) % 9',
      javascript: 'function digitRoot(n) {\n  return n === 0 ? 0 : 1 + ((n - 1) % 9);\n}',
      cpp: 'class Solution {\npublic:\n    int digitRoot(int n) {\n        return n == 0 ? 0 : 1 + (n - 1) % 9;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'basics-swap-adjacent',
    title: 'Swap Adjacent Pairs In-Place',
    topicId: 'programming-basics',
    difficulty: 'Easy',
    description:
      'Swap every adjacent pair (values[0], values[1]), (values[2], values[3]), ... in place. If the length is odd, leave the final element unchanged.',
    input: 'Integer array values.',
    output: 'Mutated values array.',
    constraints: ['0 <= values.length <= 10^4'],
    examples: [
      {
        input: '{"values":[1,2,3,4,5]}',
        output: '[2,1,4,3,5]',
        explanation: 'Last element 5 has no partner.',
      },
      { input: '{"values":[10,20]}', output: '[20,10]', explanation: 'Single pair swapped.' },
    ],
    edgeCases: ['Empty array', 'Odd length array', 'Single element'],
    signature: {
      method: 'swapAdjacent',
      params: [{ name: 'values', type: 'int[]' }],
      returnType: 'int[]',
      inPlace: true,
    },
    prerequisites: ['programming-basics'],
    hints: [
      'Step index i by 2 while i + 1 < length.',
      'Swap values[i] and values[i + 1].',
      'Check boundary i + 1 < length carefully.',
    ],
    pattern: 'Step-2 Traversal',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Mutates array in place.' },
    solution: {
      python:
        'class Solution:\n    def swapAdjacent(self, values: list[int]) -> None:\n        for i in range(0, len(values) - 1, 2):\n            values[i], values[i + 1] = values[i + 1], values[i]',
      javascript:
        'function swapAdjacent(values) {\n  for (let i = 0; i + 1 < values.length; i += 2) {\n    [values[i], values[i + 1]] = [values[i + 1], values[i]];\n  }\n}',
      cpp: 'class Solution {\npublic:\n    void swapAdjacent(vector<int>& values) {\n        for (int i = 0; i + 1 < (int)values.size(); i += 2) {\n            swap(values[i], values[i + 1]);\n        }\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-basics-gradebook',
    title: 'Boss: Weighted Gradebook Filter',
    topicId: 'programming-basics',
    difficulty: 'Medium',
    isBoss: true,
    description:
      'For each student score record [rawScore, bonus, absentDays], finalScore = min(100, rawScore + bonus - 2 * absentDays). Keep students with finalScore >= threshold and return their sorted final scores in descending order.',
    input: '2D array records ([rawScore, bonus, absentDays]) and integer threshold.',
    output: 'Descending sorted list of qualifying final scores.',
    constraints: ['0 <= records.length <= 10^4', '0 <= threshold <= 100'],
    examples: [
      {
        input: '{"records":[[80,10,1],[65,5,4],[95,20,0]],"threshold":75}',
        output: '[100,88]',
        explanation: 'Scores are 88, 62, 100 (capped); >= 75 gives [100, 88].',
      },
      {
        input: '{"records":[[50,0,5]],"threshold":50}',
        output: '[]',
        explanation: '40 is below threshold.',
      },
    ],
    edgeCases: [
      'Score exceeds 100 gets capped to 100',
      'Penalty can make final score negative',
      'Empty records',
    ],
    signature: {
      method: 'qualifyingGrades',
      params: [
        { name: 'records', type: 'int[][]' },
        { name: 'threshold', type: 'int' },
      ],
      returnType: 'int[]',
    },
    prerequisites: ['programming-basics'],
    hints: [
      'Compute capped final score per student.',
      'Filter values >= threshold and sort descending.',
      'Remember negative final scores remain below threshold >= 0.',
    ],
    pattern: 'Transform, Filter, and Sort',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Filters qualifying scores and sorts them.',
    },
    solution: {
      python:
        'class Solution:\n    def qualifyingGrades(self, records: list[list[int]], threshold: int) -> list[int]:\n        res = []\n        for r, b, a in records:\n            final = min(100, r + b - 2 * a)\n            if final >= threshold:\n                res.append(final)\n        res.sort(reverse=True)\n        return res',
      javascript:
        'function qualifyingGrades(records, threshold) {\n  const res = [];\n  for (const [r, b, a] of records) {\n    const finalScore = Math.min(100, r + b - 2 * a);\n    if (finalScore >= threshold) res.push(finalScore);\n  }\n  return res.sort((x, y) => y - x);\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> qualifyingGrades(vector<vector<int>>& records, int threshold) {\n        vector<int> res;\n        for (const auto& rec : records) {\n            int score = min(100, rec[0] + rec[1] - 2 * rec[2]);\n            if (score >= threshold) res.push_back(score);\n        }\n        sort(res.rbegin(), res.rend());\n        return res;\n    }\n};',
    },
  }),

  // ======================== C++17 & STL FUNDAMENTALS (10) ========================
  stdioProblem({
    id: 'cpp-sum-io',
    title: 'Fast Stream Aggregate (C++ Stdio)',
    topicId: 'cpp-fundamentals',
    difficulty: 'Starter',
    description:
      'Read an integer n followed by n 32-bit signed integers from standard input. Output the total sum as a 64-bit integer using fast I/O.',
    input: 'Line 1: integer n. Next: n whitespace-separated integers.',
    output: '64-bit integer sum followed by newline.',
    constraints: ['0 <= n <= 10^5', '-10^9 <= a[i] <= 10^9'],
    examples: [
      { input: '4\n10 20 -5 15\n', output: '40', explanation: '10 + 20 - 5 + 15 = 40.' },
      {
        input: '2\n1000000000 1000000000\n',
        output: '2000000000',
        explanation: 'Close to 32-bit int limit.',
      },
    ],
    edgeCases: ['n = 0 prints 0', 'Negative total', 'Exceeding 32-bit int max (~2.14e9)'],
    prerequisites: ['programming-basics'],
    hints: [
      'Disable C stdio sync with ios::sync_with_stdio(false); cin.tie(nullptr);',
      'Declare the accumulator as long long in C++.',
      'Print with "\\n" rather than endl.',
    ],
    pattern: 'C++17 Standard Stream I/O',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Streams numbers in constant extra memory.',
    },
    solution: {
      python:
        'import sys\ndata = sys.stdin.read().split()\nn = int(data[0]) if data else 0\nprint(sum(int(x) for x in data[1:1+n]))',
      javascript:
        'const fs = require("fs");\nconst t = fs.readFileSync(0, "utf8").trim().split(/\\s+/).filter(Boolean);\nconst n = t.length ? Number(t[0]) : 0;\nlet s = 0;\nfor (let i = 1; i <= n; i++) s += Number(t[i]);\nconsole.log(s);',
      cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    long long sum = 0;\n    for (int i = 0; i < n; i++) {\n        long long x;\n        cin >> x;\n        sum += x;\n    }\n    cout << sum << "\\n";\n    return 0;\n}',
    },
  }),
  fnProblem({
    id: 'cpp-overflow-sum',
    title: 'Prefix Overflow Guard (64-bit)',
    topicId: 'cpp-fundamentals',
    difficulty: 'Easy',
    description:
      'Given an array of 32-bit integers values, return the maximum prefix sum encountered at any index (1-based non-empty prefix) or 0 if all non-empty prefixes are negative. Use 64-bit arithmetic in C++ so large positive totals do not overflow 32-bit int.',
    input: 'Integer array values.',
    output: '64-bit maximum prefix sum (>= 0).',
    constraints: ['0 <= values.length <= 10^5', '-10^9 <= values[i] <= 10^9'],
    examples: [
      {
        input: '{"values":[2000000000,2000000000,-1000]}',
        output: '4000000000',
        explanation: '4e9 exceeds 32-bit signed int max.',
      },
      {
        input: '{"values":[-5,-2,10]}',
        output: '3',
        explanation: 'Prefixes are -5, -7, 3; best with 0 floor is 3.',
      },
    ],
    edgeCases: ['Empty list returns 0', '32-bit overflow if using int instead of long long'],
    signature: {
      method: 'maxPrefix64',
      params: [{ name: 'values', type: 'int[]' }],
      returnType: 'long',
    },
    prerequisites: ['cpp-fundamentals'],
    hints: [
      'Initialize running and best as long long (0LL) in C++.',
      'Add values[i] promoted to long long each step.',
      'Track max(best, running).',
    ],
    pattern: '64-Bit Safe Accumulation',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Single linear scan using two 64-bit variables.',
    },
    solution: {
      python:
        'class Solution:\n    def maxPrefix64(self, values: list[int]) -> int:\n        run = best = 0\n        for v in values:\n            run += v\n            if run > best:\n                best = run\n        return best',
      javascript:
        'function maxPrefix64(values) {\n  let run = 0, best = 0;\n  for (const v of values) {\n    run += v;\n    if (run > best) best = run;\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    long long maxPrefix64(vector<int>& values) {\n        long long run = 0, best = 0;\n        for (int v : values) {\n            run += v;\n            best = max(best, run);\n        }\n        return best;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'cpp-reference-swap',
    title: 'Swap Min and Max by Reference',
    topicId: 'cpp-fundamentals',
    difficulty: 'Easy',
    description:
      'Find the earliest index of the minimum element and the earliest index of the maximum element in values, then swap them in place. If the array is empty or identical, leave it unchanged.',
    input: 'Integer array values.',
    output: 'Mutated values array with earliest min and earliest max swapped.',
    constraints: ['0 <= values.length <= 10^4'],
    examples: [
      {
        input: '{"values":[4,1,9,2]}',
        output: '[4,9,1,2]',
        explanation: 'Min 1 (idx 1) swaps with Max 9 (idx 2).',
      },
      {
        input: '{"values":[3,3,1,3]}',
        output: '[1,3,3,3]',
        explanation: 'Earliest max is index 0, earliest min is index 2.',
      },
    ],
    edgeCases: [
      'All elements equal',
      'Empty or single-element array',
      'Duplicate extrema pick earliest indices',
    ],
    signature: {
      method: 'swapExtrema',
      params: [{ name: 'values', type: 'int[]' }],
      returnType: 'int[]',
      inPlace: true,
    },
    prerequisites: ['cpp-fundamentals'],
    hints: [
      'Track indices minIdx = 0 and maxIdx = 0 while scanning.',
      'Use strict < and > so ties retain earliest indices.',
      'Call std::swap(values[minIdx], values[maxIdx]).',
    ],
    pattern: 'Reference Parameter Mutation',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Mutates vector by reference without copying.',
    },
    solution: {
      python:
        'class Solution:\n    def swapExtrema(self, values: list[int]) -> None:\n        if not values:\n            return\n        mn = mx = 0\n        for i, v in enumerate(values):\n            if v < values[mn]: mn = i\n            if v > values[mx]: mx = i\n        values[mn], values[mx] = values[mx], values[mn]',
      javascript:
        'function swapExtrema(values) {\n  if (!values.length) return;\n  let mn = 0, mx = 0;\n  for (let i = 1; i < values.length; i++) {\n    if (values[i] < values[mn]) mn = i;\n    if (values[i] > values[mx]) mx = i;\n  }\n  [values[mn], values[mx]] = [values[mx], values[mn]];\n}',
      cpp: 'class Solution {\npublic:\n    void swapExtrema(vector<int>& values) {\n        if (values.empty()) return;\n        int mn = 0, mx = 0;\n        for (int i = 1; i < (int)values.size(); i++) {\n            if (values[i] < values[mn]) mn = i;\n            if (values[i] > values[mx]) mx = i;\n        }\n        swap(values[mn], values[mx]);\n    }\n};',
    },
  }),
  fnProblem({
    id: 'cpp-reverse-inplace',
    title: 'Reverse Vector Segment In-Place',
    topicId: 'cpp-fundamentals',
    difficulty: 'Easy',
    description: 'Reverse the elements of nums in place without allocating an auxiliary copy.',
    input: 'Integer array nums.',
    output: 'Mutated nums reversed.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      { input: '{"nums":[1,2,3,4]}', output: '[4,3,2,1]', explanation: 'Reversed in O(1) space.' },
      { input: '{"nums":[7]}', output: '[7]', explanation: 'Single element remains unchanged.' },
    ],
    edgeCases: ['Empty vector', 'Odd length middle element untouched'],
    signature: {
      method: 'reverseInPlace',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[]',
      inPlace: true,
    },
    prerequisites: ['cpp-fundamentals'],
    hints: [
      'Initialize two indices lo = 0 and hi = size - 1.',
      'Swap while lo < hi, moving lo++ and hi--.',
      'In C++, reverse(nums.begin(), nums.end()) uses bidirectional iterators.',
    ],
    pattern: 'Iterators / Two-Pointer In-Place Swap',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Swaps floor(n/2) element pairs in place.',
    },
    solution: {
      python:
        'class Solution:\n    def reverseInPlace(self, nums: list[int]) -> None:\n        nums.reverse()',
      javascript:
        'function reverseInPlace(nums) {\n  for (let l = 0, r = nums.length - 1; l < r; l++, r--) {\n    [nums[l], nums[r]] = [nums[r], nums[l]];\n  }\n}',
      cpp: 'class Solution {\npublic:\n    void reverseInPlace(vector<int>& nums) {\n        reverse(nums.begin(), nums.end());\n    }\n};',
    },
  }),
  fnProblem({
    id: 'cpp-struct-points',
    title: 'Sort Stations by Distance Struct',
    topicId: 'cpp-fundamentals',
    difficulty: 'Easy',
    description:
      'Given points formatted as [x, y, id], return the IDs ordered closest-first by squared Euclidean distance x*x + y*y. Break ties by smaller id.',
    input: '2D integer array points where each row is [x, y, id].',
    output: 'Array of sorted point IDs.',
    constraints: ['0 <= points.length <= 10^4', '-10^4 <= x, y <= 10^4'],
    examples: [
      {
        input: '{"points":[[3,4,1],[1,1,2],[-1,1,3]]}',
        output: '[2,3,1]',
        explanation: 'Distances: id2=2, id3=2, id1=25; tie broken by id.',
      },
      { input: '{"points":[[0,0,5]]}', output: '[5]', explanation: 'Origin distance is 0.' },
    ],
    edgeCases: [
      'Multiple points tied at equal squared distance',
      'Large coordinates require 64-bit product',
    ],
    signature: {
      method: 'sortPointIds',
      params: [{ name: 'points', type: 'int[][]' }],
      returnType: 'int[]',
    },
    prerequisites: ['cpp-fundamentals'],
    hints: [
      'Define a C++ struct Point { long long d2; int id; } or lambda comparator.',
      'Compare d2 = 1LL * x * x + 1LL * y * y first, then id ascending.',
      'Map sorted entries back to their id.',
    ],
    pattern: 'Structs & Custom Comparators',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Sorts Point records using a strict weak ordering.',
    },
    solution: {
      python:
        'class Solution:\n    def sortPointIds(self, points: list[list[int]]) -> list[int]:\n        return [p[2] for p in sorted(points, key=lambda p: (p[0] * p[0] + p[1] * p[1], p[2]))]',
      javascript:
        'function sortPointIds(points) {\n  return [...points]\n    .sort((a, b) => (a[0] * a[0] + a[1] * a[1]) - (b[0] * b[0] + b[1] * b[1]) || a[2] - b[2])\n    .map((p) => p[2]);\n}',
      cpp: 'class Solution {\n    struct Station { long long d2; int id; };\npublic:\n    vector<int> sortPointIds(vector<vector<int>>& points) {\n        vector<Station> items;\n        items.reserve(points.size());\n        for (const auto& p : points) {\n            items.push_back({1LL * p[0] * p[0] + 1LL * p[1] * p[1], p[2]});\n        }\n        sort(items.begin(), items.end(), [](const Station& a, const Station& b) {\n            if (a.d2 != b.d2) return a.d2 < b.d2;\n            return a.id < b.id;\n        });\n        vector<int> out;\n        out.reserve(items.size());\n        for (const auto& s : items) out.push_back(s.id);\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'cpp-stl-comparator-bounds',
    title: 'Range Count with lower_bound & upper_bound',
    topicId: 'cpp-fundamentals',
    difficulty: 'Medium',
    description:
      'Given an unsorted array scores and queries [[low, high], ...], sort scores once and return for each query how many scores satisfy low <= score <= high.',
    input: 'Array scores and 2D array queries of [low, high].',
    output: 'Array of counts per query.',
    constraints: ['0 <= scores.length, queries.length <= 50,000'],
    examples: [
      {
        input: '{"scores":[5,2,8,5,1],"queries":[[2,5],[6,10]]}',
        output: '[3,1]',
        explanation: 'Sorted [1,2,5,5,8]: three values in [2,5], one value (8) in [6,10].',
      },
      {
        input: '{"scores":[],"queries":[[0,10]]}',
        output: '[0]',
        explanation: 'Empty scores yields 0.',
      },
    ],
    edgeCases: ['Empty scores', 'low > high yields 0', 'Repeated boundary duplicates'],
    signature: {
      method: 'countInRanges',
      params: [
        { name: 'scores', type: 'int[]' },
        { name: 'queries', type: 'int[][]' },
      ],
      returnType: 'int[]',
    },
    prerequisites: ['cpp-fundamentals'],
    hints: [
      'Sort scores ascending once first.',
      'In C++, upper_bound(begin, end, hi) - lower_bound(begin, end, lo) counts inclusive values.',
      'Guard low > high -> return 0.',
    ],
    pattern: 'STL Sorting + lower_bound / upper_bound',
    complexity: {
      time: 'O((n + q) log n)',
      space: 'O(1) extra',
      explanation: 'O(n log n) sort followed by O(log n) binary search per query.',
    },
    solution: {
      python:
        'class Solution:\n    def countInRanges(self, scores: list[int], queries: list[list[int]]) -> list[int]:\n        s = sorted(scores)\n        return [0 if l > r else bisect.bisect_right(s, r) - bisect.bisect_left(s, l) for l, r in queries]',
      javascript:
        'function countInRanges(scores, queries) {\n  const s = [...scores].sort((a, b) => a - b);\n  const lb = (x) => { let l = 0, r = s.length; while (l < r) { const m = (l + r) >> 1; if (s[m] >= x) r = m; else l = m + 1; } return l; };\n  const ub = (x) => { let l = 0, r = s.length; while (l < r) { const m = (l + r) >> 1; if (s[m] > x) r = m; else l = m + 1; } return l; };\n  return queries.map(([l, r]) => (l > r ? 0 : ub(r) - lb(l)));\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> countInRanges(vector<int>& scores, vector<vector<int>>& queries) {\n        sort(scores.begin(), scores.end());\n        vector<int> ans;\n        ans.reserve(queries.size());\n        for (const auto& q : queries) {\n            if (q[0] > q[1]) { ans.push_back(0); continue; }\n            auto lo = lower_bound(scores.begin(), scores.end(), q[0]);\n            auto hi = upper_bound(scores.begin(), scores.end(), q[1]);\n            ans.push_back((int)(hi - lo));\n        }\n        return ans;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'cpp-unique-sorted',
    title: 'Deduplicate Sorted Elements (erase-unique)',
    topicId: 'cpp-fundamentals',
    difficulty: 'Easy',
    description:
      'Given a sorted or unsorted integer list values, return all distinct values sorted in ascending order.',
    input: 'Integer array values.',
    output: 'Sorted unique values array.',
    constraints: ['0 <= values.length <= 10^5'],
    examples: [
      {
        input: '{"values":[4,1,4,2,1,3]}',
        output: '[1,2,3,4]',
        explanation: 'Duplicates removed and ordered ascending.',
      },
      { input: '{"values":[]}', output: '[]', explanation: 'Empty input returns empty output.' },
    ],
    edgeCases: ['Empty input', 'All elements equal', 'Negative numbers'],
    signature: {
      method: 'uniqueSorted',
      params: [{ name: 'values', type: 'int[]' }],
      returnType: 'int[]',
    },
    prerequisites: ['cpp-fundamentals'],
    hints: [
      'Sort first, then apply std::unique + vector::erase (or use set).',
      'In Python sorted(set(values)); in JS [...new Set(values)].sort((a,b)=>a-b).',
    ],
    pattern: 'STL sort + unique / Set',
    complexity: {
      time: 'O(n log n)',
      space: 'O(1) extra',
      explanation: 'In-place sort + unique idiom avoids tree-node overhead.',
    },
    solution: {
      python:
        'class Solution:\n    def uniqueSorted(self, values: list[int]) -> list[int]:\n        return sorted(set(values))',
      javascript:
        'function uniqueSorted(values) {\n  return [...new Set(values)].sort((a, b) => a - b);\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> uniqueSorted(vector<int>& values) {\n        sort(values.begin(), values.end());\n        values.erase(unique(values.begin(), values.end()), values.end());\n        return values;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'cpp-top-k-map',
    title: 'Most Frequent Word Tie-Broken Lexicographically',
    topicId: 'cpp-fundamentals',
    difficulty: 'Medium',
    description:
      'Given a list of lowercase words, return the word with highest frequency. If multiple words share the maximum count, return the lexicographically smallest one. Return "" if words is empty.',
    input: 'String array words.',
    output: 'Winning word string.',
    constraints: ['0 <= words.length <= 10^4'],
    examples: [
      {
        input: '{"words":["code","cpp","code","stl","stl"]}',
        output: '"code"',
        explanation: 'Both code and stl appear twice; "code" < "stl".',
      },
      { input: '{"words":["solo"]}', output: '"solo"', explanation: 'Single word.' },
    ],
    edgeCases: ['Empty word array returns ""', 'Tie breaking between words with same frequency'],
    signature: {
      method: 'mostFrequentWord',
      params: [{ name: 'words', type: 'string[]' }],
      returnType: 'string',
    },
    prerequisites: ['cpp-fundamentals'],
    hints: [
      'Count occurrences in unordered_map<string, int> or ordered std::map<string, int>.',
      'If iterating ordered map<string, int> from start to end, strict > count guarantees smallest tie winner.',
    ],
    pattern: 'STL Ordered/Unordered Maps',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Ordered map maintains lexicographical order automatically.',
    },
    solution: {
      python:
        'class Solution:\n    def mostFrequentWord(self, words: list[str]) -> str:\n        if not words:\n            return ""\n        cnt = Counter(words)\n        return min(cnt.keys(), key=lambda w: (-cnt[w], w))',
      javascript:
        'function mostFrequentWord(words) {\n  if (!words.length) return "";\n  const cnt = new Map();\n  for (const w of words) cnt.set(w, (cnt.get(w) || 0) + 1);\n  let best = "", bestC = 0;\n  for (const [w, c] of cnt) {\n    if (c > bestC || (c === bestC && w < best)) { best = w; bestC = c; }\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    string mostFrequentWord(vector<string>& words) {\n        map<string, int> cnt;\n        for (const auto& w : words) cnt[w]++;\n        string best;\n        int bestC = 0;\n        for (const auto& [w, c] : cnt) {\n            if (c > bestC) { bestC = c; best = w; }\n        }\n        return best;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'cpp-custom-leaderboard',
    title: 'Comparator Leaderboard Ranking',
    topicId: 'cpp-fundamentals',
    difficulty: 'Medium',
    description:
      'Sort contest entries formatted as [score, penalty, id] by higher score first; on ties, smaller penalty first; on further ties, smaller id first. Return the ordered list of ids.',
    input: '2D array entries ([score, penalty, id]).',
    output: 'Ranked integer list of contestant ids.',
    constraints: ['0 <= entries.length <= 10^4'],
    examples: [
      {
        input: '{"entries":[[200,15,2],[200,10,5],[300,40,1]]}',
        output: '[1,5,2]',
        explanation: 'Score 300 wins; score 200 ties break by penalty 10 < 15.',
      },
      { input: '{"entries":[]}', output: '[]', explanation: 'Empty leaderboard.' },
    ],
    edgeCases: ['Triple-key tie break on identical score and penalty', 'Negative score entries'],
    signature: {
      method: 'rankContestants',
      params: [{ name: 'entries', type: 'int[][]' }],
      returnType: 'int[]',
    },
    prerequisites: ['cpp-fundamentals'],
    hints: [
      'Write a strict weak ordering comparator checking score != first, then penalty !=, then id.',
      'Return false on equal elements (never <= in std::sort!).',
    ],
    pattern: 'Multi-Key Strict Weak Ordering',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      explanation: 'Comparison sort with O(1) comparator.',
    },
    solution: {
      python:
        'class Solution:\n    def rankContestants(self, entries: list[list[int]]) -> list[int]:\n        return [e[2] for e in sorted(entries, key=lambda e: (-e[0], e[1], e[2]))]',
      javascript:
        'function rankContestants(entries) {\n  return [...entries]\n    .sort((a, b) => (b[0] - a[0]) || (a[1] - b[1]) || (a[2] - b[2]))\n    .map((e) => e[2]);\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> rankContestants(vector<vector<int>>& entries) {\n        sort(entries.begin(), entries.end(), [](const auto& a, const auto& b) {\n            if (a[0] != b[0]) return a[0] > b[0];\n            if (a[1] != b[1]) return a[1] < b[1];\n            return a[2] < b[2];\n        });\n        vector<int> out;\n        out.reserve(entries.size());\n        for (const auto& e : entries) out.push_back(e[2]);\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-cpp-inventory-stl',
    title: 'Boss: STL Order Book Matcher',
    topicId: 'cpp-fundamentals',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Maintain a sorted catalog of distinct item prices, starting empty. Process operations: ["add", price] inserts price if not present; ["del", price] removes price if present; ["next", target] appends the smallest catalog price >= target, or -1 if none exists. Return the list of answers for all "next" queries.',
    input: '2D string matrix ops (each row is ["add"|"del"|"next", number]).',
    output: 'Array of integer answers for each "next" query.',
    constraints: ['1 <= ops.length <= 50,000', '-10^9 <= price, target <= 10^9'],
    examples: [
      {
        input: '{"ops":[["add",10],["add",25],["next",12],["del",25],["next",12]]}',
        output: '[25,-1]',
        explanation: 'First >= 12 is 25; after deleting 25 no price >= 12 exists.',
      },
      { input: '{"ops":[["next",5]]}', output: '[-1]', explanation: 'Empty catalog returns -1.' },
    ],
    edgeCases: [
      'Deleting missing element must be ignored cleanly',
      'Exact match lower_bound query',
      'Duplicate add operations',
    ],
    signature: {
      method: 'matchCatalog',
      params: [{ name: 'ops', type: 'string[][]' }],
      returnType: 'int[]',
    },
    prerequisites: ['cpp-fundamentals'],
    hints: [
      'In C++, std::set<int> gives O(log n) insert, erase, and .lower_bound(target)!',
      'Compare returned iterator against s.end() before dereferencing.',
    ],
    pattern: 'Balanced Tree Set + lower_bound Method',
    complexity: {
      time: 'O(q log q)',
      space: 'O(q)',
      explanation: 'Each dynamic order-book operation runs in logarithmic time.',
    },
    solution: {
      python:
        'class Solution:\n    def matchCatalog(self, ops: list[list]) -> list[int]:\n        # Keep sorted list via bisect (small enough or insort)\n        arr, st = [], set()\n        out = []\n        for op in ops:\n            kind, val = op[0], int(op[1])\n            if kind == "add":\n                if val not in st:\n                    st.add(val)\n                    bisect.insort(arr, val)\n            elif kind == "del":\n                if val in st:\n                    st.remove(val)\n                    idx = bisect.bisect_left(arr, val)\n                    arr.pop(idx)\n            else:\n                idx = bisect.bisect_left(arr, val)\n                out.append(arr[idx] if idx < len(arr) else -1)\n        return out',
      javascript:
        'function matchCatalog(ops) {\n  const arr = [];\n  const lb = (x) => { let l = 0, r = arr.length; while (l < r) { const m = (l + r) >> 1; if (arr[m] >= x) r = m; else l = m + 1; } return l; };\n  const out = [];\n  for (const op of ops) {\n    const kind = op[0], v = Number(op[1]);\n    if (kind === "add") { const i = lb(v); if (i === arr.length || arr[i] !== v) arr.splice(i, 0, v); }\n    else if (kind === "del") { const i = lb(v); if (i < arr.length && arr[i] === v) arr.splice(i, 1); }\n    else { const i = lb(v); out.push(i < arr.length ? arr[i] : -1); }\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> matchCatalog(vector<vector<string>>& ops) {\n        set<int> cat;\n        vector<int> out;\n        for (const auto& op : ops) {\n            int val = stoi(op[1]);\n            if (op[0] == "add") cat.insert(val);\n            else if (op[0] == "del") cat.erase(val);\n            else {\n                auto it = cat.lower_bound(val);\n                out.push_back(it == cat.end() ? -1 : *it);\n            }\n        }\n        return out;\n    }\n};',
    },
  }),

  // ======================== TIME & SPACE COMPLEXITY (8) ========================
  fnProblem({
    id: 'comp-power-steps',
    title: 'Count Doubling Steps Below Limit',
    topicId: 'complexity',
    difficulty: 'Starter',
    description:
      'Starting from power = 1, how many times can you multiply power by 2 while keeping power <= limit?',
    input: 'Positive integer limit.',
    output: 'Integer number of multiplications.',
    constraints: ['1 <= limit <= 10^9'],
    examples: [
      {
        input: '{"limit":8}',
        output: '3',
        explanation: '1 -> 2 -> 4 -> 8 takes 3 multiplications.',
      },
      { input: '{"limit":1}', output: '0', explanation: 'Doubling once exceeds 1.' },
    ],
    edgeCases: ['limit = 1 returns 0', 'Large limit near 10^9 needs 64-bit multiplication check'],
    signature: {
      method: 'doublingSteps',
      params: [{ name: 'limit', type: 'int' }],
      returnType: 'int',
    },
    prerequisites: ['programming-basics'],
    hints: ['Use long long p = 1 to avoid 32-bit overflow on p * 2.', 'Loop while p * 2 <= limit.'],
    pattern: 'Logarithmic Scaling',
    complexity: {
      time: 'O(log n)',
      space: 'O(1)',
      explanation: 'Multiplies by 2 at most 30 times for limit <= 10^9.',
    },
    solution: {
      python:
        'class Solution:\n    def doublingSteps(self, limit: int) -> int:\n        p, c = 1, 0\n        while p * 2 <= limit:\n            p *= 2\n            c += 1\n        return c',
      javascript:
        'function doublingSteps(limit) {\n  let p = 1, c = 0;\n  while (p * 2 <= limit) { p *= 2; c++; }\n  return c;\n}',
      cpp: 'class Solution {\npublic:\n    int doublingSteps(int limit) {\n        long long p = 1;\n        int c = 0;\n        while (p * 2 <= limit) { p *= 2; c++; }\n        return c;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'comp-count-equal-pairs',
    title: 'Equal Value Pairs in O(n)',
    topicId: 'complexity',
    difficulty: 'Easy',
    description:
      'Given integer array nums, return the number of index pairs (i, j) with i < j and nums[i] == nums[j]. Avoid O(n^2) nested loops.',
    input: 'Integer array nums.',
    output: '64-bit count of identical pairs.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[1,2,3,1,1,3]}',
        output: '4',
        explanation: 'Three 1s give 3 pairs; two 3s give 1 pair.',
      },
      { input: '{"nums":[1,2,3]}', output: '0', explanation: 'All distinct.' },
    ],
    edgeCases: [
      '10^5 identical numbers exceed 32-bit int output (~5e9 pairs)',
      'Empty input returns 0',
    ],
    signature: {
      method: 'equalPairs',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'long',
    },
    prerequisites: ['complexity'],
    hints: [
      'For frequency c of a value, it contributes c * (c - 1) / 2 pairs.',
      'Accumulate count seen so far in one pass using a hash map.',
    ],
    pattern: 'Linear Frequency vs Quadratic Scan',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Trades linear hash space to reduce O(n^2) down to O(n).',
    },
    solution: {
      python:
        'class Solution:\n    def equalPairs(self, nums: list[int]) -> int:\n        cnt = {}\n        ans = 0\n        for x in nums:\n            prev = cnt.get(x, 0)\n            ans += prev\n            cnt[x] = prev + 1\n        return ans',
      javascript:
        'function equalPairs(nums) {\n  const cnt = new Map();\n  let ans = 0;\n  for (const x of nums) {\n    const prev = cnt.get(x) || 0;\n    ans += prev;\n    cnt.set(x, prev + 1);\n  }\n  return ans;\n}',
      cpp: 'class Solution {\npublic:\n    long long equalPairs(vector<int>& nums) {\n        unordered_map<int, long long> cnt;\n        long long ans = 0;\n        for (int x : nums) ans += cnt[x]++;\n        return ans;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'comp-gcd-euclid',
    title: 'Greatest Common Divisor (Euclidean)',
    topicId: 'complexity',
    difficulty: 'Easy',
    description:
      'Return the greatest common divisor of two non-negative integers a and b without enumerating divisors up to min(a, b).',
    input: 'Integers a and b.',
    output: 'GCD(a, b).',
    constraints: ['0 <= a, b <= 10^9', 'Not both zero'],
    examples: [
      {
        input: '{"a":48,"b":18}',
        output: '6',
        explanation: '48 = 2*18 + 12 -> gcd(18, 12) -> gcd(12, 6) -> 6.',
      },
      { input: '{"a":0,"b":15}', output: '15', explanation: 'gcd(0, b) is b.' },
    ],
    edgeCases: ['One zero argument', 'Coprime inputs return 1'],
    signature: {
      method: 'gcdEuclid',
      params: [
        { name: 'a', type: 'int' },
        { name: 'b', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['complexity'],
    hints: [
      'Repeatedly set (a, b) = (b, a % b) while b != 0.',
      'Each step shrinks at least every two modulo reductions by half.',
    ],
    pattern: 'Logarithmic Euclidean Reduction',
    complexity: {
      time: 'O(log min(a, b))',
      space: 'O(1)',
      explanation: 'Fibonacci worst case bounds iterations logarithmically.',
    },
    solution: {
      python:
        'class Solution:\n    def gcdEuclid(self, a: int, b: int) -> int:\n        while b:\n            a, b = b, a % b\n        return a',
      javascript:
        'function gcdEuclid(a, b) {\n  while (b !== 0) { const t = a % b; a = b; b = t; }\n  return a;\n}',
      cpp: 'class Solution {\npublic:\n    int gcdEuclid(int a, int b) {\n        while (b != 0) { int t = a % b; a = b; b = t; }\n        return a;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'comp-missing-number',
    title: 'Missing Number in Range',
    topicId: 'complexity',
    difficulty: 'Easy',
    description:
      'Given an array nums containing n distinct integers in [0, n], find the single missing integer in O(n) time and O(1) extra space.',
    input: 'Array nums of length n.',
    output: 'Missing integer.',
    constraints: ['1 <= n <= 10^5'],
    examples: [
      { input: '{"nums":[3,0,1]}', output: '2', explanation: 'Range [0,3] lacks 2.' },
      { input: '{"nums":[0,1]}', output: '2', explanation: 'n itself can be missing.' },
    ],
    edgeCases: ['0 missing', 'n missing'],
    signature: {
      method: 'missingNumber',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['complexity'],
    hints: ['Expected sum 0..n is n*(n+1)/2 (use 64-bit long long) OR XOR every index and value.'],
    pattern: 'O(1) Space Invariant (Sum / XOR)',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Avoids sorting O(n log n) or hash set O(n) space.',
    },
    solution: {
      python:
        'class Solution:\n    def missingNumber(self, nums: list[int]) -> int:\n        x = len(nums)\n        for i, v in enumerate(nums):\n            x ^= i ^ v\n        return x',
      javascript:
        'function missingNumber(nums) {\n  let x = nums.length;\n  for (let i = 0; i < nums.length; i++) x ^= i ^ nums[i];\n  return x;\n}',
      cpp: 'class Solution {\npublic:\n    int missingNumber(vector<int>& nums) {\n        int x = (int)nums.size();\n        for (int i = 0; i < (int)nums.size(); i++) x ^= i ^ nums[i];\n        return x;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'comp-sqrt-floor',
    title: 'Integer Square Root Floor',
    topicId: 'complexity',
    difficulty: 'Easy',
    description:
      'Compute floor(sqrt(x)) without floating-point rounding inaccuracy in O(log x) time.',
    input: 'Non-negative integer x.',
    output: 'Largest integer k with k * k <= x.',
    constraints: ['0 <= x <= 2 * 10^9'],
    examples: [
      { input: '{"x":8}', output: '2', explanation: '2*2 <= 8 < 3*3.' },
      { input: '{"x":16}', output: '4', explanation: 'Exact square.' },
    ],
    edgeCases: ['x = 0 and x = 1', 'Large x near 2*10^9 overflows mid*mid in 32-bit int!'],
    signature: {
      method: 'intSqrt',
      params: [{ name: 'x', type: 'int' }],
      returnType: 'int',
    },
    prerequisites: ['complexity'],
    hints: [
      'Search k in [0, x] using mid = lo + (hi - lo) / 2.',
      'Compare 1LL * mid * mid <= x using 64-bit arithmetic.',
    ],
    pattern: 'O(log x) vs O(sqrt x)',
    complexity: {
      time: 'O(log x)',
      space: 'O(1)',
      explanation: 'Binary search finishes in at most 32 steps.',
    },
    solution: {
      python:
        'class Solution:\n    def intSqrt(self, x: int) -> int:\n        lo, hi, ans = 0, x, 0\n        while lo <= hi:\n            mid = (lo + hi) // 2\n            if mid * mid <= x:\n                ans = mid\n                lo = mid + 1\n            else:\n                hi = mid - 1\n        return ans',
      javascript:
        'function intSqrt(x) {\n  let lo = 0, hi = x, ans = 0;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (mid * mid <= x) { ans = mid; lo = mid + 1; }\n    else hi = mid - 1;\n  }\n  return ans;\n}',
      cpp: 'class Solution {\npublic:\n    int intSqrt(int x) {\n        int lo = 0, hi = x, ans = 0;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (1LL * mid * mid <= x) { ans = mid; lo = mid + 1; }\n            else hi = mid - 1;\n        }\n        return ans;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'comp-fast-mod-pow',
    title: 'Modular Exponentiation (O(log exp))',
    topicId: 'complexity',
    difficulty: 'Medium',
    description: 'Compute (base^exp) % mod for potentially huge exp up to 10^9 in O(log exp) time.',
    input: 'Integers base, exp, and mod.',
    output: '(base^exp) % mod.',
    constraints: ['0 <= base <= 10^9', '0 <= exp <= 10^9', '1 <= mod <= 10^9'],
    examples: [
      { input: '{"base":2,"exp":10,"mod":1000}', output: '24', explanation: '1024 % 1000 = 24.' },
      { input: '{"base":5,"exp":0,"mod":1}', output: '0', explanation: 'Any number mod 1 is 0.' },
    ],
    edgeCases: [
      'mod == 1 must return 0 even when exp == 0!',
      'exp == 0 returns 1 % mod',
      'Intermediate products up to 10^18 need 64-bit',
    ],
    signature: {
      method: 'modPow',
      params: [
        { name: 'base', type: 'int' },
        { name: 'exp', type: 'int' },
        { name: 'mod', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['complexity'],
    hints: [
      'Use binary exponentiation: square base and halve exp at each step.',
      'Multiply ans = (ans * base) % mod whenever exp is odd.',
      'Initialize ans = 1 % mod so mod == 1 works automatically.',
    ],
    pattern: 'Binary Exponentiation',
    complexity: {
      time: 'O(log exp)',
      space: 'O(1)',
      explanation: 'Halves exponent every iteration.',
    },
    solution: {
      python:
        'class Solution:\n    def modPow(self, base: int, exp: int, mod: int) -> int:\n        return pow(base, exp, mod)',
      javascript:
        'function modPow(base, exp, mod) {\n  let ans = 1n % BigInt(mod), b = BigInt(base) % BigInt(mod), e = BigInt(exp), m = BigInt(mod);\n  while (e > 0n) {\n    if (e & 1n) ans = (ans * b) % m;\n    b = (b * b) % m;\n    e >>= 1n;\n  }\n  return Number(ans);\n}',
      cpp: 'class Solution {\npublic:\n    int modPow(int base, int exp, int mod) {\n        long long ans = 1 % mod;\n        long long b = base % mod;\n        while (exp > 0) {\n            if (exp & 1) ans = (ans * b) % mod;\n            b = (b * b) % mod;\n            exp >>= 1;\n        }\n        return (int)ans;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'comp-majority-element',
    title: 'Majority Element in O(1) Space',
    topicId: 'complexity',
    difficulty: 'Medium',
    description:
      'Find the element appearing strictly more than floor(n / 2) times in nums (guaranteed to exist) using O(n) time and O(1) extra space.',
    input: 'Non-empty integer array nums.',
    output: 'Majority element.',
    constraints: ['1 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[2,2,1,1,1,2,2]}',
        output: '2',
        explanation: '2 appears 4 times out of 7.',
      },
      { input: '{"nums":[9]}', output: '9', explanation: 'Single element is the majority.' },
    ],
    edgeCases: ['Majority appears at end', 'Negative values'],
    signature: {
      method: 'majorityElement',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    prerequisites: ['complexity'],
    hints: [
      'Pair distinct elements off using Boyer-Moore voting (candidate, count).',
      'Reset candidate whenever count drops to 0.',
    ],
    pattern: 'Boyer-Moore O(1) Space Voting',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Single pass without hash table or sorting.',
    },
    solution: {
      python:
        'class Solution:\n    def majorityElement(self, nums: list[int]) -> int:\n        cand, cnt = 0, 0\n        for x in nums:\n            if cnt == 0: cand = x\n            cnt += 1 if x == cand else -1\n        return cand',
      javascript:
        'function majorityElement(nums) {\n  let cand = 0, cnt = 0;\n  for (const x of nums) {\n    if (cnt === 0) cand = x;\n    cnt += x === cand ? 1 : -1;\n  }\n  return cand;\n}',
      cpp: 'class Solution {\npublic:\n    int majorityElement(vector<int>& nums) {\n        int cand = 0, cnt = 0;\n        for (int x : nums) {\n            if (cnt == 0) cand = x;\n            cnt += (x == cand ? 1 : -1);\n        }\n        return cand;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-complexity-bottleneck',
    title: 'Boss: Fastest Product Pair Under Cap',
    topicId: 'complexity',
    difficulty: 'Medium',
    isBoss: true,
    description:
      'Given an unsorted list of positive integer prices and a budget cap, return the maximum total cost of two DISTINCT indices whose sum is <= cap, or -1 if no pair qualifies. Your algorithm must scale better than O(n^2) to handle up to 10^5 prices.',
    input: 'Positive integer array prices and integer cap.',
    output: 'Maximum pair sum <= cap, or -1 if impossible.',
    constraints: ['0 <= prices.length <= 10^5', '1 <= prices[i], cap <= 10^9'],
    examples: [
      {
        input: '{"prices":[30,10,50,25],"cap":60}',
        output: '60',
        explanation: '10 + 50 equals the exact cap 60.',
      },
      {
        input: '{"prices":[10,20,30],"cap":25}',
        output: '-1',
        explanation: 'Smallest pair is 10 + 20 = 30 > 25.',
      },
    ],
    edgeCases: ['Fewer than 2 prices', 'Exact cap achievable (60)', 'Long 64-bit sums near 2e9'],
    signature: {
      method: 'bestPairUnderCap',
      params: [
        { name: 'prices', type: 'int[]' },
        { name: 'cap', type: 'int' },
      ],
      returnType: 'long',
    },
    prerequisites: ['complexity'],
    hints: [
      'Sort first in O(n log n), then sweep left/right pointers from both ends.',
      'If prices[l] + prices[r] <= cap, update best and increment l++; else decrement r--.',
    ],
    pattern: 'Sort + Converging Pointers (Replacing O(n^2))',
    complexity: {
      time: 'O(n log n)',
      space: 'O(log n)',
      explanation: 'Sorting dominates; pointer pass is linear.',
    },
    solution: {
      python:
        'class Solution:\n    def bestPairUnderCap(self, prices: list[int], cap: int) -> int:\n        p = sorted(prices)\n        l, r, best = 0, len(p) - 1, -1\n        while l < r:\n            s = p[l] + p[r]\n            if s <= cap:\n                best = max(best, s)\n                l += 1\n            else:\n                r -= 1\n        return best',
      javascript:
        'function bestPairUnderCap(prices, cap) {\n  const p = [...prices].sort((a, b) => a - b);\n  let l = 0, r = p.length - 1, best = -1;\n  while (l < r) {\n    const s = p[l] + p[r];\n    if (s <= cap) { best = Math.max(best, s); l++; }\n    else r--;\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    long long bestPairUnderCap(vector<int>& prices, int cap) {\n        sort(prices.begin(), prices.end());\n        int l = 0, r = (int)prices.size() - 1;\n        long long best = -1;\n        while (l < r) {\n            long long s = 1LL * prices[l] + prices[r];\n            if (s <= cap) { best = max(best, s); l++; }\n            else r--;\n        }\n        return best;\n    }\n};',
    },
  }),
];
