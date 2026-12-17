import type { Metadata } from "next";
import Link from "next/link";
import { getOpenJobs } from "@/lib/data/public";
import { PageHero } from "@/components/content/PageHero";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join a small, senior studio building websites, apps and systems.",
};

const perks = ["Remote-first, async-friendly", "Small senior team", "Real ownership of your work", "Learning budget", "Choose your own tools", "Four-week sabbatical every 3 years"];

export default async function CareersPage() {
  const jobs = await getOpenJobs();
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={<>Do the best work <span className="pink-em">of your life.</span></>}
        intro="We're a small team that cares a lot about craft. If you like shipping things you're proud of, without the politics, you'll fit right in."
      />

      <section className="container-x relative z-10 pb-24">
        <p className="eyebrow">Open roles</p>
        {jobs.length === 0 ? (
          <p className="mt-8 text-xl text-muted">
            No open roles right now. Still want to say hi? <Link href="/contact" className="link-underline font-semibold text-fg">Get in touch.</Link>
          </p>
        ) : (
          <Reveal className="mt-8 border-t hairline">
            {jobs.map((j) => (
              <Link key={j.id} href={`/careers/${j.slug}`} data-reveal className="group grid items-center gap-3 border-b hairline py-8 md:grid-cols-[1.2fr_1fr_auto]">
                <h2 className="text-3xl font-bold transition-colors duration-300 group-hover:text-pink sm:text-4xl">{j.title}</h2>
                <p className="text-muted">{j.summary}</p>
                <p className="flex items-center gap-4 text-sm font-semibold">
                  {j.type} · {j.location}
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-current/25 transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-pink group-hover:bg-pink group-hover:text-ink">→</span>
                </p>
              </Link>
            ))}
          </Reveal>
        )}
      </section>

      <section className="container-x relative z-10 pb-32">
        <div className="rounded-[2rem] bg-fg p-8 text-bg sm:p-14">
          <h2 className="text-big font-bold">Why <span className="pink-em">Kafka?</span></h2>
          <ul className="mt-10 grid gap-4 text-lg sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-pink" />{p}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
