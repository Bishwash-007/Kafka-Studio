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

type SP = PageProps<"/admin/applications">["searchParams"];

const hrefFor = (page: number) => (page > 1 ? `/admin/applications?page=${page}` : "/admin/applications");

// Rows and pagination share one auth check and one pair of queries.
const getPage = cache(async (page: number) => {
  const [, rows, [{ n }]] = await Promise.all([
    requireAdmin(),
    db
      .select({ a: s.applications, job: s.jobs.title })
      .from(s.applications)
      .leftJoin(s.jobs, eq(s.applications.jobId, s.jobs.id))
      .orderBy(desc(s.applications.createdAt), desc(s.applications.id))
      .limit(PAGE_SIZE)
      .offset((page - 1) * PAGE_SIZE),
    db.select({ n: count() }).from(s.applications),
  ]);
  return { rows, total: n };
});

async function Rows({ searchParams }: { searchParams: SP }) {
  const page = parsePage((await searchParams).page);
  const { rows, total } = await getPage(page);
  if (rows.length === 0) {
    return (
      <ListEmpty>
        {total === 0 ? "No applications yet." : <span>There&rsquo;s no page {page}. <Link href={hrefFor(1)} className="font-semibold text-fg underline decoration-pink decoration-2 underline-offset-4">Back to the first page</Link>.</span>}
      </ListEmpty>
    );
  }
  return rows.map(({ a, job }) => (
    <li key={a.id}>
      <Link href={`/admin/applications/${a.id}`} className={`grid gap-2 p-5 hover:bg-surface ${LIST_COLS} ${LIST_ROW} md:items-center`}>
        <span className="truncate font-semibold">{a.name}<span className="block truncate text-sm font-normal text-muted">{a.email}</span></span>
        <span className="truncate text-muted">{job ?? "Role removed"}</span>
        <span className="flex items-center gap-3 text-sm text-muted">{fmtDate(a.createdAt)} <StatusPill value={a.status} /></span>
      </Link>
    </li>
  ));
}

async function Pager({ searchParams }: { searchParams: SP }) {
  const page = parsePage((await searchParams).page);
  const { total } = await getPage(page);
  return <Pagination page={page} total={total} href={hrefFor} />;
}

export default function ApplicationsPage({ searchParams }: PageProps<"/admin/applications">) {
  return (
    <>
      <PageTitle title="Applications" sub="People who applied through the careers page." actions={<Link href="/admin/jobs" className="text-sm font-semibold underline decoration-pink decoration-2 underline-offset-4">Manage roles</Link>} />
      <ListTable headers={["Applicant", "Role", "Applied"]}>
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
