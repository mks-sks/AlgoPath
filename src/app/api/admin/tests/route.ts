import { NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/server/db';
import { requireAdmin } from '@/lib/server/authorization';
import { errorResponse, readJson, sameOrigin, ApiError } from '@/lib/server/http';
export async function PUT(request: Request) {
  try {
    sameOrigin(request);
    await requireAdmin();
    const input = z
      .object({
        problemId: z.string().max(100),
        tests: z
          .array(
            z.object({
              input: z.string().max(10000),
              expected: z.string().max(10000),
              hidden: z.boolean(),
            }),
          )
          .min(2)
          .max(30),
      })
      .parse(await readJson(request, 200000));
    if (!input.tests.some((test) => test.hidden) || !input.tests.some((test) => !test.hidden))
      throw new ApiError(400, 'INVALID_TESTS', 'Provide at least one public and one hidden test.');
    for (const test of input.tests) {
      try {
        JSON.parse(test.input);
        JSON.parse(test.expected);
      } catch {
        throw new ApiError(
          400,
          'INVALID_TESTS',
          'All test inputs and expected outputs must be valid JSON.',
        );
      }
    }
    await db.$transaction(async (tx) => {
      await tx.problem.update({ where: { id: input.problemId }, data: { status: 'DRAFT' } });
      await tx.testCase.deleteMany({ where: { problemId: input.problemId } });
      await tx.testCase.createMany({
        data: input.tests.map((test, position) => ({
          ...test,
          problemId: input.problemId,
          position,
        })),
      });
    });
    return NextResponse.json({
      message: 'Tests saved. The problem has returned to Draft for review.',
    });
  } catch (error) {
    return errorResponse(error);
  }
}
