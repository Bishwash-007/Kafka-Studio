import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { eq } from "drizzle-orm";
import { requireAdmin } from "@/lib/auth/admin";
import { db, schema as s } from "@/lib/db";
import { deleteMessage, setMessageStatus } from "@/lib/admin/actions";
import { PageTitle } from "@/components/admin/PageTitle";
import { StatusSelect } from "@/components/admin/StatusSelect";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { DetailBodySkeleton, TitleSkeleton } from "@/components/admin/Skeleton";

const UUID = /^[0-9a-f-]{36}$/i;
const STATUSES = ["new", "read", "replied", "archived"] as const;

async function MessagePageContent({ params }: { params: PageProps<"/admin/messages/[id]">["params"] }) {
  const { id } = await params;
  if (!UUID.test(id)) notFound();
  // Auth check and query run together; the status update below waits for both.
  let [, [m]] = await Promise.all([requireAdmin(), db.select().from(s.messages).where(eq(s.messages.id, id)).limit(1)]);
  if (!m) notFound();
  if (m.status === "new") {
    await setMessageStatus(id, "read");
    m = { ...m, status: "read" };
  }
  const setStatus = async (v: (typeof STATUSES)[number]) => {
    "use server";
    await setMessageStatus(id, v);
  };
  const subject = encodeURIComponent(`Re: your project${m.company ? ` at ${m.company}` : ""}`);
  const details = [
    ["Email", <a key="e" href={`mailto:${m.email}`} className="underline decoration-pink decoration-2 underline-offset-4">{m.email}</a>],
    ["Company", m.company || "—"],
    ["Services", m.services.join(", ")],
    ["Budget", m.budget ?? "—"],
    ["Timeline", m.timeline ?? "—"],
    ["Received", new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(m.createdAt)],
  ] as const;

  return (
    <>
      <Link href="/admin/messages" className="text-sm font-semibold text-muted hover:text-fg">← Messages</Link>
      <PageTitle
        title={m.name}
        actions={
          <>
            <a href={`mailto:${m.email}?subject=${subject}`} className="inline-flex h-10 items-center rounded-full bg-pink px-5 text-sm font-semibold text-ink">Reply by email</a>
            <ConfirmButton action={deleteMessage.bind(null, id)} confirm="Delete this message?" />
          </>
        }
      />
      <div className="grid gap-8 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-2xl border border-line p-6 sm:p-8">
          <p className="whitespace-pre-wrap text-lg leading-relaxed">{m.body}</p>
        </div>
        <aside className="space-y-6">
          <StatusSelect value={m.status} options={STATUSES} action={setStatus} />
          <dl className="divide-y divide-line rounded-2xl border border-line">
            {details.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-muted">{k}</dt>
                <dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </>
  );
}

export default function MessagePage({ params }: PageProps<"/admin/messages/[id]">) {
  return (
    <Suspense
      fallback={
        <>
          <TitleSkeleton back={<Link href="/admin/messages" className="text-sm font-semibold text-muted hover:text-fg">← Messages</Link>} actions={2} />
          <DetailBodySkeleton facts={["Email", "Company", "Services", "Budget", "Timeline", "Received"]} />
        </>
      }
    >
      <MessagePageContent params={params} />
    </Suspense>
  );
}
