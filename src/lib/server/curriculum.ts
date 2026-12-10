import { db } from './db';
import { modules as authoredModules } from '@/content/curriculum';
import type { CurriculumModule, Topic, Lesson, Problem, Application } from '@/lib/types';
export async function publishedCurriculum() {
  const [moduleRows, topicRows, lessonRows, problemRows, applicationRows, terms] =
    await Promise.all([
      db.module.findMany({ where: { status: 'PUBLISHED' }, orderBy: { position: 'asc' } }),
      db.topic.findMany({
        where: { status: 'PUBLISHED', module: { status: 'PUBLISHED' } },
        orderBy: { position: 'asc' },
      }),
      db.lesson.findMany({
        where: {
          status: 'PUBLISHED',
          topic: { status: 'PUBLISHED', module: { status: 'PUBLISHED' } },
        },
        orderBy: { position: 'asc' },
      }),
      db.problem.findMany({
        where: {
          status: 'PUBLISHED',
          topic: { status: 'PUBLISHED', module: { status: 'PUBLISHED' } },
        },
        orderBy: { title: 'asc' },
      }),
      db.realWorldApplication.findMany({ where: { status: 'PUBLISHED' } }),
      db.glossaryTerm.findMany({ where: { status: 'PUBLISHED' } }),
    ]);
  const moduleOrder = new Map(moduleRows.map((row, index) => [row.id, index]));
  topicRows.sort(
    (a, b) =>
      (moduleOrder.get(a.moduleId) ?? 999) - (moduleOrder.get(b.moduleId) ?? 999) ||
      a.position - b.position,
  );
  const topicOrder = new Map(topicRows.map((row, index) => [row.id, index]));
  lessonRows.sort(
    (a, b) =>
      (topicOrder.get(a.topicId) ?? 999) - (topicOrder.get(b.topicId) ?? 999) ||
      a.position - b.position,
  );
  const lessons = lessonRows.map(
    (row) =>
      ({
        ...(row.content as object),
        id: row.id,
        topicId: row.topicId,
        title: row.title,
        minutes: row.minutes,
      }) as Lesson,
  );
  const topics = topicRows.map(
    (row) =>
      ({
        ...(row.content as object),
        id: row.id,
        moduleId: row.moduleId,
        title: row.title,
        description: row.description,
        lessonIds: lessons.filter((lesson) => lesson.topicId === row.id).map((lesson) => lesson.id),
      }) as Topic,
  );
  const modules = moduleRows.map(
    (row) =>
      ({
        id: row.id,
        title: row.title,
        description: row.description,
        track: row.track,
        topicIds: topics.filter((topic) => topic.moduleId === row.id).map((topic) => topic.id),
        icon: authoredModules.find((item) => item.id === row.id)?.icon ?? 'book',
      }) as CurriculumModule,
  );
  const problems = problemRows.map(
    (row) =>
      ({
        ...(row.content as object),
        id: row.id,
        topicId: row.topicId,
        title: row.title,
        difficulty: row.difficulty,
      }) as Problem,
  );
  const applications = applicationRows.map(
    (row) =>
      ({
        ...(row.content as object),
        id: row.id,
        title: row.title,
        domain: row.domain,
      }) as Application,
  );
  return {
    modules,
    topics,
    lessons,
    problems,
    applications,
    glossary: Object.fromEntries(terms.map((term) => [term.term, term.definition])),
  };
}
