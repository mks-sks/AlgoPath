import { Boss } from '@/components/shuffle';
export default async function Page({ params }: { params: Promise<{ problem: string }> }) {
  return <Boss id={(await params).problem} />;
}
