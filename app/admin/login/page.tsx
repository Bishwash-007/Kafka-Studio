import type { Metadata } from "next";
import { Suspense } from "react";
import { AMark, Wordmark } from "@/components/brand/glyph";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

async function Form({ searchParams }: { searchParams: PageProps<"/admin/login">["searchParams"] }) {
  const sp = await searchParams;
  return <LoginForm forbidden={sp.error === "forbidden"} />;
}

export default function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-pink text-ink lg:block">
        <AMark className="absolute -bottom-[12%] -left-[8%] h-[110%] w-[110%] text-ink" title="" />
        <p className="absolute left-10 top-10 text-3xl"><Wordmark className="[&_svg]:text-ink" /></p>
      </div>
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <h1 className="text-5xl font-bold tracking-[-0.04em]">Welcome <span className="em">back.</span></h1>
          <p className="mb-8 mt-3 text-muted">Sign in to manage Kafka Studio.</p>
          <Suspense fallback={null}>
            <Form searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
