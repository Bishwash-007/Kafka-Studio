import Link from "next/link";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { site } from "@/lib/site";

/** The "Got an idea?" call to action that closes the homepage. */
export function ClosingCta() {
  return (
    <section className="relative z-10 pb-12 pt-28 md:pt-40">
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
      </div>
    </section>
  );
}
