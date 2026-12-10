import { TopicOverview } from '@/components/roadmap';
export default async function Page({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  return <TopicOverview id={topic} />;
}
