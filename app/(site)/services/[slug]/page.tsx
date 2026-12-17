import type { Metadata } from "next";
import { Suspense } from "react";
import { DetailSkeleton } from "@/components/content/DetailSkeleton";
import { notFound } from "next/navigation";
import { getPublishedProjects, getServiceBySlug, getServices } from "@/lib/data/public";
import { toCard } from "@/lib/data/mappers";
import { PageHero } from "@/components/content/PageHero";
import { Markdown } from "@/components/content/Markdown";
import { XrayCard } from "@/components/work/XrayCard";
import { ButtonLink } from "@/components/ui/Button";
import { Marquee } from "@/components/motion/Marquee";

export async function generateStaticParams() {
  const rows = await getServices();
  return rows.length ? rows.map((s) => ({ slug: s.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = await getServiceBySlug((await params).slug);
  return s ? { title: s.title, description: s.summary } : {};
}

async function ServiceContent({ params }: { params: PageProps<"/services/[slug]">["params"] }) {
  const s = await getServiceBySlug((await params).slug);
  if (!s) notFound();
  const word = s.title.replace(/s$/, "").toLowerCase();
  const related = (await getPublishedProjects())
    .filter((r) => r.project.services.some((x) => x.toLowerCase().startsWith(word)))
    .slice(0, 2)
    .map(toCard);

  return (
    <>
      <PageHero eyebrow="Services" title={<>{s.title}<span className="text-pink">.</span></>} intro={s.tagline} />

      <div className="relative z-10 border-y-2 border-ink bg-pink py-4 text-ink">
        <Marquee duration={28}>
          {s.deliverables.map((d) => (
            <span key={d} className="pr-10 font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{d} ✳</span>
          ))}
        </Marquee>
      </div>

      <section className="container-x relative z-10 grid gap-16 py-24 lg:grid-cols-[0.6fr_1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">What you get</p>
          <ul className="mt-6 space-y-3 text-lg">
            {s.deliverables.map((d) => (
              <li key={d} className="flex items-center gap-3 border-b hairline pb-3">
                <span className="h-2 w-2 rounded-full bg-pink" />
                {d}
              </li>
            ))}
          </ul>
          <div className="mt-10"><ButtonLink href="/contact">Start a {word} project</ButtonLink></div>
        </div>
        <Markdown>{s.bodyMd}</Markdown>
      </section>

      {related.length > 0 && (
        <section className="container-x relative z-10 pb-32">
          <p className="eyebrow">Related work</p>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {related.map((p) => <XrayCard key={p.slug} p={p} />)}
          </div>
        </section>
      )}
    </>
  );
}

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}
