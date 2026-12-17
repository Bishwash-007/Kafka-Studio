# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

Kafka Studio: a digital-agency marketing site plus a private admin dashboard (`/admin`) for managing its content. Design spec: `docs/superpowers/specs/2026-12-17-kafka-studio-design.md`. The user's visual brief is in `Design_Reference.md`.

## Commands

- `npm run dev` — dev server (Turbopack). The user often already runs one on :3000; reuse it instead of starting another.
- `npm run dev:https` — same on https://localhost:3000. Needed to log in to `/admin` from Safari: Neon Auth's `__Secure-` cookies are dropped over plain http, so every navigation bounces to login (Chrome/Firefox accept them on localhost).
- `npm run build` / `npm run start`
- `npm run lint` — ESLint flat config (`.agents/` and `.claude/` skill folders are ignored)
- `npm run typecheck` — `tsc --noEmit` (stale `.next/types` errors after deleting routes are harmless; a build regenerates them)
- `npm run db:generate` → `npm run db:migrate` — after editing `lib/db/schema.ts`
- `npm run db:seed` — placeholder content; only fills empty tables, so it's safe to re-run
- `npm run db:studio` — Drizzle Studio

No test runner is configured. Verify UI changes in a real browser.

## Stack

Next.js 16.5 (App Router, `cacheComponents` + `partialPrefetching`), React 19.3, Tailwind v4 via the Turbopack loader rule (no PostCSS config), GSAP 3.15 (ScrollTrigger, SplitText and DrawSVG are bundled free) + Lenis, Drizzle ORM on Neon Postgres (`neon-http` driver), Neon S3-compatible object storage (AWS SDK v3), Neon Auth (`@neondatabase/auth`, Better Auth under the hood), Resend + React Email, react-hook-form + zod v4.

## Architecture

- **Route groups:** `app/(site)/` is the public site (shared header, full-screen menu, footer, Lenis). `app/admin/login` is public. `app/admin/(dashboard)/` is protected. `proxy.ts` (Next 16's middleware) redirects signed-out `/admin/*` traffic. The real check is `requireAdmin()` in `lib/auth/admin.ts`, which **every admin page and server action must call**. Access is allow-listed by `ADMIN_EMAIL` (comma-separated). The first admin is created through the "set up" link on the login page, which refuses if the account already exists.
- **Data reads:**
  - Public pages read only through `lib/data/public.ts`. Those functions use `"use cache"` + `cacheTag(TAGS.x)` (tags in `lib/data/tags.ts`).
  - Admin writes call `updateTag(tag)` so the public site refreshes immediately.
  - Admin reads are uncached and go straight to `db`.
- **Cache Components rules (they cause build/dev errors if ignored):**
  - Dynamic public pages (`work/[slug]` etc.) read `params` inside a `<Suspense>` child, with `DetailSkeleton` as the fallback.
  - Client components using `usePathname`/`useSearchParams` must be inside `<Suspense>`.
  - Admin pages have no `loading.tsx`. The page component itself is synchronous and renders the static frame (title, labels, table headers, buttons). Only the data parts sit in `<Suspense>` with value-shaped fallbacks from `components/admin/Skeleton.tsx` (`Bone`, `ListRowsSkeleton`, `TableRowsSkeleton`, `FieldsSkeleton`, `DetailBodySkeleton`, `TitleSkeleton`).
  - Each data component runs `Promise.all([requireAdmin(), query])` so the session check and the query overlap. `requireAdmin()` is wrapped in React `cache()`, so several sections of one page share one session check. Never write before it resolves.
  - `[resource]` and `[resource]/new` export `generateStaticParams` over `resourceKeys`, so each list's headings and form labels are prerendered.
  - `requireAdmin()` awaits `connection()` before reading the session.
- **Config-driven admin:** `lib/admin/resources.ts` describes each content type (table, cache tag, fields, list columns). The generic `[resource]` list/new/edit pages, `components/admin/ResourceForm.tsx` and `saveResource`/`deleteResource` in `lib/admin/actions.ts` all run off it. To add a field, edit the schema, then migrate, then add it to the resource config. Messages and Applications have their own pages.
- **Storage:** the bucket is private.
  - Public assets are keys under `public/…`, served by `app/media/[...key]/route.ts` at `/media/…`; turn a stored key into a URL with `mediaUrl(key)` from `lib/media.ts`.
  - CVs live under `private/resumes/` and are only reachable through short-lived presigned URLs in the admin.
  - Uploads go browser → presigned PUT. Bucket CORS allows this.
- **Forms:** zod schemas in `lib/validation.ts` are shared by client and server. Server actions re-validate input, check a honeypot field, rate-limit per IP using the table's own `ip`/`createdAt` columns (`lib/rate-limit.ts`), insert the row, then email through `lib/email` (which skips quietly if `RESEND_API_KEY` is unset).

## Design system ("Metamorphosis")

- Tokens live in `app/globals.css`: ink `#0A0A0A`, paper `#FAFAF7`, pink `#FF2E88`.
- Themes flip via `data-theme` on `<html>`. A pre-paint script sets it from localStorage or the system setting. Use the semantic utilities (`bg-bg`, `text-fg`, `text-muted`, `border-line`, `bg-surface`, `text-pink`) rather than raw colors, so both themes work.
- Fonts: Bricolage Grotesque for display, Geist for body, Instrument Serif italic (`.em` / `.pink-em`) for single emphasized words.
- **User rules:** no monospace font anywhere, and no section/component numbering (no "01 / About").
- Motion helpers: `SplitReveal`, `Reveal` (animates `[data-reveal]` children), `MorphWord`, `Marquee`, `XrayCard` (cursor lens reveals the "before" image or a wireframe). All respect `prefers-reduced-motion`.

## Project skills

`.claude/skills/` (symlinks into `.agents/skills`, locked in `skills-lock.json`) has GSAP, animation, UI design and `vercel-react-best-practices` skills. Use them for animation and UI work.
