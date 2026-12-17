import { MorphWord } from "@/components/motion/MorphWord";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Marquee } from "@/components/motion/Marquee";
import { AMark } from "@/components/brand/glyph";
import { ButtonLink } from "@/components/ui/Button";

const capabilities = ["Websites", "Mobile apps", "Web apps", "Internal tools", "E-commerce", "Automation", "Design systems", "Product strategy"];

export function Hero() {
  return (
    <section id="hero" className="relative z-10 flex min-h-dvh flex-col justify-end pt-32">
      <div className="container-x">
        <p className="eyebrow">Digital studio — websites, apps &amp; systems</p>
        <h1 className="mt-6 text-mega font-extrabold leading-[0.86] tracking-[-0.06em]">
          <SplitReveal as="span" immediate delay={0.2} className="block">We turn</SplitReveal>
          <span className="block min-h-[1.05em] pb-[0.06em]">
            <MorphWord words={["ideas", "sketches", "napkins", "hunches"]} className="pink-em text-[1.08em]" />
          </span>
          <SplitReveal as="span" immediate delay={0.35} className="block">into software.</SplitReveal>
        </h1>

        <div className="mt-12 flex flex-col gap-8 pb-10 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[38ch] text-lg leading-relaxed text-muted md:text-xl">
            Kafka Studio is a small, senior team of designers and engineers. We take the rough version in your head and
            ship the finished thing: fast, well made and yours to keep.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact">Start a project</ButtonLink>
            <ButtonLink href="/work" variant="ghost">See our work</ButtonLink>
          </div>
        </div>
      </div>

      <div className="relative -rotate-[1.5deg] border-y-2 border-ink bg-pink py-4 text-ink">
        <Marquee duration={36}>
          {capabilities.map((c) => (
            <span key={c} className="flex items-center gap-8 pr-8 font-display text-3xl font-bold tracking-[-0.04em] sm:text-5xl">
              {c}
              <AMark className="h-7 w-7 sm:h-9 sm:w-9" title="" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
