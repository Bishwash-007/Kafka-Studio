import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { requireAdmin } from "@/lib/auth/admin";
import { db, schema as s } from "@/lib/db";
import { PageTitle, StatusPill } from "@/components/admin/PageTitle";
import { fmtDate } from "@/lib/format";

export default async function ApplicationsPage() {
  await requireAdmin();
  const rows = await db
    .select({ a: s.applications, job: s.jobs.title })
    .from(s.applications)
    .leftJoin(s.jobs, eq(s.applications.jobId, s.jobs.id))
    .orderBy(desc(s.applications.createdAt));
  return (
    <>
      <PageTitle title="Applications" sub="People who applied through the careers page." actions={<Link href="/admin/jobs" className="text-sm font-semibold underline decoration-pink decoration-2 underline-offset-4">Manage roles</Link>} />
      <ul className="divide-y divide-line rounded-2xl border border-line">
        {rows.length === 0 && <li className="p-8 text-center text-muted">No applications yet.</li>}
        {rows.map(({ a, job }) => (
          <li key={a.id}>
            <Link href={`/admin/applications/${a.id}`} className="grid gap-2 p-5 hover:bg-surface md:grid-cols-[14rem_1fr_auto] md:items-center">
              <span className="font-semibold">{a.name}<span className="block text-sm font-normal text-muted">{a.email}</span></span>
              <span className="truncate text-muted">{job ?? "Role removed"}</span>
              <span className="flex items-center gap-3 text-sm text-muted">{fmtDate(a.createdAt)} <StatusPill value={a.status} /></span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
