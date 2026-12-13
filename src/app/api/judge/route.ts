import { NextResponse } from 'next/server';
import { z } from 'zod';
import { arenaOwner } from '@/lib/server/arena';
import { requireUser } from '@/lib/server/authorization';
import { errorResponse, readJson, sameOrigin } from '@/lib/server/http';
import { rateLimit, requestKey } from '@/lib/server/rate-limit';
import { createSubmission, pollSubmission, MAX_SOURCE_LENGTH } from '@/lib/server/judge';

export const maxDuration = 60;
const schema = z.object({
  problemId: z.string().min(1).max(100),
  language: z.enum(['python', 'javascript', 'cpp']),
  source: z.string().min(1).max(MAX_SOURCE_LENGTH),
  mode: z.enum(['run', 'submit']),
  boss: z.boolean().optional(),
  practiceSession: z.boolean().optional(),
  assessmentId: z.string().min(1).max(100).optional(),
  customInput: z.string().max(10000).optional(),
});
export async function POST(request: Request) {
  try {
    sameOrigin(request);
    const body = await readJson(request, 80000);
    const practice =
      body &&
      typeof body === 'object' &&
      'practiceSession' in body &&
      body.practiceSession === true;
    if (practice) await rateLimit('blind-practice:' + requestKey(request), 40);
    const arenaId = body && typeof body === 'object' && 'assessmentId' in body && body.assessmentId;
    const user =
      (arenaId ? await arenaOwner() : practice ? await arenaOwner(true) : null) ||
      (await requireUser());
    await rateLimit(`judge-submit:${user.id}`, 30);
    const result = await createSubmission(user.id, schema.parse(body));
    return NextResponse.json(result, { status: 202 });
  } catch (error) {
    return errorResponse(error);
  }
}
export async function GET(request: Request) {
  try {
    const user =
      (new URL(request.url).searchParams.has('arena') && (await arenaOwner())) ||
      (await requireUser());
    await rateLimit(`judge-poll:${user.id}`, 300);
    const id = z.string().min(1).max(100).parse(new URL(request.url).searchParams.get('id'));
    const includeCode = new URL(request.url).searchParams.get('code') === '1';
    return NextResponse.json(await pollSubmission(user.id, id, includeCode), {
      headers: { 'Cache-Control': 'private, no-store' },
    });
  } catch (error) {
    return errorResponse(error);
  }
}
