import type { Client, Project } from "@/lib/db/schema";
import { mediaUrl } from "@/lib/media";
import type { CardProject } from "@/components/work/XrayCard";

export function toCard(r: { project: Project; client: Client | null }): CardProject {
  return {
    slug: r.project.slug,
    title: r.project.title,
    summary: r.project.summary,
    services: r.project.services,
    year: r.project.year,
    cover: mediaUrl(r.project.coverKey),
    before: mediaUrl(r.project.beforeKey),
    accent: r.project.accent,
    client: r.client?.name ?? null,
  };
}
