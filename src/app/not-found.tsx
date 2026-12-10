import Link from 'next/link';
import { Logo } from '@/components/logo';
export default function NotFound() {
  return (
    <main className="center-page">
      <Logo />
      <span className="eyebrow">A SMALL DETOUR</span>
      <h1>This path doesn’t exist yet.</h1>
      <p className="muted">Find your next lesson in the learning roadmap.</p>
      <Link href="/learn" className="button">
        Back to learning
      </Link>
    </main>
  );
}
