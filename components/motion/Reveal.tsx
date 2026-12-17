"use client";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/** Fades + lifts direct children marked [data-reveal] (or the wrapper itself) into view. */
export function Reveal({
  children,
  className,
  stagger = 0.08,
  y = 40,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;
      const items = ref.current.querySelectorAll("[data-reveal]");
      const targets = items.length ? items : [ref.current];
      gsap.from(targets, {
        autoAlpha: 0,
        y,
        duration: 1.2,
        stagger,
        scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
      });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
