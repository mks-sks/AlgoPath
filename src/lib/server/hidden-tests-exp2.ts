import type { TestCase } from '@/lib/types';

export const hiddenTestsExp2: Record<string, TestCase[]> = {
  'lsearch-check-rotated-sorted': [
    { input: '{"nums":[]}', output: 'true' },
    { input: '{"nums":[1,1,1]}', output: 'true' },
    { input: '{"nums":[1,2,3]}', output: 'true' },
    { input: '{"nums":[3,1,2,4]}', output: 'false' },
  ],
  'lsearch-find-disappeared': [
    { input: '{"nums":[]}', output: '[]' },
    { input: '{"nums":[1,2,3]}', output: '[]' },
    { input: '{"nums":[2,2,2]}', output: '[1,3]' },
  ],
  'sort-largest-number': [
    { input: '{"nums":[10,2]}', output: '"210"' },
    { input: '{"nums":[121,12]}', output: '"12121"' },
    { input: '{"nums":[0,0,0]}', output: '"0"' },
  ],
  'sort-h-index': [
    { input: '{"citations":[]}', output: '0' },
    { input: '{"citations":[0,0,0]}', output: '0' },
    { input: '{"citations":[100]}', output: '1' },
  ],
  'sort-car-fleet': [
    { input: '{"target":10,"position":[],"speed":[]}', output: '0' },
    { input: '{"target":10,"position":[3],"speed":[3]}', output: '1' },
    { input: '{"target":10,"position":[6,8],"speed":[3,2]}', output: '2' },
  ],
  'bsearch-min-rotated': [
    { input: '{"nums":[1]}', output: '1' },
    { input: '{"nums":[4,5,6,7,0,1,2]}', output: '0' },
    { input: '{"nums":[2,1]}', output: '1' },
  ],
  'bsearch-single-non-dup': [
    { input: '{"nums":[7]}', output: '7' },
    { input: '{"nums":[1,2,2]}', output: '1' },
    { input: '{"nums":[1,1,9]}', output: '9' },
  ],
  'bsearch-peak-mountain': [
    { input: '{"nums":[0,1,0]}', output: '1' },
    { input: '{"nums":[0,2,1,0]}', output: '1' },
    { input: '{"nums":[1,3,5,7,6,2]}', output: '3' },
  ],
  'rec-decode-ways-count': [
    { input: '{"s":""}', output: '0' },
    { input: '{"s":"0"}', output: '0' },
    { input: '{"s":"11106"}', output: '2' },
  ],
  'bit-hamming-distance': [
    { input: '{"x":0,"y":0}', output: '0' },
    { input: '{"x":3,"y":1}', output: '1' },
    { input: '{"x":2147483647,"y":0}', output: '31' },
  ],
  'bit-power-of-four': [
    { input: '{"n":1}', output: 'true' },
    { input: '{"n":-4}', output: 'false' },
    { input: '{"n":64}', output: 'true' },
    { input: '{"n":2}', output: 'false' },
  ],
  'tp-shortest-unsorted-subarray': [
    { input: '{"nums":[]}', output: '0' },
    { input: '{"nums":[1]}', output: '0' },
    { input: '{"nums":[3,2,1]}', output: '3' },
  ],
  'sw-max-vowels-k': [
    { input: '{"s":"aeiou","k":5}', output: '5' },
    { input: '{"s":"leetcode","k":3}', output: '2' },
    { input: '{"s":"a","k":1}', output: '1' },
  ],
  'sw-permutation-in-string': [
    { input: '{"s1":"abc","s2":"ab"}', output: 'false' },
    { input: '{"s1":"adc","s2":"dcda"}', output: 'true' },
    { input: '{"s1":"a","s2":"a"}', output: 'true' },
  ],
  'ps-max-subarray-sum-k': [
    { input: '{"nums":[],"k":0}', output: '0' },
    { input: '{"nums":[0,0,0],"k":0}', output: '3' },
    { input: '{"nums":[3,1,2],"k":3}', output: '2' },
  ],
  'greedy-lemonade-change': [
    { input: '{"bills":[]}', output: 'true' },
    { input: '{"bills":[10]}', output: 'false' },
    { input: '{"bills":[5,5,10,20]}', output: 'true' },
  ],
  'bt-subsets-with-dups': [
    { input: '{"nums":[]}', output: '[[]]' },
    { input: '{"nums":[2,2,2]}', output: '[[],[2],[2,2],[2,2,2]]' },
    { input: '{"nums":[4,4,1]}', output: '[[],[1],[1,4],[1,4,4],[4],[4,4]]' },
  ],
  'bt-letter-combinations': [
    { input: '{"digits":"2"}', output: '["a","b","c"]' },
    { input: '{"digits":"7"}', output: '["p","q","r","s"]' },
    { input: '{"digits":"9"}', output: '["w","x","y","z"]' },
  ],
  'tree-same-tree': [
    { input: '{"p":[],"q":[]}', output: 'true' },
    { input: '{"p":[1],"q":[]}', output: 'false' },
    { input: '{"p":[1,2,1],"q":[1,1,2]}', output: 'false' },
  ],
  'tree-kth-smallest-bst': [
    { input: '{"root":[1],"k":1}', output: '1' },
    { input: '{"root":[5,3,6,2,4],"k":5}', output: '6' },
    { input: '{"root":[3,1,4,null,2],"k":2}', output: '2' },
  ],
  'heap-k-closest-origin': [
    { input: '{"points":[[1,1],[2,2]],"k":0}', output: '[]' },
    { input: '{"points":[[1,1],[-1,-1],[1,-1]],"k":2}', output: '[[-1,-1],[1,-1]]' },
    { input: '{"points":[[0,5],[5,0]],"k":1}', output: '[[0,5]]' },
  ],
  'graph-all-paths-dag': [
    {
      input: '{"graph":[[4,3,1],[3,2,4],[3],[4],[]]}',
      output: '[[0,1,2,3,4],[0,1,3,4],[0,1,4],[0,3,4],[0,4]]',
    },
    { input: '{"graph":[[1,2],[2],[]]}', output: '[[0,1,2],[0,2]]' },
    { input: '{"graph":[[],[]]}', output: '[]' },
  ],
  'sp-min-effort-grid': [
    { input: '{"heights":[[42]]}', output: '0' },
    { input: '{"heights":[[1,10,6,7,9,10,4,9]]}', output: '9' },
    {
      input: '{"heights":[[1,2,1,1,1],[1,2,1,2,1],[1,2,1,2,1],[1,2,1,2,1],[1,1,1,2,1]]}',
      output: '0',
    },
  ],
  'dp-partition-equal-subset': [
    { input: '{"nums":[]}', output: 'true' },
    { input: '{"nums":[2,2,1,1]}', output: 'true' },
    { input: '{"nums":[2,2,3,5]}', output: 'false' },
  ],
  'dp-longest-palindromic-subseq': [
    { input: '{"s":""}', output: '0' },
    { input: '{"s":"a"}', output: '1' },
    { input: '{"s":"agbdba"}', output: '5' },
  ],
  'pattern-product-subarray-max': [
    { input: '{"nums":[-2]}', output: '-2' },
    { input: '{"nums":[-2,3,-4]}', output: '24' },
    { input: '{"nums":[0,2]}', output: '2' },
  ],
  'oa-stdio-balance-parens': [
    { input: '2\n()\n((\n', output: 'YES\nNO' },
    { input: '2\n{[()]}\n([)]\n', output: 'YES\nNO' },
    { input: '1\n{}\n', output: 'YES' },
  ],
};
