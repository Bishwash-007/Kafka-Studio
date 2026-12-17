import type { ReactNode } from "react";

export function PageTitle({ title, sub, actions }: { title: ReactNode; sub?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-4xl font-bold tracking-[-0.04em] sm:text-5xl">{title}</h1>
        {sub && <p className="mt-2 text-muted">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function StatusPill({ value }: { value: string }) {
  const hot = ["new", "published", "true", "interview", "hired"].includes(value);
  return (
    <span className={`inline-flex h-6 items-center rounded-full px-2.5 text-xs font-semibold capitalize ${hot ? "bg-pink text-ink" : "bg-surface text-muted"}`}>
      {value === "true" ? "Yes" : value === "false" ? "No" : value}
    </span>
  );
}
