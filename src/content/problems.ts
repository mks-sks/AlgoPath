import { pathProblems } from './path-content';
import { LEGACY_UPGRADES } from './legacy-enrichment';
import { expandedBankProblems } from './bank';
import { buildFunctionStarter, blindStarterFor } from '@/lib/code-templates';
import type { Problem, Language } from '@/lib/types';

function solutionTemplate(python: string, javascript: string, cpp = ''): Record<Language, string> {
  return {
    python: `import json\nimport sys\n\ndef solve(data):\n${python}\n\nif __name__ == "__main__":\n    data = json.loads(sys.stdin.read())\n    print(json.dumps(solve(data)))\n`,
    javascript: `function solve(data) {\n${javascript}\n}\n\nconst fs = require("fs");\nconst data = JSON.parse(fs.readFileSync(0, "utf8"));\nconsole.log(JSON.stringify(solve(data)));\n`,
    cpp: cpp || '#include <iostream>\nusing namespace std;\nint main() {\n    return 0;\n}\n',
  };
}
function starter(comment: string): Record<Language, string> {
  return solutionTemplate(
    `    # ${comment}\n    # Change only the solve function; keep the input/output wrapper below.\n    # None is a placeholder. Replace it with your answer.\n    return None`,
    `  // ${comment}\n  // Change only solve; keep the input/output wrapper below.\n  // null is a placeholder. Replace it with your answer.\n  return null;`,
    `// ${comment}\n#include <iostream>\nusing namespace std;\nint main() {\n    return 0;\n}\n`,
  );
}

const rawBaseProblems: Problem[] = [
  {
    id: 'greeting',
    title: 'A Personal Greeting',
    topicId: 'programming-basics',
    difficulty: 'Starter',
    description:
      'A study club wants to welcome each new member. Given a name, return a message in exactly this form: Hello, NAME! Keep the name unchanged and include the comma, space, and exclamation mark.',
    input: 'A JSON object with a string field name.',
    output: 'A JSON string containing the welcome message.',
    constraints: ['name contains 1–60 characters.', 'The name has no leading or trailing spaces.'],
    examples: [
      {
        input: '{"name":"Ari"}',
        output: '"Hello, Ari!"',
        explanation: 'Insert Ari between the greeting and the exclamation mark.',
      },
      {
        input: '{"name":"Mei Lin"}',
        output: '"Hello, Mei Lin!"',
        explanation: 'Preserve the space inside the name.',
      },
    ],
    starter: starter('Read the name from data["name"] in Python or data.name in JavaScript.'),
    functionName: 'solve',
    prerequisites: [],
    hints: [
      'The answer combines fixed text with one input value.',
      'Join "Hello, ", the supplied name, and "!" in that order.',
      'Return the joined text; the supplied wrapper handles JSON output.',
    ],
  },
  {
    id: 'double-score',
    title: 'Double the Practice Points',
    topicId: 'programming-basics',
    difficulty: 'Starter',
    description:
      'A practice activity awards a bonus equal to the points already earned. Given the original score, return the final score after doubling it.',
    input: 'A JSON object with an integer field score.',
    output: 'A JSON integer: twice the original score.',
    constraints: ['0 ≤ score ≤ 1,000,000.'],
    examples: [
      {
        input: '{"score":7}',
        output: '14',
        explanation: 'The original 7 points plus a 7-point bonus gives 14.',
      },
      { input: '{"score":0}', output: '0', explanation: 'Doubling zero still produces zero.' },
    ],
    starter: starter('Use the numeric score from the input.'),
    functionName: 'solve',
    prerequisites: [],
    hints: [
      'Both the original score and bonus have the same value.',
      'Multiplication by 2 combines the score and equal bonus.',
      'Read score, calculate its product with 2, and return that number.',
    ],
  },
  {
    id: 'temperature-label',
    title: 'Temperature Labels',
    topicId: 'programming-basics',
    difficulty: 'Starter',
    description:
      'A garden sensor displays one label for a temperature in degrees Celsius. Return "freezing" below 0, "cool" from 0 up to but excluding 20, and "warm" at 20 or above.',
    input: 'A JSON object with an integer field temperature.',
    output: 'A JSON string: "freezing", "cool", or "warm".',
    constraints: ['-100 ≤ temperature ≤ 100.'],
    examples: [
      { input: '{"temperature":-3}', output: '"freezing"', explanation: '-3 is below 0.' },
      {
        input: '{"temperature":20}',
        output: '"warm"',
        explanation: '20 belongs to the warm range, not the cool range.',
      },
    ],
    starter: starter('Choose one label using the temperature boundaries.'),
    functionName: 'solve',
    prerequisites: [],
    hints: [
      'There are two boundaries: 0 and 20.',
      'Check the smallest range first, then the next range, then use the remaining case.',
      'If temperature < 0 return freezing; otherwise if temperature < 20 return cool; otherwise return warm.',
    ],
  },
  {
    id: 'ticket-price',
    title: 'Science Center Tickets',
    topicId: 'programming-basics',
    difficulty: 'Starter',
    description:
      'A community science center charges 0 credits for visitors younger than 5, 6 credits for ages 5 through 17 inclusive, and 10 credits for ages 18 and above. Return the ticket price for the supplied age.',
    input: 'A JSON object with an integer field age.',
    output: 'A JSON integer: 0, 6, or 10.',
    constraints: ['0 ≤ age ≤ 130.'],
    examples: [
      { input: '{"age":5}', output: '6', explanation: 'The free range ends before age 5.' },
      { input: '{"age":18}', output: '10', explanation: 'Adult pricing begins at 18.' },
    ],
    starter: starter('Translate the three age ranges into conditions.'),
    functionName: 'solve',
    prerequisites: [],
    hints: [
      'Test ages 4, 5, 17, and 18 to check both boundaries.',
      'After handling ages below 5, the next condition can check ages below 18.',
      'Return 0 for age < 5, 6 for the remaining ages < 18, and 10 otherwise.',
    ],
  },
  {
    id: 'sum-to-n',
    title: 'A Growing Reading Goal',
    topicId: 'programming-basics',
    difficulty: 'Starter',
    description:
      'A reader plans 1 page on day one, 2 pages on day two, and so on through n pages on day n. Return the total planned pages across all n days. For n = 0, return 0. Practice building a running total with a loop.',
    input: 'A JSON object with an integer field n.',
    output: 'A JSON integer containing 1 + 2 + … + n.',
    constraints: ['0 ≤ n ≤ 10,000.'],
    examples: [
      { input: '{"n":4}', output: '10', explanation: '1 + 2 + 3 + 4 = 10.' },
      { input: '{"n":0}', output: '0', explanation: 'No days means no pages.' },
    ],
    starter: starter('Initialize a total before a loop over the days.'),
    functionName: 'solve',
    prerequisites: [],
    hints: [
      'The total starts at zero before the first day.',
      'Add each integer from 1 through n, including n.',
      'Keep the accumulator outside the loop and return it after the loop finishes.',
    ],
  },
  {
    id: 'count-positive',
    title: 'Count Sunny Readings',
    topicId: 'arrays',
    difficulty: 'Easy',
    description:
      'A sensor stores daily energy balances in an array. A positive balance means the panel produced more energy than it consumed. Count how many values are strictly greater than zero. Zero and negative balances do not count.',
    input: 'A JSON object with an integer array values.',
    output: 'A JSON integer: the number of positive values.',
    constraints: ['0 ≤ values.length ≤ 10,000.', '-1,000,000 ≤ values[i] ≤ 1,000,000.'],
    examples: [
      {
        input: '{"values":[-2,0,5,3]}',
        output: '2',
        explanation: 'Only 5 and 3 are strictly positive.',
      },
      {
        input: '{"values":[]}',
        output: '0',
        explanation: 'An empty collection contains no positive values.',
      },
    ],
    starter: starter('Visit every value and count values greater than zero.'),
    functionName: 'solve',
    prerequisites: ['programming-basics'],
    hints: [
      'Use a count initialized to zero.',
      'For each value, increase the count only when value > 0.',
      'The answer is how many values match, not the sum of matching values.',
    ],
  },
  {
    id: 'word-length',
    title: 'Message Length',
    topicId: 'programming-basics',
    difficulty: 'Starter',
    description:
      'A small noticeboard accepts English letters and spaces. Return the number of characters in a message, including every space. An empty message has length zero.',
    input: 'A JSON object with a string field text.',
    output: 'A JSON integer containing the message length.',
    constraints: [
      '0 ≤ text.length ≤ 1,000.',
      'text contains only ASCII English letters A–Z, a–z, and spaces.',
    ],
    examples: [
      {
        input: '{"text":"hi there"}',
        output: '8',
        explanation: 'Two letters, a space, and five more letters total eight characters.',
      },
      { input: '{"text":""}', output: '0', explanation: 'The empty string has no characters.' },
    ],
    starter: starter('Find the length of the text, including spaces.'),
    functionName: 'solve',
    prerequisites: [],
    hints: [
      'Spaces are characters too; do not split the message into words.',
      'Python provides len(text); JavaScript provides text.length.',
      'Return the length directly as a number.',
    ],
  },
  {
    id: 'first-match',
    title: 'Find the First Matching Label',
    topicId: 'linear-search',
    difficulty: 'Easy',
    description:
      'A row of boxes has numeric labels in no particular order. Find the zero-based index of the first box whose label equals target. If no label matches, return -1. Repeated labels are allowed.',
    input: 'A JSON object with an integer array values and integer target.',
    output: 'A JSON integer: the first matching index, or -1.',
    constraints: [
      '0 ≤ values.length ≤ 10,000.',
      'Each value and target is between -1,000,000 and 1,000,000.',
    ],
    examples: [
      {
        input: '{"values":[4,9,4,2],"target":4}',
        output: '0',
        explanation: 'The first 4 is at index 0, although another appears later.',
      },
      { input: '{"values":[3,6],"target":8}', output: '-1', explanation: 'Neither label is 8.' },
    ],
    starter: starter('Search from left to right and return the first matching index.'),
    functionName: 'solve',
    prerequisites: ['arrays'],
    hints: [
      'The array is unsorted, so a middle value cannot rule out either side.',
      'Track the current index while checking each value.',
      'Return immediately when a value matches; return -1 only after the full search.',
    ],
  },
  {
    id: 'sorted-position',
    title: 'Find a Catalog Record',
    topicId: 'binary-search',
    difficulty: 'Easy',
    description:
      'A small in-memory catalog stores unique record IDs in strictly increasing order. Return the zero-based index of target, or -1 if it is absent. Use binary search to practice shrinking the candidate interval.',
    input: 'A JSON object with a strictly increasing integer array values and integer target.',
    output: 'A JSON integer containing the matching index, or -1.',
    constraints: [
      '0 ≤ values.length ≤ 100,000.',
      'Values are unique and sorted in ascending order.',
      'Each value and target is between -1,000,000 and 1,000,000.',
    ],
    examples: [
      {
        input: '{"values":[2,5,9,14,20],"target":14}',
        output: '3',
        explanation: 'The record 14 is at index 3.',
      },
      {
        input: '{"values":[2,5,9],"target":8}',
        output: '-1',
        explanation: 'The catalog does not contain record 8.',
      },
    ],
    starter: starter('Maintain low and high bounds for a binary search.'),
    functionName: 'solve',
    prerequisites: ['arrays', 'linear-search'],
    applicationId: 'binary-search',
    hints: [
      'Sorted order means a comparison can eliminate a whole side.',
      'Compare the target with the middle element of the current interval.',
      'Use low = mid + 1 or high = mid - 1 to exclude the checked middle; stop when low > high.',
    ],
  },
  {
    id: 'sort-scores',
    title: 'Order the Workshop Scores',
    topicId: 'sorting',
    difficulty: 'Easy',
    description:
      'A workshop records integer exercise scores. Return a new ordering of every score from smallest to largest, preserving repeated values. Practice adjacent comparisons; the judge checks the result rather than requiring a particular sorting algorithm.',
    input: 'A JSON object with an integer array values.',
    output: 'A JSON array containing the same values in ascending order.',
    constraints: ['0 ≤ values.length ≤ 500.', '-10,000 ≤ values[i] ≤ 10,000.'],
    examples: [
      {
        input: '{"values":[5,2,4,2]}',
        output: '[2,2,4,5]',
        explanation: 'Both copies of 2 remain in the sorted result.',
      },
      {
        input: '{"values":[]}',
        output: '[]',
        explanation: 'An empty collection is already ordered.',
      },
    ],
    starter: starter('Compare and reorder values into ascending numeric order.'),
    functionName: 'solve',
    prerequisites: ['arrays'],
    hints: [
      'After a full bubble-sort pass, the largest remaining value is at the right end.',
      'Compare neighbors and swap when the left value is larger.',
      'Repeat passes over the unsorted prefix. If using JavaScript sort, supply a numeric comparator.',
    ],
  },
  {
    id: 'budget-pair',
    title: 'A Pair Within the Budget',
    topicId: 'two-sum',
    difficulty: 'Easy',
    description:
      'A gift shop lists product prices in integer credits. Find two distinct product indices whose prices sum exactly to budget. Return [i, j] with i < j. If several pairs exist, choose the smallest j; for that j, choose the smallest i. Return [] if no pair exists. Each position represents one available product.',
    input: 'A JSON object with an integer array prices and integer budget.',
    output: 'A JSON array with two indices, or an empty array.',
    constraints: [
      '0 ≤ prices.length ≤ 10,000.',
      '0 ≤ prices[i] ≤ 1,000,000.',
      '0 ≤ budget ≤ 2,000,000.',
    ],
    examples: [
      {
        input: '{"prices":[12,7,18],"budget":30}',
        output: '[0,2]',
        explanation: 'The products at indices 0 and 2 cost 12 + 18 = 30.',
      },
      {
        input: '{"prices":[10,10,5],"budget":20}',
        output: '[0,1]',
        explanation: 'Two separate products may have the same price.',
      },
      {
        input: '{"prices":[10],"budget":20}',
        output: '[]',
        explanation: 'One product cannot be selected twice.',
      },
    ],
    starter: starter('Remember the earliest index of each price you have already visited.'),
    functionName: 'solve',
    prerequisites: ['arrays', 'linear-search'],
    applicationId: 'product-pairs',
    hints: [
      'For a price p, the missing price is budget - p.',
      'Use a hash map from earlier prices to their earliest indices.',
      'At each j, check for the complement before storing prices[j]. Return the first pair found, and never overwrite an earlier index.',
    ],
  },
  {
    id: 'best-streak',
    title: 'The Strongest Activity Streak',
    topicId: 'sliding-window',
    difficulty: 'Medium',
    description:
      'An activity log stores a daily balance that may be positive or negative. Find the largest sum among all consecutive windows of exactly k days. Every answer must come from a real window, even when all balances are negative.',
    input: 'A JSON object with an integer array values and integer k.',
    output: 'A JSON integer containing the maximum k-element window sum.',
    constraints: [
      '1 ≤ values.length ≤ 100,000.',
      '1 ≤ k ≤ values.length.',
      '-10,000 ≤ values[i] ≤ 10,000.',
    ],
    examples: [
      {
        input: '{"values":[3,1,5,2],"k":2}',
        output: '7',
        explanation: 'The windows sum to 4, 6, and 7; [5,2] is strongest.',
      },
      {
        input: '{"values":[-5,-2,-4],"k":2}',
        output: '-6',
        explanation: 'The two sums are -7 and -6. Zero is not a valid candidate.',
      },
    ],
    starter: starter('Compute the first window, then update its sum as it slides.'),
    functionName: 'solve',
    prerequisites: ['arrays'],
    applicationId: 'rate-limiter',
    hints: [
      'Adjacent fixed-size windows share k - 1 values.',
      'Subtract the outgoing value and add the incoming one.',
      'Initialize best from the first actual window, then compare after each slide.',
    ],
  },
  {
    id: 'balanced-brackets',
    title: 'Balanced Parentheses',
    topicId: 'stacks',
    difficulty: 'Easy',
    description:
      'A tiny expression editor records only opening and closing parentheses. Return true if every closing parenthesis matches an earlier unmatched opening parenthesis and no openings remain at the end. The empty string is balanced.',
    input: 'A JSON object with a string field text containing only ( and ).',
    output: 'A JSON boolean: true or false.',
    constraints: ['0 ≤ text.length ≤ 10,000.', 'Only the characters ( and ) appear.'],
    examples: [
      {
        input: '{"text":"(()())"}',
        output: 'true',
        explanation: 'Every closing symbol matches the most recent unmatched opening.',
      },
      {
        input: '{"text":")("}',
        output: 'false',
        explanation: 'The first closing symbol has nothing to match, despite equal counts.',
      },
    ],
    starter: starter('Use a stack to track opening parentheses that still need a match.'),
    functionName: 'solve',
    prerequisites: ['arrays'],
    applicationId: 'undo-redo',
    hints: [
      'Equal counts do not guarantee valid ordering.',
      'Push an opening symbol; a closing symbol needs a nonempty stack to pop.',
      'Reject an unmatched closing symbol immediately, and require an empty stack after the full scan.',
    ],
  },
  {
    id: 'countdown-sum',
    title: 'A Recursive Countdown Total',
    topicId: 'recursion',
    difficulty: 'Easy',
    description:
      'A countdown adds the current number to the total of all smaller positive numbers. Given n, return n + (n - 1) + … + 1. Use a recursive helper as a learning exercise, with a base case at zero. The judge checks the result; an iterative solution is also valid.',
    input: 'A JSON object with an integer field n.',
    output: 'A JSON integer containing the countdown total.',
    constraints: ['0 ≤ n ≤ 100, keeping the teaching example below ordinary recursion limits.'],
    examples: [
      { input: '{"n":3}', output: '6', explanation: '3 + 2 + 1 = 6.' },
      {
        input: '{"n":0}',
        output: '0',
        explanation: 'The base case returns zero without another recursive call.',
      },
    ],
    starter: starter('Define a base case and reduce n in every recursive call.'),
    functionName: 'solve',
    prerequisites: ['programming-basics'],
    hints: [
      'The simplest problem is n = 0, whose answer is 0.',
      'For positive n, the answer is n plus the answer for n - 1.',
      'Make sure the base case returns before making another call. Trace n = 2 to check termination.',
    ],
  },
  {
    id: 'round-bonus',
    title: 'Add the Round Bonus',
    topicId: 'programming-basics',
    difficulty: 'Starter',
    description:
      'A player ends a round with a score and a bonus. The starter already reads the score. Replace the missing expression marked ___ so the function adds the bonus from the input.',
    input: 'A JSON object containing integer fields score and bonus.',
    output: 'The updated score as a JSON number.',
    constraints: ['Both fields are integers between 0 and 1,000,000.'],
    examples: [
      {
        input: '{"score":12,"bonus":3}',
        output: '15',
        explanation: 'Start with 12 points and add the 3 earned this round.',
      },
      {
        input: '{"score":9,"bonus":0}',
        output: '9',
        explanation: 'A round with zero bonus leaves the score unchanged.',
      },
    ],
    starter: solutionTemplate(
      '    score = data["score"]\n    # Fill the gap with the bonus from the input.\n    return score + ___',
      '  const score = data.score;\n  // Fill the gap with the bonus from the input.\n  return score + ___;',
    ),
    functionName: 'solve',
    prerequisites: [],
    hints: [
      'Which field changes from one round to the next?',
      'Read the bonus field just as the starter reads score.',
      'Use data["bonus"] in Python or data.bonus in JavaScript.',
    ],
  },
  {
    id: 'last-reading',
    title: 'Repair the Sensor Display',
    topicId: 'programming-basics',
    difficulty: 'Starter',
    description:
      'A display should show the most recent reading. Its program currently uses the length of the list as an index. Run it on the first example, then correct the index so it works for every nonempty list.',
    input: 'A JSON object containing a nonempty integer list named values.',
    output: 'The final reading as a JSON number.',
    constraints: ['The list has 1–1000 readings.', 'Each reading is between −10,000 and 10,000.'],
    examples: [
      {
        input: '{"values":[14,18,16]}',
        output: '16',
        explanation: 'The third reading has index 2.',
      },
      { input: '{"values":[-2]}', output: '-2', explanation: 'The only reading is at index 0.' },
    ],
    starter: solutionTemplate(
      '    values = data["values"]\n    return values[len(values)]',
      '  const values = data.values;\n  return values[values.length];',
    ),
    functionName: 'solve',
    prerequisites: [],
    hints: [
      'Write down the indices for three readings.',
      'Length counts items from one. Indices start at zero.',
      'Subtract one from the length before indexing.',
    ],
  },
  {
    id: 'days-at-goal',
    title: 'Change the Daily Goal',
    topicId: 'programming-basics',
    difficulty: 'Starter',
    description:
      'A tracker currently counts days with any positive activity. Change its condition to count days with at least the supplied target. A day exactly on target counts.',
    input: 'A JSON object with an integer list values and an integer target.',
    output: 'The number of qualifying days.',
    constraints: ['There are 0–1000 days.', 'Counts and target are integers between 0 and 10,000.'],
    examples: [
      {
        input: '{"values":[2,5,7],"target":5}',
        output: '2',
        explanation: 'The 5 and the 7 both meet a goal of 5.',
      },
      {
        input: '{"values":[1,1],"target":2}',
        output: '0',
        explanation: 'Both days fall short of the target.',
      },
    ],
    starter: solutionTemplate(
      '    count = 0\n    for value in data["values"]:\n        if value > 0:\n            count += 1\n    return count',
      '  let count = 0;\n  for (const value of data.values) {\n    if (value > 0) count += 1;\n  }\n  return count;',
    ),
    functionName: 'solve',
    prerequisites: [],
    hints: [
      'The loop already visits each day once.',
      'A day qualifies when its count equals or exceeds the input target.',
      'Compare value >= data["target"] in Python or value >= data.target in JavaScript.',
    ],
  },
  {
    id: 'relay-hops',
    title: 'Count Relay Links',
    topicId: 'graph-traversal',
    difficulty: 'Medium',
    description:
      'Messages travel between connected relay stations. Every link costs one hop. Find the fewest hops needed from start to end, or return -1 when no route exists.',
    input:
      'A JSON object with graph, start and end. graph[i] lists the station IDs linked to i; links run in both directions.',
    output: 'An integer hop count, or -1 if unreachable.',
    constraints: [
      'There are 1–100 stations numbered from zero. Start and end are valid IDs.',
      'Neighbor lists contain valid, distinct station IDs.',
    ],
    examples: [
      {
        input: '{"graph":[[1,2],[0,3],[0,3],[1,2]],"start":0,"end":3}',
        output: '2',
        explanation: 'The routes 0 → 1 → 3 and 0 → 2 → 3 both use two links.',
      },
      {
        input: '{"graph":[[1],[0],[]],"start":0,"end":2}',
        output: '-1',
        explanation: 'Station 2 is outside the connected group containing station 0.',
      },
    ],
    starter: starter('Track the number of links used to reach each station.'),
    functionName: 'solve',
    prerequisites: ['arrays', 'stacks'],
    hints: [
      'Group queued stations by their distance from start.',
      'Record a station’s distance the first time it enters the queue.',
      'Initialize every distance to -1, set start to 0, and give each unseen neighbor distance[current] + 1.',
    ],
    applicationId: 'shortest-path',
  },
  {
    id: 'network-islands',
    title: 'Count Network Islands',
    topicId: 'graph-traversal',
    difficulty: 'Medium',
    description:
      'Each device lists its two-way connections. Count the separate groups of devices. A group includes every device reachable from any one of its members, including a device that stands alone.',
    input: 'A JSON object with graph. graph[i] is the list of device IDs connected to device i.',
    output: 'The number of connected components.',
    constraints: [
      'There are 0–100 devices numbered from zero.',
      'All links are listed in both directions with valid endpoints.',
    ],
    examples: [
      {
        input: '{"graph":[[1],[0],[]]}',
        output: '2',
        explanation: 'Devices 0 and 1 share a group. Device 2 forms a group on its own.',
      },
      {
        input: '{"graph":[[1,2],[0,2],[0,1]]}',
        output: '1',
        explanation: 'All three devices reach each other even though the network has a cycle.',
      },
    ],
    starter: starter('Start one search per unseen device.'),
    functionName: 'solve',
    prerequisites: ['arrays', 'stacks'],
    hints: [
      'How many groups will one complete search visit?',
      'Keep one seen set throughout the scan, including between searches.',
      'Increment the count only when taking a previously unseen start. Mark each neighbor as you push it.',
    ],
  },
  {
    id: 'label-repairs',
    title: 'Repair a Shelf Label',
    topicId: 'dynamic-programming',
    difficulty: 'Hard',
    description:
      'Convert a mistyped shelf label to its intended spelling. Each insertion, deletion or replacement of one lowercase letter costs one. Return the smallest total cost. Adjacent letters cannot be swapped as a single edit.',
    input: 'A JSON object with the strings source and target.',
    output: 'The minimum number of edits as an integer.',
    constraints: [
      'Both strings contain only lowercase English letters.',
      'Each string has 0–100 letters.',
    ],
    examples: [
      {
        input: '{"source":"at","target":"cat"}',
        output: '1',
        explanation: 'Insert c at the beginning.',
      },
      {
        input: '{"source":"ab","target":"ba"}',
        output: '2',
        explanation: 'Replace both letters. A direct swap is outside the allowed operations.',
      },
    ],
    starter: starter('Define your table entry for two prefixes before filling any cells.'),
    functionName: 'solve',
    prerequisites: ['arrays', 'recursion'],
    hints: [
      'Converting an empty string to a prefix of length j costs j insertions.',
      'Compare the final letters of the two prefixes. Deleting or inserting costs one; keeping a matching letter costs zero.',
      'Use the minimum of above + 1, left + 1 and diagonal + mismatch. Keep two rows to save space.',
    ],
    applicationId: 'edit-distance',
  },
];

function upgradeLegacy(p: Problem): Problem {
  const up = LEGACY_UPGRADES[p.id];
  if (!up) return p;
  const next: Problem = {
    ...p,
    format: 'function',
    signature: up.signature,
    functionName: up.signature.method,
    pattern: up.pattern,
    edgeCases: up.edgeCases,
    complexity: up.complexity,
    solution: up.solution,
    starter: up.starterOverride ?? {
      python: buildFunctionStarter(up.signature, 'python'),
      javascript: buildFunctionStarter(up.signature, 'javascript'),
      cpp: buildFunctionStarter(up.signature, 'cpp'),
    },
  };
  next.blindStarter = {
    python: blindStarterFor(next, 'python'),
    javascript: blindStarterFor(next, 'javascript'),
    cpp: blindStarterFor(next, 'cpp'),
  };
  return next;
}

export const problems: Problem[] = [
  ...rawBaseProblems.map(upgradeLegacy),
  ...pathProblems,
  ...expandedBankProblems,
];
