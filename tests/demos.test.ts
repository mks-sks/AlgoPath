import { describe, expect, it } from 'vitest';
import {
  findBudgetPairs,
  autocomplete,
  editDistance,
  shortestGridPath,
  MinHeap,
  allowRequest,
} from '../src/lib/demo-algorithms';
describe('real-world demos use real algorithms', () => {
  it('finds all pairs, including duplicate prices, without reusing one item', () => {
    expect(findBudgetPairs([5, 5, 5], 10)).toEqual([
      [0, 1],
      [0, 2],
      [1, 2],
    ]);
    expect(findBudgetPairs([5], 10)).toEqual([]);
  });
  it('retrieves trie prefixes case-insensitively', () => {
    expect(autocomplete(['apple', 'apricot', 'banana'], 'AP')).toEqual(['apple', 'apricot']);
    expect(autocomplete(['apple'], 'z')).toEqual([]);
  });
  it('computes edit distance including empty strings', () => {
    expect(editDistance('kitten', 'sitting').at(-1)?.at(-1)).toBe(3);
    expect(editDistance('', 'cat').at(-1)?.at(-1)).toBe(3);
    expect(editDistance('a', 'a').at(-1)?.at(-1)).toBe(0);
  });
  it('finds an unweighted shortest path around obstacles', () => {
    const path = shortestGridPath(3, 3, new Set([1, 4]));
    expect(path).toEqual([0, 3, 6, 7, 8]);
    expect(shortestGridPath(3, 3, new Set([1, 3]))).toEqual([]);
  });
  it('a binary heap orders jobs by priority then FIFO ties', () => {
    const heap = new MinHeap();
    heap.push({ id: 1, name: 'A', priority: 2 });
    heap.push({ id: 2, name: 'B', priority: 1 });
    heap.push({ id: 3, name: 'C', priority: 1 });
    expect([heap.pop()?.name, heap.pop()?.name, heap.pop()?.name, heap.pop()]).toEqual([
      'B',
      'C',
      'A',
      undefined,
    ]);
  });
  it('rejects requests at capacity and expires exact window boundaries', () => {
    expect(allowRequest([0, 1, 2], 3).allowed).toBe(false);
    expect(allowRequest([0, 1, 2], 10)).toEqual({ allowed: true, requests: [1, 2, 10] });
  });
});
