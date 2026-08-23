# Database Specification

## Project Archive

> Database structure, relationships, access rules, and data management conventions for the Project Archive.

This document defines **how persistent data is structured and protected**.

The database should remain simple, normalized where useful, and easy to evolve.

---

# 1. Database Technology

Use:

* PostgreSQL
* Supabase

Supabase provides:

* PostgreSQL database
* Authentication
* Row Level Security
* Storage where appropriate

The database is the primary source of truth for dynamic archive content.

---

# 2. Core Principles

The database should follow these principles:

1. Keep the schema simple.
2. Store reusable entities independently.
3. Avoid duplicating data unnecessarily.
4. Protect administrative operations with RLS.
5. Keep public reads simple and efficient.
6. Do not create tables for hypothetical features.
7. Prefer relational data over large JSON blobs when the data has meaningful relationships.
8. Keep project content flexible enough for future growth.

---

# 3. Entity Overview

Initial entities:

```text
projects
    │
    ├── project_links
    │
    ├── project_media
    │
    └── project_technologies

currently_entries

about_content
```

Authentication is handled by:

```text
Supabase Auth
```

The initial product does not require a custom users table for public visitors.

---

# 4. Projects

Table:

```text id="x2y7pd"
projects
```

Purpose:

Stores the primary information for every archived project.

Recommended fields:

```text id
title
slug
description
content
type
status
year
featured
display_order
thumbnail_url
github_repository
created_at
updated_at
```

---

## 4.1 ID

```text id
uuid
primary key
```

Use UUIDs rather than sequential public IDs.

The ID should not be exposed as the primary public identifier.

---

## 4.2 Title

```text title
text
not null
```

The display name of the project.

Example:

```text
Capa Motion Studio
```

---

## 4.3 Slug

```text slug
text
not null
unique
```

Used for public URLs.

Example:

```text
capa-motion-studio
```

Requirements:

* lowercase
* URL-safe
* unique

---

## 4.4 Description

```text description
text
not null
```

Short project description.

This is intended for:

* project cards
* archive listings
* metadata
* project page introduction

---

## 4.5 Content

```text
content
text
nullable
```

Long-form project content.

This may contain the detailed explanation displayed on the project page.

The initial implementation can use Markdown-compatible content if desired.

Do not create a full CMS/editor system unless required.

---

## 4.6 Type

```text
type
project_type
not null
```

Initial values:

```text
web
desktop
mobile
game
tool
experiment
other
```

Use a PostgreSQL enum if the implementation benefits from strict constraints.

The application should still be designed so additional types can be introduced later.

---

## 4.7 Status

```text
status
project_status
not null
```

Initial values:

```text
live
building
archived
experiment
wip
abandoned
```

Status is separate from type.

Example:

```text
type: desktop
status: live
```

---

## 4.8 Year

```text
year
integer
nullable
```

Represents the primary project year.

Do not use a date field when only a year is required.

---

## 4.9 Featured

```text
featured
boolean
not null
default false
```

Determines whether the project can appear in featured sections.

---

## 4.10 Display Order

```text
display_order
integer
not null
default 0
```

Used for explicit ordering.

Lower values should appear first when sorting by display order.

Do not depend on insertion order.

---

## 4.11 Thumbnail

```text
thumbnail_url
text
nullable
```

Optional project thumbnail.

The database should store the URL/reference, not binary image data.

---

## 4.12 GitHub Repository

```text
github_repository
text
nullable
```

Optional repository reference.

Example:

```text
mdwipasha/capa-motion-studio
```

This field allows GitHub integration without requiring every project to have a repository.

If more complex GitHub integration is later required, repository metadata should be handled separately rather than continuously expanding the projects table.

---

# 5. Project Links

Table:

```text id="47jlvb"
project_links
```

Purpose:

Stores external links associated with a project.

A project can have zero or many links.

---

## 5.1 Fields

```text id
project_id
type
label
url
display_order
created_at
```

Recommended types:

```text
production
github
demo
documentation
download
android
ios
other
```

---

## 5.2 Relationship

```text id="qf3q0u"
projects
    1
    │
    └─────── *
        project_links
```

When a project is deleted, its links should also be deleted.

Use an appropriate foreign key with cascading behavior.

---

# 6. Project Media

Table:

```text id="7e4qj8"
project_media
```

Purpose:

Stores screenshots, videos, and other project media.

A project can have zero or many media items.

---

## 6.1 Fields

```text id
project_id
type
url
thumbnail_url
alt
caption
display_order
created_at
```

Possible media types:

```text
image
video
```

Additional media types may be added later.

---

## 6.2 Relationship

```text id="e1j4gq"
projects
    1
    │
    └─────── *
        project_media
```

Deleting a project should remove its associated media references.

---

# 7. Project Technologies

Table:

```text id="9p2v7n"
project_technologies
```

Purpose:

Associates projects with technologies.

A project can use many technologies.

A technology can be associated with many projects.

---

## 7.1 Recommended Structure

Instead of storing:

```text
technologies = "Astro, React, Supabase"
```

inside the project record, use a relational structure.

Tables:

```text
technologies
project_technologies
```

---

## 7.2 Technologies

Table:

```text id="p4tq7d"
technologies
```

Fields:

```text
id
name
slug
created_at
```

Example:

```text
Astro
React
TypeScript
Supabase
Tailwind CSS
```

---

## 7.3 Project Technologies

Fields:

```text id
project_id
technology_id
```

Relationship:

```text id="7q8n5s"
projects
    *
    │
    └──── project_technologies ────*
                                      │
                                  technologies
```

The combination of:

```text
project_id
technology_id
```

should be unique.

This prevents duplicate technology associations.

---

# 8. Currently Entries

Table:

```text id="4q8v1p"
currently_entries
```

Purpose:

Stores dynamic "Currently" information.

---

## 8.1 Fields

```text id
category
title
description
url
active
display_order
created_at
updated_at
```

Possible categories:

```text
building
exploring
learning
working
listening
reading
experimenting
other
```

---

## 8.2 Active State

```text
active
boolean
not null
default true
```

Only active entries should appear publicly.

This allows old entries to remain stored without appearing on the public website.

---

# 9. About Content

Table:

```text id="q7z2v5"
about_content
```

The About section does not need to be over-engineered.

A single-row content model is sufficient for the initial implementation.

---

## 9.1 Fields

```text
id
name
headline
bio
location
website_url
updated_at
```

Additional social links should not require modifying the table repeatedly.

If multiple external links are required, use a separate table.

---

# 10. About Links

Optional table:

```text id="5g6d8k"
about_links
```

Fields:

```text id
label
type
url
display_order
active
```

Possible types:

```text
github
linkedin
twitter
instagram
website
other
```

This allows links to be managed from the admin dashboard.

---

# 11. Authentication

Authentication should use:

```text
Supabase Auth
```

The application should not create its own password storage system.

The initial product only requires administrator authentication.

Public visitors do not require accounts.

---

# 12. Admin Authorization

Do not assume every authenticated Supabase user is an administrator.

The application should have a reliable method for determining admin authorization.

Possible initial approaches include:

* explicit admin allowlist
* server-side admin configuration
* dedicated profile/role record

The chosen implementation should be documented in `TECHNICAL.md` once finalized.

Do not build a complex role-management system for the initial version.

---

# 13. Row Level Security

RLS is mandatory.

Public visitors should have read access only to data intended to be public.

Administrators should have appropriate mutation access.

Conceptually:

```text id="s0t7wz"
PUBLIC
  │
  └── SELECT public content

ADMIN
  │
  ├── SELECT
  ├── INSERT
  ├── UPDATE
  └── DELETE
```

Never rely exclusively on frontend route protection.

---

# 14. Public Data Rules

Public visitors may read:

* published projects
* project links
* project media
* project technologies
* active Currently entries
* public About content

The database should not expose private administrative data.

---

# 15. Project Visibility

The initial schema does not require a separate `published` field unless the product later needs draft projects.

For the initial version:

* Projects stored in the database are considered public unless another explicit visibility requirement is introduced.

If draft functionality becomes necessary, add a dedicated visibility state rather than overloading `status`.

Do not use:

```text
status = draft
```

because `status` describes the project's lifecycle, not publication visibility.

---

# 16. Foreign Keys

Relationships should use foreign keys.

Recommended:

```text id="z1p0t6"
project_links.project_id
    → projects.id

project_media.project_id
    → projects.id

project_technologies.project_id
    → projects.id

project_technologies.technology_id
    → technologies.id
```

Use cascading deletion where deleting the parent should logically remove the child relationship.

---

# 17. Indexes

Add indexes where they support actual queries.

Recommended initial indexes:

```text id="c4m4h0"
projects.slug
projects.type
projects.status
projects.year
projects.featured
projects.display_order

project_links.project_id
project_media.project_id
project_technologies.project_id
project_technologies.technology_id

currently_entries.active
currently_entries.display_order
```

Do not add indexes to every column automatically.

---

# 18. Timestamps

Most mutable entities should contain:

```text
created_at
updated_at
```

Use database-generated timestamps where possible.

Recommended:

```text
created_at
timestamptz
default now()
```

For `updated_at`, use a database trigger or controlled application logic.

---

# 19. Data Integrity

The database should enforce important constraints.

Examples:

* project slug must be unique
* project title must not be empty
* project type must be valid
* project status must be valid
* project link URL must not be empty
* project technology relationships must be unique

Do not depend exclusively on frontend validation.

---

# 20. URL Storage

External URLs should be stored as text.

Examples:

```text
https://example.com
https://github.com/user/repository
```

The application should validate URLs before saving them.

Do not store URLs in database fields that are unnecessarily specific to one provider.

---

# 21. GitHub Release Data

Do not store GitHub release data permanently in the primary project table unless there is a clear caching requirement.

GitHub release information is external data.

Preferred initial approach:

```text id="zqj4e4"
projects.github_repository
            ↓
GitHub API
            ↓
Latest release
            ↓
Public UI
```

If caching is introduced later, use a dedicated release cache model.

Do not prematurely create:

```text
github_releases
github_assets
github_repository_metadata
```

unless actual requirements justify them.

---

# 22. Storage

Supabase Storage may be used for project media.

Recommended conceptual structure:

```text id="v4h8s8"
project-media/
    project-id/
        thumbnail
        screenshots/
        videos/
```

The exact bucket structure can be finalized during implementation.

Public media should use appropriate access policies.

---

# 23. Media References

The database should store media metadata and references.

Do not store binary media directly inside PostgreSQL.

Example:

```text id="x9o3fy"
project_media.url
```

points to the actual media object.

---

# 24. Deletion Rules

Deleting a project should normally delete:

* project links
* project media references
* project technology relationships

Technologies themselves should not be deleted automatically merely because one project was deleted.

The same technology may belong to other projects.

---

# 25. Ordering

The following entities may require explicit ordering:

* projects
* project media
* project links
* project technologies where presentation order matters
* Currently entries
* About links

Use:

```text
display_order
```

where necessary.

Do not use timestamps as a substitute for intentional ordering.

---

# 26. Search

Initial project search can use PostgreSQL queries.

Search may target:

* title
* description
* content
* technology names

Do not introduce Algolia, Elasticsearch, Typesense, or another dedicated search system for the initial version.

A dedicated search system can be considered only when real scale requires it.

---

# 27. Database Migrations

All schema changes must be reproducible.

Use migration files rather than manually changing production tables.

Every structural database change should be represented in version-controlled migrations.

Example conceptual structure:

```text
supabase/
└── migrations/
    ├── 001_initial_schema.sql
    ├── 002_project_links.sql
    └── ...
```

Migration naming conventions should remain consistent.

---

# 28. Seed Data

Development may include seed data for:

* example projects
* technologies
* Currently entries
* About content

Seed data must be clearly distinguishable from real production content.

Do not accidentally overwrite production data during local development.

---

# 29. Production Safety

Before applying database migrations to production:

1. Review the migration.
2. Confirm destructive operations.
3. Verify RLS policies.
4. Verify foreign keys.
5. Verify indexes.
6. Test the affected functionality locally.

Never casually run destructive SQL against production.

---

# 30. Schema Evolution

The database should evolve incrementally.

When a new requirement appears:

1. Check whether an existing field/model already represents it.
2. Avoid duplicating existing concepts.
3. Update `DATABASE.md`.
4. Create a migration.
5. Update application types.
6. Update affected UI.
7. Test existing functionality.

Do not silently change the schema without documenting the change.

---

# 31. Initial Schema Summary

The initial database should remain approximately:

```text
projects
│
├── project_links
├── project_media
└── project_technologies
        │
        └── technologies

currently_entries

about_content
└── about_links
```

Authentication:

```text
Supabase Auth
```

Storage:

```text
Supabase Storage
```

External releases:

```text
GitHub API
```

---

# 32. Database Non-Goals

The initial database should NOT include:

* public users table
* comments
* likes
* followers
* messaging
* notifications
* activity feeds
* analytics events
* project voting
* social interactions
* multi-tenant organizations
* complex permissions
* audit logs
* AI-generated content storage

These can be introduced later if the product actually requires them.

---

# 33. Source of Truth

This document defines **how persistent data is structured and protected**.

Use:

* `PRD.md` → Product requirements
* `DESIGN.md` → Visual and interaction requirements
* `TECHNICAL.md` → Application architecture
* `DATABASE.md` → Database structure and access rules
* `ROADMAP.md` → Implementation order

If a database requirement is unclear, prefer the simplest schema that satisfies the product requirement.

Do not create additional tables, relationships, or infrastructure merely for hypothetical future features.
