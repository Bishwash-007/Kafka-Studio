import { AMark } from "@/components/brand/glyph";
import { ButtonLink } from "@/components/ui/Button";

export function NotFoundContent() {
  return (
    <section className="container-x relative z-10 flex min-h-[80dvh] flex-col justify-center pt-32">
      <AMark className="h-28 w-28 rotate-180 text-pink" title="" />
      <h1 className="mt-8 max-w-[14ch] text-giant font-extrabold">
        This page hasn&rsquo;t <span className="pink-em">transformed</span> yet.
      </h1>
      <p className="mt-6 max-w-[40ch] text-lg text-muted">It may have moved, or it never existed. Either way, there&rsquo;s plenty more to see.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/">Back home</ButtonLink>
        <ButtonLink href="/work" variant="ghost">See our work</ButtonLink>
      </div>
    </section>
  );
}
