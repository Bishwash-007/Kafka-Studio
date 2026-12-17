import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { overviewStats } from "@/lib/admin/queries";
import { PageTitle, StatusPill } from "@/components/admin/PageTitle";
import { fmtDate } from "@/lib/format";

export default async function AdminHome() {
  const user = await requireAdmin();
  const s = await overviewStats();
  const tiles = [
    { label: "New messages", value: s.newMsgs, href: "/admin/messages", hot: s.newMsgs > 0 },
    { label: "New applications", value: s.newApps, href: "/admin/applications", hot: s.newApps > 0 },
    { label: "Projects", value: s.projects, href: "/admin/projects" },
    { label: "Journal posts", value: s.posts, href: "/admin/posts" },
  ];
  return (
    <>
      <PageTitle title={<>Hello<span className="text-pink">.</span></>} sub={`Signed in as ${user.email}`} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((t) => (
          <Link key={t.label} href={t.href} className={`rounded-2xl p-6 transition-transform hover:-translate-y-0.5 ${t.hot ? "bg-pink text-ink" : "bg-surface"}`}>
            <p className="text-sm font-medium opacity-70">{t.label}</p>
            <p className="mt-3 font-display text-5xl font-bold tracking-[-0.04em]">{t.value}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-8 xl:grid-cols-[1.4fr_1fr]">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Latest enquiries</h2>
            <Link href="/admin/messages" className="text-sm font-semibold underline decoration-pink decoration-2 underline-offset-4">All messages</Link>
          </div>
          <ul className="divide-y divide-line rounded-2xl border border-line">
            {s.recent.length === 0 && <li className="p-5 text-muted">No messages yet. They&rsquo;ll show up here when someone fills in the contact form.</li>}
            {s.recent.map((m) => (
              <li key={m.id}>
                <Link href={`/admin/messages/${m.id}`} className="flex items-center justify-between gap-4 p-4 hover:bg-surface">
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{m.name}{m.company ? ` · ${m.company}` : ""}</span>
                    <span className="block truncate text-sm text-muted">{m.body}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-3 text-sm text-muted">
                    {fmtDate(m.createdAt)} <StatusPill value={m.status} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="mb-4 text-2xl font-bold">Quick actions</h2>
          <div className="grid gap-2">
            {[
              ["/admin/projects/new", "Add a project"],
              ["/admin/posts/new", "Write a journal post"],
              ["/admin/clients/new", "Add a client or testimonial"],
              ["/admin/jobs/new", "Post a job"],
            ].map(([href, label]) => (
              <Link key={href} href={href} className="flex h-12 items-center justify-between rounded-xl border border-line px-4 font-semibold hover:border-pink">
                {label} <span className="text-pink">+</span>
              </Link>
            ))}
          </div>
          {s.drafts.length > 0 && (
            <>
              <h3 className="mb-2 mt-8 text-sm font-semibold text-muted">Drafts</h3>
              <ul className="space-y-1">
                {s.drafts.map((d) => (
                  <li key={d.id}><Link href={`/admin/posts/${d.id}`} className="underline decoration-pink decoration-2 underline-offset-4">{d.title}</Link></li>
                ))}
              </ul>
            </>
          )}
        </section>
      </div>
    </>
  );
}
