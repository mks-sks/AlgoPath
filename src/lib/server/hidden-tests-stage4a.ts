import type { TestCase } from '@/lib/types';

export const hiddenTestsStage4a: Record<string, TestCase[]> = {
  'tp-sorted-squares': [
    { input: '{"nums":[]}', output: '[]' },
    { input: '{"nums":[-5,-3,-2,-1]}', output: '[1,4,9,25]' },
    { input: '{"nums":[0,1,2]}', output: '[0,1,4]' },
  ],
  'tp-container-water': [
    { input: '{"height":[1]}', output: '0' },
    { input: '{"height":[4,3,2,1,4]}', output: '16' },
    { input: '{"height":[1,2,1]}', output: '2' },
  ],
  'tp-remove-dup-sorted': [
    { input: '{"nums":[]}', output: '[]' },
    { input: '{"nums":[5]}', output: '[5]' },
    { input: '{"nums":[1,1,1,1,2,2,2]}', output: '[1,1,2,2]' },
  ],
  'tp-three-sum-unique': [
    { input: '{"nums":[]}', output: '[]' },
    { input: '{"nums":[0,0,0,0]}', output: '[[0,0,0]]' },
    { input: '{"nums":[-2,0,1,1,2]}', output: '[[-2,0,2],[-2,1,1]]' },
  ],
  'tp-rescue-boats': [
    { input: '{"people":[],"limit":5}', output: '0' },
    { input: '{"people":[1,2],"limit":3}', output: '1' },
    { input: '{"people":[2,2,2,2],"limit":4}', output: '2' },
  ],
  'boss-two-pointers-closest-triple': [
    { input: '{"nums":[0,0,0],"target":1}', output: '0' },
    { input: '{"nums":[-3,-1,1,4],"target":0}', output: '0' },
    { input: '{"nums":[1,2,4,8],"target":9}', output: '7' },
  ],
  'sw-longest-unique-substr': [
    { input: '{"s":""}', output: '0' },
    { input: '{"s":"pwwkew"}', output: '3' },
    { input: '{"s":"dvdf"}', output: '3' },
  ],
  'sw-min-subarray-target': [
    { input: '{"nums":[],"target":5}', output: '0' },
    { input: '{"nums":[10],"target":10}', output: '1' },
    { input: '{"nums":[1,4,4],"target":4}', output: '1' },
  ],
  'sw-char-replacement': [
    { input: '{"s":"","k":2}', output: '0' },
    { input: '{"s":"AAAA","k":0}', output: '4' },
    { input: '{"s":"BAAAB","k":2}', output: '5' },
  ],
  'sw-k-distinct-subarrays': [
    { input: '{"items":[],"k":3}', output: '0' },
    { input: '{"items":[3,3,3,1,2,1,1,2,3,3,4],"k":2}', output: '5' },
    { input: '{"items":[1,2,3,4],"k":1}', output: '1' },
  ],
  'boss-sw-min-window-sub': [
    { input: '{"s":"a","t":"a"}', output: '"a"' },
    { input: '{"s":"ab","t":"b"}', output: '"b"' },
    { input: '{"s":"bdab","t":"ab"}', output: '"ab"' },
  ],
  'ps-pivot-index': [
    { input: '{"nums":[]}', output: '-1' },
    { input: '{"nums":[1,-1,5]}', output: '2' },
    { input: '{"nums":[1,2,3]}', output: '-1' },
  ],
  'ps-subarray-sum-k': [
    { input: '{"nums":[],"k":0}', output: '0' },
    { input: '{"nums":[1,2,3],"k":3}', output: '2' },
    { input: '{"nums":[3,4,7,2,-3,1,4,2],"k":7}', output: '4' },
  ],
  'ps-diff-array-updates': [
    { input: '{"n":1,"updates":[[0,0,5],[0,0,-2]]}', output: '[3]' },
    { input: '{"n":4,"updates":[[0,3,1],[1,2,2]]}', output: '[1,3,3,1]' },
    { input: '{"n":2,"updates":[[1,1,10]]}', output: '[0,10]' },
  ],
  'ps-2d-range-sum': [
    {
      input: '{"grid":[[1,2],[3,4]],"queries":[[0,0,0,1],[0,0,1,1],[1,1,1,1]]}',
      output: '[3,10,4]',
    },
    { input: '{"grid":[[-1,-2],[-3,-4]],"queries":[[0,0,1,1]]}', output: '[-10]' },
    { input: '{"grid":[[1,1,1],[1,1,1]],"queries":[[0,1,1,2]]}', output: '[4]' },
  ],
  'boss-ps-contiguous-binary': [
    { input: '{"bits":[]}', output: '0' },
    { input: '{"bits":[0,1]}', output: '2' },
    { input: '{"bits":[0,0,1,0,0,0,1,1]}', output: '6' },
  ],
};
