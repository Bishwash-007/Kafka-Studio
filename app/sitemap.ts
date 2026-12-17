import type { MetadataRoute } from "next";
import { getOpenJobs, getPublishedPosts, getPublishedProjects, getServices } from "@/lib/data/public";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts, services, jobs] = await Promise.all([getPublishedProjects(), getPublishedPosts(), getServices(), getOpenJobs()]);
  const fixed = ["", "/work", "/services", "/about", "/clients", "/blog", "/careers", "/contact"].map((p) => ({ url: `${base}${p}` }));
  return [
    ...fixed,
    ...projects.map((r) => ({ url: `${base}/work/${r.project.slug}`, lastModified: r.project.updatedAt })),
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.updatedAt })),
    ...services.map((s) => ({ url: `${base}/services/${s.slug}`, lastModified: s.updatedAt })),
    ...jobs.map((j) => ({ url: `${base}/careers/${j.slug}`, lastModified: j.updatedAt })),
  ];
}
