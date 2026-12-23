---
name: skflx.MD
description: An instrument, not a brochure. Paper and ink, hairline rules, mono for data, two audiogram signals.
colors:
  paper: "#F1F1EC"
  surface: "#FAFAF7"
  ink: "#121418"
  ink-muted: "#4A4F57"
  ink-faint: "#5F646E"
  rule: "#D6D7D0"
  rule-strong: "#B4B6AE"
  wash: "#E7E8E1"
  plate: "#E1E2DA"
  signal: "#941B1B"
  signal-2: "#2445B0"
  on-signal: "#FAFAF7"
  ok: "#1B7049"
  bad: "#B0243A"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.4rem, 15vw, 10.5rem)"
    fontWeight: 560
    lineHeight: 0.86
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.3rem + 3vw, 3.4rem)"
    fontWeight: 620
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 1.1rem + 1.2vw, 1.9rem)"
    fontWeight: 560
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "0.72rem"
    fontWeight: 500
    letterSpacing: "0.08em"
rounded:
  site: "3px"
  oksat: "4px"
  pill: "999px"
spacing:
  gutter: "clamp(1rem, 0.5rem + 2.5vw, 2.5rem)"
  measure: "38rem"
  maxw: "76rem"
components:
  button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.site}"
    padding: "0.55rem 1rem"
    height: "40px"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.site}"
    padding: "0.55rem 1rem"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.on-signal}"
  pill:
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 0.75rem"
    height: "32px"
  pill-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  nav-link:
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    padding: "0.5rem 0.6rem"
---

# Design System: skflx.MD

The tokens above are the light theme as `css/site.css` defines them; the dark theme and OKSAT's `--ok-*` aliases (`css/oksat.css`) live in the CSS. **If this file and the CSS disagree, the CSS wins**: re-run `/impeccable document`. Rules that are owner decisions live in `docs/decisions.md` §5 and `docs/design-principles.md`; this file summarises them for design work and does not override them.

## Overview

**Creative North Star: "The Instrument"**

The site reads like a calibrated clinical device, not a brochure. Paper and ink, hairline rules, a monospace for anything that is data, and exactly two signal colours borrowed from the audiogram: right-ear red, left-ear blue. Nothing is decoration; every mark either carries content or tells you where you are.

Density is set for a resident on a phone between cases: one column, short labels, tools two taps from the home page. Expression lives in a few precise places: the oversized name in the hero, the numbered section rules on the one-pager, the red `.MD` in the wordmark, and the ASCII 3D figures that open from a word in the text. Everything else is quiet.

**Key Characteristics:**
- Warm paper (light) or near-black ink (dark), one theme switch, no other visitor themes.
- Hairline rules divide content; cards are rare and never shadowed.
- Archivo for prose and headings, IBM Plex Mono in small tracked caps for metadata.
- Two signal colours with fixed meanings; one hue per subspecialty inside OKSAT.
- Square corners (3–4px), hover is a border or colour change.

## Colors

A near-monochrome paper-and-ink palette with two audiogram signals that only appear when they mean something.

### Primary
- **Right-Ear Red** (`signal`): act and emphasis. Primary-button hover, focus rings, the current nav item underline, section numbers, the wordmark's `.MD`, link hover underlines, text selection. In OKSAT it marks kickers and review-due, never an action (red is a miss there).

### Secondary
- **Left-Ear Blue** (`signal-2`): science and research. Research links and figures; in OKSAT it is the accent for actions, focus and progress (`--ok-accent`).

### Neutral
- **Paper** (`paper`): page canvas.
- **Surface** (`surface`): raised controls, dialogs, the default button fill.
- **Ink** (`ink`): text, primary buttons, the 1px rule above each one-pager section.
- **Muted Ink** (`ink-muted`): secondary text, nav links, descriptions.
- **Faint Ink** (`ink-faint`): kickers, metadata, placeholders, footers. Tuned to pass 4.5:1 on wash and plate.
- **Hairline** (`rule`) and **Strong Hairline** (`rule-strong`): dividers, then control borders and link underlines.
- **Wash** (`wash`) and **Plate** (`plate`): selected rows, tinted panels, the portrait plate.

### State
- **Pass Green** (`ok`) and **Miss Red** (`bad`): answer feedback and dispositions only.

### Named Rules
**The Two Signals Rule.** Red means act or emphasis; blue means science. No third accent, and neither is ever decoration.

**The Earned Colour Rule.** Colour outside the two signals must encode state: pass/miss, a subspecialty hue, an Airway team or difficulty. If it encodes nothing, it is ink.

## Typography

**Display Font:** Archivo (variable, 300–800, width 62–125%), with system sans fallback
**Body Font:** Archivo
**Label/Mono Font:** IBM Plex Mono 400/500

**Character:** A sturdy grotesque at tight negative tracking for headings, against a typewriter-plain mono in small tracked caps for anything that is metadata. Both are self-hosted; no page asks a third party for a font. OKSAT adds an opt-in Atkinson Hyperlegible theme (`data-font="hyperlegible"`).

### Hierarchy
- **Display**: the hero name only. Huge, tight leading, staggered rise on load.
- **Headline** (`--step-3`): one-pager section heads and tool page titles.
- **Title** (`--step-2`): dispositions, footer line, sub-heads.
- **Body** (`--step-0`): prose, held to the measure (about 80 characters).
- **Label**: kickers, top-bar title, nav links, footers, table heads. Uppercase, tracked, never below 11px.

OKSAT pages use their own compact ramp (`--ok-fs-xs` 11px and `--ok-fs-sm` 12.5px for mono UI and meta; `--ok-fs-md`, `--ok-fs-body`, `--ok-fs-lg`, `--ok-fs-h` for prose and controls; `css/oksat.css`). A new OKSAT size is a step on that ramp, never a literal.

### Named Rules
**The Mono Means Data Rule.** If it is metadata (a count, a code, a date, a section number, a source tag), it is Plex Mono. Prose is never mono.

**The 11px Floor.** No functional text below 11px; body copy at least 12px, and prose at the body step.

## Layout

One content column inside a `maxw` container with fluid `gutter` padding; prose capped at `measure`. The one-pager is five numbered sections, each opened by a full-width 1px ink rule with the number in red mono beside the heading; Tools opens at load, the rest fold. At 960px and up, section heads go sticky in a left column and the hero gains a section index. Breakpoints in use are 720px, 760px and 960px. Phones get one column and a sideways-scrolling second row of section links in the top bar.

Tool pages share the sticky top bar (wordmark, mono page title, Search, Tools, theme toggle), a mono kicker above the title, and a footer in mono.

## Elevation & Depth

Flat. Depth comes from tone (paper, surface, wash, plate) and hairlines, not shadows. The only shadows in use are functional: an inset ring for a selected or hovered item, an inset 2px bottom bar for the current nav link, and one drop shadow on modal dialogs to separate them from the page. The top bar is translucent paper with a light blur so content reads as passing under it.

### Named Rules
**The No Soft Shadow Rule.** Cards and rows never take a drop shadow. Hover is a border or colour change.

## Shapes

Square by default: 3px corners on site controls, 4px in OKSAT, full rounds only for pills and the circular theme toggle. Borders are 1px hairlines; emphasis on a box is an even border in a signal colour (2px all round) or a full-width top rule. A thin left rule (2–3px) marks quoted or feedback text blocks (OKSAT feedback, cited protocol lines); a thick coloured stripe down one side of a card is not used.

## Components

### Buttons
Square and quiet.
- **Shape:** 3px corners, 40px tall (32px small).
- **Default:** surface fill, ink text, strong-hairline border; hover darkens the border to ink.
- **Primary:** ink fill, paper text; hover turns red with on-signal text.
- **Disabled:** half opacity, not-allowed cursor.

### Pills
- **Style:** mono 0.8rem, muted ink, strong-hairline border, fully rounded, 32px tall.
- **State:** hover inks the text and border; active is an ink fill with paper text. Filters, not tags.

### Rows and Cards
- **Rows first.** Lists (OKSAT modules, CPT results, one-pager logs) are ruled rows, not floating cards.
- **Cards** where needed: surface fill, 1px hairline border, 3–4px corners, no shadow.

### Inputs
- **Style:** surface or transparent, hairline border or bottom rule, Archivo text.
- **Focus:** 2px red outline (blue inside OKSAT) offset 3px, or the bottom rule turns red in the command palette.
- **Placeholder:** faint ink.

### Navigation
- **Top bar:** sticky, 52px, translucent paper with blur and a bottom hairline. Wordmark left, mono page title after a hairline divider, mono uppercase links right. Current link is ink with a 2px red underline.

### Kicker
A small-caps mono label above a page title ("Tool · Study", "OKSAT · Otolaryngology"): plain text in faint ink, never a pill or badge.

### Egg Figures
A word in the text (`.egg[data-egg]`) unfolds an ASCII 3D figure in place, drawn in the same tokens and re-shaded on a theme flip. Printable ASCII only.

## Do's and Don'ts

### Do:
- **Do** use tokens only (`var(--…)`); a new colour is a new token in `css/site.css`, `css/oksat.css` or Airway's `--aw-*` block.
- **Do** keep metadata in Plex Mono small caps and prose in Archivo at the body step.
- **Do** divide with hairlines and tone before reaching for a card.
- **Do** honour `prefers-reduced-motion`; motion is 150–450ms on the house ease (`cubic-bezier(0.2, 0.7, 0.2, 1)`).
- **Do** check both themes; the dark theme is a full palette, not an inversion.

### Don't:
- **Don't** add pill "eyebrow" badges above headings, emoji as icons, icon fonts, gradient or glow backgrounds, soft drop shadows on cards, pastel rainbow tags, or a second visitor-selectable theme (`docs/decisions.md` §5).
- **Don't** use red for an action inside OKSAT; there red is a miss.
- **Don't** put a thick (4px+) coloured stripe down one side of a card; use an even border or a full-width rule. Thin left rules on text blocks are fine.
- **Don't** load a font, script or style from a third-party origin.
- **Don't** frame progress as a score, streak or badge.
