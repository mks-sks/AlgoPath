import type { VisualizerKind, Problem } from '@/lib/types';
export interface PathUnit {
  topic: string;
  title: string;
  module: string;
  prereq: string[];
  viz: VisualizerKind;
  app: string;
  id: string;
  problemTitle: string;
  difficulty: Problem['difficulty'];
  statement: string;
  input: string;
  output: string;
  constraints: string;
  concept: string;
  analogy: string;
  steps: string[];
  check: string;
  options: string[];
  answer: number;
  python: string;
  javascript: string;
  cpp: string;
  examples: Problem['examples'];
}
export const pathUnits: PathUnit[] = [
  {
    topic: 'complexity',
    title: 'Time & Space Complexity',
    module: 'arrays-and-search',
    prereq: ['programming-basics'],
    viz: 'binary-search',
    app: 'binary-search',
    id: 'inspection-rounds',
    problemTitle: 'Inspection Rounds',
    difficulty: 'Easy',
    statement:
      'Start with n candidates. Each inspection keeps floor(n/2) candidates. How many inspections occur before none remain?',
    input: 'An object with integer n.',
    output: 'The number of inspections.',
    constraints: '0 ≤ n ≤ 1,000,000,000.',
    concept:
      'Count how many times a loop runs as its input grows. Halving a positive integer repeatedly takes logarithmic time and stores a constant number of counters.',
    analogy:
      'Fold a long strip of paper in half each round. Doubling its starting length adds just one fold.',
    steps: [
      'Store the number of candidates and a counter initially set to zero.',
      'At the start of a round, any positive number of candidates requires an inspection.',
      'Use integer division by two. When the count reaches zero, return the number of rounds.',
    ],
    check: 'How many inspections does n = 8 require?',
    options: ['Three', 'Four', 'Eight'],
    answer: 1,
    python: 'n, rounds = data["n"], 0\nwhile n > 0:\n    rounds += 1\n    n //= 2\nreturn rounds',
    javascript:
      'let n = data.n, rounds = 0;\nwhile (n > 0) { rounds++; n = Math.floor(n / 2); }\nreturn rounds;',
    cpp:
      'int rounds = 0;\nwhile (n > 0) { rounds++; n /= 2; }\nreturn rounds;',
    examples: [
      {
        input: '{"n":8}',
        output: '4',
        explanation: 'Store the number of candidates and a counter initially set to zero.',
      },
      {
        input: '{"n":2}',
        output: '2',
        explanation:
          'Use integer division by two. When the count reaches zero, return the number of rounds.',
      },
    ],
  },
  {
    topic: 'two-pointers',
    title: 'Two Pointers',
    module: 'patterns-and-structures',
    prereq: ['arrays', 'sorting'],
    viz: 'two-pointers',
    app: 'product-pairs',
    id: 'sorted-budget',
    problemTitle: 'Match a Sorted Budget',
    difficulty: 'Easy',
    statement: 'Given sorted prices, decide whether two distinct positions sum to the budget.',
    input: 'An object with sorted integer array values and integer target.',
    output: 'A JSON boolean.',
    constraints: '0–1000 prices, each between 0 and 10000.',
    concept:
      'Two indices can eliminate impossible pairs when the numbers are sorted. If the sum is too small, keeping the smaller endpoint cannot produce a larger sum.',
    analogy:
      'Stand at opposite ends of a price-ordered shelf and move the endpoint that can bring the sum closer to the budget.',
    steps: [
      'Start one index at each end so that each step considers two different positions.',
      'When their sum is too small, advance the left index. When it is too large, retreat the right index.',
      'If the indices meet, no unexamined pair remains. Each pointer crosses the list at most once.',
    ],
    check: 'The endpoint sum exceeds the target. Which move can decrease it?',
    options: ['Move left forward', 'Move right backward', 'Keep both fixed'],
    answer: 1,
    python:
      'a, t = data["values"], data["target"]\nl, r = 0, len(a)-1\nwhile l < r:\n    total = a[l]+a[r]\n    if total == t: return True\n    if total < t: l += 1\n    else: r -= 1\nreturn False',
    javascript:
      'const a = data.values;\nlet l = 0, r = a.length-1;\nwhile (l < r) {\n  const sum = a[l]+a[r];\n  if (sum === data.target) return true;\n  if (sum < data.target) l++; else r--;\n}\nreturn false;',
    cpp:
      'int l = 0, r = (int)values.size() - 1;\nwhile (l < r) {\n    int sum = values[l] + values[r];\n    if (sum == target) return true;\n    if (sum < target) l++; else r--;\n}\nreturn false;',
    examples: [
      {
        input: '{"values":[2,5,7],"target":9}',
        output: 'true',
        explanation:
          'Start one index at each end so that each step considers two different positions.',
      },
      {
        input: '{"values":[3],"target":6}',
        output: 'false',
        explanation:
          'If the indices meet, no unexamined pair remains. Each pointer crosses the list at most once.',
      },
    ],
  },
  {
    topic: 'prefix-sums',
    title: 'Prefix Sum',
    module: 'patterns-and-structures',
    prereq: ['arrays'],
    viz: 'prefix',
    app: 'rate-limiter',
    id: 'interval-total',
    problemTitle: 'Total a Reading Interval',
    difficulty: 'Easy',
    statement: 'Return the sum of the readings in positions left through right, both inclusive.',
    input: 'An object with values, left and right.',
    output: 'The integer interval sum.',
    constraints: '1–1000 integer readings. The range is valid and zero-indexed.',
    concept:
      'Store the sum preceding each boundary. Subtracting the total before the left boundary removes everything outside the requested interval on that side.',
    analogy:
      'An electricity meter records running totals. Subtract yesterday’s reading from today’s to find the change.',
    steps: [
      'Start the prefix array with zero to represent the empty prefix.',
      'For each value, append the previous total plus this value. Entry i counts the first i items.',
      'Inclusive range [left,right] uses prefix[right+1] minus prefix[left]. Queries then take constant time.',
    ],
    check: 'Which prefix entry includes the item at index 3?',
    options: ['Entry 2', 'Entry 3', 'Entry 4'],
    answer: 2,
    python:
      'p = [0]\nfor x in data["values"]: p.append(p[-1]+x)\nreturn p[data["right"]+1]-p[data["left"]]',
    javascript:
      'const p = [0];\nfor (const x of data.values) p.push(p[p.length-1]+x);\nreturn p[data.right+1]-p[data.left];',
    cpp:
      'vector<int> p = {0};\nfor (int x : values) p.push_back(p.back() + x);\nreturn p[right + 1] - p[left];',
    examples: [
      {
        input: '{"values":[2,5,-1],"left":1,"right":2}',
        output: '4',
        explanation: 'Start the prefix array with zero to represent the empty prefix.',
      },
      {
        input: '{"values":[8],"left":0,"right":0}',
        output: '8',
        explanation:
          'Inclusive range [left,right] uses prefix[right+1] minus prefix[left]. Queries then take constant time.',
      },
    ],
  },
  {
    topic: 'linked-lists',
    title: 'Linked Lists',
    module: 'patterns-and-structures',
    prereq: ['arrays'],
    viz: 'linked-list',
    app: 'undo-redo',
    id: 'reverse-links',
    problemTitle: 'Reverse the Chain',
    difficulty: 'Medium',
    statement:
      'A chain has one node per position. next[i] identifies its successor or -1. Return the reversed successor array.',
    input: 'An object with next and head. Every node is reachable exactly once from head.',
    output: 'An array of successor indices after reversal.',
    constraints: '0–1000 nodes. For an empty chain head is -1.',
    concept:
      'A linked node stores the identity of its successor. Reverse a chain by saving the next link before overwriting it with the previous node.',
    analogy:
      'Turn signposts around as you walk a trail. Read each sign before rotating it, so you still know where to go.',
    steps: [
      'Use -1 as the previous node before visiting the head.',
      'Save the successor, reverse the current link, and advance both pointers.',
      'Stop on -1. Reassigning the links visits each node once and uses two temporary indices.',
    ],
    check: 'Why must the successor be saved before reversing a link?',
    options: [
      'To keep the remaining chain reachable',
      'To sort the node IDs',
      'To allocate a new node',
    ],
    answer: 0,
    python:
      'links = data["next"][:]\nprev, cur = -1, data["head"]\nwhile cur != -1:\n    following = links[cur]\n    links[cur] = prev\n    prev, cur = cur, following\nreturn links',
    javascript:
      'const links = [...data.next];\nlet prev = -1, cur = data.head;\nwhile (cur !== -1) {\n  const following = links[cur];\n  links[cur] = prev; prev = cur; cur = following;\n}\nreturn links;',
    cpp:
      'int prev = -1, cur = head;\nwhile (cur != -1) {\n    int following = next[cur];\n    next[cur] = prev;\n    prev = cur; cur = following;\n}\nreturn next;',
    examples: [
      {
        input: '{"next":[1,2,-1],"head":0}',
        output: '[-1,0,1]',
        explanation: 'Use -1 as the previous node before visiting the head.',
      },
      {
        input: '{"next":[2,-1,1],"head":0}',
        output: '[-1,2,0]',
        explanation:
          'Stop on -1. Reassigning the links visits each node once and uses two temporary indices.',
      },
    ],
  },
  {
    topic: 'queues',
    title: 'Queues & FIFO',
    module: 'patterns-and-structures',
    prereq: ['arrays'],
    viz: 'queue',
    app: 'task-queue',
    id: 'service-line',
    problemTitle: 'Serve the Waiting Line',
    difficulty: 'Easy',
    statement:
      'A list of events contains names or null. A name joins the line. A null dispatches the oldest waiting name if one exists. Return the dispatched names in order.',
    input: 'An object with an events array.',
    output: 'An array of names in dispatch order.',
    constraints: '0–1000 events. Names are nonempty strings.',
    concept:
      'Queues preserve arrival order. Keep a read index at the front so a dispatch can advance it without shifting every remaining item.',
    analogy:
      'A printer accepts several jobs before the first page is ready. Each dispatch takes the earliest waiting job.',
    steps: [
      'Append arriving names to the back of the line.',
      'On a dispatch, compare the head index with the number of arrivals.',
      'If a name is waiting, append it to the result and advance the head. Empty dispatches do nothing.',
    ],
    check: 'After A joins, B joins and one dispatch occurs, which name is served?',
    options: ['B', 'A', 'Both'],
    answer: 1,
    python:
      'line, result, head = [], [], 0\nfor event in data["events"]:\n    if event is not None: line.append(event)\n    elif head < len(line):\n        result.append(line[head])\n        head += 1\nreturn result',
    javascript:
      'const line = [], result = [];\nlet head = 0;\nfor (const e of data.events) {\n  if (e !== null) line.push(e);\n  else if (head < line.length) result.push(line[head++]);\n}\nreturn result;',
    cpp:
      'queue<string> q;\nvector<string> result;\nfor (const auto& ev : events) {\n    if (!ev.empty()) q.push(ev);\n    else if (!q.empty()) { result.push_back(q.front()); q.pop(); }\n}\nreturn result;',
    examples: [
      {
        input: '{"events":["A","B",null]}',
        output: '["A"]',
        explanation: 'Append arriving names to the back of the line.',
      },
      {
        input: '{"events":[null,"A",null,null]}',
        output: '["A"]',
        explanation:
          'If a name is waiting, append it to the result and advance the head. Empty dispatches do nothing.',
      },
    ],
  },
  {
    topic: 'trees',
    title: 'Trees & Binary Search Trees',
    module: 'patterns-and-structures',
    prereq: ['recursion', 'binary-search'],
    viz: 'inorder',
    app: 'binary-search',
    id: 'tree-verification',
    problemTitle: 'Verify a Search Tree',
    difficulty: 'Medium',
    statement:
      'Decide whether every node in a complete binary tree satisfies strict search-tree ordering. Children of i are at 2i+1 and 2i+2 when present.',
    input: 'An object with integer node values in level order.',
    output: 'A JSON boolean.',
    constraints: '0–1000 nodes. Duplicate keys violate strict ordering.',
    concept:
      'A search tree constrains whole subtrees. Carry lower and upper bounds inherited from all ancestors. Comparing only a node and its parent misses deeper violations.',
    analogy:
      'Each branch of an archive has a permitted range of catalog numbers. Every folder inside must respect the ranges of all enclosing branches.',
    steps: [
      'The root begins with no lower or upper limit.',
      'A left child inherits its parent’s lower bound and takes the parent key as its upper limit. Reverse the rule for the right child.',
      'Reject keys outside the open interval. Visiting each key once takes linear time.',
    ],
    check: 'Can a key larger than the root appear deep inside its left subtree?',
    options: [
      'Yes if its parent is smaller',
      'Yes at a leaf',
      'No, every left descendant is bounded by the root',
    ],
    answer: 2,
    python:
      'a = data["values"]\ndef valid(i, lo, hi):\n    if i >= len(a): return True\n    return lo < a[i] < hi and valid(2*i+1,lo,a[i]) and valid(2*i+2,a[i],hi)\nreturn valid(0,float("-inf"),float("inf"))',
    javascript:
      'const a = data.values;\nfunction valid(i, lo, hi) {\n  if (i >= a.length) return true;\n  return lo < a[i] && a[i] < hi && valid(2*i+1,lo,a[i]) && valid(2*i+2,a[i],hi);\n}\nreturn valid(0,-Infinity,Infinity);',
    cpp:
      'function<bool(int, long long, long long)> valid = [&](int i, long long lo, long long hi) {\n    if (i >= (int)values.size()) return true;\n    return lo < values[i] && values[i] < hi && valid(2*i+1, lo, values[i]) && valid(2*i+2, values[i], hi);\n};\nreturn valid(0, LLONG_MIN, LLONG_MAX);',
    examples: [
      {
        input: '{"values":[5,2,9]}',
        output: 'true',
        explanation: 'The root begins with no lower or upper limit.',
      },
      {
        input: '{"values":[5,2,9,1,7]}',
        output: 'false',
        explanation:
          'Reject keys outside the open interval. Visiting each key once takes linear time.',
      },
    ],
  },
  {
    topic: 'heaps',
    title: 'Heaps & Priority Queues',
    module: 'patterns-and-structures',
    prereq: ['arrays'],
    viz: 'heap',
    app: 'priority-scheduler',
    id: 'smallest-deadlines',
    problemTitle: 'Earliest Deadlines',
    difficulty: 'Medium',
    statement: 'Return the k smallest deadline numbers in ascending order, retaining duplicates.',
    input: 'An object with values and k.',
    output: 'A sorted array of k deadlines.',
    constraints: '0 ≤ k ≤ number of deadlines ≤ 1000.',
    concept:
      'A binary min-heap keeps its smallest value at the root. Inserting a smaller value can require several swaps toward the root. Removing the root restores order by moving a replacement downward.',
    analogy:
      'An urgent request can move ahead of earlier arrivals when a scheduler always selects the earliest deadline.',
    steps: [
      'Arrange pending deadlines in a min-heap. Duplicates remain separate tasks.',
      'Remove the smallest item and restore parent-child ordering after each removal.',
      'After k removals the output is already sorted. Heap construction and k pops take O(n + k log n) with bottom-up heapification.',
    ],
    check: 'Which heap location is guaranteed to contain a minimum?',
    options: ['The last leaf', 'The root', 'Every left child'],
    answer: 1,
    python:
      'import heapq\nheap = list(data["values"])\nheapq.heapify(heap)\nreturn [heapq.heappop(heap) for _ in range(data["k"])]',
    javascript:
      'const heap = data.values.slice();\nfunction down(i) {\n  while (2*i+1 < heap.length) {\n    let c=2*i+1;\n    if (c+1<heap.length && heap[c+1]<heap[c]) c++;\n    if (heap[i]<=heap[c]) break;\n    [heap[i],heap[c]]=[heap[c],heap[i]]; i=c;\n  }\n}\nfor(let i=Math.floor(heap.length/2)-1;i>=0;i--) down(i);\nconst result=[];\nwhile(result.length<data.k) {\n  result.push(heap[0]); const last=heap.pop();\n  if(heap.length) {heap[0]=last;down(0);}\n}\nreturn result;',
    cpp:
      'priority_queue<int, vector<int>, greater<int>> pq(values.begin(), values.end());\nvector<int> result;\nfor (int i = 0; i < k; i++) { result.push_back(pq.top()); pq.pop(); }\nreturn result;',
    examples: [
      {
        input: '{"values":[7,2,5,1],"k":2}',
        output: '[1,2]',
        explanation: 'Arrange pending deadlines in a min-heap. Duplicates remain separate tasks.',
      },
      {
        input: '{"values":[3,3,8],"k":2}',
        output: '[3,3]',
        explanation:
          'After k removals the output is already sorted. Heap construction and k pops take O(n + k log n) with bottom-up heapification.',
      },
    ],
  },
  {
    topic: 'backtracking',
    title: 'Backtracking',
    module: 'advanced-algorithms',
    prereq: ['recursion'],
    viz: 'backtracking',
    app: 'shortest-path',
    id: 'target-selections',
    problemTitle: 'Count Target Selections',
    difficulty: 'Medium',
    statement:
      'Count subsets of positions whose values sum to the target. Each position can be selected once. The empty selection is allowed.',
    input: 'An object with values and target.',
    output: 'The number of matching selections.',
    constraints: 'At most 16 integers. Duplicates count as distinct positions.',
    concept:
      'At each position, branch on including or skipping its value. Carry a running total to the leaf. This explores every choice once, including the choice that skips every item.',
    analogy:
      'Planning a trip with optional stops creates a different itinerary for every combination you decide to visit.',
    steps: [
      'Use the position to record which choices have already been made.',
      'One branch keeps the running sum and the other adds the current item.',
      'At the end return one for a match and zero otherwise. Summing child results counts all matching leaves.',
    ],
    check: 'With three distinct positions, how many leaves does the include/skip tree have?',
    options: ['3', '6', '8'],
    answer: 2,
    python:
      'a = data["values"]\ndef search(i, total):\n    if i == len(a): return int(total == data["target"])\n    return search(i+1,total) + search(i+1,total+a[i])\nreturn search(0,0)',
    javascript:
      'const a = data.values;\nfunction search(i,total) {\n  if(i===a.length) return Number(total===data.target);\n  return search(i+1,total)+search(i+1,total+a[i]);\n}\nreturn search(0,0);',
    cpp:
      'function<int(int, int)> search = [&](int i, int total) {\n    if (i == (int)values.size()) return total == target ? 1 : 0;\n    return search(i + 1, total) + search(i + 1, total + values[i]);\n};\nreturn search(0, 0);',
    examples: [
      {
        input: '{"values":[1,2,3],"target":3}',
        output: '2',
        explanation: 'Use the position to record which choices have already been made.',
      },
      {
        input: '{"values":[1,1],"target":1}',
        output: '2',
        explanation:
          'At the end return one for a match and zero otherwise. Summing child results counts all matching leaves.',
      },
    ],
  },
  {
    topic: 'greedy',
    title: 'Greedy Algorithms',
    module: 'advanced-algorithms',
    prereq: ['sorting'],
    viz: 'greedy',
    app: 'priority-scheduler',
    id: 'meeting-slots',
    problemTitle: 'Fit the Most Meetings',
    difficulty: 'Medium',
    statement:
      'Select the maximum number of non-overlapping meetings. One meeting may start at the instant another ends.',
    input: 'An object with slots, each a [start,end] pair.',
    output: 'The largest number of meetings.',
    constraints: 'Up to 1000 slots with 0 ≤ start < end ≤ 10000.',
    concept:
      'For maximum-cardinality interval scheduling, taking the earliest finishing available meeting leaves at least as much time for later meetings as any alternative first choice.',
    analogy:
      'When two appointments both fit this morning, the one that ends first leaves more of the afternoon available.',
    steps: [
      'Sort candidates by their finish time.',
      'Keep the finish time of the last meeting selected. Accept the next compatible start time.',
      'An exchange argument allows the earliest-finishing choice to replace the first choice of any optimal schedule.',
    ],
    check: 'Which sort key supports this greedy rule?',
    options: ['Earliest finish', 'Longest duration', 'Earliest start'],
    answer: 0,
    python:
      'end, count = -1, 0\nfor start, finish in sorted(data["slots"], key=lambda s:s[1]):\n    if start >= end:\n        count += 1\n        end = finish\nreturn count',
    javascript:
      'let end=-1, count=0;\nfor(const [start,finish] of data.slots.slice().sort((a,b)=>a[1]-b[1])) {\n  if(start>=end){count++; end=finish;}\n}\nreturn count;',
    cpp:
      'sort(slots.begin(), slots.end(), [](const auto& a, const auto& b) { return a[1] < b[1]; });\nint end = -1, count = 0;\nfor (const auto& s : slots) {\n    if (s[0] >= end) { count++; end = s[1]; }\n}\nreturn count;',
    examples: [
      {
        input: '{"slots":[[0,9],[1,3],[3,6]]}',
        output: '2',
        explanation: 'Sort candidates by their finish time.',
      },
      {
        input: '{"slots":[[0,1],[1,2],[2,3]]}',
        output: '3',
        explanation:
          'An exchange argument allows the earliest-finishing choice to replace the first choice of any optimal schedule.',
      },
    ],
  },
  {
    topic: 'tries',
    title: 'Tries & Prefix Search',
    module: 'advanced-algorithms',
    prereq: ['trees'],
    viz: 'trie',
    app: 'autocomplete',
    id: 'prefix-count',
    problemTitle: 'Count Matching Labels',
    difficulty: 'Medium',
    statement:
      'For each prefix, return the number of input labels beginning with that prefix. Repeated labels count separately.',
    input: 'An object with arrays words and prefixes.',
    output: 'One count for each prefix, in input order.',
    constraints: 'At most 500 lowercase words and 500 prefixes. The empty prefix is valid.',
    concept:
      'A trie follows one edge per character. Storing a count at every visited node lets a prefix query finish as soon as it reaches the node for its final character.',
    analogy:
      'Every letter in a search box moves one level deeper in a directory of matching words.',
    steps: [
      'Count every word at the root, including duplicates.',
      'For each letter, follow or create its child and increment its count.',
      'To answer a query, walk its letters. A missing edge gives zero, otherwise return the final node count.',
    ],
    check: 'What should the root count represent?',
    options: ['Only empty words', 'All inserted words', 'Only distinct first letters'],
    answer: 1,
    python:
      'root = {"#": 0}\nfor word in data["words"]:\n    node = root\n    node["#"] += 1\n    for c in word:\n        node = node.setdefault(c, {"#":0})\n        node["#"] += 1\nout = []\nfor prefix in data["prefixes"]:\n    node = root\n    for c in prefix: node = node.get(c,{})\n    out.append(node.get("#",0))\nreturn out',
    javascript:
      'const root={count:0,children:new Map()};\nfor(const word of data.words){let node=root;node.count++;\n  for(const c of word){if(!node.children.has(c)) node.children.set(c,{count:0,children:new Map()});\n    node=node.children.get(c);node.count++;}\n}\nreturn data.prefixes.map(p=>{let node=root;\n  for(const c of p){node=node.children.get(c);if(!node)return 0;}\n  return node.count;\n});',
    cpp:
      'struct Node { int count = 0; unordered_map<char, Node*> next; };\nNode* root = new Node();\nfor (const string& w : words) {\n    Node* cur = root; cur->count++;\n    for (char c : w) { if (!cur->next[c]) cur->next[c] = new Node(); cur = cur->next[c]; cur->count++; }\n}\nvector<int> out;\nfor (const string& p : prefixes) {\n    Node* cur = root;\n    for (char c : p) { if (!cur->next.count(c)) { cur = nullptr; break; } cur = cur->next[c]; }\n    out.push_back(cur ? cur->count : 0);\n}',
    examples: [
      {
        input: '{"words":["cat","cap","dog"],"prefixes":["ca","d"]}',
        output: '[2,1]',
        explanation: 'Count every word at the root, including duplicates.',
      },
      {
        input: '{"words":["go","go"],"prefixes":["","go","gone"]}',
        output: '[2,2,0]',
        explanation:
          'To answer a query, walk its letters. A missing edge gives zero, otherwise return the final node count.',
      },
    ],
  },
  {
    topic: 'shortest-paths',
    title: 'Weighted Shortest Paths',
    module: 'advanced-algorithms',
    prereq: ['graph-traversal', 'heaps'],
    viz: 'shortest-path',
    app: 'shortest-path',
    id: 'travel-time',
    problemTitle: 'Earliest Arrival',
    difficulty: 'Hard',
    statement:
      'Find the minimum travel time from station 0 to station n−1 in a directed network. Return -1 if no route exists.',
    input: 'An object with n and edges. Each [from,to,minutes] describes one direction.',
    output: 'Minimum total minutes as an integer.',
    constraints: '1–100 stations. Weights are nonnegative integers. Parallel edges are allowed.',
    concept:
      'The route with the fewest links can take longer than a route with more links. Dijkstra settles the unvisited vertex with the smallest known distance, then tries its outgoing edges.',
    analogy:
      'A route planner can prefer several short train rides over one slow direct connection.',
    steps: [
      'Set distance zero at the source and infinity elsewhere.',
      'Select the unsettled vertex with minimum known distance. If none is reachable, stop.',
      'An edge from u to v improves v when distance[u] + weight is smaller. Nonnegative weights make settled distances final.',
    ],
    check: 'Why must these edge weights be nonnegative?',
    options: [
      'A later route with a negative edge could improve a settled distance',
      'A queue can only store positive integers',
      'The source cannot have neighbors',
    ],
    answer: 0,
    python:
      'n = data["n"]\ngraph = [[] for _ in range(n)]\nfor u,v,w in data["edges"]: graph[u].append((v,w))\nd = [float("inf")]*n\nd[0] = 0\nseen = set()\nfor _ in range(n):\n    u = min((i for i in range(n) if i not in seen),key=lambda i:d[i])\n    if d[u] == float("inf"): break\n    seen.add(u)\n    for v,w in graph[u]: d[v] = min(d[v], d[u]+w)\nreturn -1 if d[-1] == float("inf") else d[-1]',
    javascript:
      'const n=data.n, graph=Array.from({length:n},()=>[]), d=Array(n).fill(Infinity), seen=new Set();\nfor(const [u,v,w] of data.edges) graph[u].push([v,w]);\nd[0]=0;\nfor(let k=0;k<n;k++){let u=-1;\n  for(let i=0;i<n;i++) if(!seen.has(i)&&(u<0||d[i]<d[u]))u=i;\n  if(!Number.isFinite(d[u]))break;\n  seen.add(u); for(const [v,w] of graph[u])d[v]=Math.min(d[v],d[u]+w);\n}\nreturn Number.isFinite(d[n-1])?d[n-1]:-1;',
    cpp:
      'vector<vector<pair<int,int>>> adj(n);\nfor (auto& e : edges) adj[e[0]].push_back({e[1], e[2]});\nvector<long long> d(n, LLONG_MAX);\nd[0] = 0;\npriority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;\npq.push({0, 0});\nwhile (!pq.empty()) {\n    auto [dist, u] = pq.top(); pq.pop();\n    if (dist > d[u]) continue;\n    for (auto [v, w] : adj[u]) {\n        if (d[u] + w < d[v]) { d[v] = d[u] + w; pq.push({d[v], v}); }\n    }\n}\nreturn d[n - 1] == LLONG_MAX ? -1 : (int)d[n - 1];',
    examples: [
      {
        input: '{"n":3,"edges":[[0,2,9],[0,1,2],[1,2,3]]}',
        output: '5',
        explanation: 'Set distance zero at the source and infinity elsewhere.',
      },
      {
        input: '{"n":2,"edges":[]}',
        output: '-1',
        explanation:
          'An edge from u to v improves v when distance[u] + weight is smaller. Nonnegative weights make settled distances final.',
      },
    ],
  },
  {
    topic: 'union-find',
    title: 'Disjoint Set Union',
    module: 'advanced-algorithms',
    prereq: ['graph-traversal'],
    viz: 'union-find',
    app: 'network-connectivity',
    id: 'merge-stations',
    problemTitle: 'Station Groups After Each Link',
    difficulty: 'Medium',
    statement:
      'Starting with n isolated stations, report how many groups remain after each undirected connection arrives.',
    input: 'An object with n and links, each a pair of valid station IDs.',
    output: 'The group count after each link.',
    constraints: '1–1000 stations, up to 2000 links. Repeated connections are valid.',
    concept:
      'Disjoint set union stores a forest of representatives. Two items belong to the same group exactly when following their parent pointers reaches the same root.',
    analogy:
      'Separate railway networks become one when a new bridge connects stations in different networks.',
    steps: [
      'Initially each station is its own root and the component count is n.',
      'Find both endpoint roots. If they match, the new connection cannot merge groups.',
      'Link the smaller root tree under the larger root and decrement the count exactly once.',
    ],
    check: 'Adding a duplicate connection changes the group count by how much?',
    options: ['One', 'Two', 'Zero'],
    answer: 2,
    python:
      'n = data["n"]\np, size, groups, out = list(range(n)), [1]*n, n, []\ndef find(i):\n    while p[i] != i: i = p[i]\n    return i\nfor a,b in data["links"]:\n    a,b = find(a),find(b)\n    if a != b:\n        if size[a] < size[b]: a,b = b,a\n        p[b] = a\n        size[a] += size[b]\n        groups -= 1\n    out.append(groups)\nreturn out',
    javascript:
      'const p=Array.from({length:data.n},(_,i)=>i), size=p.map(()=>1), out=[];\nlet groups=p.length;\nfunction find(i){while(p[i]!==i)i=p[i];return i;}\nfor(let [a,b] of data.links){a=find(a);b=find(b);\n  if(a!==b){if(size[a]<size[b])[a,b]=[b,a];p[b]=a;size[a]+=size[b];groups--;}\n  out.push(groups);\n}\nreturn out;',
    cpp:
      'vector<int> p(n), sz(n, 1), out;\niota(p.begin(), p.end(), 0);\nint groups = n;\nauto find = [&](int i) { while (p[i] != i) i = p[i]; return i; };\nfor (auto& lk : links) {\n    int a = find(lk[0]), b = find(lk[1]);\n    if (a != b) { if (sz[a] < sz[b]) swap(a, b); p[b] = a; sz[a] += sz[b]; groups--; }\n    out.push_back(groups);\n}\nreturn out;',
    examples: [
      {
        input: '{"n":4,"links":[[0,1],[2,3],[1,3]]}',
        output: '[3,2,1]',
        explanation: 'Initially each station is its own root and the component count is n.',
      },
      {
        input: '{"n":2,"links":[[0,1],[0,1]]}',
        output: '[1,1]',
        explanation:
          'Link the smaller root tree under the larger root and decrement the count exactly once.',
      },
    ],
  },
  {
    topic: 'range-trees',
    title: 'Fenwick & Segment Trees',
    module: 'advanced-algorithms',
    prereq: ['prefix-sums', 'trees'],
    viz: 'fenwick',
    app: 'rate-limiter',
    id: 'live-prefix',
    problemTitle: 'Live Counter Totals',
    difficulty: 'Hard',
    statement:
      'Maintain initially zero counters. Add a delta at an index, or report the sum from index 0 through a requested index. Return only the query results.',
    input: 'An object with n and ops. Operations are ["add", index, delta] or ["sum", index].',
    output: 'An array of query results.',
    constraints: '1–1000 counters. All indices are valid and zero-based. Up to 2000 operations.',
    concept:
      'A Fenwick tree stores partial sums in overlapping blocks. The lowest set bit gives the block length at a one-based slot. A segment tree instead splits ranges into child intervals and combines their aggregates.',
    analogy:
      'A live sales report can update a few summaries after a sale rather than rebuilding totals for every later day.',
    steps: [
      'Convert the external zero-based index to a one-based tree slot.',
      'For updates, add the delta and advance by the lowest set bit until outside the tree.',
      'For queries, add the stored block and subtract the lowest set bit. Both operations use O(log n) slots.',
    ],
    check: 'After querying one-based slot 6, which slot is next?',
    options: ['5', '4', '0'],
    answer: 1,
    python:
      'tree = [0]*(data["n"]+1)\nout = []\nfor op in data["ops"]:\n    i = op[1]+1\n    if op[0] == "add":\n        while i < len(tree):\n            tree[i] += op[2]\n            i += i & -i\n    else:\n        total = 0\n        while i:\n            total += tree[i]\n            i -= i & -i\n        out.append(total)\nreturn out',
    javascript:
      'const tree=Array(data.n+1).fill(0),out=[];\nfor(const [op,index,delta] of data.ops){let i=index+1;\n if(op==="add"){while(i<tree.length){tree[i]+=delta;i+=i&-i;}}\n else{let sum=0;while(i){sum+=tree[i];i-=i&-i;}out.push(sum);}\n}\nreturn out;',
    cpp:
      'vector<int> tree(n + 1, 0), out;\nfor (auto& op : ops) {\n    int i = stoi(op[1]) + 1;\n    if (op[0] == "add") {\n        int delta = stoi(op[2]);\n        for (; i <= n; i += i & -i) tree[i] += delta;\n    } else {\n        int sum = 0;\n        for (; i > 0; i -= i & -i) sum += tree[i];\n        out.push_back(sum);\n    }\n}',
    examples: [
      {
        input: '{"n":3,"ops":[["add",1,5],["sum",0],["sum",2]]}',
        output: '[0,5]',
        explanation: 'Convert the external zero-based index to a one-based tree slot.',
      },
      {
        input: '{"n":1,"ops":[["sum",0]]}',
        output: '[0]',
        explanation:
          'For queries, add the stored block and subtract the lowest set bit. Both operations use O(log n) slots.',
      },
    ],
  },
  {
    topic: 'advanced-strings',
    title: 'Advanced String Matching',
    module: 'advanced-algorithms',
    prereq: ['arrays', 'prefix-sums'],
    viz: 'kmp',
    app: 'autocomplete',
    id: 'overlap-count',
    problemTitle: 'Find Overlapping Matches',
    difficulty: 'Hard',
    statement: 'Count occurrences of pattern in text. Matches may overlap.',
    input: 'An object with lowercase strings text and pattern. The pattern is nonempty.',
    output: 'An integer occurrence count.',
    constraints: 'Text length ≤ 10000, pattern length 1–1000.',
    concept:
      'KMP remembers the length of the longest matched prefix. On a mismatch, a prefix table identifies the longest shorter border that can still match, avoiding a restart of the text scan.',
    analogy:
      'When a repeating signal almost matches a known signature, its ending may already be the beginning of the next match.',
    steps: [
      'Build a table of longest proper prefix lengths that also form suffixes, one pattern position at a time.',
      'On a mismatch, follow the previous border length until the new character fits or no prefix remains.',
      'After a full match, count it and fall back to its longest proper border so overlapping matches remain possible.',
    ],
    check: 'After matching aa inside aaa, how many letters can be carried into the next match?',
    options: ['Zero', 'One', 'Two'],
    answer: 1,
    python:
      's,p = data["text"],data["pattern"]\ntable = [0]*len(p)\nj = 0\nfor i in range(1,len(p)):\n    while j and p[i] != p[j]: j = table[j-1]\n    if p[i] == p[j]: j += 1\n    table[i] = j\nj = found = 0\nfor c in s:\n    while j and c != p[j]: j = table[j-1]\n    if c == p[j]: j += 1\n    if j == len(p):\n        found += 1\n        j = table[j-1]\nreturn found',
    javascript:
      'const p=data.pattern,t=Array(p.length).fill(0);\nlet j=0, found=0;\nfor(let i=1;i<p.length;i++){while(j&&p[i]!==p[j])j=t[j-1];if(p[i]===p[j])j++;t[i]=j;}\nj=0;\nfor(const c of data.text){while(j&&c!==p[j])j=t[j-1];if(c===p[j])j++;if(j===p.length){found++;j=t[j-1];}}\nreturn found;',
    cpp:
      'vector<int> lps(pattern.size(), 0);\nfor (int i = 1, j = 0; i < (int)pattern.size(); i++) {\n    while (j > 0 && pattern[i] != pattern[j]) j = lps[j - 1];\n    if (pattern[i] == pattern[j]) j++;\n    lps[i] = j;\n}\nint j = 0, found = 0;\nfor (char c : text) {\n    while (j > 0 && c != pattern[j]) j = lps[j - 1];\n    if (c == pattern[j]) j++;\n    if (j == (int)pattern.size()) { found++; j = lps[j - 1]; }\n}\nreturn found;',
    examples: [
      {
        input: '{"text":"aaa","pattern":"aa"}',
        output: '2',
        explanation:
          'Build a table of longest proper prefix lengths that also form suffixes, one pattern position at a time.',
      },
      {
        input: '{"text":"cababa","pattern":"aba"}',
        output: '2',
        explanation:
          'After a full match, count it and fall back to its longest proper border so overlapping matches remain possible.',
      },
    ],
  },
  {
    topic: 'binary-search',
    title: 'Finding the first qualifying position',
    module: 'arrays-and-search',
    prereq: ['arrays', 'linear-search'],
    viz: 'binary-search',
    app: 'binary-search',
    id: 'first-capacity',
    problemTitle: 'Find a Suitable Locker',
    difficulty: 'Medium',
    statement:
      'Given sorted locker capacities and a parcel size, return the first index whose capacity is at least that size. Return the number of lockers if none can hold it.',
    input: 'An object with a sorted integer array values and an integer target.',
    output: 'A zero-based index or the array length.',
    constraints: '0 ≤ number of lockers ≤ 10000. Capacities may repeat.',
    concept:
      'A boundary search maintains a half-open interval around the first qualifying index. Entries before the left bound are too small. Entries at or beyond the right bound qualify, with the array length serving as a sentinel.',
    analogy:
      'Pass a row of increasing locker sizes until the smallest locker that fits the parcel is reached.',
    steps: [
      'Set left to zero and right to the number of lockers. An empty interval already has its answer.',
      'If the middle capacity fits, move right to the middle to retain that possible first fit. Otherwise move left past it.',
      'Return left when the bounds meet. Each decision halves the remaining interval, giving O(log n) time and constant space.',
    ],
    check: 'The middle capacity equals the target. Which boundary moves?',
    options: [
      'Move left past the middle.',
      'Move right to the middle.',
      'Return the final locker.',
    ],
    answer: 1,
    python:
      'lo, hi = 0, len(data["values"])\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if data["values"][mid] < data["target"]:\n        lo = mid + 1\n    else:\n        hi = mid\nreturn lo',
    javascript:
      'let lo = 0, hi = data.values.length;\nwhile (lo < hi) {\n  const mid = Math.floor((lo + hi) / 2);\n  if (data.values[mid] < data.target) lo = mid + 1;\n  else hi = mid;\n}\nreturn lo;',
    cpp:
      'int lo = 0, hi = (int)values.size();\nwhile (lo < hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (values[mid] < target) lo = mid + 1;\n    else hi = mid;\n}\nreturn lo;',
    examples: [
      {
        input: '{"values":[2,4,4,9],"target":4}',
        output: '1',
        explanation: 'Index 1 is the earliest locker that fits.',
      },
      {
        input: '{"values":[3,5],"target":6}',
        output: '2',
        explanation: 'Both lockers are too small, so return the array length.',
      },
    ],
  },
  {
    topic: 'range-trees',
    title: 'Range maxima with a segment tree',
    module: 'advanced-algorithms',
    prereq: ['arrays', 'recursion'],
    viz: 'segment',
    app: 'priority-scheduler',
    id: 'zone-peak',
    problemTitle: 'Peak Load by Zone',
    difficulty: 'Hard',
    statement:
      'Track a row of server loads. A set operation replaces one load. For each max operation, return the largest load between the supplied inclusive indices.',
    input:
      'values is a nonempty array. ops contains ["set", index, value] or ["max", left, right].',
    output: 'An array with one number per max operation in order.',
    constraints: '1 ≤ length ≤ 10000. Indices are valid. Loads may be negative.',
    concept:
      'A segment tree stores the maximum of each interval in a balanced hierarchy. A point update changes only the leaf and its ancestors. A range query combines disjoint nodes covering exactly the requested interval.',
    analogy:
      'A monitoring service keeps peak readings by rack and by row, so a query can combine whole racks with a few individual servers.',
    steps: [
      'Place the loads in leaves padded to a power of two. Build parent maxima bottom-up. Use negative infinity for padding.',
      'Replace an updated leaf and recompute each ancestor up to the root. Nodes outside that path keep their maxima.',
      'Query a half-open interval by taking exposed boundary nodes before climbing one level. Build costs O(n), updates and queries cost O(log n), and storage is O(n).',
    ],
    check: 'Which nodes must change after replacing a single leaf?',
    options: [
      'Every leaf in the tree.',
      'Only nodes at the same depth.',
      'That leaf and its ancestors.',
    ],
    answer: 2,
    python:
      'values = data["values"]\nsize = 1\nwhile size < len(values): size *= 2\ntree = [float("-inf")] * (2 * size)\ntree[size:size + len(values)] = values\nfor i in range(size - 1, 0, -1): tree[i] = max(tree[2*i], tree[2*i+1])\nout = []\nfor op, a, b in data["ops"]:\n    if op == "set":\n        i = size + a\n        tree[i] = b\n        while i > 1:\n            i //= 2\n            tree[i] = max(tree[2*i], tree[2*i+1])\n    else:\n        l, r, peak = size+a, size+b+1, float("-inf")\n        while l < r:\n            if l % 2: peak, l = max(peak, tree[l]), l+1\n            if r % 2: r -= 1; peak = max(peak, tree[r])\n            l //= 2\n            r //= 2\n        out.append(peak)\nreturn out',
    javascript:
      'let size = 1;\nwhile (size < data.values.length) size *= 2;\nconst tree = Array(2*size).fill(-Infinity), out = [];\ndata.values.forEach((v,i) => tree[size+i] = v);\nfor(let i=size-1;i>0;i--) tree[i]=Math.max(tree[2*i],tree[2*i+1]);\nfor(const [op,a,b] of data.ops){\n  if(op==="set"){\n    let i=size+a; tree[i]=b;\n    while(i>1){i=Math.floor(i/2); tree[i]=Math.max(tree[2*i],tree[2*i+1]);}\n  }else{\n    let l=size+a,r=size+b+1,peak=-Infinity;\n    while(l<r){\n      if(l%2) peak=Math.max(peak,tree[l++]);\n      if(r%2) peak=Math.max(peak,tree[--r]);\n      l=Math.floor(l/2); r=Math.floor(r/2);\n    }\n    out.push(peak);\n  }\n}\nreturn out;',
    cpp:
      'int size = 1;\nwhile (size < (int)values.size()) size *= 2;\nvector<long long> tree(2 * size, LLONG_MIN);\nfor (int i = 0; i < (int)values.size(); i++) tree[size + i] = values[i];\nfor (int i = size - 1; i > 0; i--) tree[i] = max(tree[2*i], tree[2*i+1]);',
    examples: [
      {
        input: '{"values":[4,8,2],"ops":[["max",0,2],["set",1,-1],["max",1,2]]}',
        output: '[8,2]',
        explanation:
          'The update removes the earlier peak of 8. The final interval contains −1 and 2.',
      },
      {
        input: '{"values":[-4],"ops":[["max",0,0]]}',
        output: '[-4]',
        explanation: 'The only load is negative and is the actual maximum.',
      },
    ],
  },
];
