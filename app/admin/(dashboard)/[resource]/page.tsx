import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { getResource } from "@/lib/admin/resources";
import { listRows } from "@/lib/admin/queries";
import { PageTitle, StatusPill } from "@/components/admin/PageTitle";
import { fmtDate } from "@/lib/format";

function cell(v: unknown) {
  if (typeof v === "boolean") return <StatusPill value={String(v)} />;
  if (v === "draft" || v === "published") return <StatusPill value={v} />;
  if (v instanceof Date) return fmtDate(v);
  if (Array.isArray(v)) return v.join(", ");
  return v == null || v === "" ? <span className="text-muted">—</span> : String(v);
}

export default async function ResourceList({ params }: PageProps<"/admin/[resource]">) {
  await requireAdmin();
  const res = getResource((await params).resource);
  if (!res) notFound();
  const rows = await listRows(res);
  return (
    <>
      <PageTitle
        title={res.label}
        sub={`${rows.length} ${rows.length === 1 ? res.singular : res.label.toLowerCase()}`}
        actions={<Link href={`/admin/${res.key}/new`} className="inline-flex h-11 items-center rounded-full bg-pink px-5 font-semibold text-ink">New {res.singular}</Link>}
      />
      <div className="overflow-x-auto rounded-2xl border border-line">
        <table className="w-full text-left text-[0.95rem]">
          <thead className="bg-surface text-sm text-muted">
            <tr>
              {res.columns.map((c) => <th key={c.name} className="px-5 py-3 font-medium">{c.label}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.length === 0 && (
              <tr><td colSpan={res.columns.length} className="px-5 py-10 text-center text-muted">Nothing yet. <Link href={`/admin/${res.key}/new`} className="font-semibold text-fg underline decoration-pink decoration-2 underline-offset-4">Create the first one</Link>.</td></tr>
            )}
            {rows.map((r) => (
              <tr key={String(r.id)} className="group hover:bg-surface">
                {res.columns.map((c, i) => (
                  <td key={c.name} className="px-5 py-4">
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
        </table>
      </div>
    </>
  );
}
