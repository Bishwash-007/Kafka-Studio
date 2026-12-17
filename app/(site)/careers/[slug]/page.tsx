import type { Metadata } from "next";
import { Suspense } from "react";
import { DetailSkeleton } from "@/components/content/DetailSkeleton";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getJobBySlug, getOpenJobs } from "@/lib/data/public";
import { Markdown } from "@/components/content/Markdown";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ApplyForm } from "./ApplyForm";

export async function generateStaticParams() {
  const jobs = await getOpenJobs();
  return jobs.length ? jobs.map((j) => ({ slug: j.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/careers/[slug]">): Promise<Metadata> {
  const j = await getJobBySlug((await params).slug);
  return j ? { title: j.title, description: j.summary } : {};
}

async function JobContent({ params }: { params: PageProps<"/careers/[slug]">["params"] }) {
  const j = await getJobBySlug((await params).slug);
  if (!j || !j.open) notFound();
  return (
    <article className="relative z-10">
      <header className="container-x pb-16 pt-40 md:pt-52">
        <Link href="/careers" className="link-underline text-sm font-semibold">← All roles</Link>
        <SplitReveal as="h1" immediate className="mt-8 max-w-[16ch] text-giant font-extrabold">{j.title}</SplitReveal>
        <p className="mt-6 text-lg font-semibold">{j.type} · {j.location}</p>
      </header>
      <div className="container-x grid gap-16 pb-32 lg:grid-cols-[1fr_0.9fr]">
        <Markdown>{j.bodyMd}</Markdown>
        <div className="rounded-[2rem] bg-surface p-8 sm:p-10 lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-3xl font-bold">Apply <span className="em">now</span></h2>
          <ApplyForm jobSlug={j.slug} />
        </div>
      </div>
    </article>
  );
}

export default function JobPage({ params }: PageProps<"/careers/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <JobContent params={params} />
    </Suspense>
  );
}
