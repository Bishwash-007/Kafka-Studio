"use client";
import { useTransition } from "react";

/** Asks before running a destructive server action. */
export function ConfirmButton({ action, label = "Delete", confirm = "Delete this permanently?" }: { action: () => Promise<void>; label?: string; confirm?: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => window.confirm(confirm) && start(() => action())}
      className="h-10 rounded-full border border-line px-4 text-sm font-semibold transition-colors hover:border-pink hover:text-accent-text disabled:opacity-50"
    >
      {pending ? "Deleting…" : label}
    </button>
  );
}
