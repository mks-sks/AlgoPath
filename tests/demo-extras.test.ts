import { describe, expect, it } from 'vitest';
import {
  accessLru,
  analyzeDependencyGraph,
  buildAndQuerySegmentMax,
  computeMonotonicWindow,
  createLruState,
  solveResourceAllocation,
} from '@/lib/demo-extras';

describe('Real-World Connect V3 algorithm engines', () => {
  it('simulates O(1) LRU cache promotion and tail eviction', () => {
    let lru = createLruState(2);
    expect(lru.order.map((e) => e.key)).toEqual(['home', 'docs']);
    lru = accessLru(lru, 'docs');
    expect(lru.hits).toBe(2);
    expect(lru.order.map((e) => e.key)).toEqual(['docs', 'home']);
    lru = accessLru(lru, 'feed');
    expect(lru.misses).toBe(3);
    expect(lru.order.map((e) => e.key)).toEqual(['feed', 'docs']);
  });

  it('tracks monotonic sliding-window peak latency and evicts dominated values', () => {
    const res = computeMonotonicWindow([30, 80, 60, 50, 90], 3);
    expect(res.maxVal).toBe(90);
    expect(res.dequeIndices).toEqual([4]);
    expect(res.evictedDominated).toHaveLength(2);
  });

  it('computes optimal 0/1 knapsack cluster plan beating greedy ratio when fragmented', () => {
    const plan = solveResourceAllocation(
      [
        { id: 'big', name: 'Big', ram: 6, impact: 59 },
        { id: 'a', name: 'A', ram: 5, impact: 40 },
        { id: 'b', name: 'B', ram: 5, impact: 40 },
      ],
      10,
    );
    expect(plan.maxImpact).toBe(80);
    expect(plan.greedyImpact).toBe(59);
    expect(plan.selectedIds).toEqual(['a', 'b']);
  });

  it('answers range max queries with segment tree node classifications', () => {
    const q = buildAndQuerySegmentMax([10, 45, 22, 88, 17, 63, 30, 12], 1, 5);
    expect(q.maxVal).toBe(88);
    expect(q.nodesVisited).toBeLessThanOrEqual(11);
    expect(q.tree.some((n) => n.status === 'covered')).toBe(true);
  });

  it('distinguishes diamond DAGs from circular import cycles', () => {
    const dag = analyzeDependencyGraph(['a', 'b', 'c', 'd'], {
      a: ['b', 'c'],
      b: ['d'],
      c: ['d'],
      d: [],
    });
    expect(dag.hasCycle).toBe(false);
    expect(dag.buildOrder.indexOf('d')).toBeLessThan(dag.buildOrder.indexOf('a'));

    const cyclic = analyzeDependencyGraph(['a', 'b', 'c'], {
      a: ['b'],
      b: ['c'],
      c: ['a'],
    });
    expect(cyclic.hasCycle).toBe(true);
    expect(cyclic.cyclePath.length).toBeGreaterThanOrEqual(3);
  });
});
