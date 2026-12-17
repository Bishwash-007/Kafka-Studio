"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/brand/glyph";
import { ThemeToggle } from "./ThemeToggle";
import { MenuOverlay } from "./MenuOverlay";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 200 && y > last.current);
      last.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-[var(--ease-out-expo)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="container-x flex items-center justify-between gap-4 py-4">
          <Link
            href="/"
            className={`relative z-[60] rounded-full px-3 py-1.5 text-[1.7rem] leading-none transition-colors ${
              open ? "text-bg" : scrolled ? "bg-bg/75 backdrop-blur-md" : ""
            }`}
            aria-label="Kafka Studio — home"
          >
            <Wordmark />
          </Link>

          <p className={`hidden text-sm text-muted lg:block ${open ? "invisible" : ""}`}>
            Digital studio for websites, apps &amp; systems
          </p>

          <div className="relative z-[60] flex items-center gap-2">
            <ThemeToggle className={`${open ? "text-bg" : "bg-bg/75 backdrop-blur-md"}`} />
            <Link
              href="/contact"
              className={`hidden h-10 items-center rounded-full bg-pink px-5 text-sm font-semibold text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] hover:scale-[1.04] sm:inline-flex ${
                open ? "invisible" : ""
              }`}
            >
              Start a project
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              className={`group inline-flex h-10 items-center gap-2.5 rounded-full px-5 text-sm font-semibold transition-colors ${
                open ? "bg-bg text-fg" : "bg-fg text-bg"
              }`}
            >
              <span className="relative block h-2.5 w-4" aria-hidden>
                <span className={`absolute left-0 h-[2px] w-full bg-current transition-all duration-500 ease-[var(--ease-out-expo)] ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-[2px] w-full bg-current transition-all duration-500 ease-[var(--ease-out-expo)] ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"}`} />
              </span>
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>
      <MenuOverlay open={open} onClose={() => setOpen(false)} />
    </>
  );
}
