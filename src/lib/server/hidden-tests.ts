import { pathTests } from './path-tests';
import { hiddenTestsBank } from './hidden-tests-bank';
/** Server-only assessment data. Never import this module into a client component. */
export const hiddenTests: Record<string, { input: string; output: string }[]> = {
  ...pathTests,
  ...hiddenTestsBank,
  greeting: [
    { input: '{"name":"R"}', output: '"Hello, R!"' },
    { input: '{"name":"Sam Rivera"}', output: '"Hello, Sam Rivera!"' },
    { input: '{"name":"Noor"}', output: '"Hello, Noor!"' },
  ],
  'double-score': [
    { input: '{"score":1}', output: '2' },
    { input: '{"score":42}', output: '84' },
    { input: '{"score":1000000}', output: '2000000' },
  ],
  'temperature-label': [
    { input: '{"temperature":0}', output: '"cool"' },
    { input: '{"temperature":19}', output: '"cool"' },
    { input: '{"temperature":-1}', output: '"freezing"' },
    { input: '{"temperature":100}', output: '"warm"' },
  ],
  'ticket-price': [
    { input: '{"age":0}', output: '0' },
    { input: '{"age":4}', output: '0' },
    { input: '{"age":17}', output: '6' },
    { input: '{"age":130}', output: '10' },
  ],
  'sum-to-n': [
    { input: '{"n":1}', output: '1' },
    { input: '{"n":10}', output: '55' },
    { input: '{"n":10000}', output: '50005000' },
  ],
  'count-positive': [
    { input: '{"values":[0,0,-1,-4]}', output: '0' },
    { input: '{"values":[1,2,3,4]}', output: '4' },
    { input: '{"values":[1000000,-1000000,0,7]}', output: '2' },
  ],
  'word-length': [
    { input: '{"text":" "}', output: '1' },
    { input: '{"text":"AlgoPath"}', output: '8' },
    { input: '{"text":" a b "}', output: '5' },
  ],
  'first-match': [
    { input: '{"values":[],"target":0}', output: '-1' },
    { input: '{"values":[9],"target":9}', output: '0' },
    { input: '{"values":[-2,7,7,3],"target":7}', output: '1' },
    { input: '{"values":[2,4,6,8],"target":8}', output: '3' },
  ],
  'sorted-position': [
    { input: '{"values":[],"target":3}', output: '-1' },
    { input: '{"values":[-7],"target":-7}', output: '0' },
    { input: '{"values":[1,4,8,15],"target":15}', output: '3' },
    { input: '{"values":[1,4,8,15],"target":1}', output: '0' },
    { input: '{"values":[1,4,8,15],"target":0}', output: '-1' },
  ],
  'sort-scores': [
    { input: '{"values":[7]}', output: '[7]' },
    { input: '{"values":[10,2,1,20]}', output: '[1,2,10,20]' },
    { input: '{"values":[0,-1,-1,3,-5]}', output: '[-5,-1,-1,0,3]' },
    { input: '{"values":[4,3,2,1]}', output: '[1,2,3,4]' },
  ],
  'budget-pair': [
    { input: '{"prices":[],"budget":12}', output: '[]' },
    { input: '{"prices":[0,0],"budget":0}', output: '[0,1]' },
    { input: '{"prices":[4,4,6,6],"budget":10}', output: '[0,2]' },
    { input: '{"prices":[1,2,3,4],"budget":5}', output: '[1,2]' },
    { input: '{"prices":[2,8,4],"budget":13}', output: '[]' },
  ],
  'best-streak': [
    { input: '{"values":[-9],"k":1}', output: '-9' },
    { input: '{"values":[2,4,-1],"k":3}', output: '5' },
    { input: '{"values":[9,-2,5,1],"k":1}', output: '9' },
    { input: '{"values":[4,-10,6,7,-3],"k":2}', output: '13' },
  ],
  'balanced-brackets': [
    { input: '{"text":""}', output: 'true' },
    { input: '{"text":"(()"}', output: 'false' },
    { input: '{"text":"())"}', output: 'false' },
    { input: '{"text":"()()"}', output: 'true' },
  ],
  'countdown-sum': [
    { input: '{"n":1}', output: '1' },
    { input: '{"n":12}', output: '78' },
    { input: '{"n":100}', output: '5050' },
  ],
  'round-bonus': [
    { input: '{"score":0,"bonus":8}', output: '8' },
    { input: '{"score":1000000,"bonus":1000000}', output: '2000000' },
    { input: '{"score":21,"bonus":1}', output: '22' },
  ],
  'last-reading': [
    { input: '{"values":[0]}', output: '0' },
    { input: '{"values":[9,9,-4]}', output: '-4' },
    { input: '{"values":[-3,-3,7,2]}', output: '2' },
  ],
  'days-at-goal': [
    { input: '{"values":[],"target":3}', output: '0' },
    { input: '{"values":[0,1,0],"target":0}', output: '3' },
    { input: '{"values":[4,3,4,2],"target":4}', output: '2' },
  ],
  'relay-hops': [
    { input: '{"graph":[[]],"start":0,"end":0}', output: '0' },
    { input: '{"graph":[[1],[0,2],[1,3],[2]],"start":3,"end":0}', output: '3' },
    { input: '{"graph":[[],[2],[1]],"start":2,"end":0}', output: '-1' },
  ],
  'network-islands': [
    { input: '{"graph":[]}', output: '0' },
    { input: '{"graph":[[],[],[]]}', output: '3' },
    { input: '{"graph":[[1],[0],[3],[2],[]]}', output: '3' },
  ],
  'label-repairs': [
    { input: '{"source":"","target":"cat"}', output: '3' },
    { input: '{"source":"shelf","target":"shelf"}', output: '0' },
    { input: '{"source":"stone","target":"tone"}', output: '1' },
    { input: '{"source":"kitten","target":"sitting"}', output: '3' },
  ],
};
