/**
 * Config-driven admin: every editable content type is described once here.
 * The list page, the edit form and the save action all read from this.
 */
import { schema as s } from "@/lib/db/schema-export";
import { TAGS } from "@/lib/data/tags";

export type FieldType =
  | "text" | "textarea" | "markdown" | "slug" | "number" | "boolean"
  | "list" | "image" | "images" | "status" | "client" | "date" | "url" | "color";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  hint?: string;
  from?: string; // slug source field
  wide?: boolean;
};

export type Resource = {
  key: string;
  label: string;
  singular: string;
  table: (typeof s)[keyof typeof s];
  tag: string;
  fields: Field[];
  columns: { name: string; label: string }[];
  order: string; // column to sort by in admin lists
  orderDir?: "asc" | "desc";
  publicPath?: (row: Record<string, unknown>) => string | null;
  sortable?: boolean;
};

export const resources: Record<string, Resource> = {
  projects: {
    key: "projects", label: "Projects", singular: "project", table: s.projects, tag: TAGS.projects,
    order: "sortOrder", sortable: true,
    columns: [{ name: "title", label: "Title" }, { name: "status", label: "Status" }, { name: "year", label: "Year" }, { name: "featured", label: "Featured" }],
    publicPath: (r) => (r.status === "published" ? `/work/${r.slug}` : null),
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Slug", type: "slug", from: "title", required: true },
      { name: "status", label: "Status", type: "status" },
      { name: "featured", label: "Featured on home page", type: "boolean" },
      { name: "clientId", label: "Client", type: "client" },
      { name: "year", label: "Year", type: "number" },
      { name: "services", label: "Services", type: "list", hint: "Comma separated, e.g. Websites, Apps" },
      { name: "liveUrl", label: "Live URL", type: "url" },
      { name: "accent", label: "Placeholder art colour", type: "color", hint: "Used when there is no cover image" },
      { name: "sortOrder", label: "Sort order", type: "number", hint: "Lower shows first" },
      { name: "summary", label: "Summary", type: "textarea", wide: true },
      { name: "coverKey", label: "Cover image (finished work)", type: "image" },
      { name: "beforeKey", label: "Before image (x-ray layer)", type: "image", hint: "Wireframe, sketch or old version" },
      { name: "galleryKeys", label: "Gallery", type: "images", wide: true },
      { name: "bodyMd", label: "Case study", type: "markdown", wide: true },
    ],
  },
  posts: {
    key: "posts", label: "Journal", singular: "post", table: s.posts, tag: TAGS.posts, order: "publishedAt", orderDir: "desc",
    columns: [{ name: "title", label: "Title" }, { name: "status", label: "Status" }, { name: "publishedAt", label: "Published" }],
    publicPath: (r) => (r.status === "published" ? `/blog/${r.slug}` : null),
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Slug", type: "slug", from: "title", required: true },
      { name: "status", label: "Status", type: "status" },
      { name: "publishedAt", label: "Publish date", type: "date", hint: "Defaults to now when published" },
      { name: "tags", label: "Tags", type: "list", hint: "Comma separated" },
      { name: "coverKey", label: "Cover image", type: "image" },
      { name: "excerpt", label: "Excerpt", type: "textarea", wide: true },
      { name: "bodyMd", label: "Post", type: "markdown", wide: true },
    ],
  },
  clients: {
    key: "clients", label: "Clients", singular: "client", table: s.clients, tag: TAGS.clients, order: "sortOrder", sortable: true,
    columns: [{ name: "name", label: "Name" }, { name: "showLogo", label: "Logo shown" }, { name: "showTestimonial", label: "Testimonial shown" }],
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "website", label: "Website", type: "url" },
      { name: "logoKey", label: "Logo", type: "image", hint: "SVG or PNG on a transparent background works best" },
      { name: "showLogo", label: "Show logo on site", type: "boolean" },
      { name: "sortOrder", label: "Sort order", type: "number" },
      { name: "showTestimonial", label: "Show testimonial", type: "boolean" },
      { name: "testimonialQuote", label: "Testimonial", type: "textarea", wide: true },
      { name: "testimonialAuthor", label: "Testimonial author", type: "text" },
      { name: "testimonialRole", label: "Author role", type: "text", hint: "e.g. CEO, Northwind" },
    ],
  },
  team: {
    key: "team", label: "Team", singular: "team member", table: s.teamMembers, tag: TAGS.team, order: "sortOrder", sortable: true,
    columns: [{ name: "name", label: "Name" }, { name: "role", label: "Role" }],
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "role", label: "Role", type: "text", required: true },
      { name: "photoKey", label: "Photo", type: "image" },
      { name: "sortOrder", label: "Sort order", type: "number" },
      { name: "bio", label: "Short bio", type: "textarea", wide: true },
    ],
  },
  jobs: {
    key: "jobs", label: "Careers", singular: "role", table: s.jobs, tag: TAGS.jobs, order: "createdAt", orderDir: "desc",
    columns: [{ name: "title", label: "Role" }, { name: "location", label: "Location" }, { name: "open", label: "Open" }],
    publicPath: (r) => (r.open ? `/careers/${r.slug}` : null),
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Slug", type: "slug", from: "title", required: true },
      { name: "open", label: "Accepting applications", type: "boolean" },
      { name: "type", label: "Type", type: "text", hint: "Full-time, Contract…" },
      { name: "location", label: "Location", type: "text" },
      { name: "summary", label: "One-line summary", type: "textarea", wide: true },
      { name: "bodyMd", label: "Description", type: "markdown", wide: true },
    ],
  },
  services: {
    key: "services", label: "Services", singular: "service", table: s.services, tag: TAGS.services, order: "sortOrder", sortable: true,
    columns: [{ name: "title", label: "Title" }, { name: "slug", label: "Slug" }],
    publicPath: (r) => `/services/${r.slug}`,
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Slug", type: "slug", from: "title", required: true },
      { name: "sortOrder", label: "Sort order", type: "number" },
      { name: "tagline", label: "Tagline", type: "text", wide: true },
      { name: "summary", label: "Summary", type: "textarea", wide: true },
      { name: "deliverables", label: "Deliverables", type: "list", hint: "Comma separated", wide: true },
      { name: "bodyMd", label: "Page content", type: "markdown", wide: true },
    ],
  },
  faqs: {
    key: "faqs", label: "FAQs", singular: "question", table: s.faqs, tag: TAGS.faqs, order: "sortOrder", sortable: true,
    columns: [{ name: "question", label: "Question" }],
    fields: [
      { name: "question", label: "Question", type: "text", required: true, wide: true },
      { name: "answer", label: "Answer", type: "textarea", required: true, wide: true },
      { name: "sortOrder", label: "Sort order", type: "number" },
    ],
  },
};

export const resourceKeys = Object.keys(resources);
export function getResource(key: string): Resource | null {
  return resources[key] ?? null;
}

/**
 * Fixed width for a list column, picked from its field type. The first column (the row's
 * name) gets no width and takes whatever is left; the table uses `table-fixed`.
 */
export function columnWidth(res: Resource, index: number): string | undefined {
  if (index === 0) return undefined;
  const type = res.fields.find((f) => f.name === res.columns[index].name)?.type;
  switch (type) {
    case "status": return "9rem";
    case "boolean": return "11rem";
    case "date": return "10rem";
    case "number": return "7rem";
    default: return "16rem";
  }
}
