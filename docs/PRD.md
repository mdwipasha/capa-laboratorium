# Product Requirements Document

## Project Archive

> A dynamic archive of projects built by Pasha.
>
> This is **not a traditional developer portfolio**. It is a living, browsable archive of web applications, desktop applications, mobile applications, experiments, tools, and other projects.

---

## 1. Product Vision

Project Archive is a personal digital archive for documenting and showcasing projects that have been built, experimented with, shipped, abandoned, or maintained.

The primary goal is to make the collection of projects:

* easy to explore
* easy to maintain
* visually distinctive
* dynamically manageable
* useful as a permanent home for future projects

The website should feel more like an **interactive digital archive / project laboratory** than a conventional portfolio.

The project archive must be designed so new projects can be added through the admin dashboard without requiring manual frontend development.

---

## 2. Product Positioning

### This is

* A project archive
* A digital collection of things built
* A browsable project database
* A place to discover previous and current projects
* A permanent home for project links and resources

### This is not

* A traditional portfolio
* A resume website
* A SaaS landing page
* A collection of generic skill cards
* A freelance service website
* A "hire me" website

Avoid presenting the product around skills, experience percentages, testimonials, or generic developer marketing language.

The projects themselves are the primary content.

---

## 3. Target Users

### Primary User

The owner of the archive.

The owner should be able to:

* add projects
* edit projects
* remove projects
* change project status
* upload project media
* manage project links
* manage project metadata
* update personal information
* update currently-building information
* manage featured projects

### Secondary Users

Visitors who want to:

* browse projects
* discover individual projects
* understand what a project does
* visit a production website
* access a GitHub repository
* download desktop/mobile applications
* learn more about the person behind the projects

Visitors do not need an account to browse the public archive.

---

# 4. Core Concepts

## 4.1 Project

A project is the primary entity in the archive.

A project may represent:

* Web application
* Website
* Desktop application
* Mobile application
* Tool
* Experiment
* Game
* Library
* Other software project

Each project can have its own:

* title
* slug
* description
* status
* type
* year
* technologies
* media
* links
* detailed content
* featured state

---

## 4.2 Project Types

The initial project types should include:

* `web`
* `desktop`
* `mobile`
* `game`
* `tool`
* `experiment`
* `other`

The system should allow additional types to be introduced later without requiring a major architectural rewrite.

---

## 4.3 Project Status

Projects can have one of the following statuses:

* `live`
* `building`
* `archived`
* `experiment`
* `wip`
* `abandoned`

The status should be visible where appropriate and can be used for filtering.

---

# 5. Public Website

## 5.1 Homepage

The homepage should introduce the archive rather than behave like a traditional portfolio landing page.

The homepage should contain:

### Hero

A strong introduction to the archive.

The hero should communicate:

* what the archive is
* who created it
* that it contains projects and experiments

The hero should prioritize typography, interaction, and motion rather than generic marketing copy.

---

### Featured Projects

Display a curated selection of projects marked as featured by the administrator.

Featured projects should have a stronger visual presentation than normal archive entries.

The number of featured projects should not be hardcoded into the database model.

---

### Archive Preview

Show a preview of the project collection.

Users should be able to navigate from this section to the complete project archive.

---

### Currently

A dynamic section showing what is currently being built, explored, learned, or worked on.

Examples:

* Current project
* Current exploration
* Current technology
* Current interest

This content must be editable through the admin dashboard.

---

### About Preview

A short introduction to the person behind the archive.

Provide navigation to the complete About page.

---

## 5.2 Project Archive

Route:

`/projects`

The archive is the main browsing interface.

Users should be able to:

* view all projects
* filter by project type
* filter by status
* filter by year
* search projects
* sort projects
* open project details

The archive must work well with both a large and small number of projects.

Do not assume that the archive will permanently contain only a handful of projects.

---

## 5.3 Project Detail

Route:

`/projects/[slug]`

Each project receives its own dedicated page.

A project detail page should be capable of displaying:

* Project title
* Project type
* Project status
* Year
* Description
* Detailed project content
* Technologies
* Screenshots
* Videos where available
* Project links
* Download links where available

The page should adapt based on the available project data.

Do not display empty sections simply because the underlying field does not exist.

---

# 6. Project Links

Projects can have multiple links.

Supported link types should include:

* Production website
* GitHub repository
* Demo
* Documentation
* Download
* Other

The UI should adapt to the project type.

### Web Project

Typical links:

* Open Website
* GitHub

### Desktop Project

Typical links:

* Download
* GitHub

### Mobile Project

Typical links may include:

* Android
* iOS
* GitHub

### Experiment

Links are optional.

A project should never require a production URL.

---

# 7. GitHub Release Integration

Desktop and mobile applications may distribute downloadable builds through GitHub Releases.

The system should support GitHub repository-based release information.

Where practical, the archive should be able to retrieve:

* latest release version
* release date
* release assets
* downloadable files

The public website should be able to present a clear "Download Latest Release" action.

The exact GitHub integration architecture is defined in `TECHNICAL.md`.

GitHub integration must not prevent manually configured links from being used when necessary.

---

# 8. About

Route:

`/about`

The About page should introduce the person behind the archive.

It may contain:

* Name
* Short introduction
* Biography
* Areas of interest
* Technologies
* Timeline
* External links
* Social links
* Contact information where appropriate

The About page should not become a conventional resume.

The presentation should remain consistent with the archive's visual identity.

About content must be manageable without modifying source code.

---

# 9. Currently Section

The archive should support dynamic "Currently" information.

Possible categories:

* Building
* Exploring
* Learning
* Working
* Listening
* Reading
* Experimenting

The exact categories may evolve.

The administrator should be able to:

* create entries
* edit entries
* remove entries
* enable/disable entries
* reorder entries

Only active entries should appear publicly.

---

# 10. Admin Dashboard

Route:

`/admin`

The admin dashboard is the management interface for the archive.

It must require authentication.

The dashboard should provide:

### Overview

Display useful high-level information such as:

* total projects
* live projects
* archived projects
* experiments
* recent updates

The dashboard should remain lightweight.

Avoid unnecessary analytics unless they become an actual product requirement.

---

### Project Management

Administrators should be able to:

* view projects
* create projects
* edit projects
* delete projects
* duplicate projects if useful
* change status
* change type
* mark projects as featured
* reorder projects
* manage project media
* manage project links

---

### Project Editor

The project editor should expose fields appropriate to the selected project type.

For example:

```text
Web
├── Production URL
└── Repository

Desktop
├── Download
└── Repository

Mobile
├── Android
├── iOS
└── Repository
```

The editor should avoid forcing irrelevant fields onto every project.

---

### About Management

Administrators should be able to edit the About page content.

---

### Currently Management

Administrators should be able to manage Currently entries.

---

# 11. Media

Projects can contain multiple media items.

Supported media may include:

* Images
* Screenshots
* Videos
* Project thumbnails

Media should be associated with projects rather than hardcoded into project pages.

The system should support ordering media items.

---

# 12. Search

The archive should provide project search.

Search should be able to match relevant project information such as:

* title
* description
* technologies
* tags where implemented

Search should be fast and should not require a complex external search service for the initial version.

---

# 13. Filtering

The archive should support filtering by:

* Project type
* Status
* Year

Additional filters may be introduced later if they provide real value.

Do not add filters simply because the database contains a field that could theoretically be filtered.

---

# 14. Responsive Experience

The website must work across:

* Desktop
* Tablet
* Mobile

The experience should not simply be a desktop layout scaled down to mobile.

Important interactions must have mobile-friendly equivalents.

Animations should respect device capabilities and user preferences.

---

# 15. Animation & Interaction

Animation is a core part of the product experience.

The website should use:

* page transitions
* scroll-based motion
* hover interactions
* cursor interactions where appropriate
* project reveal animations
* micro-interactions
* smooth state transitions

However:

> Animation must support the experience rather than exist only for visual spectacle.

Avoid excessive animation that:

* makes navigation difficult
* reduces readability
* slows down interaction
* causes motion sickness
* interferes with accessibility

Respect `prefers-reduced-motion`.

The exact visual and motion system is defined in `DESIGN.md`.

---

# 16. Authentication

Only administrators need authentication.

Public visitors:

* do not need an account
* do not need to log in
* can browse all public projects

Admin authentication should be handled securely.

The initial product does not require:

* public user accounts
* comments
* likes
* social profiles
* user-generated projects

These are explicitly outside the initial scope.

---

# 17. SEO

The public website should provide basic SEO support.

Each project page should be capable of generating:

* title
* description
* canonical URL
* Open Graph metadata
* appropriate structured metadata where useful

Project pages should be indexable when publicly available.

Admin pages must not be indexed.

---

# 18. Performance

Despite the animation-heavy design, the website should remain performant.

Priorities:

1. Fast initial page load
2. Optimized media
3. Minimal JavaScript
4. Progressive enhancement
5. Efficient animations
6. Good mobile performance

Astro's server/static rendering capabilities should be used wherever possible.

Do not ship large client-side JavaScript bundles for interactions that can be implemented with CSS or lightweight client-side logic.

---

# 19. Accessibility

The archive must maintain reasonable accessibility standards.

Requirements include:

* semantic HTML
* keyboard navigation
* visible focus states
* accessible buttons and links
* appropriate image alt text
* sufficient text contrast
* reduced-motion support
* usable mobile interactions

Visual experimentation must not make the website unusable.

---

# 20. Security

The admin dashboard is private.

Requirements:

* authenticated admin access
* protected admin routes
* server-side authorization
* appropriate database access policies
* no sensitive credentials exposed to the client
* environment secrets must remain server-side

The public client must never receive privileged database credentials.

---

# 21. Initial Non-Goals

The initial version will NOT include:

* Public user accounts
* Social networking
* Comments
* Likes
* Followers
* Messaging
* Public project submissions
* Blog/CMS
* Newsletter
* Payment system
* Subscription system
* Complex analytics
* AI-generated project descriptions
* AI-generated project images
* Multi-admin organization management

These features may be reconsidered in the future, but should not influence the initial architecture.

---

# 22. Product Principles

The following principles should guide implementation.

### 1. Projects First

The projects are the product.

### 2. Archive, Not Portfolio

Do not turn the website into a generic developer portfolio.

### 3. Dynamic by Default

Content that may change should be manageable through the admin dashboard.

### 4. Simple Infrastructure

Prefer free or low-cost infrastructure and services.

### 5. Avoid Unnecessary Dependencies

Every dependency should have a clear purpose.

### 6. Animation With Purpose

Motion should improve navigation, hierarchy, or discovery.

### 7. No AI Slop

Avoid generic visual patterns commonly associated with automatically generated websites.

### 8. Maintainability Over Cleverness

The system should remain understandable and easy to modify.

### 9. Future-Proof, Not Overengineered

Design the foundations so the archive can grow, but do not build infrastructure for hypothetical requirements.

### 10. Ship Incrementally

Build and validate the product phase by phase.

---

# 23. Definition of Success

The project is successful when:

* Visitors immediately understand that this is a project archive.
* Visitors can easily discover projects.
* Every project can have its own detail page.
* Projects can represent different application types.
* Relevant project links are easy to access.
* Desktop/mobile applications can expose downloadable releases.
* The administrator can manage the archive without editing source code.
* New projects can be added without modifying the frontend architecture.
* The website feels distinctive and intentionally designed.
* Animation enhances the experience without destroying usability.
* The site remains performant and responsive.
* The system can continue growing as more projects are created.

---

## 24. Source of Truth

This document defines **what the product should do**.

When implementation decisions conflict with product requirements:

1. Follow `PRD.md` for product behavior.
2. Follow `DESIGN.md` for visual and interaction behavior.
3. Follow `TECHNICAL.md` for implementation architecture.
4. Follow `DATABASE.md` for data structure and database rules.
5. Follow `ROADMAP.md` for implementation order.

If a requirement is unclear, do not invent a major feature.

Prefer the simplest implementation that satisfies the documented requirement.
