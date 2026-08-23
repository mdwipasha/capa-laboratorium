# ROADMAP — Project Archive

Owns: build order. Build in small, verifiable phases — each with a clear goal, working end state, and validation before moving on. Don't skip ahead without a clear reason; don't implement everything in one pass.

---

## Phases

```
0 Foundation → 1 Database & Backend → 2 Public Archive (+About/Currently)
→ 3 Project Detail → 4 Admin Dashboard → 5 GitHub Integration
→ 6 Animation & Interaction → 7 Responsive/A11y/Perf/Ship
```

### Phase 0 — Project Foundation
Astro + TypeScript + Tailwind + React integration, Vercel-compatible config, folder structure (`TECHNICAL.md` §13), base layout, env var structure.
**Done when:** `npm run dev` and `npm run build` both succeed, Astro/React/Tailwind all render correctly, no stray dependencies.

### Phase 1 — Database & Backend
Supabase project + full schema from `DATABASE.md` via migrations, RLS policies, admin authorization approach, shared TS domain types.
**Done when:** schema exists via migrations, public reads work under RLS, unauthorized writes are rejected, no privileged credentials in client code.

### Phase 2 — Public Archive Foundation (+ About & Currently)
Global layout/nav, homepage (hero, featured, archive preview, Currently, About preview), `/projects` with filter/search/sort, `/about` route, Currently data wired end-to-end. Must already follow `DESIGN.md` — no generic placeholder layout.
**Done when:** a visitor can browse, filter, search, open a project, and read About — all backed by real Supabase data.

### Phase 3 — Project Detail Experience
`/projects/[slug]`, dynamic data, adaptive display per type (web→site+GitHub, desktop→download+GitHub, mobile→store links+GitHub, experiment→whatever exists), missing-data handling, SEO metadata.
**Done when:** any project gets a working page from data alone — no new source file needed, and pages degrade gracefully when optional fields are empty.

### Phase 4 — Admin Dashboard
Login, protected layout, dashboard overview, full project CRUD + link/media/tech management + ordering + featured toggle, About & Currently editors, validation/loading/error/success states throughout.
**Done when:** the admin can fully manage the archive (including About/Currently) without touching source code, and every mutation is server-enforced.

### Phase 5 — GitHub Integration
Isolated GitHub service (`TECHNICAL.md` §1), repo lookup, latest release + assets, download UI, caching/revalidation, graceful failure handling.
**Done when:** projects with a repo can show a working "Download Latest Release," GitHub failures don't break the page, and repo-less projects work exactly as before.

### Phase 6 — Animation & Interaction
Apply `DESIGN.md` §10 motion system: page transitions, reveal/hover/scroll animation, micro-interactions, optional command palette / random-project action, `prefers-reduced-motion` support.
**Done when:** animation improves navigation/hierarchy/feedback without blocking interaction, works on desktop with mobile alternatives, and respects reduced motion.

### Phase 7 — Responsive, Accessibility, Performance & Ship
Test desktop/tablet/mobile layouts, touch + keyboard + focus behavior, reduced-motion, image/font optimization, Core Web Vitals, then full production checklist: typecheck, lint, build, RLS, auth, all routes, GitHub integration, SEO, sitemap, live deploy test. Finish with a design pass — typography/spacing/hierarchy/empty-states/error-states review, remove dead code/deps.
**Done when:** the site is fully usable across devices without hover-only interactions, and every item in the production checklist below passes in the deployed environment.

**Production checklist:**
```
Public: Homepage · Projects · Search · Filters · Project detail · About
Admin:  Login · Dashboard · Create/Edit/Delete project · Media · Links · About · Currently
```

---

## Validation

Minimum every phase: **Typecheck, Lint, Build.** Add targeted checks when a phase touches database, auth, GitHub API, admin operations, routing, SEO, or media. Never advance while the app is in a clearly broken state.

## Phase Completion Report

```
PHASE: <n>
Completed: - ...
Changed:   - ...
Validation:
  Typecheck: PASS/FAIL
  Lint:      PASS/FAIL
  Build:     PASS/FAIL
  Tests:     PASS/FAIL/N/A
Known Issues: - ...
Next Phase:   - ...
```
Don't claim completion when required validation fails.

## Scope Control

New ideas mid-phase get classified: **Required** (enters current phase) / **Useful** / **Optional** / **Future** (recorded, not built). If a requirement can't reasonably be built as planned: stop, explain the problem, propose the smallest reasonable change, update the relevant doc, then continue — don't silently rewrite the architecture.

## Future Features (explicitly out of scope now)

Public submissions, comments, likes, changelogs, version history, GitHub stats, auto-sync, richer content, analytics, public API, RSS, activity timeline. Don't build these unless explicitly requested.

---

**Source of truth:** this file owns *order*. `PRD.md` owns what must exist, `DESIGN.md` how it looks/behaves, `TECHNICAL.md` how it's built, `DATABASE.md` how data is structured. The roadmap is not permission to build anything not defined elsewhere.