import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { requireAdmin } from "@/lib/auth/admin";
import { db, schema as s } from "@/lib/db";
import { PageTitle, StatusPill } from "@/components/admin/PageTitle";
import { fmtDate } from "@/lib/format";

const FILTERS = ["all", "new", "read", "replied", "archived"] as const;

export default async function MessagesPage({ searchParams }: PageProps<"/admin/messages">) {
  await requireAdmin();
  const sp = await searchParams;
  const filter = FILTERS.includes(sp.status as (typeof FILTERS)[number]) ? (sp.status as (typeof FILTERS)[number]) : "all";
  const rows = await db
    .select()
    .from(s.messages)
    .where(filter === "all" ? undefined : eq(s.messages.status, filter))
    .orderBy(desc(s.messages.createdAt));
  return (
    <>
      <PageTitle title="Messages" sub="Project enquiries from the contact form." />
      <div className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Link key={f} href={f === "all" ? "/admin/messages" : `/admin/messages?status=${f}`} className={`h-9 rounded-full px-4 text-sm font-semibold capitalize leading-9 ${filter === f ? "bg-fg text-bg" : "border border-line hover:border-pink"}`}>
            {f}
          </Link>
        ))}
      </div>
      <ul className="divide-y divide-line rounded-2xl border border-line">
        {rows.length === 0 && <li className="p-8 text-center text-muted">No messages here.</li>}
        {rows.map((m) => (
          <li key={m.id}>
            <Link href={`/admin/messages/${m.id}`} className={`grid gap-2 p-5 hover:bg-surface md:grid-cols-[14rem_1fr_auto] md:items-center ${m.status === "new" ? "font-semibold" : ""}`}>
              <span className="truncate">{m.name}<span className="block text-sm font-normal text-muted">{m.company || m.email}</span></span>
              <span className="truncate font-normal text-muted">{m.services.join(", ")} · {m.budget} · {m.body}</span>
              <span className="flex items-center gap-3 text-sm font-normal text-muted">{fmtDate(m.createdAt)} <StatusPill value={m.status} /></span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
