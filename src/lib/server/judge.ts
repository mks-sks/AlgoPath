import { db } from './db';
import { ApiError, readJson } from './http';
import { z } from 'zod';
import type { Language, ProblemSignature } from '@/lib/types';
import { wrapSubmissionSource } from './harness';
const judgeResponseSchema = z.object({
  token: z.string().max(200).optional(),
  status: z.object({ id: z.number().int() }).optional(),
  stdout: z.string().nullable().optional(),
  stderr: z.string().nullable().optional(),
  compile_output: z.string().nullable().optional(),
  message: z.string().nullable().optional(),
  time: z.union([z.string(), z.number()]).nullable().optional(),
  memory: z.number().nullable().optional(),
});
const LANGUAGE_IDS: Record<Language, number> = { python: 71, javascript: 63, cpp: 54 };
export const MAX_SOURCE_LENGTH = 50000;
export const MAX_OUTPUT_BYTES = 32000;
export function executionLimits(
  cpuValue = process.env.JUDGE0_CPU_SECONDS,
  memoryValue = process.env.JUDGE0_MEMORY_KB,
) {
  const cpu = Number(cpuValue),
    memory = Number(memoryValue);
  return {
    cpu_time_limit: Number.isFinite(cpu) && cpu > 0 ? Math.max(0.1, Math.min(cpu, 10)) : 2,
    memory_limit:
      Number.isFinite(memory) && memory > 0
        ? Math.max(16000, Math.min(Math.floor(memory), 256000))
        : 128000,
  };
}
export function availableMetric(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null;
  const metric = Number(value);
  return Number.isFinite(metric) && metric >= 0 ? metric : null;
}
export function normalizedOutput(output: string): string {
  const canonical = (value: unknown): unknown =>
    Array.isArray(value)
      ? value.map(canonical)
      : value && typeof value === 'object'
        ? Object.fromEntries(
            Object.entries(value)
              .sort(([a], [b]) => a.localeCompare(b))
              .map(([key, value]) => [key, canonical(value)]),
          )
        : value;
  try {
    return JSON.stringify(canonical(JSON.parse(output.trim())));
  } catch {
    return output
      .replace(/\r\n/g, '\n')
      .split('\n')
      .map((line) => line.trimEnd())
      .join('\n')
      .trim();
  }
}
export function determineVerdict(
  statusId: number,
  actual: string,
  expected: string | null,
  error = '',
): string {
  if (Buffer.byteLength(actual, 'utf8') > MAX_OUTPUT_BYTES) return 'Runtime Error';
  if (statusId === 3)
    return expected === null
      ? 'Executed'
      : normalizedOutput(actual) === normalizedOutput(expected)
        ? 'Accepted'
        : 'Wrong Answer';
  if (statusId === 4) return 'Wrong Answer';
  if (statusId === 5) return 'Time Limit Exceeded';
  if (statusId === 6 || statusId === 14) return 'Compilation Error';
  if (/memoryerror|bad_alloc|out of memory|heap out of memory|cannot allocate memory/i.test(error))
    return 'Memory Limit Exceeded';
  if (statusId >= 7 && statusId <= 12) return 'Runtime Error';
  return 'Internal judge error';
}
function baseUrl() {
  const url = process.env.JUDGE0_URL;
  if (!url)
    throw new ApiError(
      503,
      'JUDGE_UNAVAILABLE',
      'Code execution is not configured. Your code is saved; connect an isolated Judge0 service to run or submit it.',
    );
  return url.replace(/\/$/, '');
}
async function judgeFetch(path: string, init?: RequestInit) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (process.env.JUDGE0_API_KEY) headers['X-Auth-Token'] = process.env.JUDGE0_API_KEY;
  if (process.env.JUDGE0_API_HOST) {
    headers['X-RapidAPI-Host'] = process.env.JUDGE0_API_HOST;
    if (process.env.JUDGE0_API_KEY) headers['X-RapidAPI-Key'] = process.env.JUDGE0_API_KEY;
  }
  const endpoint = `${baseUrl()}${path}`;
  let response: Response;
  try {
    response = await fetch(endpoint, {
      ...init,
      headers,
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new ApiError(
      503,
      'JUDGE_UNAVAILABLE',
      'The execution service could not be reached. Your draft is saved.',
    );
  }
  if (!response.ok)
    throw new ApiError(
      503,
      'JUDGE_UNAVAILABLE',
      'The isolated execution service could not process this request. Please retry.',
    );
  try {
    return judgeResponseSchema.parse(await readJson(response, 256000));
  } catch {
    throw new ApiError(
      503,
      'JUDGE_UNAVAILABLE',
      'The execution service returned an invalid or oversized response.',
    );
  }
}
const encode = (value: string) => Buffer.from(value, 'utf8').toString('base64');
const decodeFull = (value: unknown) =>
  typeof value === 'string' ? Buffer.from(value, 'base64').toString('utf8') : '';
const truncate = (value: string) =>
  Buffer.from(value, 'utf8').subarray(0, MAX_OUTPUT_BYTES).toString('utf8');
const decode = (value: unknown) => truncate(decodeFull(value));
export async function createSubmission(
  userId: string,
  input: {
    problemId: string;
    language: Language;
    source: string;
    mode: 'run' | 'submit';
    assessmentId?: string;
    boss?: boolean;
    customInput?: string;
  },
) {
  baseUrl();
  const problem = await db.problem.findFirst({
    where: {
      id: input.problemId,
      status: 'PUBLISHED',
      topic: { status: 'PUBLISHED', module: { status: 'PUBLISHED' } },
    },
    include: { testCases: { orderBy: { position: 'asc' } } },
  });
  if (!problem) throw new ApiError(404, 'NOT_FOUND', 'This problem is not available.');
  const selected =
    input.mode === 'submit' ? problem.testCases : problem.testCases.filter((test) => !test.hidden);
  const tests =
    input.mode === 'run' && input.customInput?.trim()
      ? [{ id: null, input: input.customInput, expected: null, hidden: false, position: 0 }]
      : selected;
  if (!tests.length)
    throw new ApiError(
      503,
      'TESTS_UNAVAILABLE',
      'No validated test cases are available for this problem yet.',
    );
  const submissionData = {
    data: {
      userId,
      assessmentId: input.assessmentId,
      independent: Boolean(input.boss || input.assessmentId),
      problemId: input.problemId,
      language: input.language,
      source: input.source,
      mode: input.mode,
      total: tests.length,
      results: {
        create: tests.map((test, index) => ({
          testCaseId: test.id,
          position: index,
          hidden: test.hidden,
          customInput: test.id ? null : test.input,
          expected: test.expected,
        })),
      },
    },
    include: { results: true },
  } as const;
  const submission = input.assessmentId
    ? await db.$transaction(async (tx) => {
        // Serialize acceptance of a submission with finishing or expiring its mock.
        const claim = await tx.assessment.updateMany({
          where: {
            id: input.assessmentId,
            userId,
            finishedAt: null,
            endsAt: { gt: new Date() },
            questionIds: { has: input.problemId },
          },
          data: { id: input.assessmentId },
        });
        if (!claim.count)
          throw new ApiError(
            409,
            'ASSESSMENT_CLOSED',
            'This assessment is closed or the question is outside its pool.',
          );
        return tx.submission.create(submissionData);
      })
    : await db.submission.create(submissionData);
  const problemMeta = (problem.content ?? {}) as {
    format?: string;
    signature?: ProblemSignature;
  };
  const wrapped = wrapSubmissionSource(problemMeta, input.language, input.source);
  try {
    for (let index = 0; index < tests.length; index++) {
      const queued = await judgeFetch('/submissions?base64_encoded=true&wait=false', {
        method: 'POST',
        body: JSON.stringify({
          language_id: LANGUAGE_IDS[input.language],
          source_code: encode(wrapped.source),
          stdin: encode(tests[index].input),
          ...executionLimits(),
          wall_time_limit: 15,
          max_processes_and_or_threads: 32,
          max_file_size: 64,
          enable_network: false,
        }),
      });
      if (typeof queued.token !== 'string')
        throw new ApiError(
          503,
          'JUDGE_UNAVAILABLE',
          'The execution service did not return a job token.',
        );
      await db.submissionResult.update({
        where: { submissionId_position: { submissionId: submission.id, position: index } },
        data: { judgeToken: queued.token },
      });
    }
  } catch (error) {
    await db.submission.update({
      where: { id: submission.id },
      data: { status: 'completed', verdict: 'Internal judge error', completedAt: new Date() },
    });
    throw error;
  }
  return { submissionId: submission.id, status: 'queued', passed: 0, total: tests.length };
}
export async function pollSubmission(userId: string, id: string, includeCode = false) {
  let submission = await db.submission.findFirst({
    where: { id, userId },
    include: {
      results: {
        include: { testCase: { select: { input: true, expected: true } } },
        orderBy: { position: 'asc' },
      },
    },
  });
  if (!submission) throw new ApiError(404, 'NOT_FOUND', 'Submission not found.');
  if (submission.status !== 'completed') {
    if (Date.now() - submission.createdAt.getTime() > 180000) {
      await db.submission.updateMany({
        where: { id, status: { not: 'completed' } },
        data: { status: 'completed', verdict: 'Internal judge error', completedAt: new Date() },
      });
    } else {
      for (const item of submission.results) {
        if (!item.judgeToken || !['queued', 'running'].includes(item.status)) continue;
        const result = await judgeFetch(
          `/submissions/${encodeURIComponent(item.judgeToken)}?base64_encoded=true&fields=status,stdout,stderr,compile_output,time,memory,message`,
        );
        const statusId = Number(result.status?.id);
        if (statusId === 1 || statusId === 2) {
          await db.submissionResult.updateMany({
            where: { id: item.id, status: { in: ['queued', 'running'] } },
            data: { status: statusId === 1 ? 'queued' : 'running' },
          });
          continue;
        }
        const fullActual = decodeFull(result.stdout),
          actual = truncate(fullActual);
        const oversized = Buffer.byteLength(fullActual, 'utf8') > MAX_OUTPUT_BYTES;
        const error = oversized
          ? 'Output limit exceeded (32000 bytes). Reduce diagnostic printing.'
          : decode(result.compile_output) || decode(result.stderr) || decode(result.message);
        const verdict = determineVerdict(statusId, fullActual, item.expected, error);
        await db.submissionResult.updateMany({
          where: { id: item.id, status: { in: ['queued', 'running'] } },
          data: {
            status: verdict,
            actual,
            error: error || null,
            runtime: availableMetric(result.time),
            memory:
              availableMetric(result.memory) === null
                ? null
                : Math.round(availableMetric(result.memory)!),
          },
        });
      }
      const results = await db.submissionResult.findMany({
        where: { submissionId: id },
        orderBy: { position: 'asc' },
      });
      const done = results.every((item) => !['queued', 'running'].includes(item.status));
      const passed = results.filter((item) => item.status === 'Accepted').length;
      const verdict = done
        ? (results.find((item) => !['Accepted', 'Executed'].includes(item.status))?.status ??
          (results.every((item) => item.status === 'Executed') ? 'Executed' : 'Accepted'))
        : null;
      await db.submission.updateMany({
        where: { id, status: { not: 'completed' } },
        data: {
          status: done ? 'completed' : 'running',
          passed,
          verdict,
          completedAt: done ? new Date() : null,
        },
      });
    }
    submission = await db.submission.findFirst({
      where: { id, userId },
      include: {
        results: {
          include: { testCase: { select: { input: true, expected: true } } },
          orderBy: { position: 'asc' },
        },
      },
    });
  }
  if (!submission) throw new ApiError(404, 'NOT_FOUND', 'Submission not found.');
  return {
    submissionId: submission.id,
    ...(includeCode ? { source: submission.source, language: submission.language } : {}),
    status: submission.status,
    independent: submission.independent,
    verdict: submission.verdict,
    passed: submission.passed,
    total: submission.total,
    results: submission.results.map((item) => ({
      position: item.position,
      status: item.status,
      hidden: item.hidden,
      runtime: item.runtime,
      memory: item.memory,
      ...(!item.hidden
        ? {
            input: item.testCase?.input ?? item.customInput,
            expected: item.expected,
            actual: item.actual,
            error: item.error,
          }
        : {}),
    })),
  };
}
