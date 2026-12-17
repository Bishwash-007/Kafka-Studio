import "server-only";
import { asc, count, desc, eq, getTableColumns } from "drizzle-orm";
import type { PgTable } from "drizzle-orm/pg-core";
import { db, schema as s } from "@/lib/db";
import type { Resource } from "./resources";

type Cols = Record<string, never>;

/** One page of a resource's rows plus the total, fetched together. */
export async function listPage(res: Resource, page: number, size: number) {
  const table = res.table as unknown as PgTable;
  const cols = getTableColumns(table) as unknown as Cols;
  const col = cols[res.order];
  const [rows, [{ n }]] = await Promise.all([
    db.select().from(table).orderBy(res.orderDir === "desc" ? desc(col) : asc(col), asc(cols.id)).limit(size).offset((page - 1) * size),
    db.select({ n: count() }).from(table),
  ]);
  return { rows: rows as Record<string, unknown>[], total: n };
}

export async function getRow(res: Resource, id: string) {
  const table = res.table as unknown as PgTable;
  const cols = getTableColumns(table) as unknown as Cols;
  const [row] = (await db.select().from(table).where(eq(cols.id, id)).limit(1)) as Record<string, unknown>[];
  return row ?? null;
}

export async function clientOptions() {
  return db.select({ id: s.clients.id, name: s.clients.name }).from(s.clients).orderBy(asc(s.clients.name));
}

export async function overviewStats() {
  const [[newMsgs], [projects], [posts], [apps], recent, drafts] = await Promise.all([
    db.select({ n: count() }).from(s.messages).where(eq(s.messages.status, "new")),
    db.select({ n: count() }).from(s.projects),
    db.select({ n: count() }).from(s.posts),
    db.select({ n: count() }).from(s.applications).where(eq(s.applications.status, "new")),
    db.select().from(s.messages).orderBy(desc(s.messages.createdAt)).limit(6),
    db.select({ id: s.posts.id, title: s.posts.title }).from(s.posts).where(eq(s.posts.status, "draft")).limit(5),
  ]);
  return { newMsgs: newMsgs.n, projects: projects.n, posts: posts.n, newApps: apps.n, recent, drafts };
}
