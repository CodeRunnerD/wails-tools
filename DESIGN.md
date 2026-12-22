---
name: Developer Toolbox
description: A focused desktop utility suite for developers — achromatic, precise, and always ready.
colors:
  bench-shadow: "oklch(0.145 0 0)"
  bench-surface: "oklch(0.205 0 0)"
  bench-recess: "oklch(0.269 0 0)"
  bench-chalk: "oklch(0.985 0 0)"
  bench-dust: "oklch(0.97 0 0)"
  bench-smoke: "oklch(0.708 0 0)"
  bench-veil: "oklch(0.556 0 0)"
  bench-rule: "oklch(0.922 0 0)"
  bench-rule-dark: "oklch(1 0 0 / 10%)"
  focus-indigo: "oklch(0.488 0.243 264.376)"
  signal-added: "#22c55e"
  signal-removed: "#ef4444"
  signal-modified: "#eab308"
  signal-danger: "oklch(0.704 0.191 22.216)"
typography:
  display:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
  title:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1
  body:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "14px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
components:
  button-default:
    backgroundColor: "{colors.bench-chalk}"
    textColor: "{colors.bench-surface}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-default-hover:
    backgroundColor: "oklch(0.922 0 0 / 90%)"
    textColor: "{colors.bench-surface}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.bench-chalk}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.bench-smoke}"
    rounded: "{rounded.md}"
    padding: "4px"
  card:
    backgroundColor: "{colors.bench-surface}"
    textColor: "{colors.bench-chalk}"
    rounded: "{rounded.xl}"
    padding: "24px"
  badge-outline:
    backgroundColor: "transparent"
    textColor: "{colors.bench-chalk}"
    rounded: "{rounded.full}"
    padding: "2px 8px"
  badge-secondary:
    backgroundColor: "{colors.bench-recess}"
    textColor: "{colors.bench-chalk}"
    rounded: "{rounded.full}"
    padding: "2px 8px"
  input:
    backgroundColor: "oklch(1 0 0 / 15%)"
    textColor: "{colors.bench-chalk}"
    rounded: "{rounded.md}"
    padding: "4px 12px"
---

# Design System: Developer Toolbox

## Overview

**Creative North Star: "The Engineer's Bench"**

A developer toolbox runs where nothing is wasted. The Engineer's Bench is an almost entirely achromatic visual system — deep shadow behind, near-white above, and all critical information laid flat on the surface. Dark mode is primary, not an afterthought. The one concession to chroma in the navigation — a muted indigo active state — acts as a precision instrument readout, not decoration.

Density is deliberate: content sits in cards elevated one luminosity step above the application background, with spacing tight enough to feel professional but open enough not to crowd. Monospace type is a first-class citizen alongside sans-serif. Displaying raw code, diff output, JSON, and CSV data is the entire point; the typographic system treats those surfaces as primary, not auxiliary.

The anti-reference is the generic SaaS blue dashboard — visually loud chrome, gradient cards, and accent color deployed on every interactive element. This system rejects that pattern. Buttons and interactive surfaces hold their achromatic value until state demands otherwise. Color earns its presence or does not appear.

**Key Characteristics:**
- Achromatic foundation — one chromatic accent (Focus Indigo), reserved strictly for navigation active state in dark mode
- Dark mode as primary expression; light mode as a fully resolved alternate
- Monospace as a co-equal typographic register for all data content
- Semantic status color only (diff signals: added green / removed red / modified yellow)
- Tonal depth through luminosity steps, not drop shadows
- Fast, minimal-movement interactions — hover fills, focus rings; no bounce or scale

## Colors

A precision gray scale with one chromatic exception and a bounded set of semantic signal colors. Chroma appears only where it carries meaning.

### Primary
- **Bench Shadow** (`oklch(0.145 0 0)`): Application background in dark mode. The deepest surface — everything else sits on top of it.
- **Bench Surface** (`oklch(0.205 0 0)`): Card, popover, and sidebar background in dark mode; primary button fill in light mode. The main content elevation layer, one luminosity step above the background.
- **Bench Recess** (`oklch(0.269 0 0)`): Secondary, muted, and accent surfaces in dark mode — row hovers, tab backgrounds, selected states. The interactive fill that communicates "this surface is active."
- **Bench Chalk** (`oklch(0.985 0 0)`): Primary text on dark surfaces; application background in light mode. Maximum contrast against Bench Shadow.
- **Bench Dust** (`oklch(0.97 0 0)`): Secondary and muted surfaces in light mode — the resting tone for non-primary containers.
- **Bench Veil** (`oklch(0.556 0 0)`): Muted foreground in light mode — descriptions, labels, placeholder text.
- **Bench Smoke** (`oklch(0.708 0 0)`): Muted foreground in dark mode — same semantic role as Bench Veil, higher luminosity to maintain contrast on dark surfaces.
- **Bench Rule** (`oklch(0.922 0 0)`): Border and input stroke in light mode — the lightest opaque gray.
- **Bench Rule Dark** (`oklch(1 0 0 / 10%)`): Border stroke in dark mode — translucent white so it adapts gracefully to any surface color beneath it.

### Accent
- **Focus Indigo** (`oklch(0.488 0.243 264.376)`): The only chromatic color in the system. Used exclusively for the active sidebar navigation item primary state in dark mode. It is not deployed on buttons, headings, status indicators, or decorative elements anywhere else.

### Semantic
- **Signal Added** (`#22c55e` / green-500): Diff added lines — background tint and gutter highlight.
- **Signal Removed** (`#ef4444` / red-500): Diff removed lines — background tint and gutter highlight.
- **Signal Modified** (`#eab308` / yellow-500): Diff modified lines — background tint and gutter highlight.
- **Signal Danger** (`oklch(0.704 0.191 22.216)`): Destructive action states (dark mode). Warm red-orange, softened from the pure red to avoid harshness at low luminosity.

### Named Rules
**The One Accent Rule.** Focus Indigo appears on one element type: the active sidebar navigation item in dark mode. Any use outside that context — buttons, headings, cards, decorative borders — breaks the system's chromatic economy and must be treated as a defect, not a design choice.

**The Signal Rule.** Green, red, and yellow are status signals, not style choices. They never appear in page headers, buttons, or static decoration. They appear where data content demands them.

## Typography

**UI Font:** System sans-serif — `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
**Data Font:** System monospace — `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace`

**Character:** A clean utility pairing with no identity ambition. The sans-serif carries navigation, chrome, and prose; the monospace carries content — diffs, code, JSON, timestamps, CSV cells. Tight letter-spacing (`-0.025em`) on Display scale prevents large headings from feeling loose. Both stacks use the operating system's own fonts, ensuring native legibility on macOS and Windows without custom font loading.

### Hierarchy
- **Display** (700, 1.875rem / 30px, lh 1.25, ls -0.025em): Page-level tool titles only. One per surface. "Text Diff", "JSON Utils", "Epoch Tools".
- **Headline** (600, 1.25rem / 20px, lh 1.4): App shell header — the current tool name displayed in the top bar.
- **Title** (600, 1rem / 16px, lh 1): Card and panel titles. `leading-none` so titles sit flush in the card header grid without extra leading gap.
- **Body** (400, 0.875rem / 14px, lh 1.5): All descriptive and instructional text — card descriptions, field labels, UI prose.
- **Label** (500, 0.75rem / 12px, lh 1): Metadata, line numbers, diff gutter numbers, badge text, tab labels, timestamps. Medium weight to be legible at small size without feeling heavy.
- **Mono** (400, 0.875rem / 14px, lh 1.6): All data display — diff content lines, JSON keys/values, code editor text, CSV cell values, epoch number output. Slightly looser line-height (1.6) ensures readability in dense data views.

### Named Rules
**The Mono-First Rule.** Whenever content is data rather than prose — a code value, a JSON field, a diff line, a CSV cell, a timestamp — monospace is the correct register. Do not use the sans-serif stack for data content even if surrounding UI chrome uses it.

## Layout

All tool surfaces share a common spatial model: a collapsible sidebar (256px open, 0 collapsed) on the left with a 200ms width transition; a fixed top bar (56px, `h-14`) holding the tool title and primary actions; and a scrollable `<main>` content area that fills the remaining viewport. A 28px top padding at the app root accommodates the Wails drag region on macOS.

Page content is padded `24px` on all sides (p-6). Two-column grids (`md:grid-cols-2`) are used for tool input surfaces where two related panels need comparison side-by-side; single-column for output and result surfaces. Sibling cards are separated by `16px` gap (gap-4).

Primary action buttons (Compare, Back to Edit, JSON mode toggle) live in the fixed page header row — not at the bottom of the scrollable content area — ensuring they are reachable without scroll regardless of content length.

Dense data surfaces (Monaco editors, diff viewers, CSV tables) use bounded internal scroll containers (`overflow-auto`, `max-h-*`). They never drive page-level scroll. The app chrome remains fixed while data scrolls within its panel.

## Elevation & Depth

This system uses tonal layering as its primary depth signal. Shadows are supplementary.

In dark mode (primary): the application background sits at luminosity 0.145 (Bench Shadow); cards and panels step up to 0.205 (Bench Surface); secondary and interactive fills reach 0.269 (Bench Recess). Three readable depth levels, zero drop shadows required.

In light mode: background is white (1.0); secondary surfaces sit at 0.97 (Bench Dust); cards match the background color at 1.0 and use `border` as the primary delimiter. `shadow-sm` (`0 1px 3px rgba(0,0,0,0.1)`) on cards and `shadow-xs` on inputs add a thin ambient lift to separate them from the page plane in the absence of a tonal contrast step.

Transient elevated elements (dropdowns, tooltips, modals) may use `shadow-md` to signal their overlay status. Nothing in static application chrome uses a shadow larger than `shadow-sm`.

### Named Rules
**The Flat-by-Default Rule.** Surfaces rest flat at rest. `shadow-sm` on cards exists as a light-mode disambiguation aid, not decoration. Shadow depth increases only for transient overlay elements (dropdowns, modals). Never add shadow for visual interest in a static surface.

## Shapes

A softly rounded form language where corner radius scales proportionally with element size:

- **Pill elements** (badges, chips, tags): fully rounded (`9999px`). The pill shape signals metadata and categorization at a glance.
- **Interactive controls** (buttons, inputs, select, tab triggers): medium round (`8px`). Approachable without being decorative — readable as "button" or "field" at any size.
- **Navigation groups** (tab list, menu containers): large round (`10px`). One step softer than a button, grouping controls into a cohesive unit.
- **Content surfaces** (cards, dialogs, panels): extra round (`14px`). The most prominent surfaces carry the most generous corner — this curve is the system's visual signature at scale.

**The Proportional Corner Rule.** Corner radius scales with element area. Pill → control → container is the hierarchy; never invert it. A `rounded-full` card or a `rounded-none` badge both break the system's visual logic.

## Components

### Buttons
Workmanlike and unambiguous. Transitions are fast (150ms) to feel immediately responsive.

- **Shape:** Medium round (8px). Default height 36px; Large 40px; Small 32px.
- **Default (dark mode):** Near-white fill (`oklch(0.922 0 0)`), dark text (`oklch(0.205 0 0)`). Maximum contrast, readable at a glance.
- **Hover:** 10% opacity reduction of fill. No movement, no scale, no shadow addition.
- **Focus:** 3px ring at `ring/50` opacity + border shifts to ring color.
- **Outline:** Transparent fill, `border-input` stroke. Hover fills to Bench Recess. Used for secondary actions alongside a primary button.
- **Ghost:** No border, no background at rest. Bench Recess fill on hover. Used for icon buttons and low-emphasis inline actions (clear, copy, toggle).
- **Disabled:** 50% opacity, pointer-events none. No separate color change needed.

### Badges / Chips
Compact metadata labels. Used for JSON detection status, diff statistics (added/removed/modified counts), and mode indicators.

- **Shape:** Pill (`9999px`). Compact: `px-2 py-0.5 text-xs font-medium`.
- **Outline:** Transparent fill, `border` stroke, foreground text. Read-only status display ("JSON detected", "+3 added").
- **Secondary:** Bench Recess fill, foreground text. Active mode indicators ("JSON mode is ON").
- **Default:** Primary fill (near-white on near-black). High emphasis; use sparingly.

### Cards / Containers
The primary content surface for all tool panels and tool grid home cards.

- **Corner Style:** Extra round (14px, `rounded-xl`).
- **Background:** Bench Surface (`oklch(0.205 0 0)`) in dark mode; white in light mode — both elevated one step above the page background.
- **Shadow:** `shadow-sm` as a light-mode lift signal. Flat in dark mode (tonal separation handles depth).
- **Border:** 1px `border-input` in light mode as primary delimiter; `oklch(1 0 0 / 10%)` translucent in dark mode.
- **Internal Padding:** `24px` vertical and horizontal. Card content inherits `px-6`; full-bleed content (editors, diff panels) uses `p-0`.

### Inputs / Fields
- **Style:** Height 36px, medium round (8px), `border-input` stroke, semi-transparent dark background in dark mode (`oklch(1 0 0 / 15%)`).
- **Focus:** 3px ring at `ring/50` + border shifts to the ring color. Visible and clear without visual aggression.
- **Error / Invalid:** Ring and border shift to destructive color. ARIA `aria-invalid` drives the state.
- **Disabled:** 50% opacity, `cursor-not-allowed`.

### Navigation (Sidebar)
Vertical icon + label nav. Active state is the system's only chromatic event.

- **Default:** Bench Chalk text on Bench Shadow background. `rounded-md` (8px) hit area, `px-3 py-2` padding.
- **Hover:** Fill shifts to `sidebar-accent/50` (half-opacity Bench Recess).
- **Active:** Full Bench Recess fill, `font-medium`. In dark mode, text and icon receive Focus Indigo — the only surface in the system where chroma appears.
- **Collapsed:** Sidebar width transitions to 0 over 200ms. The toggle button sits in the top bar for persistent access.

### Diff Viewer (Signature Component)
The product's defining content surface. Three view modes: Split (two-column), Unified (single-column), Merge (conflict resolution).

- **Added lines:** `bg-green-500/10` tint. No thick left border — background tint alone is sufficient and cleaner.
- **Removed lines:** `bg-red-500/10` tint.
- **Modified lines:** `bg-yellow-500/10` tint.
- **Line number gutter:** Monospace Label scale (12px), colored to match line status (green / red / yellow / Bench Smoke for equal).
- **Content:** Monospace Body scale (14px, lh 1.6). Horizontal scrolling within the panel; no line wrapping on diff output.
- **Merge hunks:** Two-column grid with per-hunk Accept buttons. Resolved hunks show a green confirmation ring (`ring-2 ring-green-500/40`). Unresolved hunks show amber border.

## Do's and Don'ts

### Do:
- **Do** use Bench Recess (`oklch(0.269 0 0)`) for all hover and selected surface fills. It is the universal interactive step across the system.
- **Do** use `font-mono` for all data content — diff lines, code, JSON, timestamps, CSV values, epoch numbers.
- **Do** keep Focus Indigo strictly on the sidebar active state. For new interactive elements that need visual emphasis, use Bench Chalk or a semantic signal color.
- **Do** follow the proportional corner hierarchy: `rounded-full` for chips, `rounded-md` for controls, `rounded-xl` for cards.
- **Do** place primary action buttons in the fixed header row, not at the bottom of scrollable content.
- **Do** use tonal layering to signal depth before introducing a shadow. Add `shadow-sm` only as a light-mode disambiguation aid.

### Don't:
- **Don't** introduce new chromatic colors without establishing a semantic signal role. "Looks nice" is not a valid reason for chroma in this system.
- **Don't** use `border-l-4` (thick colored left borders) on diff lines or content rows. The background tint alone communicates the status; the thick left border is a recognized AI-generated UI pattern and must be avoided.
- **Don't** use generic blue (`#3b82f6`, `blue-500`, `indigo-500`) outside the defined Focus Indigo token. Arbitrary blues dilute the accent's meaning.
- **Don't** let data content — diffs, code editors, tables — drive page-level scroll. Bound them in `overflow-auto` containers with a defined `max-h-*`.
- **Don't** use shadow larger than `shadow-sm` on static application surfaces. Elevated transient elements (dropdowns, modals) may use `shadow-md`.
- **Don't** mix sans-serif and monospace within a single data row. Pick the register by content type and apply it consistently across the row.
