import type { TestCase } from '@/lib/types';

export const hiddenTestsStage3a: Record<string, TestCase[]> = {
  'lsearch-last-index': [
    { input: '{"values":[],"target":5}', output: '-1' },
    { input: '{"values":[7,7,7],"target":7}', output: '2' },
    { input: '{"values":[9,2,3],"target":9}', output: '0' },
  ],
  'lsearch-peak-index': [
    { input: '{"values":[]}', output: '-1' },
    { input: '{"values":[42]}', output: '0' },
    { input: '{"values":[2,2,2]}', output: '-1' },
    { input: '{"values":[1,2,3]}', output: '2' },
  ],
  'lsearch-longest-strictly-inc': [
    { input: '{"nums":[]}', output: '0' },
    { input: '{"nums":[5]}', output: '1' },
    { input: '{"nums":[1,2,2,3,4,5,1]}', output: '4' },
  ],
  'lsearch-max-distance-same': [
    { input: '{"colors":[5,5,5]}', output: '0' },
    { input: '{"colors":[0,1]}', output: '1' },
    { input: '{"colors":[4,4,4,1,4]}', output: '3' },
  ],
  'boss-linear-max-gap-ones': [
    { input: '{"bits":[]}', output: '0' },
    { input: '{"bits":[0,0,0]}', output: '1' },
    { input: '{"bits":[1,0,1,0,1,1,1]}', output: '5' },
  ],
  'sort-nearly-sorted': [
    { input: '{"nums":[],"k":2}', output: '[]' },
    { input: '{"nums":[3,2,1],"k":2}', output: '[1,2,3]' },
    { input: '{"nums":[2,1,4,3,6,5],"k":1}', output: '[1,2,3,4,5,6]' },
  ],
  'sort-count-inversions': [
    { input: '{"nums":[]}', output: '0' },
    { input: '{"nums":[5,4,3,2,1]}', output: '10' },
    { input: '{"nums":[3,3,1,3]}', output: '2' },
  ],
  'sort-kth-element': [
    { input: '{"nums":[7],"k":1}', output: '7' },
    { input: '{"nums":[5,5,5,5],"k":3}', output: '5' },
    { input: '{"nums":[-1,2,0],"k":2}', output: '0' },
  ],
  'sort-custom-rank': [
    { input: '{"nums":[]}', output: '[]' },
    { input: '{"nums":[-1,1,-6,4,5,-6,1,4,1]}', output: '[5,-1,4,4,-6,-6,1,1,1]' },
    { input: '{"nums":[1,2,3]}', output: '[3,2,1]' },
  ],
  'sort-three-colors': [
    { input: '{"nums":[]}', output: '[]' },
    { input: '{"nums":[2,2,0,0]}', output: '[0,0,2,2]' },
    { input: '{"nums":[1,0,2,1,0,2]}', output: '[0,0,1,1,2,2]' },
  ],
  'boss-sorting-merge-intervals': [
    { input: '{"intervals":[]}', output: '[]' },
    { input: '{"intervals":[[1,10],[2,3],[4,5]]}', output: '[[1,10]]' },
    { input: '{"intervals":[[5,7],[1,3],[2,6]]}', output: '[[1,7]]' },
  ],
  'bsearch-first-last': [
    { input: '{"nums":[],"target":0}', output: '[-1,-1]' },
    { input: '{"nums":[2,2,2],"target":2}', output: '[0,2]' },
    { input: '{"nums":[1,3,5],"target":3}', output: '[1,1]' },
  ],
  'bsearch-rotated-array': [
    { input: '{"nums":[],"target":5}', output: '-1' },
    { input: '{"nums":[1],"target":0}', output: '-1' },
    { input: '{"nums":[1],"target":1}', output: '0' },
    { input: '{"nums":[6,7,1,2,3,4,5],"target":7}', output: '1' },
  ],
  'bsearch-ship-capacity': [
    { input: '{"weights":[1,2,3,1,1],"days":4}', output: '3' },
    { input: '{"weights":[10,50,100],"days":3}', output: '100' },
    { input: '{"weights":[10,50,100],"days":1}', output: '160' },
  ],
  'bsearch-koko-speed': [
    { input: '{"sizes":[30,11,23,4,20],"h":6}', output: '23' },
    { input: '{"sizes":[1000000000],"h":2}', output: '500000000' },
    { input: '{"sizes":[1,1,1],"h":3}', output: '1' },
  ],
  'boss-bsearch-split-array': [
    { input: '{"nums":[1,2,3,4,5],"k":2}', output: '9' },
    { input: '{"nums":[0,0,10,0],"k":2}', output: '10' },
    { input: '{"nums":[1000000000,1000000000],"k":1}', output: '2000000000' },
  ],
};
