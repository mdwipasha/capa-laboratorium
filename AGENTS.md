# AGENTS.md — Project Archive

Operating instructions for AI agents working on this codebase. This file does **not** restate product/design/technical/database rules — it tells you where to find them and how to behave while working.

---

## 1. Document Ownership

| Question | Read |
|---|---|
| What should exist / product behavior | `docs/PRD.md` |
| How it should look, move, feel | `docs/DESIGN.md` |
| How it's architected / security | `docs/TECHNICAL.md` |
| How data is structured / RLS | `docs/DATABASE.md` |
| What order to build it in | `docs/ROADMAP.md` |

Read the doc(s) relevant to the task before making significant changes — you don't need to reload all five for every small edit. If two docs seem to conflict, the doc that *owns* that concern wins (table above); flag it rather than silently picking one, especially if it touches product scope or architecture.

## 2. Quick Reference

```
Project types:   web · desktop · mobile · game · tool · experiment · other
Project status:  live · building · archived · experiment · wip · abandoned
Link types:      production · github · demo · documentation · download · android · ios · other

Env vars:
  PUBLIC_SUPABASE_URL          (public)
  PUBLIC_SUPABASE_ANON_KEY     (public)
  SUPABASE_SERVICE_ROLE_KEY    (server-only, NEVER to browser)
  GITHUB_TOKEN                 (server-only, NEVER to browser)

Public routes:  /  /projects  /projects/[slug]  /about  /404
Admin routes:   /admin  /admin/login  /admin/projects[...]  /admin/about  /admin/currently  /admin/settings

Stack: Astro + React (islands) + TypeScript + Tailwind + Supabase + Vercel
```

## 3. Non-Negotiables (fast checklist, full detail in TECHNICAL.md §7)

- Never put `SUPABASE_SERVICE_ROLE_KEY` or `GITHUB_TOKEN` in client-side code.
- Never trust client-side admin state — enforce auth/authorization server-side.
- Never bypass RLS or write unvalidated client payloads straight to the DB.
- Never hardcode per-project logic (`if slug === "x"`) — everything is data-driven.

## 4. Working Rules

- **One phase at a time** (`ROADMAP.md`) — don't start later-phase polish while a foundational phase is broken.
- **Minimal change principle:** make the smallest change that correctly solves the problem. Don't refactor unrelated code, don't build speculative architecture, don't "clean up" files you weren't asked to touch.
- **Data-driven, not hardcoded:** a new project must be addable from the admin dashboard without a source-code change.
- **Simplicity default:** prefer the existing stack/native platform features over a new dependency; check `TECHNICAL.md` §17 before adding one.
- **Design discipline:** before shipping a new UI section, run it through `DESIGN.md`'s anti-slop questions (§2). Don't introduce a new visual pattern when an established one already fits.
- **Docs stay in sync:** if implementation changes a documented decision, update that doc in the same change (see ownership table above) — don't let docs go stale.

## 5. Validation & Reporting

Minimum before calling anything done: **typecheck, lint, build** (add tests/RLS/auth checks when the phase touches those areas — see `ROADMAP.md` §Validation). Report using the format in `ROADMAP.md` §Phase Completion Report. Never report success when required validation failed.

## 6. Scope Discipline

Don't implement anything on the Non-Goals / Future Features lists (`PRD.md` §9, `ROADMAP.md` §Future Features) unless explicitly requested. New ideas mid-task get classified Required/Useful/Optional/Future per `ROADMAP.md` — only Required enters the current phase automatically.

---

**Final rule:** the goal is a distinctive, fast, maintainable, data-driven project archive — not the most elaborate implementation possible. When uncertain: check the owning doc, understand what already exists, choose the simplest compliant solution, validate, report.