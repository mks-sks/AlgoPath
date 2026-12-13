import type { TestCase } from '@/lib/types';

export const hiddenTestsStage3b: Record<string, TestCase[]> = {
  'rec-power-of-two': [
    { input: '{"n":-16}', output: 'false' },
    { input: '{"n":1}', output: 'true' },
    { input: '{"n":12}', output: 'false' },
    { input: '{"n":1048576}', output: 'true' },
  ],
  'rec-fast-pow': [
    { input: '{"x":5,"n":0}', output: '1' },
    { input: '{"x":0,"n":5}', output: '0' },
    { input: '{"x":10,"n":9}', output: '1000000000' },
  ],
  'rec-kth-symbol': [
    { input: '{"n":1,"k":1}', output: '0' },
    { input: '{"n":3,"k":4}', output: '0' },
    { input: '{"n":5,"k":10}', output: '0' },
  ],
  'rec-flatten-depth-sum': [
    { input: '{"n":1,"k":1}', output: '0' },
    { input: '{"n":6,"k":5}', output: '0' },
    { input: '{"n":10,"k":3}', output: '3' },
  ],
  'boss-recursion-generate-parens': [
    { input: '{"n":0}', output: '[""]' },
    { input: '{"n":2}', output: '["(())","()()"]' },
    {
      input: '{"n":4}',
      output:
        '["(((())))","((()()))","((())())","((()))()","(()(()))","(()()())","(()())()","(())(())","(())()()","()((()))","()(()())","()(())()","()()(())","()()()()"]',
    },
  ],
  'bit-count-ones': [
    { input: '{"n":1}', output: '1' },
    { input: '{"n":1023}', output: '10' },
    { input: '{"n":2147483647}', output: '31' },
  ],
  'bit-single-number': [
    { input: '{"nums":[99]}', output: '99' },
    { input: '{"nums":[0,5,0]}', output: '5' },
    { input: '{"nums":[-7,3,3,-7,-11]}', output: '-11' },
  ],
  'bit-counting-array': [
    { input: '{"n":1}', output: '[0,1]' },
    { input: '{"n":2}', output: '[0,1,1]' },
    { input: '{"n":7}', output: '[0,1,1,2,1,2,2,3]' },
  ],
  'bit-xor-subsets': [
    { input: '{"nums":[1,3]}', output: '6' },
    { input: '{"nums":[0,0]}', output: '0' },
    { input: '{"nums":[3,4,5,6,7,8]}', output: '480' },
  ],
  'bit-single-two-unique': [
    { input: '{"nums":[0,1]}', output: '[0,1]' },
    { input: '{"nums":[-5,2,-5,-9]}', output: '[-9,2]' },
    { input: '{"nums":[10,20,10,30,40,30]}', output: '[20,40]' },
  ],
  'boss-bit-single-three': [
    { input: '{"nums":[7]}', output: '7' },
    { input: '{"nums":[-4,-4,-4,-9]}', output: '-9' },
    { input: '{"nums":[5,3,5,5,9,9,9]}', output: '3' },
  ],
};
