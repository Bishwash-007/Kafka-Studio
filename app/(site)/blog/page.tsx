import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPublishedPosts } from "@/lib/data/public";
import { mediaUrl } from "@/lib/media";
import { PageHero } from "@/components/content/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectArt } from "@/components/work/ProjectArt";
import { fmtDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on building websites, apps and systems from the Kafka Studio team.",
};

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  return (
    <>
      <PageHero eyebrow="Journal" title={<>Notes from <span className="pink-em">the middle.</span></>} intro="What we're learning about turning ideas into software: product, design, engineering and the messy bits in between." />
      <Reveal className="container-x relative z-10 grid gap-x-8 gap-y-16 pb-32 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
        {posts.map((p) => {
          const cover = mediaUrl(p.coverKey);
          return (
            <Link key={p.id} href={`/blog/${p.slug}`} data-reveal className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                {cover ? (
                  <Image src={cover} alt="" fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-105" />
                ) : (
                  <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-105">
                    <ProjectArt title="" accent={p.tags[0] === "Systems" ? "#000" : null} seed={p.slug} />
                  </div>
                )}
              </div>
              <p className="mt-5 text-sm text-muted">{fmtDate(p.publishedAt)}{p.tags.length ? ` · ${p.tags.join(", ")}` : ""}</p>
              <h2 className="mt-2 text-3xl font-bold leading-[1.02] transition-colors group-hover:text-pink">{p.title}</h2>
              <p className="mt-3 text-muted">{p.excerpt}</p>
            </Link>
          );
        })}
        {posts.length === 0 && <p className="text-muted">First post coming soon.</p>}
      </Reveal>
    </>
  );
}
