import { extraCode, extraTrace, type ExtraKind } from './extra-traces';
import type { TraceStep, VisualizerKind } from './types';

export const TRACE_CODE: Record<VisualizerKind, readonly string[]> = {
  ...extraCode,
  variables: ['score = values[0]', 'score = score + value', 'print(score)'],
  array: [
    'total = 0',
    'for index in range(len(values)):',
    '    value = values[index]',
    '    total += value',
  ],
  'linear-search': [
    'for index, value in enumerate(values):',
    '    if value == target:',
    '        return index',
    'return -1',
  ],
  'binary-search': [
    'left, right = 0, len(values) - 1',
    'while left <= right:',
    '    mid = (left + right) // 2',
    '    if values[mid] == target: return mid',
    '    if values[mid] < target: left = mid + 1',
    '    else: right = mid - 1',
    'return -1',
  ],
  'bubble-sort': [
    'for end in range(len(values)-1, 0, -1):',
    '    for index in range(end):',
    '        if values[index] > values[index+1]:',
    '            swap(values[index], values[index+1])',
  ],
  'two-pointers': [
    'left, right = 0, len(values) - 1',
    'while left < right:',
    '    total = values[left] + values[right]',
    '    if total == target: return left, right',
    '    if total < target: left += 1',
    '    else: right -= 1',
  ],
  'sliding-window': [
    'window = sum(values[:width])',
    'best = window',
    'for right in range(width, len(values)):',
    '    window += values[right] - values[right-width]',
    '    best = max(best, window)',
  ],
  stack: [
    'stack = []',
    'for value in values: stack.append(value)',
    'while stack:',
    '    value = stack.pop()',
  ],
  queue: [
    'queue = deque()',
    'for value in values: queue.append(value)',
    'while queue:',
    '    value = queue.popleft()',
  ],
  recursion: ['def factorial(n):', '    if n <= 1: return 1', '    return n * factorial(n - 1)'],
  dfs: [
    'stack = [0]',
    'while stack:',
    '    node = stack.pop()',
    '    for child in (right(node), left(node)):',
    '        if child exists: stack.append(child)',
  ],
  bfs: [
    'queue = deque([0]); seen = {0}',
    'while queue:',
    '    node = queue.popleft()',
    '    for neighbor in neighbors[node]:',
    '        if neighbor not in seen:',
    '            seen.add(neighbor); queue.append(neighbor)',
  ],
  dp: [
    'dp[0], dp[1] = 0, 1',
    'for index in range(2, size):',
    '    dp[index] = dp[index-1] + dp[index-2]',
    'return dp',
  ],
  'selection-sort': [
    'for i in range(len(a) - 1):',
    '    min_i = i',
    '    for j in range(i + 1, len(a)):',
    '        if a[j] < a[min_i]: min_i = j',
    '    a[i], a[min_i] = a[min_i], a[i]',
  ],
  'insertion-sort': [
    'for i in range(1, len(a)):',
    '    key, j = a[i], i - 1',
    '    while j >= 0 and a[j] > key:',
    '        a[j + 1] = a[j]; j -= 1',
    '    a[j + 1] = key',
  ],
  'merge-sort': [
    'def merge_sort(l, r):',
    '    if l >= r: return',
    '    mid = (l + r) // 2',
    '    merge_sort(l, mid); merge_sort(mid + 1, r)',
    '    merge_halves(a, l, mid, r)',
  ],
  'quick-sort': [
    'def quicksort(lo, hi):',
    '    if lo >= hi: return',
    '    pivot = a[hi]; i = lo',
    '    for j in range(lo, hi): if a[j] <= pivot: swap(i, j); i += 1',
    '    swap(i, hi); quicksort(lo, i - 1); quicksort(i + 1, hi)',
  ],
  'monotonic-stack': [
    'st = []; nge = [-1] * len(a)',
    'for i, x in enumerate(a):',
    '    while st and a[st[-1]] < x:',
    '        nge[st.pop()] = x',
    '    st.append(i)',
  ],
  'topological-sort': [
    'q = deque(u for u in V if indeg[u] == 0)',
    'while q:',
    '    u = q.popleft(); order.append(u)',
    '    for v in adj[u]: indeg[v] -= 1',
    '        if indeg[v] == 0: q.append(v)',
  ],
  'knapsack-dp': [
    'dp = [[0]*(cap+1) for _ in range(n+1)]',
    'for i in range(1, n + 1):',
    '    for w in range(cap + 1):',
    '        dp[i][w] = dp[i - 1][w]',
    '        if wt[i-1] <= w: dp[i][w] = max(dp[i][w], dp[i-1][w-wt[i-1]] + val[i-1])',
  ],
  'edit-distance-dp': [
    'init base row dp[0][j] = j and col dp[i][0] = i',
    'for i in 1..m, j in 1..n:',
    '    if s[i-1] == t[j-1]: dp[i][j] = dp[i-1][j-1]',
    '    else: dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])',
    'return dp[m][n]',
  ],
};

export function parseValues(raw: string): number[] {
  const parts = raw.trim().split(/[\s,]+/);
  if (!raw.trim() || parts.length > 16)
    throw new Error('Enter between 1 and 16 numbers, separated by commas.');
  const values = parts.map(Number);
  if (
    values.some(
      (value) => !Number.isFinite(value) || !Number.isInteger(value) || Math.abs(value) > 999,
    )
  )
    throw new Error('Use whole numbers from −999 to 999.');
  return values;
}

export function buildTrace(kind: VisualizerKind, input: number[], target = 12): TraceStep[] {
  if (!input.length || input.length > 16 || input.some((v) => !Number.isFinite(v)))
    throw new Error('A trace needs 1–16 finite numbers.');
  if (kind in extraCode) {
    const t = extraTrace(kind as ExtraKind, input);
    return t.map((s, idx) => ({ ...s, operations: s.operations ?? idx + 1 }));
  }
  const a = [...input];
  const trace: TraceStep[] = [];
  let ops = 0;
  const step = (
    message: string,
    active: number[] = [],
    variables: Record<string, string | number> = {},
    line = 0,
    visited: number[] = [],
    values = a,
    extra: Partial<TraceStep> = {},
  ) => {
    ops++;
    const inferredPointers: Record<string, number> = {};
    for (const key of ['left', 'right', 'mid', 'index', 'i', 'j', 'minI', 'pivot']) {
      const v = variables[key];
      if (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < values.length) {
        inferredPointers[key] = v;
      }
    }
    trace.push({
      values: [...values],
      active: [...active],
      visited: [...visited],
      message,
      variables: { ...variables },
      line,
      operations: ops,
      pointers:
        extra.pointers ?? (Object.keys(inferredPointers).length ? inferredPointers : undefined),
      ...extra,
    });
  };
  if (kind === 'variables') {
    let score = a[0];
    step(
      `Store ${score} in a variable named score. A variable is a name that refers to a value.`,
      [0],
      { score },
      0,
    );
    for (let i = 1; i < a.length; i++) {
      const before = score;
      score += a[i];
      step(
        `Read score (${before}), add ${a[i]}, then assign ${score} back to score.`,
        [i],
        { before, value: a[i], score },
        1,
        Array.from({ length: i }, (_, j) => j),
      );
    }
    step(
      `The final value of score is ${score}.`,
      [],
      { score },
      2,
      a.map((_, i) => i),
    );
  } else if (kind === 'array') {
    let total = 0;
    step('An array stores values in order. The first index is 0.', [], { length: a.length }, 0);
    a.forEach((value, index) => {
      total += value;
      step(
        `Read values[${index}] = ${value}. Running total: ${total}.`,
        [index],
        { index, value, total },
        3,
        Array.from({ length: index }, (_, i) => i),
      );
    });
    step(
      `All ${a.length} values were visited exactly once. Total: ${total}.`,
      [],
      { total },
      3,
      a.map((_, i) => i),
    );
  } else if (kind === 'linear-search') {
    step(`Look for ${target}, starting at index 0.`, [], { target }, 0);
    let found = -1;
    for (let i = 0; i < a.length; i++) {
      step(
        `Compare ${a[i]} with target ${target}. ${a[i] === target ? 'They match!' : 'Keep looking.'}`,
        [i],
        { index: i, value: a[i], target },
        1,
        Array.from({ length: i }, (_, j) => j),
      );
      if (a[i] === target) {
        found = i;
        break;
      }
    }
    step(
      found < 0
        ? `${target} is not in this array. Return −1.`
        : `Found ${target} at index ${found}.`,
      found < 0 ? [] : [found],
      { result: found },
      found < 0 ? 3 : 2,
      Array.from({ length: found < 0 ? a.length : found }, (_, j) => j),
    );
  } else if (kind === 'binary-search') {
    a.sort((x, y) => x - y);
    let left = 0,
      right = a.length - 1,
      found = -1;
    step(
      'Binary search requires sorted data. The input has been sorted in ascending order.',
      [],
      { left, right, target },
      0,
    );
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      step(
        `Inspect the middle index ${mid}: ${a[mid]}.`,
        [mid],
        { left, mid, right, target },
        2,
        a.flatMap((_, i) => (i < left || i > right ? [i] : [])),
      );
      if (a[mid] === target) {
        found = mid;
        step(`Found ${target} at sorted index ${mid}.`, [mid], { result: mid }, 3);
        break;
      }
      if (a[mid] < target) {
        left = mid + 1;
        step(
          `${a[mid]} is too small. Everything through index ${mid} can be skipped.`,
          [],
          { left, right, target },
          4,
          a.flatMap((_, i) => (i < left || i > right ? [i] : [])),
        );
      } else {
        right = mid - 1;
        step(
          `${a[mid]} is too large. Everything from index ${mid} can be skipped.`,
          [],
          { left, right, target },
          5,
          a.flatMap((_, i) => (i < left || i > right ? [i] : [])),
        );
      }
    }
    if (found < 0)
      step(
        `The search interval is empty. ${target} is not present.`,
        [],
        { result: -1, left, right },
        6,
        a.map((_, i) => i),
      );
  } else if (kind === 'bubble-sort') {
    step(
      'Compare neighboring values. Swap a pair when the left value is larger.',
      [],
      { comparisons: 0, swaps: 0 },
      0,
    );
    let comparisons = 0,
      swaps = 0;
    for (let end = a.length - 1; end > 0; end--) {
      let changed = false;
      for (let i = 0; i < end; i++) {
        comparisons++;
        step(
          `Compare ${a[i]} and ${a[i + 1]}.`,
          [i, i + 1],
          { comparisons, swaps },
          2,
          a.flatMap((_, j) => (j > end ? [j] : [])),
        );
        if (a[i] > a[i + 1]) {
          [a[i], a[i + 1]] = [a[i + 1], a[i]];
          swaps++;
          changed = true;
          step(
            `Swap this pair. Larger values move toward the right.`,
            [i, i + 1],
            { comparisons, swaps },
            3,
            a.flatMap((_, j) => (j > end ? [j] : [])),
          );
        }
      }
      if (!changed) break;
    }
    step(
      'The array is sorted. Every neighboring pair is in ascending order.',
      [],
      { comparisons, swaps },
      0,
      a.map((_, i) => i),
    );
  } else if (kind === 'two-pointers') {
    a.sort((x, y) => x - y);
    let left = 0,
      right = a.length - 1,
      found = false;
    step(
      'Sort the values, then start a pointer at each end. We are finding a pair of distinct positions.',
      [left, right],
      { left, right, target },
      0,
    );
    while (left < right) {
      const total = a[left] + a[right];
      step(
        `${a[left]} + ${a[right]} = ${total}. Compare with ${target}.`,
        [left, right],
        { left, right, total, target },
        2,
      );
      if (total === target) {
        found = true;
        step(
          `This pair adds up to ${target}.`,
          [left, right],
          { left, right, total, result: 'pair found' },
          3,
        );
        break;
      }
      if (total < target) {
        left++;
        step(
          'The sum is too small, so move the left pointer to a larger value.',
          [left, right],
          { left, right },
          4,
        );
      } else {
        right--;
        step(
          'The sum is too large, so move the right pointer to a smaller value.',
          [left, right],
          { left, right },
          5,
        );
      }
    }
    if (!found)
      step(
        'The pointers met. No pair of distinct positions adds to the target.',
        [],
        { result: 'no pair' },
        1,
      );
  } else if (kind === 'sliding-window') {
    const width = Math.min(3, a.length);
    let sum = a.slice(0, width).reduce((x, y) => x + y, 0),
      best = sum;
    step(
      `Start with a window of ${width} values. Its sum is ${sum}.`,
      Array.from({ length: width }, (_, i) => i),
      { width, sum, best },
      0,
    );
    for (let right = width; right < a.length; right++) {
      const outgoing = a[right - width],
        incoming = a[right];
      sum += incoming - outgoing;
      const active = Array.from({ length: width }, (_, i) => right - width + 1 + i);
      step(
        `Remove ${outgoing}, add ${incoming}. The window sum is now ${sum}.`,
        active,
        { width, outgoing, incoming, sum, best },
        3,
      );
      best = Math.max(best, sum);
      step(
        `Compare this sum with the best so far. The largest window sum seen is ${best}.`,
        active,
        { width, sum, best },
        4,
      );
    }
    step(`The largest sum of ${width} consecutive values is ${best}.`, [], { width, best }, 4);
  } else if (kind === 'stack' || kind === 'queue') {
    const collection: number[] = [];
    let processed = 0;
    step(`Begin with an empty ${kind}.`, [], { size: 0 }, 0, [], []);
    for (const value of a) {
      collection.push(value);
      step(
        `Add ${value} to the ${kind}.`,
        [collection.length - 1],
        { size: collection.length },
        1,
        [],
        collection,
      );
    }
    while (collection.length) {
      const value = kind === 'stack' ? collection.pop()! : collection.shift()!;
      processed++;
      step(
        `Remove ${value}: ${kind === 'stack' ? 'last in, first out' : 'first in, first out'}.`,
        [],
        { removed: value, size: collection.length, processed },
        3,
        [],
        collection,
      );
    }
  } else if (kind === 'recursion') {
    const n = Math.max(1, Math.min(7, Math.abs(Math.trunc(a[0]))));
    const calls: number[] = [];
    let result = 1;
    step(
      `Compute factorial(${n}). For readability, the first input is clamped to 1–7.`,
      [],
      { n, result },
      0,
      [],
      [],
    );
    for (let value = n; value >= 1; value--) {
      calls.push(value);
      step(
        `Call factorial(${value}). ${value === 1 ? 'This is the base case.' : 'Pause this call and solve the smaller problem.'}`,
        [calls.length - 1],
        { n: value, depth: calls.length },
        value === 1 ? 1 : 2,
        [],
        calls,
      );
    }
    while (calls.length) {
      const value = calls.pop()!;
      result *= value;
      step(
        `Return ${result} from factorial(${value}). The paused caller can now continue.`,
        calls.length ? [calls.length - 1] : [],
        { returned: result, depth: calls.length },
        value === 1 ? 1 : 2,
        [],
        calls,
      );
    }
  } else if (kind === 'dfs') {
    const stack = [0],
      visited: number[] = [];
    step(
      'Start at the root of this tree. The stack holds nodes waiting to be visited.',
      [0],
      { stack: '0' },
      0,
    );
    while (stack.length) {
      const node = stack.pop()!;
      visited.push(node);
      step(
        `Pop node ${node}, whose value is ${a[node]}.`,
        [node],
        { node, stack: stack.join(', ') || 'empty' },
        2,
        visited,
      );
      for (const child of [2 * node + 2, 2 * node + 1]) {
        if (child >= a.length) continue;
        stack.push(child);
        step(
          `Push child ${child}. Pushing the right child first leaves the left child on top.`,
          [node, child],
          { stack: stack.join(', ') },
          4,
          visited,
        );
      }
    }
    step(
      'Every node was visited once. Each left subtree was finished before its right sibling.',
      [],
      { order: visited.join(' → ') },
      1,
      visited,
    );
  } else if (kind === 'bfs') {
    const queue = [0],
      seen = new Set([0]),
      visited: number[] = [];
    step(
      'Explore this unweighted tree from node 0. Each node connects to its two children, when present.',
      [0],
      { queue: '0' },
      0,
    );
    while (queue.length) {
      const node = queue.shift()!;
      visited.push(node);
      step(
        `Visit node ${node} (value ${a[node]}). BFS visits by distance from the start.`,
        [node],
        { node, queue: queue.join(', ') || 'empty' },
        2,
        visited,
      );
      for (const next of [2 * node + 1, 2 * node + 2])
        if (next < a.length && !seen.has(next)) {
          seen.add(next);
          queue.push(next);
          step(
            `Discover node ${next} and put it at the back of the queue.`,
            [node, next],
            { queue: queue.join(', ') },
            5,
            visited,
          );
        }
    }
    step(
      'Every reachable node was visited once, level by level.',
      [],
      { order: visited.join(' → ') },
      1,
      visited,
    );
  } else if (kind === 'selection-sort') {
    step('Start Selection Sort: pick minimum from remaining unsorted suffix.', [0], { i: 0 }, 0);
    for (let i = 0; i < a.length - 1; i++) {
      let minI = i;
      step(
        `Assume index ${i} (${a[i]}) is minimum for position ${i}.`,
        [i],
        { i, minI },
        1,
        Array.from({ length: i }, (_, k) => k),
      );
      for (let j = i + 1; j < a.length; j++) {
        const better = a[j] < a[minI];
        if (better) minI = j;
        step(
          `Compare ${a[j]} with current min ${a[minI]}.`,
          [j, minI],
          { i, j, minI },
          3,
          Array.from({ length: i }, (_, k) => k),
        );
      }
      if (minI !== i) [a[i], a[minI]] = [a[minI], a[i]];
      step(
        `Swap smallest item ${a[i]} into sorted slot ${i}.`,
        [i, minI],
        { i, minI, placed: a[i] },
        4,
        Array.from({ length: i + 1 }, (_, k) => k),
      );
    }
    step(
      'Selection sort complete.',
      [],
      { sorted: a.length },
      4,
      a.map((_, k) => k),
    );
  } else if (kind === 'insertion-sort') {
    step(
      'Index 0 is trivially sorted; expand sorted prefix rightward.',
      [0],
      { sortedPrefix: 1 },
      0,
      [0],
    );
    for (let i = 1; i < a.length; i++) {
      const key = a[i];
      let j = i - 1;
      step(
        `Insert key = ${key} from index ${i} into sorted left prefix.`,
        [i],
        { i, key, j },
        1,
        Array.from({ length: i }, (_, k) => k),
      );
      while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j];
        j--;
        step(
          `Shift larger value ${a[j + 2]} right to make space for ${key}.`,
          [j + 1, j + 2],
          { key, j },
          3,
        );
      }
      a[j + 1] = key;
      step(
        `Place key = ${key} at sorted position ${j + 1}.`,
        [j + 1],
        { key, placedAt: j + 1 },
        4,
        Array.from({ length: i + 1 }, (_, k) => k),
      );
    }
    step(
      'Insertion sort complete.',
      [],
      { sorted: a.length },
      4,
      a.map((_, k) => k),
    );
  } else if (kind === 'merge-sort') {
    step(
      'Divide and conquer array recursively into single-element halves.',
      [],
      { length: a.length },
      0,
    );
    const ms = (l: number, r: number) => {
      if (l >= r) {
        step(`Base single element at index ${l}.`, [l], { l, r }, 1);
        return;
      }
      const mid = Math.floor((l + r) / 2);
      step(`Split [${l}..${r}] at mid = ${mid}.`, [l, mid, r], { l, mid, r }, 2);
      ms(l, mid);
      ms(mid + 1, r);
      const merged: number[] = [];
      let i = l,
        j = mid + 1;
      while (i <= mid && j <= r) merged.push(a[i] <= a[j] ? a[i++] : a[j++]);
      while (i <= mid) merged.push(a[i++]);
      while (j <= r) merged.push(a[j++]);
      for (let k = 0; k < merged.length; k++) a[l + k] = merged[k];
      step(
        `Merged sorted halves [${l}..${mid}] & [${mid + 1}..${r}].`,
        Array.from({ length: r - l + 1 }, (_, k) => l + k),
        { l, mid, r },
        4,
        Array.from({ length: r - l + 1 }, (_, k) => l + k),
        a,
        { aux: [{ label: 'Merged Buffer', items: merged }] },
      );
    };
    ms(0, a.length - 1);
    step(
      'Merge sort complete.',
      [],
      { length: a.length },
      4,
      a.map((_, k) => k),
    );
  } else if (kind === 'quick-sort') {
    step('Start Lomuto Quick Sort around rightmost pivot.', [], { length: a.length }, 0);
    const qs = (lo: number, hi: number) => {
      if (lo >= hi) {
        if (lo === hi)
          step(`Single element at ${lo} is trivially positioned.`, [lo], { lo, hi }, 1, [lo]);
        return;
      }
      const pivot = a[hi];
      let i = lo;
      step(`Choose pivot = ${pivot} at index ${hi}.`, [hi], { lo, hi, pivot, i }, 2, [], a, {
        pointers: { lo, hi, i, pivot: hi },
      });
      for (let j = lo; j < hi; j++) {
        if (a[j] <= pivot) {
          [a[i], a[j]] = [a[j], a[i]];
          i++;
          step(
            `${a[i - 1]} <= pivot (${pivot}): swap into left partition.`,
            [i - 1, j, hi],
            { lo, hi, pivot, i, j },
            3,
          );
        } else {
          step(
            `${a[j]} > pivot (${pivot}): keep on right partition.`,
            [j, hi],
            { lo, hi, pivot, i, j },
            3,
          );
        }
      }
      [a[i], a[hi]] = [a[hi], a[i]];
      step(`Place pivot ${pivot} in final sorted index ${i}.`, [i], { pivot, pivotIdx: i }, 4, [i]);
      qs(lo, i - 1);
      qs(i + 1, hi);
    };
    qs(0, a.length - 1);
    step(
      'Quick sort complete.',
      [],
      { length: a.length },
      4,
      a.map((_, k) => k),
    );
  } else if (kind === 'monotonic-stack') {
    const nge = Array<number>(a.length).fill(-1);
    const st: number[] = [];
    step(
      'Initialize empty monotonic decreasing index stack and NGE = [-1...].',
      [],
      { stack: '[]' },
      0,
      [],
      a,
      {
        aux: [
          { label: 'Stack (values)', items: [] },
          { label: 'Next Greater', items: nge },
        ],
      },
    );
    for (let i = 0; i < a.length; i++) {
      while (st.length && a[st[st.length - 1]] < a[i]) {
        const idx = st.pop()!;
        nge[idx] = a[i];
        step(
          `${a[i]} > ${a[idx]}: resolve Next Greater[${idx}] = ${a[i]} and pop.`,
          [idx, i],
          { i, resolved: idx, val: a[i] },
          3,
          [],
          a,
          {
            aux: [
              { label: 'Stack (values)', items: st.map((k) => a[k]) },
              { label: 'Next Greater', items: [...nge] },
            ],
          },
        );
      }
      st.push(i);
      step(
        `Push index ${i} (${a[i]}) onto decreasing stack.`,
        [i],
        { i, stackSize: st.length },
        4,
        [],
        a,
        {
          aux: [
            { label: 'Stack (values)', items: st.map((k) => a[k]) },
            { label: 'Next Greater', items: [...nge] },
          ],
        },
      );
    }
  } else if (kind === 'topological-sort') {
    const nodes = Math.max(4, Math.min(6, a.length + 1));
    const vals = Array.from({ length: nodes }, (_, idx) => idx);
    const edges: [number, number][] = [];
    for (let i = 0; i < nodes - 1; i++) edges.push([i, i + 1]);
    if (nodes >= 4) edges.push([0, 2]);
    const indeg = Array<number>(nodes).fill(0);
    const adj: number[][] = Array.from({ length: nodes }, () => []);
    for (const [u, v] of edges) {
      adj[u].push(v);
      indeg[v]++;
    }
    const q = vals.filter((u) => indeg[u] === 0);
    const order: number[] = [];
    step(
      'Count incoming prerequisites (indegree) and enqueue zero-indegree nodes.',
      q,
      { queue: q.join(',') },
      0,
      [],
      vals,
      {
        edges,
        aux: [
          { label: 'Queue', items: [...q] },
          { label: 'Order', items: [] },
        ],
      },
    );
    while (q.length) {
      const u = q.shift()!;
      order.push(u);
      step(
        `Emit node ${u} with zero remaining prerequisites.`,
        [u],
        { u, order: order.join(' -> ') },
        2,
        [...order],
        vals,
        {
          edges,
          aux: [
            { label: 'Queue', items: [...q] },
            { label: 'Order', items: [...order] },
          ],
        },
      );
      for (const v of adj[u]) {
        indeg[v]--;
        if (indeg[v] === 0) q.push(v);
        step(
          `Decrement indegree[${v}] to ${indeg[v]}.`,
          [u, v],
          { u, v, indegV: indeg[v] },
          4,
          [...order],
          vals,
          {
            edges,
            aux: [
              { label: 'Queue', items: [...q] },
              { label: 'Order', items: [...order] },
            ],
          },
        );
      }
    }
  } else if (kind === 'knapsack-dp') {
    const weights = a
      .slice(0, Math.min(4, a.length))
      .map((v) => Math.max(1, (Math.abs(v) % 4) + 1));
    const vals = a.slice(0, weights.length).map((v) => Math.max(2, Math.abs(v) % 12));
    const cap = 5;
    const rows = weights.length + 1;
    const grid: number[][] = Array.from({ length: rows }, () => Array<number>(cap + 1).fill(0));
    step(
      'Initialize 0/1 Knapsack DP table (rows = items, cols = capacity 0..5).',
      [],
      { items: weights.length, cap },
      0,
      [],
      weights,
      {
        grid: grid.map((r) => [...r]),
        gridActive: [[0, 0]],
        aux: [
          { label: 'Weights', items: weights },
          { label: 'Values', items: vals },
        ],
      },
    );
    for (let i = 1; i < rows; i++) {
      const wt = weights[i - 1],
        val = vals[i - 1];
      for (let w = 0; w <= cap; w++) {
        grid[i][w] = grid[i - 1][w];
        if (wt <= w) grid[i][w] = Math.max(grid[i][w], grid[i - 1][w - wt] + val);
      }
      step(
        `Item ${i} (weight=${wt}, val=${val}): fill row ${i}. Best at cap=${cap} is ${grid[i][cap]}.`,
        [i - 1],
        { item: i, wt, val, best: grid[i][cap] },
        4,
        [],
        weights,
        {
          grid: grid.map((r) => [...r]),
          gridActive: [[i, cap]],
          aux: [
            { label: 'Weights', items: weights },
            { label: 'Values', items: vals },
          ],
        },
      );
    }
  } else if (kind === 'edit-distance-dp') {
    const s = 'cat';
    const t = 'cut';
    const m = s.length,
      n = t.length;
    const grid: number[][] = Array.from({ length: m + 1 }, () => Array<number>(n + 1).fill(0));
    for (let i = 0; i <= m; i++) grid[i][0] = i;
    for (let j = 0; j <= n; j++) grid[0][j] = j;
    step(
      'Initialize base prefix conversion costs vs empty string.',
      [],
      { source: s, target: t },
      0,
      [],
      a,
      {
        grid: grid.map((r) => [...r]),
        gridActive: [[0, 0]],
      },
    );
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        if (s[i - 1] === t[j - 1]) {
          grid[i][j] = grid[i - 1][j - 1];
          step(
            `Match '${s[i - 1]}' == '${t[j - 1]}': copy diagonal dp[${i - 1}][${j - 1}] = ${grid[i][j]}.`,
            [],
            { i, j, cell: grid[i][j] },
            2,
            [],
            a,
            {
              grid: grid.map((r) => [...r]),
              gridActive: [[i, j]],
            },
          );
        } else {
          grid[i][j] = 1 + Math.min(grid[i - 1][j], grid[i][j - 1], grid[i - 1][j - 1]);
          step(
            `Mismatch '${s[i - 1]}' vs '${t[j - 1]}': 1 + min(up,left,diag) = ${grid[i][j]}.`,
            [],
            { i, j, cell: grid[i][j] },
            3,
            [],
            a,
            {
              grid: grid.map((r) => [...r]),
              gridActive: [[i, j]],
            },
          );
        }
      }
    }
    step(
      `Edit distance between "${s}" and "${t}" is ${grid[m][n]}.`,
      [],
      { distance: grid[m][n] },
      4,
      [],
      a,
      {
        grid: grid.map((r) => [...r]),
        gridActive: [[m, n]],
      },
    );
  } else {
    const size = Math.max(2, a.length);
    const dp = Array<number>(size).fill(0);
    dp[1] = 1;
    step(
      'Fibonacci starts with 0 and 1. Store each result so it can be reused.',
      [0, 1],
      { size },
      0,
      [],
      dp,
    );
    for (let i = 2; i < size; i++) {
      dp[i] = dp[i - 1] + dp[i - 2];
      step(
        `dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}.`,
        [i - 2, i - 1, i],
        { index: i, value: dp[i] },
        2,
        Array.from({ length: i - 2 }, (_, j) => j),
        dp,
      );
    }
    step(
      'The table stores every smaller result. No subproblem was recomputed.',
      [],
      { result: dp[size - 1] },
      3,
      dp.map((_, i) => i),
      dp,
    );
  }
  return trace;
}
