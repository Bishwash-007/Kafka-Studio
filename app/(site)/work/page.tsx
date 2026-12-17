import type { Metadata } from "next";
import { getPublishedProjects } from "@/lib/data/public";
import { toCard } from "@/lib/data/mappers";
import { PageHero } from "@/components/content/PageHero";
import { WorkGrid } from "@/components/work/WorkGrid";

export const metadata: Metadata = {
  title: "Work",
  description: "Websites, apps and systems we've designed and built.",
};

export default async function WorkPage() {
  const projects = (await getPublishedProjects()).map(toCard);
  return (
    <>
      <PageHero
        eyebrow="Work"
        title={<>Things we&rsquo;ve <span className="pink-em">shipped.</span></>}
        intro="Every project started as somebody's rough idea. Hover any of them to x-ray it and see where it began."
      />
      <section className="relative z-10 pb-32">
        <div className="container-x">
          <WorkGrid projects={projects} />
        </div>
      </section>
    </>
  );
}
