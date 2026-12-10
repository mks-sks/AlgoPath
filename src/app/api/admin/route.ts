import { NextResponse } from 'next/server';
import { z } from 'zod';
import { Prisma } from '@prisma/client';
import { db } from '@/lib/server/db';
import {
  syncProblemParts,
  syncLessonActivity,
  syncPrerequisites,
  syncApplicationProject,
} from '@/lib/server/admin-sync';
import { validatePublishedContent } from '@/lib/server/content-validation';
import { requireAdmin } from '@/lib/server/authorization';
import { errorResponse, readJson, sameOrigin, ApiError } from '@/lib/server/http';
const kindSchema = z.enum([
  'module',
  'topic',
  'lesson',
  'problem',
  'application',
  'project',
  'glossary',
]);
const statusSchema = z.enum(['DRAFT', 'REVIEW', 'PUBLISHED']);
const schema = z.object({
  kind: kindSchema,
  id: z.string().regex(/^[a-z0-9][a-z0-9-]{0,99}$/),
  title: z.string().min(1).max(200).optional(),
  status: statusSchema.optional(),
  content: z.record(z.string(), z.unknown()).optional(),
});
export async function GET(request: Request) {
  try {
    await requireAdmin();
    const params = new URL(request.url).searchParams;
    const id = params.get('id'),
      kind = params.get('kind');
    if (id && kind === 'problem') {
      const problem = await db.problem.findUnique({
        where: { id },
        include: { testCases: { orderBy: { position: 'asc' } }, languages: true },
      });
      return NextResponse.json({ item: problem });
    }
    const [modules, topics, lessons, problems, applications, projects, glossary] =
      await Promise.all([
        db.module.findMany({ orderBy: { position: 'asc' } }),
        db.topic.findMany({ orderBy: { position: 'asc' } }),
        db.lesson.findMany({ orderBy: { position: 'asc' } }),
        db.problem.findMany({ orderBy: { title: 'asc' } }),
        db.realWorldApplication.findMany(),
        db.miniProject.findMany(),
        db.glossaryTerm.findMany(),
      ]);
    return NextResponse.json({
      modules,
      topics,
      lessons,
      problems,
      applications,
      projects,
      glossary,
    });
  } catch (error) {
    return errorResponse(error);
  }
}
export async function PATCH(request: Request) {
  try {
    sameOrigin(request);
    await requireAdmin();
    const input = schema.parse(await readJson(request, 100000));
    const content = input.content as Prisma.InputJsonObject | undefined;
    if (
      input.status === 'PUBLISHED' &&
      ['lesson', 'problem', 'topic', 'application'].includes(input.kind)
    ) {
      const existing =
        input.kind === 'lesson'
          ? await db.lesson.findUnique({ where: { id: input.id } })
          : input.kind === 'problem'
            ? await db.problem.findUnique({ where: { id: input.id } })
            : input.kind === 'topic'
              ? await db.topic.findUnique({ where: { id: input.id } })
              : await db.realWorldApplication.findUnique({ where: { id: input.id } });
      validatePublishedContent(input.kind, content ?? existing?.content);
    }
    let item;
    const common = {
      ...((input.title ?? input.content?.title)
        ? { title: String(input.title ?? input.content?.title) }
        : {}),
      ...(input.status ? { status: input.status } : {}),
      ...(content ? { content } : {}),
    };
    // Publication is explicit; edits to published content return to DRAFT unless a status was supplied.
    if (content && !input.status) common.status = 'DRAFT';
    switch (input.kind) {
      case 'module':
        item = await db.module.update({
          where: { id: input.id },
          data: {
            title:
              input.title ??
              (typeof input.content?.title === 'string' ? input.content.title : undefined),
            description:
              typeof input.content?.description === 'string'
                ? input.content.description
                : undefined,
            track: typeof input.content?.track === 'string' ? input.content.track : undefined,
            status: common.status,
          },
        });
        break;
      case 'topic':
        item = await db.$transaction(async (tx) => {
          const row = await tx.topic.update({
            where: { id: input.id },
            data: {
              ...common,
              description:
                typeof input.content?.description === 'string'
                  ? input.content.description
                  : undefined,
            },
          });
          await syncPrerequisites(tx, row.id, row.content);
          return row;
        });
        break;
      case 'lesson':
        item = await db.$transaction(async (tx) => {
          const row = await tx.lesson.update({
            where: { id: input.id },
            data: {
              ...common,
              minutes:
                typeof input.content?.minutes === 'number' &&
                Number.isInteger(input.content.minutes) &&
                input.content.minutes >= 1 &&
                input.content.minutes <= 180
                  ? input.content.minutes
                  : undefined,
            },
          });
          await syncLessonActivity(tx, row.id, row.content);
          return row;
        });
        break;
      case 'problem':
        if (input.status === 'PUBLISHED') {
          const [publicTests, hiddenTests] = await Promise.all([
            db.testCase.count({ where: { problemId: input.id, hidden: false } }),
            db.testCase.count({ where: { problemId: input.id, hidden: true } }),
          ]);
          if (publicTests < 1 || hiddenTests < 1)
            throw new ApiError(
              400,
              'NO_TESTS',
              'Add validated test cases before publishing this problem.',
            );
        }
        item = await db.$transaction(async (tx) => {
          const row = await tx.problem.update({
            where: { id: input.id },
            data: {
              ...common,
              difficulty:
                typeof input.content?.difficulty === 'string'
                  ? input.content.difficulty
                  : undefined,
            },
          });
          await syncProblemParts(tx, row.id, row.content);
          return row;
        });
        break;
      case 'application':
        item = await db.$transaction(async (tx) => {
          const row = await tx.realWorldApplication.update({
            where: { id: input.id },
            data: {
              ...common,
              domain: typeof input.content?.domain === 'string' ? input.content.domain : undefined,
            },
          });
          await syncApplicationProject(tx, row.id, row.content, row.status);
          return row;
        });
        break;
      case 'project':
        item = await db.miniProject.update({ where: { id: input.id }, data: common });
        break;
      case 'glossary':
        item = await db.glossaryTerm.update({
          where: { id: input.id },
          data: {
            term: input.title,
            status: common.status,
            definition:
              typeof input.content?.definition === 'string' ? input.content.definition : undefined,
          },
        });
        break;
    }
    return NextResponse.json({ item });
  } catch (error) {
    return errorResponse(error);
  }
}
export async function POST(request: Request) {
  try {
    sameOrigin(request);
    await requireAdmin();
    const body = z
      .object({
        kind: kindSchema,
        id: z.string().regex(/^[a-z0-9][a-z0-9-]{0,99}$/),
        title: z.string().min(1).max(200),
        parentId: z.string().max(100).optional(),
        content: z.record(z.string(), z.unknown()).default({}),
      })
      .parse(await readJson(request, 100000));
    const content = body.content as Prisma.InputJsonObject;
    let item;
    switch (body.kind) {
      case 'module':
        item = await db.module.create({
          data: {
            id: body.id,
            title: body.title,
            description: String(body.content.description ?? ''),
            track: String(body.content.track ?? 'beginner'),
            position: await db.module.count(),
            status: 'DRAFT',
          },
        });
        break;
      case 'topic':
        if (!body.parentId) throw new ApiError(400, 'MISSING_PARENT', 'Select a parent module.');
        item = await db.topic.create({
          data: {
            id: body.id,
            title: body.title,
            moduleId: body.parentId,
            description: String(body.content.description ?? ''),
            content,
            position: await db.topic.count({ where: { moduleId: body.parentId } }),
            status: 'DRAFT',
          },
        });
        break;
      case 'lesson':
        if (!body.parentId) throw new ApiError(400, 'MISSING_PARENT', 'Select a parent topic.');
        item = await db.lesson.create({
          data: {
            id: body.id,
            title: body.title,
            topicId: body.parentId,
            minutes: Math.max(1, Math.min(180, Number(body.content.minutes) || 10)),
            content,
            position: await db.lesson.count({ where: { topicId: body.parentId } }),
            status: 'DRAFT',
          },
        });
        break;
      case 'problem':
        if (!body.parentId) throw new ApiError(400, 'MISSING_PARENT', 'Select a parent topic.');
        item = await db.problem.create({
          data: {
            id: body.id,
            title: body.title,
            topicId: body.parentId,
            difficulty: String(body.content.difficulty ?? 'Starter'),
            content,
            status: 'DRAFT',
          },
        });
        break;
      case 'application':
        item = await db.realWorldApplication.create({
          data: {
            id: body.id,
            title: body.title,
            domain: String(body.content.domain ?? 'Software engineering'),
            content,
            status: 'DRAFT',
          },
        });
        break;
      case 'project':
        if (!body.parentId) throw new ApiError(400, 'MISSING_PARENT', 'Select an application.');
        item = await db.miniProject.create({
          data: {
            id: body.id,
            title: body.title,
            applicationId: body.parentId,
            content,
            status: 'DRAFT',
          },
        });
        break;
      case 'glossary':
        item = await db.glossaryTerm.create({
          data: {
            id: body.id,
            term: body.title,
            definition: String(body.content.definition ?? ''),
            status: 'DRAFT',
          },
        });
        break;
    }
    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
