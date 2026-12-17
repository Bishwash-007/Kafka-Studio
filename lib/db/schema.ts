import {
  pgTable,
  pgEnum,
  uuid,
  text,
  integer,
  boolean,
  timestamp,
  index,
} from "drizzle-orm/pg-core";

export const publishStatus = pgEnum("publish_status", ["draft", "published"]);
export const messageStatus = pgEnum("message_status", [
  "new",
  "read",
  "replied",
  "archived",
]);
export const applicationStatus = pgEnum("application_status", [
  "new",
  "reviewing",
  "interview",
  "rejected",
  "hired",
]);

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
};

export const clients = pgTable("clients", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  logoKey: text("logo_key"),
  website: text("website"),
  testimonialQuote: text("testimonial_quote"),
  testimonialAuthor: text("testimonial_author"),
  testimonialRole: text("testimonial_role"),
  showLogo: boolean("show_logo").default(true).notNull(),
  showTestimonial: boolean("show_testimonial").default(false).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  ...timestamps,
});

export const projects = pgTable(
  "projects",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    clientId: uuid("client_id").references(() => clients.id, { onDelete: "set null" }),
    summary: text("summary").notNull().default(""),
    bodyMd: text("body_md").notNull().default(""),
    services: text("services").array().notNull().default([]),
    year: integer("year"),
    coverKey: text("cover_key"),
    beforeKey: text("before_key"),
    galleryKeys: text("gallery_keys").array().notNull().default([]),
    liveUrl: text("live_url"),
    accent: text("accent"),
    featured: boolean("featured").default(false).notNull(),
    sortOrder: integer("sort_order").default(0).notNull(),
    status: publishStatus("status").default("draft").notNull(),
    ...timestamps,
  },
  (t) => [index("projects_status_idx").on(t.status)],
);

export const messages = pgTable("messages", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  services: text("services").array().notNull().default([]),
  budget: text("budget"),
  timeline: text("timeline"),
  body: text("body").notNull(),
  status: messageStatus("status").default("new").notNull(),
  ip: text("ip"),
  ...timestamps,
});

export const posts = pgTable("posts", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull().default(""),
  bodyMd: text("body_md").notNull().default(""),
  coverKey: text("cover_key"),
  tags: text("tags").array().notNull().default([]),
  status: publishStatus("status").default("draft").notNull(),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  ...timestamps,
});

export const teamMembers = pgTable("team_members", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  bio: text("bio").notNull().default(""),
  photoKey: text("photo_key"),
  sortOrder: integer("sort_order").default(0).notNull(),
  ...timestamps,
});

export const jobs = pgTable("jobs", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  type: text("type").notNull().default("Full-time"),
  location: text("location").notNull().default("Remote"),
  summary: text("summary").notNull().default(""),
  bodyMd: text("body_md").notNull().default(""),
  open: boolean("open").default(true).notNull(),
  ...timestamps,
});

export const applications = pgTable("applications", {
  id: uuid("id").primaryKey().defaultRandom(),
  jobId: uuid("job_id").references(() => jobs.id, { onDelete: "set null" }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  links: text("links"),
  resumeKey: text("resume_key"),
  message: text("message").notNull().default(""),
  status: applicationStatus("status").default("new").notNull(),
  ip: text("ip"),
  ...timestamps,
});

export const services = pgTable("services", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  tagline: text("tagline").notNull().default(""),
  summary: text("summary").notNull().default(""),
  bodyMd: text("body_md").notNull().default(""),
  deliverables: text("deliverables").array().notNull().default([]),
  sortOrder: integer("sort_order").default(0).notNull(),
  ...timestamps,
});

export const faqs = pgTable("faqs", {
  id: uuid("id").primaryKey().defaultRandom(),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  ...timestamps,
});

export type Project = typeof projects.$inferSelect;
export type Client = typeof clients.$inferSelect;
export type Message = typeof messages.$inferSelect;
export type Post = typeof posts.$inferSelect;
export type TeamMember = typeof teamMembers.$inferSelect;
export type Job = typeof jobs.$inferSelect;
export type Application = typeof applications.$inferSelect;
export type Service = typeof services.$inferSelect;
export type Faq = typeof faqs.$inferSelect;
