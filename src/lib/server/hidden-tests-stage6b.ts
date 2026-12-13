import type { TestCase } from '@/lib/types';

export const hiddenTestsStage6b: Record<string, TestCase[]> = {
  'adv-graph-mst-cost': [
    { input: '{"n":1,"edges":[]}', output: '0' },
    { input: '{"n":2,"edges":[[0,1,1000000000]]}', output: '1000000000' },
    { input: '{"n":4,"edges":[[0,1,10],[0,2,6],[0,3,5],[1,3,15],[2,3,4]]}', output: '19' },
  ],
  'adv-graph-scc-count': [
    { input: '{"n":0,"edges":[]}', output: '0' },
    { input: '{"n":3,"edges":[[0,1],[1,2],[2,0]]}', output: '1' },
    { input: '{"n":4,"edges":[[0,1],[1,0],[2,3]]}', output: '3' },
  ],
  'adv-graph-bridges-count': [
    { input: '{"n":2,"edges":[[0,1]]}', output: '1' },
    { input: '{"n":4,"edges":[[0,1],[1,2],[2,3]]}', output: '3' },
    { input: '{"n":4,"edges":[[0,1],[1,2],[2,3],[3,0]]}', output: '0' },
  ],
  'adv-graph-eulerian-check': [
    { input: '{"n":3,"edges":[]}', output: 'true' },
    { input: '{"n":5,"edges":[[0,1],[1,0],[2,3],[3,4]]}', output: 'false' },
    { input: '{"n":4,"edges":[[0,1],[1,2],[2,0]]}', output: 'true' },
  ],
  'boss-adv-graph-min-cost-points': [
    { input: '{"points":[]}', output: '0' },
    { input: '{"points":[[0,0]]}', output: '0' },
    { input: '{"points":[[2,-3],[-17,-8],[13,8],[-17,-15]]}', output: '53' },
  ],
  'rt-range-sum-mutable': [
    { input: '{"nums":[0,0,0],"ops":[["sum",0,2],["set",2,10],["sum",1,2]]}', output: '[0,10]' },
    {
      input:
        '{"nums":[1000000000,1000000000],"ops":[["sum",0,1],["set",0,-1000000000],["sum",0,1]]}',
      output: '[2000000000,0]',
    },
    { input: '{"nums":[5,-3,2,8],"ops":[["sum",1,3],["set",2,0],["sum",0,3]]}', output: '[7,10]' },
  ],
  'rt-smaller-after-self': [
    { input: '{"nums":[]}', output: '[]' },
    { input: '{"nums":[5,4,3,2,1]}', output: '[4,3,2,1,0]' },
    { input: '{"nums":[1,2,3,4]}', output: '[0,0,0,0]' },
  ],
  'boss-rt-lazy-range-add': [
    { input: '{"nums":[5],"ops":[["sum",0,0],["add",0,0,7],["sum",0,0]]}', output: '[5,12]' },
    {
      input: '{"nums":[1,1,1,1,1],"ops":[["add",0,4,2],["add",1,3,-1],["sum",0,4],["sum",2,2]]}',
      output: '[12,2]',
    },
    { input: '{"nums":[-5,5],"ops":[["add",0,1,1000000000],["sum",0,1]]}', output: '[2000000000]' },
  ],
  'str-repeated-dna-hash': [
    { input: '{"s":"ACGT"}', output: '[]' },
    { input: '{"s":"ACGTACGTAC"}', output: '[]' },
    { input: '{"s":"ACGTACGTACGT"}', output: '[]' },
    { input: '{"s":"AAAAAAAAAAACGTAAAAAAAAAA"}', output: '["AAAAAAAAAA"]' },
  ],
  'str-kmp-happy-prefix': [
    { input: '{"s":""}', output: '""' },
    { input: '{"s":"a"}', output: '""' },
    { input: '{"s":"aaaa"}', output: '"aaa"' },
  ],
  'str-z-array-sum': [
    { input: '{"s":""}', output: '0' },
    { input: '{"s":"abacaba"}', output: '12' },
    { input: '{"s":"abcdef"}', output: '6' },
  ],
  'boss-str-shortest-palindrome': [
    { input: '{"s":""}', output: '""' },
    { input: '{"s":"racecar"}', output: '"racecar"' },
    { input: '{"s":"abb"}', output: '"bbabb"' },
  ],
};
