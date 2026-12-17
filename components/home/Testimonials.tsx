import { getClients } from "@/lib/data/public";
import { Reveal } from "@/components/motion/Reveal";

export async function Testimonials() {
  const quotes = (await getClients()).filter((c) => c.showTestimonial && c.testimonialQuote);
  if (!quotes.length) return null;
  const [lead, ...rest] = quotes;
  return (
    <section className="relative z-10 border-y hairline py-28 md:py-40" aria-label="What clients say">
      <div className="container-x">
        <p className="eyebrow">Kind words</p>
        <Reveal>
          <blockquote className="mt-10">
            <p className="em max-w-[22ch] text-[clamp(2.25rem,5.5vw,5.5rem)] leading-[1.02]">
              <span className="text-pink">&ldquo;</span>
              {lead.testimonialQuote}
              <span className="text-pink">&rdquo;</span>
            </p>
            <footer className="mt-8 text-lg">
              <strong>{lead.testimonialAuthor}</strong>
              <span className="text-muted"> — {lead.testimonialRole}</span>
            </footer>
          </blockquote>
        </Reveal>
        {rest.length > 0 && (
          <Reveal className="mt-20 grid gap-10 md:grid-cols-2" stagger={0.12}>
            {rest.map((c) => (
              <blockquote key={c.id} data-reveal className="border-t hairline pt-8">
                <p className="text-xl leading-relaxed sm:text-2xl">&ldquo;{c.testimonialQuote}&rdquo;</p>
                <footer className="mt-5">
                  <strong>{c.testimonialAuthor}</strong>
                  <span className="text-muted"> — {c.testimonialRole}</span>
                </footer>
              </blockquote>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  );
}
