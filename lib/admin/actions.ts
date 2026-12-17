"use server";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { updateTag } from "next/cache";
import { eq, getTableColumns, sql } from "drizzle-orm";
import type { PgTable } from "drizzle-orm/pg-core";
import { db, schema as s } from "@/lib/db";
import { requireAdmin, isAdminEmail } from "@/lib/auth/admin";
import { auth } from "@/lib/auth/server";
import { getResource } from "./resources";
import { IMAGE_TYPES, MAX_IMAGE_BYTES, PUBLIC_PREFIX, deleteObject, makeKey, presignUpload } from "@/lib/storage";
import { TAGS } from "@/lib/data/tags";

export type SaveResult = { ok: true; id: string } | { ok: false; error: string; field?: string };

const slugify = (v: string) =>
  v.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

// ---------- content CRUD ----------

export async function saveResource(key: string, id: string | null, values: Record<string, unknown>): Promise<SaveResult> {
  await requireAdmin();
  const res = getResource(key);
  if (!res) return { ok: false, error: "Unknown content type." };
  const table = res.table as unknown as PgTable;
  const cols = getTableColumns(table) as Record<string, { notNull: boolean }>;

  const row: Record<string, unknown> = {};
  for (const f of res.fields) {
    const raw = values[f.name];
    const nullable = !cols[f.name]?.notNull;
    let v: unknown;
    switch (f.type) {
      case "number": {
        const n = raw === "" || raw == null ? null : Number.parseInt(String(raw), 10);
        v = n == null || Number.isNaN(n) ? (nullable ? null : 0) : n;
        break;
      }
      case "boolean": v = Boolean(raw); break;
      case "list":
        v = (Array.isArray(raw) ? raw : String(raw ?? "").split(",")).map((x) => String(x).trim()).filter(Boolean);
        break;
      case "images": v = Array.isArray(raw) ? raw.filter((x) => typeof x === "string" && x) : []; break;
      case "status": v = raw === "published" ? "published" : "draft"; break;
      case "date": v = raw ? new Date(String(raw)) : null; break;
      case "slug": v = slugify(String(raw || values[f.from ?? ""] || "")); break;
      case "url": {
        const u = String(raw ?? "").trim();
        if (u && !/^https?:\/\//i.test(u)) return { ok: false, error: "URLs must start with http:// or https://", field: f.name };
        v = u || null;
        break;
      }
      default: {
        const str = String(raw ?? "").trim();
        v = str === "" && nullable ? null : str;
      }
    }
    if (f.required && (v === null || v === "")) return { ok: false, error: `${f.label} is required.`, field: f.name };
    row[f.name] = v;
  }
  if (key === "posts" && row.status === "published" && !row.publishedAt) row.publishedAt = new Date();

  try {
    let savedId = id;
    if (id) {
      await db.update(table).set(row).where(eq((cols as unknown as Record<string, never>).id, id));
    } else {
      const [ins] = (await db.insert(table).values(row).returning()) as { id: string }[];
      savedId = ins.id;
    }
    updateTag(res.tag);
    if (key === "clients") updateTag(TAGS.projects);
    return { ok: true, id: savedId! };
  } catch (e) {
    const code = (e as { cause?: { code?: string }; code?: string }).cause?.code ?? (e as { code?: string }).code;
    if (code === "23505") return { ok: false, error: "That slug is already used. Pick another.", field: "slug" };
    console.error("[admin] save failed", e);
    return { ok: false, error: "Couldn't save. Please try again." };
  }
}

export async function deleteResource(key: string, id: string) {
  await requireAdmin();
  const res = getResource(key);
  if (!res) return;
  const table = res.table as unknown as PgTable;
  const cols = getTableColumns(table) as unknown as Record<string, never>;
  const [row] = (await db.delete(table).where(eq(cols.id, id)).returning()) as Record<string, unknown>[];
  updateTag(res.tag);
  if (key === "clients") updateTag(TAGS.projects);
  // Best-effort cleanup of uploaded images owned by this row.
  if (row) {
    const keys = res.fields.flatMap((f) =>
      f.type === "image" ? [row[f.name]] : f.type === "images" ? ((row[f.name] as string[]) ?? []) : [],
    );
    await Promise.allSettled(keys.filter((k): k is string => typeof k === "string" && k.startsWith(PUBLIC_PREFIX)).map(deleteObject));
  }
  redirect(`/admin/${key}`);
}

// ---------- uploads ----------

export async function getImageUploadUrl(type: string, size: number) {
  await requireAdmin();
  if (!IMAGE_TYPES.includes(type)) return { ok: false as const, error: "Use JPG, PNG, WebP, AVIF, GIF or SVG." };
  if (size > MAX_IMAGE_BYTES) return { ok: false as const, error: "Images must be under 10 MB." };
  const key = makeKey(PUBLIC_PREFIX, "uploads", type);
  return { ok: true as const, key, url: await presignUpload(key, type) };
}

// ---------- inbox ----------

export async function setMessageStatus(id: string, status: "new" | "read" | "replied" | "archived") {
  await requireAdmin();
  await db.update(s.messages).set({ status }).where(eq(s.messages.id, id));
}

export async function deleteMessage(id: string) {
  await requireAdmin();
  await db.delete(s.messages).where(eq(s.messages.id, id));
  redirect("/admin/messages");
}

export async function setApplicationStatus(id: string, status: "new" | "reviewing" | "interview" | "rejected" | "hired") {
  await requireAdmin();
  await db.update(s.applications).set({ status }).where(eq(s.applications.id, id));
}

export async function deleteApplication(id: string) {
  await requireAdmin();
  const [row] = await db.delete(s.applications).where(eq(s.applications.id, id)).returning();
  if (row?.resumeKey) await deleteObject(row.resumeKey).catch(() => {});
  redirect("/admin/applications");
}

// ---------- auth ----------

// Neon Auth checks the browser's exact Origin (scheme + host) against its trusted domains.
// The SDK reports a refusal as 403 "Invalid origin" (code INVALID_ORIGIN or feature_not_supported).
async function isOriginError(error: { status?: number; code?: string; message?: string }) {
  const hit = error.code === "INVALID_ORIGIN" || /invalid origin/i.test(error.message ?? "");
  if (hit) console.error(`[admin] Neon Auth refused origin "${await requestOrigin()}". Add it to trusted domains in Neon Auth.`, error);
  return hit;
}

async function requestOrigin() {
  const h = await headers();
  return h.get("origin") || h.get("referer")?.split("/").slice(0, 3).join("/") || "(none)";
}

async function originMessage() {
  return `Neon Auth doesn't trust this address yet: ${await requestOrigin()}. Add exactly that under trusted domains in the Neon console, then try again.`;
}

export type AuthState = { error?: string } | undefined;

export async function signInAction(_: AuthState, form: FormData): Promise<AuthState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const mode = form.get("mode") === "setup" ? "setup" : "signin";
  if (!isAdminEmail(email)) return { error: "This email isn't allowed into the dashboard." };

  if (mode === "setup") {
    if (password.length < 10) return { error: "Use at least 10 characters for your password." };
    // One-time setup: refuse if an account for this email already exists.
    const existing = await db.execute(sql`select 1 from neon_auth."user" where lower(email) = ${email} limit 1`);
    if (existing.rows.length) return { error: "The admin account already exists. Sign in instead." };
    const { error } = await auth.signUp.email({ email, password, name: "Admin" });
    if (error) {
      console.error("[admin] setup failed", error);
      if (await isOriginError(error)) return { error: await originMessage() };
      return { error: error.message ?? "Couldn't create the account." };
    }
  } else {
    const { error } = await auth.signIn.email({ email, password });
    if (error) {
      // Only a bad email/password should read as one; anything else is setup, so say so and log it.
      if (await isOriginError(error)) return { error: await originMessage() };
      if (error.status === 401 || error.code === "INVALID_EMAIL_OR_PASSWORD") return { error: "Wrong email or password." };
      console.error("[admin] sign-in failed", error);
      return { error: "Couldn't sign in right now. Check the server logs." };
    }
  }
  redirect("/admin");
}

export async function signOutAction() {
  await auth.signOut();
  redirect("/admin/login");
}
