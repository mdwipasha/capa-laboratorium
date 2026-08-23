# AGENTS.md

## Project Archive — AI Agent Instructions

This file defines the rules an AI coding agent must follow when working on this project.

---

## 1. Read the Documentation First

Before making significant changes, read:

```text
docs/PRD.md
docs/DESIGN.md
docs/TECHNICAL.md
docs/DATABASE.md
docs/ROADMAP.md
```

These documents are the project's primary sources of truth.

Use them according to their responsibilities:

* `PRD.md` → Product requirements
* `DESIGN.md` → Visual and interaction rules
* `TECHNICAL.md` → Technical architecture
* `DATABASE.md` → Database structure and security
* `ROADMAP.md` → Development sequence

Do not invent requirements that are not documented.

---

# 2. General Rules

* Do not change the product's core direction without approval.
* Do not turn the project into a conventional portfolio.
* Do not introduce unnecessary features.
* Do not introduce unnecessary dependencies.
* Do not over-engineer the architecture.
* Prefer simple solutions that satisfy the requirement.
* Preserve existing functionality when implementing new features.
* Do not rewrite working systems without a clear reason.

---

# 3. Design Rules

Follow `DESIGN.md` strictly.

The interface should remain:

* modern
* experimental
* editorial
* interactive
* distinctive
* intentional

Avoid generic AI-generated website patterns.

Do not introduce:

* generic SaaS layouts
* generic developer portfolio sections
* excessive glassmorphism
* gradient blobs
* unnecessary 3D
* excessive rounded cards
* decorative animation without purpose
* generic stock imagery
* visual effects that reduce usability

When adding a new UI section, ask:

> Does this feel like part of the Project Archive, or could it belong to any generic developer website?

If the latter, reconsider the design.

---

# 4. Animation Rules

Animation is important but must remain purposeful.

Use animation to improve:

* navigation
* hierarchy
* discovery
* feedback
* transitions

Do not animate everything.

Prefer performant properties such as:

```text
transform
opacity
```

Respect:

```text
prefers-reduced-motion
```

Do not allow animation to interfere with usability.

---

# 5. Technical Rules

Follow `TECHNICAL.md`.

Prefer:

* Astro
* React where interaction requires it
* TypeScript
* Tailwind CSS
* Supabase
* Vercel

Do not replace the established stack without a strong technical reason.

Prefer server-rendered content over unnecessary client-side JavaScript.

Do not convert the entire application into a React SPA simply because React is available.

---

# 6. Database Rules

Follow `DATABASE.md`.

Before changing the database:

1. Understand the existing schema.
2. Check whether the requirement can use an existing field/table.
3. Avoid duplicate concepts.
4. Update `DATABASE.md` when the schema changes.
5. Create a migration.
6. Update application types.
7. Verify RLS.

Never make undocumented production schema changes.

Never expose privileged Supabase credentials to client-side code.

---

# 7. Security Rules

Never expose:

```text
SUPABASE_SERVICE_ROLE_KEY
GITHUB_TOKEN
```

to browser code.

Never:

* commit secrets
* hardcode credentials
* trust client-side admin state
* bypass RLS unnecessarily
* expose internal errors to public users
* expose stack traces in production

Admin authorization must be enforced server-side.

---

# 8. GitHub Integration Rules

GitHub integration must remain isolated from unrelated application logic.

Use the GitHub service/module for GitHub API operations.

Do not call GitHub APIs directly from arbitrary UI components.

GitHub failure must not break the entire archive.

Projects without GitHub repositories must remain fully functional.

Do not assume that the first GitHub release asset is automatically the correct download.

---

# 9. Component Rules

Create reusable components when they represent meaningful reusable behavior or structure.

Prefer:

```text
ProjectRow
ProjectCard
ProjectMeta
ProjectMedia
FilterBar
StatusBadge
```

Avoid excessive micro-abstractions.

Do not create separate components simply because two pieces of markup contain a few similar lines.

Keep components understandable.

---

# 10. State Management

Use the simplest state solution that works.

Prefer:

* Astro server data
* local React state
* URL parameters
* form state

Do not introduce a global state management library unless actual application complexity requires it.

---

# 11. Forms

Admin forms must:

* validate input
* show errors
* prevent accidental duplicate submissions
* provide loading feedback
* provide success feedback
* handle failure gracefully

Destructive actions should require deliberate confirmation where appropriate.

---

# 12. Content Rules

Project content must remain data-driven.

Do not hardcode individual project information into project components.

Bad:

```text
if project.slug === "capa-motion-studio" {
    ...
}
```

Prefer data-driven rendering.

A new project should be addable through the admin dashboard without changing frontend source code.

---

# 13. Responsive Rules

Every public feature must work on:

* desktop
* tablet
* mobile

Do not rely on hover as the only way to access important information.

Desktop-only interactions must have mobile alternatives.

---

# 14. Accessibility Rules

Use:

* semantic HTML
* keyboard-accessible controls
* visible focus states
* accessible labels
* meaningful alt text
* sufficient contrast
* reduced-motion support

Do not rely exclusively on:

* color
* hover
* animation
* custom cursor

for essential information.

---

# 15. Performance Rules

Avoid unnecessary:

* client-side JavaScript
* large dependencies
* unoptimized images
* continuous animation loops
* expensive layout animations
* third-party services

Use lazy loading and responsive media where appropriate.

Do not optimize blindly.

Measure when performance becomes a concern.

---

# 16. Dependency Rules

Before adding a package, check:

1. Is it actually necessary?
2. Can the existing stack solve the problem?
3. Can native browser functionality solve it?
4. Does it introduce significant complexity?
5. Is it maintained?
6. Does it provide enough value?

Avoid dependency sprawl.

---

# 17. Scope Rules

Do not implement future features unless explicitly requested.

Examples of features currently outside scope:

* comments
* likes
* public accounts
* followers
* messaging
* project submissions
* subscriptions
* payments
* social feeds
* AI-generated content
* multi-tenant architecture

If an idea appears during development, record it as a future consideration rather than automatically implementing it.

---

# 18. Phase Discipline

Follow `ROADMAP.md`.

Work on one phase at a time unless explicitly instructed otherwise.

Do not start later-phase polish while a foundational phase is broken.

Each completed phase must leave the project in a working state.

---

# 19. Validation

Before declaring a phase complete, run appropriate checks.

At minimum:

```text
Typecheck
Lint
Production Build
```

Run tests when applicable.

If validation fails:

* do not claim success
* identify the failure
* fix it when within scope
* otherwise report it clearly

---

# 20. Change Reporting

After meaningful implementation work, report:

```text
Phase:
Summary:

Changed:
- ...

Validation:
- Typecheck: PASS/FAIL
- Lint: PASS/FAIL
- Build: PASS/FAIL
- Tests: PASS/FAIL/N/A

Known Issues:
- ...

Next:
- ...
```

Keep reports concise and factual.

---

# 21. Documentation Synchronization

When implementation changes a documented architectural or product decision:

Update the relevant documentation.

Examples:

```text
Product behavior changed
→ PRD.md

Visual system changed
→ DESIGN.md

Architecture changed
→ TECHNICAL.md

Database changed
→ DATABASE.md

Development sequence changed
→ ROADMAP.md
```

Do not allow documentation to become misleading.

---

# 22. Conflict Resolution

When documents appear to conflict:

1. Identify the conflict.
2. Determine which document owns the decision.
3. Prefer the document responsible for that concern.
4. Do not silently override another document.
5. If the conflict affects product scope or architecture, report it before making a major change.

Ownership:

```text
PRD
→ Product behavior

DESIGN
→ Visual/interaction behavior

TECHNICAL
→ Implementation architecture

DATABASE
→ Data structure/security

ROADMAP
→ Development order
```

---

# 23. Coding Style

Prefer code that is:

* readable
* explicit
* maintainable
* typed
* reasonably modular

Avoid:

* clever one-liners that reduce readability
* unnecessary abstractions
* duplicated business logic
* deeply nested components
* unexplained magic values

Do not refactor unrelated code merely because it could theoretically be cleaner.

---

# 24. Minimal Change Principle

When fixing or implementing something:

> Make the smallest change that correctly solves the problem.

Do not rewrite unrelated files.

Do not introduce architecture for hypothetical future requirements.

Do not "clean up" unrelated code during feature implementation unless it directly blocks the work.

---

# 25. Final Rule

The goal is not to produce the most complicated implementation.

The goal is to produce:

> **A distinctive, fast, maintainable, dynamic project archive that feels intentionally designed.**

When uncertain:

```text
Check the docs.
Understand the existing implementation.
Choose the simplest solution.
Validate the result.
Do not invent complexity.
```
