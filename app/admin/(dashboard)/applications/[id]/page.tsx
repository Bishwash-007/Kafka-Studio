import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { eq } from "drizzle-orm";
import { requireAdmin } from "@/lib/auth/admin";
import { db, schema as s } from "@/lib/db";
import { deleteApplication, setApplicationStatus } from "@/lib/admin/actions";
import { presignDownload } from "@/lib/storage";
import { PageTitle } from "@/components/admin/PageTitle";
import { StatusSelect } from "@/components/admin/StatusSelect";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { DetailBodySkeleton, TitleSkeleton } from "@/components/admin/Skeleton";

const UUID = /^[0-9a-f-]{36}$/i;
const STATUSES = ["new", "reviewing", "interview", "rejected", "hired"] as const;

async function ApplicationPageContent({ params }: { params: PageProps<"/admin/applications/[id]">["params"] }) {
  const { id } = await params;
  if (!UUID.test(id)) notFound();
  const [, [row]] = await Promise.all([requireAdmin(), db
    .select({ a: s.applications, job: s.jobs.title })
    .from(s.applications)
    .leftJoin(s.jobs, eq(s.applications.jobId, s.jobs.id))
    .where(eq(s.applications.id, id))
    .limit(1)]);
  if (!row) notFound();
  const { a, job } = row;
  const resume = a.resumeKey ? await presignDownload(a.resumeKey) : null;
  const setStatus = async (v: (typeof STATUSES)[number]) => {
    "use server";
    await setApplicationStatus(id, v);
  };
  return (
    <>
      <Link href="/admin/applications" className="text-sm font-semibold text-muted hover:text-fg">← Applications</Link>
      <PageTitle
        title={a.name}
        sub={job ?? "Role removed"}
        actions={
          <>
            <a href={`mailto:${a.email}`} className="inline-flex h-10 items-center rounded-full bg-pink px-5 text-sm font-semibold text-ink">Email {a.name.split(" ")[0]}</a>
            <ConfirmButton action={deleteApplication.bind(null, id)} confirm="Delete this application and its CV?" />
          </>
        }
      />
      <div className="grid gap-8 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-2xl border border-line p-6 sm:p-8">
          <p className="whitespace-pre-wrap text-lg leading-relaxed">{a.message}</p>
        </div>
        <aside className="space-y-6">
          <StatusSelect value={a.status} options={STATUSES} action={setStatus} />
          <div className="divide-y divide-line rounded-2xl border border-line">
            <p className="flex justify-between gap-4 px-5 py-3"><span className="text-muted">Email</span><span className="font-medium">{a.email}</span></p>
            {a.links && <p className="flex justify-between gap-4 px-5 py-3"><span className="text-muted">Links</span><span className="break-all text-right font-medium">{a.links}</span></p>}
            <p className="flex justify-between gap-4 px-5 py-3">
              <span className="text-muted">CV</span>
              {resume ? <a href={resume} target="_blank" rel="noreferrer" className="font-semibold underline decoration-pink decoration-2 underline-offset-4">Download PDF ↗</a> : <span className="text-muted">None</span>}
            </p>
          </div>
          <p className="text-xs text-muted">CV links expire after 5 minutes. Reload the page for a fresh one.</p>
        </aside>
      </div>
    </>
  );
}

export default function ApplicationPage({ params }: PageProps<"/admin/applications/[id]">) {
  return (
    <Suspense
      fallback={
        <>
          <TitleSkeleton back={<Link href="/admin/applications" className="text-sm font-semibold text-muted hover:text-fg">← Applications</Link>} actions={2} />
          <DetailBodySkeleton facts={["Email", "Links", "CV"]} />
        </>
      }
    >
      <ApplicationPageContent params={params} />
    </Suspense>
  );
}
