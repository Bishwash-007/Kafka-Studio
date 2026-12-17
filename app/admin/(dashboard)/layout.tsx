import Link from "next/link";
import { Suspense } from "react";
import { Wordmark } from "@/components/brand/glyph";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { AdminNav, AdminNavFallback } from "@/components/admin/AdminNav";
import { signOutAction } from "@/lib/admin/actions";

export default function DashboardLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="min-h-dvh lg:pl-64">
      <aside className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:border-b-0 lg:border-r">
        <div className="flex h-full flex-col gap-4 p-4 lg:p-5">
          <div className="flex items-center justify-between">
            <Link href="/admin" className="text-2xl"><Wordmark /></Link>
            <span className="rounded-full bg-pink px-2 py-0.5 text-[0.7rem] font-bold uppercase tracking-wide text-ink">Admin</span>
          </div>
          <nav aria-label="Dashboard" className="lg:mt-4 lg:flex-1">
            <Suspense fallback={<AdminNavFallback />}>
              <AdminNav />
            </Suspense>
          </nav>
          <div className="hidden items-center justify-between gap-2 border-t border-line pt-4 lg:flex">
            <Link href="/" target="_blank" className="text-sm font-semibold underline decoration-pink decoration-2 underline-offset-4">View site ↗</Link>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <form action={signOutAction}>
                <button className="h-10 rounded-full border border-line px-3 text-sm font-semibold hover:border-pink">Sign out</button>
              </form>
            </div>
          </div>
        </div>
      </aside>
      <main className="px-6 py-8 lg:px-10 lg:py-10">
        {children}
      </main>
    </div>
  );
}
