import { getFaqs } from "@/lib/data/public";
import { SplitReveal } from "@/components/motion/SplitReveal";

export async function Faq() {
  const faqs = await getFaqs();
  if (!faqs.length) return null;
  return (
    <section className="relative z-10 py-28 md:py-40">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Questions</p>
          <SplitReveal className="mt-6 max-w-[10ch] text-big font-bold">
            Fair <span className="em">questions.</span>
          </SplitReveal>
        </div>
        <div className="border-t hairline">
          {faqs.map((f) => (
            <details key={f.id} className="group border-b hairline">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 text-xl font-semibold sm:text-2xl [&::-webkit-details-marker]:hidden">
                {f.question}
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-current/25 text-xl transition-transform duration-500 ease-[var(--ease-out-expo)] group-open:rotate-45 group-open:border-pink group-open:bg-pink group-open:text-ink">
                  +
                </span>
              </summary>
              <p className="max-w-[60ch] pb-8 text-lg leading-relaxed text-muted">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
