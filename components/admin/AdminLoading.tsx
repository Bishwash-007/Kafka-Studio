export function AdminLoading() {
  return (
    <div className="animate-pulse space-y-4" aria-busy="true" aria-label="Loading">
      <div className="h-12 w-72 rounded-xl bg-surface" />
      <div className="h-72 rounded-2xl bg-surface" />
    </div>
  );
}
