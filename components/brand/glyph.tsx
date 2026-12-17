/** The Kafka "A": a sharp, arrow-like A — an idea pointing up. viewBox 0 0 100 100. */
export const A_OUTER = "M50 4 L94 96 L76 96 L66.4 76 L33.6 76 L24 96 L6 96 Z";
export const A_COUNTER = "M50 41.6 L59.7 62 L40.3 62 Z";
export const A_PATH = `${A_OUTER} ${A_COUNTER}`;

export function AMark({
  className,
  title = "Kafka Studio",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={title}>
      <path d={A_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

/** Wordmark: "kafka" with the final a as the pink A mark. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline font-display font-extrabold tracking-[-0.06em] ${className ?? ""}`}>
      <span aria-hidden>kafk</span>
      <AMark className="ml-[0.02em] h-[0.74em] w-[0.74em] translate-y-[0.02em] text-pink" title="" />
      <span className="sr-only">Kafka Studio</span>
    </span>
  );
}
