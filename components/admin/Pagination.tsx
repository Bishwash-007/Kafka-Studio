import Link from "next/link";
import { Bone } from "@/components/admin/Skeleton";
import { PAGE_SIZE, lastPage } from "@/lib/admin/paging";

// Server component: `href` is a function, which can't be passed to a client component.

/** Page numbers to show: always the first and last, the current one and its neighbours; gaps become "…". */
function pageItems(page: number, last: number): (number | "gap")[] {
  const keep = new Set([1, last, page - 1, page, page + 1].filter((p) => p >= 1 && p <= last));
  const sorted = [...keep].sort((a, b) => a - b);
  const items: (number | "gap")[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) items.push(p - sorted[i - 1] === 2 ? p - 1 : "gap");
    items.push(p);
  });
  return items;
}

const btn = "inline-flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-sm font-semibold";

function Step({ to, label, children, href }: { to: number | null; label: string; children: React.ReactNode; href: (p: number) => string }) {
  return to === null ? (
    <span aria-disabled="true" className={`${btn} border border-line text-muted opacity-50`}>{children}</span>
  ) : (
    <Link href={href(to)} aria-label={label} className={`${btn} border border-line hover:border-pink`}>{children}</Link>
  );
}

export function Pagination({ page, total, href }: { page: number; total: number; href: (p: number) => string }) {
  const last = lastPage(total);
  const from = total === 0 ? 0 : Math.min((page - 1) * PAGE_SIZE + 1, total);
  const to = Math.min(page * PAGE_SIZE, total);
  return (
    <nav aria-label="Pages" className="mt-4 flex h-11 items-center justify-between gap-4">
      <p className="text-sm text-muted" aria-live="polite">
        {total === 0 ? "Nothing to show" : page > last ? `${total} in total` : <>Showing <span className="font-semibold text-fg">{from}–{to}</span> of {total}</>}
      </p>
      {last > 1 && (
        <div className="flex items-center gap-1.5">
          <Step to={page > 1 ? Math.min(page - 1, last) : null} label="Previous page" href={href}>←</Step>
          <span className="hidden items-center gap-1.5 sm:flex">
            {pageItems(Math.min(page, last), last).map((item, i) =>
              item === "gap" ? (
                <span key={`gap-${i}`} className="px-1 text-muted">…</span>
              ) : item === page ? (
                <span key={item} aria-current="page" className={`${btn} bg-fg text-bg`}>{item}</span>
              ) : (
                <Link key={item} href={href(item)} aria-label={`Page ${item}`} className={`${btn} hover:bg-surface`}>{item}</Link>
              ),
            )}
          </span>
          <span className="px-2 text-sm text-muted sm:hidden">{page} / {last}</span>
          <Step to={page < last ? page + 1 : null} label="Next page" href={href}>→</Step>
        </div>
      )}
    </nav>
  );
}

/** Same height as the real bar, so nothing moves when it loads. */
export function PaginationSkeleton() {
  return (
    <div aria-hidden className="mt-4 flex h-11 items-center justify-between gap-4">
      <Bone className="h-4 w-36" />
      <Bone className="h-10 w-40 rounded-full" />
    </div>
  );
}
