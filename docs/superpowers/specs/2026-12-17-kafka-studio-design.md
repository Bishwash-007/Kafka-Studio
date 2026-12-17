# Kafka Studio — agency website + admin dashboard

## Context
The repo (`/Users/bishwashchaudhari/kafka-studio/kafka`) is a blank `create-next-app` (Next 16.5, React 19.3, Tailwind v4 via Turbopack loader, `cacheComponents` + `partialPrefetching` on). Kafka Studio is a digital agency (websites, apps, systems). Goal: a multi-page marketing site that wins client work (showcase work → convert to enquiries), plus a private custom admin to manage all content. `.env` (git-ignored) already holds Neon Postgres `DATABASE_URL`, Neon S3-compatible storage creds (`AWS_*`), and Neon Auth / Better Auth (`AUTH_URL`, `JWKS_URL`). Resend key still to be added.

## Decisions (from the user)
- Storage: Neon S3-compatible object storage via `@aws-sdk/client-s3` + `@aws-sdk/s3-request-presigner`.
- Admin: custom, in-app at `/admin`, **single admin user**, Neon Auth.
- Blog authoring: **Markdown** with live preview.
- Contact: **project brief** form → saved to DB, Resend email to studio + auto-reply to sender.
- Public pages: Home, Work (+ case study), Services (+ detail ×3: Web, Apps, Systems), About/Team, Careers (+ apply), Clients/Testimonials, Blog (+ post), Contact.
- Look: black & white + **hot pink** accent, white or black backgrounds, **light + dark themes**. **No monospace font, no section/component numbering** (no "01 / About").
- References (`Design_Reference.md`): vnconicalhat (animation feel), almosthuman (content structure/tone), hellovibe (menu → **full-screen overlay**), designwithblack (floating glyph → our **"A" tours the page**). User wants an original design, not a copy.

## Design concept — "Metamorphosis" (my proposal, original)
Kafka → metamorphosis → *ideas transform into software*. Every visual beat shows something changing state.
- **Palette:** Ink `#0A0A0A`, Paper `#FAFAF7`, Pink `#FF2E88` (single accent), plus 2 neutral greys. Tokens in `app/globals.css` `@theme`; theme via `data-theme` on `<html>` (system default + toggle saved to cookie so there's no flash).
- **Type:** Remove Geist Mono. Display: a tight, heavy grotesk (`next/font` — e.g. *Bricolage Grotesque* or *Unbounded*) paired with *Instrument Serif* italic for single emphasized words ("ideas *become* software"); body: Geist Sans. Huge fluid display sizes (`clamp`).
- **The Floating "A" (signature):** *Removed 2026-12-17 at the user's request; the A now appears only as a static mark (logo, footer wordmark, project art).* Original idea: one fixed SVG glyph driven by a single GSAP ScrollTrigger master timeline:
  1. Hero: giant outlined A strokes itself in (DrawSVG-style stroke-dashoffset).
  2. Services: shrinks, drifts right, becomes a wireframe (grid lines inside).
  3. Work: scales to fill the viewport and becomes a **clip-path portal** revealing the work section.
  4. Process/Team: small, rotating, follows section rhythm.
  5. Footer: lands solid pink as the logo mark.
  Pinned/scrubbed, respects `prefers-reduced-motion` (static logo fallback).
- **Hero:** "We turn *ideas* into software." — the italic word cycles (ideas → sketches → startups → systems) with a letter-morph; pink marquee of services below.
- **X-ray hover:** on project cards, a circular cursor lens reveals the wireframe/"before" image beneath the finished shot (second image field on projects).
- **Full-screen menu:** "Menu" pill → overlay wipes down (ink or paper inverted), huge stacked links stagger in with a split-line reveal, hover pushes a pink underline + preview of that page; contact/socials/theme toggle in corners.
- **Theme toggle:** circular reveal from the button via View Transitions API (Next has a guide: `node_modules/next/dist/docs/app/guides/view-transitions.md`).
- Smooth scrolling (Lenis) synced to ScrollTrigger; page transitions via View Transitions.

## Content structure (Home, almosthuman-inspired, no numbering)
Hero + stats → client logo strip → "What we build" (Web / Apps / Systems) → Featured work (A-portal) → How we work (Think → Shape → Ship → Grow, labeled by verb, not number) → Ways to engage (fixed-scope project vs. monthly retainer) → Testimonials → Team teaser → FAQ → Big CTA "Got an idea? Let's metamorphose it." Copy tone: short, plain, confident, "we/you". I draft placeholder copy; user edits via admin where dynamic.

## Architecture
**Stack additions:** `drizzle-orm` + `drizzle-kit` + `@neondatabase/serverless`; `@neondatabase/auth` / Better Auth client (verify package against Neon Auth docs at build time); `@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`; `resend` + `@react-email/components`; `lenis`; `react-markdown` + `remark-gfm` + `rehype-*` (sanitized); `next-themes` or tiny custom theme script. Already installed: gsap, @gsap/react, react-hook-form, zod.

**Folders**
- `app/(site)/…` public pages with shared site layout (nav, menu overlay, floating A, footer).
- `app/admin/(auth)/login`, `app/admin/(dashboard)/…` with its own layout (sidebar).
- `lib/db/schema.ts`, `lib/db/index.ts` (Drizzle + Neon HTTP driver), `drizzle.config.ts`, `drizzle/` migrations.
- `lib/storage.ts` — S3 client using `AWS_ENDPOINT_URL_S3`; `presignUpload(key, type)`, `publicUrl(key)`, `deleteObject(key)`.
- `lib/auth.ts` — Neon Auth session check; `requireAdmin()` used in every admin page/action (allow-list by `ADMIN_EMAIL` env).
- `lib/email/` — Resend client + React Email templates (`NewEnquiry`, `EnquiryAutoReply`, `NewApplication`).
- `lib/data/*.ts` — public read functions with `"use cache"` + `cacheTag('projects')` etc.; admin server actions call `updateTag(...)` after writes.
- `components/motion/` (FloatingA, SplitReveal, Marquee, XrayLens, MenuOverlay), `components/ui/` (Button, Input, …), `components/admin/` (DataTable, MarkdownEditor, ImageUpload).
- `proxy.ts` (Next 16's replacement for middleware) — redirects unauthenticated `/admin/*` to `/admin/login` (optimistic check; real check in `requireAdmin()`).

**Data model (Drizzle)**
- `projects`: slug, title, client_id, summary, body_md, services[], year, cover_key, before_key (x-ray), gallery_keys[], live_url, featured, order, status (draft/published), timestamps.
- `clients`: name, logo_key, website, testimonial_quote, testimonial_author, testimonial_role, show_logo, show_testimonial, order.
- `messages` (enquiries): name, email, company, services[], budget, timeline, body, status (new/read/replied/archived), created_at.
- `posts`: slug, title, excerpt, body_md, cover_key, tags[], status, published_at.
- `team_members`: name, role, bio, photo_key, order.
- `jobs`: slug, title, type, location, body_md, open; `applications`: job_id, name, email, links, resume_key, message, status.
- `services`: slug (web/apps/systems), title, tagline, body_md, deliverables[] — editable copy for service pages.
- `faqs`: question, answer, order.

**Uploads:** admin client requests presigned PUT URL via server action → uploads directly to Neon storage → saves key. Public images rendered via `next/image` with `remotePatterns` for the storage host. Resume uploads on Careers use the same presign path, rate-limited and type/size-checked (PDF, ≤5 MB).

**Forms:** react-hook-form + zod schemas shared client/server; server actions validate again, insert row, send Resend emails (studio notification to `CONTACT_TO_EMAIL`, auto-reply to sender); honeypot field + simple per-IP rate limit (DB-backed) for spam.

**Admin dashboard:** overview (new messages count, recent enquiries, draft posts) → CRUD screens for Projects, Clients, Blog, Team, Careers/Applications, Services, FAQs; Messages inbox with status changes and "reply via email" (mailto) link. Same brand system, calmer motion. Markdown editor = textarea + live preview split pane using the same renderer as the public blog.

**New env vars:** `RESEND_API_KEY`, `RESEND_FROM` (verified domain), `CONTACT_TO_EMAIL`, `ADMIN_EMAIL`, `S3_BUCKET`, `NEXT_PUBLIC_SITE_URL`.

## Build order
1. Write spec to `docs/superpowers/specs/2026-12-17-kafka-studio-design.md`; update `CLAUDE.md`.
2. Foundations: deps, design tokens/fonts/theme toggle, site layout, nav + menu overlay, footer.
3. DB schema + migrations + seed (placeholder content), storage + auth libs.
4. Public pages (Home with full motion system incl. Floating A, then Work, Services, About, Clients, Careers, Blog, Contact).
5. Contact + Careers forms with Resend.
6. Admin: auth/login + proxy, layout, CRUD screens, uploads, Markdown editor, messages inbox.
7. Polish: reduced motion, a11y, SEO metadata/OG images, sitemap/robots, performance (Lighthouse).

Skills to apply during build: `frontend-design`, `design-taste-frontend`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `animate`, `animation-performance`, `vercel-react-best-practices`, `fix-layout-shift`.

## Verification
- `npm run lint`, `npx tsc --noEmit`, `npm run build` (catches Cache Components prerender errors).
- `npx drizzle-kit migrate` against Neon; seed script runs; data appears on public pages.
- Dev server + browser (install Playwright Chrome or use the agent-browser skill): walk every public page in light/dark, desktop/mobile; scroll Home to watch the A's full tour; toggle reduced motion.
- Submit contact form → row in `messages`, studio email + auto-reply received (Resend dashboard logs).
- Admin: logged-out `/admin` redirects; log in; create project with images (object lands in Neon storage, renders on `/work/[slug]`); publish blog post (appears on `/blog` after `updateTag`); edit/delete flows.
