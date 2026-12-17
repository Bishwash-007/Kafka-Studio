"use client";
import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/** Headline whose lines rise out of a mask when scrolled into view (or immediately with `immediate`). */
export function SplitReveal({
  as: Tag = "h2",
  children,
  className,
  immediate = false,
  delay = 0,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  immediate?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;
      const split = SplitText.create(ref.current, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.lines, {
            yPercent: 110,
            rotate: 2,
            duration: 1.2,
            stagger: 0.08,
            delay,
            ...(immediate
              ? {}
              : { scrollTrigger: { trigger: ref.current, start: "top 88%", once: true } }),
          });
        },
      });
      return () => split.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
