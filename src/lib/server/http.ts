import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}
export function errorResponse(error: unknown) {
  if (error instanceof ApiError)
    return NextResponse.json(
      { error: { code: error.code, message: error.message } },
      { status: error.status },
    );
  if (error instanceof ZodError)
    return NextResponse.json(
      {
        error: {
          code: 'INVALID_INPUT',
          message: 'Please check the submitted fields.',
          fields: error.issues.map((issue) => ({
            path: issue.path.join('.'),
            message: issue.message,
          })),
        },
      },
      { status: 400 },
    );
  console.error('API operation failed:', error instanceof Error ? error.name : 'Unknown error');
  return NextResponse.json(
    {
      error: {
        code: 'SERVICE_UNAVAILABLE',
        message:
          'This service is temporarily unavailable. Your local work is preserved. Please retry.',
      },
    },
    { status: 503 },
  );
}
export function sameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  const requestUrl = new URL(request.url);
  const host = request.headers.get('host');
  const hostOrigin = host ? `${requestUrl.protocol}//${host}` : undefined;
  if (
    origin &&
    origin !== requestUrl.origin &&
    origin !== hostOrigin &&
    origin !== process.env.APP_URL &&
    origin !== process.env.AUTH_URL
  )
    throw new ApiError(403, 'ORIGIN_REJECTED', 'This request did not originate from AlgoPath.');
  const site = request.headers.get('sec-fetch-site');
  if (site === 'cross-site')
    throw new ApiError(403, 'ORIGIN_REJECTED', 'Cross-site requests are not allowed.');
}
export async function readJson(
  request: Pick<Request, 'headers' | 'body'>,
  maximum = 500000,
): Promise<unknown> {
  if (Number(request.headers.get('content-length') ?? 0) > maximum)
    throw new ApiError(413, 'TOO_LARGE', 'The submitted content is too large.');
  const reader = request.body?.getReader();
  if (!reader) throw new ApiError(400, 'INVALID_JSON', 'Submit valid JSON.');
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > maximum) {
      await reader.cancel();
      throw new ApiError(413, 'TOO_LARGE', 'The submitted content is too large.');
    }
    chunks.push(value);
  }
  const text = Buffer.concat(chunks).toString('utf8');
  try {
    return JSON.parse(text);
  } catch {
    throw new ApiError(400, 'INVALID_JSON', 'Submit valid JSON.');
  }
}
