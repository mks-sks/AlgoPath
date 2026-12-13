import type { TestCase } from '@/lib/types';

export const hiddenTestsStage2a: Record<string, TestCase[]> = {
  'arr-running-max': [
    { input: '{"nums":[]}', output: '[]' },
    { input: '{"nums":[5]}', output: '[5]' },
    { input: '{"nums":[1,2,3,2,1]}', output: '[1,2,3,3,3]' },
  ],
  'arr-move-zeroes': [
    { input: '{"nums":[]}', output: '[]' },
    { input: '{"nums":[1,2,3]}', output: '[1,2,3]' },
    { input: '{"nums":[0,0,5,0,2,0]}', output: '[5,2,0,0,0,0]' },
  ],
  'arr-rotate-right': [
    { input: '{"nums":[],"k":3}', output: '[]' },
    { input: '{"nums":[1,2,3],"k":0}', output: '[1,2,3]' },
    { input: '{"nums":[10,20,30,40],"k":6}', output: '[30,40,10,20]' },
  ],
  'arr-product-except-self': [
    { input: '{"nums":[0,0]}', output: '[0,0]' },
    { input: '{"nums":[-2,3]}', output: '[3,-2]' },
    { input: '{"nums":[2,3,4,5]}', output: '[60,40,30,24]' },
  ],
  'arr-longest-mountain': [
    { input: '{"arr":[]}', output: '0' },
    { input: '{"arr":[1,2,3,4]}', output: '0' },
    { input: '{"arr":[0,1,2,1,2,3,4,3,2,1,0]}', output: '8' },
  ],
  'arr-first-missing-positive': [
    { input: '{"nums":[]}', output: '1' },
    { input: '{"nums":[7,8,9,11,12]}', output: '1' },
    { input: '{"nums":[1,1,2,2]}', output: '3' },
  ],
  'boss-arrays-merge-overlap-max': [
    { input: '{"nums":[1]}', output: '1' },
    { input: '{"nums":[1,1,1,1]}', output: '4' },
    { input: '{"nums":[1,0,2,3,4]}', output: '4' },
    { input: '{"nums":[4,2,2,1,1]}', output: '1' },
  ],
  'matrix-diagonal-sum': [
    { input: '{"mat":[[1,1,1,1],[1,1,1,1],[1,1,1,1],[1,1,1,1]]}', output: '8' },
    { input: '{"mat":[[-1,2],[3,-4]]}', output: '0' },
    { input: '{"mat":[[1,2,3],[4,0,6],[7,8,9]]}', output: '20' },
  ],
  'matrix-rotate-clockwise': [
    { input: '{"matrix":[[9]]}', output: '[[9]]' },
    {
      input: '{"matrix":[[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16]]}',
      output: '[[13,9,5,1],[14,10,6,2],[15,11,7,3],[16,12,8,4]]',
    },
    { input: '{"matrix":[[0,1],[0,1]]}', output: '[[0,0],[1,1]]' },
  ],
  'matrix-transpose-rect': [
    { input: '{"grid":[[1],[2],[3]]}', output: '[[1,2,3]]' },
    { input: '{"grid":[[1,2,3,4]]}', output: '[[1],[2],[3],[4]]' },
    { input: '{"grid":[[-1,5],[2,0]]}', output: '[[-1,2],[5,0]]' },
  ],
  'matrix-search-sorted-grid': [
    { input: '{"mat":[[1]],"target":1}', output: 'true' },
    { input: '{"mat":[[1,4,7],[2,5,8]],"target":0}', output: 'false' },
    { input: '{"mat":[[1,4,7],[2,5,8],[3,6,9]],"target":6}', output: 'true' },
  ],
  'matrix-set-zeroes': [
    { input: '{"grid":[[0]]}', output: '[[0]]' },
    { input: '{"grid":[[1,2,3],[4,5,6]]}', output: '[[1,2,3],[4,5,6]]' },
    { input: '{"grid":[[1,0,3],[4,5,6],[7,8,9]]}', output: '[[0,0,0],[4,0,6],[7,0,9]]' },
  ],
  'matrix-spiral-order': [
    { input: '{"matrix":[[7]]}', output: '[7]' },
    { input: '{"matrix":[[1],[2],[3]]}', output: '[1,2,3]' },
    {
      input: '{"matrix":[[1,2,3,4],[5,6,7,8],[9,10,11,12]]}',
      output: '[1,2,3,4,8,12,11,10,9,5,6,7]',
    },
  ],
  'boss-matrix-diagonal-zigzag': [
    { input: '{"mat":[[5]]}', output: '[5]' },
    { input: '{"mat":[[1,2,3],[4,5,6]]}', output: '[1,2,4,5,3,6]' },
    { input: '{"mat":[[1,2],[3,4],[5,6]]}', output: '[1,2,3,5,4,6]' },
  ],
  'string-clean-palindrome': [
    { input: '{"text":""}', output: 'true' },
    { input: '{"text":".,!"}', output: 'true' },
    { input: '{"text":"0P"}', output: 'false' },
    { input: '{"text":"1a2a1"}', output: 'true' },
  ],
  'string-valid-anagram': [
    { input: '{"s":"","t":""}', output: 'true' },
    { input: '{"s":"a","t":"ab"}', output: 'false' },
    { input: '{"s":"listen","t":"silent"}', output: 'true' },
  ],
  'string-first-unique': [
    { input: '{"s":""}', output: '-1' },
    { input: '{"s":"abcabc"}', output: '-1' },
    { input: '{"s":"aabbc"}', output: '4' },
  ],
  'string-reverse-words': [
    { input: '{"text":""}', output: '""' },
    { input: '{"text":"one"}', output: '"one"' },
    { input: '{"text":"a good   example"}', output: '"example good a"' },
  ],
  'string-isomorphic-map': [
    { input: '{"s":"","t":""}', output: 'true' },
    { input: '{"s":"ab","t":"aa"}', output: 'false' },
    { input: '{"s":"paper","t":"title"}', output: 'true' },
  ],
  'string-roman-value': [
    { input: '{"s":"III"}', output: '3' },
    { input: '{"s":"LVIII"}', output: '58' },
    { input: '{"s":"MMMCMXCIX"}', output: '3999' },
  ],
  'boss-strings-decode-nested': [
    { input: '{"s":"10[a]"}', output: '"aaaaaaaaaa"' },
    { input: '{"s":"abc"}', output: '"abc"' },
    { input: '{"s":"2[a2[b]c]"}', output: '"abbcabbc"' },
  ],
  'map-contains-duplicate': [
    { input: '{"nums":[]}', output: 'false' },
    { input: '{"nums":[-5,0,-5]}', output: 'true' },
    { input: '{"nums":[1,2,3]}', output: 'false' },
  ],
  'map-pair-diff-k': [
    { input: '{"nums":[],"k":2}', output: '0' },
    { input: '{"nums":[1,3,1,5,4],"k":0}', output: '1' },
    { input: '{"nums":[1,5,3,4,2],"k":2}', output: '3' },
  ],
  'map-subarray-sum-zero': [
    { input: '{"nums":[]}', output: 'false' },
    { input: '{"nums":[0]}', output: 'true' },
    { input: '{"nums":[3,-1,-2]}', output: 'true' },
    { input: '{"nums":[2,4,-1]}', output: 'false' },
  ],
  'map-longest-consecutive': [
    { input: '{"nums":[-3,-2,-1,0]}', output: '4' },
    { input: '{"nums":[1,1,1]}', output: '1' },
    { input: '{"nums":[9,1,4,7,3,-1,0,5,8,-1,6]}', output: '7' },
  ],
  'map-group-anagrams': [
    { input: '{"words":[""]}', output: '1' },
    { input: '{"words":["ab","ba","abc","cba","bac"]}', output: '3' },
    { input: '{"words":["x","y","z"]}', output: '1' },
  ],
  'boss-two-sum-subarray-modulo': [
    { input: '{"nums":[5],"k":9}', output: '0' },
    { input: '{"nums":[0,0,0],"k":5}', output: '6' },
    { input: '{"nums":[-1,2,9],"k":2}', output: '2' },
  ],
};
