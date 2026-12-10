export const pathTests: Record<string, { input: string; output: string }[]> = {
  'inspection-rounds': [
    {
      input: '{"n":0}',
      output: '0',
    },
    {
      input: '{"n":1}',
      output: '1',
    },
    {
      input: '{"n":31}',
      output: '5',
    },
  ],
  'sorted-budget': [
    {
      input: '{"values":[],"target":0}',
      output: 'false',
    },
    {
      input: '{"values":[4,4],"target":8}',
      output: 'true',
    },
    {
      input: '{"values":[1,2,6],"target":6}',
      output: 'false',
    },
  ],
  'interval-total': [
    {
      input: '{"values":[-2,-6],"left":0,"right":1}',
      output: '-8',
    },
    {
      input: '{"values":[1,2,3],"left":1,"right":1}',
      output: '2',
    },
    {
      input: '{"values":[0,0],"left":0,"right":0}',
      output: '0',
    },
  ],
  'reverse-links': [
    {
      input: '{"next":[],"head":-1}',
      output: '[]',
    },
    {
      input: '{"next":[-1],"head":0}',
      output: '[-1]',
    },
    {
      input: '{"next":[-1,0],"head":1}',
      output: '[1,-1]',
    },
  ],
  'service-line': [
    {
      input: '{"events":[]}',
      output: '[]',
    },
    {
      input: '{"events":["X","X",null,null]}',
      output: '["X","X"]',
    },
    {
      input: '{"events":["Z"]}',
      output: '[]',
    },
  ],
  'tree-verification': [
    {
      input: '{"values":[]}',
      output: 'true',
    },
    {
      input: '{"values":[1,1]}',
      output: 'false',
    },
    {
      input: '{"values":[0,-2,3]}',
      output: 'true',
    },
  ],
  'smallest-deadlines': [
    {
      input: '{"values":[],"k":0}',
      output: '[]',
    },
    {
      input: '{"values":[1],"k":1}',
      output: '[1]',
    },
    {
      input: '{"values":[3,-1,2],"k":3}',
      output: '[-1,2,3]',
    },
  ],
  'target-selections': [
    {
      input: '{"values":[],"target":0}',
      output: '1',
    },
    {
      input: '{"values":[0,0],"target":0}',
      output: '4',
    },
    {
      input: '{"values":[-1,2],"target":1}',
      output: '1',
    },
  ],
  'meeting-slots': [
    {
      input: '{"slots":[]}',
      output: '0',
    },
    {
      input: '{"slots":[[1,4],[1,4]]}',
      output: '1',
    },
    {
      input: '{"slots":[[5,7],[0,5],[3,6]]}',
      output: '2',
    },
  ],
  'prefix-count': [
    {
      input: '{"words":[],"prefixes":[""]}',
      output: '[0]',
    },
    {
      input: '{"words":["a"],"prefixes":[]}',
      output: '[]',
    },
    {
      input: '{"words":["ant","an"],"prefixes":["an","ant"]}',
      output: '[2,1]',
    },
  ],
  'travel-time': [
    {
      input: '{"n":1,"edges":[]}',
      output: '0',
    },
    {
      input: '{"n":2,"edges":[[1,0,1]]}',
      output: '-1',
    },
    {
      input: '{"n":2,"edges":[[0,1,4],[0,1,0]]}',
      output: '0',
    },
  ],
  'merge-stations': [
    {
      input: '{"n":1,"links":[[0,0]]}',
      output: '[1]',
    },
    {
      input: '{"n":3,"links":[]}',
      output: '[]',
    },
    {
      input: '{"n":4,"links":[[2,2],[2,1]]}',
      output: '[4,3]',
    },
  ],
  'live-prefix': [
    {
      input: '{"n":2,"ops":[]}',
      output: '[]',
    },
    {
      input: '{"n":1,"ops":[["add",0,-3],["sum",0]]}',
      output: '[-3]',
    },
    {
      input: '{"n":3,"ops":[["add",2,5],["add",0,2],["sum",1],["sum",2]]}',
      output: '[2,7]',
    },
  ],
  'overlap-count': [
    {
      input: '{"text":"","pattern":"x"}',
      output: '0',
    },
    {
      input: '{"text":"abc","pattern":"abcd"}',
      output: '0',
    },
    {
      input: '{"text":"ababab","pattern":"ab"}',
      output: '3',
    },
  ],
  'first-capacity': [
    {
      input: '{"values":[],"target":5}',
      output: '0',
    },
    {
      input: '{"values":[-3,-3,0],"target":-10}',
      output: '0',
    },
    {
      input: '{"values":[1,2,7],"target":4}',
      output: '2',
    },
  ],
  'zone-peak': [
    {
      input: '{"values":[-8,-3,-7],"ops":[["max",0,2]]}',
      output: '[-3]',
    },
    {
      input: '{"values":[12],"ops":[["set",0,-6],["max",0,0]]}',
      output: '[-6]',
    },
    {
      input: '{"values":[3,2,5,8,6],"ops":[["max",2,4],["set",3,1],["max",1,3]]}',
      output: '[8,5]',
    },
  ],
};
