import type { Problem, Language } from './types';
import { blindStarterFor } from './code-templates';

export const blankTemplate: Record<Language, string> = {
  python:
    'import json\nimport sys\n\ndef solve(data):\n    # Write your solution here.\n    return None\n\ndata = json.loads(sys.stdin.read())\nprint(json.dumps(solve(data)))\n',
  javascript:
    'function solve(data) {\n  // Write your solution here.\n  return null;\n}\n\nconst fs = require("fs");\nconst data = JSON.parse(fs.readFileSync(0, "utf8"));\nconsole.log(JSON.stringify(solve(data)));\n',
  cpp:
    '#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your solution here.\n    return 0;\n}\n',
};

export function blindStarter(problem: Problem, language: Language): string {
  if (problem.format === 'function' || problem.format === 'stdio') {
    return blindStarterFor(problem, language);
  }
  return blankTemplate[language];
}

const statements: Record<string, string> = {
  'sorted-position':
    'Return the position of the requested catalog ID in the ordered list. Return -1 if it is absent.',
  'budget-pair':
    'Return the two distinct product indices that meet the gift-card budget. Use the first qualifying second index, then the earliest first index. Return an empty list if there is no pair.',
  'round-bonus': 'Return the score after applying the supplied bonus.',
  'last-reading': 'Return the most recent value recorded by the sensor.',
  'days-at-goal': 'Count the days whose activity reaches or exceeds the given target.',
  'sort-scores': 'Return all supplied scores in ascending order, including duplicate values.',
  'countdown-sum': 'Return the sum of all integers from 1 through n, inclusive.',
  'label-repairs':
    'Find the minimum number of single-letter insertions, deletions or replacements that transform the source label into the target.',
};
export const blindStatement = (p: Problem) => statements[p.id] || p.description;
