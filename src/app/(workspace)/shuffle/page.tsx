import { Suspense } from 'react';
import { ShufflePractice } from '@/components/shuffle';
export const metadata = { title: 'Shuffle & Mock OA' };
export default function Page() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <ShufflePractice />
    </Suspense>
  );
}
