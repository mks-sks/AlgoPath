import type { TestCase } from '@/lib/types';

export const hiddenTestsStage5b: Record<string, TestCase[]> = {
  'graph-indegree-sink': [
    { input: '{"n":1,"trust":[]}', output: '1' },
    { input: '{"n":2,"trust":[[1,2]]}', output: '2' },
    { input: '{"n":3,"trust":[[1,2],[2,3]]}', output: '-1' },
  ],
  'graph-bipartite-check': [
    { input: '{"graph":[]}', output: 'true' },
    { input: '{"graph":[[]]}', output: 'true' },
    { input: '{"graph":[[1],[0],[3,4],[2,4],[2,3]]}', output: 'false' },
  ],
  'graph-course-order': [
    { input: '{"n":1,"prerequisites":[]}', output: '[0]' },
    { input: '{"n":3,"prerequisites":[]}', output: '[0,1,2]' },
    { input: '{"n":3,"prerequisites":[[0,1],[1,2],[2,0]]}', output: '[]' },
  ],
  'graph-island-count-grid': [
    { input: '{"grid":[]}', output: '0' },
    { input: '{"grid":[[1]]}', output: '1' },
    { input: '{"grid":[[1,0,1],[0,1,0],[1,0,1]]}', output: '5' },
  ],
  'boss-graph-word-ladder': [
    { input: '{"beginWord":"a","endWord":"c","wordList":["a","b","c"]}', output: '2' },
    { input: '{"beginWord":"hot","endWord":"dog","wordList":["hot","dog"]}', output: '0' },
    {
      input:
        '{"beginWord":"red","endWord":"tax","wordList":["ted","tex","red","tax","tad","den","rex","pee"]}',
      output: '4',
    },
  ],
  'sp-bellman-k-stops': [
    {
      input: '{"n":3,"flights":[[0,1,100],[1,2,100],[0,2,500]],"src":0,"dst":2,"k":1}',
      output: '200',
    },
    { input: '{"n":2,"flights":[],"src":0,"dst":1,"k":0}', output: '-1' },
    { input: '{"n":3,"flights":[[0,1,1],[1,2,1]],"src":1,"dst":1,"k":0}', output: '0' },
  ],
  'sp-floyd-threshold': [
    {
      input: '{"n":5,"edges":[[0,1,2],[0,4,8],[1,2,3],[1,4,2],[2,3,1],[3,4,1]],"threshold":2}',
      output: '0',
    },
    { input: '{"n":1,"edges":[],"threshold":1}', output: '0' },
    { input: '{"n":3,"edges":[[0,1,1],[1,2,1]],"threshold":1}', output: '2' },
  ],
  'sp-network-delay': [
    { input: '{"n":1,"times":[],"k":0}', output: '0' },
    { input: '{"n":3,"times":[[0,1,4],[0,2,1],[2,1,2]],"k":0}', output: '3' },
    { input: '{"n":3,"times":[[0,1,5]],"k":0}', output: '-1' },
  ],
  'boss-sp-count-shortest-ways': [
    { input: '{"n":1,"roads":[]}', output: '1' },
    {
      input:
        '{"n":7,"roads":[[0,6,7],[0,1,2],[1,2,3],[1,3,3],[6,3,3],[3,5,1],[6,5,1],[2,5,1],[0,4,5],[4,6,2]]}',
      output: '4',
    },
    { input: '{"n":2,"roads":[[1,0,1000000000]]}', output: '1' },
  ],
  'uf-redundant-edge': [
    { input: '{"edges":[[1,2],[2,3],[1,3]]}', output: '[1,3]' },
    { input: '{"edges":[[1,2],[1,3],[2,3]]}', output: '[2,3]' },
    { input: '{"edges":[[1,2],[2,3],[3,4],[2,4]]}', output: '[2,4]' },
  ],
  'uf-satisfiability-eq': [
    { input: '{"equations":[]}', output: 'true' },
    { input: '{"equations":["a!=a"]}', output: 'false' },
    { input: '{"equations":["c==c","b==d","x!=z"]}', output: 'true' },
  ],
  'uf-earliest-friends': [
    { input: '{"n":1,"logs":[]}', output: '0' },
    { input: '{"n":3,"logs":[[100,0,1],[50,1,2],[10,0,2]]}', output: '50' },
    { input: '{"n":3,"logs":[[5,0,1]]}', output: '-1' },
  ],
  'boss-uf-dynamic-islands': [
    { input: '{"m":1,"n":1,"positions":[[0,0]]}', output: '[1]' },
    { input: '{"m":3,"n":3,"positions":[[0,0],[0,2],[1,1],[0,1]]}', output: '[1,2,3,1]' },
    { input: '{"m":2,"n":3,"positions":[]}', output: '[]' },
  ],
};
