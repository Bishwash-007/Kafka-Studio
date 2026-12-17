"use client";
import { useMemo, useState } from "react";
import { XrayCard, type CardProject } from "./XrayCard";

export function WorkGrid({ projects }: { projects: CardProject[] }) {
  const filters = useMemo(() => ["All", ...Array.from(new Set(projects.flatMap((p) => p.services)))], [projects]);
  const [active, setActive] = useState("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.services.includes(active));

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setActive(f)}
            aria-pressed={active === f}
            className={`h-10 rounded-full border px-5 text-sm font-semibold transition-colors ${
              active === f ? "border-pink bg-pink text-ink" : "border-current/25 hover:border-pink"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="mt-14 grid gap-x-10 gap-y-20 md:grid-cols-2">
        {shown.map((p, i) => (
          <div key={p.slug} className={i % 2 === 1 ? "md:mt-32" : ""}>
            <XrayCard p={p} />
          </div>
        ))}
      </div>
      {shown.length === 0 && <p className="mt-14 text-muted">Nothing here yet.</p>}
    </>
  );
}
