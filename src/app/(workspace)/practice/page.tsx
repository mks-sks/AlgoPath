import { Suspense } from 'react';
import { PracticeLibrary } from '@/components/practice';
export const metadata = { title: 'Problem Library' };
export default function Page() {
  return (
    <Suspense fallback={<p>Opening your practice library…</p>}>
      <PracticeLibrary />
    </Suspense>
  );
}
