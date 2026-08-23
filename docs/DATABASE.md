# DATABASE — Project Archive

Owns: schema, relationships, RLS, migrations. Security *principles* live in `TECHNICAL.md` §7 — this file only covers data-layer specifics.

Stack: PostgreSQL via Supabase (Auth, RLS, Storage). No custom users table for public visitors.

---

## 1. Principles

Simple, normalized schema. Reusable entities live in their own table (e.g. technologies). No duplication, no tables for hypothetical features. Prefer relational structure over JSON blobs when relationships are meaningful.

## 2. Entity Map

```
projects
├── project_links          (1:*)
├── project_media          (1:*)
└── project_technologies   (*:*, via technologies)

currently_entries
about_content
└── about_links
```

Auth: Supabase Auth. No custom password storage.

## 3. `projects`

| Field | Type | Notes |
|---|---|---|
| `id` | uuid, PK | not the public identifier |
| `title` | text, not null | display name |
| `slug` | text, unique, not null | lowercase, URL-safe, e.g. `capa-motion-studio` |
| `description` | text, not null | short — for cards/listings/metadata |
| `content` | text, nullable | long-form, Markdown-compatible; no full CMS needed |
| `type` | enum, not null | `web / desktop / mobile / game / tool / experiment / other` — design so more can be added later |
| `status` | enum, not null | `live / building / archived / experiment / wip / abandoned` — independent of `type` |
| `year` | integer, nullable | year only, not a date field |
| `featured` | boolean, default false | |
| `display_order` | integer, default 0 | explicit order; never rely on insertion order |
| `thumbnail_url` | text, nullable | reference only, no binary in DB |
| `github_repository` | text, nullable | e.g. `mdwipasha/capa-motion-studio`; don't expand this table for deeper GitHub metadata — see §9 |
| `created_at` / `updated_at` | timestamptz | `created_at default now()`; `updated_at` via trigger or app logic |

No `published`/visibility field for v1 — everything stored is public by default. If drafts become necessary later, add a dedicated visibility field; never overload `status` for this.

## 4. `project_links`

| Field | Notes |
|---|---|
| `project_id` | FK → `projects.id`, cascade delete |
| `type` | `production / github / demo / documentation / download / android / ios / other` |
| `label`, `url`, `display_order`, `created_at` | |

## 5. `project_media`

| Field | Notes |
|---|---|
| `project_id` | FK → `projects.id`, cascade delete |
| `type` | `image / video` (extensible) |
| `url`, `thumbnail_url`, `alt`, `caption`, `display_order`, `created_at` | store references only, never binary |

## 6. Technologies (many-to-many)

`technologies`: `id`, `name`, `slug`, `created_at` (e.g. Astro, React, TypeScript, Supabase, Tailwind).

`project_technologies`: `project_id` + `technology_id`, FKs cascade, combination must be **unique**.

## 7. `currently_entries`

| Field | Notes |
|---|---|
| `category` | `building / exploring / learning / working / listening / reading / experimenting / other` |
| `title`, `description`, `url` | |
| `active` | boolean, default true — only active entries are public |
| `display_order`, `created_at`, `updated_at` | |

## 8. `about_content` / `about_links`

`about_content`: single-row model is sufficient — `id`, `name`, `headline`, `bio`, `location`, `website_url`, `updated_at`.

`about_links` (optional table, avoids repeatedly altering `about_content`): `label`, `type` (`github/linkedin/twitter/instagram/website/other`), `url`, `display_order`, `active`.

## 9. GitHub Data

Don't persist release data in `projects` beyond `github_repository`. Flow: `github_repository → GitHub API → latest release → UI`, fetched live/cached, not stored as `github_releases`/`github_assets` tables unless a real caching requirement emerges.

## 10. Auth & RLS

Admin authorization is **not** implied by "any authenticated Supabase user" — use an explicit allowlist, server-side config, or a role record (document the final choice in `TECHNICAL.md`). Don't build full role management for v1.

RLS is mandatory:

| | SELECT | INSERT/UPDATE/DELETE |
|---|---|---|
| Public | published projects, links, media, technologies, active Currently, About | — |
| Admin | all | all |

Never rely on frontend route protection alone.

## 11. Integrity, Keys, Indexes

**Constraints:** slug unique, title not null, type/status must be valid enum values, link URL not empty, `(project_id, technology_id)` unique.

**Foreign keys (cascade on delete):** `project_links.project_id`, `project_media.project_id`, `project_technologies.project_id → projects.id`; `project_technologies.technology_id → technologies.id`.

**Indexes:** `projects(slug, type, status, year, featured, display_order)`, `project_links(project_id)`, `project_media(project_id)`, `project_technologies(project_id, technology_id)`, `currently_entries(active, display_order)`. Don't index every column reflexively.

**Deletion cascade:** deleting a project removes its links/media/tech-relations. Technologies themselves are never auto-deleted (other projects may reference them).

## 12. Storage

Supabase Storage, conceptually:
```
project-media/{project-id}/thumbnail, screenshots/, videos/
```
Finalize bucket layout during implementation; apply proper public-read access policies.

## 13. Search & Ordering

Search via plain PostgreSQL queries against `title`, `description`, `content`, technology names — no Algolia/Elasticsearch/Typesense until real scale demands it.

`display_order` (not timestamps) governs order for: projects, media, links, technologies where relevant, Currently entries, About links.

## 14. Migrations & Safety

Version-controlled migrations only, never manual production edits:
```
supabase/migrations/001_initial_schema.sql, 002_project_links.sql, ...
```
Before applying to production: review the migration, confirm destructive ops, verify RLS/FKs/indexes, test locally first. Seed data (example projects, technologies, Currently, About) must be clearly non-production and never overwrite real data.

**Schema evolution:** check for an existing field before adding a new one → update this doc → write migration → update app types → update UI → test. Never change the schema silently.

## 15. Non-Goals

Public users table, comments, likes, followers, messaging, notifications, activity feeds, analytics events, voting, social features, multi-tenant orgs, complex permissions, audit logs, AI-generated content storage. Add only if the product genuinely requires it later.

---

**Source of truth:** this file owns schema/data. Security principles → `TECHNICAL.md` §7. Product meaning of fields → `PRD.md`. When unsure, pick the simplest schema that satisfies the requirement — no speculative tables.