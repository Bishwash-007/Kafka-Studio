/** Placeholder shaped like a detail page, shown while URL-specific content streams in. */
export function DetailSkeleton() {
  return (
    <div className="container-x relative z-10 animate-pulse pb-32 pt-40 md:pt-52" aria-busy="true" aria-label="Loading">
      <div className="h-4 w-24 rounded-full bg-surface" />
      <div className="mt-8 h-[clamp(3rem,9vw,9.5rem)] w-3/4 rounded-3xl bg-surface" />
      <div className="mt-10 h-6 w-1/2 rounded-full bg-surface" />
      <div className="mt-16 aspect-[16/9] w-full rounded-[2rem] bg-surface" />
    </div>
  );
}
