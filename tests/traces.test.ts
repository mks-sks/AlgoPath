import { describe, expect, it } from 'vitest';
import { buildTrace, parseValues, TRACE_CODE } from '../src/lib/traces';
import type { VisualizerKind } from '../src/lib/types';

describe('deterministic algorithm traces', () => {
  it('sorts negatives and duplicates without mutating the original input', () => {
    const input = [3, -1, 3, 0];
    const trace = buildTrace('bubble-sort', input);
    expect(trace.at(-1)?.values).toEqual([-1, 0, 3, 3]);
    expect(input).toEqual([3, -1, 3, 0]);
    expect(trace[0].values).toEqual(input);
  });
  it('linear search returns the first matching index and handles misses', () => {
    expect(buildTrace('linear-search', [4, 2, 4], 4).at(-1)?.variables.result).toBe(0);
    expect(buildTrace('linear-search', [4, 2], 9).at(-1)?.variables.result).toBe(-1);
  });
  it('binary search exposes sorting and finds edges without looping', () => {
    const trace = buildTrace('binary-search', [7, 1, 9, 3], 9);
    expect(trace[0].values).toEqual([1, 3, 7, 9]);
    expect(trace.at(-1)?.variables.result).toBe(3);
    expect(buildTrace('binary-search', [2], 1).at(-1)?.variables.result).toBe(-1);
  });
  it('uses two distinct positions for a two-pointer pair', () => {
    expect(buildTrace('two-pointers', [5], 10).at(-1)?.variables.result).toBe('no pair');
    expect(buildTrace('two-pointers', [5, 5], 10).at(-1)?.variables.result).toBe('pair found');
  });
  it('computes fixed-width window maxima including all-negative arrays', () => {
    expect(buildTrace('sliding-window', [-8, -2, -4, -1]).at(-1)?.variables.best).toBe(-7);
    expect(buildTrace('sliding-window', [2]).at(-1)?.variables.best).toBe(2);
  });
  it('distinguishes stack and queue removal order', () => {
    const removed = (kind: VisualizerKind) =>
      buildTrace(kind, [3, 7, 4])
        .filter((s) => 'removed' in s.variables)
        .map((s) => s.variables.removed);
    expect(removed('stack')).toEqual([4, 7, 3]);
    expect(removed('queue')).toEqual([3, 7, 4]);
  });
  it('unwinds recursive factorial frames correctly', () => {
    expect(buildTrace('recursion', [5]).at(-1)?.variables.returned).toBe(120);
  });
  it('visits BFS nodes once in breadth-first order', () => {
    const end = buildTrace('bfs', [9, 5, 1, 8, 4, 3, 7]).at(-1)!;
    expect(end.visited).toEqual([0, 1, 2, 3, 4, 5, 6]);
  });
  it('computes DP values from previously stored values', () => {
    expect(buildTrace('dp', [1, 2, 3, 4, 5, 6, 7]).at(-1)?.values).toEqual([0, 1, 1, 2, 3, 5, 8]);
  });
  it('visits the left subtree before its right sibling during DFS', () => {
    const end = buildTrace('dfs', [9, 5, 1, 8, 4, 3, 7]).at(-1)!;
    expect(end.visited).toEqual([0, 1, 3, 4, 2, 5, 6]);
  });
  it('every trace has valid code-line highlights and independent snapshots', () => {
    for (const kind of Object.keys(TRACE_CODE) as VisualizerKind[]) {
      const trace = buildTrace(kind, [3, 1, 4]);
      expect(trace.length).toBeGreaterThan(1);
      for (const step of trace) {
        expect(step.line).toBeGreaterThanOrEqual(0);
        expect(step.line).toBeLessThan(TRACE_CODE[kind].length);
      }
      expect(trace[0].values).not.toBe(trace[1].values);
    }
  });
  it('validates custom input instead of silently changing invalid values', () => {
    expect(parseValues('3, -2, 0')).toEqual([3, -2, 0]);
    for (const value of ['', '1,banana', '1.2', '1000']) expect(() => parseValues(value)).toThrow();
  });
});
