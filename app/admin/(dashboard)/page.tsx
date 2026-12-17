import Link from "next/link";
import { Suspense, cache } from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { overviewStats } from "@/lib/admin/queries";
import { PageTitle, StatusPill } from "@/components/admin/PageTitle";
import { Bone, ListRowsSkeleton } from "@/components/admin/Skeleton";
import { fmtDate } from "@/lib/format";

// One auth check + one batch of queries, shared by every streamed section below.
// They run in parallel; nothing renders unless the admin check passes.
const getStats = cache(async () => (await Promise.all([requireAdmin(), overviewStats()]))[1]);

type Stats = Awaited<ReturnType<typeof overviewStats>>;

const TILES = [
  { label: "New messages", key: "newMsgs", href: "/admin/messages", hot: true },
  { label: "New applications", key: "newApps", href: "/admin/applications", hot: true },
  { label: "Projects", key: "projects", href: "/admin/projects", hot: false },
  { label: "Journal posts", key: "posts", href: "/admin/posts", hot: false },
] as const;

function Tiles({ s }: { s?: Stats }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {TILES.map((t) => {
        const value = s?.[t.key];
        const hot = t.hot && !!value;
        return (
          <Link key={t.label} href={t.href} className={`rounded-2xl p-6 transition-[transform,background-color] hover:-translate-y-0.5 ${hot ? "bg-pink text-ink" : "bg-surface"}`}>
            <p className="text-sm font-medium opacity-70">{t.label}</p>
            <p className="mt-3 h-12 font-display text-5xl font-bold leading-none tracking-[-0.04em]">
              {value === undefined ? <Bone className="h-11 w-16 rounded-xl [--bone:color-mix(in_oklab,var(--surface),var(--fg)_7%)]" /> : value}
            </p>
          </Link>
        );
      })}
    </div>
  );
}

async function LiveTiles() {
  return <Tiles s={await getStats()} />;
}

async function SignedInAs() {
  const user = await requireAdmin();
  return <>Signed in as {user.email}</>;
}

async function Recent() {
  const { recent } = await getStats();
  if (recent.length === 0) return <li className="p-5 text-muted">No messages yet. They&rsquo;ll show up here when someone fills in the contact form.</li>;
  return recent.map((m) => (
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
  ));
}

async function Drafts() {
  const { drafts } = await getStats();
  if (drafts.length === 0) return null;
  return (
    <>
      <h3 className="mb-2 mt-8 text-sm font-semibold text-muted">Drafts</h3>
      <ul className="space-y-1">
        {drafts.map((d) => (
          <li key={d.id}><Link href={`/admin/posts/${d.id}`} className="underline decoration-pink decoration-2 underline-offset-4">{d.title}</Link></li>
        ))}
      </ul>
    </>
  );
}

export default function AdminHome() {
  return (
    <>
      <PageTitle
        title={<>Hello<span className="text-pink">.</span></>}
        sub={<Suspense fallback={<Bone className="h-4 w-64" />}><SignedInAs /></Suspense>}
      />
      <Suspense fallback={<Tiles />}>
        <LiveTiles />
      </Suspense>

      <div className="mt-10 grid gap-8 xl:grid-cols-[1.4fr_1fr]">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Latest enquiries</h2>
            <Link href="/admin/messages" className="text-sm font-semibold underline decoration-pink decoration-2 underline-offset-4">All messages</Link>
          </div>
          <ul className="divide-y divide-line rounded-2xl border border-line">
            <Suspense fallback={<ListRowsSkeleton rows={4} compact />}>
              <Recent />
            </Suspense>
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
          <Suspense fallback={null}>
            <Drafts />
          </Suspense>
        </section>
      </div>
    </>
  );
}
