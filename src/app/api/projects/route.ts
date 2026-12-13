import { NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/server/db';
import { requireUser } from '@/lib/server/authorization';
import { ApiError, errorResponse, readJson, sameOrigin } from '@/lib/server/http';
import { rateLimit } from '@/lib/server/rate-limit';
async function projectFor(applicationId: string) {
  const project = await db.miniProject.findFirst({
    where: { applicationId, status: 'PUBLISHED', application: { status: 'PUBLISHED' } },
  });
  if (!project) throw new ApiError(404, 'NOT_FOUND', 'This mini-project is not available.');
  const content = project.content as { steps?: unknown };
  const count = Array.isArray(content.steps) ? content.steps.length : 0;
  return { project, count };
}
export async function GET(request: Request) {
  try {
    const user = await requireUser();
    const id = z.string().min(1).max(100).parse(new URL(request.url).searchParams.get('id'));
    const { project, count } = await projectFor(id);
    const progress = await db.miniProjectProgress.findUnique({
      where: { userId_projectId: { userId: user.id, projectId: project.id } },
    });
    const saved = Array.isArray(progress?.steps) ? progress.steps : [];
    const steps = Array.from({ length: count }, (_, index) => saved[index] === true);
    return NextResponse.json({ steps, completed: steps.length > 0 && steps.every(Boolean) });
  } catch (error) {
    return errorResponse(error);
  }
}
export async function PUT(request: Request) {
  try {
    sameOrigin(request);
    const user = await requireUser();
    await rateLimit(`projects:${user.id}`, 60);
    const input = z
      .object({ id: z.string().min(1).max(100), steps: z.array(z.boolean()).max(50) })
      .parse(await readJson(request, 10000));
    const { project, count } = await projectFor(input.id);
    if (input.steps.length !== count)
      throw new ApiError(
        400,
        'INVALID_STEPS',
        'Reload the current mini-project checklist and try again.',
      );
    const completed = input.steps.length > 0 && input.steps.every(Boolean);
    await db.miniProjectProgress.upsert({
      where: { userId_projectId: { userId: user.id, projectId: project.id } },
      create: { userId: user.id, projectId: project.id, steps: input.steps, completed },
      update: { steps: input.steps, completed },
    });
    return NextResponse.json({ steps: input.steps, completed });
  } catch (error) {
    return errorResponse(error);
  }
}
