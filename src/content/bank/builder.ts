import {
  blindStarterFor,
  buildFunctionStarter,
  buildStdioStarter,
} from '@/lib/code-templates';
import type { Language, Problem, ProblemSignature, TestCase } from '@/lib/types';

export interface FnSpec {
  id: string;
  title: string;
  topicId: string;
  difficulty: Problem['difficulty'];
  description: string;
  input: string;
  output: string;
  constraints: string[];
  examples: TestCase[];
  edgeCases: string[];
  signature: ProblemSignature;
  prerequisites: string[];
  hints: string[];
  pattern: string;
  complexity: { time: string; space: string; explanation: string };
  solution: Record<Language, string>;
  applicationId?: string;
  isBoss?: boolean;
  starterComment?: string;
  starterOverride?: Record<Language, string>;
}

export interface StdioSpec {
  id: string;
  title: string;
  topicId: string;
  difficulty: Problem['difficulty'];
  description: string;
  input: string;
  output: string;
  constraints: string[];
  examples: TestCase[];
  edgeCases: string[];
  prerequisites: string[];
  hints: string[];
  pattern: string;
  complexity: { time: string; space: string; explanation: string };
  solution: Record<Language, string>;
  applicationId?: string;
  isBoss?: boolean;
  starterComment?: string;
}

export function fnProblem(spec: FnSpec): Problem {
  const comment = spec.starterComment ?? 'Write your solution here.';
  const p: Problem = {
    id: spec.id,
    title: spec.title,
    topicId: spec.topicId,
    difficulty: spec.difficulty,
    description: spec.description,
    input: spec.input,
    output: spec.output,
    constraints: spec.constraints,
    examples: spec.examples,
    edgeCases: spec.edgeCases,
    format: 'function',
    signature: spec.signature,
    starter: spec.starterOverride ?? {
      python: buildFunctionStarter(spec.signature, 'python', comment),
      javascript: buildFunctionStarter(spec.signature, 'javascript', comment),
      cpp: buildFunctionStarter(spec.signature, 'cpp', comment),
    },
    functionName: spec.signature.method,
    prerequisites: spec.prerequisites,
    hints: spec.hints,
    pattern: spec.pattern,
    complexity: spec.complexity,
    solution: spec.solution,
    applicationId: spec.applicationId,
    isBoss: spec.isBoss,
  };
  p.blindStarter = {
    python: blindStarterFor(p, 'python'),
    javascript: blindStarterFor(p, 'javascript'),
    cpp: blindStarterFor(p, 'cpp'),
  };
  return p;
}

export function stdioProblem(spec: StdioSpec): Problem {
  const comment = spec.starterComment ?? 'Read input from stdin and print output to stdout.';
  const p: Problem = {
    id: spec.id,
    title: spec.title,
    topicId: spec.topicId,
    difficulty: spec.difficulty,
    description: spec.description,
    input: spec.input,
    output: spec.output,
    constraints: spec.constraints,
    examples: spec.examples,
    edgeCases: spec.edgeCases,
    format: 'stdio',
    starter: {
      python: buildStdioStarter('python', comment),
      javascript: buildStdioStarter('javascript', comment),
      cpp: buildStdioStarter('cpp', comment),
    },
    functionName: 'main',
    prerequisites: spec.prerequisites,
    hints: spec.hints,
    pattern: spec.pattern,
    complexity: spec.complexity,
    solution: spec.solution,
    applicationId: spec.applicationId,
    isBoss: spec.isBoss,
  };
  p.blindStarter = {
    python: blindStarterFor(p, 'python'),
    javascript: blindStarterFor(p, 'javascript'),
    cpp: blindStarterFor(p, 'cpp'),
  };
  return p;
}
