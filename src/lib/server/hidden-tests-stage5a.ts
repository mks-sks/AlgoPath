import type { TestCase } from '@/lib/types';

export const hiddenTestsStage5a: Record<string, TestCase[]> = {
  'tree-max-depth': [
    { input: '{"root":[1]}', output: '1' },
    { input: '{"root":[1,null,2,null,3]}', output: '3' },
    { input: '{"root":[1,2,3,4,null,null,5]}', output: '3' },
  ],
  'tree-invert': [
    { input: '{"root":[2,1,3]}', output: '[2,3,1]' },
    { input: '{"root":[1,2]}', output: '[1,null,2]' },
    { input: '{"root":[5]}', output: '[5]' },
  ],
  'tree-level-order': [
    { input: '{"root":[1]}', output: '[[1]]' },
    { input: '{"root":[1,null,2,3]}', output: '[[1],[2],[3]]' },
    { input: '{"root":[1,2,3,4,null,null,5]}', output: '[[1],[2,3],[4,5]]' },
  ],
  'tree-lca-bst': [
    { input: '{"root":[2,1],"p":2,"q":1}', output: '2' },
    { input: '{"root":[6,2,8,0,4,7,9,null,null,3,5],"p":3,"q":5}', output: '4' },
    { input: '{"root":[6,2,8,0,4,7,9],"p":7,"q":9}', output: '8' },
  ],
  'tree-diameter': [
    { input: '{"root":[]}', output: '0' },
    { input: '{"root":[9]}', output: '0' },
    { input: '{"root":[1,2,null,3,4,5,null,null,6]}', output: '4' },
  ],
  'boss-tree-max-path-sum': [
    { input: '{"root":[1,2,3]}', output: '6' },
    { input: '{"root":[-5,-2,-3]}', output: '-2' },
    { input: '{"root":[5,4,8,11,null,13,4,7,2,null,null,null,1]}', output: '48' },
  ],
  'heap-last-stone': [
    { input: '{"stones":[]}', output: '0' },
    { input: '{"stones":[9]}', output: '9' },
    { input: '{"stones":[10,4,2,10]}', output: '2' },
  ],
  'heap-top-k-freq': [
    { input: '{"nums":[1],"k":1}', output: '[1]' },
    { input: '{"nums":[3,3,1,1,2,2],"k":3}', output: '[1,2,3]' },
    { input: '{"nums":[7,7,7,8,8,9],"k":2}', output: '[7,8]' },
  ],
  'heap-reorganize-string': [
    { input: '{"s":""}', output: '""' },
    { input: '{"s":"a"}', output: '"a"' },
    { input: '{"s":"vvvlo"}', output: '"vlvov"' },
  ],
  'heap-connect-sticks': [
    { input: '{"sticks":[]}', output: '0' },
    { input: '{"sticks":[5]}', output: '0' },
    { input: '{"sticks":[3,3,3,3]}', output: '24' },
  ],
  'boss-heap-median-stream': [
    { input: '{"nums":[]}', output: '[]' },
    { input: '{"nums":[-5,-10,0]}', output: '[-10,-15,-10]' },
    { input: '{"nums":[10,20,30,40,50]}', output: '[20,30,40,50,60]' },
  ],
  'trie-replace-roots': [
    { input: '{"roots":["c","ca","cat"],"sentence":"cattle cat"}', output: '"c c"' },
    { input: '{"roots":["dog"],"sentence":"apple banana"}', output: '"apple banana"' },
    { input: '{"roots":["cat","bat","rat"],"sentence":"bat"}', output: '"bat"' },
  ],
  'trie-wildcard-search': [
    {
      input: '{"words":["hello","world"],"queries":["h.llo","w...d","he..","....."]}',
      output: '[true,true,false,true]',
    },
    { input: '{"words":[],"queries":["a","."]}', output: '[false,false]' },
    { input: '{"words":["ab","abc"],"queries":["a.","ab."]}', output: '[true,true]' },
  ],
  'trie-longest-word-prefix': [
    { input: '{"words":[]}', output: '""' },
    { input: '{"words":["b","banana"]}', output: '"b"' },
    { input: '{"words":["a","b","ba","bca","bda","bdca"]}', output: '"ba"' },
  ],
  'trie-distinct-substrings': [
    { input: '{"s":""}', output: '0' },
    { input: '{"s":"z"}', output: '1' },
    { input: '{"s":"abc"}', output: '6' },
  ],
  'boss-trie-max-xor': [
    { input: '{"nums":[7]}', output: '0' },
    { input: '{"nums":[0,0,0]}', output: '0' },
    { input: '{"nums":[8,10,2]}', output: '10' },
  ],
};
