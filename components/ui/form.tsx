import type { ComponentProps, ReactNode } from "react";

export const inputCls =
  "w-full rounded-2xl border border-line bg-transparent px-5 py-4 text-lg outline-none transition-colors placeholder:text-muted/70 focus:border-pink aria-[invalid=true]:border-pink";

export function Field({ label, error, children, hint }: { label: string; error?: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-baseline justify-between gap-4 text-sm font-semibold">
        {label}
        {hint ? <span className="font-normal text-muted">{hint}</span> : null}
      </span>
      {children}
      {error ? <span role="alert" className="mt-2 block text-sm font-medium text-accent-text">{error}</span> : null}
    </label>
  );
}

export function Honeypot(props: ComponentProps<"input">) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this empty
        <input tabIndex={-1} autoComplete="off" {...props} />
      </label>
    </div>
  );
}

export function Chip({ active, children, ...props }: ComponentProps<"button"> & { active: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      {...props}
      className={`h-11 rounded-full border px-5 text-[0.95rem] font-semibold transition-all duration-300 ${
        active ? "border-pink bg-pink text-ink" : "border-line hover:border-pink"
      }`}
    >
      {children}
    </button>
  );
}
