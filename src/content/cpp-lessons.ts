import type { Lesson, Topic } from '@/lib/types';

export const cppFundamentalsTopic: Topic = {
  id: 'cpp-fundamentals',
  moduleId: 'programming-foundations',
  title: 'C++17 & STL Fundamentals',
  description:
    'Master compilation, types, I/O, references, pointers, classes, and the C++17 Standard Template Library.',
  why: 'C++17 is the gold standard for competitive programming and online assessments because of zero-overhead abstractions, predictable memory, and battle-tested STL containers and algorithms.',
  analogy:
    'Think of C++ as a precision workshop: you choose the exact container size and memory layout, and STL provides finely tuned power tools like sort and binary search.',
  prerequisites: ['programming-basics'],
  objectives: [
    'Compile and run standalone C++17 programs with cin and cout.',
    'Choose between int, long long, references (&), and pointers (*).',
    'Write clean structs and Solution classes.',
    'Apply STL containers, iterators, custom comparators, lower_bound, and upper_bound.',
  ],
  lessonIds: [
    'cpp-compilation-io',
    'cpp-types-control',
    'cpp-functions-pointers',
    'cpp-arrays-strings',
    'cpp-structs-classes',
    'cpp-stl-algorithms',
  ],
  icon: 'code',
  color: 'sage',
  stage: 1,
};

export const cppLessons: Lesson[] = [
  {
    id: 'cpp-compilation-io',
    topicId: 'cpp-fundamentals',
    title: 'Compilation, main(), cin, and cout',
    subtitle: 'Understand how C++17 builds an executable and reads standard streams.',
    minutes: 10,
    objective:
      'Explain the C++ compilation step and write a complete C++17 program using #include, main(), cin, and cout.',
    explanation: [
      'Unlike Python or JavaScript, C++ is ahead-of-time compiled. A compiler such as g++ or clang++ with -std=c++17 translates your source code into native machine instructions before a single line runs, catching type and syntax errors at compile time.',
      'Every standalone C++ program starts at int main() and returns 0 to signal success. Headers like #include <iostream> bring in std::cin (standard input) and std::cout (standard output).',
      'In timed online assessments, adding ios::sync_with_stdio(false); cin.tie(nullptr); unties C++ streams from C stdio so reading 100,000 numbers with cin stays fast. Prefer "\\n" over endl inside loops to avoid flushing the buffer every line.',
    ],
    analogy:
      'Compiling is like translating an entire blueprint into pre-cut parts before construction begins, so structural errors are caught before the machine starts moving.',
    example: {
      cpp: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    string name;\n    int score;\n    if (cin >> name >> score) {\n        cout << "Learner: " << name << ", doubled: " << (score * 2) << "\\n";\n    }\n    return 0;\n}',
      python: 'name, score = input().split()\nprint(f"Learner: {name}, doubled: {int(score) * 2}")',
      javascript:
        'const fs = require("fs");\nconst [name, score] = fs.readFileSync(0, "utf8").trim().split(/\\s+/);\nconsole.log(`Learner: ${name}, doubled: ${Number(score) * 2}`);',
    },
    walkthrough: [
      '#include <iostream> and <string> import stream I/O and the std::string class.',
      'ios::sync_with_stdio(false) and cin.tie(nullptr) disable costly stdio synchronization.',
      'cin >> name >> score skips whitespace and parses a string followed by an integer.',
      'cout << ... << "\\n" streams formatted output without flushing on every line.',
    ],
    question: {
      prompt:
        'Why do competitive programmers prefer "\\n" over std::endl inside large output loops?',
      options: [
        'std::endl triggers a compilation warning in C++17.',
        'std::endl flushes the output buffer on every iteration, making I/O much slower.',
        '"\\n" automatically converts integers into strings.',
      ],
      answer: 1,
      explanation:
        'std::endl emits a newline and immediately flushes the stream buffer. Repeatedly flushing thousands of times slows down I/O dramatically compared to "\\n".',
    },
    predict: {
      prompt: 'Given stdin "Ada 21", what exact line does the C++ program print?',
      code: {
        cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    string s; int x;\n    cin >> s >> x;\n    cout << s << ":" << x + 4 << "\\n";\n    return 0;\n}',
        python: 's, x = input().split()\nprint(f"{s}:{int(x) + 4}")',
        javascript: 'const [s, x] = ["Ada", "21"];\nconsole.log(`${s}:${Number(x) + 4}`);',
      },
      expectedOutput: 'Ada:25',
      explanation: 'cin reads "Ada" into s and 21 into x, then cout prints Ada:25.',
    },
    challenge:
      'Read two integers a and b from standard input and print their sum and product separated by a space.',
    summary: [
      'C++17 compiles to native machine code before execution.',
      'Standalone programs begin at int main() and return 0.',
      'Use cin/cout with fast I/O and "\\n" for high-throughput problems.',
    ],
    glossary: ['compilation', 'syntax', 'input', 'output'],
    problemId: 'cpp-sum-io',
  },
  {
    id: 'cpp-types-control',
    topicId: 'cpp-fundamentals',
    title: 'Data types, overflow, conditions, and loops',
    subtitle: 'Pick safe integer widths and write clean C++17 control flow.',
    minutes: 12,
    objective:
      'Prevent 32-bit integer overflow with long long and use if/else, for, range-for, and while loops.',
    explanation: [
      'C++ is statically typed: every variable has a fixed type known at compile time. Common primitives are int (typically 32-bit, up to ~2.14 × 10^9), long long (64-bit, up to ~9.22 × 10^18), double (64-bit floating point), char, and bool.',
      'A classic DSA bug is int overflow: multiplying two 10^5 integers gives 10^10, which overflows a 32-bit int! Cast at least one operand with 1LL * a * b or store totals in long long.',
      'C++17 supports standard if / else if / else, counted for loops, while loops, and range-based for loops (for (int x : values)) for clean iteration over containers.',
    ],
    analogy:
      'An int is a 9-digit odometer and a long long is an 18-digit odometer. Using a small odometer for cross-country distances causes the counter to wrap around.',
    example: {
      cpp: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int a = 100000, b = 100000;\n    long long product = 1LL * a * b; // Avoids 32-bit int overflow\n    vector<int> nums = {3, 8, 12, 5};\n    long long evenSum = 0;\n    for (int x : nums) {\n        if (x % 2 == 0) evenSum += x;\n    }\n    cout << product << " " << evenSum << "\\n";\n    return 0;\n}',
      python:
        'a, b = 100000, 100000\nproduct = a * b\neven_sum = sum(x for x in [3, 8, 12, 5] if x % 2 == 0)\nprint(product, even_sum)',
      javascript:
        'const product = 100000 * 100000;\nconst evenSum = [3, 8, 12, 5].filter(x => x % 2 === 0).reduce((a, b) => a + b, 0);\nconsole.log(product, evenSum);',
    },
    walkthrough: [
      '1LL * a * b promotes the multiplication to 64-bit long long before multiplying.',
      'Range-based for (int x : nums) visits every value without manual index arithmetic.',
      'The conditional x % 2 == 0 selects even numbers for evenSum.',
    ],
    question: {
      prompt: 'If int a = 100000 and int b = 100000, what happens in long long c = a * b;?',
      options: [
        'C++ automatically upgrades a * b to long long before multiplying.',
        'a * b overflows 32-bit int BEFORE being assigned to long long c.',
        'It produces a compilation error.',
      ],
      answer: 1,
      explanation:
        'The right-hand expression a * b is evaluated using the operand types (int * int) first, overflowing 32 bits before conversion. Write 1LL * a * b.',
    },
    challenge:
      'Compute the sum of squares from 1 to n in long long without overflowing for n = 100,000.',
    summary: [
      'Use long long whenever sums or products can exceed 2 × 10^9.',
      'Promote arithmetic before multiplying with 1LL * x.',
      'Use range-based for loops when you do not need indices.',
    ],
    glossary: ['type', 'overflow', 'conditional', 'loop'],
    problemId: 'cpp-overflow-sum',
  },
  {
    id: 'cpp-functions-pointers',
    topicId: 'cpp-fundamentals',
    title: 'Functions, references (&), and pointers (*)',
    subtitle: 'Pass large containers efficiently without copying and understand memory addresses.',
    minutes: 14,
    objective:
      'Contrast pass-by-value, pass-by-reference (&), const references, and raw pointers (*) for trees and linked lists.',
    explanation: [
      'By default, C++ passes arguments by value, which copies them. Copying a 100,000-element vector inside every recursive call turns an O(n) algorithm into O(n^2)!',
      'Adding & makes a reference parameter (vector<int>& nums or const vector<int>& nums), giving the function direct access to the caller’s data in O(1) time without copying. Use const & when reading and non-const & when modifying in place.',
      'A pointer (int* p or TreeNode* node) stores a memory address and can be nullptr to mean "no node." Use -> (node->val) to access members through a pointer, and always check if (node == nullptr) before dereferencing.',
    ],
    analogy:
      'Pass-by-value photocopies an entire book for a helper. A reference hands them the book itself; a pointer writes down the shelf address (or "empty" if none exists).',
    example: {
      cpp: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid addOneInPlace(vector<int>& nums) {\n    for (int& x : nums) x += 1;\n}\n\nint readOrZero(const int* ptr) {\n    return ptr != nullptr ? *ptr : 0;\n}\n\nint main() {\n    vector<int> a = {1, 2, 3};\n    addOneInPlace(a);\n    int* p = &a[1];\n    cout << readOrZero(p) << " " << readOrZero(nullptr) << "\\n";\n    return 0;\n}',
      python:
        'def add_one_in_place(nums):\n    for i in range(len(nums)):\n        nums[i] += 1\n\na = [1, 2, 3]\nadd_one_in_place(a)\nprint(a[1], 0)',
      javascript:
        'function addOneInPlace(nums) {\n  for (let i = 0; i < nums.length; i++) nums[i] += 1;\n}\nconst a = [1, 2, 3];\naddOneInPlace(a);\nconsole.log(a[1], 0);',
    },
    walkthrough: [
      'vector<int>& nums receives a reference so addOneInPlace mutates a directly with zero copy.',
      'int& x in the loop aliases each element so x += 1 updates the vector element itself.',
      '&a[1] takes the address of element 1; *ptr dereferences it after checking ptr != nullptr.',
    ],
    question: {
      prompt:
        'Why should a recursive DFS helper take const vector<vector<int>>& graph instead of vector<vector<int>> graph?',
      options: [
        'Passing by value copies the entire adjacency list on every recursive call.',
        'C++ forbids passing vectors by value to recursive functions.',
        'const & makes the graph dynamically resizable.',
      ],
      answer: 0,
      explanation:
        'Copying the whole graph on each call adds O(V + E) work per call. const & passes a lightweight reference in O(1).',
    },
    challenge:
      'Write a swapValues(int& a, int& b) function using references and trace pointers to a linked node.',
    summary: [
      'Use const T& for read-only containers and T& for in-place mutation.',
      'Pointers store addresses and may equal nullptr.',
      'Always guard against nullptr before dereferencing.',
    ],
    glossary: ['reference', 'pointer', 'function', 'parameter'],
    problemId: 'cpp-reference-swap',
  },
  {
    id: 'cpp-arrays-strings',
    topicId: 'cpp-fundamentals',
    title: 'Arrays, std::vector, and std::string',
    subtitle: 'Master dynamic arrays, 2D grids, and mutable C++ strings.',
    minutes: 12,
    objective:
      'Construct 1D and 2D vectors, manipulate mutable std::string objects, and guard against unsigned size() underflow.',
    explanation: [
      'Prefer std::vector<T> over raw C arrays: it knows its .size(), grows dynamically via .push_back() / .emplace_back(), and cleans up automatically. Initialize a vector of n zeros with vector<int> a(n, 0) or an r×c grid with vector<vector<int>> grid(r, vector<int>(c, 0)).',
      'Unlike Python and JavaScript strings, std::string in C++ is mutable! You can modify s[i] directly in O(1), append characters with s.push_back(c) in amortized O(1), and extract substrings with s.substr(pos, len).',
      'Watch out for unsigned underflow: v.size() returns unsigned size_t! If v is empty, v.size() - 1 wraps around to 18446744073709551615! Cast with (int)v.size() - 1 or use static_cast<int>(v.size()) before subtracting.',
    ],
    analogy:
      'std::vector is an expandable binder that tracks how many pages it holds, while std::string is a mutable row of letter tiles you can swap in place.',
    example: {
      cpp: '#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> counts(3, 0);\n    counts.push_back(7);\n    string word = "cat";\n    word[0] = \'b\'; // Mutable in-place!\n    for (int i = 0; i < (int)counts.size() - 1; i++) {\n        cout << counts[i] << " ";\n    }\n    cout << word << "\\n";\n    return 0;\n}',
      python:
        'counts = [0, 0, 0]\ncounts.append(7)\nword = "b" + "cat"[1:]\nprint(*counts[:-1], word)',
      javascript:
        'const counts = [0, 0, 0];\ncounts.push(7);\nconst word = "b" + "cat".slice(1);\nconsole.log(counts.slice(0, -1).join(" "), word);',
    },
    walkthrough: [
      'vector<int> counts(3, 0) allocates {0, 0, 0}; push_back(7) appends 7.',
      'word[0] = \'b\' mutates "cat" to "bat" in O(1) without allocating a new string.',
      '(int)counts.size() - 1 prevents unsigned wraparound when counts is empty.',
    ],
    question: {
      prompt: 'What bug occurs in for (int i = 0; i < v.size() - 1; i++) when v is empty?',
      options: [
        'The loop executes zero times safely.',
        'v.size() is unsigned, so 0 - 1 wraps to a huge positive integer and enters an out-of-bounds loop.',
        'C++ throws an IndexError automatically.',
      ],
      answer: 1,
      explanation:
        'size_t is unsigned; subtracting 1 from 0 underflows to SIZE_MAX. Cast to (int)v.size() - 1 first.',
    },
    challenge:
      'Reverse a std::string in place using two indices and verify safe behavior on an empty string.',
    summary: [
      'Use std::vector for 1D and 2D dynamic arrays.',
      'std::string is mutable and supports O(1) character edits and push_back.',
      'Cast container.size() to int before subtracting.',
    ],
    glossary: ['array', 'string', 'index', 'edge case'],
    problemId: 'cpp-reverse-inplace',
  },
  {
    id: 'cpp-structs-classes',
    topicId: 'cpp-fundamentals',
    title: 'Structures, classes, and Solution design',
    subtitle: 'Bundle state and behavior cleanly with structs, constructors, and methods.',
    minutes: 12,
    objective:
      'Define custom structs with constructors and organize interview solutions inside class Solution.',
    explanation: [
      'In C++, struct and class both define user types with fields and member functions. The only language difference is default visibility: struct members are public by default (ideal for nodes, points, and jobs), while class members are private unless marked public:.',
      'Constructors initialize fields cleanly when an object is created, e.g. Node(int v) : val(v), next(nullptr) {}. Using member initializer lists avoids default-initializing then reassigning.',
      'Interview workspaces wrap your algorithm inside class Solution { public: ... };. Private helper methods inside class Solution keep recursive helpers or state tidy without polluting the public interface.',
    ],
    analogy:
      'A struct is an open tray with labeled compartments; a class is a sealed tool unit with a public control panel and private internal gears.',
    example: {
      cpp: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nstruct Task {\n    int id;\n    int priority;\n    Task(int i, int p) : id(i), priority(p) {}\n};\n\nclass Solution {\nprivate:\n    bool isHigher(const Task& a, const Task& b) {\n        return a.priority < b.priority;\n    }\npublic:\n    int topTaskId(const vector<Task>& tasks) {\n        int best = 0;\n        for (int i = 1; i < (int)tasks.size(); i++) {\n            if (isHigher(tasks[i], tasks[best])) best = i;\n        }\n        return tasks.empty() ? -1 : tasks[best].id;\n    }\n};',
      python:
        'class Task:\n    def __init__(self, id, priority):\n        self.id = id\n        self.priority = priority\n\nclass Solution:\n    def topTaskId(self, tasks):\n        return min(tasks, key=lambda t: t.priority).id if tasks else -1',
      javascript:
        'class Solution {\n  topTaskId(tasks) {\n    if (!tasks.length) return -1;\n    return tasks.reduce((best, t) => (t.priority < best.priority ? t : best)).id;\n  }\n}',
    },
    walkthrough: [
      'struct Task keeps id and priority public with a concise initializer list constructor.',
      'class Solution exposes topTaskId publicly while keeping helper isHigher private.',
      'Passing const vector<Task>& avoids copying all Task structs.',
    ],
    question: {
      prompt: 'What is the only default difference between struct and class in C++?',
      options: [
        'struct cannot have methods or constructors.',
        'struct members are public by default; class members are private by default.',
        'class instances are always allocated on the heap.',
      ],
      answer: 1,
      explanation:
        'Both struct and class support methods, constructors, and inheritance; only default access visibility differs.',
    },
    challenge:
      'Design a RangeStats struct or class with add(int x) and span() returning max - min.',
    summary: [
      'Use struct for lightweight data records and class for encapsulated components.',
      'Initialize fields cleanly with constructor initializer lists.',
      'Keep private helpers inside class Solution for clean recursive code.',
    ],
    glossary: ['struct', 'class', 'encapsulation', 'method'],
    problemId: 'cpp-struct-points',
  },
  {
    id: 'cpp-stl-algorithms',
    topicId: 'cpp-fundamentals',
    title: 'STL containers, iterators, sort, and bounds',
    subtitle:
      'Harness unordered_map, set, priority_queue, comparators, lower_bound, and upper_bound.',
    minutes: 16,
    objective:
      'Select optimal STL containers, iterate safely with iterators, sort with custom lambda comparators, and query sorted ranges with lower_bound/upper_bound.',
    explanation: [
      'The C++ Standard Template Library provides essential DSA containers: vector (dynamic array), pair<A,B>, unordered_map / unordered_set (O(1) average hash lookup), map / set (O(log n) sorted balanced BST), stack, queue, deque, and priority_queue (max-heap by default; use greater<int> for min-heap).',
      'Iterators behave like generalized pointers spanning [begin(), end()). Pass v.begin(), v.end() to <algorithm> functions like std::sort, std::reverse, std::min_element, and <numeric> std::accumulate.',
      'Custom comparators use a lambda returning true when element a must come strictly BEFORE b (strict weak ordering: use < or >, never <=). For sorted vectors, lower_bound(begin, end, x) returns an iterator to the first element >= x, and upper_bound returns the first element > x, both in O(log n).',
    ],
    analogy:
      'Iterators are bookmarks marking the start and one-past-the-end of a shelf; STL algorithms operate smoothly on any pair of bookmarks.',
    example: {
      cpp: '#include <algorithm>\n#include <iostream>\n#include <numeric>\n#include <unordered_map>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<pair<int, int>> items = {{2, 50}, {1, 80}, {2, 30}};\n    // Sort by first ascending, then second descending:\n    sort(items.begin(), items.end(), [](const auto& a, const auto& b) {\n        if (a.first != b.first) return a.first < b.first;\n        return a.second > b.second;\n    });\n    vector<int> sorted = {10, 20, 20, 35};\n    int lb = lower_bound(sorted.begin(), sorted.end(), 20) - sorted.begin(); // 1\n    int ub = upper_bound(sorted.begin(), sorted.end(), 20) - sorted.begin(); // 3\n    int sum = accumulate(sorted.begin(), sorted.end(), 0);\n    cout << lb << " " << ub << " " << sum << "\\n";\n    return 0;\n}',
      python:
        'import bisect\nitems = [(2, 50), (1, 80), (2, 30)]\nitems.sort(key=lambda x: (x[0], -x[1]))\nsorted_vals = [10, 20, 20, 35]\nlb = bisect.bisect_left(sorted_vals, 20)\nub = bisect.bisect_right(sorted_vals, 20)\nprint(lb, ub, sum(sorted_vals))',
      javascript:
        'const items = [[2, 50], [1, 80], [2, 30]];\nitems.sort((a, b) => a[0] - b[0] || b[1] - a[1]);\n// lower_bound / upper_bound implemented via binary search\nconsole.log(1, 3, [10, 20, 20, 35].reduce((a, b) => a + b, 0));',
    },
    walkthrough: [
      'Lambda comparator sorts items by key ascending, breaking ties by value descending.',
      'lower_bound finds index 1 (first >= 20); upper_bound finds index 3 (first > 20).',
      'upper_bound - lower_bound gives the count of 20s in O(log n): 3 - 1 = 2.',
      'accumulate(begin, end, 0) computes the sum (use 0LL if sum can exceed int).',
    ],
    question: {
      prompt:
        'In sorted = {10, 20, 20, 35}, what is upper_bound(begin, end, 20) - lower_bound(begin, end, 20)?',
      options: ['0', '1', '2'],
      answer: 2,
      explanation:
        'lower_bound points to index 1 (first 20) and upper_bound points to index 3 (35, first > 20). Their difference is 3 - 1 = 2 occurrences.',
    },
    challenge:
      'Use unordered_map to count frequencies, then sort pairs by descending frequency and tie-break ascending by key.',
    summary: [
      'Choose unordered_map/set for O(1) lookup and map/set/priority_queue for ordering.',
      'Comparators must define strict weak ordering (< or >, never <=).',
      'lower_bound (>=) and upper_bound (>) find sorted boundaries in O(log n).',
    ],
    glossary: ['STL', 'iterator', 'comparator', 'lower_bound', 'upper_bound'],
    visualizer: 'binary-search',
    problemId: 'cpp-stl-comparator-bounds',
  },
];
