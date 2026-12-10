export const labStages = [
  { id: 'predict', title: 'Predict the output', problemId: null },
  { id: 'fill', title: 'Fill a gap', problemId: 'round-bonus' },
  { id: 'repair', title: 'Fix an index', problemId: 'last-reading' },
  { id: 'modify', title: 'Change a condition', problemId: 'days-at-goal' },
  { id: 'function', title: 'Write a function', problemId: 'count-positive' },
  { id: 'independent', title: 'Solve independently', problemId: 'first-match' },
] as const;
