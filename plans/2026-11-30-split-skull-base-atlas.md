# Plan: move SSB + OLSB to `skflx/skull-base-atlas`

- **Status**: Approved 2026-11-29 (owner go; D1–D6 confirmed)
- **Created**: 2026-11-30
- **Assigned**: Opus plans and owns git/GitHub; Gemini Neon (agy) does the file edits in phases 1–2

## 1. Objective

SSB (`ssb.html`) and OLSB (`OLSB.html`) and everything only they use leave this repo for
`skflx/skull-base-atlas` (public, default branch `main` = the phase 0 import), where the owner develops them until they
are ready. The main site keeps only what it serves; its CI, tools and docs lose every SSB/OLSB branch.
Open SSB/OLSB issues move with the code.

**Done when:** the atlas repo serves both pages locally and its own CI passes; the main repo has no file,
check, test, doc line or link that names `ssb`, `OLSB`, `tbone`, `openear` or three.js (except the
pointer described in D2), and its CI passes; the six issues live in the atlas repo.

## 2. Decisions (defaults; owner may override before phase 1)

- **D1. No live cross-links from the main site.** OKSAT guides drop the "Open in 3D model" link
  (`js/oksat/learn.js`, `OLSB.html#m=3d&sel=`); `atlas.html` keeps the two regions drawn but they stop
  linking (`tools/atlas/anatomy.json` `lsb`/`asb` lose `href`, re-bake). Re-link when prime time.
- **D2. The glossary forks.** OKSAT guides (hotspot, neighbors) read `js/olsb/glossary.js`. It is copied
  verbatim to `js/oksat/glossary.js` in the main repo, global renamed `window.OLSB` → `window.OKSAT_ANATOMY`
  (readers: `js/oksat/learn.js`, `tools/check-data.mjs` ×2, `tools/test-oksat-learn.mjs`). The atlas repo's
  copy is the development copy; a line in `docs/authoring-oksat-guide.md` says the two are merged on
  reunification.
- **D3. History:** one import commit in the atlas repo naming the source commit SHA; no `filter-repo`.
  The full history stays in this repo.
- **D4. Generated OKSAT crops stay.** `images/oksat/ear-anatomy/` and `iac-anatomy/` are committed output of
  `tools/tbone-pipeline/slices.py`; they stay here, the generator moves. Their `ATTRIBUTION.md` names the
  generator as `skflx/skull-base-atlas:tools/tbone-pipeline/slices.py`.
- **D5. Pages for the atlas repo stays off** until the owner enables it.
- **D6. `archive/`, `atlas.html`, `tools/atlas*` stay** (not SSB/OLSB; Atlas is vetted and listed from here, #420).

## 3. Inventory

**Moves (then deleted here):**

| Kind | Paths |
|---|---|
| Pages | `ssb.html`, `OLSB.html` |
| CSS | `css/ssb.css`, `css/olsb.css` |
| JS | `js/ssb/`, `js/olsb/`, `js/vendor/three-0.186.1/` |
| Data | `ssb/`, `tbone/`, `openear/` |
| Tools | `tools/ssb-pipeline/`, `tools/tbone-pipeline/`, `tools/test-ssb.mjs`, `tools/ssb-content.mjs`, `tools/ssb-fixture-ct.mjs`, `tools/ssb-frames.mjs`, `tools/olsb-ct-fit.mjs` |
| Docs | `docs/ssb.md`, `docs/authoring-ssb.md`, `docs/ssb-imagegen.md` |
| Plans | `plans/2026-10-07-ssb-roadmap.md`, `2026-11-03-uw-temporal-bone-volume.md`, `2026-11-04-tbone-sources.md`, `2026-11-09-ear-truth-concordance.md`, `2026-11-29-ssb-olsb-unify.md` |

**Copied (stay here too):** `css/site.css`, `fonts/`, `js/theme-boot.js`, `js/site.js`, `tools/smoke-lib.mjs`,
`tools/stamp-assets.mjs`, `tools/check-data.mjs` (as a base to cut down), `package.json`, `package-lock.json`,
`.editorconfig`, `.gitignore`, `js/vendor/README.md` (three.js section only).

## 4. Phases

### Phase 0 — Opus: verbatim import (no edits)
- [ ] `rsync` the Moves + Copied rows into `skull-base-atlas/` at the same paths; commit
      `Import SSB and OLSB from skflx.github.io@<sha>` on `main`. Done: `f665c38`, from `09c0975`; nothing moved has changed since.

### Phase 1 — Neon, in `skull-base-atlas/` on branch `standalone` (mode `auto`): make it standalone
- [ ] `js/site.js`: drop the command palette (fetches `js/palette.js`, indexes the main site); keep theme toggle.
- [ ] `tools/check-data.mjs`: keep only security (scoped to `ssb.html`, `OLSB.html`), stamps, SSB graph,
      lining meshes, OLSB dioramas/volume/truth, tbone header, openear, pipeline inputs, no-emails. Delete the rest
      (OKSAT, guides, airway, CPT, figures, atlas, agents) and the `UNLISTED` link rule.
- [ ] `tools/stamp-assets.mjs`: keep as is (the SSB module graph is its main job here); root `*.html` = the two pages.
- [ ] `tools/smoke-pages.mjs`: new, `PAGES` = the SSB and OLSB entries cut from the main one (with `tboneRoutes`).
- [ ] `.github/workflows/ci.yml`: `check-data`, `smoke-pages`, `test-ssb` (unfrozen here; let it run).
- [ ] `AGENTS.md` (+ `CLAUDE.md` pointer): the SSB, OLSB, tbone sections and the conventions that apply,
      cut from the main `AGENTS.md`; `README.md` short overview with the UW credit rule (`ssb/LICENSE-data.md`).
- [ ] `docs/ssb.md` and plans: fix paths that named main-repo files; frozen notice becomes "in development".
- [ ] Acceptance: `node tools/stamp-assets.mjs` clean, `node tools/check-data.mjs` OK,
      `node tools/smoke-pages.mjs` OK, `node tools/test-ssb.mjs` passes (report any failure, don't paper over it).

### Phase 2 — Neon, in `skflx.github.io/` on branch `split-skull-base-atlas` (mode `auto`): debloat

Goal: keep the site zippy. Every test, check, smoke entry and CI step that exists for SSB/OLSB goes
(`test-ssb` moves; nothing here launches WebGL or loads three.js afterwards).
- [ ] Delete every Moves row.
- [ ] D2 glossary fork; D1 link removal in `js/oksat/learn.js`, `tools/atlas/anatomy.json` (+ `node tools/atlas.mjs` bake), and the 10-T14e case in `tools/test-oksat-learn.mjs`.
- [ ] `tools/check-data.mjs`: delete `checkOlsb`, `checkOlsbVolume`, `checkOlsbTruth`, `checkSsb`,
      `checkLiningMeshes`, `checkPipelineInputs`, `checkTboneHeader`, `checkOpenear`, the three.js hashes,
      `ssb.html`/`OLSB.html` in `SELF_CONTAINED`/`UNLISTED`, `OLSB_LINKERS` and the OLSB/ssb link rule
      (keep: only nothing links to `atlas.html` except as today). Remove helpers left unused.
- [ ] `tools/stamp-assets.mjs`: delete the SSB module-graph section and `js/ssb/stamps.js` generation.
- [ ] `tools/smoke-lib.mjs`: drop the SwiftShader/WebGL launch flags and their comment (checked: no other page uses WebGL);
      `tools/smoke-pages.mjs`: drop the SSB/OLSB entries and `tboneRoutes`.
- [ ] Docs: `AGENTS.md` (Architecture: delete SSB, OLSB, tbone sections; the Atlas and Other-pages lines;
      one line under "sk.oto wiki"-style: "SSB and OLSB are developed in `skflx/skull-base-atlas`"),
      `README.md`, `docs/decisions.md` (ES-module page row, `ssb:prefs` key, frozen paragraph, OpenEar line),
      `docs/security.md`, `docs/verification.md`, `docs/wip.md`, `docs/atlas.md`, `docs/authoring-oksat-guide.md`,
      `js/vendor/README.md`, `plans/README.md`, `plans/2026-11-02-ear-anatomy-guide.md`,
      `plans/2026-11-23-iac-anatomy-guide.md`, `plans/iac-briefs/imaging.md`, `plans/iac-figures/README.md`,
      both `ATTRIBUTION.md` (D4). `ascii3d.js`'s "three.js renderer" comment: confirm it loads no three.js; leave code alone.
- [ ] Acceptance: `grep -rniE 'ssb|olsb|\btbone|openear|three-0' --exclude-dir=.git --exclude-dir=node_modules .`
      returns only D2's reunification line, D4's attribution lines, and the AGENTS.md pointer; then every command
      in AGENTS.md "Verify before pushing" passes.

### Phase 3 — Opus: review, git, GitHub
- [ ] Review both diffs against this plan; publish the agy review artifact; **hold for owner OK**.
- [x] Push both branches; draft PR in each (atlas: `standalone` → `main`; main: `split-skull-base-atlas` → `master`) (main PR `Closes` nothing; references #421).
- [x] Issue migration (REST only: transfer needs GraphQL, which this environment refuses). For each of
      **#421, #410, #301, #296, #266, #244**: create labels in the atlas repo; create the issue there with the
      same title and labels, body prefixed `Moved from skflx/skflx.github.io#N`, existing comments appended
      with author and date; then comment the new link on the original and close it `not_planned`.
      Stay: #412–#423 (vetting; #420 Atlas stays per D6), quiz prep, #321.
- [x] Repoint plan/doc references to the moved issue numbers in the atlas repo.
      Moved: #244→atlas#1, #266→#2, #296→#3, #301→#4, #410→#5, #421→#6.

## 5. Risks

- `checkGuides` validates guide `g` ids against the glossary; D2 keeps that rule working on the fork.
- OKSAT ear/IAC guide crops can no longer be regenerated here; acceptable (D4).
- `localStorage` `ssb:prefs`: once the atlas repo is served at `skflx.github.io/skull-base-atlas/` it is the same
  origin, so existing prefs survive; nothing to migrate.
- Main-repo history before the split is the only record of the pre-import SSB/OLSB history (D3).
