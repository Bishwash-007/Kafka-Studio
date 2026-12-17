import type { CSSProperties, ReactNode } from "react";
import { LIST_BOX_HEIGHT } from "@/lib/admin/paging";

/** Grid columns shared by the header and every row (and its skeleton). */
export const LIST_COLS = "md:grid-cols-[14rem_minmax(0,1fr)_12rem]";
/** Every row is the same height on md+, so a page always fills the same box. */
export const LIST_ROW = "md:h-[5.25rem] md:py-0";

/**
 * Bordered list with a table-style header row. The header sits outside the streamed rows,
 * so it shows while loading, with data and when empty. On md+ the box is a fixed height
 * (one full page of rows); on phones the rows stack, so it grows with them.
 */
export function ListTable({ headers, children }: { headers: [string, string, string]; children: ReactNode }) {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-line md:h-[var(--box-h)]"
      style={{ "--box-h": LIST_BOX_HEIGHT } as CSSProperties}
    >
      <div className={`hidden h-11 items-center gap-2 border-b border-line bg-surface px-5 text-sm font-medium text-muted md:grid ${LIST_COLS}`}>
        {headers.map((h) => <span key={h} className="truncate">{h}</span>)}
      </div>
      <ul className="divide-y divide-line">{children}</ul>
    </div>
  );
}

/** Empty state that fills the whole fixed-height box. */
export function ListEmpty({ children }: { children: ReactNode }) {
  return <li className="grid min-h-40 place-items-center p-8 text-center text-muted md:h-[var(--body-h)]" style={{ "--body-h": "calc(var(--box-h) - 2.75rem - 3px)" } as CSSProperties}>{children}</li>;
}
