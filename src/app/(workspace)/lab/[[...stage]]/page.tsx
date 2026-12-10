import { notFound } from 'next/navigation';
import { GuidedLab } from '@/components/guided-lab';
import { labStages } from '@/content/guided-lab';

export const metadata = { title: 'Guided coding lab' };

export default async function Page({ params }: { params: Promise<{ stage?: string[] }> }) {
  const { stage = [] } = await params;
  const index = labStages.findIndex((item) => item.id === (stage[0] || 'predict'));
  if (index < 0 || stage.length > 1) notFound();
  return <GuidedLab index={index} />;
}
