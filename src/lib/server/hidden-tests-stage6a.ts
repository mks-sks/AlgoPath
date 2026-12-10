import type { TestCase } from '@/lib/types';

export const hiddenTestsStage6a: Record<string, TestCase[]> = {
  'dp-climbing-stairs': [
    { input: '{"n":0}', output: '1' },
    { input: '{"n":1}', output: '1' },
    { input: '{"n":45}', output: '836311896' },
  ],
  'dp-house-robber': [
    { input: '{"nums":[]}', output: '0' },
    { input: '{"nums":[9]}', output: '9' },
    { input: '{"nums":[2,1,1,2]}', output: '4' },
  ],
  'dp-unique-paths-obstacles': [
    { input: '{"grid":[[0]]}', output: '1' },
    { input: '{"grid":[[0,0],[0,1]]}', output: '0' },
    { input: '{"grid":[[0,0,0],[0,0,0]]}', output: '3' },
  ],
  'dp-coin-change': [
    { input: '{"coins":[1],"amount":0}', output: '0' },
    { input: '{"coins":[186,419,83,408],"amount":6249}', output: '20' },
    { input: '{"coins":[3,5],"amount":4}', output: '-1' },
  ],
  'dp-01-knapsack': [
    { input: '{"weights":[],"values":[],"capacity":10}', output: '0' },
    { input: '{"weights":[2,2,3],"values":[6,10,12],"capacity":5}', output: '22' },
    { input: '{"weights":[4,5,1],"values":[1,2,3],"capacity":4}', output: '3' },
  ],
  'dp-lis-length': [
    { input: '{"nums":[]}', output: '0' },
    { input: '{"nums":[5,4,3,2,1]}', output: '1' },
    { input: '{"nums":[0,1,0,3,2,3]}', output: '4' },
  ],
  'dp-lcs-length': [
    { input: '{"text1":"","text2":"abc"}', output: '0' },
    { input: '{"text1":"abc","text2":"abc"}', output: '3' },
    { input: '{"text1":"bl","text2":"yby"}', output: '1' },
  ],
  'dp-stock-cooldown': [
    { input: '{"prices":[]}', output: '0' },
    { input: '{"prices":[5,4,3,2]}', output: '0' },
    { input: '{"prices":[6,1,3,2,4,7]}', output: '6' },
  ],
  'dp-interval-burst-balloons': [
    { input: '{"nums":[]}', output: '0' },
    { input: '{"nums":[9]}', output: '9' },
    { input: '{"nums":[7,9,8,0,7]}', output: '1001' },
  ],
  'boss-dp-bitmask-tsp': [
    { input: '{"dist":[[0,5],[6,0]]}', output: '11' },
    { input: '{"dist":[[0,1,10],[10,0,2],[3,10,0]]}', output: '6' },
    { input: '{"dist":[[0]]}', output: '0' },
  ],
};
