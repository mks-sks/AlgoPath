import type { Prisma } from '@prisma/client';
import { z } from 'zod';
import { ApiError } from './http';
import { applicationContentSchema, lessonContentSchema } from './content-validation';
function record(value: Prisma.JsonValue): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}
export async function syncProblemParts(
  tx: Prisma.TransactionClient,
  problemId: string,
  value: Prisma.JsonValue,
) {
  const content = record(value);
  const starter = z
    .object({
      python: z.string().max(50000),
      javascript: z.string().max(50000),
      cpp: z.string().max(50000).optional(),
    })
    .safeParse(content.starter);
  if (starter.success)
    for (const language of ['python', 'javascript', 'cpp'] as const) {
      const code = starter.data[language];
      if (typeof code !== 'string') continue;
      await tx.problemLanguage.upsert({
        where: { problemId_language: { problemId, language } },
        create: { problemId, language, starter: code },
        update: { starter: code },
      });
    }
  if (content.applicationId !== undefined && typeof content.applicationId !== 'string')
    throw new ApiError(400, 'INVALID_APPLICATION', 'Choose a valid application ID.');
  if (typeof content.applicationId === 'string' && content.applicationId) {
    const existing = await tx.realWorldApplication.findUnique({
      where: { id: content.applicationId },
      select: { id: true },
    });
    if (!existing)
      throw new ApiError(400, 'INVALID_APPLICATION', 'The connected application does not exist.');
  }
  await tx.problemApplication.deleteMany({ where: { problemId } });
  if (typeof content.applicationId === 'string' && content.applicationId)
    await tx.problemApplication.create({
      data: { problemId, applicationId: content.applicationId },
    });
}
export async function syncLessonActivity(
  tx: Prisma.TransactionClient,
  lessonId: string,
  value: Prisma.JsonValue,
) {
  const question = lessonContentSchema.shape.question.safeParse(record(value).question);
  if (!question.success) return;
  const data = {
    kind: 'prediction',
    content: { prompt: question.data.prompt, options: question.data.options },
    grading: { answer: question.data.answer, explanation: question.data.explanation },
  };
  await tx.lessonActivity.upsert({
    where: { lessonId_position: { lessonId, position: 0 } },
    create: { lessonId, position: 0, ...data },
    update: data,
  });
}
export async function syncPrerequisites(
  tx: Prisma.TransactionClient,
  topicId: string,
  value: Prisma.JsonValue,
) {
  const parsed = z.array(z.string().max(100)).max(50).safeParse(record(value).prerequisites);
  if (!parsed.success) return;
  const prerequisites = [...new Set(parsed.data)];
  if (prerequisites.includes(topicId))
    throw new ApiError(400, 'INVALID_PREREQUISITE', 'A topic cannot be its own prerequisite.');
  const known = await tx.topic.count({ where: { id: { in: prerequisites } } });
  if (known !== prerequisites.length)
    throw new ApiError(
      400,
      'INVALID_PREREQUISITE',
      'Every prerequisite must reference an existing topic.',
    );
  const edges = await tx.topicPrerequisite.findMany({ where: { topicId: { not: topicId } } });
  const reaches = (start: string, target: string, seen = new Set<string>()): boolean => {
    if (start === target) return true;
    if (seen.has(start)) return false;
    seen.add(start);
    return edges
      .filter((edge) => edge.topicId === start)
      .some((edge) => reaches(edge.prerequisiteId, target, seen));
  };
  if (prerequisites.some((id) => reaches(id, topicId)))
    throw new ApiError(
      400,
      'PREREQUISITE_CYCLE',
      'This prerequisite creates a circular learning path.',
    );
  await tx.topicPrerequisite.deleteMany({ where: { topicId } });
  if (prerequisites.length)
    await tx.topicPrerequisite.createMany({
      data: prerequisites.map((prerequisiteId) => ({ topicId, prerequisiteId })),
    });
}
export async function syncApplicationProject(
  tx: Prisma.TransactionClient,
  applicationId: string,
  value: Prisma.JsonValue,
  status: 'DRAFT' | 'REVIEW' | 'PUBLISHED',
) {
  const parsed = applicationContentSchema.safeParse(value);
  if (!parsed.success) return;
  const application = parsed.data,
    content = {
      steps: application.projectSteps,
      example: application.example,
      description: application.description,
    };
  await tx.miniProject.upsert({
    where: { id: `${applicationId}-project` },
    create: {
      id: `${applicationId}-project`,
      applicationId,
      title: application.title,
      content,
      status,
    },
    update: { title: application.title, content },
  });
}
