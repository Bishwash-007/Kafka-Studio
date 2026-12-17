import Image from "next/image";
import { getTeam } from "@/lib/data/public";
import { mediaUrl } from "@/lib/media";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ButtonLink } from "@/components/ui/Button";

export function Initials({ name }: { name: string }) {
  const i = name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("");
  return <span className="font-display text-xl font-bold">{i}</span>;
}

export async function TeamTeaser() {
  const team = await getTeam();
  return (
    <section className="relative z-10 py-28 md:py-40">
      <div className="container-x grid items-end gap-12 md:grid-cols-2">
        <div>
          <p className="eyebrow">The studio</p>
          <SplitReveal className="mt-6 max-w-[14ch] text-huge font-bold">
            Small team. <span className="em">Senior hands.</span>
          </SplitReveal>
          <p className="mt-6 max-w-[40ch] text-lg text-muted">
            No account managers, no hand-offs to juniors. The people you meet are the people who design and build your product.
          </p>
          <div className="mt-8">
            <ButtonLink href="/about" variant="ghost">Meet us</ButtonLink>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          {team.slice(0, 6).map((m) => {
            const photo = mediaUrl(m.photoKey);
            return (
              <div key={m.id} title={`${m.name} — ${m.role}`} className="relative grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-surface ring-4 ring-bg sm:h-28 sm:w-28">
                {photo ? <Image src={photo} alt={m.name} fill sizes="112px" className="object-cover" /> : <Initials name={m.name} />}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
