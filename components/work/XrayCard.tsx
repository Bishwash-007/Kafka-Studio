"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ProjectArt } from "./ProjectArt";

export type CardProject = {
  slug: string;
  title: string;
  summary: string;
  services: string[];
  year: number | null;
  cover: string | null;
  before: string | null;
  accent: string | null;
  client: string | null;
};

/**
 * Project card with the "x-ray" lens: hovering reveals the wireframe / before-state
 * underneath the finished work through a circle that follows the cursor.
 */
export function XrayCard({ p, className = "", sizes = "(min-width: 768px) 50vw, 100vw" }: { p: CardProject; className?: string; sizes?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const setters = useRef<{ x: (v: number) => void; y: (v: number) => void; r: (v: number) => void } | null>(null);

  useGSAP(() => {
    if (!lens.current) return;
    const o = { x: 0, y: 0, r: 0 };
    const render = () => {
      lens.current!.style.clipPath = `circle(${o.r}px at ${o.x}px ${o.y}px)`;
    };
    setters.current = {
      x: gsap.quickTo(o, "x", { duration: 0.5, ease: "power3", onUpdate: render }),
      y: gsap.quickTo(o, "y", { duration: 0.5, ease: "power3", onUpdate: render }),
      r: gsap.quickTo(o, "r", { duration: 0.7, ease: "expo.out", onUpdate: render }),
    };
    render();
  });

  function move(e: React.PointerEvent) {
    const b = frame.current!.getBoundingClientRect();
    setters.current?.x(e.clientX - b.left);
    setters.current?.y(e.clientY - b.top);
  }

  return (
    <Link href={`/work/${p.slug}`} className={`group block ${className}`}>
      <div
        ref={frame}
        onPointerEnter={(e) => {
          move(e);
          setters.current?.r(e.pointerType === "mouse" ? 110 : 0);
        }}
        onPointerMove={move}
        onPointerLeave={() => setters.current?.r(0)}
        className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] sm:aspect-[5/6]"
      >
        {p.cover ? (
          <Image src={p.cover} alt={p.title} fill sizes={sizes} className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" />
        ) : (
          <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]">
            <ProjectArt title={p.title} accent={p.accent} seed={p.slug} />
          </div>
        )}

        {/* The x-ray layer */}
        <div ref={lens} aria-hidden className="pointer-events-none absolute inset-0" style={{ clipPath: "circle(0px at 0 0)" }}>
          {p.before ? (
            <Image src={p.before} alt="" fill sizes={sizes} className="object-cover" />
          ) : (
            <div className="wireframe absolute inset-0">
              <div className="absolute inset-[8%] flex flex-col gap-3 opacity-80">
                <div className="h-6 w-1/3 rounded-full border-2 border-dashed border-pink" />
                <div className="h-1/3 rounded-2xl border-2 border-dashed border-pink" />
                <div className="grid flex-1 grid-cols-3 gap-3">
                  <div className="rounded-xl border-2 border-dashed border-pink" />
                  <div className="rounded-xl border-2 border-dashed border-pink" />
                  <div className="rounded-xl border-2 border-dashed border-pink" />
                </div>
              </div>
            </div>
          )}
          <span className="absolute bottom-4 right-4 rounded-full bg-pink px-3 py-1 text-xs font-semibold text-ink">before</span>
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="text-2xl font-bold sm:text-3xl">{p.title}</h3>
          <p className="mt-2 max-w-[44ch] opacity-70">{p.summary}</p>
        </div>
        <p className="shrink-0 pt-1 text-right text-sm opacity-60">
          {p.services.join(" · ")}
          {p.year ? <><br />{p.year}</> : null}
        </p>
      </div>
    </Link>
  );
}
