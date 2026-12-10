import type { Lesson, Topic } from '@/lib/types';

export const advancedTopics: Topic[] = [
  {
    id: 'graph-traversal',
    moduleId: 'advanced-algorithms',
    title: 'Graph Traversal',
    description: 'Explore connections one layer or one branch at a time.',
    why: 'Networks can contain cycles, duplicate routes and disconnected groups. A traversal keeps track of exactly which locations you have reached.',
    analogy:
      'Imagine rooms joined by doors. The doorways tell you where you may go, while your notebook records where you have been.',
    prerequisites: ['arrays', 'stacks'],
    objectives: [
      'Represent connections with neighbor lists.',
      'Use BFS to find the fewest links.',
      'Use DFS to count disconnected groups.',
    ],
    lessonIds: ['bfs-first-arrival', 'dfs-components'],
    icon: 'network',
    color: 'blue',
  },
  {
    id: 'dynamic-programming',
    moduleId: 'advanced-algorithms',
    title: 'Dynamic Programming',
    description: 'Define a smaller question and reuse its answer.',
    why: 'A text correction tool compares many overlapping pairs of prefixes. A table lets each pair contribute its answer once.',
    analogy:
      'Fill a grid of small invoices. Each new total can use neighbors you have already calculated.',
    prerequisites: ['arrays', 'recursion'],
    objectives: [
      'Define a state precisely.',
      'Choose base cases and dependency order.',
      'Explain why two rows are enough for edit distance.',
    ],
    lessonIds: ['edit-distance-prefixes'],
    icon: 'boxes',
    color: 'violet',
  },
];

export const advancedLessons: Lesson[] = [
  {
    id: 'bfs-first-arrival',
    topicId: 'graph-traversal',
    title: 'How many links away?',
    subtitle: 'Discover shortest paths with a queue.',
    minutes: 18,
    objective:
      'Use a queue to compute the fewest edges between two vertices in an unweighted graph.',
    explanation: [
      'A graph consists of vertices and edges. In a neighbor list, row 0 lists the vertices directly connected to vertex 0. The list [[1,2],[0,3],[0,3],[1,2]] describes a diamond with two routes from 0 to 3.',
      'Put the starting vertex into a first-in, first-out queue with distance zero. When you remove a vertex, put each unseen neighbor at the back and give it a distance one greater. Mark the neighbor immediately so another edge cannot enqueue it twice.',
      'The queue finishes each distance layer before it begins the next. The first distance assigned to a vertex is therefore minimal when every edge costs one. Each vertex enters the queue once. With neighbor lists the total time is O(V + E) and the additional memory is O(V).',
    ],
    analogy:
      'A message travels one friendship per round. Everyone who hears it in round two is two links from the sender, regardless of who else tells them later.',
    example: {
      python:
        'from collections import deque\ngraph = [[1, 2], [0, 3], [0, 3], [1, 2]]\ndistance = [0, -1, -1, -1]\nqueue = deque([0])\nwhile queue:\n    node = queue.popleft()\n    for neighbor in graph[node]:\n        if distance[neighbor] == -1:\n            distance[neighbor] = distance[node] + 1\n            queue.append(neighbor)\nprint(distance)',
      javascript:
        'const graph = [[1, 2], [0, 3], [0, 3], [1, 2]];\nconst distance = [0, -1, -1, -1];\nconst queue = [0];\nfor (let head = 0; head < queue.length; head++) {\n  const node = queue[head];\n  for (const neighbor of graph[node]) {\n    if (distance[neighbor] === -1) {\n      distance[neighbor] = distance[node] + 1;\n      queue.push(neighbor);\n    }\n  }\n}\nconsole.log(distance);',
      cpp:
        '#include <iostream>\n#include <queue>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<vector<int>> graph = {{1, 2}, {0, 3}, {0, 3}, {1, 2}};\n    vector<int> distance = {0, -1, -1, -1};\n    queue<int> q;\n    q.push(0);\n    while (!q.empty()) {\n        int node = q.front();\n        q.pop();\n        for (int neighbor : graph[node]) {\n            if (distance[neighbor] == -1) {\n                distance[neighbor] = distance[node] + 1;\n                q.push(neighbor);\n            }\n        }\n    }\n    for (int d : distance) cout << d << " ";\n    return 0;\n}',
    },
    walkthrough: [
      'Initially only 0 is known. Its distance is 0.',
      'Processing 0 discovers 1 and 2 at distance 1. The queue now holds [1,2].',
      'Processing 1 discovers 3 at distance 2. Processing 2 sees that 3 already has a distance.',
      'Vertex 3 adds nobody. The distances are [0,1,1,2].',
    ],
    question: {
      prompt: 'If both vertices 1 and 2 lead to 3, when should you mark 3 as seen?',
      options: [
        'Each time you remove 3 from the queue.',
        'When the first neighbor adds 3 to the queue.',
        'After processing every vertex.',
      ],
      answer: 1,
      explanation:
        'Recording the distance at discovery gives 3 its shortest distance and prevents the second route from adding another copy.',
    },
    challenge:
      'Remove both links to vertex 3 from the diamond. Predict its distance entry, then try a disconnected input in the editor.',
    summary: [
      'Use a FIFO queue for distance layers.',
      'Record discovery when enqueuing.',
      'First arrival gives the minimum unweighted hop count.',
    ],
    glossary: ['vertex', 'edge', 'queue'],
    visualizer: 'bfs',
    problemId: 'relay-hops',
  },
  {
    id: 'dfs-components',
    topicId: 'graph-traversal',
    title: 'Find the separate groups',
    subtitle: 'Follow a branch with an explicit stack.',
    minutes: 16,
    objective: 'Count connected components of an undirected graph, including isolated vertices.',
    explanation: [
      'A connected component is a maximal group whose vertices can reach one another. A traversal from one starting vertex finds exactly its own component. A vertex with an empty neighbor list forms a group of one.',
      'Walk through the vertex IDs. Whenever an ID is unseen, count a new group and push that vertex onto a stack. Repeatedly pop a vertex, mark its unseen neighbors and push them. A stack processes the most recently discovered work first.',
      'Keep one shared seen set across all starting vertices. Once a group has been explored, the outer loop skips its members. The scan and the neighbor visits together take O(V + E) time and the seen set and stack use O(V) additional memory.',
    ],
    analogy:
      'Search a collection of caves connected by tunnels. When your stack of unexplored tunnels empties, a new entrance on the map starts another cave system only if you have never reached it.',
    example: {
      python:
        'graph = [[1], [0], []]\nseen = set()\ngroups = 0\nfor start in range(len(graph)):\n    if start in seen:\n        continue\n    groups += 1\n    stack = [start]\n    seen.add(start)\n    while stack:\n        node = stack.pop()\n        for other in graph[node]:\n            if other not in seen:\n                seen.add(other)\n                stack.append(other)\nprint(groups)',
      javascript:
        'const graph = [[1], [0], []];\nconst seen = new Set();\nlet groups = 0;\nfor (let start = 0; start < graph.length; start++) {\n  if (seen.has(start)) continue;\n  groups++;\n  const stack = [start];\n  seen.add(start);\n  while (stack.length) {\n    const node = stack.pop();\n    for (const other of graph[node]) {\n      if (seen.has(other)) continue;\n      seen.add(other);\n      stack.push(other);\n    }\n  }\n}\nconsole.log(groups);',
      cpp:
        '#include <iostream>\n#include <stack>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<vector<int>> graph = {{1}, {0}, {}};\n    vector<bool> seen(graph.size(), false);\n    int groups = 0;\n    for (int start = 0; start < (int)graph.size(); start++) {\n        if (seen[start]) continue;\n        groups++;\n        stack<int> st;\n        st.push(start);\n        seen[start] = true;\n        while (!st.empty()) {\n            int node = st.top();\n            st.pop();\n            for (int other : graph[node]) {\n                if (!seen[other]) {\n                    seen[other] = true;\n                    st.push(other);\n                }\n            }\n        }\n    }\n    cout << groups << endl;\n    return 0;\n}',
    },
    walkthrough: [
      'Start at 0. Increase the count to one and mark 0.',
      'Popping 0 discovers 1. Popping 1 sees its already marked neighbor 0.',
      'The outer scan skips 1. Starting at the isolated vertex 2 increases the count to two.',
    ],
    question: {
      prompt: 'If the seen set is cleared before each starting vertex, what goes wrong?',
      options: [
        'All stack operations stop working.',
        'The graph becomes directed.',
        'A previously explored group can be counted again.',
      ],
      answer: 2,
      explanation:
        'The shared set tells the outer loop which components it has already counted. Clearing it loses that information.',
    },
    challenge:
      'Add an isolated vertex and then connect it to vertex 1. Trace the component count after each change.',
    summary: [
      'One traversal covers one connected component.',
      'An isolated vertex is its own component.',
      'Keep discovery marks across the outer scan.',
    ],
    glossary: ['vertex', 'edge', 'stack'],
    visualizer: 'dfs',
    problemId: 'network-islands',
  },
  {
    id: 'edit-distance-prefixes',
    topicId: 'dynamic-programming',
    title: 'Turn one word into another',
    subtitle: 'Build edit distance from shorter prefixes.',
    minutes: 22,
    objective:
      'Compute the minimum number of insertions, deletions and replacements between two strings.',
    explanation: [
      'Let D(i,j) mean the minimum edits to turn the first i letters of the source into the first j letters of the target. Converting an empty source to j letters takes j insertions. Converting i letters to an empty target takes i deletions.',
      'Consider the final letters of the two prefixes. The cell above represents deleting one source letter. The cell to the left represents inserting one target letter. The diagonal represents keeping matching letters or replacing a mismatched letter. Take the minimum of the three candidate costs.',
      'Fill each row from left to right. The three needed cells are in the current and previous rows, so earlier rows can be discarded. For lengths m and n this evaluates O(mn) states and uses O(n) additional memory when the target has n letters.',
    ],
    analogy:
      'Imagine a grid of half-finished word puzzles. To finish a larger puzzle, look at three adjacent smaller ones and choose the cheapest final move.',
    example: {
      python:
        'source, target = "at", "cat"\nprevious = list(range(len(target) + 1))\nfor i, a in enumerate(source, 1):\n    row = [i]\n    for j, b in enumerate(target, 1):\n        row.append(min(previous[j] + 1, row[j-1] + 1,\n                       previous[j-1] + (a != b)))\n    previous = row\nprint(previous[-1])',
      javascript:
        'const source = "at", target = "cat";\nlet previous = Array.from({length: target.length + 1}, (_, j) => j);\nfor (let i = 1; i <= source.length; i++) {\n  const row = [i];\n  for (let j = 1; j <= target.length; j++) {\n    const cost = Number(source[i-1] !== target[j-1]);\n    row.push(Math.min(previous[j]+1, row[j-1]+1, previous[j-1]+cost));\n  }\n  previous = row;\n}\nconsole.log(previous[target.length]);',
      cpp:
        '#include <algorithm>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    string source = "at", target = "cat";\n    vector<int> previous(target.size() + 1);\n    iota(previous.begin(), previous.end(), 0);\n    for (int i = 1; i <= (int)source.size(); i++) {\n        vector<int> row(target.size() + 1);\n        row[0] = i;\n        for (int j = 1; j <= (int)target.size(); j++) {\n            int cost = (source[i - 1] != target[j - 1]) ? 1 : 0;\n            row[j] = min({previous[j] + 1, row[j - 1] + 1, previous[j - 1] + cost});\n        }\n        previous = move(row);\n    }\n    cout << previous.back() << endl;\n    return 0;\n}',
    },
    walkthrough: [
      'For an empty source, the costs for "", "c", "ca", "cat" are [0,1,2,3].',
      'After consuming "a", the row becomes [1,1,1,2]. The matching a can be kept when building "ca".',
      'After consuming "t", the row is [2,2,2,1]. The final 1 describes inserting c before "at".',
    ],
    question: {
      prompt: 'When the final letters match, what cost does the diagonal candidate add?',
      options: [
        'Zero, since the matching letter can be kept.',
        'One, since every table entry represents an edit.',
        'The length of the whole target.',
      ],
      answer: 0,
      explanation:
        'The diagonal already pays for converting the shorter prefixes. Keeping their next identical letter adds zero edits.',
    },
    challenge:
      'Predict the distance from "ab" to "ba" with the three permitted operations. Verify it in the editor and explain why a swap cannot count as one operation.',
    summary: [
      'Define a state for two prefix lengths.',
      'Initialize both empty-prefix boundaries.',
      'Read the final row to get the full-string answer.',
    ],
    glossary: ['prefix', 'dynamic programming', 'base case'],
    visualizer: 'dp',
    problemId: 'label-repairs',
  },
];
