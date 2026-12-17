import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, cache } from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { columnWidth, getResource, resourceKeys, type Resource } from "@/lib/admin/resources";
import { listPage } from "@/lib/admin/queries";
import { PAGE_SIZE, TABLE_BODY_HEIGHT, TABLE_BOX_HEIGHT, lastPage, parsePage } from "@/lib/admin/paging";
import { PageTitle, StatusPill } from "@/components/admin/PageTitle";
import { Bone, TableRowsSkeleton } from "@/components/admin/Skeleton";
import { Pagination, PaginationSkeleton } from "@/components/admin/Pagination";
import { fmtDate } from "@/lib/format";

// Prerender each list's title and column headers; only the rows stream in.
export function generateStaticParams() {
  return resourceKeys.map((resource) => ({ resource }));
}

type SP = PageProps<"/admin/[resource]">["searchParams"];

// Shared by the count, the rows and the pagination, so the page runs one auth check
// and one paged query, in parallel.
const getPage = cache(async (key: string, page: number) => {
  const res = getResource(key)!;
  return (await Promise.all([requireAdmin(), listPage(res, page, PAGE_SIZE)]))[1];
});

async function pageOf(searchParams: SP) {
  return parsePage((await searchParams).page);
}

function cell(v: unknown) {
  if (typeof v === "boolean") return <StatusPill value={String(v)} />;
  if (v === "draft" || v === "published") return <StatusPill value={v} />;
  if (v instanceof Date) return fmtDate(v);
  if (Array.isArray(v)) return v.join(", ");
  return v == null || v === "" ? <span className="text-muted">—</span> : String(v);
}

async function Count({ res, searchParams }: { res: Resource; searchParams: SP }) {
  const n = (await getPage(res.key, await pageOf(searchParams))).total;
  return <>{n} {n === 1 ? res.singular : res.label.toLowerCase()}</>;
}

async function Body({ res, searchParams }: { res: Resource; searchParams: SP }) {
  const page = await pageOf(searchParams);
  const { rows, total } = await getPage(res.key, page);
  return (
    <tbody className="divide-y divide-line">
      {rows.length === 0 && (
        <tr>
          <td colSpan={res.columns.length} className="px-5 text-center align-middle text-muted" style={{ height: TABLE_BODY_HEIGHT }}>
            {total === 0 ? (
              <>Nothing yet. <Link href={`/admin/${res.key}/new`} className="font-semibold text-fg underline decoration-pink decoration-2 underline-offset-4">Create the first one</Link>.</>
            ) : (
              <>There&rsquo;s no page {page}. <Link href={`/admin/${res.key}?page=${lastPage(total)}`} className="font-semibold text-fg underline decoration-pink decoration-2 underline-offset-4">Go to the last page</Link>.</>
            )}
          </td>
        </tr>
      )}
      {rows.map((r) => (
        <tr key={String(r.id)} className="group hover:bg-surface">
          {res.columns.map((c, i) => (
            <td key={c.name} className="h-14 truncate px-5 py-0" title={typeof r[c.name] === "string" ? (r[c.name] as string) : undefined}>
              {i === 0 ? (
                <Link href={`/admin/${res.key}/${r.id}`} className="font-semibold group-hover:underline group-hover:decoration-pink group-hover:decoration-2 group-hover:underline-offset-4">
                  {String(r[c.name] ?? "Untitled")}
                </Link>
              ) : (
                cell(r[c.name])
              )}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
}

async function Pager({ res, searchParams }: { res: Resource; searchParams: SP }) {
  const page = await pageOf(searchParams);
  const { total } = await getPage(res.key, page);
  return <Pagination page={page} total={total} href={(p) => (p === 1 ? `/admin/${res.key}` : `/admin/${res.key}?page=${p}`)} />;
}

async function ResourceListView({ params, searchParams }: { params: PageProps<"/admin/[resource]">["params"]; searchParams: SP }) {
  const res = getResource((await params).resource);
  if (!res) notFound();
  return (
    <>
      <PageTitle
        title={res.label}
        sub={<Suspense fallback={<Bone className="h-4 w-24" />}><Count res={res} searchParams={searchParams} /></Suspense>}
        actions={<Link href={`/admin/${res.key}/new`} className="inline-flex h-11 items-center rounded-full bg-pink px-5 font-semibold text-ink">New {res.singular}</Link>}
      />
      <div className="overflow-x-auto overflow-y-hidden rounded-2xl border border-line" style={{ height: TABLE_BOX_HEIGHT }}>
        <table className="w-full min-w-[44rem] table-fixed text-left text-[0.95rem]">
          <colgroup>
            {res.columns.map((c, i) => <col key={c.name} style={{ width: columnWidth(res, i) }} />)}
          </colgroup>
          <thead className="bg-surface text-sm text-muted">
            <tr>
              {res.columns.map((c) => <th key={c.name} className="h-11 truncate px-5 py-0 font-medium">{c.label}</th>)}
            </tr>
          </thead>
          <Suspense fallback={<TableRowsSkeleton cols={res.columns.length} />}>
            <Body res={res} searchParams={searchParams} />
          </Suspense>
        </table>
      </div>
      <Suspense fallback={<PaginationSkeleton />}>
        <Pager res={res} searchParams={searchParams} />
      </Suspense>
    </>
  );
}

export default function ResourceList({ params, searchParams }: PageProps<"/admin/[resource]">) {
  return (
    <Suspense fallback={<><Bone className="h-12 w-56 rounded-xl" /><Bone className="mt-8 block h-72 w-full rounded-2xl" /></>}>
      <ResourceListView params={params} searchParams={searchParams} />
    </Suspense>
  );
}
