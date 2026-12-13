import { pathStages } from '@/lib/practice-engine';
import { pathTopics } from './path-content';
import { advancedTopics } from './advanced';
import { cppFundamentalsTopic, cppLessons } from './cpp-lessons';
import { expandedLessons, expandedTopicLessons, newTopics } from './expanded-lessons';
import type { CurriculumModule, Lesson, Topic } from '@/lib/types';
import { lessons as baseLessons } from './lessons';
import { problems } from './problems';
import { applications } from './applications';

export const lessons: Lesson[] = [...baseLessons, ...cppLessons, ...expandedLessons];
export { problems, applications };

export const modules: CurriculumModule[] = [
  {
    id: 'programming-foundations',
    title: 'Stage 1: Programming Foundations',
    description:
      'Start from zero or master C++17 & STL compilation, pointers, memory, and Big-O complexity.',
    track: 'beginner',
    topicIds: [],
    icon: 'sprout',
    stage: 1,
  },
  {
    id: 'essential-structures',
    title: 'Stage 2: Essential Data Structures',
    description:
      'Master arrays, matrices, strings, hash maps, linked lists, stacks, monotonic stacks, and queues.',
    track: 'foundations',
    topicIds: [],
    icon: 'boxes',
    stage: 2,
  },
  {
    id: 'fundamental-algorithms',
    title: 'Stage 3: Fundamental Algorithms',
    description:
      'Build speed with linear scans, O(n log n) sorting, binary search variants, recursion, and bitmasks.',
    track: 'foundations',
    topicIds: [],
    icon: 'workflow',
    stage: 3,
  },
  {
    id: 'patterns-and-structures',
    title: 'Stage 4: Problem-Solving Patterns',
    description:
      'Solve multi-constraint optimization challenges with two pointers, sliding windows, prefix sums, greedy, and backtracking.',
    track: 'foundations',
    topicIds: [],
    icon: 'workflow',
    stage: 4,
  },
  {
    id: 'trees-and-graphs',
    title: 'Stage 5: Trees and Graphs',
    description:
      'Traverse hierarchies and networks using binary trees, heaps, tries, BFS/DFS, shortest paths, and Union-Find.',
    track: 'advanced',
    topicIds: [],
    icon: 'network',
    stage: 5,
  },
  {
    id: 'advanced-algorithms',
    title: 'Stage 6: Advanced Algorithms',
    description:
      'Conquer dynamic programming, MSTs, SCCs, Eulerian trails, segment/Fenwick trees, and rolling hashes.',
    track: 'advanced',
    topicIds: [],
    icon: 'network',
    stage: 6,
  },
  {
    id: 'interview-mastery',
    title: 'Stage 7: Interview & OA Mastery',
    description:
      'Combine data structures in design tasks and master constraint-driven competitive C++ and OA execution.',
    track: 'advanced',
    topicIds: [],
    icon: 'compass',
    stage: 7,
  },
];

const stageModuleIds = modules.map((m) => m.id);

export const rawTopics: Topic[] = [
  {
    id: 'programming-basics',
    moduleId: 'programming-foundations',
    title: 'Programming Basics',
    description: 'Your first line of code is the beginning of a new way to think.',
    why: 'Every algorithm is built from simple instructions. Understanding these first makes later problem solving feel approachable.',
    analogy: 'Learn the letters and simple sentences before writing a story.',
    prerequisites: [],
    objectives: [
      'Trace how instructions execute.',
      'Use variables, conditions, loops, and functions.',
      'Work with lists and strings.',
      'Debug a small program and test boundary cases.',
    ],
    lessonIds: [
      'hello-programming',
      'variables',
      'data-types',
      'input-output',
      'operators',
      'conditionals',
      'loops',
      'functions',
      'lists',
      'strings',
      'debugging',
      'problem-solving',
      'loop-patterns',
      'first-program',
    ],
    icon: 'code',
    color: 'sage',
  },
  {
    id: 'arrays',
    moduleId: 'arrays-and-search',
    title: 'Arrays & Indexing',
    description: 'Store related values in order and visit them with confidence.',
    why: 'Collections power lists of products, messages, sensor readings, and almost every application feature that handles more than one item.',
    analogy: 'A row of labeled lockers holds values at known positions.',
    prerequisites: ['programming-basics'],
    objectives: [
      'Read an element at a valid index.',
      'Traverse a collection safely.',
      'Explain O(n) time and O(1) auxiliary space.',
    ],
    lessonIds: ['array-traversal'],
    icon: 'boxes',
    color: 'blue',
  },
  {
    id: 'linear-search',
    moduleId: 'arrays-and-search',
    title: 'Linear Search',
    description: 'Find the first match without assuming any special order.',
    why: 'A simple scan is often the clearest solution for a small, unsorted collection and a useful baseline for more advanced methods.',
    analogy: 'Check unsorted envelopes one by one until the intended sender appears.',
    prerequisites: ['arrays'],
    objectives: [
      'Return the first matching index.',
      'Handle missing values and empty input.',
      'Describe worst-case search cost.',
    ],
    lessonIds: ['linear-search-steps'],
    icon: 'search',
    color: 'blue',
  },
  {
    id: 'binary-search',
    moduleId: 'arrays-and-search',
    title: 'Binary Search',
    description: 'Use sorted order to eliminate half the remaining choices.',
    why: 'Ordered information can make repeated lookup much faster when its ordering is maintained.',
    analogy: 'A higher-or-lower guessing game shrinks the remaining interval.',
    prerequisites: ['arrays'],
    objectives: [
      'Identify the sorted-input prerequisite.',
      'Maintain inclusive search boundaries.',
      'Explain logarithmic growth.',
    ],
    lessonIds: ['binary-search-halves', 'first-capacity-walkthrough'],
    icon: 'search',
    color: 'violet',
  },
  {
    id: 'sorting',
    moduleId: 'arrays-and-search',
    title: 'Sorting',
    description: 'Understand ordering through a visible sequence of comparisons.',
    why: 'Sorting makes information easier to scan, compare, group, and search. Algorithm choice matters as the data grows.',
    analogy: 'Neighbors swap places until a line is ordered by height.',
    prerequisites: ['arrays'],
    objectives: [
      'Trace adjacent swaps.',
      'Explain a complete bubble-sort pass.',
      'Recognize the cost of quadratic work.',
    ],
    lessonIds: ['sorting-neighbors'],
    icon: 'list',
    color: 'amber',
  },
  {
    id: 'two-sum',
    moduleId: 'patterns-and-structures',
    title: 'Hash Maps & Two Sum',
    description: 'Remember earlier values and look up what is missing.',
    why: 'Keyed lookup is a recurring tool in counting, deduplication, matching, caching, and practical product features.',
    analogy: 'Keep a price notebook while searching for two gifts that fit one budget.',
    prerequisites: ['arrays'],
    objectives: [
      'Find a complement.',
      'Use a map to remember earliest indices.',
      'Avoid selecting one element twice.',
    ],
    lessonIds: ['two-sum-complements'],
    icon: 'hash',
    color: 'sage',
  },
  {
    id: 'sliding-window',
    moduleId: 'patterns-and-structures',
    title: 'Sliding Window',
    description: 'Reuse overlap instead of recomputing the same work.',
    why: 'Rolling summaries appear in activity dashboards, monitoring, streaming data, and request-counting models.',
    analogy: 'Move a viewfinder across a line, keeping the middle and replacing only the edges.',
    prerequisites: ['arrays'],
    objectives: [
      'Maintain a fixed-size window.',
      'Update a running sum correctly.',
      'Handle all-negative inputs.',
    ],
    lessonIds: ['sliding-window-sums'],
    icon: 'panel',
    color: 'amber',
  },
  {
    id: 'stacks',
    moduleId: 'patterns-and-structures',
    title: 'Stacks',
    description: 'Work with the most recent item first.',
    why: 'Stacks model undo history, nested syntax, function calls, and other situations where the newest unfinished work is handled next.',
    analogy: 'The most recently placed plate is the first one taken from a stack.',
    prerequisites: ['arrays'],
    objectives: [
      'Explain push, pop, and LIFO.',
      'Match nested parentheses.',
      'Handle empty-stack operations safely.',
    ],
    lessonIds: ['stack-last-in-first-out'],
    icon: 'layers',
    color: 'violet',
  },
  {
    id: 'recursion',
    moduleId: 'patterns-and-structures',
    title: 'Recursion',
    description: 'Solve a problem by solving a smaller instance of it.',
    why: 'Recursive reasoning prepares you for trees, backtracking, divide and conquer, and many dynamic-programming relationships.',
    analogy: 'Pass a smaller question down a chain, then combine the answers as they return.',
    prerequisites: ['programming-basics', 'stacks'],
    objectives: [
      'Identify a reachable base case.',
      'Trace calls and returned values.',
      'Account for call-stack memory.',
    ],
    lessonIds: ['recursion-smaller-problems'],
    icon: 'repeat',
    color: 'rose',
  },
  ...advancedTopics,
  ...pathTopics,
  cppFundamentalsTopic,
  ...newTopics,
];

export const topics: Topic[] = (() => {
  const withLessons = rawTopics.map((topic) => ({
    ...topic,
    lessonIds: expandedTopicLessons[topic.id] ?? topic.lessonIds,
  }));
  const stages = pathStages(withLessons);
  const stageLookup = new Map<string, { stage: number; moduleId: string }>();
  stages.forEach((stage, idx) => {
    const moduleId = stageModuleIds[idx] ?? 'interview-mastery';
    for (const topic of stage.topics) {
      stageLookup.set(topic.id, { stage: idx + 1, moduleId });
      const mod = modules.find((m) => m.id === moduleId);
      if (mod && !mod.topicIds.includes(topic.id)) mod.topicIds.push(topic.id);
    }
  });
  const orderedIds = stages.flatMap((s) => s.topics.map((t) => t.id));
  const rankIdx = new Map(orderedIds.map((id, i) => [id, i]));
  return withLessons
    .map((topic) => {
      const info = stageLookup.get(topic.id);
      return {
        ...topic,
        stage: info?.stage ?? topic.stage ?? 7,
        moduleId: info?.moduleId ?? topic.moduleId,
      };
    })
    .sort((a, b) => (rankIdx.get(a.id) ?? 999) - (rankIdx.get(b.id) ?? 999));
})();

export const glossary: Record<string, string> = {
  vertex: 'One location or item in a graph.',
  edge: 'A connection between two vertices of a graph.',
  queue: 'A collection where items join at the back and leave from the front.',
  prefix: 'The initial segment of a sequence, which may be empty or the entire sequence.',
  'dynamic programming':
    'Solving overlapping subproblems in an order that allows their answers to be reused.',
  program: 'A sequence of instructions a computer can execute.',
  statement: 'One instruction in a program, such as an assignment or a function call.',
  string: 'A value representing text, usually written inside quotation marks.',
  variable: 'A name associated with a value that a program can read or update.',
  assignment: 'An operation that associates a value with a variable name.',
  expression: 'A combination of values and operations that evaluates to a value.',
  type: 'The kind of a value, such as a number, string, boolean, or collection.',
  boolean: 'A value with two possibilities: true or false.',
  conversion: 'An explicit operation that changes a value into a different representation or type.',
  input: 'Information supplied to a program or function.',
  output: 'Information produced by a program or function.',
  JSON: 'JavaScript Object Notation: a text format for representing objects, arrays, strings, numbers, booleans, and null.',
  object:
    'A collection of named fields. In JSON, braces surround field names and their values. Python reads a JSON object into a dictionary.',
  block:
    'A group of instructions belonging together, such as the body of a condition, loop, or function.',
  indentation:
    'Spaces at the beginning of a line. Python uses indentation to group instructions into blocks.',
  placeholder:
    'A temporary value or instruction that marks where the intended implementation still needs to be written.',
  operator: 'A symbol or keyword that performs a calculation, comparison, or other operation.',
  conditional: 'A statement that chooses which code to execute based on a condition.',
  branch: 'One possible path through a conditional.',
  loop: 'A structure that repeats a block of instructions.',
  iteration: 'One execution of a loop body.',
  accumulator: 'A variable that stores a result built gradually, such as a running sum.',
  function: 'A reusable block of code with a name, inputs, and optionally a returned result.',
  parameter: 'A name in a function definition that represents an expected input.',
  argument: 'An actual value supplied to a function when it is called.',
  return: 'Send a result back to the caller and end the current function call.',
  array:
    'An ordered collection of elements accessed by index. Python lists serve this role in these introductory exercises.',
  index:
    'A position in an ordered collection. Nonnegative indexes begin at zero in Python and JavaScript.',
  element: 'One value stored in a collection.',
  traversal: 'Visiting elements of a collection or structure in a systematic order.',
  immutable: 'Not changeable after creation. You can create a new value instead.',
  debugging: 'Finding and correcting the cause of unexpected program behavior.',
  syntax: 'The structural rules that valid code must follow in a programming language.',
  runtime:
    'The period during which a program executes, after its source has been parsed or compiled.',
  'edge case':
    'An input near a boundary or unusual condition, such as an empty array or a value exactly at a cutoff.',
  algorithm: 'A precise sequence of steps for solving a problem.',
  constraint: 'A rule restricting valid inputs or the resources a solution may use.',
  sentinel: 'A special value used to represent a condition such as not found.',
  complexity: 'A description of how an algorithm’s resource use grows as its input size increases.',
  'auxiliary space': 'Extra working memory used by an algorithm beyond the input representation.',
  'linear search':
    'Search by checking elements one at a time until a match is found or the input ends.',
  'binary search':
    'Search ordered candidates by repeatedly discarding a half that cannot contain the target.',
  invariant: 'A statement that remains true at a chosen point throughout an algorithm’s execution.',
  sorting: 'Rearranging values according to an ordering rule.',
  'in-place':
    'Modifying the input structure while using only a small amount of additional working storage.',
  'hash map':
    'A data structure that associates keys with values and typically supports expected constant-time lookup.',
  complement:
    'The value still needed to reach a target; for a sum target b and current value p, it is b − p.',
  'sliding window':
    'A technique that maintains information about a consecutive range as its boundaries move.',
  stack:
    'A collection that adds and removes at one end, so the most recently added item is removed first.',
  push: 'Add an item to the top of a stack.',
  pop: 'Remove and return the top item of a nonempty stack.',
  LIFO: 'Last in, first out: the most recently added item is the first removed.',
  recursion: 'Solving a problem through calls to the same function on smaller subproblems.',
  'base case': 'A simple case that returns directly without making another recursive call.',
  'call stack': 'The memory structure holding active function calls that have not yet returned.',
  compilation:
    'Translating C++ source code into native machine instructions before the program runs.',
  overflow:
    'When an arithmetic result exceeds the range of an integer type such as 32-bit signed int.',
  reference: 'An alias (T&) bound directly to an existing variable without copying it.',
  pointer: 'A variable (T*) storing the memory address of another object or nullptr.',
  struct: 'A composite C++ record grouping related fields whose members are public by default.',
  class: 'A user-defined C++ type bundling private state and public methods.',
  encapsulation: 'Keeping internal representation private behind a small public interface.',
  method: 'A member function attached to a class or struct.',
  STL: 'The C++ Standard Template Library providing generic containers, iterators, and algorithms.',
  iterator: 'A pointer-like object marking a position within an STL container range [begin, end).',
  comparator: 'A callable returning true when its first argument should come before its second.',
  lower_bound: 'Binary search returning the first position with value >= target.',
  upper_bound: 'Binary search returning the first position with value > target.',
  matrix: 'A 2D grid indexed by row and column coordinates.',
  'monotonic stack':
    'A stack keeping elements sorted by popping entries violated by a new arrival.',
  'monotonic queue':
    'A double-ended queue keeping window candidates in sorted order in O(1) amortized time.',
  bitmask: 'An integer whose binary bits represent subset membership or boolean flags.',
  bipartite: 'A graph whose vertices split into two sets with every edge crossing between sets.',
  'topological sort':
    'A linear ordering of a DAG where every directed edge u -> v places u before v.',
  'Bellman-Ford':
    'Single-source shortest-path algorithm relaxing all edges V-1 times, handling negative weights.',
  'Floyd-Warshall': 'All-pairs shortest-path DP iteratively allowing each intermediate vertex k.',
  memoization: 'Caching results of recursive subproblem calls so each state is computed once.',
  tabulation: 'Filling an iterative DP table bottom-up from base cases to larger states.',
  knapsack: 'DP optimization choosing subsets subject to a capacity limit.',
  'spanning tree': 'A connected acyclic subgraph touching every vertex with minimum total weight.',
  'union-find':
    'Disjoint-set data structure supporting near-O(1) union and connected-component queries.',
  greedy:
    'Making the locally optimal choice at each step when the problem exhibits greedy-choice structure.',
  'strongly connected component':
    'A maximal subgraph in a directed graph where every vertex can reach every other vertex.',
  'Eulerian path': 'A trail visiting every edge in a graph exactly once.',
  'rolling hash': 'A polynomial hash updated in O(1) time as a window slides across a string.',
};

export function getTopic(id: string) {
  return topics.find((topic) => topic.id === id);
}
export function getLesson(id: string) {
  return lessons.find((lesson) => lesson.id === id);
}
export function getProblem(id: string) {
  return problems.find((problem) => problem.id === id);
}
export function getApplication(id: string) {
  return applications.find((application) => application.id === id);
}
export function getTopicLessons(topicId: string) {
  const topic = getTopic(topicId);
  return topic
    ? topic.lessonIds
        .map(getLesson)
        .filter((lesson): lesson is NonNullable<typeof lesson> => lesson !== undefined)
    : [];
}
export function getNextLesson(id: string) {
  const ordered = pathStages(topics).flatMap((stage) =>
    stage.topics.flatMap((topic) => topic.lessonIds),
  );
  const index = ordered.indexOf(id);
  return index >= 0 && index + 1 < ordered.length ? getLesson(ordered[index + 1]) : undefined;
}
