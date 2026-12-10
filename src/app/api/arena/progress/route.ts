import { NextResponse } from 'next/server';
import { guestOwner } from '@/lib/server/arena';
import { db } from '@/lib/server/db';
import { errorResponse } from '@/lib/server/http';

export async function GET() {
  try {
    const guest = await guestOwner();
    const rows = guest
      ? await db.submission.findMany({
          where: { userId: guest.id, mode: 'submit' },
          orderBy: { createdAt: 'desc' },
          select: {
            id: true,
            problemId: true,
            language: true,
            verdict: true,
            independent: true,
            createdAt: true,
            passed: true,
            total: true,
          },
        })
      : [];
    return NextResponse.json({
      submissions: rows.map((r) => ({ ...r, verdict: r.verdict ?? 'Pending' })),
    });
  } catch (error) {
    return errorResponse(error);
  }
}
