import { Suspense } from 'react';
import { ShufflePractice } from '@/components/shuffle';
export default function Page() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <ShufflePractice />
    </Suspense>
  );
}
