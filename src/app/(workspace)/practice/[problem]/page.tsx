import { ProblemWorkspace } from '@/components/practice';
export default async function Page({ params }: { params: Promise<{ problem: string }> }) {
  const { problem } = await params;
  return <ProblemWorkspace id={problem} />;
}
