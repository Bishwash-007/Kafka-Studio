import "server-only";
import { headers } from "next/headers";
import { and, count, eq, gt } from "drizzle-orm";
import { db, schema as s } from "@/lib/db";

export async function clientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

/** Max `limit` rows from one IP in the last `minutes`, using the table's own ip/createdAt columns. */
export async function tooMany(table: typeof s.messages | typeof s.applications, ip: string, limit = 3, minutes = 10) {
  const since = new Date(Date.now() - minutes * 60_000);
  const [row] = await db
    .select({ n: count() })
    .from(table)
    .where(and(eq(table.ip, ip), gt(table.createdAt, since)));
  return (row?.n ?? 0) >= limit;
}
