import { pathUnits } from './path-units';
import { LEGACY_UPGRADES } from './legacy-enrichment';
import { buildFunctionStarter, blindStarterFor } from '@/lib/code-templates';
import type { Lesson, Problem, Topic } from '@/lib/types';
import { blankTemplate } from '@/lib/blind';
const example = (python: string, javascript: string, cpp: string, input: string) => ({
  python:
    'import json\n\ndef solve(data):\n' +
    python
      .split('\n')
      .map((line) => '    ' + line)
      .join('\n') +
    '\n\nprint(solve(json.loads(' +
    JSON.stringify(input) +
    ')))',
  javascript:
    'function solve(data) {\n' +
    javascript
      .split('\n')
      .map((line) => '  ' + line)
      .join('\n') +
    '\n}\nconsole.log(solve(' +
    input +
    '));',
  cpp:
    '// Example input: ' +
    input +
    '\n' +
    cpp,
});
const extraLessons = new Set(['first-capacity', 'zone-peak']);
const lessonId = (u: (typeof pathUnits)[number]) =>
  extraLessons.has(u.id) ? u.id + '-walkthrough' : u.topic + '-walkthrough';
export const pathTopics: Topic[] = pathUnits
  .filter((u) => !extraLessons.has(u.id))
  .map((u) => ({
    id: u.topic,
    moduleId: u.module,
    title: u.title,
    description: u.concept.split('. ')[0] + '.',
    why: u.concept,
    analogy: u.analogy,
    prerequisites: u.prereq,
    objectives: u.steps,
    lessonIds: pathUnits.filter((unit) => unit.topic === u.topic).map(lessonId),
    icon: 'workflow',
    color: 'sage',
  }));
export const pathLessons: Lesson[] = pathUnits.map((u) => ({
  id: lessonId(u),
  topicId: u.topic,
  title: u.title + ' in action',
  subtitle: u.problemTitle,
  minutes: u.difficulty === 'Easy' ? 8 : u.difficulty === 'Medium' ? 12 : 16,
  objective: u.statement,
  explanation: [u.concept, ...u.steps],
  analogy: u.analogy,
  example: example(u.python, u.javascript, u.cpp, u.examples[0].input),
  walkthrough: u.steps,
  question: { prompt: u.check, options: u.options, answer: u.answer, explanation: u.concept },
  challenge: u.statement,
  summary: u.steps,
  glossary: ['variable'],
  visualizer: u.viz,
  problemId: u.id,
}));
export const pathProblems: Problem[] = pathUnits.map((u) => {
  const up = LEGACY_UPGRADES[u.id];
  const base: Problem = {
    id: u.id,
    topicId: u.topic,
    title: u.problemTitle,
    difficulty: u.difficulty,
    description: u.statement,
    input: u.input,
    output: u.output,
    constraints: [u.constraints],
    examples: u.examples,
    starter: up
      ? {
          python: buildFunctionStarter(up.signature, 'python'),
          javascript: buildFunctionStarter(up.signature, 'javascript'),
          cpp: buildFunctionStarter(up.signature, 'cpp'),
        }
      : blankTemplate,
    functionName: up?.signature.method ?? 'solve',
    prerequisites: u.prereq,
    hints: u.steps,
    applicationId: u.app,
    ...(up
      ? {
          format: 'function' as const,
          signature: up.signature,
          pattern: up.pattern,
          edgeCases: up.edgeCases,
          complexity: up.complexity,
          solution: up.solution,
        }
      : {}),
  };
  if (up) {
    base.blindStarter = {
      python: blindStarterFor(base, 'python'),
      javascript: blindStarterFor(base, 'javascript'),
      cpp: blindStarterFor(base, 'cpp'),
    };
  }
  return base;
});
