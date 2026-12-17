import type { Metadata } from "next";
import Link from "next/link";
import { getServices } from "@/lib/data/public";
import { PageHero } from "@/components/content/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { AMark } from "@/components/brand/glyph";

export const metadata: Metadata = {
  title: "Services",
  description: "Websites, apps and systems: designed, engineered and cared for by one senior team.",
};

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Three things, <span className="pink-em">done properly.</span></>}
        intro="We keep our focus narrow so the craft stays high. Most clients start with one and come back for the others."
      />
      <Reveal className="container-x relative z-10 grid gap-6 pb-32 lg:grid-cols-3" stagger={0.12}>
        {services.map((s, i) => (
          <Link
            key={s.id}
            href={`/services/${s.slug}`}
            data-reveal
            className={`group relative flex min-h-[34rem] flex-col justify-between overflow-hidden rounded-[2rem] p-8 sm:p-10 ${
              i === 1 ? "bg-pink text-ink" : "bg-surface"
            }`}
          >
            <AMark
              className={`absolute -bottom-16 -right-16 h-72 w-72 transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:-translate-y-6 group-hover:rotate-12 ${
                i === 1 ? "text-ink/10" : "text-pink/15"
              }`}
              title=""
            />
            <div className="relative">
              <h2 className="text-big font-bold">{s.title}</h2>
              <p className="mt-4 max-w-[30ch] text-lg opacity-80">{s.summary}</p>
            </div>
            <div className="relative">
              <ul className="space-y-1.5 text-[0.95rem] font-medium">
                {s.deliverables.map((d) => <li key={d}>{d}</li>)}
              </ul>
              <span className="mt-8 inline-flex items-center gap-2 font-semibold">
                Explore {s.title.toLowerCase()}
                <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </span>
            </div>
          </Link>
        ))}
      </Reveal>
    </>
  );
}
