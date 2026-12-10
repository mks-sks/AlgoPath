export default function Loading() {
  return (
    <main className="page-loading" aria-label="Loading page" aria-busy="true">
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-card" />
    </main>
  );
}
