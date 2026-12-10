import { z } from 'zod';
const text = z.string().min(1).max(20000),
  short = z.string().min(1).max(200),
  strings = z.array(text).min(1).max(50);
const languageCode = z.object({ python: text, javascript: text, cpp: text.optional() });
export const lessonContentSchema = z.object({
  id: short,
  topicId: short,
  title: short,
  subtitle: text,
  minutes: z.number().min(1).max(180),
  objective: text,
  explanation: strings,
  analogy: text,
  example: languageCode,
  walkthrough: strings,
  question: z
    .object({
      prompt: text,
      options: z.array(text).min(2).max(8),
      answer: z.number().int().min(0),
      explanation: text,
    })
    .refine(
      (question) => question.answer < question.options.length,
      'Answer index must reference an option.',
    ),
  challenge: text,
  summary: strings,
  glossary: z.array(short),
});
export const problemContentSchema = z.object({
  id: short,
  topicId: short,
  title: short,
  difficulty: z.enum(['Starter', 'Easy', 'Medium', 'Hard']),
  description: text,
  input: text,
  output: text,
  constraints: strings,
  examples: z.array(z.object({ input: text, output: text, explanation: text })).min(1),
  starter: languageCode,
  hints: strings,
  functionName: short,
  prerequisites: z.array(short),
});
export function validatePublishedContent(kind: string, content: unknown) {
  if (kind === 'lesson') lessonContentSchema.parse(content);
  if (kind === 'problem') problemContentSchema.parse(content);
  if (kind === 'topic') topicContentSchema.parse(content);
  if (kind === 'application') applicationContentSchema.parse(content);
}
export const topicContentSchema = z.object({
  id: short,
  moduleId: short,
  title: short,
  description: text,
  why: text,
  analogy: text,
  prerequisites: z.array(short),
  objectives: strings,
  lessonIds: z.array(short),
  icon: short,
  color: short,
});
export const applicationContentSchema = z.object({
  id: short,
  title: short,
  domain: short,
  technique: text,
  description: text,
  why: text,
  mapping: z.array(z.object({ concept: text, application: text })).min(1),
  complexity: text,
  limitation: text,
  projectSteps: strings,
  example: languageCode,
});
