import { NextResponse } from 'next/server';
import { z } from 'zod';
import { auth } from '@/auth';
import { db } from '@/lib/server/db';
import { errorResponse, readJson, sameOrigin } from '@/lib/server/http';
import { requestKey, rateLimit } from '@/lib/server/rate-limit';
import { requestMentor } from '@/lib/server/mentor';

export const maxDuration = 30;
const schema = z.object({
  mode: z.string().min(1).max(80),
  contextId: z.string().max(150).optional(),
  lessonId: z.string().max(150).optional(),
  problemId: z.string().max(150).optional(),
  code: z.string().max(20000).optional(),
  language: z.enum(['python', 'javascript', 'cpp']).optional(),
  message: z.string().max(2000).optional(),
  error: z.string().max(5000).optional(),
  hintLevel: z.number().int().min(1).max(5).optional(),
});
export async function POST(request: Request) {
  try {
    sameOrigin(request);
    const user = (await auth())?.user;
    await rateLimit(`mentor:${user?.id ?? requestKey(request)}`, 12);
    const input = schema.parse(await readJson(request, 30000));
    const result = await requestMentor(input, !!user);
    if (user && input.mode.toLowerCase().includes('hint'))
      await db.hintEvent.create({
        data: {
          userId: user.id,
          contextId: input.contextId ?? input.problemId ?? input.lessonId ?? 'general',
          level: input.hintLevel ?? 1,
          source: result.source,
        },
      });
    return NextResponse.json(result);
  } catch (error) {
    return errorResponse(error);
  }
}
