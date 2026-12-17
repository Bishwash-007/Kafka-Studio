import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";

/** The four stages, each word drawn in a later stage of its own metamorphosis. */
const stages = [
  {
    word: "Think",
    style: "text-transparent [-webkit-text-stroke:1.5px_var(--fg)]",
    body: "We start with your goals, your users and the messy reality. Workshops, research and honest questions until we know what's worth building.",
  },
  {
    word: "Shape",
    style:
      "text-transparent bg-clip-text [background-image:linear-gradient(var(--pink)_1.5px,transparent_1.5px),linear-gradient(90deg,var(--pink)_1.5px,transparent_1.5px)] [background-size:14px_14px] [-webkit-text-stroke:1px_var(--pink)]",
    body: "Flows, wireframes and prototypes you can click. We design the real thing with real content and show you every week.",
  },
  {
    word: "Ship",
    style: "text-fg",
    body: "Senior engineers build it properly: typed, tested, accessible and fast. Launch is a calm day, not a crisis.",
  },
  {
    word: "Grow",
    style: "pink-em !text-pink",
    body: "After launch we measure, learn and keep improving, or hand everything over cleanly to your team. Your call.",
  },
];

export function Process() {
  return (
    <section id="process" className="relative z-10 py-28 md:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">How we work</p>
          <SplitReveal className="mt-6 max-w-[12ch] text-big font-bold">
            Four stages. <span className="em">One metamorphosis.</span>
          </SplitReveal>
          <p className="mt-6 max-w-[36ch] text-lg text-muted">
            Watch each word change as you read. That&rsquo;s roughly what happens to your idea.
          </p>
        </div>

        <Reveal className="flex flex-col" stagger={0.15}>
          {stages.map((s) => (
            <article key={s.word} data-reveal className="border-t hairline py-10 first:border-t-0 first:pt-0">
              <h3 className={`font-display text-[clamp(4rem,11vw,10rem)] font-extrabold leading-[0.85] tracking-[-0.06em] ${s.style}`}>
                {s.word}
              </h3>
              <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-muted">{s.body}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
