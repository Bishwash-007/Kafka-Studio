"use client";
import { useRef, useState } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/** Cycles through words: letters of the old word scatter up, the new word's letters settle in. */
export function MorphWord({ words, className }: { words: string[]; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [i, setI] = useState(0);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      const split = SplitText.create(el, { type: "chars" });
      const tl = gsap.timeline({ onComplete: () => setI((n) => (n + 1) % words.length) });
      tl.from(split.chars, {
        yPercent: 80,
        rotate: () => gsap.utils.random(-25, 25),
        autoAlpha: 0,
        filter: "blur(8px)",
        stagger: 0.035,
        duration: 0.9,
      })
        .to({}, { duration: 1.6 })
        .to(split.chars, {
          yPercent: -60,
          rotate: () => gsap.utils.random(-25, 25),
          autoAlpha: 0,
          filter: "blur(8px)",
          stagger: 0.025,
          duration: 0.5,
          ease: "power3.in",
        });
      return () => split.revert();
    },
    { dependencies: [i], scope: ref, revertOnUpdate: true },
  );

  return (
    <span className="relative inline-block">
      <span ref={ref} key={i} className={className} aria-hidden>
        {words[i]}
      </span>
      <span className="sr-only">{words.join(", ")}</span>
    </span>
  );
}
