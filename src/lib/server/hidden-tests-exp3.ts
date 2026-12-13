import type { TestCase } from '@/lib/types';

export const hiddenTestsExp3: Record<string, TestCase[]> = {
  'tree-symmetric': [
    { input: '{"root":[]}', output: 'true' },
    { input: '{"root":[1]}', output: 'true' },
    { input: '{"root":[1,2,3]}', output: 'false' },
  ],
  'tree-right-side-view': [
    { input: '{"root":[]}', output: '[]' },
    { input: '{"root":[1,2,3,4]}', output: '[1,3,4]' },
    { input: '{"root":[1]}', output: '[1]' },
  ],
  'tree-path-sum-exists': [
    { input: '{"root":[],"targetSum":0}', output: 'false' },
    { input: '{"root":[1,2,3],"targetSum":5}', output: 'false' },
    { input: '{"root":[-2,null,-3],"targetSum":-5}', output: 'true' },
  ],
  'heap-task-cooldown-priority': [
    { input: '{"s":""}', output: '""' },
    { input: '{"s":"Aabb"}', output: '"bbAa"' },
    { input: '{"s":"2a554442f544asfasssffffasss"}', output: '"sssssssffffff44444aaaa55522"' },
  ],
  'trie-map-sum-pairs': [
    { input: '{"ops":[["sum","x"]]}', output: '[0]' },
    {
      input:
        '{"ops":[["insert","bat",3],["insert","ball",5],["sum","ba"],["insert","bat",1],["sum","ba"]]}',
      output: '[8,6]',
    },
    { input: '{"ops":[["insert","a",1],["insert","ab",2],["sum","a"]]}', output: '[3]' },
  ],
  'graph-num-provinces': [
    { input: '{"isConnected":[]}', output: '0' },
    { input: '{"isConnected":[[1]]}', output: '1' },
    { input: '{"isConnected":[[1,1,1],[1,1,1],[1,1,1]]}', output: '1' },
  ],
  'graph-eventual-safe-nodes': [
    { input: '{"graph":[]}', output: '[]' },
    { input: '{"graph":[[0],[2],[]]}', output: '[1,2]' },
    { input: '{"graph":[[1,2,3,4],[1,2],[3,4],[0,4],[]]}', output: '[4]' },
  ],
  'sp-shortest-binary-grid': [
    { input: '{"grid":[[0]]}', output: '1' },
    { input: '{"grid":[[1,0],[0,0]]}', output: '-1' },
    { input: '{"grid":[[0,0,0],[1,1,0],[1,1,1]]}', output: '-1' },
  ],
  'uf-most-stones-removed': [
    { input: '{"stones":[]}', output: '0' },
    { input: '{"stones":[[0,0]]}', output: '0' },
    { input: '{"stones":[[0,0],[0,2],[1,1],[2,0],[2,2]]}', output: '3' },
  ],
  'dp-min-cost-stairs': [
    { input: '{"cost":[0,0]}', output: '0' },
    { input: '{"cost":[10,1]}', output: '1' },
    { input: '{"cost":[5,10,15,20]}', output: '20' },
  ],
  'dp-target-sum-signs': [
    { input: '{"nums":[0,0,0,0],"target":0}', output: '16' },
    { input: '{"nums":[1],"target":2}', output: '0' },
    { input: '{"nums":[1,2,1],"target":0}', output: '2' },
  ],
  'dp-word-delete-distance': [
    { input: '{"word1":"","word2":""}', output: '0' },
    { input: '{"word1":"a","word2":"b"}', output: '2' },
    { input: '{"word1":"abc","word2":"abc"}', output: '0' },
  ],
  'dp-perfect-squares-sum': [
    { input: '{"n":1}', output: '1' },
    { input: '{"n":9}', output: '1' },
    { input: '{"n":43}', output: '3' },
  ],
  'adv-graph-course-min-semesters': [
    { input: '{"n":3,"relations":[]}', output: '1' },
    { input: '{"n":4,"relations":[[1,2],[2,3],[3,4]]}', output: '4' },
    { input: '{"n":2,"relations":[[1,2],[2,1]]}', output: '-1' },
  ],
  'rt-range-xor-queries': [
    { input: '{"nums":[0,0],"ops":[["set",0,7],["xor",0,1]]}', output: '[7]' },
    { input: '{"nums":[2,2,2],"ops":[["xor",0,2],["set",1,0],["xor",0,2]]}', output: '[2,0]' },
    { input: '{"nums":[1,2,3,4],"ops":[["xor",1,3]]}', output: '[5]' },
  ],
  'str-str-index-kmp': [
    { input: '{"haystack":"hello","needle":""}', output: '0' },
    { input: '{"haystack":"mississippi","needle":"issip"}', output: '4' },
    { input: '{"haystack":"a","needle":"aa"}', output: '-1' },
  ],
  'pattern-merge-k-intervals-insert': [
    { input: '{"intervals":[],"newInterval":[5,7]}', output: '[[5,7]]' },
    { input: '{"intervals":[[1,5]],"newInterval":[2,3]}', output: '[[1,5]]' },
    { input: '{"intervals":[[2,5]],"newInterval":[6,8]}', output: '[[2,5],[6,8]]' },
  ],
  'pattern-daily-temperature-gas-stock': [
    { input: '{"nums":[1,2,3],"k":1}', output: '3' },
    { input: '{"nums":[9,9,9,1,2,3],"k":3}', output: '12' },
    { input: '{"nums":[1,1,2,2],"k":2}', output: '3' },
  ],
  'oa-stdio-pair-upper-bound': [
    { input: '3 2\n1 2 3\n0\n4\n', output: '0 3\n3 0' },
    { input: '4 1\n-5 0 0 5\n0\n', output: '1 1' },
    { input: '1 1\n7\n7\n', output: '0 0' },
  ],
  'oa-median-two-sorted-merged': [
    { input: '{"nums1":[],"nums2":[5]}', output: '10' },
    { input: '{"nums1":[0,0],"nums2":[0,0]}', output: '0' },
    { input: '{"nums1":[-5,3,6,12,15],"nums2":[-12,-10,-6,-3,4,10]}', output: '6' },
  ],
  'arrays-spiral-matrix-ii': [
    { input: '{"n":2}', output: '[[1,2],[4,3]]' },
    { input: '{"n":4}', output: '[[1,2,3,4],[12,13,14,5],[11,16,15,6],[10,9,8,7]]' },
    { input: '{"n":1}', output: '[[1]]' },
  ],
  'strings-multiply-strings': [
    { input: '{"num1":"2","num2":"3"}', output: '"6"' },
    { input: '{"num1":"999","num2":"0"}', output: '"0"' },
    { input: '{"num1":"999","num2":"999"}', output: '"998001"' },
  ],
  'stack-asteroid-collision': [
    { input: '{"asteroids":[]}', output: '[]' },
    { input: '{"asteroids":[-2,-1,1,2]}', output: '[-2,-1,1,2]' },
    { input: '{"asteroids":[10,2,-5]}', output: '[10]' },
  ],
  'bit-reverse-32bits': [
    { input: '{"n":0}', output: '0' },
    { input: '{"n":2}', output: '1073741824' },
    { input: '{"n":2147483647}', output: '4294967294' },
  ],
  'tp-sort-array-parity': [
    { input: '{"nums":[]}', output: '[]' },
    { input: '{"nums":[-3,-4,2,1]}', output: '[-4,2,-3,1]' },
    { input: '{"nums":[5,3,1]}', output: '[1,3,5]' },
  ],
  'greedy-erase-overlap-intervals': [
    { input: '{"intervals":[]}', output: '0' },
    { input: '{"intervals":[[1,2],[2,3]]}', output: '0' },
    {
      input:
        '{"intervals":[[-52,31],[-73,-26],[82,97],[-65,-11],[-62,-49],[95,99],[58,95],[-31,49],[66,98],[-63,2],[30,47],[-40,-26]]}',
      output: '7',
    },
  ],
  'sw-binary-subarrays-sum': [
    { input: '{"nums":[],"goal":0}', output: '0' },
    { input: '{"nums":[1,1,1],"goal":3}', output: '1' },
    { input: '{"nums":[0,0,1,0,0],"goal":1}', output: '9' },
  ],
  'ps-subarray-sums-count-odd': [
    { input: '{"nums":[]}', output: '0' },
    { input: '{"nums":[1]}', output: '1' },
    { input: '{"nums":[1,2,3,4,5,6,7]}', output: '16' },
  ],
  'graph-clone-or-cycle-dir': [
    { input: '{"n":0,"edges":[]}', output: 'false' },
    { input: '{"n":2,"edges":[[0,0]]}', output: 'true' },
    { input: '{"n":4,"edges":[[0,1],[0,2],[1,3],[2,3]]}', output: 'false' },
  ],
  'dp-triangle-min-path': [
    { input: '{"triangle":[[1],[2,3]]}', output: '3' },
    { input: '{"triangle":[[-1],[2,3],[1,-1,-3]]}', output: '-1' },
    { input: '{"triangle":[[0],[0,0]]}', output: '0' },
  ],
  'dp-word-edit-wildcard-match': [
    { input: '{"s":"","p":"***"}', output: 'true' },
    { input: '{"s":"aa","p":"a"}', output: 'false' },
    { input: '{"s":"acdcb","p":"a*c?b"}', output: 'false' },
  ],
  'strings-group-shifted': [
    { input: '{"strings":[""]}', output: '1' },
    { input: '{"strings":["ab","ba"]}', output: '2' },
    { input: '{"strings":["zab","abc","cde"]}', output: '1' },
  ],
  'arrays-next-permutation': [
    { input: '{"nums":[]}', output: '[]' },
    { input: '{"nums":[1,1,5]}', output: '[1,5,1]' },
    { input: '{"nums":[1,3,2]}', output: '[2,1,3]' },
  ],
  'rec-decode-string-nested-count': [
    { input: '{"n":1,"k":1}', output: '[[1]]' },
    { input: '{"n":3,"k":3}', output: '[[1,2,3]]' },
    { input: '{"n":3,"k":1}', output: '[[1],[2],[3]]' },
  ],
  'bsearch-find-k-closest-sorted': [
    { input: '{"arr":[1,1,1,10,10,10],"k":1,"x":9}', output: '[10]' },
    { input: '{"arr":[0,1,2,2,2,3,6,8,8,9],"k":5,"x":4}', output: '[2,2,2,3,6]' },
    { input: '{"arr":[1],"k":1,"x":5}', output: '[1]' },
  ],
  'mstack-132-pattern-check': [
    { input: '{"nums":[1,2]}', output: 'false' },
    { input: '{"nums":[-1,3,2,0]}', output: 'true' },
    { input: '{"nums":[3,5,0,3,4]}', output: 'true' },
  ],
  'heap-top-k-words': [
    { input: '{"words":["a"],"k":1}', output: '["a"]' },
    { input: '{"words":["b","a","c"],"k":2}', output: '["a","b"]' },
    { input: '{"words":["go","go","cpp","py","py","py"],"k":2}', output: '["py","go"]' },
  ],
  'queue-circular-tour-stations': [
    { input: '{"deltas":[0]}', output: '0' },
    { input: '{"deltas":[-1,2,-1]}', output: '1' },
    { input: '{"deltas":[-3,-2]}', output: '-1' },
  ],
  'll-remove-duplicates-sorted': [
    { input: '{"head":[]}', output: '[]' },
    { input: '{"head":[1]}', output: '[1]' },
    { input: '{"head":[-5,-5,0,0,0,7]}', output: '[-5,0,7]' },
  ],
  'cpp-stl-next-greater-map': [
    { input: '{"scores":[5],"queries":[4,5,6]}', output: '[5,-1,-1]' },
    { input: '{"scores":[1,2,2,3],"queries":[1,2]}', output: '[2,3]' },
    { input: '{"scores":[-10,0],"queries":[-11,-10]}', output: '[-10,0]' },
  ],
  'comp-gcd-array': [
    { input: '{"nums":[42]}', output: '42' },
    { input: '{"nums":[15,25,35,55]}', output: '5' },
    { input: '{"nums":[100,200,400]}', output: '100' },
  ],
  'basics-sum-even-values': [
    { input: '{"values":[]}', output: '0' },
    { input: '{"values":[-2,-3,-4]}', output: '-6' },
    { input: '{"values":[1000000000,1000000000,1000000000]}', output: '3000000000' },
  ],
  'rec-tribonacci-memo': [
    { input: '{"n":0}', output: '1' },
    { input: '{"n":3}', output: '4' },
    { input: '{"n":10}', output: '274' },
  ],
  'lsearch-find-duplicate-cycle': [
    { input: '{"nums":[1,1]}', output: '1' },
    { input: '{"nums":[2,2,2,2,2]}', output: '2' },
    { input: '{"nums":[1,4,4,2,3]}', output: '4' },
  ],
  'trie-search-suggestions': [
    {
      input: '{"products":["bags","baggage","banner","box","cloths"],"searchWord":"bags"}',
      output:
        '[["baggage","bags","banner"],["baggage","bags","banner"],["baggage","bags"],["bags"]]',
    },
    { input: '{"products":[],"searchWord":"a"}', output: '[[]]' },
    { input: '{"products":["a","b"],"searchWord":""}', output: '[]' },
  ],
  'sp-swim-rising-water': [
    { input: '{"grid":[[5]]}', output: '5' },
    { input: '{"grid":[[3,2],[0,1]]}', output: '3' },
    { input: '{"grid":[[0,1,4],[2,3,5],[6,7,8]]}', output: '8' },
  ],
  'uf-num-operations-connect': [
    { input: '{"n":1,"connections":[]}', output: '0' },
    { input: '{"n":5,"connections":[[0,1],[0,2],[3,4],[2,3]]}', output: '0' },
    { input: '{"n":4,"connections":[[0,1],[0,2]]}', output: '-1' },
  ],
  'rt-range-freq-value-queries': [
    { input: '{"arr":[],"queries":[]}', output: '[]' },
    { input: '{"arr":[5,5,5,5],"queries":[[0,3,5],[1,2,5]]}', output: '[4,2]' },
    { input: '{"arr":[1,2,3],"queries":[[1,1,2]]}', output: '[1]' },
  ],
  'str-longest-dup-sub-check': [
    { input: '{"s":"abc","k":4}', output: 'false' },
    { input: '{"s":"aaaa","k":3}', output: 'true' },
    { input: '{"s":"abcd","k":1}', output: 'false' },
  ],
  'interview-median-stream-sliding': [
    {
      input:
        '{"ops":[["push",3],["push",1],["min"],["push",2],["min"],["pop"],["min"],["pop"],["min"]]}',
      output: '[1,1,1,3]',
    },
    { input: '{"ops":[["push",-5]]}', output: '[]' },
    { input: '{"ops":[["push",10],["push",10],["pop"],["min"]]}', output: '[10]' },
  ],
  'interview-lfu-simulation': [
    {
      input: '{"cap":1,"ops":[["put",2,1],["get",2],["put",3,2],["get",2],["get",3]]}',
      output: '[1,-1,2]',
    },
    {
      input:
        '{"cap":2,"ops":[["put",1,1],["put",2,2],["put",1,10],["get",1],["put",3,3],["get",2]]}',
      output: '[10,-1]',
    },
    { input: '{"cap":2,"ops":[["get",5]]}', output: '[-1]' },
  ],
  'oa-stdio-interval-overlap-max': [
    { input: '1\n10 20\n', output: '1' },
    { input: '3\n0 10\n2 8\n4 6\n', output: '3' },
    { input: '2\n1 5\n5 10\n', output: '1' },
  ],
  'dp-distinct-subseq-count': [
    { input: '{"s":"abc","t":""}', output: '1' },
    { input: '{"s":"a","t":"ab"}', output: '0' },
    { input: '{"s":"aaa","t":"aa"}', output: '3' },
  ],
  'arrays-merge-sorted-in-place': [
    { input: '{"nums1":[0],"m":0,"nums2":[5],"n":1}', output: '[5]' },
    { input: '{"nums1":[4,5,6,0,0,0],"m":3,"nums2":[1,2,3],"n":3}', output: '[1,2,3,4,5,6]' },
    { input: '{"nums1":[1,2],"m":2,"nums2":[],"n":0}', output: '[1,2]' },
  ],
  'ps-range-xor-static': [
    { input: '{"arr":[7],"queries":[[0,0]]}', output: '[7]' },
    { input: '{"arr":[1,1,1,1],"queries":[[0,3],[0,2]]}', output: '[0,1]' },
    { input: '{"arr":[5,2,9],"queries":[[0,2]]}', output: '[14]' },
  ],
  'strings-min-steps-anagram': [
    { input: '{"s":"","t":""}', output: '0' },
    { input: '{"s":"leetcode","t":"practice"}', output: '5' },
    { input: '{"s":"friend","t":"family"}', output: '4' },
  ],
  'matrix-kth-diag-sort': [
    { input: '{"mat":[[1,2]]}', output: '[[1,2]]' },
    { input: '{"mat":[[5,1],[2,3]]}', output: '[[3,1],[2,5]]' },
    { input: '{"mat":[[9,8,7],[6,5,4]]}', output: '[[5,4,7],[6,9,8]]' },
  ],
  'map-subarray-sum-zero-count': [
    { input: '{"nums":[]}', output: '0' },
    { input: '{"nums":[0]}', output: '1' },
    { input: '{"nums":[1,-1,1,-1]}', output: '4' },
  ],
  'arrays-max-subarray-circular': [
    { input: '{"nums":[1,-2,3,-2]}', output: '3' },
    { input: '{"nums":[-2]}', output: '-2' },
    { input: '{"nums":[8,-1,3,4]}', output: '15' },
  ],
  'bt-generate-subsets-target': [
    { input: '{"candidates":[1,1,1],"target":2}', output: '[[1,1]]' },
    { input: '{"candidates":[3,1,3,5,1,1],"target":8}', output: '[[1,1,1,5],[1,1,3,3],[3,5]]' },
    { input: '{"candidates":[2,3],"target":1}', output: '[]' },
  ],
};
