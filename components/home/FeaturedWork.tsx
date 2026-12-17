import { getFeaturedProjects } from "@/lib/data/public";
import { toCard } from "@/lib/data/mappers";
import { XrayCard } from "@/components/work/XrayCard";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export async function FeaturedWork() {
  const projects = (await getFeaturedProjects()).map(toCard);
  return (
    <section id="work" className="relative z-10 bg-fg py-28 text-bg md:py-40">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow !text-bg/60">Selected work</p>
            <SplitReveal className="mt-6 max-w-[14ch] text-huge font-bold">
              Before <span className="pink-em">&amp;</span> after.
            </SplitReveal>
          </div>
          <p className="max-w-[34ch] text-lg opacity-70">
            Hover a project to x-ray it: see the rough start underneath the finished thing.
          </p>
        </div>

        <Reveal className="mt-20 grid gap-x-10 gap-y-20 md:grid-cols-2" stagger={0.12}>
          {projects.map((p, i) => (
            <div key={p.slug} data-reveal className={i % 2 === 1 ? "md:mt-40" : ""}>
              <XrayCard p={p} />
            </div>
          ))}
        </Reveal>

        <div className="mt-24 flex justify-center">
          <ButtonLink href="/work" variant="pink">All projects</ButtonLink>
        </div>
      </div>
    </section>
  );
}
