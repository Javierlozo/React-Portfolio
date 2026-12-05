# Design System: Luis Javier Lozoya Portfolio

> Source of truth for visual and interaction decisions. Describes the code as
> it exists. Edit when behavior changes.

---

## 1. Concept

**A drawing sheet, not a landing page.** Luis trained in architecture and
worked six years in construction before software. The site borrows the
discipline of construction documents: a left label column, a reading column,
hairline rules where they carry information, and a title block in the footer.

**Audience:** AppSec / Product Security / AI Security recruiters and hiring
managers. The first screen answers what they check first: role, location,
work authorization, certs, what he shipped, and how to reach him.

**Spend boldness in one place.** The expanded display type and the footer
title block are the memorable parts. Everything else stays quiet.

---

## 2. Color (`src/styles/globals.css`, `tailwind.config.js`)

Graphite and paper, one orange: the dot in the LL logo (`#E39840`). On a
drawing sheet it is the markup pen.
Light is the designed default; the theme follows the system setting until the
reader toggles it.

| Role | Variable | Light | Dark |
|------|----------|-------|------|
| Page | `--bg` | `#FAFAFB` | `#131417` |
| Surface | `--bg-elev` | `#FFFFFF` | `#191A1E` |
| Text | `--text-primary` | `#15171B` | `#ECEDEF` |
| Text muted | `--text-muted` | `#4E535C` | `#B4B8C0` |
| Text subtle | `--text-subtle` | `#6A6F79` | `#8C919B` |
| Rule | `--border` | `#E2E4E7` | `#2C2F35` |
| Link underline | `--underline` | `#A0A4AC` | `#5C616B` |
| Accent | `--accent` | `#A65E0A` | `#E39840` |

- Tailwind `gray` is overridden with a neutral ramp so raw `gray-*` classes
  match the tokens. Tailwind `accent-50..950` is the orange ramp; `accent-400`
  is the logo orange itself.
- Light mode uses `#A65E0A`, a darker shade of the logo hue, so accent text
  passes contrast (4.8:1). Dark mode uses the logo orange (7.8:1). Decorative
  marks (the dot after the hero name) use `accent-400` in both themes.
- Accent marks annotation, never fills or decoration: section notes, OWASP IDs,
  drawing keynotes and lit paths, the footer revision date, link hover, focus
  rings and the Fit Check meter. Section titles stay ink.
- The blueprint grid is neutral graphite, not orange.
- The navbar carries the LL mark (`/light.png`, `/dark.png`) before the name.
- Primary buttons are ink (`gray-900`, inverted in dark), not accent.
- Red and green only for error and success states.

## 3. Type

| Role | Family | Notes |
|------|--------|-------|
| Everything | Archivo (variable, `wdth` axis) via `next/font` → `--font-sans` | Body 16–17px, line-height 1.6–1.7 |
| Display | Archivo at `font-stretch: 118%` (`.font-display`) | Name, page H1s, section names |
| Code | JetBrains Mono → `--font-mono` | Only real code, commands, OWASP IDs |

Rules: sentence case everywhere. No all-caps eyebrows, no tracked-out mono
labels. Measures stay under ~75 characters (`max-w-[44rem]`). Tabular
numerals (`.tabular`) for dates and counts.

## 4. Layout (`src/components/ui/Section.tsx`)

- `FRAME`: `max-w-[68rem]`, `px-5 sm:px-8`. Shared by navbar, rows, footer.
- `Section`: one home-page row. Hairline top rule, the section name in a
  `10.5rem` left column (sticky on desktop), content in a `44rem` column.
  Stacks on mobile.
- `containerShell(width)`: inner pages. `prose` 46rem, `feature` 52rem,
  `grid` 68rem.
- Inner pages start at `pt-28 sm:pt-32` (navbar is `h-16`, fixed).

## 5. Components

- **Buttons** (`ui/button.ts`): `buttonPrimary` (ink fill), `buttonSecondary`
  (outline), `buttonQuiet` (underlined text). `h-10`, `rounded-md`.
- **Inline links:** `.link` class. Ink text, gray underline offset below
  descenders, accent on hover.
- **Lists over cards.** Projects, labs, writing, credentials and experience
  are divided rows (`divide-y divide-[var(--border)]`). No card grids, no
  shadows.
- **Disclosure:** native `<details>` for case studies and long stories, with
  a small rotating triangle. No JS.
- **CopyButton** (`ui/CopyButton.tsx`): email and install command. Announces
  "Copied" to screen readers.
- **Title block:** hero facts table and footer. Ink outer border, hairline
  inner cells, small sentence-case labels.
- **Code / terminal:** `bg-[#16171B]`, `rounded-lg`, 1px ring. No
  traffic-light dots.

## 6. Motion and craft

The site is also a front-end portfolio piece, so craft shows up in a few
deliberate places, each tied to the drawing-sheet concept:

- **Sheet A-1** (`LlmFlowDrawing.tsx`): an SVG schematic of an LLM request
  path with 12 keynotes, one per llm-audit rule (names, OWASP IDs and text
  from the rule YAML). Lines draw in once on load. Hovering, focusing or
  tapping a keynote lights its path on a separate overlay layer (so base
  lines never re-mount and replay) and shows the rule's description.
- **Blueprint grid** (`.drafting-grid`) behind the hero, masked to fade out.
- **Project previews** (`PortfolioSlider.tsx`): on mouse-driven desktops the
  screenshot sits in the right margin and tracks the cursor vertically,
  written straight to `transform` so moving never re-renders the list.
  Touch screens keep the in-row thumbnail (`.thumb-touch-only`).
- **Nav underline** slides between links (framer-motion `layoutId`).
- **Disclosures** animate height via `::details-content` and
  `interpolate-size`, where supported.
- **Theme toggle** wipes the new theme in as a circle from the button (View
  Transitions API), instant where unsupported.
- **Title block marks**: north arrow and scale bar in the footer.
- The llm-audit terminal demo types itself when it scrolls into view.

No section fade-ups, no parallax, no smooth-scroll library, no hover scale.
`prefers-reduced-motion` collapses every animation, and the theme wipe is
skipped.

## 7. Anti-patterns (hard stops)

1. Gradient text, gradient washes, glows.
2. All-caps tracked labels and mono "technical vibe" labels.
3. Card grids with identical radius and soft shadow.
4. Big-number stat tiles.
5. Fade-and-slide-up on every section.
6. Arrows appended to every link (`→`).
7. Side-stripe borders.
8. Icon chips for decoration. Icons only when they do a job.
9. Pure black or pure white.
10. More than one accent hue.

## 8. Accessibility

- Skip link, semantic landmarks, one H1 per page.
- `:focus-visible` ring in accent, 2px offset.
- Section rows are `aria-labelledby` their heading.
- Mobile menu: Escape closes, body scroll locks. It renders outside the
  header because the header's `backdrop-filter` would trap a fixed child.
- Contrast: body text ≥ 9:1, subtle text ≥ 4.5:1 in both themes.

## 9. Visibility

- `ProfilePage` + `Person` + `SoftwareSourceCode` JSON-LD (`StructuredData.tsx`).
- `/feed.xml` RSS for posts and lab write-ups, linked in `<head>`.
- `/llms.txt` plain-text site map for language models (a courtesy; no
  evidence it moves rankings).
- `/opengraph-image` matches the site's title block.
- Sitemap includes the cheatsheet and GCIH index.
- `PROFILE.updated` (`src/data/profile.ts`) drives the footer revision date
  and the home page `lastModified`. Bump it when the home page changes.
