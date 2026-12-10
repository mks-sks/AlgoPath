import { ApplicationDetail } from '@/components/projects';
import Link from 'next/link';
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <>
      <Link className="back-link" href="/connect">
        ← Real-World Connect
      </Link>
      <ApplicationDetail standalone id={(await params).id} />
    </>
  );
}
