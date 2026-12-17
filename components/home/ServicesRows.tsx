import Link from "next/link";
import { getServices } from "@/lib/data/public";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";

export async function ServicesRows() {
  const services = await getServices();
  return (
    <section id="services" className="relative z-10 py-28 md:py-40">
      <div className="container-x">
        <p className="eyebrow">What we build</p>
        <SplitReveal className="mt-6 max-w-[18ch] text-huge font-bold">
          Every product starts as a rough idea. We&rsquo;re <span className="em">the part in the middle.</span>
        </SplitReveal>

        <Reveal className="mt-20 border-t hairline">
          {services.map((s) => (
            <Link
              key={s.id}
              href={`/services/${s.slug}`}
              data-reveal
              className="group relative grid items-center gap-4 overflow-hidden border-b hairline py-8 md:grid-cols-[1.1fr_1fr_auto] md:py-10"
            >
              <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-pink transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-y-100" />
              <h3 className="relative font-display text-big font-bold transition-[color,transform] duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-4 group-hover:text-ink">
                {s.title}
              </h3>
              <p className="relative max-w-[42ch] text-lg text-muted transition-colors duration-500 group-hover:text-ink">
                {s.tagline}
              </p>
              <span className="relative hidden h-14 w-14 place-items-center rounded-full border border-current/30 text-xl transition-all duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-[-45deg] group-hover:border-ink group-hover:bg-ink group-hover:text-pink md:grid">
                →
              </span>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
