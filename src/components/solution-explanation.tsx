'use client';
import { useState } from 'react';
import { useCurriculum } from './curriculum-provider';
import { useLearner } from './learner-provider';
import { patternFor } from '@/lib/practice-engine';
import type { Language, Problem } from '@/lib/types';

const explanations: Record<string, string> = {
  greeting:
    'Join the greeting, the supplied name and the final exclamation mark in that order. Return the resulting string so the output wrapper handles quotation marks.',
  'double-score':
    'Multiply the numeric score by two. The answer stays numeric, including when the original score is zero or negative.',
  'temperature-label':
    'Check the freezing boundary first, then the cool boundary. Each earlier check removes its range from consideration, leaving warm as the final case.',
  'ticket-price':
    'Test ages below five first, then ages below eighteen. Return the adult price for everyone left. Testing the smaller boundary first keeps children in the correct group.',
  'sum-to-n':
    'The first and last terms sum to n + 1, as do the second and second-to-last. Pairing all n terms gives n × (n + 1) / 2 in constant time.',
  'count-positive':
    'Start a counter at zero and increment only for values greater than zero. After scanning the first i readings, the counter equals the number of positive values in that prefix. The scan takes linear time and constant extra space.',
  'word-length':
    'Read the text field and count its characters within the stated input alphabet. Return a number, including zero for an empty message.',
  'first-match':
    'Visit indices from left to right. Return as soon as the current value equals the target. If the loop ends, every index has been checked, so return −1. Worst-case time is linear.',
  'sorted-position':
    'Keep two inclusive bounds around every position that could still contain the target. Compare the middle value and discard the half that cannot contain it. Stop when the bounds cross. This uses logarithmic time and constant extra space.',
  'sort-scores':
    'Insertion sort maintains an ordered prefix. Take the next score, shift larger entries one position right and insert it in the gap. Equal scores remain present. Worst-case time is quadratic and the in-place version uses constant extra space.',
  'budget-pair':
    'Scan prices by increasing second index. Look up budget minus the current price before recording that price. Store only the first index of each price so ties use the earliest partner. Expected time and auxiliary space are linear.',
  'best-streak':
    'Sum the first complete window and use it as the initial best, even when negative. On each slide, add the incoming value and subtract the outgoing value. Compare each complete window with the best. This takes linear time and constant extra space.',
  'balanced-brackets':
    'Count unmatched opening parentheses. A closing parenthesis with no unmatched opening makes the string invalid immediately. Otherwise decrement the count and accept only when the final count is zero.',
  'countdown-sum':
    'Use zero as the base case. For positive n, add n to the sum for n − 1. Each recursive call reduces the input and contributes one term. The recursive version takes linear time and stack space.',
  'round-bonus':
    'Read the score and bonus as separate numbers. Add them once and return their sum, which also handles a bonus of zero.',
  'last-reading':
    'For a nonempty list of length n the final valid index is n − 1. Read that element and return its value. No scan is necessary.',
  'days-at-goal':
    'Compare each daily value to the supplied target. Count equality as meeting the goal. A single pass uses linear time and constant extra space.',
  'relay-hops':
    'Start a breadth-first traversal at the source with distance zero. Mark vertices when enqueuing them. The queue visits vertices by increasing distance, so the first arrival gives the fewest links. Return −1 when the destination is unreachable.',
  'network-islands':
    'Start a traversal whenever an unvisited vertex is encountered. Mark every vertex reachable from that starting point, then increment the component count once. Each vertex and adjacency entry is processed once.',
  'label-repairs':
    'Let D[i,j] be the edit distance between prefixes of lengths i and j. An empty prefix costs the other prefix length. Equal last characters reuse the diagonal. Otherwise add one to the cheapest insertion, deletion or replacement. Filling the table takes O(mn) time.',
};

export function SolutionExplanation({ problem }: { problem: Problem }) {
  const { lessons } = useCurriculum();
  const { state } = useLearner();
  const [lang, setLang] = useState<Language>(state.preferences.language);
  const lesson = lessons.find((l) => l.problemId === problem.id);
  const summary = problem.complexity?.approach || explanations[problem.id];
  const pattern = problem.pattern || patternFor(problem.topicId);
  const code = problem.solution?.[lang];

  return (
    <div className="editorial">
      <div className="editorial-meta">
        <span className="badge badge-green">Pattern: {pattern}</span>
        {problem.complexity && (
          <>
            <span className="badge">Time: {problem.complexity.time}</span>
            <span className="badge">Space: {problem.complexity.space}</span>
          </>
        )}
      </div>

      {summary ? (
        <p>{summary}</p>
      ) : (
        <>
          <p>{lesson?.explanation[0] ?? problem.description}</p>
          <ol>
            {(lesson?.walkthrough ?? problem.hints).map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </>
      )}

      {problem.complexity?.alternatives && (
        <p className="small muted" style={{ marginTop: 10 }}>
          <strong>Alternative approaches:</strong> {problem.complexity.alternatives}
        </p>
      )}

      {problem.solution && (
        <div style={{ marginTop: 14 }}>
          <div className="solution-lang-tabs" role="group" aria-label="Reference solution language">
            {(['cpp', 'python', 'javascript'] as const).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
              >
                {l === 'cpp' ? 'C++17' : l === 'python' ? 'Python' : 'JavaScript'}
              </button>
            ))}
          </div>
          {code && <pre className="lesson-code">{code}</pre>}
        </div>
      )}
    </div>
  );
}
