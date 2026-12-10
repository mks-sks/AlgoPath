'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, ChevronLeft } from 'lucide-react';
import { labStages } from '@/content/guided-lab';
import { useCurriculum } from './curriculum-provider';
import { useLearner } from './learner-provider';
import { CodeWorkspace } from './code-workspace';

function OutputPrediction() {
  const { state } = useLearner();
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const values = [1, 3];
  const total = values.reduce((sum, n) => sum + n, 2);
  return (
    <div>
      <h2>What gets printed?</h2>
      <p>The variable starts at 2. Follow its value through both loop iterations.</p>
      <pre className="lesson-code">
        {state.preferences.language === 'python'
          ? 'total = 2\nfor amount in [1, 3]:\n    total += amount\nprint(total)'
          : state.preferences.language === 'cpp'
            ? '#include <iostream>\nusing namespace std;\n\nint main() {\n    int total = 2;\n    for (int amount : {1, 3}) {\n        total += amount;\n    }\n    cout << total << endl;\n    return 0;\n}'
            : 'let total = 2;\nfor (const amount of [1, 3]) {\n  total += amount;\n}\nconsole.log(total);'}
      </pre>
      <form
        className="lab-prediction"
        onSubmit={(event) => {
          event.preventDefault();
          setFeedback(
            answer.trim() === String(total)
              ? 'Correct. Adding 1 changes 2 to 3. Adding the final 3 makes 6, which prints once after the loop.'
              : 'Trace the first addition, then use that result as the starting value for the second. Check where the print statement sits.',
          );
        }}
      >
        <label htmlFor="predicted-output">Your predicted output</label>
        <input
          id="predicted-output"
          required
          inputMode="numeric"
          value={answer}
          onChange={(event) => {
            setAnswer(event.target.value);
            setFeedback('');
          }}
          autoComplete="off"
        />
        <button className="button button-sm" type="submit">
          Check prediction
        </button>
      </form>
      <p role="status">{feedback}</p>
    </div>
  );
}

export function GuidedLab({ index }: { index: number }) {
  const { problems, loading } = useCurriculum();
  const stage = labStages[index],
    next = labStages[index + 1];
  const problem = problems.find((item) => item.id === stage.problemId);
  return (
    <>
      <Link href="/practice" className="back-link">
        <ChevronLeft size={15} />
        Practice library
      </Link>
      <div className="page-head">
        <div>
          <h1>Guided coding lab</h1>
          <p>Start by tracing a loop. Work toward writing a solution on your own.</p>
        </div>
      </div>
      <nav aria-label="Lab activities" className="lab-stages">
        {labStages.map((item, i) => (
          <Link
            key={item.id}
            aria-current={index === i ? 'step' : undefined}
            href={i === 0 ? '/lab' : `/lab/${item.id}`}
          >
            {i + 1}. {item.title}
          </Link>
        ))}
      </nav>
      <section className="card lab-activity">
        {!stage.problemId ? (
          <OutputPrediction />
        ) : problem ? (
          <>
            <h2>{problem.title}</h2>
            <p>{problem.description}</p>
            <div className="callout">
              <strong>Try this example</strong>
              <pre>{problem.examples[0].input}</pre>
              <p>
                Expected output <code>{problem.examples[0].output}</code>
              </p>
            </div>
            <CodeWorkspace key={problem.id} problem={problem} />
          </>
        ) : (
          <p role="status">
            {loading ? 'Loading the exercise…' : 'This exercise is currently unpublished.'}
          </p>
        )}
      </section>
      <div className="lab-next">
        <Link className="button button-outline" href={next ? `/lab/${next.id}` : '/practice'}>
          {next ? next.title : 'Explore the problem library'}
          <ArrowRight size={16} />
        </Link>
      </div>
    </>
  );
}
