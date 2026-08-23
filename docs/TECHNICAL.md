# Technical Specification

## Project Archive

> Technical architecture and implementation rules for the Project Archive.

This document defines **how the product should be built**.

It should remain aligned with `PRD.md` and `DESIGN.md`.

---

# 1. Technology Stack

## Frontend

* Astro
* React
* TypeScript
* Tailwind CSS

Astro should be the primary application framework.

React should only be used for components that require meaningful client-side interactivity.

Do not convert the entire application into a React SPA without a clear architectural reason.

---

## Backend & Database

Use:

* Supabase
* PostgreSQL
* Supabase Auth
* Supabase Storage where appropriate

Supabase should provide the primary persistent backend.

---

## Hosting

The public application should be deployable to:

* Vercel

The architecture should avoid infrastructure that requires a permanently running custom server unless absolutely necessary.

---

## Animation

Preferred approach:

* CSS transitions/animations
* Native browser APIs
* Motion for React where appropriate

Use additional animation libraries only when they provide a clear benefit.

Do not introduce GSAP or another large animation dependency merely because the website is animation-heavy.

---

## External Integration

Primary external integration:

* GitHub API

GitHub may be used for:

* repository information
* latest release information
* release assets
* downloadable application builds

The system should gracefully handle GitHub API failures.

---

# 2. Architectural Principles

## 2.1 Server First

Prefer server-rendered or statically rendered content.

Use client-side JavaScript only where it provides actual interactive value.

---

## 2.2 Progressive Enhancement

The website should remain usable even when non-essential JavaScript interactions fail.

Core content should remain accessible.

---

## 2.3 Data Driven UI

Project information must come from the database.

Do not hardcode project data into individual pages.

Example:

```text
Database
   ↓
Project query
   ↓
Project page
   ↓
Dynamic UI
```

Adding a new project should not require creating a new source file.

---

## 2.4 Separation of Concerns

Keep:

* UI
* data access
* authentication
* business logic
* external API integrations

separated.

Do not place database queries directly throughout presentation components.

---

# 3. Application Architecture

Recommended high-level architecture:

```text
                    ┌───────────────┐
                    │    Vercel     │
                    │    Astro      │
                    └───────┬───────┘
                            │
              ┌─────────────┴─────────────┐
              │                           │
        Public Pages                Admin Pages
              │                           │
              └─────────────┬─────────────┘
                            │
                       Supabase
                            │
              ┌─────────────┼─────────────┐
              │             │             │
           Postgres        Auth         Storage
              │
              │
          Project Data
```

GitHub API should be treated as an external integration rather than the primary database.

---

# 4. Rendering Strategy

Use Astro's rendering capabilities according to the content.

## Public Pages

Prefer:

* Static rendering where content changes infrequently
* Server-side rendering where dynamic data is required

Project pages may use dynamic server rendering when appropriate.

---

## Admin Pages

Admin pages are authenticated and interactive.

Use React islands where substantial client-side state is required.

Avoid turning the entire admin dashboard into unnecessary client-side JavaScript.

---

# 5. React Usage

React should be used for:

* interactive project editor
* complex filters
* command palette
* media manager
* drag/reorder interfaces
* complex admin interactions
* animation components requiring React state

React should generally NOT be required for:

* static headings
* project metadata
* simple links
* basic layout
* simple content sections
* static project pages

---

# 6. TypeScript

TypeScript should be used throughout the application.

Avoid:

```text id="d3h9xv"
any
```

unless there is a documented reason.

Prefer explicit types for:

* database records
* project types
* project statuses
* links
* media
* GitHub API responses
* admin forms

Shared domain types should be centralized rather than duplicated across components.

---

# 7. Environment Variables

Secrets must never be committed to the repository.

Expected environment configuration may include:

```text id="vntqti"
PUBLIC_SUPABASE_URL
PUBLIC_SUPABASE_ANON_KEY

SUPABASE_SERVICE_ROLE_KEY

GITHUB_TOKEN
```

Only variables that genuinely need to be public should use the `PUBLIC_` prefix.

Never expose:

```text id="7t9s7r"
SUPABASE_SERVICE_ROLE_KEY
GITHUB_TOKEN
```

to browser-side code.

---

# 8. Supabase Client Architecture

Use separate clients where necessary.

## Browser/Public Client

Use:

* Supabase URL
* Supabase anonymous/public key

For operations permitted by RLS.

---

## Server/Admin Client

Use privileged credentials only on the server.

The service role key must:

* never be sent to the browser
* never be embedded in client JavaScript
* never be committed to Git
* never be exposed through public API responses

---

# 9. Authentication

Use Supabase Auth.

The initial system only requires administrator authentication.

Public users should not need accounts.

Admin routes must verify authentication server-side.

Do not rely exclusively on client-side route guards.

---

# 10. Authorization

Authentication answers:

> Who is this user?

Authorization answers:

> Is this user allowed to perform this action?

The application must enforce both.

Admin operations should require appropriate authorization.

Do not assume that hiding an admin UI element provides security.

---

# 11. Route Structure

Recommended public routes:

```text
/
├── /projects
├── /projects/[slug]
├── /about
└── /404
```

Recommended admin routes:

```text
/admin
/admin/login
/admin/projects
/admin/projects/new
/admin/projects/[id]
/admin/about
/admin/currently
/admin/settings
```

The exact structure may evolve during implementation.

Do not create routes without a product requirement.

---

# 12. Project Data Flow

Public project:

```text
Request
   ↓
Astro route
   ↓
Server-side data access
   ↓
Supabase
   ↓
Project data
   ↓
Astro rendering
   ↓
HTML
```

Interactive enhancement:

```text
HTML
 ↓
React Island
 ↓
Client interaction
```

---

# 13. Admin Data Flow

Example:

```text
Admin
 ↓
Authenticated dashboard
 ↓
Form
 ↓
Validation
 ↓
Server-side operation
 ↓
Supabase
 ↓
Database
 ↓
Updated UI
```

Do not allow arbitrary unvalidated client payloads to directly mutate sensitive database records.

---

# 14. Validation

Validate input at the application boundary.

Validation should exist for:

* project creation
* project editing
* project links
* project media
* About content
* Currently entries

Validation should occur before database mutation.

Use a schema validation library only if it provides enough value for the project's complexity.

Do not introduce a validation dependency solely for a handful of trivial fields.

---

# 15. Slugs

Project URLs should use slugs.

Example:

```text id="7m3qrr"
/projects/capa-motion-studio
```

Slug requirements:

* lowercase
* URL-safe
* stable
* unique

Changing a project title should not automatically destroy an existing URL unless explicitly intended.

If slug changes are supported, consider redirects for previously published URLs.

---

# 16. Project Ordering

Projects should support explicit ordering.

Possible fields:

```text id="f3qk7w"
featured
display_order
created_at
updated_at
```

Do not rely solely on database insertion order.

The admin should be able to control featured/project ordering when necessary.

---

# 17. Media Architecture

Project media should be stored independently from project records.

Example:

```text id="5f8i0y"
Project
   │
   ├── Thumbnail
   ├── Screenshot
   ├── Screenshot
   ├── Video
   └── Screenshot
```

Media should include ordering information.

Images should be optimized before public delivery.

Use appropriate responsive image techniques.

---

# 18. GitHub Integration

GitHub integration should be isolated behind a dedicated service/module.

Example conceptual architecture:

```text id="2b1wst"
GitHub API
    ↓
GitHub Service
    ↓
Application Logic
    ↓
UI
```

Do not call GitHub APIs directly from arbitrary UI components.

---

## 18.1 Repository Information

The system may retrieve:

* repository name
* description
* URL
* default branch
* visibility where appropriate

Only information actually used by the product should be stored or displayed.

---

## 18.2 Releases

For projects that use GitHub Releases, the service may retrieve:

* latest release
* version/tag
* release date
* assets
* download URLs

The application should identify appropriate downloadable assets rather than blindly selecting the first file returned by GitHub.

---

## 18.3 GitHub API Failure

If GitHub is unavailable:

* project pages should continue working
* manually configured project links should remain usable
* download UI should show a clear fallback state

GitHub must not become a single point of failure for the entire website.

---

# 19. API Design

Avoid creating unnecessary API endpoints.

Astro server endpoints/actions or server-side functions should be used where appropriate.

API routes should only exist when there is a genuine client/server boundary.

Examples:

```text id="0dr7am"
/api/github/release
```

may be justified if client-side interaction requires it.

A simple server-rendered project page should not require a separate API endpoint merely to retrieve its own database data.

---

# 20. Error Handling

Errors should be handled at appropriate boundaries.

### User-facing errors

Show concise messages.

### Developer errors

Log useful diagnostic information server-side.

Never expose:

* stack traces
* database credentials
* service-role keys
* internal SQL
* GitHub tokens

to visitors.

---

# 21. Loading States

Loading states should exist where asynchronous interaction is visible.

Examples:

* GitHub release lookup
* media upload
* project save
* project deletion
* search/filter operations when asynchronous

Avoid adding loading spinners to synchronous operations unnecessarily.

---

# 22. Caching

Use caching where appropriate.

Potential candidates:

* public project data
* GitHub release information
* project media metadata

Do not introduce a dedicated caching infrastructure unless actual performance requirements justify it.

The initial implementation should remain simple.

---

# 23. GitHub Rate Limits

The application should avoid unnecessary GitHub API calls.

Do not request the same release information repeatedly on every client interaction.

Prefer:

* server-side fetching
* appropriate caching
* controlled revalidation

The exact caching strategy can evolve based on real usage.

---

# 24. Security Rules

Never:

* expose Supabase service role credentials
* expose GitHub tokens
* trust client-side admin state
* perform unrestricted database writes from public clients
* interpolate untrusted values into raw SQL
* commit `.env` files containing secrets

Use Supabase RLS for database-level protection.

---

# 25. Database Access

Database access should be centralized where practical.

Prefer:

```text id="w0u0h5"
lib/
└── db/
    ├── projects.ts
    ├── media.ts
    ├── links.ts
    └── currently.ts
```

over scattering raw queries throughout UI components.

The exact folder structure may change, but the separation principle should remain.

---

# 26. Suggested Source Structure

A reasonable starting structure:

```text id="2gq1hm"
src/
├── components/
│   ├── ui/
│   ├── archive/
│   ├── projects/
│   ├── about/
│   └── admin/
│
├── layouts/
│
├── pages/
│   ├── index.astro
│   ├── projects/
│   ├── about.astro
│   ├── admin/
│   └── api/
│
├── lib/
│   ├── supabase/
│   ├── github/
│   ├── db/
│   ├── validation/
│   └── utils/
│
├── types/
│
└── styles/
```

Do not treat this structure as immutable.

Change it when actual complexity requires it.

---

# 27. Component Architecture

Components should be grouped primarily by responsibility.

Example:

```text id="d6e0np"
components/
├── ui/
├── archive/
├── projects/
├── admin/
└── about/
```

Avoid:

```text id="q4n7sk"
components/
├── Card1
├── Card2
├── Card3
├── FancyCard
├── NewFancyCard
└── SuperFancyCard
```

Create reusable components when they represent meaningful reusable behavior or structure.

---

# 28. Styling Architecture

Tailwind CSS should be the primary styling system.

Avoid excessive one-off CSS.

Use shared design tokens for:

* colors
* spacing
* typography
* borders
* animation timing
* breakpoints

Global CSS should contain only genuinely global behavior.

---

# 29. Animation Architecture

Animations should be isolated from business logic.

Avoid mixing:

```text id="bqsm0m"
database mutation
+
animation orchestration
+
layout logic
```

inside one large component.

Prefer dedicated interaction/animation components when complexity increases.

Animations should primarily use performant properties:

* `transform`
* `opacity`

Avoid expensive continuous animations involving layout recalculation.

---

# 30. Client-Side State

Use client-side state only when needed.

Appropriate examples:

* modal state
* filters
* command palette
* editor state
* upload progress
* drag-and-drop ordering

Do not introduce global state management libraries unless application complexity genuinely requires one.

For the initial version, local React state and server-side data should be sufficient.

---

# 31. Forms

Admin forms should:

1. Validate input
2. Show useful errors
3. Prevent duplicate submissions
4. Provide loading states
5. Confirm destructive operations
6. Provide success feedback

Forms should not silently fail.

---

# 32. Destructive Operations

Deletion must require deliberate user interaction.

Examples:

* deleting project
* deleting media
* removing Currently entry

Use confirmation where appropriate.

Prefer soft-delete only if the product genuinely requires recovery/history.

Do not implement soft-delete automatically without a real requirement.

---

# 33. SEO Architecture

Public pages should generate metadata dynamically.

Project pages should derive:

```text id="v2y3jf"
title
description
canonical URL
Open Graph metadata
```

Admin routes should not be indexed.

---

# 34. Sitemap

The public website should generate a sitemap containing indexable public routes.

Project detail pages should be included automatically.

Admin routes must not appear in the sitemap.

---

# 35. Deployment

Primary deployment target:

```text id="k8ndz3"
Vercel
```

Production architecture should not require:

* VPS
* Docker server
* persistent Node process
* Redis
* background worker

unless a future requirement makes one necessary.

---

# 36. Local Development

The project should be runnable locally with a simple workflow.

Expected baseline:

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

Preview:

```bash
npm run preview
```

Validation commands should be documented in the repository.

---

# 37. Code Quality

Before considering a phase complete, run relevant checks.

At minimum:

```text id="r8p5zo"
Type checking
Linting
Production build
```

Tests should be added for meaningful business logic.

Do not create tests solely to inflate test coverage.

---

# 38. Dependency Rules

Before adding a dependency, consider:

1. Can native browser functionality solve it?
2. Can Astro solve it?
3. Can React solve it?
4. Can the existing stack solve it?
5. Is the dependency actively maintained?
6. Does it add significant bundle size?
7. Does it solve a real requirement?

Avoid dependency accumulation.

---

# 39. Performance Targets

The application should aim for:

* fast initial rendering
* minimal JavaScript on public pages
* optimized media
* efficient animations
* responsive interactions
* good Core Web Vitals

Performance should be validated with real measurements rather than assumptions.

---

# 40. Browser Support

Support modern browsers.

Primary targets:

* Chrome
* Edge
* Firefox
* Safari

Do not implement extensive support for obsolete browsers unless specifically required.

---

# 41. Accessibility

Implementation must follow the principles defined in `DESIGN.md`.

At minimum:

* semantic HTML
* keyboard navigation
* accessible forms
* focus management
* reduced-motion support
* sufficient contrast
* accessible names for controls

---

# 42. Technical Non-Goals

The initial architecture should NOT include:

* Microservices
* Kubernetes
* Redis
* Dedicated backend server
* GraphQL
* Event-driven architecture
* Message queues
* Complex state management
* Dedicated search infrastructure
* Dedicated analytics infrastructure
* AI backend
* Multi-tenant architecture

These technologies may be introduced later only when justified by an actual requirement.

---

# 43. Decision Rules

When choosing between multiple implementations:

### Prefer

1. Simpler architecture
2. Fewer dependencies
3. Server-side rendering
4. Existing infrastructure
5. Native platform capabilities
6. Maintainability
7. Performance

### Avoid

1. Premature optimization
2. Unnecessary abstractions
3. Unnecessary infrastructure
4. Over-engineering
5. Client-side JavaScript for static content

---

# 44. Technical Source of Truth

This document defines **how the application should be implemented**.

Use:

* `PRD.md` → What the product does
* `DESIGN.md` → How the product looks and behaves
* `TECHNICAL.md` → How the system is implemented
* `DATABASE.md` → How data is structured
* `ROADMAP.md` → How implementation is sequenced

When technical implementation conflicts with a documented product requirement, do not silently change the product.

Flag the conflict and choose the smallest implementation that satisfies the requirement.
