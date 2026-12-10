import Link from 'next/link';
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="brand" aria-label="AlgoPath home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path d="M7 24 15.5 7h2L26 24h-5l-4.5-10L12 24H7Z" fill="currentColor" />
          <path d="M13.5 22h6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </span>
      {!compact && (
        <span>
          Algo<span className="brand-path">Path</span>
          <span className="brand-period">.</span>
        </span>
      )}
    </Link>
  );
}
