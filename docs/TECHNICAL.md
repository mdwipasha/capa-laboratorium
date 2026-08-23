# TECHNICAL — Project Archive

Owns: architecture, stack, security, and implementation rules. This is the **canonical** location for security requirements — other docs link here instead of restating.

---

## 1. Stack

**Frontend:** Astro (primary), React (only where meaningful interactivity is needed), TypeScript, Tailwind. Don't convert the app into a full React SPA without a strong reason.
**Backend:** Supabase (Postgres, Auth, Storage).
**Hosting:** Vercel. Avoid needing a permanently running custom server, Redis, queues, or Docker unless a real requirement forces it.
**Animation:** CSS first, Motion for React where needed. Avoid GSAP or other large libs unless they provide a clear, specific benefit.
**External:** GitHub API for release info — must degrade gracefully on failure, isolated in its own service module, never called directly from UI components.

## 2. Principles

- **Server-first**: prefer static/server rendering; client JS only for real interactivity.
- **Progressive enhancement**: core content must work if non-essential JS fails.
- **Data-driven UI**: project data comes from Supabase, never hardcoded per-project (no `if slug === "x"` branches). Adding a project must never require a new source file.
- **Separation of concerns**: UI, data access, auth, business logic, and external API calls stay in distinct layers.

## 3. Architecture

```
Vercel (Astro) → Public Pages + Admin Pages → Supabase (Postgres / Auth / Storage)
                                             → GitHub API (isolated integration)
```

## 4. Rendering

Public pages: static where content is stable, SSR where dynamic. Admin: authenticated + interactive, React islands for real client state — don't turn the whole dashboard into client JS.

React used for: project editor, complex filters, command palette, media manager, drag/reorder, animation requiring state.
React NOT needed for: static headings, metadata display, simple links/layout, static project pages.

## 5. TypeScript

Used throughout; avoid `any` without a documented reason. Explicit types for DB records, project types/statuses, links, media, GitHub responses, admin forms. Centralize shared domain types — don't duplicate across components.

## 6. Environment Variables

```
PUBLIC_SUPABASE_URL
PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY   ← server only
GITHUB_TOKEN                ← server only
```

Only genuinely public values get the `PUBLIC_` prefix.

## 7. Security Rules (canonical — do not duplicate elsewhere)

**Never:**
- expose `SUPABASE_SERVICE_ROLE_KEY` or `GITHUB_TOKEN` to browser code
- commit secrets or `.env` files, or hardcode credentials
- trust client-side admin state as authorization
- allow unrestricted writes from public clients
- interpolate untrusted values into raw SQL
- expose internal errors/stack traces to public users

**Always:** enforce admin authorization server-side (hiding a UI element is not security), use Supabase RLS as the database-level backstop, use a separate server client for privileged operations vs. the browser anon client.

## 8. Auth & Authorization

Supabase Auth; only admin needs login. Auth = who; Authorization = allowed to do what — both enforced server-side, never solely via a client-side route guard.

Admin authorization for v1 uses an explicit Supabase Auth allowlist stored on the user JWT: `app_metadata.admin = true`. Only trusted server-side/service-role code may assign that metadata. RLS policies check this claim through `public.is_admin()`, and admin routes/mutations must also verify it server-side before using privileged operations.

## 9. Routes

```
Public: /  /projects  /projects/[slug]  /about  /404
Admin:  /admin  /admin/login  /admin/projects  /admin/projects/new
        /admin/projects/[id]  /admin/about  /admin/currently  /admin/settings
```

Don't add routes without a documented product requirement.

## 10. Slugs

`/projects/[slug]` — unique, URL-safe, generated from title but editable, stable once published (changing it changes the URL).

## 11. Validation

Validate at the boundary before any mutation: project create/edit, links, media, About, Currently. Use a schema library only if the project's complexity actually justifies it — don't add one for a handful of trivial fields.

## 12. Caching & GitHub Rate Limits

Cache public project data and GitHub release info where it clearly helps; no dedicated caching infra unless real usage demands it. Fetch GitHub data server-side, don't re-fetch per client interaction.

## 13. Source Structure

```
src/
├── components/{ui,archive,projects,about,admin}/
├── layouts/
├── pages/{index.astro, projects/, about.astro, admin/, api/}
├── lib/{supabase/, github/, db/, validation/, utils/}
├── types/
└── styles/
```

Not immutable — adjust as real complexity requires. `lib/db/` centralizes queries (e.g. `projects.ts`, `media.ts`, `links.ts`, `currently.ts`) instead of scattering them through UI.

## 14. Forms & Destructive Actions

Admin forms: validate, show real errors, prevent duplicate submits, loading + success feedback. Deletion requires deliberate confirmation. Soft-delete only if there's an actual recovery/history requirement — don't add it speculatively.

## 15. SEO & Sitemap

Public pages generate title/description/canonical/OG metadata dynamically; project pages included in the sitemap; admin routes excluded from both indexing and the sitemap.

## 16. Performance Targets

Fast initial render, minimal JS on public pages, optimized/responsive/lazy media, efficient (`transform`/`opacity`) animation, good Core Web Vitals — validated with real measurements, not assumed.

## 17. Dependency Checklist

Before adding a package: can native browser / Astro / React / existing stack solve it? Is it maintained? Real bundle cost vs. real value? If unclear, don't add it.

## 18. Non-Goals

Microservices, Kubernetes, Redis, dedicated backend server, GraphQL, event-driven/queue architecture, complex global state management, dedicated search/analytics infra, AI backend, multi-tenant. Only introduce these when an actual requirement forces it.

## 19. Decision Order

**Prefer:** simpler architecture, fewer dependencies, SSR, existing infra, native platform features, maintainability, performance.
**Avoid:** premature optimization, unnecessary abstraction/infrastructure, over-engineering, client JS for static content.

---

**Source of truth:** this file owns *how* it's built. `PRD.md` owns *what*, `DESIGN.md` owns look/feel, `DATABASE.md` owns schema. On conflict with a product requirement, flag it — don't silently change the product.
