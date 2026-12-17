import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { and, asc, desc, eq } from "drizzle-orm";
import { db, schema as s } from "@/lib/db";

import { TAGS } from "./tags";
export { TAGS };

export async function getPublishedProjects() {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.projects, TAGS.clients);
  return db
    .select({ project: s.projects, client: s.clients })
    .from(s.projects)
    .leftJoin(s.clients, eq(s.projects.clientId, s.clients.id))
    .where(eq(s.projects.status, "published"))
    .orderBy(asc(s.projects.sortOrder), desc(s.projects.year));
}

export async function getFeaturedProjects() {
  const all = await getPublishedProjects();
  const featured = all.filter((r) => r.project.featured);
  return (featured.length ? featured : all).slice(0, 4);
}

export async function getProjectBySlug(slug: string) {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.projects, `project:${slug}`);
  const rows = await db
    .select({ project: s.projects, client: s.clients })
    .from(s.projects)
    .leftJoin(s.clients, eq(s.projects.clientId, s.clients.id))
    .where(and(eq(s.projects.slug, slug), eq(s.projects.status, "published")))
    .limit(1);
  return rows[0] ?? null;
}

export async function getClients() {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.clients);
  return db.select().from(s.clients).orderBy(asc(s.clients.sortOrder), asc(s.clients.name));
}

export async function getPublishedPosts() {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.posts);
  return db
    .select()
    .from(s.posts)
    .where(eq(s.posts.status, "published"))
    .orderBy(desc(s.posts.publishedAt));
}

export async function getPostBySlug(slug: string) {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.posts, `post:${slug}`);
  const rows = await db
    .select()
    .from(s.posts)
    .where(and(eq(s.posts.slug, slug), eq(s.posts.status, "published")))
    .limit(1);
  return rows[0] ?? null;
}

export async function getTeam() {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.team);
  return db.select().from(s.teamMembers).orderBy(asc(s.teamMembers.sortOrder));
}

export async function getOpenJobs() {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.jobs);
  return db.select().from(s.jobs).where(eq(s.jobs.open, true)).orderBy(desc(s.jobs.createdAt));
}

export async function getJobBySlug(slug: string) {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.jobs, `job:${slug}`);
  const rows = await db.select().from(s.jobs).where(eq(s.jobs.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getServices() {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.services);
  return db.select().from(s.services).orderBy(asc(s.services.sortOrder));
}

export async function getServiceBySlug(slug: string) {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.services, `service:${slug}`);
  const rows = await db.select().from(s.services).where(eq(s.services.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getFaqs() {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.faqs);
  return db.select().from(s.faqs).orderBy(asc(s.faqs.sortOrder));
}
