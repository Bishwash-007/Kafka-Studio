/**
 * Seeds placeholder content so every page renders. Safe to re-run: it only
 * inserts into tables that are empty. Replace everything from /admin.
 *   npm run db:seed
 */
import "dotenv/config";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import type { PgTable } from "drizzle-orm/pg-core";
import * as s from "../lib/db/schema";

const db = drizzle(neon(process.env.DATABASE_URL!), { schema: s });

async function empty(table: PgTable) {
  const rows = await db.select().from(table).limit(1);
  return rows.length === 0;
}

async function main() {
  if (await empty(s.services)) {
    await db.insert(s.services).values([
      {
        slug: "websites",
        title: "Websites",
        tagline: "Sites that feel alive and load like they're already there.",
        summary: "Marketing sites, e-commerce and content platforms — designed with intent, built on modern stacks, tuned for speed and search.",
        deliverables: ["Brand-led web design", "Next.js & headless CMS", "E-commerce", "Motion & interaction", "SEO & performance", "Ongoing care"],
        bodyMd: "## From first impression to first sale\n\nYour website is the one employee who never sleeps. We design and build sites that explain what you do in seconds, move people to act, and stay fast as you grow.\n\n### How we approach it\n\n- **Story first.** We work out what your visitors need to hear before we draw a single box.\n- **Design with a point of view.** No templates. Your brand, sharpened.\n- **Engineered to last.** Typed, tested, accessible and easy for your team to edit.\n",
        sortOrder: 0,
      },
      {
        slug: "apps",
        title: "Apps",
        tagline: "Mobile and web apps people actually keep on their home screen.",
        summary: "iOS, Android and web apps — from a scrappy MVP to a product serving millions. Product thinking, design and engineering in one team.",
        deliverables: ["Product discovery", "UX & UI design", "iOS & Android", "Web apps & dashboards", "APIs & integrations", "Launch & iteration"],
        bodyMd: "## Ideas, shipped\n\nWe help founders and product teams turn a sketch into something in the App Store — then keep making it better.\n\n### What you get\n\n- A clickable prototype in weeks, not months.\n- A small senior team that designs and builds together.\n- Weekly demos. No black boxes.\n",
        sortOrder: 1,
      },
      {
        slug: "systems",
        title: "Systems",
        tagline: "The quiet software that runs your business.",
        summary: "Internal tools, automations, data pipelines and platforms. We replace spreadsheets and duct tape with systems your team trusts.",
        deliverables: ["Internal tools & portals", "Workflow automation", "Data & reporting", "Cloud architecture", "Legacy modernisation", "AI-assisted features"],
        bodyMd: "## Less busywork, more business\n\nMost companies run on a tangle of spreadsheets, inboxes and tools that don't talk to each other. We map it, simplify it and build the system that should have been there all along.\n",
        sortOrder: 2,
      },
    ]);
  }

  let clientIds: string[] = [];
  if (await empty(s.clients)) {
    const inserted = await db
      .insert(s.clients)
      .values([
        { name: "Northwind", sortOrder: 0, showTestimonial: true, testimonialQuote: "They took a messy brief and handed back something we're genuinely proud of. Calm, fast, and honest the whole way.", testimonialAuthor: "Client Name", testimonialRole: "Founder, Northwind" },
        { name: "Lumen Health", sortOrder: 1, showTestimonial: true, testimonialQuote: "It felt less like hiring an agency and more like adding a senior product team overnight.", testimonialAuthor: "Client Name", testimonialRole: "COO, Lumen Health" },
        { name: "Paperplane", sortOrder: 2, showTestimonial: true, testimonialQuote: "Our ops team got back ten hours a week. The system just works.", testimonialAuthor: "Client Name", testimonialRole: "Head of Ops, Paperplane" },
        { name: "Orbit", sortOrder: 3 },
        { name: "Fieldnote", sortOrder: 4 },
        { name: "Halcyon", sortOrder: 5 },
      ])
      .returning({ id: s.clients.id });
    clientIds = inserted.map((r) => r.id);
  }

  if (await empty(s.projects)) {
    await db.insert(s.projects).values([
      { slug: "northwind-commerce", title: "Northwind Commerce", clientId: clientIds[0], year: 2026, services: ["Websites"], featured: true, status: "published", sortOrder: 0, accent: "#FF2E88", summary: "A headless storefront that cut load times in half and doubled mobile conversion.", bodyMd: "## The challenge\n\nNorthwind's old store was slow, hard to update and losing mobile customers.\n\n## What we did\n\nWe rebuilt the storefront on a headless stack, redesigned the product pages around real customer questions and gave the team a CMS they enjoy using.\n\n## The result\n\n- 2× mobile conversion\n- 0.9s median load\n- Content updates without a developer\n" },
      { slug: "lumen-patient-app", title: "Lumen Patient App", clientId: clientIds[1], year: 2026, services: ["Apps"], featured: true, status: "published", sortOrder: 1, accent: "#0A0A0A", summary: "Booking, reminders and records in one calm, accessible app.", bodyMd: "## The challenge\n\nPatients juggled three portals and a phone line.\n\n## What we did\n\nOne app for iOS and Android with booking, reminders and records — designed with patients, tested for accessibility from day one.\n" },
      { slug: "paperplane-ops", title: "Paperplane Ops", clientId: clientIds[2], year: 2025, services: ["Systems"], featured: true, status: "published", sortOrder: 2, accent: "#FF2E88", summary: "An internal operations platform replacing 40 spreadsheets.", bodyMd: "## The challenge\n\nForty spreadsheets, three inboxes and a lot of copy-paste.\n\n## What we did\n\nA single internal platform with automated workflows, live reporting and role-based access.\n" },
      { slug: "orbit-brand-site", title: "Orbit", clientId: clientIds[3], year: 2025, services: ["Websites", "Apps"], featured: true, status: "published", sortOrder: 3, accent: "#0A0A0A", summary: "A launch site and companion web app for a fintech going public.", bodyMd: "## Launch-day ready\n\nA motion-rich launch site and a companion web app, shipped in eight weeks.\n" },
    ]);
  }

  if (await empty(s.teamMembers)) {
    await db.insert(s.teamMembers).values([
      { name: "Your Name", role: "Founder & Creative Director", bio: "Replace this in the admin.", sortOrder: 0 },
      { name: "Team Member", role: "Lead Engineer", bio: "Replace this in the admin.", sortOrder: 1 },
      { name: "Team Member", role: "Product Designer", bio: "Replace this in the admin.", sortOrder: 2 },
      { name: "Team Member", role: "Mobile Engineer", bio: "Replace this in the admin.", sortOrder: 3 },
    ]);
  }

  if (await empty(s.faqs)) {
    await db.insert(s.faqs).values([
      { question: "How much does a project cost?", answer: "Most websites start from a fixed-scope sprint; apps and systems are scoped after a short discovery. You'll get a clear number before we start — no surprise invoices.", sortOrder: 0 },
      { question: "How long does it take?", answer: "A marketing site typically takes 4–8 weeks. An MVP app 8–12 weeks. We'll give you a realistic timeline in our first call.", sortOrder: 1 },
      { question: "Do you work with early-stage startups?", answer: "Yes. Some of our favourite work started as a napkin sketch. We'll help you decide what to build first.", sortOrder: 2 },
      { question: "Will we own the code?", answer: "Always. Everything we build is yours — code, designs, accounts and documentation.", sortOrder: 3 },
      { question: "What happens after launch?", answer: "We can stay on with a monthly care plan for improvements, monitoring and new features — or hand everything over cleanly to your team.", sortOrder: 4 },
      { question: "Where are you based?", answer: "We're a remote-first studio working with clients across time zones.", sortOrder: 5 },
    ]);
  }

  if (await empty(s.posts)) {
    await db.insert(s.posts).values([
      { slug: "why-your-mvp-should-be-boring", title: "Why your MVP should be boring", excerpt: "The fastest path to a product people love is usually the least exciting one to build.", tags: ["Product"], status: "published", publishedAt: new Date("2026-11-20"), bodyMd: "Most first versions fail not because they're too simple, but because they try to do everything.\n\n## Pick one job\n\nYour MVP should do **one job** better than anything else your users have tried.\n\n## Then make it boring\n\nBoring tech, boring infrastructure, boring deploys. Save the excitement for the experience.\n" },
      { slug: "spreadsheets-are-a-symptom", title: "Spreadsheets are a symptom", excerpt: "When your team lives in spreadsheets, it's telling you which system you're missing.", tags: ["Systems"], status: "published", publishedAt: new Date("2026-10-02"), bodyMd: "Spreadsheets are brilliant prototypes. They're terrible systems.\n\n## Read the spreadsheet\n\nEvery column someone added by hand is a feature request. Every tab is a workflow.\n" },
    ]);
  }

  if (await empty(s.jobs)) {
    await db.insert(s.jobs).values([
      { slug: "senior-frontend-engineer", title: "Senior Frontend Engineer", type: "Full-time", location: "Remote", summary: "Build ambitious, motion-rich interfaces with React and Next.js.", bodyMd: "## About the role\n\nYou'll build the interfaces our clients show off.\n\n## You might be a fit if\n\n- You've shipped production React/Next.js for 4+ years\n- You care about motion, accessibility and performance\n- You like small teams and real ownership\n" },
      { slug: "product-designer", title: "Product Designer", type: "Full-time", location: "Remote", summary: "Shape apps and systems from first sketch to shipped product.", bodyMd: "## About the role\n\nYou'll lead design on apps and internal systems, working side by side with engineers.\n" },
    ]);
  }

  console.log("Seed complete.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
