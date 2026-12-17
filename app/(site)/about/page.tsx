import type { Metadata } from "next";
import Image from "next/image";
import { getTeam } from "@/lib/data/public";
import { mediaUrl } from "@/lib/media";
import { PageHero } from "@/components/content/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Initials } from "@/components/home/TeamTeaser";
import { Process } from "@/components/home/Process";

export const metadata: Metadata = {
  title: "About",
  description: "Kafka Studio is a small, senior team of designers and engineers.",
};

const values = [
  { t: "Rough is welcome", d: "Bring the napkin sketch. Figuring out what to build is part of the job, not a prerequisite." },
  { t: "Seniors only", d: "The people in your first call are the people who design and build your product." },
  { t: "Honest by default", d: "Clear prices, real timelines and the occasional \"you don't need that\"." },
  { t: "Yours to keep", d: "Code, designs, accounts and docs all belong to you. No lock-in, ever." },
];

export default async function AboutPage() {
  const team = await getTeam();
  return (
    <>
      <PageHero
        eyebrow="About"
        title={<>Named after a writer of <span className="pink-em">transformations.</span></>}
        intro="Kafka wrote about things that change shape overnight. We do the same with ideas: the rough version in your head goes in, and real, working software comes out."
      />

      <section className="relative z-10 py-24">
        <div className="container-x">
          <SplitReveal className="max-w-[18ch] text-huge font-bold">What we <span className="em">believe.</span></SplitReveal>
          <Reveal className="mt-16 grid gap-px overflow-hidden rounded-[2rem] border hairline bg-line md:grid-cols-2" stagger={0.1}>
            {values.map((v) => (
              <div key={v.t} data-reveal className="bg-bg p-8 sm:p-12">
                <h3 className="text-3xl font-bold sm:text-4xl">{v.t}</h3>
                <p className="mt-4 max-w-[40ch] text-lg text-muted">{v.d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="relative z-10 py-24">
        <div className="container-x">
          <SplitReveal className="max-w-[18ch] text-huge font-bold">The <span className="em">people.</span></SplitReveal>
          <Reveal className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {team.map((m) => {
              const photo = mediaUrl(m.photoKey);
              return (
                <figure key={m.id} data-reveal className="group">
                  <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[1.5rem] bg-surface">
                    {photo ? (
                      <Image src={photo} alt={m.name} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover grayscale transition-[filter,transform] duration-700 group-hover:scale-[1.03] group-hover:grayscale-0" />
                    ) : (
                      <Initials name={m.name} />
                    )}
                  </div>
                  <figcaption className="mt-4">
                    <p className="text-xl font-bold">{m.name}</p>
                    <p className="text-muted">{m.role}</p>
                    {m.bio && <p className="mt-2 text-[0.95rem]">{m.bio}</p>}
                  </figcaption>
                </figure>
              );
            })}
          </Reveal>
        </div>
      </section>

      <Process />
    </>
  );
}
