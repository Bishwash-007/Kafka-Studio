import Link from "next/link";
import { Suspense, cache } from "react";
import { count, desc, eq } from "drizzle-orm";
import { requireAdmin } from "@/lib/auth/admin";
import { db, schema as s } from "@/lib/db";
import { PageTitle, StatusPill } from "@/components/admin/PageTitle";
import { ListRowsSkeleton } from "@/components/admin/Skeleton";
import { ListEmpty, ListTable, LIST_COLS, LIST_ROW } from "@/components/admin/ListTable";
import { Pagination, PaginationSkeleton } from "@/components/admin/Pagination";
import { PAGE_SIZE, parsePage } from "@/lib/admin/paging";
import { fmtDate } from "@/lib/format";

const FILTERS = ["all", "new", "read", "replied", "archived"] as const;
type Filter = (typeof FILTERS)[number];
type SP = PageProps<"/admin/messages">["searchParams"];

async function readQuery(searchParams: SP) {
  const sp = await searchParams;
  const filter: Filter = FILTERS.includes(sp.status as Filter) ? (sp.status as Filter) : "all";
  return { filter, page: parsePage(sp.page) };
}

function hrefFor(filter: Filter, page = 1) {
  const q = new URLSearchParams();
  if (filter !== "all") q.set("status", filter);
  if (page > 1) q.set("page", String(page));
  const qs = q.toString();
  return qs ? `/admin/messages?${qs}` : "/admin/messages";
}

// Rows and pagination share one auth check and one pair of queries.
const getPage = cache(async (filter: Filter, page: number) => {
  const where = filter === "all" ? undefined : eq(s.messages.status, filter);
  const [, rows, [{ n }]] = await Promise.all([
    requireAdmin(),
    db.select().from(s.messages).where(where).orderBy(desc(s.messages.createdAt), desc(s.messages.id)).limit(PAGE_SIZE).offset((page - 1) * PAGE_SIZE),
    db.select({ n: count() }).from(s.messages).where(where),
  ]);
  return { rows, total: n };
});

function Chips({ active }: { active?: Filter }) {
  return (
    <div className="mb-6 flex flex-wrap gap-2">
      {FILTERS.map((f) => (
        <Link key={f} href={hrefFor(f)} className={`h-9 rounded-full px-4 text-sm font-semibold capitalize leading-9 ${active === f ? "bg-fg text-bg" : "border border-line hover:border-pink"}`}>
          {f}
        </Link>
      ))}
    </div>
  );
}

async function ActiveChips({ searchParams }: { searchParams: SP }) {
  return <Chips active={(await readQuery(searchParams)).filter} />;
}

async function Rows({ searchParams }: { searchParams: SP }) {
  const { filter, page } = await readQuery(searchParams);
  const { rows, total } = await getPage(filter, page);
  if (rows.length === 0) {
    return (
      <ListEmpty>
        {total === 0 ? "No messages here." : <span>There&rsquo;s no page {page}. <Link href={hrefFor(filter)} className="font-semibold text-fg underline decoration-pink decoration-2 underline-offset-4">Back to the first page</Link>.</span>}
      </ListEmpty>
    );
  }
  return rows.map((m) => (
    <li key={m.id}>
      <Link href={`/admin/messages/${m.id}`} className={`grid gap-2 p-5 hover:bg-surface ${LIST_COLS} ${LIST_ROW} md:items-center ${m.status === "new" ? "font-semibold" : ""}`}>
        <span className="truncate">{m.name}<span className="block truncate text-sm font-normal text-muted">{m.company || m.email}</span></span>
        <span className="truncate font-normal text-muted">{m.services.join(", ")} · {m.budget} · {m.body}</span>
        <span className="flex items-center gap-3 text-sm font-normal text-muted">{fmtDate(m.createdAt)} <StatusPill value={m.status} /></span>
      </Link>
    </li>
  ));
}

async function Pager({ searchParams }: { searchParams: SP }) {
  const { filter, page } = await readQuery(searchParams);
  const { total } = await getPage(filter, page);
  return <Pagination page={page} total={total} href={(p) => hrefFor(filter, p)} />;
}

export default function MessagesPage({ searchParams }: PageProps<"/admin/messages">) {
  return (
    <>
      <PageTitle title="Messages" sub="Project enquiries from the contact form." />
      <Suspense fallback={<Chips />}>
        <ActiveChips searchParams={searchParams} />
      </Suspense>
      <ListTable headers={["From", "Enquiry", "Received"]}>
        <Suspense fallback={<ListRowsSkeleton />}>
          <Rows searchParams={searchParams} />
        </Suspense>
      </ListTable>
      <Suspense fallback={<PaginationSkeleton />}>
        <Pager searchParams={searchParams} />
      </Suspense>
    </>
  );
}
