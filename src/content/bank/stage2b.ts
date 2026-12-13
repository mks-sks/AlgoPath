import type { Problem } from '@/lib/types';
import { fnProblem } from './builder';

export const stage2bProblems: Problem[] = [
  // ======================== LINKED LISTS (6 + 1 legacy = 7) ========================
  fnProblem({
    id: 'll-middle-node',
    title: 'Middle Linked List Node Value',
    topicId: 'linked-lists',
    difficulty: 'Easy',
    description:
      'Given the head of a singly linked list, return the node starting at the middle (for even length return the second middle node).',
    input: 'ListNode head.',
    output: 'Tail list starting from the middle node.',
    constraints: ['0 <= length <= 10^4'],
    examples: [
      {
        input: '{"head":[1,2,3,4,5]}',
        output: '[3,4,5]',
        explanation: 'Slow pointer lands at 3 when fast reaches tail.',
      },
      {
        input: '{"head":[1,2,3,4]}',
        output: '[3,4]',
        explanation: 'Second middle of even list is 3.',
      },
    ],
    edgeCases: ['Empty list returns []', 'Single-node list returns [x]'],
    signature: {
      method: 'middleNode',
      params: [{ name: 'head', type: 'ListNode' }],
      returnType: 'ListNode',
    },
    prerequisites: ['linked-lists'],
    hints: [
      'Advance slow by 1 step and fast by 2 steps.',
      'Stop when fast == null or fast.next == null.',
    ],
    pattern: 'Fast & Slow Pointers',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Single pass without counting list length first.',
    },
    solution: {
      python:
        'class Solution:\n    def middleNode(self, head: Optional[ListNode]) -> Optional[ListNode]:\n        slow = fast = head\n        while fast and fast.next:\n            slow = slow.next\n            fast = fast.next.next\n        return slow',
      javascript:
        'function middleNode(head) {\n  let slow = head, fast = head;\n  while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }\n  return slow;\n}',
      cpp: 'class Solution {\npublic:\n    ListNode* middleNode(ListNode* head) {\n        ListNode* slow = head; ListNode* fast = head;\n        while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }\n        return slow;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'll-remove-val',
    title: 'Delete All Nodes Matching Key',
    topicId: 'linked-lists',
    difficulty: 'Easy',
    description:
      'Remove all nodes from linked list head whose val equals target and return the new head.',
    input: 'ListNode head and integer target.',
    output: 'Filtered linked list.',
    constraints: ['0 <= length <= 10^4'],
    examples: [
      {
        input: '{"head":[1,2,6,3,4,5,6],"target":6}',
        output: '[1,2,3,4,5]',
        explanation: 'Both 6 nodes unlinked.',
      },
      {
        input: '{"head":[7,7,7],"target":7}',
        output: '[]',
        explanation: 'Head itself removed via dummy node.',
      },
    ],
    edgeCases: ['Empty list', 'Removing head node(s)', 'Consecutive matching values'],
    signature: {
      method: 'removeElements',
      params: [
        { name: 'head', type: 'ListNode' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'ListNode',
    },
    prerequisites: ['linked-lists'],
    hints: [
      'Use a sentinel dummy node pointing to head so head deletions require no special branch.',
    ],
    pattern: 'Sentinel Dummy Head',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Unlinks matching nodes in one scan.' },
    solution: {
      python:
        'class Solution:\n    def removeElements(self, head: Optional[ListNode], target: int) -> Optional[ListNode]:\n        dummy = ListNode(0, head)\n        cur = dummy\n        while cur.next:\n            if cur.next.val == target: cur.next = cur.next.next\n            else: cur = cur.next\n        return dummy.next',
      javascript:
        'function removeElements(head, target) {\n  const dummy = new ListNode(0, head);\n  let cur = dummy;\n  while (cur.next) {\n    if (cur.next.val === target) cur.next = cur.next.next;\n    else cur = cur.next;\n  }\n  return dummy.next;\n}',
      cpp: 'class Solution {\npublic:\n    ListNode* removeElements(ListNode* head, int target) {\n        ListNode dummy(0, head);\n        ListNode* cur = &dummy;\n        while (cur->next) {\n            if (cur->next->val == target) cur->next = cur->next->next;\n            else cur = cur->next;\n        }\n        return dummy.next;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'll-merge-two-sorted',
    title: 'Merge Two Sorted Lists',
    topicId: 'linked-lists',
    difficulty: 'Easy',
    description:
      'Merge two sorted linked lists l1 and l2 by splicing nodes together in ascending order.',
    input: 'Sorted ListNodes l1 and l2.',
    output: 'Merged sorted linked list.',
    constraints: ['0 <= len(l1), len(l2) <= 5000'],
    examples: [
      {
        input: '{"l1":[1,2,4],"l2":[1,3,4]}',
        output: '[1,1,2,3,4,4]',
        explanation: 'Alternates smaller front node.',
      },
      {
        input: '{"l1":[],"l2":[0]}',
        output: '[0]',
        explanation: 'Empty list attaches remainder cleanly.',
      },
    ],
    edgeCases: ['One or both lists empty', 'Negative values', 'Unequal list lengths'],
    signature: {
      method: 'mergeTwoLists',
      params: [
        { name: 'l1', type: 'ListNode' },
        { name: 'l2', type: 'ListNode' },
      ],
      returnType: 'ListNode',
    },
    prerequisites: ['linked-lists'],
    hints: [
      'Maintain a tail pointer attached to a dummy head.',
      'Append whichever remainder list is non-null once either runs out.',
    ],
    pattern: 'Sorted Splice With Dummy Tail',
    complexity: {
      time: 'O(n + m)',
      space: 'O(1)',
      explanation: 'Reuses existing nodes iteratively.',
    },
    solution: {
      python:
        'class Solution:\n    def mergeTwoLists(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:\n        dummy = ListNode()\n        tail = dummy\n        while l1 and l2:\n            if l1.val <= l2.val: tail.next = l1; l1 = l1.next\n            else: tail.next = l2; l2 = l2.next\n            tail = tail.next\n        tail.next = l1 or l2\n        return dummy.next',
      javascript:
        'function mergeTwoLists(l1, l2) {\n  const dummy = new ListNode();\n  let tail = dummy;\n  while (l1 && l2) {\n    if (l1.val <= l2.val) { tail.next = l1; l1 = l1.next; }\n    else { tail.next = l2; l2 = l2.next; }\n    tail = tail.next;\n  }\n  tail.next = l1 || l2;\n  return dummy.next;\n}',
      cpp: 'class Solution {\npublic:\n    ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {\n        ListNode dummy(0);\n        ListNode* tail = &dummy;\n        while (l1 && l2) {\n            if (l1->val <= l2->val) { tail->next = l1; l1 = l1->next; }\n            else { tail->next = l2; l2 = l2->next; }\n            tail = tail->next;\n        }\n        tail->next = l1 ? l1 : l2;\n        return dummy.next;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'll-remove-nth-end',
    title: 'Remove Nth Node From End',
    topicId: 'linked-lists',
    difficulty: 'Medium',
    description:
      'Remove the n-th node from the end of a linked list in a single pass and return its head.',
    input: 'ListNode head and positive integer n (1 <= n <= length).',
    output: 'Updated linked list.',
    constraints: ['1 <= length <= 10^4', '1 <= n <= length'],
    examples: [
      { input: '{"head":[1,2,3,4,5],"n":2}', output: '[1,2,3,5]', explanation: 'Node 4 removed.' },
      {
        input: '{"head":[1],"n":1}',
        output: '[]',
        explanation: 'Removing sole node yields empty list.',
      },
    ],
    edgeCases: ['Removing the head node when n == length'],
    signature: {
      method: 'removeNthFromEnd',
      params: [
        { name: 'head', type: 'ListNode' },
        { name: 'n', type: 'int' },
      ],
      returnType: 'ListNode',
    },
    prerequisites: ['linked-lists'],
    hints: [
      'Advance fast n + 1 steps ahead of slow (both starting at dummy).',
      'Advance both until fast hits null, then unlink slow.next.',
    ],
    pattern: 'Fixed-Gap Two Pointers',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'One pass via gap of n nodes.' },
    solution: {
      python:
        'class Solution:\n    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:\n        dummy = ListNode(0, head)\n        slow = fast = dummy\n        for _ in range(n + 1): fast = fast.next\n        while fast: slow = slow.next; fast = fast.next\n        slow.next = slow.next.next\n        return dummy.next',
      javascript:
        'function removeNthFromEnd(head, n) {\n  const dummy = new ListNode(0, head);\n  let slow = dummy, fast = dummy;\n  for (let i = 0; i <= n; i++) fast = fast.next;\n  while (fast) { slow = slow.next; fast = fast.next; }\n  slow.next = slow.next.next;\n  return dummy.next;\n}',
      cpp: 'class Solution {\npublic:\n    ListNode* removeNthFromEnd(ListNode* head, int n) {\n        ListNode dummy(0, head);\n        ListNode* slow = &dummy; ListNode* fast = &dummy;\n        for (int i = 0; i <= n; i++) fast = fast->next;\n        while (fast) { slow = slow->next; fast = fast->next; }\n        slow->next = slow->next->next;\n        return dummy.next;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'll-palindrome-list',
    title: 'Palindrome Linked List Check',
    topicId: 'linked-lists',
    difficulty: 'Medium',
    description:
      'Return true if the values in singly linked list head form a palindrome in O(n) time and O(1) space.',
    input: 'ListNode head.',
    output: 'Boolean palindrome check.',
    constraints: ['0 <= length <= 10^4'],
    examples: [
      {
        input: '{"head":[1,2,2,1]}',
        output: 'true',
        explanation: 'Reads [1,2] == reversed [1,2].',
      },
      { input: '{"head":[1,2]}', output: 'false', explanation: '1 != 2.' },
    ],
    edgeCases: ['Odd length center element', 'Single node or empty list is palindrome'],
    signature: {
      method: 'isPalindromeList',
      params: [{ name: 'head', type: 'ListNode' }],
      returnType: 'bool',
    },
    prerequisites: ['linked-lists'],
    hints: [
      'Find middle with slow/fast.',
      'Reverse second half in place and compare against first half.',
    ],
    pattern: 'Split + In-Place Second Half Reversal',
    complexity: { time: 'O(n)', space: 'O(1)', explanation: 'Constant pointer storage.' },
    solution: {
      python:
        'class Solution:\n    def isPalindromeList(self, head: Optional[ListNode]) -> bool:\n        slow = fast = head\n        while fast and fast.next: slow = slow.next; fast = fast.next.next\n        prev = None\n        while slow:\n            nxt = slow.next; slow.next = prev; prev = slow; slow = nxt\n        while prev:\n            if prev.val != head.val: return False\n            prev = prev.next; head = head.next\n        return True',
      javascript:
        'function isPalindromeList(head) {\n  let slow = head, fast = head;\n  while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }\n  let prev = null;\n  while (slow) { const n = slow.next; slow.next = prev; prev = slow; slow = n; }\n  while (prev) { if (prev.val !== head.val) return false; prev = prev.next; head = head.next; }\n  return true;\n}',
      cpp: 'class Solution {\npublic:\n    bool isPalindromeList(ListNode* head) {\n        ListNode* slow = head; ListNode* fast = head;\n        while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }\n        ListNode* prev = nullptr;\n        while (slow) { ListNode* nxt = slow->next; slow->next = prev; prev = slow; slow = nxt; }\n        while (prev) { if (prev->val != head->val) return false; prev = prev->next; head = head->next; }\n        return true;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-ll-reverse-k-pairs',
    title: 'Boss: Reverse Nodes in K-Groups',
    topicId: 'linked-lists',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Reverse the nodes of a linked list k at a time and return the modified list. If the remaining nodes at the end have count fewer than k, leave them in original order.',
    input: 'ListNode head and positive integer k.',
    output: 'List modified by reversing every full group of k nodes.',
    constraints: ['0 <= length <= 5000', '1 <= k <= 5000'],
    examples: [
      {
        input: '{"head":[1,2,3,4,5],"k":2}',
        output: '[2,1,4,3,5]',
        explanation: '5 stays unchanged since tail has length 1 < 2.',
      },
      {
        input: '{"head":[1,2,3,4,5],"k":3}',
        output: '[3,2,1,4,5]',
        explanation: '4->5 remains untouched.',
      },
    ],
    edgeCases: [
      'k == 1 returns list unchanged',
      'Tail shorter than k must NOT be reversed',
      'Empty list',
    ],
    signature: {
      method: 'reverseKGroup',
      params: [
        { name: 'head', type: 'ListNode' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'ListNode',
    },
    prerequisites: ['linked-lists'],
    hints: [
      'Use dummy head and probe k nodes forward before reversing.',
      'Reverse group [groupPrev.next .. kth] so groupPrev.next points to kth and old start points to kth.next.',
    ],
    pattern: 'Lookahead Group Reversal',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Each node checked twice (probe + reverse).',
    },
    solution: {
      python:
        'class Solution:\n    def reverseKGroup(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:\n        dummy = ListNode(0, head)\n        gp = dummy\n        while True:\n            kth = gp\n            for _ in range(k):\n                kth = kth.next\n                if not kth: return dummy.next\n            gnxt = kth.next\n            prev, cur = gnxt, gp.next\n            while cur != gnxt:\n                tmp = cur.next; cur.next = prev; prev = cur; cur = tmp\n            tmp = gp.next; gp.next = kth; gp = tmp',
      javascript:
        'function reverseKGroup(head, k) {\n  const dummy = new ListNode(0, head);\n  let gp = dummy;\n  while (true) {\n    let kth = gp;\n    for (let i = 0; i < k; i++) { kth = kth.next; if (!kth) return dummy.next; }\n    const gnxt = kth.next;\n    let prev = gnxt, cur = gp.next;\n    while (cur !== gnxt) { const t = cur.next; cur.next = prev; prev = cur; cur = t; }\n    const t = gp.next; gp.next = kth; gp = t;\n  }\n}',
      cpp: 'class Solution {\npublic:\n    ListNode* reverseKGroup(ListNode* head, int k) {\n        ListNode dummy(0, head);\n        ListNode* gp = &dummy;\n        while (true) {\n            ListNode* kth = gp;\n            for (int i = 0; i < k; i++) {\n                kth = kth->next;\n                if (!kth) return dummy.next;\n            }\n            ListNode* gnxt = kth->next;\n            ListNode* prev = gnxt;\n            ListNode* cur = gp->next;\n            while (cur != gnxt) { ListNode* t = cur->next; cur->next = prev; prev = cur; cur = t; }\n            ListNode* t = gp->next; gp->next = kth; gp = t;\n        }\n    }\n};',
    },
  }),

  // ======================== STACKS (6 + 1 legacy = 7) ========================
  fnProblem({
    id: 'stack-all-brackets',
    title: 'Multi-Type Bracket Validator',
    topicId: 'stacks',
    difficulty: 'Easy',
    description:
      'Given string s containing (), [], and {}, determine whether every opening bracket is closed by the same type in proper nested order.',
    input: 'String s.',
    output: 'Boolean validity.',
    constraints: ['0 <= s.length <= 10^5'],
    examples: [
      { input: '{"s":"({[]})"}', output: 'true', explanation: 'Correctly nested.' },
      { input: '{"s":"([)]"}', output: 'false', explanation: 'Interleaved brackets fail.' },
    ],
    edgeCases: ['Empty string returns true', 'Unmatched right bracket on empty stack'],
    signature: {
      method: 'isValidBrackets',
      params: [{ name: 's', type: 'string' }],
      returnType: 'bool',
    },
    prerequisites: ['stacks'],
    hints: ['Push expected closing bracket on opening, compare top on closing.'],
    pattern: 'Explicit Matching Stack',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Linear push/pop operations.' },
    solution: {
      python:
        'class Solution:\n    def isValidBrackets(self, s: str) -> bool:\n        pair = {"(": ")", "[": "]", "{": "}"}\n        st = []\n        for ch in s:\n            if ch in pair: st.append(pair[ch])\n            elif not st or st.pop() != ch: return False\n        return not st',
      javascript:
        'function isValidBrackets(s) {\n  const pair = { "(": ")", "[": "]", "{": "}" };\n  const st = [];\n  for (const ch of s) {\n    if (pair[ch]) st.push(pair[ch]);\n    else if (!st.length || st.pop() !== ch) return false;\n  }\n  return st.length === 0;\n}',
      cpp: "class Solution {\npublic:\n    bool isValidBrackets(string s) {\n        string st;\n        for (char c : s) {\n            if (c == '(') st.push_back(')');\n            else if (c == '[') st.push_back(']');\n            else if (c == '{') st.push_back('}');\n            else {\n                if (st.empty() || st.back() != c) return false;\n                st.pop_back();\n            }\n        }\n        return st.empty();\n    }\n};",
    },
  }),
  fnProblem({
    id: 'stack-rpn-eval',
    title: 'Evaluate Postfix (RPN) Tokens',
    topicId: 'stacks',
    difficulty: 'Medium',
    description:
      'Evaluate a valid Reverse Polish Notation expression given as string tokens using +, -, *, and integer / (truncating toward zero).',
    input: 'String array tokens.',
    output: 'Integer evaluation result.',
    constraints: ['1 <= tokens.length <= 10^4'],
    examples: [
      { input: '{"tokens":["2","1","+","3","*"]}', output: '9', explanation: '((2 + 1) * 3) = 9.' },
      {
        input: '{"tokens":["4","13","5","/","+"]}',
        output: '6',
        explanation: '4 + trunc(13/5) = 6.',
      },
    ],
    edgeCases: [
      'Negative dividends must truncate toward zero (e.g. -7 / 3 == -2, NOT -3 in Python floor division!)',
    ],
    signature: {
      method: 'evalRPN',
      params: [{ name: 'tokens', type: 'string[]' }],
      returnType: 'long',
    },
    prerequisites: ['stacks'],
    hints: ['In Python, int(a / b) truncates toward zero cleanly; in JS use Math.trunc(a / b).'],
    pattern: 'Operand Stack Machine',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Each token pushes once and pops at most two operands.',
    },
    solution: {
      python:
        'class Solution:\n    def evalRPN(self, tokens: list[str]) -> int:\n        st = []\n        for t in tokens:\n            if t in "+-*/":\n                b, a = st.pop(), st.pop()\n                if t == "+": st.append(a + b)\n                elif t == "-": st.append(a - b)\n                elif t == "*": st.append(a * b)\n                else: st.append(int(a / b))\n            else:\n                st.append(int(t))\n        return st[0]',
      javascript:
        'function evalRPN(tokens) {\n  const st = [];\n  for (const t of tokens) {\n    if (t === "+" || t === "-" || t === "*" || t === "/") {\n      const b = st.pop(), a = st.pop();\n      if (t === "+") st.push(a + b);\n      else if (t === "-") st.push(a - b);\n      else if (t === "*") st.push(a * b);\n      else st.push(Math.trunc(a / b));\n    } else st.push(Number(t));\n  }\n  return st[0];\n}',
      cpp: 'class Solution {\npublic:\n    long long evalRPN(vector<string>& tokens) {\n        vector<long long> st;\n        for (const auto& t : tokens) {\n            if (t == "+" || t == "-" || t == "*" || t == "/") {\n                long long b = st.back(); st.pop_back();\n                long long a = st.back(); st.pop_back();\n                if (t == "+") st.push_back(a + b);\n                else if (t == "-") st.push_back(a - b);\n                else if (t == "*") st.push_back(a * b);\n                else st.push_back(a / b);\n            } else st.push_back(stoll(t));\n        }\n        return st.back();\n    }\n};',
    },
  }),
  fnProblem({
    id: 'stack-remove-adjacent-dups',
    title: 'Remove All Adjacent Equal Pairs',
    topicId: 'stacks',
    difficulty: 'Easy',
    description:
      'Repeatedly remove adjacent pairs of equal lowercase characters in s until no adjacent duplicates remain.',
    input: 'String s.',
    output: 'Reduced string.',
    constraints: ['0 <= s.length <= 10^5'],
    examples: [
      {
        input: '{"s":"abbaca"}',
        output: '"ca"',
        explanation: 'bb -> "" gives "aaca", then aa -> "" gives "ca".',
      },
      { input: '{"s":"azxxzy"}', output: '"ay"', explanation: 'Cascade pops leave "ay".' },
    ],
    edgeCases: ['Entire string cancels to empty ""', 'Odd consecutive counts leave 1 character'],
    signature: {
      method: 'removeAdjacentDups',
      params: [{ name: 's', type: 'string' }],
      returnType: 'string',
    },
    prerequisites: ['stacks'],
    hints: [
      'Compare incoming character against stack top (or back of result string); pop if equal, else push.',
    ],
    pattern: 'Character Stack Cancellation',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Each character enters and exits stack at most once.',
    },
    solution: {
      python:
        'class Solution:\n    def removeAdjacentDups(self, s: str) -> str:\n        st = []\n        for ch in s:\n            if st and st[-1] == ch: st.pop()\n            else: st.append(ch)\n        return "".join(st)',
      javascript:
        'function removeAdjacentDups(s) {\n  const st = [];\n  for (const ch of s) {\n    if (st.length && st[st.length - 1] === ch) st.pop();\n    else st.push(ch);\n  }\n  return st.join("");\n}',
      cpp: 'class Solution {\npublic:\n    string removeAdjacentDups(string s) {\n        string st;\n        for (char c : s) {\n            if (!st.empty() && st.back() == c) st.pop_back();\n            else st.push_back(c);\n        }\n        return st;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'stack-valid-push-pop',
    title: 'Verify Stack Push/Pop Sequences',
    topicId: 'stacks',
    difficulty: 'Medium',
    description:
      'Given distinct push sequence pushed and permutation popped, return true if popped could be produced by interleaving pushes and pops on an empty stack.',
    input: 'Distinct integer arrays pushed and popped.',
    output: 'Boolean.',
    constraints: ['0 <= pushed.length == popped.length <= 10^5'],
    examples: [
      {
        input: '{"pushed":[1,2,3,4,5],"popped":[4,5,3,2,1]}',
        output: 'true',
        explanation: 'Push to 4, pop 4, push 5, pop 5, pop remaining.',
      },
      {
        input: '{"pushed":[1,2,3],"popped":[3,1,2]}',
        output: 'false',
        explanation: 'After popping 3, 2 blocks 1.',
      },
    ],
    edgeCases: ['Empty sequences return true', 'All pushed before all popped'],
    signature: {
      method: 'validateStackSequences',
      params: [
        { name: 'pushed', type: 'int[]' },
        { name: 'popped', type: 'int[]' },
      ],
      returnType: 'bool',
    },
    prerequisites: ['stacks'],
    hints: ['Greedily pop whenever stack top == popped[j] while simulating pushes.'],
    pattern: 'Greedy Stack Simulation',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Each item pushed once and popped once.',
    },
    solution: {
      python:
        'class Solution:\n    def validateStackSequences(self, pushed: list[int], popped: list[int]) -> bool:\n        st, j = [], 0\n        for x in pushed:\n            st.append(x)\n            while st and st[-1] == popped[j]:\n                st.pop(); j += 1\n        return j == len(popped)',
      javascript:
        'function validateStackSequences(pushed, popped) {\n  const st = [];\n  let j = 0;\n  for (const x of pushed) {\n    st.push(x);\n    while (st.length && st[st.length - 1] === popped[j]) { st.pop(); j++; }\n  }\n  return j === popped.length;\n}',
      cpp: 'class Solution {\npublic:\n    bool validateStackSequences(vector<int>& pushed, vector<int>& popped) {\n        vector<int> st;\n        int j = 0;\n        for (int x : pushed) {\n            st.push_back(x);\n            while (!st.empty() && st.back() == popped[j]) { st.pop_back(); j++; }\n        }\n        return j == (int)popped.size();\n    }\n};',
    },
  }),
  fnProblem({
    id: 'stack-simplify-path',
    title: 'Canonical Unix File Path',
    topicId: 'stacks',
    difficulty: 'Medium',
    description:
      'Given an absolute Unix path starting with "/", resolve ".", "..", and extra consecutive slashes into a single canonical absolute path.',
    input: 'Unix path string path.',
    output: 'Canonical Unix path.',
    constraints: ['1 <= path.length <= 5000'],
    examples: [
      {
        input: '{"path":"/a/./b/../../c/"}',
        output: '"/c"',
        explanation: 'Navigates to c cleanly.',
      },
      { input: '{"path":"/../"}', output: '"/"', explanation: 'Parent of root stays root.' },
    ],
    edgeCases: [
      'Root only "/"',
      'Multiple trailing/consecutive slashes',
      'Multi-dot directory names like "... " are valid names',
    ],
    signature: {
      method: 'simplifyPath',
      params: [{ name: 'path', type: 'string' }],
      returnType: 'string',
    },
    prerequisites: ['stacks'],
    hints: [
      'Split on "/" ignoring empty and "." tokens.',
      'Pop directory stack on ".." when non-empty.',
    ],
    pattern: 'Directory Token Stack',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Splits components in one pass.' },
    solution: {
      python:
        'class Solution:\n    def simplifyPath(self, path: str) -> str:\n        st = []\n        for tok in path.split("/"):\n            if not tok or tok == ".": continue\n            if tok == "..":\n                if st: st.pop()\n            else: st.append(tok)\n        return "/" + "/".join(st)',
      javascript:
        'function simplifyPath(path) {\n  const st = [];\n  for (const tok of path.split("/")) {\n    if (!tok || tok === ".") continue;\n    if (tok === "..") st.pop();\n    else st.push(tok);\n  }\n  return "/" + st.join("/");\n}',
      cpp: 'class Solution {\npublic:\n    string simplifyPath(string path) {\n        vector<string> st;\n        string tok;\n        stringstream ss(path);\n        while (getline(ss, tok, \'/\')) {\n            if (tok.empty() || tok == ".") continue;\n            if (tok == "..") { if (!st.empty()) st.pop_back(); }\n            else st.push_back(tok);\n        }\n        string out;\n        for (const auto& d : st) out += "/" + d;\n        return out.empty() ? "/" : out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-stacks-calculator',
    title: 'Boss: Parenthesized Arithmetic Evaluator',
    topicId: 'stacks',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Evaluate an arithmetic string expression s containing non-negative integers, +, -, (, ), and spaces cleanly using stacks (no eval).',
    input: 'Expression string s.',
    output: 'Integer evaluation total.',
    constraints: ['1 <= s.length <= 50,000', 'Intermediate totals fit in 64-bit signed integer.'],
    examples: [
      {
        input: '{"s":"(1+(4+5+2)-3)+(6+8)"}',
        output: '23',
        explanation: 'Evaluates nested groups left-to-right.',
      },
      {
        input: '{"s":"2-(5-6)"}',
        output: '3',
        explanation: 'Minus before parenthesis flips inner sign.',
      },
    ],
    edgeCases: [
      'Unary negative inside parenthesis like "- (3 - 1)"',
      'Spaces around numbers and operators',
      'Multi-digit numbers',
    ],
    signature: {
      method: 'evaluateExpression',
      params: [{ name: 's', type: 'string' }],
      returnType: 'long',
    },
    prerequisites: ['stacks'],
    hints: [
      'Keep running res, current sign (+1 / -1), and stack saving (prevRes, prevSign) upon "(".',
      'Multiply inner result by prevSign and add prevRes when encountering ")".',
    ],
    pattern: 'Sign-Context Stack Evaluation',
    complexity: {
      time: 'O(n)',
      space: 'O(depth)',
      explanation: 'Single linear pass with context stack.',
    },
    solution: {
      python:
        'class Solution:\n    def evaluateExpression(self, s: str) -> int:\n        res, num, sign = 0, 0, 1\n        st = []\n        for ch in s:\n            if ch.isdigit(): num = num * 10 + int(ch)\n            elif ch == "+": res += sign * num; num = 0; sign = 1\n            elif ch == "-": res += sign * num; num = 0; sign = -1\n            elif ch == "(": st.append((res, sign)); res, sign = 0, 1\n            elif ch == ")":\n                res += sign * num; num = 0\n                pr, ps = st.pop()\n                res = pr + ps * res\n        return res + sign * num',
      javascript:
        'function evaluateExpression(s) {\n  let res = 0, num = 0, sign = 1;\n  const st = [];\n  for (const ch of s) {\n    if (ch >= "0" && ch <= "9") num = num * 10 + Number(ch);\n    else if (ch === "+") { res += sign * num; num = 0; sign = 1; }\n    else if (ch === "-") { res += sign * num; num = 0; sign = -1; }\n    else if (ch === "(") { st.push([res, sign]); res = 0; sign = 1; }\n    else if (ch === ")") { res += sign * num; num = 0; const [pr, ps] = st.pop(); res = pr + ps * res; }\n  }\n  return res + sign * num;\n}',
      cpp: "class Solution {\npublic:\n    long long evaluateExpression(string s) {\n        long long res = 0, num = 0, sign = 1;\n        vector<pair<long long, long long>> st;\n        for (char ch : s) {\n            if (isdigit((unsigned char)ch)) num = num * 10 + (ch - '0');\n            else if (ch == '+') { res += sign * num; num = 0; sign = 1; }\n            else if (ch == '-') { res += sign * num; num = 0; sign = -1; }\n            else if (ch == '(') { st.push_back({res, sign}); res = 0; sign = 1; }\n            else if (ch == ')') {\n                res += sign * num; num = 0;\n                auto [pr, ps] = st.back(); st.pop_back();\n                res = pr + ps * res;\n            }\n        }\n        return res + sign * num;\n    }\n};",
    },
  }),

  // ======================== MONOTONIC STACKS (6) ========================
  fnProblem({
    id: 'monotonic-next-greater',
    title: 'Next Greater Element to the Right',
    topicId: 'monotonic-stacks',
    difficulty: 'Easy',
    description:
      'For each position i in nums, find the value of the first element strictly to its right (j > i) that is strictly greater than nums[i], or -1 if none exists.',
    input: 'Integer array nums.',
    output: 'Array of next greater values.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[2,1,2,4,3]}',
        output: '[4,2,4,-1,-1]',
        explanation: 'Index 1 waits for 2; 2 waits for 4.',
      },
      {
        input: '{"nums":[5,4,3]}',
        output: '[-1,-1,-1]',
        explanation: 'Strictly decreasing has no greater right values.',
      },
    ],
    edgeCases: ['Empty input', 'Equal duplicates are NOT strictly greater'],
    signature: {
      method: 'nextGreaterElements',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[]',
    },
    prerequisites: ['monotonic-stacks'],
    hints: [
      'Maintain a decreasing stack of unresolved indices.',
      'When nums[i] > nums[st.top()], pop and record ans[idx] = nums[i].',
    ],
    pattern: 'Decreasing Monotonic Stack',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Each index enters and leaves the stack at most once.',
    },
    solution: {
      python:
        'class Solution:\n    def nextGreaterElements(self, nums: list[int]) -> list[int]:\n        ans = [-1] * len(nums)\n        st = []\n        for i, x in enumerate(nums):\n            while st and nums[st[-1]] < x: ans[st.pop()] = x\n            st.append(i)\n        return ans',
      javascript:
        'function nextGreaterElements(nums) {\n  const ans = new Array(nums.length).fill(-1), st = [];\n  for (let i = 0; i < nums.length; i++) {\n    while (st.length && nums[st[st.length - 1]] < nums[i]) ans[st.pop()] = nums[i];\n    st.push(i);\n  }\n  return ans;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> nextGreaterElements(vector<int>& nums) {\n        vector<int> ans(nums.size(), -1), st;\n        for (int i = 0; i < (int)nums.size(); i++) {\n            while (!st.empty() && nums[st.back()] < nums[i]) { ans[st.back()] = nums[i]; st.pop_back(); }\n            st.push_back(i);\n        }\n        return ans;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'mstack-daily-temps',
    title: 'Days Until Warmer Temperature',
    topicId: 'monotonic-stacks',
    difficulty: 'Medium',
    description:
      'Given daily temperatures temps, return an array answer where answer[i] is the number of days to wait after day i for a strictly warmer day, or 0 if none exists.',
    input: 'Integer array temps.',
    output: 'Array of wait days.',
    constraints: ['0 <= temps.length <= 10^5'],
    examples: [
      {
        input: '{"temps":[73,74,75,71,69,72,76,73]}',
        output: '[1,1,4,2,1,1,0,0]',
        explanation: 'Difference in indices j - i.',
      },
      {
        input: '{"temps":[30,30,30]}',
        output: '[0,0,0]',
        explanation: 'Equal temperatures do not count as warmer.',
      },
    ],
    edgeCases: ['Strictly decreasing sequence', 'Equal adjacent temperatures'],
    signature: {
      method: 'dailyTemperatures',
      params: [{ name: 'temps', type: 'int[]' }],
      returnType: 'int[]',
    },
    prerequisites: ['monotonic-stacks'],
    hints: ['Store day indices on stack and record i - poppedIdx when a warmer day arrives.'],
    pattern: 'Index Distance via Monotonic Stack',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Linear amortized stack pops.' },
    solution: {
      python:
        'class Solution:\n    def dailyTemperatures(self, temps: list[int]) -> list[int]:\n        ans = [0] * len(temps)\n        st = []\n        for i, t in enumerate(temps):\n            while st and temps[st[-1]] < t:\n                j = st.pop()\n                ans[j] = i - j\n            st.append(i)\n        return ans',
      javascript:
        'function dailyTemperatures(temps) {\n  const ans = new Array(temps.length).fill(0), st = [];\n  for (let i = 0; i < temps.length; i++) {\n    while (st.length && temps[st[st.length - 1]] < temps[i]) { const j = st.pop(); ans[j] = i - j; }\n    st.push(i);\n  }\n  return ans;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> dailyTemperatures(vector<int>& temps) {\n        vector<int> ans(temps.size(), 0), st;\n        for (int i = 0; i < (int)temps.size(); i++) {\n            while (!st.empty() && temps[st.back()] < temps[i]) {\n                int j = st.back(); st.pop_back();\n                ans[j] = i - j;\n            }\n            st.push_back(i);\n        }\n        return ans;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'mstack-stock-span',
    title: 'Online Stock Price Spans',
    topicId: 'monotonic-stacks',
    difficulty: 'Medium',
    description:
      "For each day in prices, return the maximum number of consecutive days ending today (inclusive) with price <= today's price.",
    input: 'Integer array prices.',
    output: 'Array of daily spans.',
    constraints: ['0 <= prices.length <= 10^5'],
    examples: [
      {
        input: '{"prices":[100,80,60,70,60,75,85]}',
        output: '[1,1,1,2,1,4,6]',
        explanation: 'Day 6 (85) spans 85,75,60,70,60,80 = 6 days.',
      },
      {
        input: '{"prices":[10,20,30]}',
        output: '[1,2,3]',
        explanation: 'Monotonically increasing expands every day.',
      },
    ],
    edgeCases: ['Equal consecutive prices are included in span'],
    signature: {
      method: 'stockSpans',
      params: [{ name: 'prices', type: 'int[]' }],
      returnType: 'int[]',
    },
    prerequisites: ['monotonic-stacks'],
    hints: [
      'Store (price, accumulatedSpan) pairs or look back to previous strictly greater element index.',
    ],
    pattern: 'Aggregated Monotonic Stack',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Each pair popped at most once.' },
    solution: {
      python:
        'class Solution:\n    def stockSpans(self, prices: list[int]) -> list[int]:\n        st, out = [], []\n        for p in prices:\n            span = 1\n            while st and st[-1][0] <= p: span += st.pop()[1]\n            st.append((p, span))\n            out.append(span)\n        return out',
      javascript:
        'function stockSpans(prices) {\n  const st = [], out = [];\n  for (const p of prices) {\n    let span = 1;\n    while (st.length && st[st.length - 1][0] <= p) span += st.pop()[1];\n    st.push([p, span]); out.push(span);\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> stockSpans(vector<int>& prices) {\n        vector<pair<int, int>> st;\n        vector<int> out;\n        out.reserve(prices.size());\n        for (int p : prices) {\n            int span = 1;\n            while (!st.empty() && st.back().first <= p) { span += st.back().second; st.pop_back(); }\n            st.push_back({p, span});\n            out.push_back(span);\n        }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'mstack-trapping-water',
    title: 'Trapped Rainwater Between Bars',
    topicId: 'monotonic-stacks',
    difficulty: 'Hard',
    description:
      'Given non-negative bar heights height of width 1 each, compute total units of rainwater trapped after rain.',
    input: 'Non-negative integer array height.',
    output: '64-bit total trapped water.',
    constraints: ['0 <= height.length <= 10^5'],
    examples: [
      {
        input: '{"height":[0,1,0,2,1,0,1,3,2,1,2,1]}',
        output: '6',
        explanation: 'Classic elevation map traps 6 units.',
      },
      {
        input: '{"height":[4,2,0,3,2,5]}',
        output: '9',
        explanation: 'Deep valley fills to min(4,5).',
      },
    ],
    edgeCases: ['Flat or monotonic elevation traps 0', 'Length < 3 traps 0'],
    signature: {
      method: 'trapWater',
      params: [{ name: 'height', type: 'int[]' }],
      returnType: 'long',
    },
    prerequisites: ['monotonic-stacks'],
    hints: [
      'Horizontal slice with decreasing stack OR two-pointer tracking leftMax and rightMax in O(1) space.',
    ],
    pattern: 'Bounded Valley Water Fill',
    complexity: {
      time: 'O(n)',
      space: 'O(n) stack or O(1) two-pointer',
      explanation: 'Computes bounded height layers in linear pass.',
    },
    solution: {
      python:
        'class Solution:\n    def trapWater(self, height: list[int]) -> int:\n        st, ans = [], 0\n        for i, h in enumerate(height):\n            while st and height[st[-1]] < h:\n                mid = st.pop()\n                if not st: break\n                w = i - st[-1] - 1\n                ans += w * (min(h, height[st[-1]]) - height[mid])\n            st.append(i)\n        return ans',
      javascript:
        'function trapWater(height) {\n  const st = [];\n  let ans = 0;\n  for (let i = 0; i < height.length; i++) {\n    while (st.length && height[st[st.length - 1]] < height[i]) {\n      const mid = st.pop();\n      if (!st.length) break;\n      const w = i - st[st.length - 1] - 1;\n      ans += w * (Math.min(height[i], height[st[st.length - 1]]) - height[mid]);\n    }\n    st.push(i);\n  }\n  return ans;\n}',
      cpp: 'class Solution {\npublic:\n    long long trapWater(vector<int>& height) {\n        vector<int> st;\n        long long ans = 0;\n        for (int i = 0; i < (int)height.size(); i++) {\n            while (!st.empty() && height[st.back()] < height[i]) {\n                int mid = st.back(); st.pop_back();\n                if (st.empty()) break;\n                long long w = i - st.back() - 1;\n                ans += w * (min(height[i], height[st.back()]) - height[mid]);\n            }\n            st.push_back(i);\n        }\n        return ans;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'mstack-remove-k-digits',
    title: 'Smallest Number Removing K Digits',
    topicId: 'monotonic-stacks',
    difficulty: 'Medium',
    description:
      'Given numeric string num and integer k, remove k digits to form the smallest possible non-negative integer string (strip leading zeros; return "0" if empty).',
    input: 'Numeric string num and integer k.',
    output: 'Smallest resulting decimal string.',
    constraints: ['1 <= k <= num.length <= 10^5'],
    examples: [
      { input: '{"num":"1432219","k":3}', output: '"1219"', explanation: 'Remove 4, 3, 2.' },
      {
        input: '{"num":"10200","k":1}',
        output: '"200"',
        explanation: 'Removing 1 leaves "0200" -> "200".',
      },
    ],
    edgeCases: [
      'Remaining k after monotonic prefix is stripped from right',
      'All zeros return "0"',
    ],
    signature: {
      method: 'removeKDigits',
      params: [
        { name: 'num', type: 'string' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'string',
    },
    prerequisites: ['monotonic-stacks'],
    hints: [
      'Keep an increasing stack of digits; pop while stack top > current digit and k > 0.',
      'Trim leftover k digits from the end before removing leading zeros.',
    ],
    pattern: 'Greedy Increasing Digit Stack',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Single linear pass.' },
    solution: {
      python:
        'class Solution:\n    def removeKDigits(self, num: str, k: int) -> str:\n        st = []\n        for ch in num:\n            while k > 0 and st and st[-1] > ch:\n                st.pop(); k -= 1\n            st.append(ch)\n        if k > 0: st = st[:-k]\n        res = "".join(st).lstrip("0")\n        return res or "0"',
      javascript:
        'function removeKDigits(num, k) {\n  const st = [];\n  for (const ch of num) {\n    while (k > 0 && st.length && st[st.length - 1] > ch) { st.pop(); k--; }\n    st.push(ch);\n  }\n  while (k-- > 0 && st.length) st.pop();\n  const res = st.join("").replace(/^0+/, "");\n  return res || "0";\n}',
      cpp: 'class Solution {\npublic:\n    string removeKDigits(string num, int k) {\n        string st;\n        for (char c : num) {\n            while (k > 0 && !st.empty() && st.back() > c) { st.pop_back(); k--; }\n            st.push_back(c);\n        }\n        while (k-- > 0 && !st.empty()) st.pop_back();\n        size_t pos = st.find_first_not_of(\'0\');\n        return pos == string::npos ? "0" : st.substr(pos);\n    }\n};',
    },
  }),
  fnProblem({
    id: 'boss-mstack-largest-rectangle',
    title: 'Boss: Largest Histogram Rectangle',
    topicId: 'monotonic-stacks',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'Given bar heights heights where every bar has width 1, find the area of the largest solid rectangle fit within the histogram.',
    input: 'Non-negative integer array heights.',
    output: '64-bit maximum rectangular area.',
    constraints: ['0 <= heights.length <= 10^5', '0 <= heights[i] <= 10^9'],
    examples: [
      {
        input: '{"heights":[2,1,5,6,2,3]}',
        output: '10',
        explanation: 'Bars [5, 6] span width 2 * height 5 = 10.',
      },
      { input: '{"heights":[2,4]}', output: '4', explanation: 'Bar of height 4 width 1.' },
    ],
    edgeCases: [
      'Flush remaining stack with sentinel 0 at index n',
      'Tall single bar exceeding earlier wide rectangle',
    ],
    signature: {
      method: 'largestRectangleArea',
      params: [{ name: 'heights', type: 'int[]' }],
      returnType: 'long',
    },
    prerequisites: ['monotonic-stacks'],
    hints: [
      'Keep strictly increasing heights on stack.',
      'Popping index h gives right boundary i and left boundary new st.top() (or -1 if empty).',
    ],
    pattern: 'Sentinel-Flushed Increasing Stack',
    complexity: { time: 'O(n)', space: 'O(n)', explanation: 'Each bar pushed and popped once.' },
    solution: {
      python:
        'class Solution:\n    def largestRectangleArea(self, heights: list[int]) -> int:\n        st, best = [], 0\n        for i in range(len(heights) + 1):\n            cur = heights[i] if i < len(heights) else 0\n            while st and heights[st[-1]] >= cur:\n                h = heights[st.pop()]\n                w = i if not st else i - st[-1] - 1\n                best = max(best, h * w)\n            st.append(i)\n        return best',
      javascript:
        'function largestRectangleArea(heights) {\n  const st = [];\n  let best = 0;\n  for (let i = 0; i <= heights.length; i++) {\n    const cur = i < heights.length ? heights[i] : 0;\n    while (st.length && heights[st[st.length - 1]] >= cur) {\n      const h = heights[st.pop()];\n      const w = st.length ? i - st[st.length - 1] - 1 : i;\n      best = Math.max(best, h * w);\n    }\n    st.push(i);\n  }\n  return best;\n}',
      cpp: 'class Solution {\npublic:\n    long long largestRectangleArea(vector<int>& heights) {\n        vector<int> st;\n        long long best = 0;\n        int n = (int)heights.size();\n        for (int i = 0; i <= n; i++) {\n            int cur = (i < n ? heights[i] : 0);\n            while (!st.empty() && heights[st.back()] >= cur) {\n                long long h = heights[st.back()]; st.pop_back();\n                long long w = st.empty() ? i : i - st.back() - 1;\n                best = max(best, h * w);\n            }\n            st.push_back(i);\n        }\n        return best;\n    }\n};',
    },
  }),

  // ======================== QUEUES & DEQUES (5 + 1 legacy = 6) ========================
  fnProblem({
    id: 'queue-window-max',
    title: 'Sliding Window Maximum (Monotonic Deque)',
    topicId: 'queues',
    difficulty: 'Hard',
    description:
      'Given an array nums and window size k, return the maximum element inside every contiguous subarray of length k in O(n) total time.',
    input: 'Integer array nums and positive integer k (k <= nums.length).',
    output: 'Array of window maximums.',
    constraints: ['1 <= k <= nums.length <= 10^5'],
    examples: [
      {
        input: '{"nums":[1,3,-1,-3,5,3,6,7],"k":3}',
        output: '[3,3,5,5,6,7]',
        explanation: 'Monotonic decreasing deque drops outdated indices and weaker values.',
      },
      {
        input: '{"nums":[4,2],"k":1}',
        output: '[4,2]',
        explanation: 'Window size 1 returns elements directly.',
      },
    ],
    edgeCases: [
      'Strictly decreasing sequence keeps k elements bounded cleanly',
      'k == nums.length',
    ],
    signature: {
      method: 'maxSlidingWindow',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int[]',
    },
    prerequisites: ['queues'],
    hints: [
      'Store indices in a deque in strictly decreasing order of nums[idx].',
      'Pop front when front <= i - k; pop back while nums[back] <= nums[i].',
    ],
    pattern: 'Monotonic Decreasing Deque',
    complexity: {
      time: 'O(n)',
      space: 'O(k)',
      explanation: 'Each index pushed and popped from deque once.',
    },
    solution: {
      python:
        'class Solution:\n    def maxSlidingWindow(self, nums: list[int], k: int) -> list[int]:\n        dq, out = deque(), []\n        for i, x in enumerate(nums):\n            if dq and dq[0] <= i - k: dq.popleft()\n            while dq and nums[dq[-1]] <= x: dq.pop()\n            dq.append(i)\n            if i >= k - 1: out.append(nums[dq[0]])\n        return out',
      javascript:
        'function maxSlidingWindow(nums, k) {\n  const dq = [], out = [];\n  let head = 0;\n  for (let i = 0; i < nums.length; i++) {\n    if (head < dq.length && dq[head] <= i - k) head++;\n    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();\n    dq.push(i);\n    if (i >= k - 1) out.push(nums[dq[head]]);\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> maxSlidingWindow(vector<int>& nums, int k) {\n        deque<int> dq;\n        vector<int> out;\n        for (int i = 0; i < (int)nums.size(); i++) {\n            if (!dq.empty() && dq.front() <= i - k) dq.pop_front();\n            while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();\n            dq.push_back(i);\n            if (i >= k - 1) out.push_back(nums[dq.front()]);\n        }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'queue-recent-counter',
    title: 'Sliding Rate Window Pings',
    topicId: 'queues',
    difficulty: 'Easy',
    description:
      'Given sorted non-decreasing timestamps pings and window width w, return for each timestamp pings[i] how many pings occurred in the inclusive range [pings[i] - w, pings[i]].',
    input: 'Sorted array pings and non-negative integer w.',
    output: 'Array of window ping counts.',
    constraints: ['0 <= pings.length <= 10^5', '0 <= w <= 10^9'],
    examples: [
      {
        input: '{"pings":[1,100,3001,3002],"w":3000}',
        output: '[1,2,3,3]',
        explanation: 'At 3002, timestamp 1 expires because 1 < 3002 - 3000 = 2.',
      },
      {
        input: '{"pings":[5,5,5],"w":0}',
        output: '[1,2,3]',
        explanation: 'Same timestamp stays valid.',
      },
    ],
    edgeCases: ['Empty pings list', 'w = 0 counts identical timestamps'],
    signature: {
      method: 'recentPings',
      params: [
        { name: 'pings', type: 'int[]' },
        { name: 'w', type: 'int' },
      ],
      returnType: 'int[]',
    },
    prerequisites: ['queues'],
    hints: ['Enqueue timestamp t and pop front elements < t - w.'],
    pattern: 'FIFO Time-Expiry Queue',
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      explanation: 'Each timestamp is pushed and expired at most once.',
    },
    solution: {
      python:
        'class Solution:\n    def recentPings(self, pings: list[int], w: int) -> list[int]:\n        q, out = deque(), []\n        for t in pings:\n            q.append(t)\n            while q[0] < t - w: q.popleft()\n            out.append(len(q))\n        return out',
      javascript:
        'function recentPings(pings, w) {\n  const q = [], out = [];\n  let head = 0;\n  for (const t of pings) {\n    q.push(t);\n    while (q[head] < t - w) head++;\n    out.push(q.length - head);\n  }\n  return out;\n}',
      cpp: 'class Solution {\npublic:\n    vector<int> recentPings(vector<int>& pings, int w) {\n        queue<int> q;\n        vector<int> out;\n        out.reserve(pings.size());\n        for (int t : pings) {\n            q.push(t);\n            while (q.front() < t - w) q.pop();\n            out.push_back((int)q.size());\n        }\n        return out;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'queue-circular-winner',
    title: 'Circular Elimination Winner (Josephus)',
    topicId: 'queues',
    difficulty: 'Medium',
    description:
      "There are n friends labeled 1..n in a circle. Counting clockwise, every k-th friend is eliminated until one friend remains. Return the winner's 1-based label.",
    input: 'Positive integers n and k.',
    output: '1-based winning friend label.',
    constraints: ['1 <= n, k <= 10^5'],
    examples: [
      { input: '{"n":5,"k":2}', output: '3', explanation: 'Eliminated: 2, 4, 1, 5 -> winner 3.' },
      { input: '{"n":6,"k":5}', output: '1', explanation: 'Classic Josephus rotation.' },
    ],
    edgeCases: [
      'k == 1 always leaves n',
      'Large n/k needs O(n) recurrence instead of O(nk) simulation',
    ],
    signature: {
      method: 'circularWinner',
      params: [
        { name: 'n', type: 'int' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int',
    },
    prerequisites: ['queues'],
    hints: [
      'Build from 1-person survivor pos = 0: pos = (pos + k) % i for i = 2..n.',
      'Add 1 at the end for 1-based label.',
    ],
    pattern: 'Josephus Recurrence / Circular Rotation',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      explanation: 'Iterative recurrence avoids O(n*k) queue rotations.',
    },
    solution: {
      python:
        'class Solution:\n    def circularWinner(self, n: int, k: int) -> int:\n        pos = 0\n        for i in range(2, n + 1): pos = (pos + k) % i\n        return pos + 1',
      javascript:
        'function circularWinner(n, k) {\n  let pos = 0;\n  for (let i = 2; i <= n; i++) pos = (pos + k) % i;\n  return pos + 1;\n}',
      cpp: 'class Solution {\npublic:\n    int circularWinner(int n, int k) {\n        int pos = 0;\n        for (int i = 2; i <= n; i++) pos = (pos + k) % i;\n        return pos + 1;\n    }\n};',
    },
  }),
  fnProblem({
    id: 'queue-first-non-repeating',
    title: 'First Unique Character in Stream',
    topicId: 'queues',
    difficulty: 'Medium',
    description:
      'For each prefix stream[0..i] of lowercase characters, append the first character that has appeared only once so far, or "#" if none exists.',
    input: 'Lowercase string stream.',
    output: 'String of length stream.length.',
    constraints: ['0 <= stream.length <= 10^5'],
    examples: [
      {
        input: '{"stream":"aabc"}',
        output: '"a#bb"',
        explanation: 'a->a, aa->#, aab->b, aabc->b.',
      },
      { input: '{"stream":"zz"}', output: '"z#"', explanation: 'z becomes duplicated on step 2.' },
    ],
    edgeCases: ['Empty string', 'Queue front invalidates lazily when cnt[front] > 1'],
    signature: {
      method: 'streamFirstUnique',
      params: [{ name: 'stream', type: 'string' }],
      returnType: 'string',
    },
    prerequisites: ['queues'],
    hints: [
      'Push each char to queue and increment freq.',
      'While !q.empty() and freq[q.front()] > 1, q.pop().',
    ],
    pattern: 'Lazy-Deletion Streaming Queue',
    complexity: {
      time: 'O(n)',
      space: 'O(1) bounded alphabet',
      explanation: 'Queue retains at most distinct alphabet size over active prefixes.',
    },
    solution: {
      python:
        'class Solution:\n    def streamFirstUnique(self, stream: str) -> str:\n        cnt = [0] * 26\n        q, out = deque(), []\n        for ch in stream:\n            c = ord(ch) - 97\n            cnt[c] += 1\n            if cnt[c] == 1: q.append(ch)\n            while q and cnt[ord(q[0]) - 97] > 1: q.popleft()\n            out.append(q[0] if q else "#")\n        return "".join(out)',
      javascript:
        'function streamFirstUnique(stream) {\n  const cnt = new Int32Array(26), q = [], out = [];\n  let head = 0;\n  for (const ch of stream) {\n    const c = ch.charCodeAt(0) - 97;\n    if (++cnt[c] === 1) q.push(ch);\n    while (head < q.length && cnt[q[head].charCodeAt(0) - 97] > 1) head++;\n    out.push(head < q.length ? q[head] : "#");\n  }\n  return out.join("");\n}',
      cpp: "class Solution {\npublic:\n    string streamFirstUnique(string stream) {\n        int cnt[26] = {};\n        queue<char> q;\n        string out;\n        out.reserve(stream.size());\n        for (char ch : stream) {\n            if (++cnt[ch - 'a'] == 1) q.push(ch);\n            while (!q.empty() && cnt[q.front() - 'a'] > 1) q.pop();\n            out.push_back(q.empty() ? '#' : q.front());\n        }\n        return out;\n    }\n};",
    },
  }),
  fnProblem({
    id: 'boss-queue-rotting-oranges',
    title: 'Boss: Multi-Source Grid Decay Minutes',
    topicId: 'queues',
    difficulty: 'Hard',
    isBoss: true,
    description:
      'In an m x n grid (0 = empty, 1 = fresh item, 2 = spoiled source), every minute each fresh item 4-directionally adjacent to a spoiled item becomes spoiled. Return minimum minutes until zero fresh items remain, or -1 if impossible.',
    input: '2D grid containing values 0, 1, or 2.',
    output: 'Minimum minutes integer, or -1.',
    constraints: ['1 <= m, n <= 200'],
    examples: [
      {
        input: '{"grid":[[2,1,1],[1,1,0],[0,1,1]]}',
        output: '4',
        explanation: 'Wavefront spreads radially from (0,0) in 4 minutes.',
      },
      { input: '{"grid":[[0,2]]}', output: '0', explanation: 'Zero fresh items initially.' },
    ],
    edgeCases: [
      'Zero fresh items initially returns 0',
      'Isolated fresh item behind 0 cells returns -1',
      'Multiple initial spoiled sources',
    ],
    signature: {
      method: 'decayMinutes',
      params: [{ name: 'grid', type: 'int[][]' }],
      returnType: 'int',
    },
    prerequisites: ['queues', 'matrices'],
    hints: [
      'Enqueue ALL cells with value 2 before starting minute 0.',
      'Count fresh cells upfront; process queue level-by-level per minute.',
    ],
    pattern: 'Multi-Source Level-Order BFS',
    complexity: {
      time: 'O(m * n)',
      space: 'O(m * n)',
      explanation: 'Each grid cell is enqueued at most once.',
    },
    solution: {
      python:
        'class Solution:\n    def decayMinutes(self, grid: list[list[int]]) -> int:\n        m, n = len(grid), len(grid[0])\n        q = deque()\n        fresh = 0\n        for r in range(m):\n            for c in range(n):\n                if grid[r][c] == 2: q.append((r, c))\n                elif grid[r][c] == 1: fresh += 1\n        if fresh == 0: return 0\n        mins = 0\n        while q and fresh > 0:\n            mins += 1\n            for _ in range(len(q)):\n                r, c = q.popleft()\n                for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):\n                    nr, nc = r + dr, c + dc\n                    if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == 1:\n                        grid[nr][nc] = 2; fresh -= 1; q.append((nr, nc))\n        return mins if fresh == 0 else -1',
      javascript:
        'function decayMinutes(grid) {\n  const m = grid.length, n = grid[0].length, q = [];\n  let fresh = 0, head = 0, mins = 0;\n  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) {\n    if (grid[r][c] === 2) q.push([r, c]);\n    else if (grid[r][c] === 1) fresh++;\n  }\n  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];\n  while (head < q.length && fresh > 0) {\n    mins++;\n    const end = q.length;\n    while (head < end) {\n      const [r, c] = q[head++];\n      for (const [dr, dc] of dirs) {\n        const nr = r + dr, nc = c + dc;\n        if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] === 1) {\n          grid[nr][nc] = 2; fresh--; q.push([nr, nc]);\n        }\n      }\n    }\n  }\n  return fresh === 0 ? mins : -1;\n}',
      cpp: 'class Solution {\npublic:\n    int decayMinutes(vector<vector<int>>& grid) {\n        int m = (int)grid.size(), n = (int)grid[0].size(), fresh = 0, mins = 0;\n        queue<pair<int, int>> q;\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) {\n            if (grid[r][c] == 2) q.push({r, c});\n            else if (grid[r][c] == 1) fresh++;\n        }\n        const int dr[4] = {1,-1,0,0}, dc[4] = {0,0,1,-1};\n        while (!q.empty() && fresh > 0) {\n            mins++;\n            for (int sz = (int)q.size(); sz > 0; sz--) {\n                auto [r, c] = q.front(); q.pop();\n                for (int d = 0; d < 4; d++) {\n                    int nr = r + dr[d], nc = c + dc[d];\n                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1) {\n                        grid[nr][nc] = 2; fresh--; q.push({nr, nc});\n                    }\n                }\n            }\n        }\n        return fresh == 0 ? mins : -1;\n    }\n};',
    },
  }),
];
