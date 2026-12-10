'use client';
import Link from 'next/link';
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="center-page">
      <span className="eyebrow">LET’S TRY THAT AGAIN</span>
      <h1>We hit a little roadblock.</h1>
      <p className="muted">Your saved drafts and progress are still here.</p>
      <div className="button-row">
        <button className="button" onClick={reset}>
          Try again
        </button>
        <Link href="/home" className="button button-secondary">
          Go home
        </Link>
      </div>
    </main>
  );
}
