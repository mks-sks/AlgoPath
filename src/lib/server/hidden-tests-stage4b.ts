import type { TestCase } from '@/lib/types';

export const hiddenTestsStage4b: Record<string, TestCase[]> = {
  'greedy-assign-cookies': [
    { input: '{"demands":[],"supply":[1,2]}', output: '0' },
    { input: '{"demands":[5,6],"supply":[1,2,3]}', output: '0' },
    { input: '{"demands":[10,9,8,7],"supply":[5,6,7,8]}', output: '2' },
  ],
  'greedy-jump-game': [
    { input: '{"nums":[0]}', output: 'true' },
    { input: '{"nums":[0,1]}', output: 'false' },
    { input: '{"nums":[2,0,0]}', output: 'true' },
  ],
  'greedy-gas-circuit': [
    { input: '{"gas":[5],"cost":[5]}', output: '0' },
    { input: '{"gas":[5],"cost":[6]}', output: '-1' },
    { input: '{"gas":[5,1,2,3,4],"cost":[4,4,1,5,1]}', output: '4' },
  ],
  'greedy-partition-labels': [
    { input: '{"s":""}', output: '[]' },
    { input: '{"s":"abc"}', output: '[1,1,1]' },
    { input: '{"s":"caedbdedda"}', output: '[1,9]' },
  ],
  'greedy-jump-game-ii': [
    { input: '{"nums":[1,1,1,1]}', output: '3' },
    { input: '{"nums":[5,1,1]}', output: '1' },
    { input: '{"nums":[2,3,0,1,4]}', output: '2' },
  ],
  'boss-greedy-task-scheduler': [
    { input: '{"tasks":"","n":2}', output: '0' },
    { input: '{"tasks":"AAAAAABCDEFG","n":2}', output: '16' },
    { input: '{"tasks":"AAABBBCC","n":1}', output: '8' },
  ],
  'bt-subsets': [
    { input: '{"nums":[0]}', output: '[[],[0]]' },
    { input: '{"nums":[1,2]}', output: '[[],[1],[1,2],[2]]' },
    { input: '{"nums":[-1,0,1]}', output: '[[],[-1],[-1,0],[-1,0,1],[-1,1],[0],[0,1],[1]]' },
  ],
  'bt-permutations': [
    { input: '{"nums":[0]}', output: '[[0]]' },
    { input: '{"nums":[]}', output: '[[]]' },
    { input: '{"nums":[1,3,2]}', output: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]' },
  ],
  'bt-combination-sum': [
    { input: '{"candidates":[2,3,5],"target":8}', output: '[[2,2,2,2],[2,3,3],[3,5]]' },
    { input: '{"candidates":[7],"target":7}', output: '[[7]]' },
    { input: '{"candidates":[4,5],"target":3}', output: '[]' },
  ],
  'bt-word-search-grid': [
    { input: '{"board":["ABCE","SFCS","ADEE"],"word":"ABCB"}', output: 'false' },
    { input: '{"board":["A"],"word":"A"}', output: 'true' },
    { input: '{"board":["AA"],"word":"AAA"}', output: 'false' },
  ],
  'bt-palindrome-partitions': [
    { input: '{"s":"x"}', output: '1' },
    { input: '{"s":"aaaa"}', output: '8' },
    { input: '{"s":"abccba"}', output: '4' },
  ],
  'boss-bt-n-queens-count': [
    { input: '{"n":2}', output: '0' },
    { input: '{"n":3}', output: '0' },
    { input: '{"n":8}', output: '92' },
    { input: '{"n":10}', output: '724' },
  ],
};
