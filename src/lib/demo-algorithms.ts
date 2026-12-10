export function findBudgetPairs(prices: number[], budget: number): [number, number][] {
  const seen = new Map<number, number[]>();
  const pairs: [number, number][] = [];
  prices.forEach((price, index) => {
    for (const previous of seen.get(budget - price) ?? []) pairs.push([previous, index]);
    seen.set(price, [...(seen.get(price) ?? []), index]);
  });
  return pairs;
}
export function autocomplete(words: string[], prefix: string): string[] {
  type Node = { children: Map<string, Node>; word?: string };
  const root: Node = { children: new Map() };
  for (const word of words) {
    let node = root;
    for (const letter of word.toLowerCase()) {
      if (!node.children.has(letter)) node.children.set(letter, { children: new Map() });
      node = node.children.get(letter)!;
    }
    node.word = word;
  }
  let node = root;
  for (const letter of prefix.toLowerCase()) {
    const child = node.children.get(letter);
    if (!child) return [];
    node = child;
  }
  const result: string[] = [];
  function visit(current: Node) {
    if (current.word) result.push(current.word);
    for (const child of current.children.values()) visit(child);
  }
  visit(node);
  return result.sort();
}
export function editDistance(a: string, b: string): number[][] {
  const table = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) table[i][0] = i;
  for (let j = 0; j <= b.length; j++) table[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      table[i][j] =
        a[i - 1] === b[j - 1]
          ? table[i - 1][j - 1]
          : 1 + Math.min(table[i - 1][j], table[i][j - 1], table[i - 1][j - 1]);
  return table;
}
export function shortestGridPath(
  rows: number,
  cols: number,
  walls: Set<number>,
  start = 0,
  end = rows * cols - 1,
): number[] {
  if (walls.has(start) || walls.has(end)) return [];
  const queue = [start],
    previous = new Map<number, number | null>([[start, null]]);
  let head = 0;
  while (head < queue.length) {
    const current = queue[head++];
    if (current === end) {
      const path: number[] = [];
      let item: number | null = current;
      while (item !== null) {
        path.push(item);
        item = previous.get(item) ?? null;
      }
      return path.reverse();
    }
    const row = Math.floor(current / cols),
      col = current % cols;
    for (const [r, c] of [
      [row - 1, col],
      [row + 1, col],
      [row, col - 1],
      [row, col + 1],
    ]) {
      const next = r * cols + c;
      if (r >= 0 && r < rows && c >= 0 && c < cols && !walls.has(next) && !previous.has(next)) {
        previous.set(next, current);
        queue.push(next);
      }
    }
  }
  return [];
}
export interface PriorityJob {
  id: number;
  name: string;
  priority: number;
}
export class MinHeap {
  items: PriorityJob[] = [];
  private less(a: PriorityJob, b: PriorityJob) {
    return a.priority < b.priority || (a.priority === b.priority && a.id < b.id);
  }
  push(job: PriorityJob) {
    this.items.push(job);
    let i = this.items.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (!this.less(this.items[i], this.items[p])) break;
      [this.items[i], this.items[p]] = [this.items[p], this.items[i]];
      i = p;
    }
  }
  pop(): PriorityJob | undefined {
    const first = this.items[0],
      last = this.items.pop();
    if (this.items.length && last) {
      this.items[0] = last;
      let i = 0;
      for (;;) {
        let smallest = i;
        for (const child of [i * 2 + 1, i * 2 + 2])
          if (child < this.items.length && this.less(this.items[child], this.items[smallest]))
            smallest = child;
        if (smallest === i) break;
        [this.items[i], this.items[smallest]] = [this.items[smallest], this.items[i]];
        i = smallest;
      }
    }
    return first;
  }
}
export function allowRequest(
  requests: number[],
  now: number,
  limit = 3,
  window = 10,
): { allowed: boolean; requests: number[] } {
  const current = requests.filter((time) => time > now - window && time <= now);
  return current.length < limit
    ? { allowed: true, requests: [...current, now] }
    : { allowed: false, requests: current };
}
