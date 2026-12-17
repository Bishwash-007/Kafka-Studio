"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/lib/site";
import { getLenis } from "./SmoothScroll";

export function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [hint, setHint] = useState<string | null>(null);

  useGSAP(
    () => {
      tl.current = gsap
        .timeline({ paused: true })
        .set(root.current, { visibility: "visible" })
        .fromTo(
          root.current,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" },
        )
        .from("[data-menu-link]", { yPercent: 110, rotate: 4, stagger: 0.05, duration: 1 }, "-=0.45")
        .from("[data-menu-fade]", { autoAlpha: 0, y: 16, stagger: 0.06, duration: 0.8 }, "-=0.8");
    },
    { scope: root },
  );

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    if (open) {
      t.timeScale(1).play();
      getLenis()?.stop();
    } else {
      t.timeScale(1.6).reverse();
      getLenis()?.start();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    root.current?.querySelector<HTMLAnchorElement>("a")?.focus({ preventScroll: true });
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div
      ref={root}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open}
      className="invisible fixed inset-0 z-40 overflow-y-auto bg-fg text-bg"
      data-lenis-prevent
    >
      <div className="container-x flex min-h-dvh flex-col justify-between pb-8 pt-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto]">
          <nav aria-label="Primary">
            <ul className="flex flex-col">
              {site.nav.map((item) => (
                <li key={item.href} className="overflow-hidden">
                  <Link
                    href={item.href}
                    onClick={onClose}
                    data-menu-link
                    onMouseEnter={() => setHint(item.hint)}
                    onMouseLeave={() => setHint(null)}
                    onFocus={() => setHint(item.hint)}
                    className="group relative block py-1 font-display text-[clamp(2.5rem,min(8vw,9.5vh),7.5rem)] font-bold leading-[0.95] tracking-[-0.05em]"
                  >
                    <span className="relative inline-block overflow-hidden align-bottom">
                      <span className="block transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-full group-focus-visible:-translate-y-full">
                        {item.label}
                      </span>
                      <span
                        aria-hidden
                        className="em absolute inset-0 block translate-y-full text-pink transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-focus-visible:translate-y-0"
                      >
                        {item.label}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div data-menu-fade className="hidden max-w-xs self-end lg:block">
            <p className="em text-4xl leading-tight text-pink transition-opacity duration-300" aria-live="polite">
              {hint ?? "Ideas, in metamorphosis."}
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-6 border-t border-bg/20 pt-6 text-sm sm:grid-cols-3">
          <div data-menu-fade>
            <p className="opacity-60">Say hello</p>
            <a href={`mailto:${site.email}`} className="link-underline text-lg font-semibold">
              {site.email}
            </a>
          </div>
          <div data-menu-fade>
            <p className="opacity-60">Elsewhere</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-lg font-semibold">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="link-underline">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div data-menu-fade className="sm:text-right">
            <p className="opacity-60">Got an idea?</p>
            <Link href="/contact" onClick={onClose} className="link-underline text-lg font-semibold">
              Start a project →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
