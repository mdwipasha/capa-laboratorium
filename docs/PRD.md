# PRD — Project Archive

> A dynamic archive of projects built by Pasha. **Not a portfolio** — a living, browsable digital archive / project laboratory.

Owns: product behavior, scope, feature requirements.
Does not own: visuals (`DESIGN.md`), architecture (`TECHNICAL.md`), schema (`DATABASE.md`), sequencing (`ROADMAP.md`).

---

## 1. Positioning

**Is:** project archive, browsable project database, permanent home for project links/resources.
**Is not:** portfolio, resume site, SaaS landing page, "hire me" page, skill-percentage cards, testimonials.

Projects are the primary content — no career marketing language.

## 2. Users

- **Owner (admin):** create/edit/delete/reorder projects, manage links/media/technologies, mark featured, update About & Currently — all without touching source code.
- **Visitors (no account):** browse, search, filter, open project detail, reach external links/downloads, read About.

## 3. Core Entities

**Project** — title, slug, description, status, type, year, technologies, media, links, detailed content, featured flag.

**Type** (extensible): `web`, `desktop`, `mobile`, `game`, `tool`, `experiment`, `other`
**Status** (extensible): `live`, `building`, `archived`, `experiment`, `wip`, `abandoned`

**Link types:** website, GitHub, demo, docs, download, other. Adapts by project type (web→website+GitHub, desktop→download+GitHub, mobile→Android/iOS+GitHub, experiment→links optional, no field ever required).

## 4. Public Routes

| Route | Purpose |
|---|---|
| `/` | Hero, Featured projects, Archive preview, Currently, About preview |
| `/projects` | Browse all, filter (type/status/year), search, sort |
| `/projects/[slug]` | Full detail; adapts to available data, no empty sections for missing fields |
| `/about` | Bio, interests, timeline, links — not a resume |

Archive must scale from a handful to many projects — no hardcoded assumptions about count.

## 5. GitHub Release Integration

For projects with a linked repo: latest release, release date, assets, and a "Download Latest Release" action. Manual links must still work independently. Never assume the first release asset is the correct download. Full architecture → `TECHNICAL.md`.

## 6. Currently Section

Categories (may evolve): Building, Exploring, Learning, Working, Listening, Reading, Experimenting. Admin can create/edit/remove/toggle active/reorder. Only active entries shown publicly.

## 7. Admin Dashboard (`/admin`)

Requires auth. Provides: overview (counts by status), project CRUD + link/media/tech management + ordering + featured toggle, About editor, Currently editor. Project editor exposes only fields relevant to the selected type. Keep the overview lightweight — no analytics unless it becomes a real requirement.

## 8. Search & Filtering

Search matches title, description, technologies, tags. No external search service needed initially. Filters: type, status, year — add more only if they provide real value, not just because a field exists.

## 9. Non-Goals (initial version)

Public accounts, social features, comments, likes, followers, messaging, public submissions, blog/CMS, newsletter, payments, subscriptions, complex analytics, AI-generated content, multi-admin. Don't let these influence the initial architecture.

## 10. Product Principles

1. Projects first — they are the product.
2. Archive, not portfolio.
3. Dynamic by default — anything that changes lives in the admin, not source code.
4. Simple infrastructure, minimal dependencies.
5. Animation with purpose only.
6. No AI slop (see `DESIGN.md` §Anti-Slop).
7. Maintainability over cleverness.
8. Future-proof, not over-engineered.
9. Ship incrementally per `ROADMAP.md`.

## 11. Definition of Success

Visitors immediately get that it's an archive, can discover and open any project, every project type is well represented, admin never touches code to add/change content, site feels distinctive, animated but usable, fast, and can keep growing.

---

**Source of truth:** this file owns *what* the product does. For look/behavior see `DESIGN.md`, implementation see `TECHNICAL.md`, data see `DATABASE.md`, order see `ROADMAP.md`. If unclear, don't invent — pick the simplest compliant option.