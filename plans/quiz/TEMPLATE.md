# Quiz brief: <topic> (<faculty>, quiz <date>)

Blueprint for `.claude/skills/quiz-prep/SKILL.md`. Issue: #<n>. Target `<=250` lines total.

## 1. Identity & Mode

- Mode: `new-unit` | `guide-for-existing-module`
- Slug: `<slug>` · Subspecialty: `<OKSAT_SUBSPECIALTIES key>` · Contrast axis: `<axis or none>`
- Existing `practice` refs to reuse (never duplicate): `<module>:<id>`, ...

## 2. Sources & Conflict Rulings

| Tag | Source | Rank | Covers | Readable |
|---|---|---|---|---|
| S1 | faculty slides ... | 1 | ... | yes |

- Conflicts: `S1 vs S2: <claim>; key to S1; "Source conflict" trap in §<k>.<m>`.
- Range-synthesis rule (#406 item 10): synthesize overlapping numeric cutoffs into explicit clinical ranges or weight newer/higher-ranked guidelines rather than averaging; note discrepancies in `Discrepancy:` / `Source conflict`.

## 3. Touch List

- **Single pass (`<=6` chapters and `<=75` items, default):** `js/oksat/guides/<slug>/*.js`, `js/oksat/modules/<slug>.js` (if `new-unit`), `js/oksat/manifest.js`, `js/oksat/terms.js`, `images/oksat/<slug>/`, `README.md`, `docs/wip.md`, `*.html` stamps.
- **A/B split (only if `>6` chapters or `>75` items):** list A vs B files explicitly.

## 4. Chapter & Section Blueprints

**Do NOT pre-write full prose paragraphs or 4 option strings in the brief.** Keep each section to terse tagged claims and item blueprints; executor drafts the prose and 4 options from these specs.

### <k>. <chapter title> (~<min> min, `src`: S1, S2)

- TL;DR points (3–6 terse bullets).

#### <k>.<m> <section title> (concept `<key>`, `ref`: `<Folder>/<Note title>`)

- Claims: `<terse fact> [S1 p. 12]`; ...
- Visual / table / callout: `table (<cols>)` | `call (pearl|trap|mech|hook)` | `figure (<file>, <credit>)`
- Checks (2–3): `Q -> A`
- Items: `{ id, type: mcq|recall, scenario, key: <answer> [Tag], distractor_pool: [...] }` · `practice`: `[<refs>]`

## 5. Synthesis Cases

- `case-<name>`: vignette findings -> Q1 interpret, Q2 integrate, Q3 choose (name the naive-wrong trap).

## 6. Figures

- Per figure: `<filename>`, source/license, or owner-approved schematic/SVG geometry spec.
