import { NextResponse } from 'next/server';
import { publishedCurriculum } from '@/lib/server/curriculum';
import { errorResponse } from '@/lib/server/http';
export async function GET(request: Request) {
  try {
    const query = new URL(request.url).searchParams,
      kind = query.get('kind'),
      id = query.get('id');
    const curriculum = await publishedCurriculum();
    if (kind === 'lesson' && id) {
      const lesson = curriculum.lessons.find((item) => item.id === id);
      return lesson
        ? NextResponse.json({ lesson })
        : NextResponse.json(
            { error: { code: 'NOT_FOUND', message: 'Lesson not found.' } },
            { status: 404 },
          );
    }
    if (kind === 'problem' && id) {
      const problem = curriculum.problems.find((item) => item.id === id);
      return problem
        ? NextResponse.json({ problem })
        : NextResponse.json(
            { error: { code: 'NOT_FOUND', message: 'Problem not found.' } },
            { status: 404 },
          );
    }
    return NextResponse.json(curriculum);
  } catch (error) {
    return errorResponse(error);
  }
}
