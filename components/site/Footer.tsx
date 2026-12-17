import Link from "next/link";
import { AMark } from "@/components/brand/glyph";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer id="site-footer" className="relative z-10 overflow-hidden bg-bg pt-28">
      <div className="container-x">
        <p className="eyebrow">Got an idea?</p>
        <SplitReveal as="h2" className="mt-6 max-w-[14ch] text-giant font-bold">
          Let&rsquo;s give it a <span className="pink-em">metamorphosis.</span>
        </SplitReveal>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-4 rounded-full bg-pink py-3 pl-7 pr-3 text-lg font-semibold text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] hover:scale-[1.03]"
          >
            Start a project
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-pink transition-transform duration-500 group-hover:rotate-[-45deg]">
              →
            </span>
          </Link>
          <a href={`mailto:${site.email}`} className="link-underline text-lg font-semibold">
            {site.email}
          </a>
        </div>

        <div className="mt-24 grid gap-10 border-t hairline pt-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-muted">Studio</p>
            <p className="mt-2 max-w-[28ch] text-base">
              A digital studio turning ideas into websites, apps and systems. Remote-first, working worldwide.
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="text-muted">Explore</p>
            <ul className="mt-2 grid grid-cols-2 gap-1 text-base">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-underline">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-muted">Elsewhere</p>
            <ul className="mt-2 space-y-1 text-base">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="link-underline">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:text-right">
            <p className="text-muted">Made with care</p>
            <p className="mt-2 text-base">© Kafka Studio. All rights reserved.</p>
          </div>
        </div>
      </div>

      {/* Giant wordmark: "kafk" + the pink A + "studio", one line sized to fill the width */}
      <div className="container-x mt-10 select-none [container-type:inline-size]" aria-hidden>
        <div className="flex items-end font-display text-[18.3cqw] font-extrabold leading-[0.74] tracking-[-0.03em]">
          <span>kafk</span>
          <AMark className="mb-[0.02em] ml-[0.01em] h-[0.7em] w-[0.7em] shrink-0 text-pink" title="" />
          <span>studio</span>
        </div>
      </div>
    </footer>
  );
}
