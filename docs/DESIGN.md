# DESIGN — Project Archive

> Feels like a digital archive / editorial publication / experimental software artifact — not a developer portfolio or SaaS product.

Owns: all visual, layout, typography, color, motion, and interaction rules. This is the **single source** for "avoid" lists — other docs should link here instead of repeating them.

---

## 1. Philosophy

Modern, experimental, editorial, technical, personal, intentional, interactive, slightly unconventional. Principle: **make the archive itself feel like an artifact.** Priority order: typography → composition → motion → interaction → hierarchy → decoration.

## 2. Explicitly Avoid (canonical list)

**Generic template patterns:** "Hello, I'm a passionate developer" copy, Build/Design/Deploy sections, skill percentage bars, gradient blobs, random 3D, AI-generated illustrations, laptop/device mockups, stock photos, fake testimonials/stats, dashboard-card overload.

**Visual trends (sparingly only):** glassmorphism, neon glow, purple/blue gradients, huge rounded cards, excessive shadow/blur/gradient/noise, floating elements without purpose, pill overload, unearned "cyberpunk" styling.

Before shipping a section, ask: *Could this appear unchanged in 1,000 developer portfolios? Is this specific to a project archive? Is the animation communicating something?* If it fails, redesign.

## 3. Layout

Strong grid, intentionally asymmetric where useful. Avoid uniform `[Card][Card][Card]` rows everywhere — vary composition (large + small pairing, numbered editorial rows, counter headers). Same underlying system, different compositions per page.

## 4. Typography

Max 1 primary + 1 optional display typeface. Create contrast via size/weight/tracking/case/line-height, not font-switching. Display type for hero/section titles/project names/counters. Metadata (type/year/status/stack) is compact, uppercase, tighter tracking, optionally monospace.

## 5. Color & Surfaces

Restrained palette: background, foreground (primary/secondary), border, muted surface, one accent. No default black+purple-gradient+white. Accent reserved for interactive states, key metadata, active filters, status — not everywhere. Borders are structural (row/section dividers), preferred over heavy shadows; cards don't need a filled background. Restrained border-radius — not `rounded-full` everywhere.

## 6. Interaction

**Hover:** typography shift, metadata reveal, thumbnail/image movement — one effect at a time, not stacked. **Preview:** cursor-following project preview on desktop; becomes tap/static on touch. **Navigation:** minimal (`ARCHIVE / PROJECTS / ABOUT / NOW / SEARCH`). **Command palette** (⌘K, optional/progressive): search, go-to pages, random project, filter — stays lightweight, not a mini-app.

## 7. Hero & Key Copy

Avoid SaaS-hero clichés ("Build beautiful experiences… I'm a developer… [Hire Me]"). Introduce the *archive*, not a résumé — editorial, typographic statement over marketing copy.

## 8. Status Indicators

Use both symbol and text label, never color alone: `● LIVE` `○ ARCHIVED` `◐ BUILDING` `△ EXPERIMENT`.

## 9. Currently & About

Currently reads as a live snapshot (typographic, not cards): `BUILDING — X`, `EXPLORING — Y`. About stays personal but not a résumé: intro → interests → timeline, same visual system as the rest of the site.

## 10. Animation

Motion communicates change/hierarchy/interaction — never decoration-only. Categories: page transitions (continuity), reveal-on-scroll (opacity/translate/clip-path/scale, no excessive stagger), hover (short), scroll-driven (used carefully, never hurts readability), micro-interactions (buttons/filters/loading/copy).

Timing guide: micro 100–200ms, standard 200–400ms, large 400–700ms, page 400–800ms — starting points, not law. Prefer `transform`/`opacity`. Must respect `prefers-reduced-motion` (disable non-essential motion, no large parallax, content stays immediately accessible).

Custom cursor effects (desktop-only, disabled on mobile) must never block clicking, text selection, or accessibility.

## 11. States

**Loading:** contextual, short, purposeful — not a generic spinner (`LOADING ARCHIVE ████████░░`). **Empty:** intentional message + next action (`NO PROJECTS FOUND — try another filter`). **Error:** clear, actionable, no raw stack traces (`PROJECT COULD NOT BE LOADED — [TRY AGAIN]`).

## 12. Responsive

Desktop can use large type, asymmetric layouts, cursor effects, complex transitions. Mobile prioritizes readable type, vertical composition, touch targets, fast nav, simpler animation — never just a scaled-down desktop layout, and never hover-only for essential info.

## 13. Accessibility (design-level)

Semantic HTML, keyboard-accessible controls, visible focus states, accessible labels/alt text, sufficient contrast, reduced-motion support, usable touch targets. Never rely solely on color/hover/animation/cursor position for essential meaning.

## 14. Design Priority Order

Usability → Readability → Accessibility → Performance → Information hierarchy → Interaction → Visual experimentation → Decoration. Experimentation never overrides usability.

---

**Source of truth:** this file owns look/feel/motion. `PRD.md` owns product scope, `TECHNICAL.md` owns implementation, `DATABASE.md` owns data. Follow the established language before introducing a new visual pattern.