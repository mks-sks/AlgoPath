import { emailConfigured } from '@/lib/server/services';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { AuthForm } from '@/components/auth-form';
export default async function Page({ params }: { params: Promise<{ mode: string }> }) {
  const { mode } = await params;
  if (!['signin', 'signup', 'forgot', 'reset'].includes(mode)) notFound();
  return (
    <Suspense fallback={<main className="center-page">Opening your learning space…</main>}>
      <AuthForm mode={mode} resetAvailable={emailConfigured()} />
    </Suspense>
  );
}
