"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const adminLinks = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/clients", label: "Clients" },
  { href: "/admin/posts", label: "Journal" },
  { href: "/admin/team", label: "Team" },
  { href: "/admin/jobs", label: "Careers" },
  { href: "/admin/applications", label: "Applications" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/faqs", label: "FAQs" },
];

function Links({ active }: { active: string | null }) {
  return (
    <ul className="flex gap-1 overflow-x-auto lg:flex-col">
      {adminLinks.map((l) => {
        const on = active !== null && (l.href === "/admin" ? active === "/admin" : active.startsWith(l.href));
        return (
          <li key={l.href}>
            <Link
              href={l.href}
              aria-current={on ? "page" : undefined}
              className={`flex h-10 items-center gap-3 whitespace-nowrap rounded-xl px-3 text-[0.95rem] font-medium transition-colors ${on ? "bg-fg text-bg" : "hover:bg-surface"}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${on ? "bg-pink" : "bg-transparent"}`} />
              {l.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function AdminNav() {
  return <Links active={usePathname()} />;
}

export function AdminNavFallback() {
  return <Links active={null} />;
}
