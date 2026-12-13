import type { TestCase } from '@/lib/types';

export const hiddenTestsStage1: Record<string, TestCase[]> = {
  'basics-clamp-value': [
    { input: '{"value":5,"low":0,"high":10}', output: '5' },
    { input: '{"value":0,"low":0,"high":10}', output: '0' },
    { input: '{"value":7,"low":7,"high":7}', output: '7' },
    { input: '{"value":-50,"low":-20,"high":-5}', output: '-20' },
  ],
  'basics-fizz-label': [
    { input: '{"n":1}', output: '["1"]' },
    {
      input: '{"n":15}',
      output:
        '["1","2","Three","4","Five","Three","7","8","Three","Five","11","Three","13","14","Both"]',
    },
    { input: '{"n":6}', output: '["1","2","Three","4","Five","Three"]' },
  ],
  'basics-count-vowels': [
    { input: '{"text":""}', output: '0' },
    { input: '{"text":"AEIOUaeiou"}', output: '10' },
    { input: '{"text":"C++17 & STL!"}', output: '0' },
  ],
  'basics-reverse-digits': [
    { input: '{"n":0}', output: '0' },
    { input: '{"n":9}', output: '9' },
    { input: '{"n":1000000}', output: '1' },
    { input: '{"n":987654321}', output: '123456789' },
  ],
  'basics-second-largest': [
    { input: '{"values":[]}', output: '-1' },
    { input: '{"values":[10]}', output: '-1' },
    { input: '{"values":[0,1,0]}', output: '0' },
    { input: '{"values":[100,20,50,100,90]}', output: '90' },
  ],
  'basics-run-length-check': [
    { input: '{"text":"z"}', output: '"z1"' },
    { input: '{"text":"aabba"}', output: '"a2b2a1"' },
    { input: '{"text":"zzzzzz"}', output: '"z6"' },
  ],
  'basics-stdio-receipt': [
    { input: '1\n5 100\n', output: '500' },
    { input: '2\n1000000 1000000\n1000000 1000000\n', output: '2000000000000' },
    { input: '4\n1 1\n2 2\n3 3\n4 4\n', output: '30' },
  ],
  'basics-digit-root': [
    { input: '{"n":0}', output: '0' },
    { input: '{"n":9}', output: '9' },
    { input: '{"n":999999999}', output: '9' },
    { input: '{"n":123456}', output: '3' },
  ],
  'basics-swap-adjacent': [
    { input: '{"values":[]}', output: '[]' },
    { input: '{"values":[9]}', output: '[9]' },
    { input: '{"values":[1,2,3,4]}', output: '[2,1,4,3]' },
  ],
  'boss-basics-gradebook': [
    { input: '{"records":[],"threshold":50}', output: '[]' },
    {
      input: '{"records":[[100,50,0],[90,10,0],[70,10,5],[50,30,2]],"threshold":76}',
      output: '[100,100,76]',
    },
    { input: '{"records":[[10,0,10]],"threshold":0}', output: '[]' },
  ],
  'cpp-sum-io': [
    { input: '0\n', output: '0' },
    { input: '3\n1000000000 1000000000 1000000000\n', output: '3000000000' },
    { input: '5\n-10 -20 -30 -40 -50\n', output: '-150' },
  ],
  'cpp-overflow-sum': [
    { input: '{"values":[]}', output: '0' },
    { input: '{"values":[-10,-20,-30]}', output: '0' },
    { input: '{"values":[1500000000,1500000000,1500000000]}', output: '4500000000' },
  ],
  'cpp-reference-swap': [
    { input: '{"values":[]}', output: '[]' },
    { input: '{"values":[5]}', output: '[5]' },
    { input: '{"values":[-10,20,-10,20]}', output: '[20,-10,-10,20]' },
  ],
  'cpp-reverse-inplace': [
    { input: '{"nums":[]}', output: '[]' },
    { input: '{"nums":[10,20,30,40,50]}', output: '[50,40,30,20,10]' },
    { input: '{"nums":[-5,5]}', output: '[5,-5]' },
  ],
  'cpp-struct-points': [
    { input: '{"points":[]}', output: '[]' },
    { input: '{"points":[[10,0,4],[6,8,2],[-6,-8,1],[0,1,3]]}', output: '[3,1,2,4]' },
    { input: '{"points":[[10000,10000,7],[1,0,9]]}', output: '[9,7]' },
  ],
  'cpp-stl-comparator-bounds': [
    { input: '{"scores":[1,1,1,1],"queries":[[1,1],[2,5],[0,1]]}', output: '[4,0,4]' },
    { input: '{"scores":[10,20,30],"queries":[[25,15],[10,30]]}', output: '[0,3]' },
    { input: '{"scores":[-5,0,5],"queries":[[-5,0]]}', output: '[2]' },
  ],
  'cpp-unique-sorted': [
    { input: '{"values":[-3,-3,0,2,-1,2]}', output: '[-3,-1,0,2]' },
    { input: '{"values":[7,7,7]}', output: '[7]' },
    { input: '{"values":[1]}', output: '[1]' },
  ],
  'cpp-top-k-map': [
    { input: '{"words":[]}', output: '""' },
    { input: '{"words":["b","a","b","a"]}', output: '"a"' },
    { input: '{"words":["x","y","z","z","y","y"]}', output: '"y"' },
  ],
  'cpp-custom-leaderboard': [
    { input: '{"entries":[[10,5,3],[10,5,1],[10,4,2]]}', output: '[2,1,3]' },
    { input: '{"entries":[[0,0,9]]}', output: '[9]' },
    { input: '{"entries":[[-5,2,10],[5,10,1]]}', output: '[1,10]' },
  ],
  'boss-cpp-inventory-stl': [
    {
      input: '{"ops":[["add",5],["add",5],["next",5],["del",5],["del",5],["next",5]]}',
      output: '[5,-1]',
    },
    {
      input: '{"ops":[["add",-10],["add",0],["add",10],["next",-100],["next",1],["next",11]]}',
      output: '[-10,10,-1]',
    },
    { input: '{"ops":[["add",3],["add",1],["add",2],["del",2],["next",2]]}', output: '[3]' },
  ],
  'comp-power-steps': [
    { input: '{"limit":2}', output: '1' },
    { input: '{"limit":7}', output: '2' },
    { input: '{"limit":1000000000}', output: '29' },
  ],
  'comp-count-equal-pairs': [
    { input: '{"nums":[]}', output: '0' },
    { input: '{"nums":[4,4,4,4]}', output: '6' },
    { input: '{"nums":[0,-1,0,-1]}', output: '2' },
  ],
  'comp-gcd-euclid': [
    { input: '{"a":17,"b":13}', output: '1' },
    { input: '{"a":1000000000,"b":250000000}', output: '250000000' },
    { input: '{"a":7,"b":0}', output: '7' },
  ],
  'comp-missing-number': [
    { input: '{"nums":[0]}', output: '1' },
    { input: '{"nums":[1]}', output: '0' },
    { input: '{"nums":[9,6,4,2,3,5,7,0,1]}', output: '8' },
  ],
  'comp-sqrt-floor': [
    { input: '{"x":0}', output: '0' },
    { input: '{"x":1}', output: '1' },
    { input: '{"x":2000000000}', output: '44721' },
  ],
  'comp-fast-mod-pow': [
    { input: '{"base":3,"exp":0,"mod":10}', output: '1' },
    { input: '{"base":2,"exp":1000000000,"mod":1000000007}', output: '140625001' },
    { input: '{"base":0,"exp":5,"mod":7}', output: '0' },
  ],
  'comp-majority-element': [
    { input: '{"nums":[3,2,3]}', output: '3' },
    { input: '{"nums":[-1,-1,2]}', output: '-1' },
    { input: '{"nums":[5,5,5,1,2]}', output: '5' },
  ],
  'boss-complexity-bottleneck': [
    { input: '{"prices":[],"cap":100}', output: '-1' },
    { input: '{"prices":[5],"cap":10}', output: '-1' },
    { input: '{"prices":[1000000000,1000000000],"cap":2000000000}', output: '2000000000' },
    { input: '{"prices":[10,20,30,40],"cap":55}', output: '50' },
  ],
};
