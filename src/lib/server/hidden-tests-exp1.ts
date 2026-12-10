import type { TestCase } from '@/lib/types';

export const hiddenTestsExp1: Record<string, TestCase[]> = {
  'basics-is-prime': [
    { input: '{"n":-7}', output: 'false' },
    { input: '{"n":2}', output: 'true' },
    { input: '{"n":49}', output: 'false' },
    { input: '{"n":999999937}', output: 'true' },
  ],
  'cpp-pair-sum-count-sorted': [
    { input: '{"nums":[],"limit":10}', output: '0' },
    { input: '{"nums":[-5,-1,2,4],"limit":0}', output: '3' },
    { input: '{"nums":[1,1,1,1],"limit":2}', output: '6' },
  ],
  'comp-tribonacci': [
    { input: '{"n":1}', output: '1' },
    { input: '{"n":2}', output: '1' },
    { input: '{"n":25}', output: '1389537' },
  ],
  'arr-max-consecutive-ones': [
    { input: '{"nums":[]}', output: '0' },
    { input: '{"nums":[1,1,1,1]}', output: '4' },
    { input: '{"nums":[1,0,1,1,0,1]}', output: '2' },
  ],
  'arr-leaders-right': [
    { input: '{"nums":[]}', output: '[]' },
    { input: '{"nums":[1,2,3,4]}', output: '[4]' },
    { input: '{"nums":[10,5,6,2]}', output: '[10,6,2]' },
  ],
  'arr-subarray-product-lt-k': [
    { input: '{"nums":[],"k":5}', output: '0' },
    { input: '{"nums":[1,1,1],"k":1}', output: '0' },
    { input: '{"nums":[10,9,10,4,3,8,3,3,6,2,10,10,9,3],"k":19}', output: '18' },
  ],
  'matrix-toeplitz': [
    { input: '{"grid":[[5]]}', output: 'true' },
    { input: '{"grid":[[1,2,3]]}', output: 'true' },
    { input: '{"grid":[[11,74,0,93],[40,11,74,7]]}', output: 'false' },
  ],
  'matrix-island-perimeter': [
    { input: '{"grid":[[0]]}', output: '0' },
    { input: '{"grid":[[1,1],[1,1]]}', output: '8' },
    { input: '{"grid":[[1,0]]}', output: '4' },
  ],
  'matrix-max-area-island': [
    { input: '{"grid":[]}', output: '0' },
    { input: '{"grid":[[1,1],[1,0]]}', output: '3' },
    { input: '{"grid":[[1,0,1],[1,1,1]]}', output: '5' },
  ],
  'string-longest-common-prefix': [
    { input: '{"strs":[]}', output: '""' },
    { input: '{"strs":["a"]}', output: '"a"' },
    { input: '{"strs":["prefix","pre",""]}', output: '""' },
  ],
  'string-count-palindromic-substrings': [
    { input: '{"s":""}', output: '0' },
    { input: '{"s":"abba"}', output: '6' },
    { input: '{"s":"racecar"}', output: '10' },
  ],
  'string-valid-palindrome-one-del': [
    { input: '{"s":""}', output: 'true' },
    { input: '{"s":"deeee"}', output: 'true' },
    { input: '{"s":"abcdef"}', output: 'false' },
  ],
  'map-ransom-note': [
    { input: '{"note":"","pool":"abc"}', output: 'true' },
    { input: '{"note":"abc","pool":"bad"}', output: 'false' },
    { input: '{"note":"hello","pool":"ellohx"}', output: 'true' },
  ],
  'map-word-pattern': [
    { input: '{"pattern":"","s":""}', output: 'true' },
    { input: '{"pattern":"aaa","s":"a a"}', output: 'false' },
    { input: '{"pattern":"abc","s":"x y z"}', output: 'true' },
  ],
  'll-odd-even-list': [
    { input: '{"head":[]}', output: '[]' },
    { input: '{"head":[1]}', output: '[1]' },
    { input: '{"head":[1,2]}', output: '[1,2]' },
  ],
  'll-sort-list-values': [
    { input: '{"head":[]}', output: '[]' },
    { input: '{"head":[1]}', output: '[1]' },
    { input: '{"head":[5,4,3,2,1]}', output: '[1,2,3,4,5]' },
  ],
  'stack-min-add-valid': [
    { input: '{"s":""}', output: '0' },
    { input: '{"s":"()()"}', output: '0' },
    { input: '{"s":"))("}', output: '3' },
  ],
  'mstack-next-greater-circular': [
    { input: '{"nums":[]}', output: '[]' },
    { input: '{"nums":[2,2,2]}', output: '[-1,-1,-1]' },
    { input: '{"nums":[1,2,3,4,3]}', output: '[2,3,4,-1,4]' },
  ],
  'queue-deck-reveal': [
    { input: '{"deck":[]}', output: '[]' },
    { input: '{"deck":[5]}', output: '[5]' },
    { input: '{"deck":[1,2,3,4]}', output: '[1,3,2,4]' },
  ],
};
