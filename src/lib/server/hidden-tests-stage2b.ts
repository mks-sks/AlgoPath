import type { TestCase } from '@/lib/types';

export const hiddenTestsStage2b: Record<string, TestCase[]> = {
  'll-middle-node': [
    { input: '{"head":[]}', output: '[]' },
    { input: '{"head":[42]}', output: '[42]' },
    { input: '{"head":[1,2]}', output: '[2]' },
  ],
  'll-remove-val': [
    { input: '{"head":[],"target":1}', output: '[]' },
    { input: '{"head":[6,6,1,6],"target":6}', output: '[1]' },
    { input: '{"head":[1,2,3],"target":4}', output: '[1,2,3]' },
  ],
  'll-merge-two-sorted': [
    { input: '{"l1":[],"l2":[]}', output: '[]' },
    { input: '{"l1":[-5,0,5],"l2":[-3,2,10]}', output: '[-5,-3,0,2,5,10]' },
    { input: '{"l1":[1,2],"l2":[]}', output: '[1,2]' },
  ],
  'll-remove-nth-end': [
    { input: '{"head":[1,2],"n":2}', output: '[2]' },
    { input: '{"head":[1,2],"n":1}', output: '[1]' },
    { input: '{"head":[10,20,30,40],"n":3}', output: '[10,30,40]' },
  ],
  'll-palindrome-list': [
    { input: '{"head":[]}', output: 'true' },
    { input: '{"head":[7]}', output: 'true' },
    { input: '{"head":[1,2,3,2,1]}', output: 'true' },
    { input: '{"head":[1,2,3,1]}', output: 'false' },
  ],
  'boss-ll-reverse-k-pairs': [
    { input: '{"head":[],"k":2}', output: '[]' },
    { input: '{"head":[1,2,3,4],"k":1}', output: '[1,2,3,4]' },
    { input: '{"head":[1,2,3,4],"k":4}', output: '[4,3,2,1]' },
    { input: '{"head":[1,2,3],"k":5}', output: '[1,2,3]' },
  ],
  'stack-all-brackets': [
    { input: '{"s":""}', output: 'true' },
    { input: '{"s":"]"}', output: 'false' },
    { input: '{"s":"{[()]}()"}', output: 'true' },
  ],
  'stack-rpn-eval': [
    { input: '{"tokens":["10","6","9","3","+","-11","*","/","*","17","+","5","+"]}', output: '22' },
    { input: '{"tokens":["-7","3","/"]}', output: '-2' },
    { input: '{"tokens":["42"]}', output: '42' },
  ],
  'stack-remove-adjacent-dups': [
    { input: '{"s":""}', output: '""' },
    { input: '{"s":"abba"}', output: '""' },
    { input: '{"s":"aaab"}', output: '"ab"' },
  ],
  'stack-valid-push-pop': [
    { input: '{"pushed":[],"popped":[]}', output: 'true' },
    { input: '{"pushed":[1,2],"popped":[2,1]}', output: 'true' },
    { input: '{"pushed":[1,2,3,4],"popped":[4,2,3,1]}', output: 'false' },
  ],
  'stack-simplify-path': [
    { input: '{"path":"/"}', output: '"/"' },
    { input: '{"path":"/home//foo/"}', output: '"/home/foo"' },
    { input: '{"path":"/a/b/.../.."}', output: '"/a/b"' },
  ],
  'boss-stacks-calculator': [
    { input: '{"s":" 2-1 + 2 "}', output: '3' },
    { input: '{"s":"-(3+(2-1))"}', output: '-4' },
    { input: '{"s":"100"}', output: '100' },
  ],
  'monotonic-next-greater': [
    { input: '{"nums":[]}', output: '[]' },
    { input: '{"nums":[1,1,1]}', output: '[-1,-1,-1]' },
    { input: '{"nums":[1,3,2,4]}', output: '[3,4,4,-1]' },
  ],
  'mstack-daily-temps': [
    { input: '{"temps":[]}', output: '[]' },
    { input: '{"temps":[90,80,70]}', output: '[0,0,0]' },
    { input: '{"temps":[50,60,55,70]}', output: '[1,2,1,0]' },
  ],
  'mstack-stock-span': [
    { input: '{"prices":[]}', output: '[]' },
    { input: '{"prices":[5,5,5]}', output: '[1,2,3]' },
    { input: '{"prices":[30,20,10,40]}', output: '[1,1,1,4]' },
  ],
  'mstack-trapping-water': [
    { input: '{"height":[]}', output: '0' },
    { input: '{"height":[1,2,3,4]}', output: '0' },
    { input: '{"height":[3,0,2,0,4]}', output: '7' },
  ],
  'mstack-remove-k-digits': [
    { input: '{"num":"10","k":2}', output: '"0"' },
    { input: '{"num":"112","k":1}', output: '"11"' },
    { input: '{"num":"9","k":1}', output: '"0"' },
  ],
  'boss-mstack-largest-rectangle': [
    { input: '{"heights":[]}', output: '0' },
    { input: '{"heights":[5,5,5,5]}', output: '20' },
    { input: '{"heights":[1,2,3,4,5]}', output: '9' },
  ],
  'queue-window-max': [
    { input: '{"nums":[1],"k":1}', output: '[1]' },
    { input: '{"nums":[9,8,7,6,5],"k":3}', output: '[9,8,7]' },
    { input: '{"nums":[-7,-8,7,5,7,1,6,0],"k":4}', output: '[7,7,7,7,7]' },
  ],
  'queue-recent-counter': [
    { input: '{"pings":[],"w":100}', output: '[]' },
    { input: '{"pings":[10,20,30],"w":10}', output: '[1,2,2]' },
    { input: '{"pings":[1,2,3,100],"w":5}', output: '[1,2,3,1]' },
  ],
  'queue-circular-winner': [
    { input: '{"n":1,"k":5}', output: '1' },
    { input: '{"n":4,"k":1}', output: '4' },
    { input: '{"n":7,"k":3}', output: '4' },
  ],
  'queue-first-non-repeating': [
    { input: '{"stream":""}', output: '""' },
    { input: '{"stream":"abab"}', output: '"aab#"' },
    { input: '{"stream":"abc"}', output: '"aaa"' },
  ],
  'boss-queue-rotting-oranges': [
    { input: '{"grid":[[2,1,1],[0,1,1],[1,0,1]]}', output: '-1' },
    { input: '{"grid":[[0,0]]}', output: '0' },
    { input: '{"grid":[[2,1,2]]}', output: '1' },
  ],
};
