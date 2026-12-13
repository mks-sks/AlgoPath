import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/server/authorization';
import { ApiError, errorResponse, readJson, sameOrigin } from '@/lib/server/http';
import { getLearnerEnvelope, writeLearner } from '@/lib/server/learner';
import { rateLimit } from '@/lib/server/rate-limit';
export async function GET() {
  try {
    const user = await requireUser();
    return NextResponse.json(await getLearnerEnvelope(user.id));
  } catch (error) {
    return errorResponse(error);
  }
}
export async function PUT(request: Request) {
  let userId: string | undefined;
  try {
    sameOrigin(request);
    const user = await requireUser();
    userId = user.id;
    await rateLimit(`learner:${user.id}`, 120);
    const match = request.headers.get('if-match')?.replace(/^"|"$/g, '');
    if (!match || !/^\d+$/.test(match))
      throw new ApiError(428, 'REVISION_REQUIRED', 'Load your current progress before saving.');
    const revision = Number(match);
    if (!Number.isSafeInteger(revision))
      throw new ApiError(400, 'INVALID_REVISION', 'Invalid progress revision.');
    await writeLearner(user.id, await readJson(request, 3 * 1024 * 1024), revision);
    return NextResponse.json(await getLearnerEnvelope(user.id));
  } catch (error) {
    if (error instanceof ApiError && error.code === 'REVISION_CONFLICT' && userId) {
      try {
        return NextResponse.json(
          {
            error: { code: error.code, message: error.message },
            ...(await getLearnerEnvelope(userId)),
          },
          { status: 409 },
        );
      } catch (inner) {
        return errorResponse(inner);
      }
    }
    return errorResponse(error);
  }
}
