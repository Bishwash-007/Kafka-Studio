import "server-only";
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

/** Returns the signed-in admin or redirects. Call at the top of every admin page and action. */
export async function requireAdmin() {
  // Mark the render as request-time first, so prerendering stops here instead of
  // inside Neon Auth (which logs the aborted cookie read as an error).
  await connection();
  const { data } = await auth.getSession();
  const user = data?.user;
  if (!user) redirect("/admin/login");
  if (!isAdminEmail(user.email)) redirect("/admin/login?error=forbidden");
  return user;
}
