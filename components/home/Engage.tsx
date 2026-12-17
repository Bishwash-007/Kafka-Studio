import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";

const models = [
  {
    name: "Project",
    em: "fixed scope",
    pitch: "A clear brief, a fixed price and a launch date. Best for new websites, MVPs and well-defined systems.",
    points: ["Discovery & scoping", "Design + build sprints", "Weekly demos", "Launch & handover"],
    tone: "bg-surface",
  },
  {
    name: "Studio",
    em: "monthly",
    pitch: "A senior design and engineering team on tap. Best for products that keep evolving after launch.",
    points: ["Dedicated team", "Flexible priorities", "Continuous releases", "Cancel anytime"],
    tone: "bg-pink text-ink",
  },
];

export function Engage() {
  return (
    <section className="relative z-10 py-28 md:py-40">
      <div className="container-x">
        <p className="eyebrow">Working together</p>
        <SplitReveal className="mt-6 max-w-[16ch] text-huge font-bold">
          Two ways in. <span className="em">No surprises.</span>
        </SplitReveal>
        <Reveal className="mt-16 grid gap-6 md:grid-cols-2" stagger={0.15}>
          {models.map((m) => (
            <div key={m.name} data-reveal className={`flex flex-col justify-between rounded-[2rem] p-8 sm:p-12 ${m.tone}`}>
              <div>
                <h3 className="text-big font-bold">
                  {m.name} <span className="em text-[0.8em] opacity-70">— {m.em}</span>
                </h3>
                <p className="mt-5 max-w-[40ch] text-lg opacity-80">{m.pitch}</p>
              </div>
              <ul className="mt-12 grid grid-cols-2 gap-3 text-base font-medium">
                {m.points.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
        <div className="mt-10">
          <ButtonLink href="/contact" variant="solid">Get a quote</ButtonLink>
        </div>
      </div>
    </section>
  );
}
