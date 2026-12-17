import type { Metadata } from "next";
import Image from "next/image";
import { getClients } from "@/lib/data/public";
import { mediaUrl } from "@/lib/media";
import { PageHero } from "@/components/content/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Clients",
  description: "The teams we've built websites, apps and systems with, in their own words.",
};

export default async function ClientsPage() {
  const clients = await getClients();
  const logos = clients.filter((c) => c.showLogo);
  const quotes = clients.filter((c) => c.showTestimonial && c.testimonialQuote);
  return (
    <>
      <PageHero eyebrow="Clients" title={<>Good company <span className="pink-em">to keep.</span></>} intro="Founders, scale-ups and established teams who trusted us with their rough ideas." />

      <Reveal className="container-x relative z-10 grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] border hairline bg-line sm:grid-cols-3 lg:grid-cols-4" stagger={0.05}>
        {logos.map((c) => {
          const logo = mediaUrl(c.logoKey);
          const inner = logo ? (
            <Image src={logo} alt={c.name} width={200} height={64} className="h-12 w-auto object-contain dark:invert" />
          ) : (
            <span className="font-display text-2xl font-bold tracking-[-0.04em] sm:text-3xl">{c.name}</span>
          );
          return (
            <div key={c.id} data-reveal className="group grid aspect-[3/2] place-items-center bg-bg p-6 transition-colors duration-500 hover:bg-pink hover:text-ink">
              {c.website ? <a href={c.website} target="_blank" rel="noreferrer" aria-label={c.name}>{inner}</a> : inner}
            </div>
          );
        })}
      </Reveal>

      {quotes.length > 0 && (
        <section className="relative z-10 py-28">
          <Reveal className="container-x columns-1 gap-6 md:columns-2 lg:columns-3" stagger={0.08}>
            {quotes.map((c, i) => (
              <blockquote key={c.id} data-reveal className={`mb-6 break-inside-avoid rounded-[1.75rem] p-8 ${i % 3 === 1 ? "bg-pink text-ink" : "bg-surface"}`}>
                <p className="em text-3xl leading-tight">&ldquo;{c.testimonialQuote}&rdquo;</p>
                <footer className="mt-6 text-[0.95rem]">
                  <strong>{c.testimonialAuthor}</strong>
                  <span className="opacity-70"> — {c.testimonialRole}</span>
                </footer>
              </blockquote>
            ))}
          </Reveal>
        </section>
      )}

      <div className="container-x relative z-10 pb-32 pt-10">
        <ButtonLink href="/contact">Become one of them</ButtonLink>
      </div>
    </>
  );
}
