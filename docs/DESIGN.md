# Design System & Visual Direction

## Project Archive

> The visual identity of Project Archive should feel like an interactive digital archive, creative laboratory, and piece of software — not a conventional developer portfolio.

---

# 1. Design Philosophy

The website must feel:

* Modern
* Experimental
* Editorial
* Technical
* Personal
* Intentional
* Interactive
* Slightly unconventional

The design should feel **designed by a developer with a strong visual point of view**, not generated from a generic website template.

The primary design principle is:

> **Make the archive itself feel like an artifact.**

The interface should encourage exploration.

---

# 2. Core Visual Direction

The visual language should combine elements of:

* Digital archive
* Editorial design
* Modern brutalism
* Experimental web design
* Software interfaces
* Contemporary typography
* Minimalist information systems

The design should prioritize:

1. Typography
2. Composition
3. Motion
4. Interaction
5. Information hierarchy

Visual decoration comes after those elements.

---

# 3. Explicitly Avoid

The following patterns should generally NOT be used.

## Generic AI/Web Template Patterns

Avoid:

* Generic SaaS layouts
* Generic developer portfolio templates
* Generic hero sections
* "Hello, I'm a passionate developer" messaging
* Generic "Build / Design / Deploy" sections
* Skill percentage bars
* Floating gradient blobs
* Random 3D objects
* AI-generated illustrations
* Generic laptop mockups
* Generic device mockups
* Stock photography
* Fake testimonials
* Fake statistics
* Excessive dashboard-style cards

---

## Visual Trends to Avoid

Avoid excessive use of:

* Glassmorphism
* Neon glow
* Purple/blue gradient backgrounds
* Huge rounded cards
* Excessive shadows
* Excessive blur
* Excessive gradients
* Decorative noise everywhere
* Floating elements without purpose
* Excessive pills
* Excessive border-radius
* "Cyberpunk" aesthetics without a reason

These patterns may be used sparingly when they serve a clear design purpose, but they must not define the entire interface.

---

# 4. Visual Personality

The interface should feel closer to:

```text
Digital Archive
+
Editorial Publication
+
Experimental Software
```

than:

```text
SaaS Landing Page
+
Developer Portfolio
```

The website should have a strong visual identity even when images are removed.

Typography, spacing, layout, and interaction should still make the website recognizable.

---

# 5. Layout System

The layout should use a strong grid.

The grid can intentionally become asymmetric when appropriate.

Avoid making every section:

```text
[ Card ][ Card ][ Card ]
```

Use different compositions such as:

```text
[ Large Project ]

              [ Small Project ]
              [ Small Project ]
```

or:

```text
[01]

                PROJECT TITLE

                Description

[ IMAGE / MEDIA ]
```

or:

```text
PROJECTS                    27

────────────────────────────────

01    PROJECT NAME
      TYPE / YEAR

02    PROJECT NAME
      TYPE / YEAR

03    PROJECT NAME
      TYPE / YEAR
```

Layouts should be varied but remain consistent with the same underlying design system.

---

# 6. Spacing

Use a consistent spacing scale.

Prefer generous whitespace around major sections.

The interface should not feel cramped.

Large sections should have enough visual breathing room to create hierarchy.

Avoid:

* arbitrary spacing values everywhere
* excessive padding inside small components
* large empty spaces with no compositional purpose

Spacing should communicate hierarchy.

---

# 7. Typography

Typography is one of the primary visual elements of the website.

Use a maximum of:

* 1 primary typeface family
* 1 optional secondary/display typeface

Avoid using many fonts.

Typography should create contrast through:

* size
* weight
* tracking
* case
* line height
* alignment

rather than constantly switching fonts.

---

## 7.1 Display Typography

Large typography may be used for:

* Hero statements
* Section titles
* Project names
* Archive counters

Large text should feel intentional and editorial.

Avoid oversized typography that becomes unreadable on mobile.

---

## 7.2 Metadata Typography

Metadata should feel technical and compact.

Examples:

```text
WEB
2026
LIVE
ASTRO
SUPABASE
```

Metadata may use:

* uppercase
* tighter tracking
* smaller font size
* monospace or technical typography

---

# 8. Color System

The color system should be intentionally restrained.

Start with:

* Primary background
* Primary foreground
* Secondary foreground
* Border
* Muted surface
* Accent

Use a neutral base with a distinctive accent.

The exact colors should be selected during implementation based on the final visual direction.

Do not automatically default to:

```text
black + purple gradient + white
```

The accent should feel intentional and personal.

---

## 8.1 Accent Usage

Accent colors should be used for:

* Interactive states
* Important metadata
* Active filters
* Status indicators
* Small visual highlights

Do not use the accent color on every component.

---

# 9. Borders & Surfaces

Borders should be an important part of the visual language.

Use borders to establish:

* project rows
* archive sections
* metadata areas
* navigation boundaries
* editorial divisions

Prefer clear structural boundaries over excessive shadows.

Cards do not always need a background surface.

A project can simply exist as:

```text
────────────────────────────────────
01

PROJECT TITLE
Description

WEB · 2026 · LIVE
────────────────────────────────────
```

---

# 10. Border Radius

Use restrained corner rounding.

The interface should not consist entirely of:

```text
border-radius: 9999px
```

or large rounded cards.

Sharp and lightly rounded elements can coexist.

Use rounded corners only where they improve usability or create intentional contrast.

---

# 11. Project Archive Interaction

The project archive should feel interactive.

Possible interactions:

### Hover

When hovering a project:

* typography may shift
* metadata may reveal additional information
* thumbnail may appear
* image may move slightly
* background may change
* cursor interaction may occur

Avoid triggering multiple aggressive animations simultaneously.

---

## 11.1 Project Preview

A project preview may follow the cursor.

Example concept:

```text
Cursor
   ↓

PROJECT NAME

          ┌─────────────────┐
          │                 │
          │ PROJECT IMAGE   │
          │                 │
          └─────────────────┘
```

The preview should disappear when the pointer leaves the project.

On touch devices, replace hover-dependent behavior with tap or static previews.

---

# 12. Homepage Hero

The hero should not look like a conventional SaaS hero.

Avoid:

```text
Build beautiful digital experiences.

I am a developer specializing in...
[Hire Me]
```

Prefer something closer to:

```text
PROJECT
ARCHIVE

Things I've built,
broken,
rebuilt,
and shipped.
```

The final copy can change, but the principle should remain:

**Introduce the archive, not the developer's résumé.**

---

# 13. Navigation

Navigation should remain minimal.

Possible structure:

```text
P / ARCHIVE

PROJECTS
ABOUT
NOW

                [SEARCH]
```

Do not create a large navigation bar with unnecessary items.

The navigation should remain visible enough to be useful without dominating the screen.

---

# 14. Command/Search Interface

A command palette may be implemented as a progressive enhancement.

Possible trigger:

```text
⌘ K
```

or:

```text
CTRL K
```

The command interface may provide:

* Search projects
* Go to Projects
* Go to About
* Go to Currently
* Random Project
* Filter project type

The command palette should remain lightweight.

It should not become an entire application inside the website.

---

# 15. Project Detail Design

Project detail pages should feel editorial rather than like product landing pages.

A recommended hierarchy:

```text
PROJECT TYPE
YEAR

PROJECT TITLE

Short description

[ PRIMARY LINK ]

────────────────────────

MEDIA

────────────────────────

ABOUT THE PROJECT

────────────────────────

TECHNOLOGIES

────────────────────────

PROJECT LINKS

────────────────────────
```

The project title should receive strong visual emphasis.

Metadata should remain easy to scan.

---

# 16. Project Media

Media should be treated as part of the storytelling.

Do not simply create a uniform gallery grid for every project.

Possible layouts:

* Full-width image
* Large image + small image
* Horizontal gallery
* Editorial image placement
* Video
* Image sequence

The layout should adapt to the content.

Images should be optimized before delivery.

---

# 17. Status Indicators

Project status can use subtle visual indicators.

Example:

```text
● LIVE
○ ARCHIVED
◐ BUILDING
△ EXPERIMENT
```

Do not rely only on color to communicate status.

Text labels must remain available.

---

# 18. Currently Section

The Currently section should feel like a live snapshot rather than a dashboard.

Example:

```text
CURRENTLY

BUILDING
Capa Motion Studio

EXPLORING
Realtime applications

LEARNING
Systems architecture
```

Use typography and composition rather than many cards.

---

# 19. About Page

The About page should feel personal but restrained.

Avoid turning it into a résumé.

Possible structure:

```text
ABOUT

MUHAMAD DWI PASHA

Short introduction

────────────────────

INTERESTS

WEB
SOFTWARE
AI
MARKETS
SYSTEMS

────────────────────

TIMELINE

2024
...

2025
...

2026
...
```

The visual treatment should match the rest of the archive.

---

# 20. Animation Philosophy

Animation is a core part of the design.

However:

> **Motion should communicate change, hierarchy, or interaction.**

Do not animate elements merely because an animation library is available.

---

## 20.1 Animation Categories

### Page Transitions

Use subtle transitions when navigating between pages.

Purpose:

* create continuity
* make navigation feel intentional

---

### Reveal Animations

Use when content enters the viewport.

Examples:

* opacity
* translate
* clip-path
* scale

Avoid excessive stagger delays.

---

### Hover Animations

Use short transitions.

Examples:

* image movement
* underline
* typography shift
* metadata reveal

---

### Scroll Animations

Use carefully for:

* large typography
* project media
* section transitions
* visual storytelling

Avoid making the page difficult to read while scrolling.

---

### Micro-interactions

Use for:

* buttons
* filters
* navigation
* status changes
* copy actions
* loading states

---

# 21. Animation Timing

Use consistent motion durations.

Suggested starting ranges:

```text
Micro interaction
100–200ms

Standard transition
200–400ms

Large transition
400–700ms

Page transition
400–800ms
```

These values are starting points, not absolute rules.

Use appropriate easing curves.

Avoid excessive spring physics unless the interaction benefits from it.

---

# 22. Reduced Motion

The website must respect:

```text
prefers-reduced-motion
```

When reduced motion is enabled:

* disable non-essential motion
* reduce transform movement
* avoid large parallax effects
* keep content immediately accessible

Animation must never be required to understand the interface.

---

# 23. Cursor Effects

Custom cursor effects may be used on desktop.

Examples:

* project preview
* magnetic button behavior
* cursor label
* hover state

Do not replace the native cursor entirely unless there is a strong reason.

Cursor effects must not interfere with:

* clicking
* text selection
* accessibility
* performance

On mobile, cursor-specific effects should be disabled.

---

# 24. Loading States

Loading states should be designed as part of the visual system.

Avoid generic:

```text
Loading...
```

when a more contextual state is possible.

Possible:

```text
LOADING ARCHIVE
████████░░
```

or subtle content placeholders.

Loading animations must remain short and purposeful.

---

# 25. Empty States

Empty states should be intentional.

Example:

```text
NO PROJECTS FOUND

Try another filter.
```

Do not display broken-looking layouts.

---

# 26. Error States

Errors should be clear and actionable.

Example:

```text
PROJECT COULD NOT BE LOADED

Something went wrong while retrieving
this project.

[ TRY AGAIN ]
```

Do not expose raw technical errors to visitors.

---

# 27. Responsive Design

The design must be responsive from the beginning.

### Desktop

Can use:

* large typography
* asymmetric layouts
* cursor interactions
* large project previews
* complex transitions

### Tablet

Simplify layouts where necessary.

### Mobile

Prioritize:

* readable typography
* vertical composition
* touch interactions
* fast navigation
* minimal animation complexity

Hover-dependent interactions must have mobile alternatives.

---

# 28. Mobile Archive

The mobile archive should not simply be a collapsed desktop table.

It may use:

```text
01
PROJECT NAME
WEB · 2026 · LIVE

02
PROJECT NAME
DESKTOP · 2026 · BUILDING
```

Project previews should become static or tap-triggered.

---

# 29. Accessibility

Visual experimentation must not compromise usability.

Required:

* semantic HTML
* keyboard-accessible controls
* visible focus states
* accessible labels
* sufficient contrast
* meaningful alt text
* reduced-motion support
* usable touch targets

Never rely solely on:

* color
* hover
* animation
* cursor position

to communicate essential information.

---

# 30. Performance-Aware Design

The visual design must account for real-world performance.

Avoid:

* huge unoptimized images
* unnecessary video backgrounds
* excessive JavaScript animation
* large third-party animation libraries without need
* expensive blur filters everywhere
* continuous animation loops without purpose

Prefer:

* CSS transforms
* opacity
* GPU-friendly properties
* lazy-loaded media
* responsive images
* lightweight client-side interactions

---

# 31. Component Design Principles

Components should be reusable but not excessively abstracted.

Good:

```text
ProjectRow
ProjectPreview
ProjectMeta
ProjectMedia
StatusBadge
FilterBar
```

Avoid creating abstractions for every small visual element.

The component system should make the design consistent without making simple changes difficult.

---

# 32. Visual Consistency

Different pages may have different compositions.

However, they must share:

* typography system
* spacing system
* color system
* border system
* interaction language
* animation principles
* responsive behavior

The goal is:

> **Different compositions, same visual universe.**

---

# 33. Anti-AI-Slop Rule

Before implementing a major visual section, ask:

1. Does this look like a generic AI-generated website?
2. Could this section appear unchanged in 1,000 developer portfolios?
3. Is this element serving a real purpose?
4. Is the animation communicating something?
5. Does this feel specific to a project archive?

If the answer to the first two questions is yes, redesign the section.

Do not add visual complexity merely to make the website appear "modern."

---

# 34. Design Priority

When design decisions conflict, prioritize in this order:

```text
1. Usability
2. Readability
3. Accessibility
4. Performance
5. Information hierarchy
6. Interaction
7. Visual experimentation
8. Decorative effects
```

Visual experimentation must never override usability.

---

# 35. Design Source of Truth

This document defines **how the product should look, move, and feel**.

Use:

* `PRD.md` for product requirements
* `DESIGN.md` for visual and interaction decisions
* `TECHNICAL.md` for implementation decisions
* `DATABASE.md` for data structure
* `ROADMAP.md` for implementation order

When implementing a new UI element, follow the established design language before introducing a new visual pattern.

New visual patterns should only be introduced when they provide a clear improvement to the experience.
