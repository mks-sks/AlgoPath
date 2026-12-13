import { NextResponse } from 'next/server';
import { hash } from 'bcryptjs';
import { z } from 'zod';
import { guestOwner } from '@/lib/server/arena';
import { db } from '@/lib/server/db';
import { errorResponse, readJson, sameOrigin, ApiError } from '@/lib/server/http';
import { rateLimit, requestKey } from '@/lib/server/rate-limit';
const passwordSchema = z
  .string()
  .min(12, 'Use at least 12 characters.')
  .max(72)
  .refine(
    (value) => Buffer.byteLength(value, 'utf8') <= 72,
    'Password must be at most 72 UTF-8 bytes.',
  );
const schema = z.object({
  name: z.string().trim().min(1).max(80),
  email: z
    .string()
    .trim()
    .email()
    .max(254)
    .transform((value) => value.toLowerCase()),
  password: passwordSchema,
});
export async function POST(request: Request) {
  try {
    sameOrigin(request);
    await rateLimit(`register:${requestKey(request)}`, 6, 15 * 60000);
    const input = schema.parse(await readJson(request, 10000));
    const exists = await db.user.findUnique({
      where: { email: input.email },
      select: { id: true },
    });
    if (exists)
      throw new ApiError(
        409,
        'ACCOUNT_EXISTS',
        'An account with this email already exists. Sign in or reset your password.',
      );
    const passwordHash = await hash(input.password, 12);
    const guest = await guestOwner();
    const data = {
      name: input.name,
      email: input.email,
      passwordHash,
      preferences: { create: { goal: 'Build a strong foundation' } },
    };
    const select = { id: true, name: true, email: true };
    const user = guest
      ? await db.user.update({
          where: { id: guest.id, role: 'ARENA_GUEST' },
          data: { ...data, role: 'STUDENT' },
          select,
        })
      : await db.user.create({ data, select });
    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
