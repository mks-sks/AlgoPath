import type { TestCase } from '@/lib/types';

export const hiddenTestsStage7: Record<string, TestCase[]> = {
  'design-lru-sim': [
    { input: '{"cap":2,"ops":[["get",1],["put",1,10],["put",1,20],["get",1]]}', output: '[-1,20]' },
    {
      input:
        '{"cap":2,"ops":[["put",2,1],["put",1,1],["put",2,3],["put",4,1],["get",1],["get",2]]}',
      output: '[-1,3]',
    },
    {
      input:
        '{"cap":3,"ops":[["put",1,1],["put",2,2],["put",3,3],["get",2],["put",4,4],["get",1],["get",3]]}',
      output: '[2,-1,3]',
    },
  ],
  'pattern-min-rooms': [
    { input: '{"intervals":[]}', output: '0' },
    { input: '{"intervals":[[1,10],[2,10],[3,10]]}', output: '3' },
    { input: '{"intervals":[[7,10],[2,4]]}', output: '1' },
  ],
  'pattern-kth-smallest-matrix': [
    { input: '{"matrix":[[1,2],[1,3]],"k":2}', output: '1' },
    { input: '{"matrix":[[1,2],[3,4]],"k":4}', output: '4' },
    { input: '{"matrix":[[-10,-5],[-4,0]],"k":3}', output: '-4' },
  ],
  'pattern-word-break-dict': [
    { input: '{"s":"applepenapple","wordDict":["apple","pen"]}', output: 'true' },
    {
      input: '{"s":"aaaaaaaaaaaaaaaaaaaaaab","wordDict":["a","aa","aaa","aaaa"]}',
      output: 'false',
    },
    { input: '{"s":"a","wordDict":[]}', output: 'false' },
  ],
  'boss-interview-max-profit-jobs': [
    { input: '{"startTime":[],"endTime":[],"profit":[]}', output: '0' },
    { input: '{"startTime":[1,1,1],"endTime":[2,3,4],"profit":[5,6,4]}', output: '6' },
    { input: '{"startTime":[1,2,3],"endTime":[2,3,4],"profit":[100,200,300]}', output: '600' },
  ],
  'oa-kadane-max-subarray': [
    { input: '{"nums":[1]}', output: '1' },
    { input: '{"nums":[5,4,-1,7,8]}', output: '23' },
    { input: '{"nums":[1000000000,1000000000,-1,1000000000]}', output: '2999999999' },
  ],
  'oa-stdio-query-sums': [
    { input: '1 1\n-7\n0 0\n', output: '-7' },
    { input: '4 3\n1 2 3 4\n0 0\n3 3\n0 3\n', output: '1\n4\n10' },
    { input: '2 1\n1000000000 1000000000\n0 1\n', output: '2000000000' },
  ],
  'oa-stdio-sort-dedup': [
    { input: '1\n1\n0\n', output: '0' },
    { input: '2\n4\n5 4 3 2\n4\n1 1 2 2\n', output: '2 3 4 5\n1 2' },
    { input: '1\n5\n-1 -3 -1 0 -3\n', output: '-3 -1 0' },
  ],
  'oa-merge-k-sorted': [
    { input: '{"lists":[]}', output: '[]' },
    { input: '{"lists":[[-5,0,5],[-10,1,2],[]]}', output: '[-10,-5,0,1,2,5]' },
    { input: '{"lists":[[1,1,1],[1,1]]}', output: '[1,1,1,1,1]' },
  ],
  'boss-oa-final-exam': [
    { input: '1\n5 3\n', output: '-2' },
    { input: '2\n10 10\n2 10\n', output: '6' },
    { input: '3\n1 1\n1 1\n1 1\n', output: '-3' },
  ],
};
