# Decisions: routine judgment calls

Consult this before asking the owner a "how do I…" question. Where these rules run out, the rule
says **ASK THE OWNER** (§7). Companion docs: `docs/verification.md` (how to prove a change works),
`AGENTS.md` (Documentation second pass).

## 1. Which chrome does a new page use?

| You are building… | CSS | JS | Precedent |
|---|---|---|---|
| A new tool or utility page | `css/site.css` + a page `<style>` on its tokens | `js/theme-boot.js` in `<head>`, `js/site.js` at the end, logic in `js/<page>.js` | `cpt-search.html` |
| A page that must work fully offline | as above; **zero remote requests** but the GoatCounter count, CSP with no other remote origin | as above | `airway-jeopardy.html` |
| A Quiz page | `css/quiz.css` (+ `css/quiz-learn.css` for the learning viewer) | `js/theme-boot.js` + the `js/quiz/*.js` stack (vanilla JS, zero framework) | `quiz.html`, `quiz-study.html`, `quiz-learn.html`, `quiz-updates.html` |

Every new page also gets: the CSP `<meta>` from its closest precedent,
`<link rel="icon" href="images/favicon.svg">`, stamped asset references
(`node tools/stamp-assets.mjs`), an entry in `PAGES` (`tools/smoke-pages.mjs`), and
**no inline script** (`docs/security.md`).

Files: the page at the root (URLs do not move); one script as `js/<page>.js`; several as
`js/<page>/` with unprefixed names; images in `images/<page>/`.

There is one palette, in `css/site.css`, mirrored as `--ok-*` in `css/quiz.css`. Do not create a
second token set.

There is one top bar: the wordmark, then where you are (`.site-topbar-title` on tool pages; a
breadcrumb, `.ok-crumbs`, on Quiz pages, whose last crumb is set by `QuizPrefs.setCrumb`), then
links, type and theme on the right. Quiz keeps display and data settings in one "Aa" menu
(`QuizPrefs.mountFontPicker(host, extra)`); do not add a second settings button.

## 2. Renaming or retiring a shipped page

**Delete it.** No redirect stubs (owner decision). Remove the page from `PAGES` in
`tools/smoke-pages.mjs` in the same change, and grep for inbound links:

```bash
grep -rn "<retired-page>" --include=*.html --include=*.js --include=*.md .
```

A stub is allowed only if the owner says a URL was shared somewhere it cannot be corrected.
One exists: `oksat.html`, `oksat-study.html` and `oksat-learn.html` forward to the Quiz pages through
`js/forward.js`, query and hash kept, because the old links are in published Wiki notes and in people's
bookmarks (owner, 2026-12-23).

## 3. localStorage keys

Namespaces: `sk_*` (site chrome), `quiz:*` (Quiz). Quiz persistence goes through
`window.QuizStore` (`js/quiz/store.js`).
Every read and write is guarded; a storage failure is a no-op, never an exception. The hub offers
Export and Import of every `quiz:*` key as one JSON file, validated before anything is written; a backup
from before the rename (`oksat:*` keys) still imports.

Quiz keys carry a trailing `:<code>` namespace. `QuizStore.reviewer()` resolves the code from
`quiz:reviewer` and otherwise returns `guest`. **Existing progress is stored under that namespace;
do not flatten it without migrating the data.**

Key registry (`<rev>` = namespace code, `<slug>` = module, `<guide>` = guide slug):

| Key / prefix | Owner file | Notes |
|---|---|---|
| `sk_theme` | `js/theme-boot.js` (read), `js/site.js`, `js/quiz/prefs.js` | day/night; `html[data-theme]` |
| `sk_airway_games` | `js/airway/app.js` | unfinished games, one entry per tab keyed by `sk_airway_tab`; at most 5, kept 24 h; listed, never auto-resumed |
| `sk_airway_tab` | `js/airway/app.js` | sessionStorage: this tab's 6-char id |
| `quiz:reviewer` | `js/quiz/store.js` | storage namespace; read-only |
| `quiz:migrated` | `js/quiz/store.js` | marker: progress from `oksat:*` / `mcq:*` was copied here. The old keys stay until a reset; never write them |
| `quiz:typeface` | `js/quiz/prefs.js`, `js/theme-boot.js` | `html[data-font]`; written only on an explicit pick |
| `quiz:progress:<slug>:<rev>` | `js/quiz/engine.js` | answers and firstCorrect |
| `quiz:cmastery:<slug>:<rev>` | `js/quiz/store.js` (written by the engine) | concept mastery; the hub's Weak concepts list |
| `quiz:learn:<guide>:<rev>` | `js/quiz/store.js` (`getLearn`/`saveLearn`), written by `js/quiz/learn.js` | guide record: sections done, grades, inline module answers, reading mode. Never a module's own progress |
| `quiz:updates_seen` | `js/quiz/updates-page.js` | date and sentence of the newest update marked as seen |
| `quiz:fb_who` | `js/quiz/feedback.js` | optional remembered name / PGY label for the in-page feedback bar |
| `cpt-history`, `cpt-analytics` | `js/cpt-search.js` | recent searches and counts; predate the namespaces |
| `sk_search_recent` | `js/search.js` | the last few queries opened from `search.html`, with scope and hit count; this browser only |

Legacy keys no longer read are cleared by `QuizStore.resetLocal`; do not write them.

No credential keys remain. **Do not reintroduce a key field** without the owner (§7).

## 4. Adding a Quiz module

Schema and quality spec: `docs/authoring-quiz.md`. The rules that matter most:

1. File `js/quiz/modules/<slug>.js`, kebab-case; **`slug` equals the filename** (checked).
2. Wrap the file in an IIFE setting `window.__MCQ_MODULE = mod` and `window.QUIZ_MODULES['<slug>'] = mod` (where `mod = { meta, DOMAINS, CONCEPTS, ITEMS }`).
3. One manifest entry in `js/quiz/manifest.js`, with **`count` === `ITEMS.length`** and **`v` === 8-char SHA-256** (populated by `node tools/prep.mjs`, checked)
   and `subspecialty` a key of `QUIZ_SUBSPECIALTIES`.
4. Accent hue comes **only** from that subspecialty's entry in `QUIZ_SUBSPECIALTIES`; never invent
   a hex. A new subspecialty is an owner decision (§7).
5. MCQ items need `correct` matching an option id; recall items need `answer` (both checked).
   The engine tolerates missing `DOMAINS` or `CONCEPTS`; the quality spec requires both.
6. Run `node tools/prep.mjs` and `node tools/verify.mjs --slug <slug>` (plus `node tools/lint-quiz.mjs <slug>`). Recipe:
   `.claude/skills/quiz-module/SKILL.md`.

Modules are authored by hand; there is no generator.

**Interactive learning guides** (`docs/authoring-quiz-guide.md`, `.claude/skills/quiz-guide/SKILL.md`)
use the same subspecialty hues and the same rule that `accent` is never invented, with one entry in
`QUIZ_GUIDES`. The question modules a guide drills into are the source of truth for its questions:
add questions to a module (new ids, appended, never renumbered), never copy them into a guide.

## 5. Styling and theming

Components consume CSS custom properties only: **no raw colour values**. A new colour is a token in
the owning block (`css/site.css`, `css/quiz.css`, or Airway's `--aw-*` stage block). Theme and font
switching is only an attribute flip on `<html>` (`data-theme`, `data-font`), never a class swap on
components.

Colour always means something. Site-wide there are exactly two signals, from the audiogram:
`--signal` (right-ear red) = act and emphasis; `--signal-2` (left-ear blue) = science and research.
In Quiz, one hue per subspecialty. Quiz's one exception: its actions, focus ring and progress are
blue (`--ok-accent`), because inside a quiz red already means a miss (`--ok-incorrect`) and an action
must never read as a wrong answer; red stays for kickers (act). The Wiki
(`skflx/ohns-wiki-skflx`, `quartz/styles/custom.scss`) follows the site rule: prose and navigation in
ink, red only for hover, the current item and Active Recall, blue for science. Categorical colours that encode game state (Airway teams, topics,
difficulty) are allowed; decorative colour is not.

Cmd/Ctrl-K means "search where you are": on the site it opens the palette (`js/palette.js`, which also
indexes the wiki's notes); inside the wiki it opens the wiki's own search. Neither surface rebinds it.

Do not reintroduce: pill "eyebrow" badges above headings, emoji as icons, icon fonts, gradient or glow
backgrounds, soft drop shadows on cards, pastel rainbow tags, or a second visitor-selectable theme.

## 6. When to log

After a significant chunk, update `docs/wip.md` (current state per system) and run the documentation
pass in `AGENTS.md`.

## 7. Escalate to the owner: do NOT decide these yourself

- Any claim about medical correctness in module or figure content. Figures with invented
  shapes or data say "schematic" in the caption.
- Adding a subspecialty (a new hue) or changing `QUIZ_SUBSPECIALTIES`.
- Adding an API-key field, or any new third-party or network dependency (CDN, font service, analytics).
- Loosening a page's Content-Security-Policy (`docs/security.md`).
- Changing the device or measurements in `js/diagrams/cochlea.js`: the owner's own cochlea and implant.
- Merging to `master` (that is deploy).
- Anything that would put a secret in the repo.

## 8. Adding a figure

Use the figure system (`docs/diagrams.md`; playbook `.claude/skills/ascii-diagram/SKILL.md`). Do not
add an image, an SVG library or a canvas. One scene file per figure in `js/diagrams/`.

| Question | Answer |
|---|---|
| Does this spot need a figure? | Only if it shows what prose cannot: spatial relations, a schedule, a response surface. Never decoration. |
| Which inks? | `ink` for the subject; `signal` for at most one thing; `science` for measurement; `ok`/`bad` for outcomes. Nothing else is coloured. |
| Spin or rock? | Objects spin. Plots and diagrams with a reading direction rock. |
| Invented data or proportions? | Allowed, but "schematic" goes in the caption and the scene header, and it is flagged to the owner (§7). |
| A figure no page shows any more? | Delete the scene file (`check-data.mjs` fails on orphans). |
| A figure on a page rendered by JavaScript? | Emit the empty `<figure data-a3d>` and call `ASCII3D.mountAll(root)` after each render (Airway). No baked frame. |

## 9. Listing unfinished work (owner)

Unfinished work is listed, not hidden: `draft: true` on the Quiz guide or module entry (hub badge
plus a notice on its entry page), or a visible "Draft" notice on the entry page of any other new page
or tool. `unlisted` is for pages the owner wants unreachable (`atlas.html`), not for work in
progress. Removing `draft` is the owner's call.

**Live** means listed with a Draft notice. **Vetted** means its claims are verified by the owner, page by
page, as the owner reads them; a page goes from live to vetted without waiting for the rest of the site.

**A statement or drawing to check** inside live content is wrapped in `[[vet|…]]` (owner, 2026-12-29): it shows
in red in a Draft module or guide and as plain text in any other, and issue #538 lists
every one with a link (`node tools/checks.mjs --sync`). The owner ticks what is right and comments on what is wrong;
`node tools/checks.mjs` prints the ticks. Agents add the mark to what no source
supports or what was placed by hand in a figure (in the caption or explanation). Only the owner's word removes it. Not in a
question's stem or options, which print it as typed.

## 10. Settled owner decisions

- **Hero.** `index.html` leads with `skflx.MD`, not the owner's name (owner, 2026-12-27). The dot opens the
  name in smaller type (`.egg[data-egg="name"]`, `#hero-realname`); "MD" opens the portrait
  (`data-egg="portrait"`, `#hero-portrait`). Both are hidden only under scripting, so a reader without
  JavaScript sees them. Selecting the title opens neither (`js/egg.js`).
- **Eggs stay well hidden** (owner, 2026-12-28). No underline, hover colour, pointer cursor, label or hint in the page,
  search or `README.md`; only the keyboard focus ring shows. The CV timeline is one: `noindex`, opened from "globe" in About.
- **Global search hotkey.** `Cmd+K` / `Ctrl+K` in `js/site.js` opens search. Form input elements ignore the
  hotkey, and interactive tool pages opt out via `data-no-hotkey` on `<html>` or `<body>` (`airway-jeopardy`,
  `quiz-study`, `quiz-learn`, `pdf-chapter-splitter`) so in-progress state is never discarded.
- **Surgical red signal color.** `--signal` is calibrated to `#941B1B` (light, WCAG AAA 7.62:1) and `#F03E4D`
  (dark, WCAG AA 5.06:1), eliminating terracotta orange drift while preserving perceptual lightness with `--signal-2`.

- **Horizontally favorable angle fracture** (owner, 2026-12-29). A line running down and forward (posterior-superior to
  anterior-inferior) is favorable; down and backward (anterior-superior to posterior-inferior) is unfavorable.

## 11. Open data we may commit

- **Author names and e-mail addresses.** Author names may appear in the tree and in git history; history is not rewritten. E-mail addresses may not: `checkNoEmails` in `tools/check-data.mjs` fails on any in tracked text (`docs/security.md`). Owner, 2026-11-11.

## 12. Open decisions awaiting the owner

None open here; owner decisions live in GitHub issues labelled `type:decision`.
