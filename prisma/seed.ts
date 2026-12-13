import { PrismaClient, Prisma } from '@prisma/client';
import {
  modules,
  topics,
  lessons,
  problems,
  applications,
  glossary,
} from '../src/content/curriculum';
import { hiddenTests } from '../src/lib/server/hidden-tests';
const db = new PrismaClient();
const refresh = process.env.REFRESH_AUTHORED_CONTENT === 'true';
const json = (value: unknown) => JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue;
async function main() {
  for (let index = 0; index < modules.length; index++) {
    const item = modules[index];
    await db.module.upsert({
      where: { id: item.id },
      create: {
        id: item.id,
        title: item.title,
        description: item.description,
        track: item.track,
        position: index,
        status: 'PUBLISHED',
      },
      update: refresh
        ? { title: item.title, description: item.description, track: item.track, position: index }
        : {},
    });
  }
  for (let index = 0; index < topics.length; index++) {
    const item = topics[index];
    await db.topic.upsert({
      where: { id: item.id },
      create: {
        id: item.id,
        moduleId: item.moduleId,
        title: item.title,
        description: item.description,
        content: json(item),
        position: index,
        status: 'PUBLISHED',
      },
      update: refresh
        ? {
            moduleId: item.moduleId,
            title: item.title,
            description: item.description,
            content: json(item),
            position: index,
          }
        : {},
    });
  }
  if (refresh) {
    await db.module.deleteMany({ where: { id: { notIn: modules.map((m) => m.id) } } });
  }
  for (const item of topics) {
    if (refresh) {
      await db.topicPrerequisite.deleteMany({
        where: {
          topicId: item.id,
          prerequisiteId: { notIn: item.prerequisites },
        },
      });
    }
    for (const prerequisiteId of item.prerequisites) {
      if (!topics.some((topic) => topic.id === prerequisiteId)) continue;
      await db.topicPrerequisite.upsert({
        where: { topicId_prerequisiteId: { topicId: item.id, prerequisiteId } },
        create: { topicId: item.id, prerequisiteId },
        update: {},
      });
    }
  }
  for (let index = 0; index < lessons.length; index++) {
    const item = lessons[index];
    await db.lesson.upsert({
      where: { id: item.id },
      create: {
        id: item.id,
        topicId: item.topicId,
        title: item.title,
        position: index,
        minutes: item.minutes,
        content: json(item),
        status: 'PUBLISHED',
      },
      update: refresh
        ? {
            topicId: item.topicId,
            title: item.title,
            minutes: item.minutes,
            content: json(item),
            position: index,
          }
        : {},
    });
    await db.lessonActivity.upsert({
      where: { lessonId_position: { lessonId: item.id, position: 0 } },
      create: {
        lessonId: item.id,
        position: 0,
        kind: 'prediction',
        content: json({ prompt: item.question.prompt, options: item.question.options }),
        grading: json({ answer: item.question.answer, explanation: item.question.explanation }),
      },
      update: refresh
        ? {
            content: json({ prompt: item.question.prompt, options: item.question.options }),
            grading: json({ answer: item.question.answer, explanation: item.question.explanation }),
          }
        : {},
    });
  }
  for (const item of applications) {
    await db.realWorldApplication.upsert({
      where: { id: item.id },
      create: {
        id: item.id,
        title: item.title,
        domain: item.domain,
        content: json(item),
        status: 'PUBLISHED',
      },
      update: refresh ? { title: item.title, domain: item.domain, content: json(item) } : {},
    });
    await db.miniProject.upsert({
      where: { id: `${item.id}-project` },
      create: {
        id: `${item.id}-project`,
        applicationId: item.id,
        title: item.title,
        content: json({
          steps: item.projectSteps,
          example: item.example,
          description: item.description,
        }),
        status: 'PUBLISHED',
      },
      update: refresh
        ? {
            title: item.title,
            content: json({
              steps: item.projectSteps,
              example: item.example,
              description: item.description,
            }),
          }
        : {},
    });
  }
  for (const item of problems) {
    await db.problem.upsert({
      where: { id: item.id },
      create: {
        id: item.id,
        topicId: item.topicId,
        title: item.title,
        difficulty: item.difficulty,
        content: json(item),
        status: 'PUBLISHED',
      },
      update: refresh
        ? {
            topicId: item.topicId,
            title: item.title,
            difficulty: item.difficulty,
            content: json(item),
          }
        : {},
    });
    for (const language of ['python', 'javascript', 'cpp'] as const)
      await db.problemLanguage.upsert({
        where: { problemId_language: { problemId: item.id, language } },
        create: { problemId: item.id, language, starter: item.starter[language] },
        update: refresh ? { starter: item.starter[language] } : {},
      });
    const testCases = [
      ...item.examples.map((example) => ({ ...example, hidden: false })),
      ...(hiddenTests[item.id] ?? []).map((test) => ({ ...test, hidden: true })),
    ];
    for (let position = 0; position < testCases.length; position++) {
      const test = testCases[position];
      await db.testCase.upsert({
        where: { problemId_position: { problemId: item.id, position } },
        create: {
          problemId: item.id,
          position,
          input: test.input,
          expected: test.output,
          hidden: test.hidden,
        },
        update: refresh ? { input: test.input, expected: test.output, hidden: test.hidden } : {},
      });
    }
    if (item.applicationId && applications.some((app) => app.id === item.applicationId))
      await db.problemApplication.upsert({
        where: {
          problemId_applicationId: { problemId: item.id, applicationId: item.applicationId },
        },
        create: { problemId: item.id, applicationId: item.applicationId },
        update: {},
      });
  }
  for (const [term, value] of Object.entries(glossary)) {
    const definition = typeof value === 'string' ? value : String(value);
    await db.glossaryTerm.upsert({
      where: { term },
      create: {
        id: term.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        term,
        definition,
        status: 'PUBLISHED',
      },
      update: {},
    });
  }
  if (process.env.ADMIN_EMAIL) {
    const updated = await db.user.updateMany({
      where: { email: process.env.ADMIN_EMAIL.toLowerCase().trim() },
      data: { role: 'ADMIN' },
    });
    console.log(
      updated.count
        ? 'Promoted configured admin account.'
        : 'ADMIN_EMAIL has no registered account yet. Register then run db:seed again.',
    );
  }
  console.log(
    `Seeded ${modules.length} modules, ${topics.length} topics, ${lessons.length} lessons, ${problems.length} problems, and ${applications.length} applications. ${refresh ? 'Authored content refreshed by explicit flag.' : 'Existing edited content was preserved.'}`,
  );
}
main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
