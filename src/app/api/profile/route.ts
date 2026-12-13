import { emailConfigured, mentorConfigured } from '@/lib/server/services';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireUser } from '@/lib/server/authorization';
import { db } from '@/lib/server/db';
import { errorResponse, readJson, sameOrigin } from '@/lib/server/http';
export async function GET() {
  try {
    const user = await requireUser();
    return NextResponse.json({
      user,
      services: {
        judge: !!process.env.JUDGE0_URL,
        ai: mentorConfigured(),
        email: emailConfigured(),
      },
    });
  } catch (error) {
    return errorResponse(error);
  }
}
export async function PUT(request: Request) {
  try {
    sameOrigin(request);
    const user = await requireUser();
    const input = z
      .object({ name: z.string().trim().min(1).max(80) })
      .parse(await readJson(request, 10000));
    const updated = await db.user.update({
      where: { id: user.id },
      data: input,
      select: { id: true, name: true, email: true, role: true },
    });
    return NextResponse.json({ user: updated });
  } catch (error) {
    return errorResponse(error);
  }
}
