import Link from "next/link";
import { AMark } from "@/components/brand/glyph";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer id="site-footer" className="relative z-10 overflow-hidden bg-bg pt-16">
      <div className="container-x">
        <div className="grid gap-10 border-t hairline pt-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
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
