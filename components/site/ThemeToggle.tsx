"use client";
import { flushSync } from "react-dom";
import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => obs.disconnect();
}
const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light" as Theme);
  const next: Theme = theme === "dark" ? "light" : "dark";

  function apply(t: Theme) {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("kafka-theme", t); } catch {}
  }

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) return apply(next);
    const { clientX: x, clientY: y } = e;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = document.startViewTransition(() => flushSync(() => apply(next)));
    vt.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(0.76, 0, 0.24, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      className={`group relative grid h-10 w-10 place-items-center rounded-full border border-current/25 transition-colors hover:border-pink ${className}`}
    >
      <span className="relative block h-4 w-4 overflow-hidden rounded-full border-[1.5px] border-current">
        <span className="absolute inset-y-0 right-0 w-1/2 bg-current transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-x-1/2" />
      </span>
    </button>
  );
}
