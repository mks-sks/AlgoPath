import { NextResponse } from 'next/server';
import { z } from 'zod';
import { arenaOwner, startRun, readRun, changeRun } from '@/lib/server/arena';
import { ApiError, errorResponse, sameOrigin, readJson } from '@/lib/server/http';
import { db } from '@/lib/server/db';
import { rateLimit } from '@/lib/server/rate-limit';
const start = z.object({
  count: z.number().int().min(1).max(4),
  duration: z.union([z.literal(30), z.literal(60), z.literal(90), z.literal(120)]),
  difficulty: z.enum(['Mixed', 'Easy', 'Medium', 'Hard']),
  pool: z.enum(['all', 'learned']),
  learned: z.array(z.string().max(100)).max(200).default([]),
});
const update = z.object({
  id: z.string().max(100),
  revision: z.number().int().nonnegative(),
  current: z.number().int().min(0).max(3).optional(),
  finish: z.boolean().optional(),
  draft: z
    .object({
      problemId: z.string().max(100),
      language: z.enum(['python', 'javascript', 'cpp']),
      source: z.string().max(50000),
    })
    .optional(),
});
export async function GET(req: Request) {
  try {
    const owner = await arenaOwner();
    if (!owner) return NextResponse.json({ run: null, history: [] });
    const id = new URL(req.url).searchParams.get('id');
    const run = await readRun(owner.id, id || undefined);
    const history = await db.assessment.findMany({
      where: { userId: owner.id, finishedAt: { not: null } },
      select: { id: true, startedAt: true, questionIds: true, finishedAt: true },
      orderBy: { startedAt: 'desc' },
      take: 50,
    });
    return NextResponse.json({ run, history });
  } catch (e) {
    return errorResponse(e);
  }
}
export async function POST(req: Request) {
  try {
    sameOrigin(req);
    const input = start.parse(await readJson(req, 12000));
    rateLimit('arena-start:' + (req.headers.get('x-forwarded-for') || 'local'), 25);
    const owner = await arenaOwner(true);
    return NextResponse.json({ run: await startRun(owner!, input) });
  } catch (e) {
    return errorResponse(e);
  }
}
export async function PATCH(req: Request) {
  try {
    sameOrigin(req);
    const owner = await arenaOwner();
    if (!owner)
      throw new ApiError(401, 'NO_SESSION', 'Reopen this assessment in its original session.');
    return NextResponse.json({
      run: await changeRun(owner.id, update.parse(await readJson(req, 80000))),
    });
  } catch (e) {
    return errorResponse(e);
  }
}
