import type { ReactNode } from "react";
import { SplitReveal } from "@/components/motion/SplitReveal";

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative z-10 pb-16 pt-40 md:pb-24 md:pt-52">
      <div className="container-x">
        <p className="eyebrow">{eyebrow}</p>
        <SplitReveal as="h1" immediate className="mt-6 max-w-[16ch] text-giant font-extrabold">
          {title}
        </SplitReveal>
        {intro ? <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-muted md:text-xl">{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}
