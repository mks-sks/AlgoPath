import { ProjectPage } from '@/components/projects';
export default async function Page({ params }: { params: Promise<{ project: string }> }) {
  const { project } = await params;
  return <ProjectPage id={project} />;
}
