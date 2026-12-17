import type { Metadata } from "next";
import { Suspense } from "react";
import { DetailSkeleton } from "@/components/content/DetailSkeleton";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, getPublishedProjects } from "@/lib/data/public";
import { mediaUrl } from "@/lib/media";
import { Markdown } from "@/components/content/Markdown";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ProjectArt } from "@/components/work/ProjectArt";
import { Reveal } from "@/components/motion/Reveal";

export async function generateStaticParams() {
  const rows = await getPublishedProjects();
  return rows.length ? rows.map((r) => ({ slug: r.project.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const row = await getProjectBySlug(slug);
  if (!row) return {};
  const cover = mediaUrl(row.project.coverKey);
  return {
    title: row.project.title,
    description: row.project.summary,
    openGraph: cover ? { images: [cover] } : undefined,
  };
}

async function ProjectContent({ params }: { params: PageProps<"/work/[slug]">["params"] }) {
  const { slug } = await params;
  const row = await getProjectBySlug(slug);
  if (!row) notFound();
  const { project: p, client } = row;
  const cover = mediaUrl(p.coverKey);
  const all = await getPublishedProjects();
  const idx = all.findIndex((r) => r.project.slug === p.slug);
  const next = all.length > 1 ? all[(idx + 1) % all.length].project : null;

  const meta = [
    { label: "Client", value: client?.name },
    { label: "Year", value: p.year?.toString() },
    { label: "Services", value: p.services.join(", ") },
  ].filter((m) => m.value);

  return (
    <article className="relative z-10">
      <header className="container-x pb-14 pt-40 md:pt-52">
        <Link href="/work" className="link-underline text-sm font-semibold">← All work</Link>
        <SplitReveal as="h1" immediate className="mt-8 max-w-[14ch] text-giant font-extrabold">
          {p.title}
        </SplitReveal>
        <div className="mt-10 grid gap-8 border-t hairline pt-8 md:grid-cols-[1.4fr_1fr]">
          <p className="max-w-[46ch] text-xl leading-relaxed md:text-2xl">{p.summary}</p>
          <dl className="grid grid-cols-2 gap-6 text-sm">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="text-muted">{m.label}</dt>
                <dd className="mt-1 text-base font-semibold">{m.value}</dd>
              </div>
            ))}
            {p.liveUrl && (
              <div>
                <dt className="text-muted">Live</dt>
                <dd className="mt-1 text-base font-semibold">
                  <a href={p.liveUrl} target="_blank" rel="noreferrer" className="link-underline">Visit site ↗</a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </header>

      <div className="container-x">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem]">
          {cover ? (
            <Image src={cover} alt={p.title} fill priority sizes="100vw" className="object-cover" />
          ) : (
            <ProjectArt title="" accent={p.accent} seed={p.slug} />
          )}
        </div>
      </div>

      <div className="container-x grid gap-16 py-24 lg:grid-cols-[0.5fr_1fr]">
        <p className="eyebrow self-start lg:sticky lg:top-32">The story</p>
        <Markdown>{p.bodyMd}</Markdown>
      </div>

      {p.galleryKeys.length > 0 && (
        <Reveal className="container-x grid gap-6 pb-24 md:grid-cols-2" stagger={0.1}>
          {p.galleryKeys.map((k, i) => (
            <div key={k} data-reveal className={`relative overflow-hidden rounded-[1.5rem] ${i % 3 === 0 ? "aspect-[16/9] md:col-span-2" : "aspect-[4/5]"}`}>
              <Image src={mediaUrl(k)!} alt="" fill sizes={i % 3 === 0 ? "100vw" : "50vw"} className="object-cover" />
            </div>
          ))}
        </Reveal>
      )}

      {next && (
        <Link href={`/work/${next.slug}`} className="group block border-t hairline">
          <div className="container-x flex flex-col gap-4 py-20 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Next project</p>
              <p className="mt-4 font-display text-huge font-bold tracking-[-0.05em] transition-colors duration-500 group-hover:text-pink">{next.title}</p>
            </div>
            <span className="grid h-20 w-20 place-items-center rounded-full bg-pink text-3xl text-ink transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-[-45deg]">→</span>
          </div>
        </Link>
      )}
    </article>
  );
}

export default function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}
