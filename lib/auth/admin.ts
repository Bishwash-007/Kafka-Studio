import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "./server";

export function isAdminEmail(email: string | null | undefined) {
  const allowed = (process.env.ADMIN_EMAIL ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return !!email && allowed.includes(email.toLowerCase());
}

/**
 * Returns the signed-in admin or redirects. Call in every admin page, data component and action.
 * Cached per request, so several streamed sections of one page share a single session check.
 */
export const requireAdmin = cache(async () => {
  // Mark the render as request-time first, so prerendering stops here instead of
  // inside Neon Auth (which logs the aborted cookie read as an error).
  await connection();
  const { data } = await auth.getSession();
  const user = data?.user;
  if (!user) redirect("/admin/login");
  if (!isAdminEmail(user.email)) redirect("/admin/login?error=forbidden");
  return user;
});
