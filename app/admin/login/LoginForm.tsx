"use client";
import { useActionState, useState } from "react";
import { signInAction, type AuthState } from "@/lib/admin/actions";
import { inputCls } from "@/components/ui/form";

export function LoginForm({ forbidden }: { forbidden: boolean }) {
  const [mode, setMode] = useState<"signin" | "setup">("signin");
  const [state, action, pending] = useActionState<AuthState, FormData>(signInAction, undefined);
  const error = state?.error ?? (forbidden ? "That account doesn't have dashboard access." : null);

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="mode" value={mode} />
      <label className="block">
        <span className="mb-2 block text-sm font-semibold">Email</span>
        <input name="email" type="email" autoComplete="email" required className={inputCls} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-semibold">{mode === "setup" ? "Choose a password" : "Password"}</span>
        <input name="password" type="password" autoComplete={mode === "setup" ? "new-password" : "current-password"} required minLength={mode === "setup" ? 10 : undefined} className={inputCls} />
      </label>
      {error && <p role="alert" className="rounded-2xl border border-pink px-4 py-3 text-sm font-medium">{error}</p>}
      <button disabled={pending} className="h-12 w-full rounded-full bg-pink font-semibold text-ink transition-transform hover:scale-[1.02] disabled:opacity-60">
        {pending ? "One moment…" : mode === "setup" ? "Create admin account" : "Sign in"}
      </button>
      <button type="button" onClick={() => setMode(mode === "setup" ? "signin" : "setup")} className="w-full text-center text-sm text-muted underline decoration-pink decoration-2 underline-offset-4">
        {mode === "setup" ? "I already have an account" : "First time here? Set up the admin account"}
      </button>
    </form>
  );
}
