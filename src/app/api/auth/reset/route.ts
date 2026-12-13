import { emailConfigured } from '@/lib/server/services';
import { NextResponse } from 'next/server';
import { createHash, randomBytes } from 'node:crypto';
import { hash } from 'bcryptjs';
import { z } from 'zod';
import { db } from '@/lib/server/db';
import { errorResponse, readJson, sameOrigin, ApiError } from '@/lib/server/http';
import { rateLimit, requestKey } from '@/lib/server/rate-limit';
const digest = (token: string) => createHash('sha256').update(token).digest('hex');
export async function POST(request: Request) {
  try {
    sameOrigin(request);
    await rateLimit(`reset:${requestKey(request)}`, 5, 15 * 60000);
    const { email } = z
      .object({
        email: z
          .string()
          .trim()
          .email()
          .max(254)
          .transform((value) => value.toLowerCase()),
      })
      .parse(await readJson(request, 10000));
    if (!emailConfigured())
      throw new ApiError(
        503,
        'EMAIL_UNAVAILABLE',
        'Password reset email is not configured. Contact the site administrator.',
      );
    const user = await db.user.findUnique({ where: { email }, select: { id: true } });
    if (user) {
      const token = randomBytes(32).toString('hex');
      await db.passwordReset.create({
        data: {
          userId: user.id,
          tokenHash: digest(token),
          expiresAt: new Date(Date.now() + 30 * 60000),
        },
      });
      const link = new URL('/auth/reset', process.env.APP_URL);
      link.searchParams.set('token', token);
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.EMAIL_API_KEY}`,
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM,
          to: [email],
          subject: 'Reset your AlgoPath password',
          text: `Use this link within 30 minutes to reset your password: ${link.toString()}\nIf you did not request this, ignore this email.`,
        }),
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok)
        throw new ApiError(
          503,
          'EMAIL_UNAVAILABLE',
          'Password reset delivery is temporarily unavailable. Try again later.',
        );
    }
    return NextResponse.json({
      message: 'If this address has an account, a reset link has been sent.',
    });
  } catch (error) {
    return errorResponse(error);
  }
}
export async function PATCH(request: Request) {
  try {
    sameOrigin(request);
    await rateLimit(`reset-complete:${requestKey(request)}`, 10, 15 * 60000);
    const input = z
      .object({
        token: z.string().regex(/^[a-f0-9]{64}$/),
        password: z
          .string()
          .min(12)
          .max(72)
          .refine((value) => Buffer.byteLength(value, 'utf8') <= 72),
      })
      .parse(await readJson(request, 10000));
    const reset = await db.passwordReset.findUnique({ where: { tokenHash: digest(input.token) } });
    if (!reset || reset.usedAt || reset.expiresAt < new Date())
      throw new ApiError(
        400,
        'INVALID_RESET',
        'This reset link has expired or was already used. Request another link.',
      );
    const passwordHash = await hash(input.password, 12);
    await db.$transaction(async (tx) => {
      const claimed = await tx.passwordReset.updateMany({
        where: { id: reset.id, usedAt: null, expiresAt: { gt: new Date() } },
        data: { usedAt: new Date() },
      });
      if (claimed.count !== 1)
        throw new ApiError(400, 'INVALID_RESET', 'This reset link was already used.');
      await tx.user.update({
        where: { id: reset.userId },
        data: { passwordHash, sessionVersion: { increment: 1 } },
      });
      await tx.passwordReset.updateMany({
        where: { userId: reset.userId, usedAt: null },
        data: { usedAt: new Date() },
      });
    });
    return NextResponse.json({
      message: 'Your password has been updated. Sign in with your new password.',
    });
  } catch (error) {
    return errorResponse(error);
  }
}
