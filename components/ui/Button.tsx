import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "pink" | "solid" | "ghost";

const styles: Record<Variant, string> = {
  pink: "bg-pink text-ink",
  solid: "bg-fg text-bg",
  ghost: "border border-current/30 hover:border-pink",
};

const base =
  "group relative inline-flex h-12 items-center justify-center gap-3 overflow-hidden rounded-full px-7 text-[0.95rem] font-semibold transition-transform duration-500 ease-[var(--ease-out-expo)] hover:scale-[1.03] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

function Inner({ children }: { children: ReactNode }) {
  return (
    <>
      <span className="relative">{children}</span>
      <span
        aria-hidden
        className="relative grid h-6 w-6 place-items-center rounded-full bg-current/10 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-[-45deg]"
      >
        →
      </span>
    </>
  );
}

export function ButtonLink({
  variant = "pink",
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link {...props} className={`${base} ${styles[variant]} ${className}`}>
      <Inner>{children}</Inner>
    </Link>
  );
}

export function Button({
  variant = "pink",
  className = "",
  children,
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button {...props} className={`${base} ${styles[variant]} ${className}`}>
      <Inner>{children}</Inner>
    </button>
  );
}
