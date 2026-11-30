# WIP — current state

One section per living system: state and next steps. A status document, not a
changelog. Detail lives in the owning doc named under each heading. Last reviewed: 2026-11-29.

## Handoff: what is open

- **Owner vetting:** parent issue #412, one sub-issue per guide/module (and the Atlas). Live = listed with a
  Draft notice; vetted = claims verified page by page.
- **CV page (#422).** **Quiz prep** queue: #386.
- **Agent work:** OKSAT engine inline styles, incremental (#321).

---

## Design system (`css/site.css`, `css/oksat.css`)

**State:** one token set. Paper and ink, hairline rules, Archivo and IBM Plex
Mono (self-hosted). Surgical red signal colours calibrated to `#941B1B` (light,
WCAG AAA 7.62:1) and `#F03E4D` (dark, WCAG AA 5.06:1), synchronized with the
`sk.oto` clinical wiki (`quartz.config.yaml`). OKSAT mirrors it as `--ok-*`;
Airway's stage follows the site theme on `--aw-*` tokens (see `AGENTS.md`).

---

## Figures: ASCII 3D (`js/ascii3d.js`, `js/diagrams/`)

**State:** three scenes, each an egg (`js/egg.js`): **Cochlea** (About, from
"electrode"), **Fusion** (Research, from "Binaural pitch fusion") and **Larynx**
(Airway Rounds, from the "Airway" heading). The cochlea is fitted to the owner's
CT and implant; turn count, canal width, ganglion radius and contact angles are
assumed. The fusion curves are schematic. The larynx has schematic adult-male
proportions. All three are owner-vetting items.

**Next:** figures inside OKSAT items (needs a hook in `js/oksat/engine.js`).
Candidates the prose already asks for: facial nerve course, IAC nerve quadrants,
semicircular canal planes.

---

## One-pager (`index.html`)

**State:** an index. Name beside a hero that opens its portrait from the "MD"
word (`docs/decisions.md` §10) with an accessible toggle, guarded text selection,
and an organic 0.5s decelerating glide curve. Five numbered sections, all folded
at load; each opens from its head or from a link into it; with no JavaScript all
five are open. Sticky section heads on desktop. The residency year is computed
in `js/onepager.js` and duplicated as a no-JS fallback in the HTML: change both or neither.

**Next (owner):** add the CV. The hero link stays removed until `documents/cv.pdf`
exists; then add a `Curriculum vitae` item to `.hero-links` in `index.html`.

---

## Search and navigation (`js/site.js`, `search.html`)

**State:** global `Cmd+K` / `Ctrl+K` shortcut. Form element focus and interactive
app pages (`airway-jeopardy.html`, `oksat-study.html`, `oksat-learn.html`,
`pdf-chapter-splitter.html`) opt out via `data-no-hotkey` on `<html>` or `<body>`
to prevent state loss.

**Search page:** an empty box shows a scope switch (All, Questions, CPT), recent searches
(`sk_search_recent`) and a few concepts to try, drawn from the loaded modules.

**Palette:** `Cmd/Ctrl+K` opens `<dialog id="cmd-k-palette">` (`js/palette.js`, loaded on the
first press) over site pages, OKSAT guides and modules, CPT codes and wiki notes. The wiki index
is fetched on the first open only. If the palette cannot load, the key goes to `search.html`.

---

## OKSAT (`oksat.html`, `oksat-study.html`, `oksat-learn.html`)

**State:** a hub, a question viewer and an Interactive learning viewer. The hub
has two segments: **Interactive learning** (guides) and **Question modules**.
Modules are hand-authored data files in `js/oksat/modules/`, one manifest entry
each; the engine renders all of them. Progress stays in the browser. Each module
and guide links to its sk.oto map (`OKSAT_SKOTO`, `live: true`). All three pages share
the site's top bar (wordmark, breadcrumb, Search, Aa, theme); the hub's progress and
backup dialog opens from the Aa menu, and a Resume row leads to the last unfinished
module or guide.

Interactive learning guides (`docs/authoring-oksat-guide.md`):

- **AR · CRS · AERD** (`ar-crs-aerd`): ten chapters, all draft. Primary papers were not
  re-read line by line. One cross-source
  difference is flagged in `allergy-testing` q95 (NARES eosinophil cutoff).
- **Normal Ear Anatomy** (`ear-anatomy`, plan `plans/2026-11-02-ear-anatomy-guide.md`):
  listed as **Draft**; removing the notice is the owner's call. Figures and CT slices
  are credited in `images/oksat/ear-anatomy/ATTRIBUTION.md`. A region is a
  pointer at UW's label tip, not a segmentation.
- **Whisking and auditory cortex** (`jc-whisking-auditory-cortex`, plan
  `plans/2026-11-10-jc-whisking-auditory-cortex.md`): listed as **Draft**. Reads one
  open-access paper figure by figure, with cropped paper figures under CC BY 4.0
  (`images/oksat/jc-whisking-auditory-cortex/ATTRIBUTION.md`). No question module, so
  no drill rows.
- **IAC anatomy** (`iac-anatomy`, plan `plans/2026-11-23-iac-anatomy-guide.md`, issue #326):
  listed as **Draft**; every chapter and its companion module are built. Open: the wiring passes and
  Sonnet reviews (#347–#352), then the owner's listing call (#353).
- **Cholesteatoma & Chronic Ear** (`cholesteatoma`, brief `plans/quiz/2026-11-30-cholesteatoma-chronic-ear.md`, issue #385):
  listed as **Draft**, with its companion module; textbook figures credited in `images/oksat/cholesteatoma/ATTRIBUTION.md`.

Question module without a guide: **Congenital neck masses** (`congenital-neck-masses`, brief
`plans/quiz/2026-12-07-congenital-neck-masses.md`), listed as **Draft**.

Images under `images/oksat/` are WebP (capped at 1600 px), except the generated CT slices, which stay PNG.

None of the newer modules is clinically verified except where its explanations say so.
Otoplasty's explanations flag vault-versus-StatPearls discrepancies for owner review.

**Next:** more guides (`/oksat-guide`), each built with its questions; the plan is
`docs/oksat-learn-roadmap.md`. Laryngology and head-and-neck oncology have hues
reserved in `OKSAT_SUBSPECIALTIES` but no modules. AO CMF content to fold into facial trauma.

---

## Airway Rounds (`airway-jeopardy.html`)

**State:** complete and self-contained: Rounds, Jeopardy board, quick quiz and browse
modes. Unfinished games survive a reload, per tab (saved-game keys and limits in `js/airway/app.js`). The stage follows the site theme: light for rooms, dark for projectors.

**Next:** nothing planned. Keep it CDN-free; that constraint is the feature.

---

## PDF chapter splitter (`pdf-chapter-splitter.html`)

**State:** working. Logic in `js/pdf-chapter-splitter.js`; pdf-lib and JSZip
vendored (`js/vendor/README.md`). Reads the PDF in memory; writes nothing to storage but the theme.

**Next:** nothing planned.

## CPT search (`cpt-search.html`)

**State:** working, on `css/site.css`. Logic in `js/cpt-search.js`; history in
`localStorage` (`cpt-history`, `cpt-analytics`). The code table is hand-maintained inline data.

**Next:** nothing planned.

---

## Shindo Protocol: postop hypocalcemia (`hypocalcemia.html`)

**State:** listed tool (one-pager Tools, hero index, palette). The OHSU OTO-HNS
protocol, verbatim in `js/hypocalcemia-protocol.js`, driven by a DOM-free
`evaluate()` in `js/hypocalcemia.js`: questions appear as the protocol needs
them, the plan groups steps by time and quotes each cited line, and the full
text sits below with cited lines ruled. The owner's rules for what the text
leaves open are marked "Owner rule" in their sections (`added: true`, ids
`x.*`): cutoffs count as exceeding unless the text writes the equality; Payne;
PTH in pg/mL; PTH < 10 always checks the 11 AM calcium for its trend (5 AM ≥ 8
follows item 5); an equal value counts as stable when asymptomatic; symptoms
are asked at every PTH < 10 check and escalated by clinical judgement; item 4
below 7 is treated as item 6; 6b over 6a; PTH 10–15 with AM PTH < 10 and
calcium < 8.5 moves to the PTH < 10 pathway. No input combination is left
unspecified. No storage.

**Next (owner):** vet the step wording against the quoted lines.

---

## Atlas (`atlas.html`)

**State:** unlisted (`noindex`). Hand-authored midsagittal SVG; values are draft until
the owner vets them. Source `tools/atlas/anatomy.json`, baked by `tools/atlas.mjs`.

**Next:** owner vetting of control points and sources (`docs/atlas.md`).

---

## Archive (`archive/`)

**State:** kept content, served by nothing (`archive/README.md`). Only the
temporal-bone seed set is owner-vetted.

**Next:** optional. Vetting nodes, or mining them into OKSAT modules, is not scheduled.

---

## Verification

**State:** `docs/verification.md`; CI runs the core list on every PR.
