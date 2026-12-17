"use client";
import { useOptimistic, useTransition } from "react";

export function StatusSelect<T extends string>({ value, options, action }: { value: T; options: readonly T[]; action: (v: T) => Promise<void> }) {
  const [optimistic, setOptimistic] = useOptimistic(value);
  const [, start] = useTransition();
  return (
    <div className="inline-flex flex-wrap rounded-xl border border-line p-1" role="radiogroup" aria-label="Status">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={optimistic === o}
          onClick={() => start(async () => { setOptimistic(o); await action(o); })}
          className={`h-9 rounded-lg px-3.5 text-sm font-semibold capitalize ${optimistic === o ? "bg-pink text-ink" : "hover:bg-surface"}`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
