import { LessonReader } from '@/components/lesson-reader';
export default async function Page({
  params,
}: {
  params: Promise<{ topic: string; lesson: string }>;
}) {
  const { topic, lesson } = await params;
  return <LessonReader topicId={topic} lessonId={lesson} />;
}
