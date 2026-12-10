import type { TraceStep } from './types';
export const extraCode = {
  inorder: [
    'visit(i):',
    '    if i is absent: return',
    '    visit(left(i))',
    '    emit(value[i])',
    '    visit(right(i))',
  ],
  segment: [
    'build(left, right):',
    '    if left == right: return values[left]',
    '    mid = floor((left + right) / 2)',
    '    a = build(left, mid); b = build(mid + 1, right)',
    '    return max(a, b)',
  ],
  greedy: [
    'sort intervals by finish time',
    'for each interval (start, finish):',
    '    if start < lastFinish: continue',
    '    select interval and update lastFinish',
  ],
  trie: [
    'root = empty node',
    'for each label:',
    '    for each character: follow or create child',
    '        increment that node’s frequency',
  ],
  kmp: [
    'build border table for pattern',
    'for each text symbol:',
    '    while mismatch: fall back to previous border',
    '    if equal: extend match',
    '    if complete: emit match and reuse longest border',
  ],

  'linked-list': [
    'prev = null; node = head',
    'while node exists:',
    '    following = next[node]',
    '    next[node] = prev',
    '    prev, node = node, following',
    'head = prev',
  ],
  backtracking: [
    'search(index, chosen):',
    '    if index == n: emit(chosen); return',
    '    search(index + 1, chosen)',
    '    chosen.append(values[index])',
    '    search(index + 1, chosen); chosen.pop()',
  ],
  'shortest-path': [
    'distance[start] = 0',
    'pick unsettled node with smallest distance',
    'settle node',
    'for each outgoing edge:',
    '    distance[v] = min(distance[v], distance[u] + weight)',
  ],
  'union-find': [
    'parent[i] = i; size[i] = 1',
    'for (u, v) in connections:',
    '    a, b = find(u), find(v)',
    '    if a != b: attach smaller tree to larger',
    'return number of components',
  ],
  prefix: [
    'prefix = [0]',
    'for value in values:',
    '    prefix.append(prefix[-1] + value)',
    'return prefix',
  ],
  heap: [
    'heap = []',
    'for value in values:',
    '    append value at last index',
    '    while child < parent: swap and move up',
  ],
  fenwick: [
    'tree = zeros(n + 1)',
    'for each input index i:',
    '    j = i + 1',
    '    while j <= n: tree[j] += value; j += j & -j',
  ],
} as const;
export type ExtraKind = keyof typeof extraCode;
export function extraTrace(kind: ExtraKind, values: number[]): TraceStep[] {
  const steps: TraceStep[] = [];
  const add = (
    message: string,
    line: number,
    active: number[],
    variables: TraceStep['variables'],
    view = values,
    visited: number[] = [],
  ) =>
    steps.push({
      message,
      line,
      active: [...active],
      variables: { ...variables },
      values: [...view],
      visited: [...visited],
    });
  const n = values.length;
  if (kind === 'segment') {
    const build = (left: number, right: number): number => {
      if (left === right) {
        add('A leaf takes its server load.', 1, [left], { left, right, peak: values[left] });
        return values[left];
      }
      const mid = Math.floor((left + right) / 2);
      add('Split this interval into disjoint children.', 2, [left, right], { left, right, mid });
      const peak = Math.max(build(left, mid), build(mid + 1, right));
      add('Combine the child maxima for this interval.', 4, [left, right], { left, right, peak });
      return peak;
    };
    if (n) build(0, n - 1);
  } else if (kind === 'inorder') {
    const seen: number[] = [];
    const visit = (i: number) => {
      if (i >= n) return;
      add(
        'Descend into the left subtree of this node.',
        2,
        [i],
        { node: i, output: seen.map((j) => values[j]).join(', ') },
        values,
        seen,
      );
      visit(2 * i + 1);
      seen.push(i);
      add(
        'Emit this node after visiting its left subtree.',
        3,
        [i],
        { node: i, output: seen.map((j) => values[j]).join(', ') },
        values,
        seen,
      );
      add('Descend into the right subtree.', 4, [i], { node: i, right: 2 * i + 2 }, values, seen);
      visit(2 * i + 2);
    };
    add(
      'Input lists a complete binary tree in level order. Children of i are 2i+1 and 2i+2.',
      0,
      [],
      { nodes: n },
    );
    visit(0);
  } else if (kind === 'greedy') {
    const intervals = values
      .map((v, i) => ({ i, start: i, end: i + 1 + (Math.abs(v) % 6) }))
      .sort((a, b) => a.end - b.end || a.i - b.i);
    let last = -1;
    const kept: number[] = [];
    add(
      'Each position i creates meeting [i, i+1+abs(value)%6). Process meetings by finish time.',
      0,
      [],
      { order: intervals.map((t) => t.i).join(', ') },
    );
    for (const t of intervals) {
      const fits = t.start >= last;
      add(
        fits
          ? 'This meeting fits after the previous finish.'
          : 'This meeting overlaps a selected interval.',
        1,
        [t.i],
        { start: t.start, end: t.end, lastFinish: last },
        values,
        kept,
      );
      if (fits) {
        kept.push(t.i);
        last = t.end;
        add(
          'Select this meeting.',
          3,
          [t.i],
          { lastFinish: last, selected: kept.length },
          values,
          kept,
        );
      }
    }
  } else if (kind === 'trie') {
    type TrieNode = { count: number; children: Map<string, TrieNode> };
    const root: TrieNode = { count: 0, children: new Map() };
    let nodes = 0;
    add('Insert each decimal label into the trie, one character at a time.', 0, [], { nodes });
    values.forEach((value, index) => {
      let node = root,
        prefix = '';
      for (const character of String(value)) {
        prefix += character;
        let child = node.children.get(character);
        const created = !child;
        if (!child) {
          child = { count: 0, children: new Map() };
          node.children.set(character, child);
          nodes++;
        }
        node = child;
        add(
          created ? 'Create a child for this prefix.' : 'Follow the existing child.',
          2,
          [index],
          { prefix, nodes },
        );
        node.count++;
        add('Record one more label with this prefix.', 3, [index], {
          prefix,
          count: node.count,
          nodes,
        });
      }
    });
  } else if (kind === 'kmp') {
    const pattern = values.slice(0, Math.min(3, n)),
      border = pattern.map(() => 0);
    let j = 0,
      hits = 0;
    for (let i = 1; i < pattern.length; i++) {
      while (j && pattern[i] !== pattern[j]) j = border[j - 1];
      if (pattern[i] === pattern[j]) j++;
      border[i] = j;
    }
    add(
      'Search the sequence for its first three symbols (or fewer). The border table permits overlaps.',
      0,
      [],
      { pattern: pattern.join(', '), border: border.join(', ') },
    );
    j = 0;
    values.forEach((v, i) => {
      while (j && v !== pattern[j]) {
        j = border[j - 1];
        add('Fall back to the longest remaining border.', 2, [i], { matched: j });
      }
      if (v === pattern[j]) j++;
      add('Compare the next text symbol.', 3, [i], { matched: j });
      if (j === pattern.length) {
        hits++;
        j = border[j - 1];
        add('A full match ends here. Reuse its longest border.', 4, [i], { hits, matched: j });
      }
    });
  } else if (kind === 'linked-list') {
    const links = values.map((_, i) => (i + 1 < n ? i + 1 : -1));
    let prev = -1,
      node = 0;
    const display = () => links.map((x) => (x < 0 ? '∅' : x)).join(' → ');
    add('The cells hold node values. Next pointers below are indexed by node ID.', 0, [0], {
      next: display(),
    });
    while (node >= 0) {
      const following = links[node];
      add('Save the next node before changing the link.', 2, [node], {
        node,
        following,
        prev,
        next: display(),
      });
      links[node] = prev;
      add('Point this node back to its predecessor.', 3, [node], { node, prev, next: display() });
      prev = node;
      node = following;
    }
    add('The previous tail is now the head of the reversed list.', 5, [prev], {
      head: prev,
      next: display(),
    });
  } else if (kind === 'prefix') {
    const p = [0];
    add('Start with the sum of zero values.', 0, [], { prefix: '0' });
    values.forEach((v, i) => {
      p.push(p[i] + v);
      add('Append the sum through index ' + i + '.', 2, [i], {
        sum: p[i + 1],
        prefix: p.join(', '),
      });
    });
  } else if (kind === 'heap') {
    const heap: number[] = [];
    add('Insert values into a binary min-heap.', 0, [], {}, []);
    for (const value of values) {
      heap.push(value);
      let i = heap.length - 1;
      add('Append the new value at the next leaf.', 2, [i], { value }, heap);
      while (i > 0) {
        const p = Math.floor((i - 1) / 2);
        if (heap[p] <= heap[i]) break;
        [heap[p], heap[i]] = [heap[i], heap[p]];
        add('Swap the smaller child with its parent.', 3, [p, i], { child: i, parent: p }, heap);
        i = p;
      }
    }
  } else if (kind === 'fenwick') {
    const tree = Array<number>(n + 1).fill(0);
    add(
      'The cells show tree slots 1 through n. Each stores a power-of-two suffix sum.',
      0,
      [],
      {},
      tree.slice(1),
    );
    values.forEach((v, i) => {
      for (let j = i + 1; j <= n; j += j & -j) {
        tree[j] += v;
        add(
          'Add the value to the interval ending at slot ' + j + '.',
          3,
          [j - 1],
          { slot: j, value: v, intervalStart: j - (j & -j) + 1 },
          tree.slice(1),
        );
      }
    });
  } else if (kind === 'backtracking') {
    const a = values.slice(0, 4),
      chosen: number[] = [];
    let count = 0;
    add(
      'Enumerate subsets of the first four input positions, or fewer for shorter inputs.',
      0,
      [],
      { chosen: '[]' },
      a,
    );
    function visit(i: number) {
      if (i === a.length) {
        add(
          'Emit the current choice.',
          1,
          [...chosen],
          { subset: JSON.stringify(chosen.map((j) => a[j])), count: ++count },
          a,
        );
        return;
      }
      add('Explore the branch that skips this position.', 2, [i], { index: i }, a);
      visit(i + 1);
      chosen.push(i);
      add('Include this value for the second branch.', 3, [...chosen], { index: i }, a);
      visit(i + 1);
      chosen.pop();
      add(
        'Undo the choice before returning to the caller.',
        4,
        [...chosen],
        { index: i, count },
        a,
      );
    }
    visit(0);
  } else if (kind === 'union-find') {
    const parent = values.map((_, i) => i),
      size = values.map(() => 1);
    let groups = n;
    const root = (v: number) => {
      while (parent[v] !== v) v = parent[v];
      return v;
    };
    add(
      'Each cell is a device. Each input value links its index to abs(value) modulo n.',
      0,
      [],
      { groups },
      parent,
    );
    values.forEach((value, u) => {
      const v = Math.abs(value) % n;
      let a = root(u),
        b = root(v);
      add(
        'Find the roots of devices ' + u + ' and ' + v + '.',
        2,
        [u, v],
        { rootU: a, rootV: b, groups },
        parent,
      );
      if (a !== b) {
        if (size[a] < size[b]) [a, b] = [b, a];
        parent[b] = a;
        size[a] += size[b];
        groups--;
        add('Attach the smaller group to the larger root.', 3, [a, b], { groups }, parent);
      }
    });
    add('The remaining roots identify separate groups.', 4, [], { groups }, parent);
  } else {
    const weight = (i: number) => Math.abs(values[i % n]);
    const edges = [
      [0, 1, weight(0)],
      [0, 2, weight(1)],
      [1, 2, weight(2)],
      [1, 3, weight(3)],
      [2, 3, weight(4)],
    ];
    const adjacency = Array.from({ length: 4 }, () => [] as number[][]);
    for (const [u, v, w] of edges) adjacency[u].push([v, w]);
    const done = new Set<number>();
    const dist = [0, Infinity, Infinity, Infinity],
      settled: number[] = [];
    const snapshot = () => dist.map((v) => (Number.isFinite(v) ? v : -1));
    add(
      'Four relay nodes. Cells show distances from 0; −1 denotes infinity. Input values set the five nonnegative edge weights.',
      0,
      [0],
      { edges: edges.map(([u, v, w]) => u + '→' + v + '(' + w + ')').join(', ') },
      snapshot(),
    );
    while (settled.length < 4) {
      const u = [0, 1, 2, 3]
        .filter((i) => !done.has(i))
        .reduce((best, i) => (dist[i] < dist[best] ? i : best));
      done.add(u);
      settled.push(u);
      add(
        'Settle the nearest unvisited node.',
        2,
        [u],
        { node: u, distance: dist[u] },
        snapshot(),
        settled,
      );
      for (const [v, w] of adjacency[u]) {
        const before = dist[v];
        dist[v] = Math.min(before, dist[u] + w);
        add(
          'Compare the stored distance with the route through ' + u + '.',
          4,
          [u, v],
          { weight: w, candidate: dist[u] + w, changed: dist[v] < before ? 'yes' : 'no' },
          snapshot(),
          settled,
        );
      }
    }
  }
  return steps;
}
