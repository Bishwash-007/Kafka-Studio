import type { Metadata } from "next";
import { Suspense } from "react";
import { DetailSkeleton } from "@/components/content/DetailSkeleton";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getPublishedPosts } from "@/lib/data/public";
import { mediaUrl } from "@/lib/media";
import { Markdown } from "@/components/content/Markdown";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { fmtDate } from "@/lib/format";

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const p = await getPostBySlug((await params).slug);
  if (!p) return {};
  const cover = mediaUrl(p.coverKey);
  return { title: p.title, description: p.excerpt, openGraph: { type: "article", images: cover ? [cover] : undefined } };
}

async function PostContent({ params }: { params: PageProps<"/blog/[slug]">["params"] }) {
  const p = await getPostBySlug((await params).slug);
  if (!p) notFound();
  const cover = mediaUrl(p.coverKey);
  return (
    <article className="relative z-10 pb-32">
      <header className="container-x pt-40 md:pt-52">
        <Link href="/blog" className="link-underline text-sm font-semibold">← Journal</Link>
        <p className="mt-8 text-sm text-muted">{fmtDate(p.publishedAt)}{p.tags.length ? ` · ${p.tags.join(", ")}` : ""}</p>
        <SplitReveal as="h1" immediate className="mt-4 max-w-[18ch] text-huge font-extrabold">{p.title}</SplitReveal>
        {p.excerpt && <p className="mt-8 max-w-[48ch] text-xl text-muted md:text-2xl">{p.excerpt}</p>}
      </header>
      {cover && (
        <div className="container-x mt-14">
          <div className="relative aspect-[16/8] overflow-hidden rounded-[2rem]">
            <Image src={cover} alt="" fill priority sizes="100vw" className="object-cover" />
          </div>
        </div>
      )}
      <div className="container-x mt-16 flex justify-center">
        <Markdown className="w-full">{p.bodyMd}</Markdown>
      </div>
    </article>
  );
}

export default function PostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <PostContent params={params} />
    </Suspense>
  );
}
