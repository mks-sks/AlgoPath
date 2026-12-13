import type { Application } from '@/lib/types';

export const applications: Application[] = [
  {
    id: 'product-pairs',
    title: 'The gift-shop pair finder',
    domain: 'E-commerce',
    technique: 'Hash map · Two Sum',
    description:
      'A gift shop wants to suggest two distinct products that exactly match a customer’s gift-card balance. Each selected catalog entry contributes one integer price in credits.',
    why: 'The same complement lookup used in Two Sum turns “which two products?” into a sequence of quick questions: have we already seen a product at the missing price?',
    mapping: [
      { concept: 'Array element', application: 'The price of one available product.' },
      { concept: 'Target sum', application: 'The customer’s selected budget.' },
      {
        concept: 'Hash-map lookup',
        application: 'Find an earlier product at budget minus the current price.',
      },
      { concept: 'Distinct indices', application: 'Do not select the same inventory entry twice.' },
    ],
    complexity:
      'Expected O(n) time and O(n) auxiliary space to find the first pair using a hash map. Enumerating all pairs can require O(n²) output when many products match.',
    limitation:
      'This teaching model uses whole credits. A real store should use integer minor currency units or a suitable decimal representation, account for tax, shipping, discounts, stock, and permissions, and revalidate prices on the server.',
    projectSteps: [
      'Build a product list with editable integer prices and selection checkboxes.',
      'Add a budget field and use complement lookup over selected products.',
      'Show the product names for a match and a helpful empty result when no pair exists.',
      'Test duplicate prices, a single product, zero-price products, and multiple valid pairs.',
    ],
    example: {
      python:
        'def product_pair(products, budget):\n    seen = {}\n    for product in products:\n        needed = budget - product["price"]\n        if needed in seen:\n            return [seen[needed], product["id"]]\n        if product["price"] not in seen:\n            seen[product["price"]] = product["id"]\n    return []',
      javascript:
        'function productPair(products, budget) {\n  const seen = new Map();\n  for (const product of products) {\n    const needed = budget - product.price;\n    if (seen.has(needed)) return [seen.get(needed), product.id];\n    if (!seen.has(product.price)) seen.set(product.price, product.id);\n  }\n  return [];\n}',
      cpp: 'vector<int> productPair(const vector<pair<int, int>>& products, int budget) {\n    unordered_map<int, int> seen; // price -> id\n    for (const auto& [id, price] : products) {\n        int needed = budget - price;\n        auto it = seen.find(needed);\n        if (it != seen.end()) return {it->second, id};\n        seen.emplace(price, id);\n    }\n    return {};\n}',
    },
  },
  {
    id: 'undo-redo',
    title: 'An editor that remembers',
    domain: 'Developer tools',
    technique: 'Stacks · Undo and redo',
    description:
      'A note editor remembers previous text states so a writer can undo a recent edit and redo it. New edits clear the redo history because they start a different future.',
    why: 'Undo reverses the most recent action first, exactly matching a stack’s last-in, first-out behavior. A second stack stores states that can be restored with redo.',
    mapping: [
      { concept: 'Push', application: 'Save the current text before applying a new edit.' },
      { concept: 'Pop', application: 'Restore the most recently saved previous text.' },
      { concept: 'Second stack', application: 'Store states removed by undo for later redo.' },
      { concept: 'Clear redo', application: 'Discard the old future after a new edit.' },
    ],
    complexity:
      'Stack push and pop are amortized O(1), but storing or copying an L-character snapshot costs O(L). Keeping H full snapshots can use O(HL) memory.',
    limitation:
      'This demo stores whole text snapshots. Production editors often store commands or compact changes, group typing into meaningful actions, cap history, and handle collaboration and cursor state separately.',
    projectSteps: [
      'Create a text field with current, undo, and redo state.',
      'Save the previous text before each committed edit and clear redo.',
      'Implement undo and redo by moving the current state between stacks.',
      'Disable unavailable actions and test editing after an undo.',
    ],
    example: {
      python:
        'def undo(current, history, future):\n    if not history:\n        return current\n    future.append(current)\n    return history.pop()\n\ndef redo(current, history, future):\n    if not future:\n        return current\n    history.append(current)\n    return future.pop()',
      javascript:
        'function undo(state) {\n  if (!state.history.length) return state;\n  const history = [...state.history];\n  const current = history.pop();\n  return {current, history, future: [...state.future, state.current]};\n}\n\nfunction edit(state, text) {\n  return {current: text, history: [...state.history, state.current], future: []};\n}',
      cpp: 'struct EditorState {\n    string current;\n    stack<string> history, future;\n    void edit(const string& next) {\n        history.push(current);\n        current = next;\n        while (!future.empty()) future.pop();\n    }\n    void undo() {\n        if (history.empty()) return;\n        future.push(current);\n        current = history.top();\n        history.pop();\n    }\n};',
    },
  },
  {
    id: 'task-queue',
    title: 'Background jobs, in order',
    domain: 'Backend development',
    technique: 'Queue · First in, first out',
    description:
      'A website queues image-resize jobs as users upload photos. A worker removes the oldest waiting job and processes it, leaving the request handler free to respond quickly.',
    why: 'A queue separates accepting work from performing it. First-in, first-out order gives earlier waiting jobs a turn before later ones in this single-worker teaching model.',
    mapping: [
      { concept: 'Enqueue', application: 'Add a newly received resize job to the waiting list.' },
      { concept: 'Dequeue', application: 'Take the oldest waiting job for processing.' },
      { concept: 'Queue length', application: 'Count jobs waiting for worker capacity.' },
    ],
    complexity:
      'A deque or a queue implemented with a head index can enqueue and dequeue in amortized O(1). Removing the first element of a JavaScript array with shift may take O(n).',
    limitation:
      'An in-memory queue loses work on restart. Production job systems need durable storage, acknowledgement, retries, idempotent jobs, failure handling, and observability. Parallel workers may complete jobs in a different order.',
    projectSteps: [
      'Let users enqueue named jobs and inspect their order.',
      'Add a process-next action that removes the oldest job.',
      'Track waiting and completed lists separately.',
      'Extend the model with a failed-job state and an explicit retry policy.',
    ],
    example: {
      python:
        'from collections import deque\n\njobs = deque()\njobs.append({"id": "photo-1", "task": "resize"})\njobs.append({"id": "photo-2", "task": "resize"})\nnext_job = jobs.popleft() if jobs else None',
      javascript:
        'class JobQueue {\n  items = [];\n  head = 0;\n  enqueue(job) { this.items.push(job); }\n  dequeue() {\n    if (this.head === this.items.length) return undefined;\n    return this.items[this.head++];\n  }\n}\n// A long-lived queue should periodically compact consumed slots.',
      cpp: 'queue<string> jobs;\njobs.push("photo-1: resize");\njobs.push("photo-2: resize");\nstring nextJob = jobs.empty() ? "" : jobs.front();\nif (!jobs.empty()) jobs.pop();',
    },
  },
  {
    id: 'rate-limiter',
    title: 'A rolling request limit',
    domain: 'API design',
    technique: 'Sliding window · Timestamp queue',
    description:
      'A single-process API accepts at most a small number of requests in the most recent time interval. Old accepted requests leave the window as time moves forward.',
    why: 'The transferable idea from sliding-window problems is to retain only the recent values relevant to the current answer. Here the window is based on timestamps rather than a fixed number of array positions.',
    mapping: [
      { concept: 'Window', application: 'Accepted request timestamps in (now − duration, now].' },
      { concept: 'Outgoing values', application: 'Requests whose timestamps have expired.' },
      {
        concept: 'Current count',
        application: 'How many accepted requests still consume the quota.',
      },
      {
        concept: 'Incoming request',
        application: 'Append its timestamp only if the quota permits it.',
      },
    ],
    complexity:
      'With an efficient deque, each accepted timestamp enters and leaves once, giving amortized O(1) work per request and O(limit) memory per key. Array filtering, as in this compact example, costs O(limit) per request.',
    limitation:
      'This is a single-process teaching model, not a distributed rate limiter. Multiple servers require shared state or coordinated limits, atomic checks, a clock policy, per-user keys, and abuse-resistant identity. Denied requests do not consume quota in this model.',
    projectSteps: [
      'Store accepted request timestamps and a controllable demo clock.',
      'Before every request, remove timestamps at or before now minus the window duration.',
      'Reject when the remaining count already reaches the limit; otherwise append now.',
      'Test requests exactly on the expiry boundary and rapid bursts.',
    ],
    example: {
      python:
        'def allow_request(timestamps, now, duration, limit):\n    recent = [t for t in timestamps if t > now - duration]\n    allowed = len(recent) < limit\n    if allowed:\n        recent.append(now)\n    return allowed, recent',
      javascript:
        'function allowRequest(timestamps, now, duration, limit) {\n  const recent = timestamps.filter(t => t > now - duration);\n  const allowed = recent.length < limit;\n  if (allowed) recent.push(now);\n  return {allowed, timestamps: recent};\n}',
      cpp: 'bool allowRequest(deque<int>& window, int now, int duration, int limit) {\n    while (!window.empty() && window.front() <= now - duration) {\n        window.pop_front();\n    }\n    if ((int)window.size() >= limit) return false;\n    window.push_back(now);\n    return true;\n}',
    },
  },
  {
    id: 'binary-search',
    title: 'Look up a sorted catalog',
    domain: 'Frontend web development',
    technique: 'Binary search · Sorted data',
    description:
      'An offline product viewer holds a small, already sorted array of unique numeric product IDs. It can locate a requested ID without scanning every record.',
    why: 'Sorted order tells the application which half of the candidate records cannot contain the requested ID. Each comparison reduces the remaining work.',
    mapping: [
      { concept: 'Sorted array', application: 'A local collection ordered by unique product ID.' },
      {
        concept: 'Middle comparison',
        application: 'Compare the requested ID with the center candidate.',
      },
      { concept: 'Search interval', application: 'The range of records that could still match.' },
    ],
    complexity:
      'Lookup takes O(log n) comparisons and O(1) auxiliary space. Sorting an unsorted collection first usually costs O(n log n), and inserting into the middle of an array may cost O(n).',
    limitation:
      'Do not sort the whole collection for every single lookup and assume the total cost is logarithmic. Real databases generally use suitable indexes such as B-trees; they do not literally binary-search an array containing all database records.',
    projectSteps: [
      'Display an ordered list of record IDs and a target field.',
      'Highlight low, middle, and high positions during a search.',
      'Show the matching record or a precise not-found state.',
      'Compare the number of inspected values with a linear scan.',
    ],
    example: {
      python:
        'def lookup(records, target):\n    low, high = 0, len(records) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        key = records[mid]["id"]\n        if key == target:\n            return records[mid]\n        if key < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return None',
      javascript:
        'function lookup(records, target) {\n  let low = 0, high = records.length - 1;\n  while (low <= high) {\n    const mid = Math.floor((low + high) / 2);\n    if (records[mid].id === target) return records[mid];\n    if (records[mid].id < target) low = mid + 1;\n    else high = mid - 1;\n  }\n  return null;\n}',
      cpp: 'int lookup(const vector<int>& ids, int target) {\n    int low = 0, high = (int)ids.size() - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        if (ids[mid] == target) return mid;\n        if (ids[mid] < target) low = mid + 1;\n        else high = mid - 1;\n    }\n    return -1;\n}',
    },
  },
  {
    id: 'autocomplete',
    title: 'Complete a search prefix',
    domain: 'Search interfaces',
    technique: 'Trie · Prefix lookup',
    description:
      'A search box suggests known words that begin with the letters the user has typed. A trie shares common prefixes between words and lets the lookup follow one character at a time.',
    why: 'Prefix matching is the structure a trie is designed to represent. Finding the node for a typed prefix avoids inspecting every character of every stored word before producing suggestions.',
    mapping: [
      { concept: 'Trie edge', application: 'One character in a searchable term.' },
      { concept: 'Shared path', application: 'The prefix shared by several suggestions.' },
      { concept: 'Terminal marker', application: 'This path forms a complete searchable word.' },
      { concept: 'Subtree traversal', application: 'Collect completions beneath the prefix node.' },
    ],
    complexity:
      'Building a trie takes time and space proportional to the total stored characters. Following a prefix of length p takes O(p) expected map lookups; collecting suggestions also costs time for the visited nodes and output.',
    limitation:
      'This model uses a small normalized dictionary. Production search needs ranking, result limits, language-aware normalization, typo tolerance, accessibility, and a strategy for updates. A trie alone does not provide relevance ranking.',
    projectSteps: [
      'Build a trie from a small list of searchable terms.',
      'Follow the user’s prefix to the matching node.',
      'Collect a bounded list of terminal words below it.',
      'Test empty prefixes, absent prefixes, and one word that is a prefix of another.',
    ],
    example: {
      python:
        'def build_trie(words):\n    root = {}\n    for word in words:\n        node = root\n        for char in word:\n            node = node.setdefault(char, {})\n        node["$"] = True\n    return root\n\ndef prefix_node(root, prefix):\n    node = root\n    for char in prefix:\n        if char not in node:\n            return None\n        node = node[char]\n    return node',
      javascript:
        'function buildTrie(words) {\n  const root = {children: new Map(), word: false};\n  for (const word of words) {\n    let node = root;\n    for (const char of word) {\n      if (!node.children.has(char)) {\n        node.children.set(char, {children: new Map(), word: false});\n      }\n      node = node.children.get(char);\n    }\n    node.word = true;\n  }\n  return root;\n}',
      cpp: 'struct TrieNode {\n    unordered_map<char, TrieNode*> children;\n    bool isWord = false;\n};\nvoid insert(TrieNode* root, const string& word) {\n    TrieNode* node = root;\n    for (char c : word) {\n        if (!node->children.count(c)) node->children[c] = new TrieNode();\n        node = node->children[c];\n    }\n    node->isWord = true;\n}',
    },
  },
  {
    id: 'session-lookup',
    title: 'Find a session by its key',
    domain: 'Backend systems',
    technique: 'Hash map · Keyed lookup',
    description:
      'A teaching server stores a small map from opaque session identifiers to session records. A request supplies an identifier, and the server retrieves the associated record and checks expiry.',
    why: 'A keyed lookup retrieves the corresponding record without scanning every active session. It illustrates the same map operation used in many caches and application registries.',
    mapping: [
      { concept: 'Key', application: 'An opaque session identifier used only in this demo.' },
      { concept: 'Value', application: 'The session record, including user ID and expiry.' },
      {
        concept: 'Lookup miss',
        application: 'The supplied identifier does not identify an active session.',
      },
      {
        concept: 'Expiry check',
        application: 'A found record may still be invalid because it has expired.',
      },
    ],
    complexity:
      'Hash-map lookup is expected O(1) with O(s) storage for s records. The surrounding authentication checks and persistence introduce additional costs.',
    limitation:
      'A map lookup is not an authentication system. Real session systems need cryptographically random tokens, secure cookies, server-side authorization, expiry and revocation, protected storage, and a shared persistence strategy. Demo identifiers are not secrets or real accounts.',
    projectSteps: [
      'Create a map of clearly fictional session records.',
      'Let learners look up a sample key and inspect a found or missing state.',
      'Check expiration after lookup and reject expired records.',
      'Document which security responsibilities this data-structure demonstration omits.',
    ],
    example: {
      python:
        'def active_session(sessions, key, now):\n    session = sessions.get(key)\n    if session is None or session["expires_at"] <= now:\n        return None\n    return session',
      javascript:
        'function activeSession(sessions, key, now) {\n  const session = sessions.get(key);\n  if (!session || session.expiresAt <= now) return null;\n  return session;\n}',
      cpp: 'struct Session { string userId; long long expiresAt; };\nconst Session* activeSession(const unordered_map<string, Session>& sessions, const string& key, long long now) {\n    auto it = sessions.find(key);\n    if (it == sessions.end() || it->second.expiresAt <= now) return nullptr;\n    return &it->second;\n}',
    },
  },
  {
    id: 'priority-scheduler',
    title: 'Give urgent jobs a turn',
    domain: 'Task scheduling',
    technique: 'Heap · Priority queue',
    description:
      'A job scheduler chooses the waiting job with the smallest numeric priority, where a lower number means more urgent. An insertion sequence breaks ties so equally urgent jobs are selected in arrival order.',
    why: 'A heap keeps the most urgent waiting job at its root without requiring a fully sorted list after every insertion.',
    mapping: [
      { concept: 'Heap key', application: 'A pair of priority and insertion sequence.' },
      { concept: 'Insert', application: 'Add a new waiting job and restore heap order.' },
      {
        concept: 'Extract minimum',
        application: 'Select the most urgent job, then repair the heap.',
      },
    ],
    complexity:
      'A binary heap supports insert and extract-min in O(log n), peeking at the next job in O(1), and O(n) storage. A full-array sort on every action has different costs.',
    limitation:
      'This simplified scheduler has one worker and no preemption. Real systems need fairness, cancellation, retry policies, concurrency control, persistence, and protections against low-priority starvation.',
    projectSteps: [
      'Let learners add jobs with an explicit priority.',
      'Implement a binary min-heap ordered by priority and arrival sequence.',
      'Display the next job and allow processing one job at a time.',
      'Test equal priorities, empty queues, and arrivals more urgent than existing jobs.',
    ],
    example: {
      python:
        'import heapq\n\nwaiting = []\nheapq.heappush(waiting, (2, 0, "thumbnail"))\nheapq.heappush(waiting, (1, 1, "receipt"))\npriority, sequence, job = heapq.heappop(waiting)\nprint(job)  # receipt',
      javascript:
        'function pushJob(heap, job) {\n  heap.push(job);\n  let i = heap.length - 1;\n  const earlier = (a, b) => a.priority < b.priority ||\n    (a.priority === b.priority && a.sequence < b.sequence);\n  while (i > 0) {\n    const parent = Math.floor((i - 1) / 2);\n    if (!earlier(heap[i], heap[parent])) break;\n    [heap[i], heap[parent]] = [heap[parent], heap[i]];\n    i = parent;\n  }\n}',
      cpp: 'struct Job { int priority, seq; string name; };\nauto cmp = [](const Job& a, const Job& b) {\n    return tie(a.priority, a.seq) > tie(b.priority, b.seq);\n};\npriority_queue<Job, vector<Job>, decltype(cmp)> pq(cmp);\npq.push({2, 0, "thumbnail"});\npq.push({1, 1, "receipt"});\n// pq.top().name == "receipt"',
    },
  },
  {
    id: 'shortest-path',
    title: 'Find the fewest connections',
    domain: 'Navigation and networks',
    technique: 'BFS · Unweighted shortest path',
    description:
      'A campus map represents locations as nodes and walkways as edges. When every edge has the same cost, breadth-first search finds a route with the fewest edges between two locations.',
    why: 'A queue explores all locations one step away before those two steps away. The first discovery of a node therefore uses the fewest edges from the starting node.',
    mapping: [
      { concept: 'Graph node', application: 'A campus location.' },
      { concept: 'Graph edge', application: 'A direct connection between two locations.' },
      { concept: 'BFS queue', application: 'Locations waiting to have their neighbors explored.' },
      {
        concept: 'Parent pointer',
        application: 'The preceding location used to reconstruct the route.',
      },
    ],
    complexity:
      'With adjacency lists and an efficient queue, BFS takes O(V + E) time and O(V) auxiliary space for visited state, parents, and the queue.',
    limitation:
      'Fewest edges is not necessarily shortest distance or travel time. Weighted routes require an appropriate weighted-path algorithm, and real navigation must account for restrictions, changing conditions, and geographic data.',
    projectSteps: [
      'Create a small graph with labeled nodes and selectable endpoints.',
      'Use a queue and mark nodes visited when they are enqueued.',
      'Store each discovered node’s parent and reconstruct the path.',
      'Test disconnected nodes, cycles, and identical start and destination.',
    ],
    example: {
      python:
        'from collections import deque\n\ndef shortest_path(graph, start, goal):\n    queue = deque([start])\n    parent = {start: None}\n    while queue:\n        node = queue.popleft()\n        if node == goal:\n            path = []\n            while node is not None:\n                path.append(node)\n                node = parent[node]\n            return path[::-1]\n        for neighbor in graph.get(node, []):\n            if neighbor not in parent:\n                parent[neighbor] = node\n                queue.append(neighbor)\n    return []',
      javascript:
        'function shortestPath(graph, start, goal) {\n  const queue = [start], parent = new Map([[start, null]]);\n  for (let head = 0; head < queue.length; head++) {\n    const node = queue[head];\n    if (node === goal) {\n      const path = [];\n      for (let at = goal; at !== null; at = parent.get(at)) path.push(at);\n      return path.reverse();\n    }\n    for (const next of graph[node] ?? []) {\n      if (!parent.has(next)) { parent.set(next, node); queue.push(next); }\n    }\n  }\n  return [];\n}',
      cpp: 'vector<int> shortestPath(const vector<vector<int>>& graph, int start, int goal) {\n    vector<int> parent(graph.size(), -2);\n    queue<int> q;\n    q.push(start);\n    parent[start] = -1;\n    while (!q.empty()) {\n        int node = q.front(); q.pop();\n        if (node == goal) {\n            vector<int> path;\n            for (int at = goal; at != -1; at = parent[at]) path.push_back(at);\n            reverse(path.begin(), path.end());\n            return path;\n        }\n        for (int next : graph[node]) {\n            if (parent[next] == -2) { parent[next] = node; q.push(next); }\n        }\n    }\n    return {};\n}',
    },
  },
  {
    id: 'edit-distance',
    title: 'Measure small text changes',
    domain: 'Search and developer tools',
    technique: 'Dynamic programming · Edit distance',
    description:
      'A text tool measures the fewest single-character insertions, deletions, and substitutions required to transform one word into another. Each operation costs one in this model.',
    why: 'Many candidate edit sequences share the same prefix subproblems. A dynamic-programming table solves each prefix pair once and reuses the result.',
    mapping: [
      {
        concept: 'DP state dp[i][j]',
        application:
          'Minimum edits between the first i source characters and first j target characters.',
      },
      {
        concept: 'Base row and column',
        application: 'Insert or delete every character when the other prefix is empty.',
      },
      {
        concept: 'Transition',
        application: 'Choose the cheapest insertion, deletion, or substitution.',
      },
    ],
    complexity:
      'For lengths m and n, the full table takes O(mn) time and O(mn) memory. If only the distance is needed, keeping two rows reduces auxiliary space to O(n) for n target characters, or O(min(m, n)) if the shorter string is used for the columns.',
    limitation:
      'Raw edit distance does not measure meaning and is not a complete spelling or search-ranking system. Unicode grapheme clusters, transpositions, language-specific costs, and large inputs need additional design.',
    projectSteps: [
      'Accept two short words and display a prefix-distance table.',
      'Initialize the first row and column with their prefix lengths.',
      'Fill cells from neighboring states and highlight the final distance.',
      'Test identical words, empty strings, and one insertion, deletion, or substitution.',
    ],
    example: {
      python:
        'def edit_distance(a, b):\n    previous = list(range(len(b) + 1))\n    for i, left in enumerate(a, 1):\n        current = [i]\n        for j, right in enumerate(b, 1):\n            current.append(min(current[j - 1] + 1,\n                               previous[j] + 1,\n                               previous[j - 1] + (left != right)))\n        previous = current\n    return previous[-1]',
      javascript:
        'function editDistance(a, b) {\n  let previous = Array.from({length: b.length + 1}, (_, j) => j);\n  for (let i = 1; i <= a.length; i++) {\n    const current = [i];\n    for (let j = 1; j <= b.length; j++) {\n      current[j] = Math.min(current[j - 1] + 1, previous[j] + 1,\n        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));\n    }\n    previous = current;\n  }\n  return previous[b.length];\n}',
      cpp: 'int editDistance(const string& a, const string& b) {\n    vector<int> prev(b.size() + 1);\n    iota(prev.begin(), prev.end(), 0);\n    for (int i = 1; i <= (int)a.size(); i++) {\n        vector<int> cur(b.size() + 1);\n        cur[0] = i;\n        for (int j = 1; j <= (int)b.size(); j++) {\n            int cost = (a[i - 1] != b[j - 1]);\n            cur[j] = min({cur[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost});\n        }\n        prev = move(cur);\n    }\n    return prev.back();\n}',
    },
  },
  {
    id: 'network-connectivity',
    title: 'Connect a station network',
    domain: 'Network engineering',
    technique: 'Union-Find · Connectivity',
    description:
      'Add links between stations and watch separate networks merge. A second link inside a connected group leaves its group count unchanged.',
    why: 'During incremental network construction, a disjoint-set forest tracks reachability without searching the whole network after each new cable.',
    mapping: [
      { concept: 'Element', application: 'One station in the network' },
      { concept: 'Representative', application: 'The root identifying the current network' },
      { concept: 'Union', application: 'Join two previously separate networks with one cable' },
    ],
    complexity:
      'Union by size bounds tree height by O(log n). Finding endpoints and merging their groups takes O(log n) time per connection and O(n) storage.',
    limitation:
      'A disjoint-set structure supports adding links. Deleting a cable can split a network, which requires rebuilding components or a dynamic connectivity algorithm. The model also omits link capacity and routing costs.',
    projectSteps: [
      'Assign each station its own representative.',
      'Find the representative of both cable endpoints.',
      'Join roots of distinct groups and update component sizes.',
      'Test duplicate links, self-links and a connection across two networks.',
    ],
    example: {
      python:
        'def root(parent, i):\n    while parent[i] != i:\n        i = parent[i]\n    return i\n\ndef join(parent, size, a, b):\n    a, b = root(parent,a), root(parent,b)\n    if a == b: return False\n    if size[a] < size[b]: a, b = b, a\n    parent[b] = a\n    size[a] += size[b]\n    return True',
      javascript:
        'function join(parent, size, a, b) {\n  while(parent[a] !== a) a = parent[a];\n  while(parent[b] !== b) b = parent[b];\n  if(a === b) return false;\n  if(size[a] < size[b]) [a,b] = [b,a];\n  parent[b] = a; size[a] += size[b];\n  return true;\n}',
      cpp: 'int findRoot(vector<int>& parent, int i) {\n    return parent[i] == i ? i : parent[i] = findRoot(parent, parent[i]);\n}\nbool unite(vector<int>& parent, vector<int>& sz, int a, int b) {\n    a = findRoot(parent, a); b = findRoot(parent, b);\n    if (a == b) return false;\n    if (sz[a] < sz[b]) swap(a, b);\n    parent[b] = a;\n    sz[a] += sz[b];\n    return true;\n}',
    },
  },
  {
    id: 'lru-cache',
    title: 'Keep hot pages one hop away',
    domain: 'Web infrastructure',
    technique: 'Hash map + Doubly linked list · LRU cache',
    description:
      'An edge cache holds only K web pages in fast memory. Every lookup needs O(1) access, and every insert past capacity must evict the page untouched for the longest time.',
    why: 'A hash map gives O(1) lookup by key without recency order; a doubly linked list maintains recency order without O(1) lookup. Pairing map entries directly with list nodes gives O(1) get, put, and eviction.',
    mapping: [
      { concept: 'Hash map', application: 'Maps URL key directly to its list node in O(1).' },
      {
        concept: 'Doubly linked list',
        application: 'Moves touched items to MRU front and pops LRU tail.',
      },
      {
        concept: 'Capacity guard',
        application: 'Evicts tail key from both map and list on overflow.',
      },
    ],
    complexity:
      'Both get(key) and put(key, value) take O(1) expected time and O(K) memory for cache capacity K.',
    limitation:
      'Real CDNs combine recency with frequency estimates (TinyLFU), shard across cores with locking, and obey HTTP Cache-Control TTL headers rather than strict global LRU.',
    projectSteps: [
      'Maintain dummy head and tail sentinels for an eviction doubly linked list.',
      'Promote any hit node directly behind head.',
      'Evict tail->prev when inserting a new key at full capacity.',
      'Test capacity=2 wrap-around hits before updates and repeated accesses.',
    ],
    example: {
      python:
        'from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, cap):\n        self.cap = cap\n        self.cache = OrderedDict()\n\n    def get(self, key):\n        if key not in self.cache: return -1\n        self.cache.move_to_end(key)\n        return self.cache[key]',
      javascript:
        'class LRUCache {\n  constructor(cap) { this.cap = cap; this.map = new Map(); }\n  get(key) {\n    if (!this.map.has(key)) return -1;\n    const val = this.map.get(key);\n    this.map.delete(key);\n    this.map.set(key, val);\n    return val;\n  }\n}',
      cpp: 'class LRUCache {\n    int cap;\n    list<pair<string, string>> lru;\n    unordered_map<string, list<pair<string, string>>::iterator> pos;\npublic:\n    LRUCache(int c) : cap(c) {}\n    string get(const string& key) {\n        auto it = pos.find(key);\n        if (it == pos.end()) return "";\n        lru.splice(lru.begin(), lru, it->second);\n        return it->second->second;\n    }\n};',
    },
  },
  {
    id: 'sensor-analytics',
    title: 'Track live stream latency peaks',
    domain: 'Observability & IoT',
    technique: 'Monotonic deque · Sliding window maximum',
    description:
      'A monitoring collector reports peak request latency inside the latest W samples as new measurements arrive continuously.',
    why: 'A monotonic decreasing deque discards older readings that are smaller than the incoming reading, because a newer larger sample guarantees they can never become the window maximum again.',
    mapping: [
      { concept: 'Deque front', application: 'Index of the current peak latency inside window W.' },
      {
        concept: 'Front pop',
        application: 'Discard peaks that have aged outside the W-sample window.',
      },
      { concept: 'Back pop', application: 'Drop dominated smaller readings that arrived earlier.' },
    ],
    complexity:
      'Each sample is pushed once and popped at most once, giving amortized O(1) per sample and O(n) total over n samples using O(W) space.',
    limitation:
      'Fixed sample windows differ from wall-clock tumbling windows when arrival jitter occurs; quantile metrics (p95/p99) require sketch structures like DDSketch or HdrHistogram.',
    projectSteps: [
      'Store array indices rather than raw values in a double-ended queue.',
      'Pop expired indices from the front before reading the maximum.',
      'Pop smaller trailing values from the back to preserve decreasing order.',
      'Verify monotonic strictly increasing and decreasing telemetry bursts.',
    ],
    example: {
      python:
        'from collections import deque\n\ndef rolling_peaks(nums, k):\n    dq, out = deque(), []\n    for i, x in enumerate(nums):\n        while dq and dq[0] <= i - k: dq.popleft()\n        while dq and nums[dq[-1]] <= x: dq.pop()\n        dq.append(i)\n        if i >= k - 1: out.append(nums[dq[0]])\n    return out',
      javascript:
        'function rollingPeaks(nums, k) {\n  const dq = [], out = [];\n  for (let i = 0; i < nums.length; i++) {\n    while (dq.length && dq[0] <= i - k) dq.shift();\n    while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();\n    dq.push(i);\n    if (i >= k - 1) out.push(nums[dq[0]]);\n  }\n  return out;\n}',
      cpp: 'vector<int> rollingPeaks(const vector<int>& nums, int k) {\n    deque<int> dq;\n    vector<int> out;\n    for (int i = 0; i < (int)nums.size(); ++i) {\n        while (!dq.empty() && dq.front() <= i - k) dq.pop_front();\n        while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();\n        dq.push_back(i);\n        if (i >= k - 1) out.push_back(nums[dq.front()]);\n    }\n    return out;\n}',
    },
  },
  {
    id: 'resource-allocation',
    title: 'Pack compute jobs inside a RAM cap',
    domain: 'Cloud capacity planning',
    technique: 'Dynamic programming · 0/1 Knapsack',
    description:
      'A batch orchestrator selects independent jobs to run on a fixed-memory host so total priority impact is maximized without exceeding available RAM.',
    why: 'Greedy ranking by value density fails when a single big job pairs poorly with leftovers. Solving smaller memory budgets once via 0/1 Knapsack guarantees global optimality.',
    mapping: [
      {
        concept: 'DP state dp[w]',
        application: 'Best total job impact achievable within w GB RAM.',
      },
      {
        concept: 'Reverse transition',
        application: 'Prevents reusing the same non-splittable job twice.',
      },
      {
        concept: 'Backtrack trace',
        application: 'Recovers which concrete jobs compose the optimal plan.',
      },
    ],
    complexity:
      'O(n * W) time for n candidate jobs and capacity W; O(W) memory for value optimization or O(n * W) when reconstructing chosen jobs.',
    limitation:
      'Integer DP assumes discrete resource units and independent jobs without CPU+RAM multi-dimensional constraints or preemption deadlines.',
    projectSteps: [
      'Model each job with integer RAM cost and business impact.',
      'Iterate candidate capacities descending in 1D DP for O(W) space.',
      'Reconstruct chosen job IDs using the full table.',
      'Compare DP optimum directly against a greedy value-per-GB heuristic.',
    ],
    example: {
      python:
        'def best_plan(jobs, cap):\n    dp = [0] * (cap + 1)\n    for ram, score in jobs:\n        for w in range(cap, ram - 1, -1):\n            dp[w] = max(dp[w], dp[w - ram] + score)\n    return dp[cap]',
      javascript:
        'function bestPlan(jobs, cap) {\n  const dp = Array(cap + 1).fill(0);\n  for (const [ram, score] of jobs) {\n    for (let w = cap; w >= ram; w--) dp[w] = Math.max(dp[w], dp[w - ram] + score);\n  }\n  return dp[cap];\n}',
      cpp: 'int bestPlan(const vector<pair<int, int>>& jobs, int cap) {\n    vector<int> dp(cap + 1, 0);\n    for (auto [ram, score] : jobs) {\n        for (int w = cap; w >= ram; --w) {\n            dp[w] = max(dp[w], dp[w - ram] + score);\n        }\n    }\n    return dp[cap];\n}',
    },
  },
  {
    id: 'range-dashboard',
    title: 'Query traffic spikes across time windows',
    domain: 'Real-time analytics',
    technique: 'Segment tree · Range max query & point update',
    description:
      'A metrics dashboard queries peak traffic across any minute range [L, R] while individual minute buckets continue receiving live updates.',
    why: 'Recomputing max across a large interval takes O(n) per query, whereas a binary segment tree merges pre-aggregated sub-intervals in O(log n) nodes.',
    mapping: [
      { concept: 'Leaf node', application: 'Traffic counter for a single time bucket.' },
      { concept: 'Internal node', application: 'Maximum across its left and right time halves.' },
      {
        concept: 'Partial split',
        application: 'Descends only into overlapping halves during queries.',
      },
    ],
    complexity:
      'O(n) build time, O(log n) point update and O(log n) range query, using 4n array memory.',
    limitation:
      'Distributed time-series databases (Prometheus, ClickHouse) combine roll-up buckets and block min/max indexes across disk chunks rather than a single in-memory array.',
    projectSteps: [
      'Build a recursive segment tree storing interval maxima.',
      'Propagate single-bucket traffic spikes upward to parent nodes.',
      'Highlight covered vs partial tree intervals for arbitrary [L, R].',
      'Compare O(log n) tree visits against a full range scan.',
    ],
    example: {
      python:
        'def query(tree, node, l, r, ql, qr):\n    if qr < l or r < ql: return float("-inf")\n    if ql <= l and r <= qr: return tree[node]\n    mid = (l + r) // 2\n    return max(query(tree, node*2, l, mid, ql, qr),\n               query(tree, node*2+1, mid+1, r, ql, qr))',
      javascript:
        'function query(tree, node, l, r, ql, qr) {\n  if (qr < l || r < ql) return -Infinity;\n  if (ql <= l && r <= qr) return tree[node];\n  const mid = (l + r) >> 1;\n  return Math.max(query(tree, node*2, l, mid, ql, qr), query(tree, node*2+1, mid+1, r, ql, qr));\n}',
      cpp: 'int query(const vector<int>& tree, int node, int l, int r, int ql, int qr) {\n    if (qr < l || r < ql) return INT_MIN;\n    if (ql <= l && r <= qr) return tree[node];\n    int mid = l + (r - l) / 2;\n    return max(query(tree, node * 2, l, mid, ql, qr),\n               query(tree, node * 2 + 1, mid + 1, r, ql, qr));\n}',
    },
  },
  {
    id: 'file-traversal',
    title: 'Catch circular package imports',
    domain: 'Build systems & compilers',
    technique: 'DFS & 3-color cycle detection · Directed graph',
    description:
      'A build tool inspects directed module dependencies to plan compilation order and halt immediately if packages form a dependency cycle.',
    why: 'Marking active recursion nodes as visiting distinguishes genuine back-edges (cycles) from harmless diamond dependencies already finished earlier.',
    mapping: [
      {
        concept: 'Visiting (active stack)',
        application: 'Packages currently waiting on transitive dependencies.',
      },
      {
        concept: 'Done (post-order)',
        application: 'Packages whose sub-dependencies built cleanly.',
      },
      { concept: 'Back edge', application: 'Edge into an active package exposing a build cycle.' },
    ],
    complexity:
      'O(V + E) time visiting every package and import edge once, using O(V) recursion and state arrays.',
    limitation:
      'Real build tools (Bazel, Cargo, Turborepo) layer content hashing, file watchers, and parallel worker pools on top of topological dependency graphs.',
    projectSteps: [
      'Assign three states (unvisited, visiting, done) to each module.',
      'Abort with the exact cycle path if DFS meets a visiting node.',
      'Reverse post-order sequence to obtain a valid build plan when acyclic.',
      'Test diamond graphs (valid DAG) vs direct mutual cycles.',
    ],
    example: {
      python:
        'def has_cycle(graph):\n    state = {}  # 1 = visiting, 2 = done\n    def dfs(u):\n        state[u] = 1\n        for v in graph.get(u, []):\n            if state.get(v) == 1 or (v not in state and dfs(v)):\n                return True\n        state[u] = 2\n        return False\n    return any(u not in state and dfs(u) for u in graph)',
      javascript:
        'function hasCycle(graph) {\n  const state = new Map();\n  const dfs = (u) => {\n    state.set(u, 1);\n    for (const v of graph[u] ?? []) {\n      if (state.get(v) === 1 || (!state.has(v) && dfs(v))) return true;\n    }\n    state.set(u, 2);\n    return false;\n  };\n  return Object.keys(graph).some((u) => !state.has(u) && dfs(u));\n}',
      cpp: 'bool hasCycle(const unordered_map<string, vector<string>>& graph) {\n    unordered_map<string, int> state;\n    auto dfs = [&](auto&& self, const string& u) -> bool {\n        state[u] = 1;\n        auto it = graph.find(u);\n        if (it != graph.end()) {\n            for (const auto& v : it->second) {\n                if (state[v] == 1 || (state[v] == 0 && self(self, v))) return true;\n            }\n        }\n        state[u] = 2;\n        return false;\n    };\n    for (const auto& [u, _] : graph) if (state[u] == 0 && dfs(dfs, u)) return true;\n    return false;\n}',
    },
  },
];
