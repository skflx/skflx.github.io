# Spec: Learning-First Workflow & Architecture Streamlining (`skflx.github.io` · `sk.oto` · `ohns-wiki-skflx`)

- **Status**: Implemented (PR pending review; `M2` live flip pending Cloudflare Worker deploy)
- **Created**: 2026-11-30
- **Tracking issue**: `#433` (and closes `#321`)
- **M2 Design Update**: Replaced local-only Vet Flag digest/export with a zero-login, 1-tap inline feedback bar (`js/oksat/feedback.js`) backed by a stateless Cloudflare Worker (`tools/feedback-worker/worker.js`) that opens triaged GitHub Issues directly (`OKSAT_FEEDBACK.live: false` until deployed and Worker domain approved in CSP), plus `tools/feedback.mjs` for agent triage.
- **Scope**: `skflx/skflx.github.io` (Site / OKSAT), `Desktop/sk.oto` (Vault), `skflx/ohns-wiki-skflx` (Wiki)
- **Roles**: Frontier planner/orchestrator (Carbon / Opus) owns source judgment, specs, and final diff review; fast executor (Hydrogen) runs bounded work packages (`WP-M1`…`WP-M7`); owner vets medicine and merges.

---

## 1. Bird's-Eye Diagnosis: Where Building Is Stealing Time From Learning

Your 3-layer learning architecture (`docs/oksat-learn-roadmap.md`) is pedagogically sound:
1. **Reference (`sk.oto` → `ohns-wiki-skflx`)**: 1,005 atomic notes for rapid lookup.
2. **First-pass teaching (`oksat-learn.html`)**: guides with `check` retrieval prompts and inline `practice` items.
3. **Locked retrieval (`oksat-study.html`)**: standalone MCQs, recall items, and synthesis cases.

**The product is right; the plumbing around it forces you to act as a release engineer, merge-conflict resolver, and copy-editor across three repositories.** Six concrete bottlenecks account for nearly all non-learning overhead measured over the last week:

1. **Double-writing every Monday quiz (`#385` pilot evidence)**:
   - `plans/quiz/2026-11-30-cholesteatoma-chronic-ear.md` grew to **164 KB (761 lines)**—larger than the shipped JS—because the orchestrator wrote full prose, 4 option strings per MCQ, and pearls in Markdown, then Hydrogen rewrote all of it into JS across two serial PRs (`#401`, `#402`), followed by `#403`, `#405`, and `#409` (**5 PRs, 2 specs, 1.1M AGY tokens** for one Monday quiz).
   - Despite that ceremony, `#404`/`#406` still caught **7 MCQs where the keyed answer was the longest option**, bracketed source tags leaked into stems, and bunched `practice` refs—mechanical defects that `lint-oksat.mjs` and `lint-oksat-guide.mjs` do not yet enforce.
   - Note for today (`Mon 11/30`, prep start for `Mon 12/7 · MacArthur · Congenital head and neck masses`, `#386`): `js/oksat/modules/congenital-neck-masses.js` (64 items, `#399`, vetting `#416`) **already exists**; the pipeline currently lacks a fast "guide-only over existing module" path.

2. **High-friction vetting loop (studying on phone vs. logging fixes in GitHub)**:
   - Your irreplaceable job is reading guides/modules at phone width and vetting clinical claims. Right now there is zero in-page capture: spotting an issue on `q18` while studying requires leaving the page, remembering the item/section ID, opening GitHub `#412` sub-issues, and typing comments.
   - Signing off on a vetted guide requires dropping `draft: true` in `js/oksat/manifest.js` **and** editing `review: 'draft'` → `'verified'` across every chapter file (`5–14` files per guide).

3. **Global file contention, stamp cascades, and the 20-iframe loader in `skflx.github.io`**:
   - **Stamp cascade**: `tools/stamp-assets.mjs` writes `MANIFEST_V` into `js/palette.js`, which changes `palette.js`'s hash, which rewrites `PALETTE_V` in `js/site.js`, which rewrites `?v=` in **all 11 root `.html` files** (`index.html`, `Fusion.html`, `airway-jeopardy.html`, `hypocalcemia.html`, etc.) whenever a single OKSAT module is added or updated (`60/60` recent commits touched stamps, `manifest.js`, or `terms.js`). Meanwhile, dynamically loaded module/chapter data files (`js/oksat/modules/*.js`, `js/oksat/guides/*/*.js`) have **no `?v=` stamp at all** (`stamp-assets.mjs` line 18), risking 10-minute stale CDN reads right after a fix deploys.
   - **20 hidden iframes**: Because module files declare top-level `const meta, DOMAINS, CONCEPTS, ITEMS`, two modules cannot load in one window. Both `js/oksat/learn.js` and `js/search.js` spawn up to **20 hidden `<iframe>` documents** and deep-clone `__MCQ_MODULE` via `JSON.parse(JSON.stringify(...))`.
   - **7.6 MB `Cmd+K` download & broken local wiki search**: `js/palette.js` fetches `ohns-wiki-skflx/static/contentIndex.json` (**~7.6 MB**) on first `Cmd+K` just to keep `{slug, title, tags}` (~80 KB), and always 404s on `http://localhost:8000/`.
   - **Brittle `terms.js` idle check**: `check-data.mjs` fails CI if `js/oksat/terms.js` holds *any* abbreviation no current guide uses, turning a shared specialty dictionary into a reference-counting lock.

4. **Fragile 3-repo sync (`sk.oto` → `ohns-wiki-skflx` → `skflx.github.io`) & current repo drift**:
   - Currently on disk: `sk.oto` points `origin` at a nonexistent `https://github.com/skflx/sk.oto.git` (`Repository not found`), is `ahead 8` locally with **31 uncommitted files**, and `ohns-wiki-skflx` has **1,015 uncommitted files** from an un-deployed `modified:` frontmatter export.
   - Merging duplicate notes in `sk.oto` (Rule 15) blocks `sync_vault.py --publish` whenever `skflx.github.io` cites the old note title—even though `sk.oto` preserves old titles in YAML `aliases:` and `ohns-wiki-skflx` runs `@quartz-community/alias-redirects`.
   - `ohns-wiki-skflx#9` (wiki backfill from 24 modules/guides) is tracked by hand instead of computed against `skoto-notes.json`.

5. **60-second verification tax on every tiny content edit**:
   - Measured locally on this Mac: static Node checks (`check-data`, `lint-oksat`, `lint-oksat-guide`, `test-hypocalcemia`) take **0.45s combined**, while the 3 Playwright suites take **58.8s** (`smoke-pages` 9.1s including `16 × 400ms = 6.4s` of hardcoded `waitForTimeout(400)`; `test-oksat-engine` 32.4s across sequential contexts and 1800ms lock waits; `test-oksat-learn` 17.2s), launching Chromium 3 separate times—and CI re-downloads Chromium on every PR without caching `~/.cache/ms-playwright`.

6. **Two separate OKSAT item engines (`engine.js` React+`htm` vs. `learn.js` vanilla DOM)**:
   - `oksat-study.html` is the **only** page on the site loading `react-18.3.1`, `react-dom-18.3.1`, and `htm-3.1.1` (~145 KB). Yet `js/oksat/learn.js` already renders the exact same MCQ and recall items in pure vanilla DOM—*with* `**bold**`, `*italic*`, `[[src|…]]`, and `terms.js` acronym popovers, whereas `engine.js` renders plain text only (forcing two incompatible authoring dialects, blocking figures in module items, and leaving open inline-style issue `#321`).

---

## 2. Summary Decision Matrix

Pick the moves you want (`Recommended` = default yes). Each move is self-contained and has an independent executor Work Package in §4.

| Move | Summary | Primary Payoff | Effort / Touch | Recommended |
| :--- | :--- | :--- | :--- | :--- |
| **`M1`** | **Single-write quiz-prep brief + 1-PR build + `#404`/`#406` lints + `commit-msg` hook** | ~50–60% faster weekly quiz prep; catches longest-key & tag leaks in 0.1s | Low (`quiz-prep` skill, template, 2 linters, git hook) | **Yes (Wave 1)** |
| **`M2`** | **In-page phone/desktop Vet Flag drawer + single-source `draft` flag in `manifest.js`** | Flag suspect items mid-study (`f`), 1-tap copy Markdown digest; 1-line vet sign-off | Low–Med (`store.js`, `learn.js`, `engine.js`, `lint-oksat-guide.mjs`) | **Yes (Wave 2)** |
| **`M3`** | **Break HTML stamp cascade, kill 20-iframe loader, instant `search-index.json`, `tools/prep.mjs`** | Zero unrelated HTML/JS churn; module `?v=` stamps; instant `search.html` & `Cmd+K` (kills 7.6 MB fetch) | Med (mechanical IIFE wrap of data files + `prep.mjs` + `palette`/`search`/`learn`) | **Yes (Wave 2)** |
| **`M4`** | **One-command `sync_vault.py --all`, alias-safe `sk.oto` refs, auto-backfill diff, clean drift** | 1 command syncs Drive + Wiki + Site snapshot; vault merges stop breaking OKSAT | Med (`sync_vault.py`, `skoto-notes.mjs`, new `retarget` & `check-backfill` tools) | **Yes (Wave 2)** |
| **`M5`** | **Fast `tools/verify.mjs` (`--changed` in 2.5s; parallel `--full` in ~11s) + CI Chromium cache** | 20× faster content verification; 5× faster full browser verification; faster PR CI | Low (`tools/verify.mjs`, `smoke-pages.mjs`, `test-oksat-engine.mjs`, `ci.yml`) | **Yes (Wave 1)** |
| **`M6`** | **Retire React+`htm`; unify OKSAT item rendering in pure vanilla JS (`js/oksat/item.js`)** | Deletes 3 vendor libs, closes `#321`, brings acronym popovers + formatting + figures to `oksat-study` | Med–High (`engine.js` rewrite + shared `item.js` with `learn.js`; 166 existing Playwright assertions guard it) | **Yes (Wave 3)** |
| **`M7`** | **Automate `sk.oto` `--status` & `--graduate` + state-only `WIP.md`** | Cuts 8-step draft graduation to 1 command; stops verbose `WIP.md` session essays | Low (`sync_vault.py`, `sk.oto/AGENTS.md`, `IMPLEMENTATION_PLAN.md`, `WIP.md`) | **Yes (Wave 3)** |

**Suggested rollout**:
- **Wave 1 (Today, ~30 min — before starting `Mon 12/7 Congenital neck masses` guide)**: `M5` + `M1`. Immediately speeds up verification and cuts quiz-prep overhead in half.
- **Wave 2 (Core infrastructure de-frictioning)**: `M3` → `M2` → `M4`. Eliminates merge conflicts, iframes, 7.6 MB palette lag, phone vetting friction, and 3-repo manual syncs.
- **Wave 3 (Deep cleanup)**: `M6` + `M7`. Removes React/htm (`Closes #321`) and automates vault graduation.

---

## 3. Detailed Moves: Design, Pros & Cons

### Move 1 (`M1`): Single-Write Quiz-Prep Pipeline, `#404`/`#406` Lints & Commit Hook

**What changes**:
1. **Compact Skeleton Brief (`≤250 lines`)**: Replace prose-and-options pre-writing in `plans/quiz/TEMPLATE.md` with a compact decision brief:
   - Ranked sources + explicit conflict rulings.
   - Evidence-synthesis rule (`#406` item 10): when sources report clustered values (e.g., `1.5×` vs. `2×`), state the range (`~1.5–2×`) citing both, anchor recall on the cleaner clinical landmark, and weight newer primary/guideline evidence over >20-year-old single-center series.
   - Per section: concept key, `sk.oto` refs, atomic claims `[SourceTag p./§]`, visual/table spec, and item blueprints `{id, type, scenario, keyed_fact_and_tag, distractor_pool}`—Hydrogen writes the full prose and option strings **once**, directly in JS.
2. **Default to 1 Executor Pass + 1 PR (`gemini/<slug>`)** for standard quiz units (`≤6` chapters, `≤75` items), plus an explicit **"Guide-Over-Existing-Module" fast path** (for topics like `congenital-neck-masses` where the module already exists: audit/reuse existing items first and append only missing section concepts). Reserve the 2-PR `A/B` split for oversized units (`>6` chapters or `>75` items).
3. **Mechanical Lints from `#404`/`#406`**:
   - `tools/lint-oksat.mjs`:
     - **Longest-key trap**: `ERROR` on `draft: true` modules (`WARN` on legacy vetted modules, per-item opt-out `allowLongKey: true`) when an MCQ's `correct` option text is strictly longest and exceeds the longest distractor by `>12` chars and `>15%`, or when `>35%` of a module's MCQs have the strictly longest option as `correct`.
     - **Raw source-tag / chip leakage**: `ERROR` when `stem` or `options[].text` contains raw `[A-Z]\d+` tags (e.g. `[K14]`, `[C2, P16]`) or `[[src|…]]`.
   - `tools/lint-oksat-guide.mjs`:
     - **Duplicate `practice` ref**: `ERROR` (or `WARN` on `RELAXED`) if the same `module:item` ref is placed in `practice` blocks of more than one section in the same guide (`#406` item 12).
4. **Git `commit-msg` Hook (`tools/hooks/commit-msg` + `node tools/install-hooks.mjs`)**: Rejects commit messages with `>1` non-comment line, `>72` characters, `Co-Authored-By:`, session URLs, or model names (`#406` item 15).

- **Pros**:
  - Cuts brief authoring tokens/time by ~65% and cuts PR/CI round-trips per quiz from 2–5 down to 1–2.
  - Catches option-length giveaways, leaked source tags, and repeated `practice` items in `0.1s` locally instead of burning frontier review tokens and owner reading time.
  - Enforces one-line commit hygiene mechanically rather than via prompt reminders.
- **Cons**:
  - Hydrogen composes sentence-level wording directly from structured claims rather than copying pre-written prose from the brief (mitigated by mandatory `[[src|…]]` chip linting and the post-build cross-family review pass).
  - Requires `node tools/install-hooks.mjs` once per local clone (Git does not clone `.git/hooks/` automatically; `tools/verify.mjs` can auto-install if `.git/hooks/commit-msg` is absent).

---

### Move 2 (`M2`): In-Page Phone/Desktop Vetting Mode & Single-Source `draft` State

**What changes**:
1. **In-Page Vet Flagging (`js/oksat/store.js`, `js/oksat/learn.js`, `js/oksat/engine.js`, `css/oksat.css`)**:
   - Store per-item / per-section review flags in `oksat:vetnotes:<rev>` (`{ v: 1, notes: { '<slug>#<target>': { tag, note, at } } }`), registered in `docs/decisions.md` §3 and included in Export/Import/Reset.
   - On `oksat-study.html` (button + `f` shortcut when not typing) and `oksat-learn.html` (subtle `Flag` button in section header and inline `practice` header): opens a compact inline popover with 4 one-tap tags (`Verify source`, `Wrong / fix`, `Reword`, `Vetted OK`) + optional single-line note.
   - When `oksat:vetnotes:<rev>` has entries (for the current slug, or all slugs in the hub's Aa `Progress and backup…` dialog), show **"Copy vet digest (N)"** (copies clean Markdown bullets grouped by file/item ID to clipboard) and **"Clear flags"**. Zero network calls, zero CSP changes.
2. **Single-Source `draft` State in `js/oksat/manifest.js`**:
   - Make `entry.draft === true` in `OKSAT_GUIDES` / `OKSAT_MANIFEST` the canonical draft switch.
   - In `js/oksat/learn.js` and `tools/lint-oksat-guide.mjs`: allow `chapter.review` to be omitted, inheriting `guide.draft ? 'draft' : 'verified'` (an explicit `chapter.review` still overrides if a guide is vetted chapter-by-chapter). Removing `draft: true` in `manifest.js` vets the whole guide in one line.

- **Pros**:
  - Lets you capture clinical corrections in 2 seconds with one thumb on your phone without leaving the question or opening GitHub, then paste one batch digest into Carbon/Claude when ready.
  - Eliminates touching 5–14 chapter files + re-stamping just to mark a guide vetted.
- **Cons**:
  - Vet flags live in browser `localStorage` until copied/exported (same tradeoff as OKSAT study progress; mitigated by 1-tap clipboard copy + inclusion in JSON backup).
  - Adds ~110 lines across `store.js`, `learn.js`, `engine.js` (or shared `item.js` if `M6` is also selected), and `oksat.css`.

---

### Move 3 (`M3`): Break Stamp Cascades, Kill the 20-Iframe Loader, Build Instant Local Search Index & Add `tools/prep.mjs`

**What changes**:
1. **Break the `manifest -> palette -> site -> 11 *.html` Stamp Cascade**:
   - Remove `MANIFEST_V` and `CPT_V` from `js/palette.js` and remove `PALETTE_V` from `js/site.js`? Keep `PALETTE_V` in `js/site.js` **only** hashing `js/palette.js`'s own static source bytes (which almost never change!).
   - Generate a compact committed `js/search-index.json` (OKSAT guides, modules, concepts, question stems, CPT rows, and all 1,005 `sk.oto` note titles/slugs/tags from `tools/skoto-notes.json` — ~130 KB raw, ~28 KB gzipped on GitHub Pages).
   - Both `js/palette.js` (`Cmd+K`) and `js/search.js` (`search.html`) read `fetch('js/search-index.json', { cache: 'no-cache' })` (conditional `ETag` / `304 Not Modified` on repeat opens; always fresh immediately on deploy; zero `?v=` cascade!).
   - Stamp per-module and per-chapter 8-char SHA-256 `v` fields directly on each entry in `js/oksat/manifest.js` (`viewer.js` and `learn.js` append `?v=` + `entry.v`), so:
     - Editing an OKSAT module or guide touches **zero** non-OKSAT HTML files (`index.html`, `Fusion.html`, `airway-jeopardy.html`, `atlas.html`, `cpt-search.html`, `hypocalcemia.html`, `pdf-chapter-splitter.html`, `search.html`, `js/site.js`, `js/palette.js` remain 100% untouched!).
     - Module and chapter JS edits are properly cache-busted on GitHub Pages immediately on merge.
2. **Eliminate the 20-Iframe Loader (`window.OKSAT_MODULES` / `window.OKSAT_CHAPTERS`)**:
   - Mechanically wrap each `js/oksat/modules/<slug>.js` in an IIFE `(function () { ... const mod = { meta, DOMAINS, CONCEPTS, ITEMS }; window.__MCQ_MODULE = mod; (window.OKSAT_MODULES = window.OKSAT_MODULES || {})['<slug>'] = mod; })();` (and analogously `window.OKSAT_CHAPTERS['<guide>/<id>']` on chapter files).
   - Delete `inFrame()` in `js/oksat/learn.js` and `loadModule()` iframes in `js/search.js` (`learn.js` loads modules via plain `<script>` injection in the main document; `search.js` uses `js/search-index.json` directly).
3. **One `node tools/prep.mjs` Pre-Commit Command + Relaxed `terms.js` Idle Rule**:
   - `node tools/prep.mjs` auto-fills `count` (`ITEMS.length`), `sections` (`ch.sections.length`), and `v` (8-char SHA-256) in `js/oksat/manifest.js`, writes `js/search-index.json`, and runs `stamp-assets.mjs`. `check-data.mjs` verifies `search-index.json`, `manifest.js`, and HTML stamps are fresh.
   - Change `js/oksat/terms.js` unused-term check in `check-data.mjs` from `FAIL` to advisory note (keep unknown-acronym `FAIL`), with `node tools/prep.mjs --prune-terms` available when intentional cleanup is wanted.

- **Pros**:
  - Eliminates ~90% of cross-branch merge conflicts across `*.html`, `js/site.js`, `js/palette.js`, and `js/oksat/terms.js`.
  - Deletes the 20-iframe DOM hack in both `learn.js` and `search.js`; `search.html` loads in ~20ms instead of booting 20 iframes.
  - Cuts `Cmd+K` network payload from **7.6 MB → ~28 KB gzipped** and makes `Cmd+K` wiki search work offline and on `localhost:8000`.
  - Fixes unstamped module/chapter cache-busting on GitHub Pages without adding a bundler.
- **Cons**:
  - One-time mechanical diff touching the first/last lines of 20 module files and 46 chapter files (best landed when no other content branch is mid-flight—which is true right now after your branch cleanup).
  - Commits `js/search-index.json` (~130 KB) to the repo, refreshed automatically by `node tools/prep.mjs` (same zero-build pattern as `tools/skoto-notes.json` and `atlas.html` SVG baking).

---

### Move 4 (`M4`): One-Command 3-Repo Sync (`sync_vault.py --all`), Alias-Safe Wiki Links & Automated Backfill Diff

**What changes**:
1. **Rich Local Snapshot in `tools/skoto-notes.mjs`**:
   - Default to reading local `~/Desktop/ohns-wiki-skflx/content` (or `$SKOTO_WIKI_DIR` / CLI arg, falling back to GitHub API only in CI or when absent).
   - Parse YAML frontmatter to emit `notes` (canonical paths), `aliases` (`"<Folder>/<Alias>": "<Folder>/<Canonical>"` for Rule 15 merged titles), and `ids` (`"<id>": ["<Folder>/<Canonical>"]` from `VOCABULARY.md` `ids:`).
2. **Rename-Safe `sk.oto` Publishing & 0.1s Auto-Retargeting**:
   - Add `node tools/retarget-skoto-refs.mjs` in `skflx.github.io`: rewrites any OKSAT guide `ref` or module `skoto` string matching `aliases[old]` to its surviving canonical path.
   - In `sk.oto/sync_vault.py` (`VaultPublisher.build()`): if a pruned vault note's stem is preserved in a surviving note's `aliases:` in the same folder, **allow publish to succeed** (`@quartz-community/alias-redirects` already emits a live HTML redirect on the wiki!) and print the `retarget-skoto-refs.mjs` one-liner; block publish only when a referenced note was deleted with *no* alias redirect.
3. **One-Command `python3 sync_vault.py --all` in `sk.oto`**:
   - Runs `validate_source()` (`validate_wiki.py` + `--verify-personal` + `sweep.py`) → `--push` (pulls mobile personal notes + pushes to Google Drive) → `--publish` (exports `content/` + `VOCABULARY.md`) → syncs `ohns-wiki-skflx/quartz/plugins/transformers/terms.json` locally from `skflx.github.io/js/oksat/terms.js` (rebuilding the acronyms transformer dist *only* if `terms.json` hash changed) → `--deploy` (commits `Publish vault` and pushes `ohns-wiki-skflx`) → runs `skflx.github.io/tools/skoto-notes.mjs` against the local export.
4. **Automated Backfill Report (`node tools/check-backfill.mjs`)**:
   - Scans every OKSAT module concept and guide section against `skoto-notes.json` (`ids:` + `ref` links) and outputs exact uncovered concepts/sections by subspecialty—replacing manual bookkeeping on `ohns-wiki-skflx#9`.
5. **Clean Current Drift (Owner-Gated)**:
   - Remove or update the dead `origin` (`https://github.com/skflx/sk.oto.git`) in `sk.oto` so git commands stop failing, and (after owner inspection of the 31 dirty files in `sk.oto`) commit `sk.oto` and deploy the pending 1,015-file `modified:` frontmatter update in `ohns-wiki-skflx` (`ohns-wiki-skflx#17`).

- **Pros**:
  - Collapses a 3-repo, 5-step manual release ritual into a single `python3 sync_vault.py --all`.
  - Decouples vault deduplication/merges from OKSAT deploys without ever producing a broken wiki link.
  - Turns wiki backfill (`ohns-wiki-skflx#9`) from manual guesswork into an instant deterministic query.
- **Cons**:
  - Cross-repo step assumes sibling checkouts (`~/Desktop/ohns-wiki-skflx` and `~/antigravity/skflx.github.io`, configurable via env vars; gracefully skips missing siblings).
  - Slightly expands `tools/skoto-notes.json` (~127 KB → ~190 KB) with alias and `ids:` maps.

---

### Move 5 (`M5`): Fast Verification (`tools/verify.mjs`: 2.5s Content Mode, ~11s Parallel Full Mode, CI Browser Cache)

**What changes**:
1. **Add `node tools/verify.mjs [--changed | --full]`**:
   - Step 1 (always, `<0.5s`): runs `check-data.mjs`, `test-hypocalcemia.mjs`, `lint-oksat.mjs`, and `lint-oksat-guide.mjs` concurrently. Fails fast if any error occurs.
   - Step 2 (`--changed`, default locally): diffs `origin/master...HEAD` + working tree.
     - If changes are strictly confined to `docs/`, `plans/`, or `README.md`: exits green in **0.5s** (zero Chromium launch).
     - If changes are strictly confined to OKSAT content (`js/oksat/modules/<slug>.js`, `js/oksat/guides/<slug>/*`, `js/oksat/manifest.js`, `js/oksat/terms.js`, `js/search-index.json`, `images/oksat/<slug>/*`): boots one Chromium + HTTP server and smoke-tests **only** the touched `oksat-study.html?m=<slug>`, `oksat-learn.html?g=<slug>`, `oksat.html`, and `search.html` (**~2.5s total**).
     - Otherwise (or with `--full`): runs all browser suites against **one shared HTTP server and one shared Chromium browser process**.
2. **Remove Serial Bottlenecks in Playwright Suites**:
   - `tools/smoke-pages.mjs`: export `runSmoke({ browser, base, only })`; run page specs with concurrency `4`; replace the blind `await page.waitForTimeout(400)` settle (line 181) with a `50ms` post-ready microtask/network-idle check (`9.1s → ~2.5s`).
   - `tools/test-oksat-engine.mjs` & `tools/test-oksat-learn.mjs`: export runner functions accepting `{ browser, base }` and run independent test groups with concurrency `4` (`50s → ~8–9s` combined, without weakening a single assertion or changing production `LOCK_MS = 1500`!).
3. **Cache Playwright Chromium in `.github/workflows/ci.yml`**:
   - Add `actions/cache@v4` on `~/.cache/ms-playwright` keyed by OS + Playwright version in `package-lock.json`, skipping the ~160 MB Chromium download on cache hit, and run `node tools/verify.mjs --full` in CI.

- **Pros**:
  - Cuts local executor/author verification time from **~60s → 0.5–2.5s** for content/docs work and **~60s → ~11s** for engine/CSS work.
  - Zero weakened tests—every existing assertion in all 7 scripts continues to run in `--full` and CI.
- **Cons**:
  - Refactoring `smoke-pages.mjs`, `test-oksat-engine.mjs`, and `test-oksat-learn.mjs` to accept shared `{ browser, base }` while remaining runnable standalone (`node tools/test-oksat-engine.mjs`) adds ~60 lines of harness plumbing.

---

### Move 6 (`M6`): Heavy Engine Refactor — Retire React+`htm` & Unify OKSAT Item Rendering in Vanilla JS

**What changes**:
1. **Shared Vanilla Item Renderer (`js/oksat/item.js`)**:
   - Extract one pure-DOM item component used by **both** `oksat-study.html` and `oksat-learn.js` (`practice` blocks):
     - Renders recall gate (`Reveal answer` / `Show the choices`), `role="radiogroup"` MCQ options (`button[role="radio"]`), 1–4 recall self-grading, `brief` + collapsible `detailed` (`Read more`), stem and explanation figures (plus optional `data-a3d` ASCII 3D / schematic SVG support!), `sk.oto` note links, `[[vet|…]]` / `Discrepancy:` red highlights, **and** `learn.js`'s safe `inline()` (`**bold**`, `*italic*`, `[[src|…]]`) + `terms.js` abbreviation popovers!
2. **Vanilla `js/oksat/engine.js` (Zero React, Zero Inline Styles — `Closes #321`)**:
   - Replace the React+`htm` implementation in `js/oksat/engine.js` (~839 lines) with ~420 lines of clean vanilla DOM using `css/oksat.css` classes and `js/oksat/item.js`.
   - Preserve `window.mountOKSAT(root, mod, entry, code)` and **every** pinned engine contract in `tools/test-oksat-engine.mjs`: `oksat:progress:<slug>:<rev>` schema, `1500ms` pending-pick undo bar (`Esc` cancels, `Space`/`Enter`/nav/`pagehide` commits immediately), keyboard shortcuts (`c`, `1–4`, `Space`, `d`, `u`, `h`, `ArrowLeft`/`ArrowRight`), `input.ok-jump-range` preview-on-drag / jump-on-release, concept filter (`?c=`), domain filter, `rev` invalidation, and cross-tab `storage` listener.
3. **Delete Vendored React & `htm`**:
   - Update `oksat-study.html` to drop `react-18.3.1.production.min.js`, `react-dom-18.3.1.production.min.js`, and `htm-3.1.1.umd.js`, and add `js/oksat/terms.js` + `js/oksat/item.js`.
   - Delete the 3 files from `js/vendor/`, remove their hashes from `VENDOR_SHA384` in `tools/check-data.mjs`, update `js/vendor/README.md`, `AGENTS.md`, `README.md`, `docs/decisions.md`, and `docs/wip.md`.
   - Update `tools/lint-oksat.mjs` to permit `**bold**`, `*italic*`, and `[[src|…]]` (matching `check-data.mjs` balanced-markup validation) while keeping `#` headings and backticks banned.

- **Pros**:
  - Deletes 3 third-party runtime bundles (~145 KB) and makes 100% of the repository one uniform tech stack (vanilla HTML/CSS/JS).
  - Closes `#321` permanently and unlocks figures + `terms.js` acronym popovers + unified inline formatting across both `oksat-study.html` and `oksat-learn.html`.
  - Eliminates duplicated MCQ/recall/vet-marker/sk.oto-slug rendering logic between `engine.js` and `learn.js`.
- **Cons**:
  - Highest-effort single refactor (~500 lines of UI state code replaced). Subtle focus or timer regressions could occur if done carelessly, though `test-oksat-engine.mjs` (41 checks) + `test-oksat-learn.mjs` (125 checks) + `smoke-pages.mjs` provide unusually strong behavioral coverage.

---

### Move 7 (`M7`): Streamline `sk.oto` Session Envelope, Automated `--graduate`, and State-Only `WIP.md`

**What changes**:
1. **Single-Command Status & Graduation in `sk.oto/sync_vault.py`**:
   - `python3 sync_vault.py --status`: runs `validate_wiki.py`, `--verify-personal`, and `sweep.py` in ~1.7s and prints a compact 6-line summary (replacing the manual 4-step `OPEN` envelope).
   - `python3 sync_vault.py --graduate "_drafts/<Title>.md" --vault <Vault> --tier "<Tier>"`: verifies the draft scores `12/12` on ATOM, moves it into `<Vault>/`, inserts its wiki-link into `<Vault>/The ... Knowledge Graph provides a structured mastery curriculum.md` under the target tier's `Atomic Knowledge Directory`, updates `.personal_guard.json`, reconciles scaffolding census counts, re-runs `validate_wiki.py`, and appends a graduation row to `STATE.md` (collapsing Rule 18's 8 manual steps into 1 command; owner still approves content and adds 2–3 inbound prose links).
2. **State-Only `sk.oto/WIP.md`**:
   - Trim `sk.oto/WIP.md` to auto-reconciled current census + open work items only (deleting the 55-line historical session essays that duplicate `STATE.md` and `git log`), and update `sk.oto/AGENTS.md` Rule 9 + `IMPLEMENTATION_PLAN.md` §A1 so agents stop writing session essays at `CLOSE`.

- **Pros**:
  - Makes graduating backfilled notes from `ohns-wiki-skflx#9` nearly instantaneous.
  - Saves hundreds of tokens and end-of-session ceremony on every vault edit.
- **Cons**:
  - MOC tier insertion assumes standard `### 🗂️ Tier X Atomic Knowledge Directory` headings across all 7 subspecialty master MOCs (verified present across all 7 vaults; command should fail loudly without partial edits if a heading is missing).

---

## 4. Executor Work Packages (Specific Instructions per Approved Move)

> **Global Executor Rules (apply to every `WP-*` below)**:
> - Never commit directly to `master` / `main` on `skflx.github.io` or `ohns-wiki-skflx` (except `sync_vault.py --deploy`'s automated `Publish vault` when explicitly authorized in `WP-M4`).
> - One move (or owner-grouped wave) = one branch `streamline/<wp-slug>` = one PR ready for review (never `--draft` unless asked).
> - **Commit messages**: strictly **one short line (`≤72` chars), zero trailers, zero `Co-Authored-By`, zero model names, zero URLs**.
> - **No e-mail addresses** anywhere in tracked text (`checkNoEmails` in `tools/check-data.mjs` fails on any `@domain.tld`).
> - Run the **Documentation second pass** (`AGENTS.md`) as the final step of every PR: update owning `docs/*.md`, `README.md`, `AGENTS.md` (never pointer files `CLAUDE.md` / `.gemini/GEMINI.md`), and confirm every backticked path in `README.md` and `AGENTS.md` exists.
> - Stop and report `BLOCKED: <exact reason>` (or hand back to planner) if any **Re-plan if** condition triggers.

---

### `WP-M5`: Fast Verification (`tools/verify.mjs`) & Parallel Browser Harness (`skflx.github.io`)

- **Branch**: `streamline/fast-verify` (from latest `origin/master` in `/Users/samipkafle/antigravity/skflx.github.io`).
- **Touch list**:
  - Create: `tools/verify.mjs`
  - Edit: `tools/smoke-pages.mjs`, `tools/test-oksat-engine.mjs`, `tools/test-oksat-learn.mjs`, `.github/workflows/ci.yml`, `AGENTS.md`, `docs/verification.md`, `.claude/skills/quiz-prep/SKILL.md`, `.claude/skills/oksat-guide/SKILL.md`, `.claude/skills/oksat-module/SKILL.md`
- **Exact changes**:
  1. **`tools/smoke-pages.mjs`**:
     - Export `async function runSmoke({ browser, base, only = null, offline = false } = {})` returning `{ passed, total, failed }`.
     - Run `pages` through a bounded worker pool (`CONCURRENCY = 4`) instead of a serial `for` loop; keep deterministic console output order by storing per-page result strings and printing in `PAGES` order (or printing as each completes).
     - Replace `await page.waitForTimeout(400)` at line 181 with `await page.evaluate(() => new Promise((r) => setTimeout(r, 50)))` so late synchronous/promise rejections settle without wasting `6.4s`.
     - Guard CLI entrypoint with `if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1]))` so importing `smoke-pages.mjs` does not auto-run `main()`.
  2. **`tools/test-oksat-engine.mjs` & `tools/test-oksat-learn.mjs`**:
     - Export `async function runEngineTests({ browser, base } = {})` and `async function runLearnTests({ browser, base } = {})` returning `{ passed, total, failed }`, while keeping standalone CLI execution when invoked directly.
     - Inside `runEngineTests` and `runLearnTests`, group independent `openStudy` / `open` sections that use fresh `browser.newContext()` instances into `Promise.all` batches of up to `4` concurrent contexts (never share a `context` across concurrent checks!). Do **not** alter `LOCK_MS` in `js/oksat/engine.js` and do **not** delete or weaken any `check(...)` assertion (`41/41` in engine, `125/125` in learn must all still run).
  3. **`tools/verify.mjs`**:
     - Modes: `--changed` (default when TTY / no flag), `--full`, `--fast` (static Node checks only), `--slug <slug>` (static checks + targeted smoke on `<slug>`).
     - Step 1 (static): spawn `node tools/check-data.mjs`, `node tools/test-hypocalcemia.mjs`, `node tools/lint-oksat.mjs`, `node tools/lint-oksat-guide.mjs` in parallel (`Promise.all` over `spawn`); print output of any failing script (and summary line of all 4) and exit `1` immediately on non-zero exit.
     - Step 2 (`--changed` diff classification): get changed files via `git diff --name-only origin/master...HEAD` unioned with `git status --porcelain` paths:
       - Empty diff or all files match `/^(docs|plans)\/|^README\.md$/`: finish after Step 1 (`<0.6s`).
       - All files match `/^(js\/oksat\/(modules|guides)\/|js\/oksat\/(manifest|terms)\.js$|js\/search-index\.json$|images\/oksat\/|docs\/|plans\/|README\.md$)/`: extract touched `<slug>`s from `js/oksat/modules/<slug>.js`, `js/oksat/guides/<slug>/*`, `images/oksat/<slug>/*`; launch **one** shared `startServer()` + `launchBrowser()`, verify `oksat.html`, `search.html`, and for each touched slug (if in `OKSAT_MANIFEST`: `oksat-study.html?m=<slug>` asserting `#root` non-empty and zero console errors; if in `OKSAT_GUIDES`: `oksat-learn.html?g=<slug>` plus its first content chapter `&c=<ch1>` asserting `.lr-sec` rendered and zero console errors), then close browser/server.
       - Any other changed file, or `--full`: launch **one** shared `startServer()` + `launchBrowser()`, run `runSmoke({ browser, base })`, then `Promise.all([runEngineTests({ browser, base }), runLearnTests({ browser, base })])` (or sequential over the single warm browser if CPU-bound—benchmark both and keep the faster deterministic option under `15s`).
  4. **`.github/workflows/ci.yml`**:
     - Cache `~/.cache/ms-playwright` via `actions/cache@v4` with key `playwright-${{ runner.os }}-${{ hashFiles('package-lock.json') }}`; run `npx playwright install chromium` (install OS deps only on cache miss via `npx playwright install-deps chromium`), then run `node tools/verify.mjs --full`.
  5. **Docs**: Update `AGENTS.md`, `docs/verification.md`, and the 3 OKSAT skills to document `node tools/verify.mjs` (local fast default) and `node tools/verify.mjs --full` (CI / engine changes).
- **Verification**:
  - `time node tools/verify.mjs --fast` → exits `0` in `<1.0s`.
  - `time node tools/verify.mjs --slug cholesteatoma` → exits `0` in `<4.0s`.
  - `time node tools/verify.mjs --full` → exits `0` (`16/16` pages, `41/41` engine, `125/125` learn) in `<15s`.
  - Standalone `node tools/smoke-pages.mjs`, `node tools/test-oksat-engine.mjs`, `node tools/test-oksat-learn.mjs` each still exit `0`.

---

### `WP-M1`: Single-Write Quiz-Prep Brief, `#404`/`#406` Lints & Commit Hook (`skflx.github.io`)

- **Branch**: `streamline/quiz-prep-and-lints`
- **Touch list**:
  - Create: `tools/hooks/commit-msg`, `tools/install-hooks.mjs`
  - Edit: `plans/quiz/TEMPLATE.md`, `.claude/skills/quiz-prep/SKILL.md`, `plans/2026-11-25-quiz-prep-pipeline.md`, `tools/lint-oksat.mjs`, `tools/lint-oksat-guide.mjs`, `docs/authoring-oksat.md`, `docs/authoring-oksat-guide.md`, `AGENTS.md`
- **Exact changes**:
  1. **`plans/quiz/TEMPLATE.md`** (`≤60` lines template targeting `≤250`-line briefs):
     - Sections: `1. Identity & Mode` (`new-unit` vs `guide-for-existing-module`, slug, subspecialty, contrast axis, existing `practice` refs to reuse), `2. Sources & Conflict Rulings` (ranked table + settled conflicts + synthesized ranges rule), `3. Touch List` (single pass default; A/B split only if `>6` chapters or `>75` items), `4. Chapter & Section Blueprints` (per section: concept slug, `ref` array, terse `[Tag]` atomic facts, visual/table type, `2–3` check Q→A pairs, item blueprints `{id, type, scenario, key + [Tag], distractor_pool}`—explicitly forbid writing full prose paragraphs or 4 full option strings in the brief), `5. Synthesis Cases` (vignette measurements + 3-step arc + naive-wrong-answer trap), `6. Figures`.
  2. **`.claude/skills/quiz-prep/SKILL.md` & `plans/2026-11-25-quiz-prep-pipeline.md`**:
     - Update Order of Work: Intake → Source map → 1-round Grill → Skeleton Brief (`≤250 lines`) → Single Hydrogen Build (`gemini/<slug>`) → Cross-family review → Ship (`draft: true`). Document the `guide-for-existing-module` path (read existing module items first, map every guide section to an existing concept/items where covered, append new `qN` items only for uncovered sections).
     - Add the evidence-synthesis rule (`#406` item 10: synthesize close numerical ranges citing sources, weight newer guidelines/studies over >20-year-old series).
  3. **`tools/lint-oksat.mjs`**:
     - Add **raw citation / markup leak check** (`E`): fail if `stem` or any `options[].text` matches `/\[(?:src|A)\||\[[A-Z]{1,3}\d+(?:[–-]\d+)?(?:\s*,\s*[A-Z]{1,3}\d+)*\]/` (do not flag `[[vet|...]]` in `brief`/`detailed`).
     - Add **longest-key check**: for each MCQ (`options.length >= 3` and `!it.allowLongKey`), compute `keyLen = correctOpt.text.trim().length` and `maxDistLen = Math.max(...distractorLengths)`. Flag single-item violation if `keyLen > maxDistLen + 15 && keyLen > maxDistLen * 1.20`; flag module-level skew if `>= 10` MCQs and strictly-longest keys (`keyLen > maxDistLen`) exceed `35%` of MCQs. Emit `E(...)` when `entry.draft === true`, `W(...)` on already-vetted (`!entry.draft`) modules so existing modules pass CI without retroactive churn (`congenital-neck-masses` is currently `draft: true`—inspect its output first; if existing draft items trigger, either keep single-item as `W` on existing `congenital-neck-masses` or tighten threshold so `node tools/lint-oksat.mjs` exits `0` on current `master`!). **Hard invariant**: `node tools/lint-oksat.mjs` MUST exit `0` on untouched `master`.
  4. **`tools/lint-oksat-guide.mjs`**:
     - Track `seenPractice = new Map()` across all chapters/sections of each guide `g`. If `b.t === 'practice'` cites a `ref` (`<mod>:<id>`) already seen in an earlier section of the same guide, emit `E` (or `W` for `RELAXED`), enforcing `#406` item 12 across every guide. Confirm all 5 existing guides pass (`0` errors).
  5. **`tools/hooks/commit-msg` & `tools/install-hooks.mjs`**:
     - Shell/Node hook reading `$1`: strip `#` comment lines and trailing blank lines; fail with a clear 1-line explanation if non-empty line count `!== 1`, length `> 72`, or text matches `/Co-Authored-By:|claude\.ai|anthropic|gemini|openai|https?:\/\//i`.
     - `tools/install-hooks.mjs`: copies/symlinks `tools/hooks/commit-msg` into `.git/hooks/commit-msg` (`chmod 755`), idempotent (no-op if `.git` is absent or already identical); invoke silently at the top of `tools/verify.mjs` (if present) or document in `AGENTS.md`.
- **Verification**:
  - `node tools/lint-oksat.mjs` and `node tools/lint-oksat-guide.mjs` exit `0` on `master`.
  - Test `tools/hooks/commit-msg` against temp files: 1-line 50-char message exits `0`; 2-line message with `Co-Authored-By:` exits `1`; 90-char line exits `1`.
  - Run `node tools/verify.mjs --full` (or full verification list in `AGENTS.md`).

---

### `WP-M3`: Break Stamp Cascades, Kill 20-Iframe Loader, Build `js/search-index.json` & Add `tools/prep.mjs` (`skflx.github.io`)

- **Branch**: `streamline/stamps-modules-search`
- **Touch list**:
  - Create: `tools/prep.mjs`, `js/search-index.json`
  - Edit: `js/oksat/modules/*.js` (all 20 files — mechanical IIFE wrapper only), `js/oksat/guides/*/*.js` (all 46 files — mechanical registry line only), `js/oksat/manifest.js`, `js/oksat/viewer.js`, `js/oksat/learn.js`, `js/palette.js`, `js/search.js`, `js/site.js`, `search.html`, `tools/stamp-assets.mjs`, `tools/check-data.mjs`, `tools/smoke-pages.mjs`, `tools/test-oksat-learn.mjs`, `AGENTS.md`, `docs/decisions.md`, `docs/wip.md`, `docs/authoring-oksat.md`, `docs/authoring-oksat-guide.md`
- **Exact changes**:
  1. **Module & Chapter Registration (Zero Iframes)**:
     - Write a one-off mechanical transform (verify every item/section object is deep-equal before and after!) wrapping every `js/oksat/modules/<slug>.js` in:
       ```js
       (function () {
           // ... existing meta, DOMAINS, CONCEPTS, ITEMS unchanged ...
           const mod = { meta, DOMAINS, CONCEPTS, ITEMS };
           window.__MCQ_MODULE = mod;
           (window.OKSAT_MODULES = window.OKSAT_MODULES || {})['<slug>'] = mod;
       })();
       ```
     - In every `js/oksat/guides/<slug>/<ch>.js`, append `(window.OKSAT_CHAPTERS = window.OKSAT_CHAPTERS || {})['<slug>/<ch>'] = window.__OKSAT_CHAPTER;` (keeping `window.__OKSAT_CHAPTER = { ... }` intact so `check-data.mjs` and `lint-oksat-guide.mjs` `loadWindow()` continue working unchanged).
     - In `js/oksat/learn.js`: delete `inFrame(src)`! Update `getModule(slug)` to check `window.OKSAT_MODULES && window.OKSAT_MODULES[slug]` first, else load `entry.data + (entry.v ? '?v=' + entry.v : '')` via plain `<script>` tag and read `window.OKSAT_MODULES[slug] || window.__MCQ_MODULE`. Update `getChapter(entry)` to append `(entry.v ? '?v=' + entry.v : '')` and read `(window.OKSAT_CHAPTERS && window.OKSAT_CHAPTERS[guide.slug + '/' + entry.id]) || window.__OKSAT_CHAPTER`. (Note: in `tools/test-oksat-learn.mjs`, check test `1l` and `fx-anat` route-served fixtures—keep fallback to `window.__MCQ_MODULE` / `window.__OKSAT_CHAPTER` when `OKSAT_MODULES[slug]` is not set so route-mocked test fixtures keep passing without change!).
     - In `js/oksat/viewer.js`: append `(entry.v ? '?v=' + entry.v : '')` to `s.src` and read `(window.OKSAT_MODULES && window.OKSAT_MODULES[entry.slug]) || window.__MCQ_MODULE`.
  2. **Compact Committed `js/search-index.json` + Break Stamp Cascade**:
     - `tools/prep.mjs` builds `js/search-index.json` deterministically (sorted keys, no timestamps so unchanged data produces zero git diff!):
       ```json
       {
         "guides": [{ "slug": "...", "title": "...", "sub": "...", "tags": "..." }],
         "modules": [{ "slug": "...", "title": "...", "sub": "...", "tags": "...", "concepts": [[id, label]], "items": [[id, firstConceptOrNull, stem]] }],
         "cpt": [[code, desc, area, type, ki, cat]],
         "wiki": [[path, tags]]
       }
       ```
       (`wiki` comes from `tools/skoto-notes.json`, deriving the title from the path basename and subspecialty from the folder prefix).
     - **`js/palette.js`**: remove `MANIFEST_V`, `CPT_V`, `loadScript`, and the 7.6 MB `WIKI_INDEX` fetch! On first `open()`, perform **one** `fetch('js/search-index.json', { cache: 'no-cache', credentials: 'omit' })` and populate `data.oksat`, `data.cpt`, and `data.wiki` (`WIKI_BASE + skotoSlug(path)`, using the exact Quartz slug rule from `engine.js` lines 61–64!).
     - **`js/search.js` & `search.html`**: remove `<script src="js/oksat/manifest.js">` and `<script src="js/cpt-data.js">` from `search.html` (or keep `cpt-data.js` if tiny, better: drive both corpora from `fetch('js/search-index.json', { cache: 'no-cache' })`—plus add a `Guides` or `Wiki notes` group only if desired; default: keep exact existing `oksat` + `cpt` groups so `smoke-pages.mjs` `data-search="ready"` and UI stay identical, minus all 20 iframes!).
     - **`tools/stamp-assets.mjs`**: delete `PALETTE_DEPS` (`MANIFEST_V`, `CPT_V`) from `stampPalette()`! `stampPalette()` now **only** updates `PALETTE_V` in `js/site.js` from `hashOf('js/palette.js')`. Result: editing `manifest.js`, modules, guides, or `cpt-data.js` **never** modifies `js/palette.js`, `js/site.js`, or any non-OKSAT `.html` file!
  3. **`tools/prep.mjs` + `check-data.mjs` Updates**:
     - `node tools/prep.mjs`:
       1. Rewrites `count`, `v` (8-char SHA-256 of `entry.data`) on each `OKSAT_MANIFEST` entry, and `sections` (for content chapters) + `v` (8-char SHA-256 of `ch.data`) on each `OKSAT_GUIDES` chapter in `js/oksat/manifest.js` (preserving formatting and comments via targeted regex/AST).
       2. Writes `js/search-index.json`.
       3. Runs `stamp-assets.mjs` (which now only updates `oksat.html`, `oksat-study.html`, `oksat-learn.html` when `manifest.js` changes!).
       4. Optional `--prune-terms`: deletes unused keys from `js/oksat/terms.js`.
     - `tools/check-data.mjs`:
       - Verify every `OKSAT_MANIFEST` entry has `entry.v === hashOf(entry.data)` and every `OKSAT_GUIDES` chapter has `c.v === hashOf(c.data)`.
       - Verify `js/search-index.json` matches what `prep.mjs` generates in memory (`checkSearchIndex()`).
       - Change `terms.js` `idle` check (line 529) from `ok(idle.length === 0, ...)` (`FAIL`) to `console.log('  INFO  ...')` when `idle.length > 0` so unused lexicon entries never break CI.
- **Verification**:
  - Simulate a module edit (touch a comment in `js/oksat/modules/cholesteatoma.js`), run `node tools/prep.mjs`, confirm `git diff --name-only` contains **only** `js/oksat/modules/cholesteatoma.js`, `js/oksat/manifest.js`, `js/search-index.json`, `oksat.html`, `oksat-study.html`, `oksat-learn.html`—and **zero** of `index.html`, `Fusion.html`, `airway-jeopardy.html`, `js/site.js`, `js/palette.js`! Revert the dummy comment and re-run `node tools/prep.mjs`.
  - Run `node tools/verify.mjs --full` (all checks green, including `search.html` smoke, `Cmd+K` palette, and multi-module inline `practice` in `test-oksat-learn.mjs`).
- **Re-plan if**:
  - Any module file contains top-level side effects beyond defining `{ meta, DOMAINS, CONCEPTS, ITEMS }` and `window.__MCQ_MODULE`.

---

### `WP-M2`: In-Page Phone/Desktop Vetting Mode & Single-Source `draft` Flag (`skflx.github.io`)

- **Branch**: `streamline/vet-mode`
- **Touch list**:
  - Edit: `js/oksat/store.js`, `js/oksat/learn.js`, `js/oksat/engine.js`, `js/oksat/hub.js`, `css/oksat.css`, `css/oksat-learn.css`, `tools/lint-oksat-guide.mjs`, `tools/test-oksat-engine.mjs`, `tools/test-oksat-learn.mjs`, `docs/decisions.md`, `docs/authoring-oksat-guide.md`, `docs/wip.md`
- **Exact changes**:
  1. **Storage (`js/oksat/store.js` & `docs/decisions.md` §3)**:
     - Key: `oksat:vetnotes:<rev>` (`{ v: 1, notes: { '<slug>#<targetId>': { kind: 'verify'|'fix'|'reword'|'ok', text: string, title: string, updated: ISO } } }`).
     - Expose `OKSATStore.getVetNotes(who)`, `OKSATStore.setVetNote(who, refKey, payloadOrNull)` (`null` deletes the flag), `OKSATStore.formatVetDigest(who, slugFilter)` (returns clean Markdown grouped by slug: `### <slug>\n- [ ] **<targetId>** [<kind>] — <text || '(flagged)'>`), and include `'oksat:vetnotes:'` in `resetLocal()` (`export` already exports all `oksat:*` keys automatically!).
  2. **UI on `oksat-study.html` (`js/oksat/engine.js`) & `oksat-learn.html` (`js/oksat/learn.js`)**:
     - Study viewer: add a quiet `Flag (f)` button in the item header bar (turns `--signal` red `Flagged · <kind>` when set). Pressing `f` (when focus is not in an `input`/`textarea` and no modifier key is held) or clicking `Flag` toggles an inline bar with 4 tag pills (`Verify source`, `Wrong / fix`, `Reword`, `Vetted OK`), a 1-line note `<input>` (`Enter` saves & closes, `Escape` closes), and `Remove`.
     - Guide viewer: add the same compact `Flag` button on each section heading (`<slug>#<chapter>/<section>`) and each inline `practice` card (`<modSlug>#<itemId>`).
     - Copy digest control: on `oksat-study.html` home / draft notice, `oksat-learn.html` start chapter / draft notice (whenever `count > 0` for that slug), and inside `oksat.html`'s Aa `Progress and backup…` modal (across all slugs), show `Copy vet digest (N)` (`navigator.clipboard.writeText(...)` with textarea fallback) + `Clear vet flags`. All DOM nodes built strictly with `textContent` / `createElement` (never `innerHTML` on user text).
  3. **Single-Source `draft` State**:
     - In `tools/lint-oksat-guide.mjs`: pass `g.draft` down; if `ch.review === undefined`, treat effective review state as `g.draft ? 'draft' : 'verified'` (still fail if `ch.review` is set to anything other than `'draft'` or `'verified'`).
     - In `js/oksat/learn.js`: compute chapter/guide draft banner from `guide.draft === true || ch.review === 'draft'` (if `ch.review` is omitted on a vetted guide where `guide.draft` is absent/`false`, no draft banner is shown).
     - Update `docs/authoring-oksat-guide.md` to state that `draft: true` on `OKSAT_GUIDES` in `js/oksat/manifest.js` is the single required draft flag (per-chapter `review` is optional).
  4. **Tests**:
     - Add Playwright checks in `test-oksat-engine.mjs` (`f` flags `q1`, reloads persistent, `formatVetDigest` contains `pediatrics#q1`, `resetLocal` clears it) and `test-oksat-learn.mjs` (section flag + copy digest).
- **Verification**:
  - `node tools/prep.mjs && node tools/verify.mjs --full` → 100% green.

---

### `WP-M4`: One-Command 3-Repo Sync, Alias-Safe Wiki Links & Backfill Checker (`sk.oto` · `ohns-wiki-skflx` · `skflx.github.io`)

- **Pre-condition (Owner Gate)**: Before touching `sk.oto` or deploying `ohns-wiki-skflx`, inspect and confirm with the owner whether the **31 uncommitted files in `/Users/samipkafle/Desktop/sk.oto`** (the 3 merged high-stakes complication notes + 28 retargeted files) and the **1,015 uncommitted `modified:` frontmatter files in `/Users/samipkafle/Desktop/ohns-wiki-skflx`** should be committed and published as part of this work package, and whether `sk.oto`'s dead `origin` (`https://github.com/skflx/sk.oto.git`) should be removed (`git remote remove origin`) or pointed to a new URL.
- **Touch list**:
  - `skflx.github.io` (branch `streamline/skoto-alias-and-backfill`): `tools/skoto-notes.mjs`, `tools/skoto-notes.json`, `tools/retarget-skoto-refs.mjs` (new), `tools/check-backfill.mjs` (new), `tools/check-data.mjs`, `docs/authoring-oksat-guide.md`, `AGENTS.md`
  - `sk.oto` (`main`): `sync_vault.py`, `IMPLEMENTATION_PLAN.md`, `README.md`
- **Exact changes**:
  1. **`skflx.github.io/tools/skoto-notes.mjs`**:
     - Default local lookup order when no CLI arg is given: `$SKOTO_WIKI_DIR`, `~/Desktop/ohns-wiki-skflx`, then fallback to `fetchTree()` via `gh api` (so CI or cloud clones without the sibling folder still work).
     - When reading local `content/*.md` (or optional `$SKOTO_VAULT_DIR`), parse YAML frontmatter `aliases:` and `ids:` and write deterministic sorted JSON:
       `{ generated, notes: [...], aliases: { "<Folder>/<Alias>": "<Folder>/<Canonical>" }, ids: { "<id>": ["<Folder>/<Canonical>"] } }`.
  2. **`skflx.github.io/tools/retarget-skoto-refs.mjs` & `check-data.mjs`**:
     - Scans `js/oksat/guides/**/*.js` (`ref: [...]`) and `js/oksat/modules/*.js` (`skoto: [...]` / `option.skoto`); replaces any string matching `snap.aliases[old]` with `snap.aliases[old]`'s target; prints every replacement.
     - In `check-data.mjs`: if an unknown `sk.oto` ref is found in `snap.aliases`, fail with the exact hint: `renamed/merged in vault -> '<new>' (run: node tools/retarget-skoto-refs.mjs && node tools/prep.mjs)`.
  3. **`skflx.github.io/tools/check-backfill.mjs`**:
     - Reads `OKSAT_MANIFEST`, `OKSAT_GUIDES`, all module `CONCEPTS`/`ITEMS`, all guide `sections`, and `tools/skoto-notes.json` (`notes` + `ids`).
     - Prints a clean Markdown report by subspecialty of: (a) guide sections with empty `ref: []`, and (b) module concepts neither referenced by a vault note `ids:` (`<module>:<concept>`) nor covered by a companion guide section's `ref`. Supports `--slug <slug>` for single-quiz handoff (`ohns-wiki-skflx#9`).
  4. **`sk.oto/sync_vault.py`**:
     - Collect all surviving notes' `aliases` per vault folder during `VaultPublisher.build()`. At line 169 (`if site_refs and f"{vault}/{stale.stem}" in site_refs:`), check if `stale.stem.casefold()` is in that folder's surviving `aliases`: if **yes**, warn (`⚠️ Referenced by site via alias redirect — run retarget-skoto-refs.mjs in skflx.github.io`) and proceed instead of returning `-1`! Only abort (`return -1`) when no alias exists.
     - Add `--all` CLI flag: runs `validate_source()` → `push()` (Drive sync, if Drive mount exists) → `publisher.build()` → if sibling `skflx.github.io/js/oksat/terms.js` exists, updates `ohns-wiki-skflx/quartz/plugins/transformers/terms.json` (using the exact `EXCLUDE` set in `ohns-wiki-skflx/scripts/sync-terms.mjs`) and runs `npm run build` in `quartz/plugins/transformers` **only** if `terms.json` bytes changed → `publisher.deploy()` → runs `node tools/skoto-notes.mjs` in sibling `skflx.github.io` if present.
- **Verification**:
  - In `sk.oto`: `python3 test_validate_wiki.py && python3 validate_wiki.py && python3 sweep.py`.
  - In `skflx.github.io`: `node tools/skoto-notes.mjs && node tools/check-backfill.mjs --slug cholesteatoma && node tools/verify.mjs --fast`.

---

### `WP-M6`: Retire React+`htm` & Unify Vanilla OKSAT Item Renderer (`skflx.github.io`, `Closes #321`)

- **Branch**: `streamline/vanilla-oksat-engine` (run **after** `WP-M3` and `WP-M5` merge, or include `M2` study-flag hook if `M2` merged first).
- **Touch list**:
  - Create: `js/oksat/item.js`
  - Delete: `js/vendor/react-18.3.1.production.min.js`, `js/vendor/react-dom-18.3.1.production.min.js`, `js/vendor/htm-3.1.1.umd.js`
  - Edit: `oksat-study.html`, `js/oksat/engine.js`, `js/oksat/learn.js`, `css/oksat.css`, `tools/check-data.mjs`, `tools/lint-oksat.mjs`, `js/vendor/README.md`, `AGENTS.md`, `README.md`, `docs/decisions.md`, `docs/wip.md`, `docs/authoring-oksat.md`
- **Exact changes**:
  1. **`js/oksat/item.js` (`window.OKSATItem`)**:
     - Pure DOM helpers (`createElement` / `textContent` only—**zero `innerHTML`** on data or URL strings, preserving strict XSS immunity).
     - Shared inline text & term renderer (`OKSATItem.renderRichText(str, { terms: true })`): supports `\n` line breaks, `• ` bullet lists, `**bold**`, `*italic*`, `\*`, `[[src|…]]`, `[[A|…]]`, `[[vet|…]]` + `Discrepancy:`/`Caveat:`/`.ok-vet` spans, `skotoHref(path)`, and `OKSATTerms` `<abbr class="lr-term">` popovers (mount the single shared tooltip once if not already mounted by `learn.js`).
     - Shared item card renderer (`OKSATItem.renderCard(item, state, handlers)`): renders stem, optional `image` (`alt` required) or `figure` (`data-a3d`), recall gate (`Reveal answer` / `Show the choices`), `div[role="radiogroup"]` with `button[role="radio"]` options (uppercased option id cell, disabled once locked), 4-tier recall grade buttons (`RECALL_GRADES`), pending undo banner, locked feedback banner + `brief` + collapsible `Read more` (`detailed`, `explanationImage`, `sk.oto` note links).
  2. **`js/oksat/engine.js`**:
     - Rewrite `StudyViewer` in vanilla JS (`window.mountOKSAT = function (root, module, entry, code) { ... }`), styling exclusively via `css/oksat.css` classes (**zero** inline `style={{...}}` objects except dynamic percentage widths on progress bars).
     - Audit line-by-line against `tools/test-oksat-engine.mjs` before running tests:
       - Home view (`Begin` / `Continue`, domain filter chips, concept mastery list, reset/stats) vs. Item view (`h` returns home).
       - `LOCK_MS = 1500` timer: picking an MCQ option or recall grade enters `pending` (shows undo bar, **no** correctness feedback yet); `Escape` during window clears `pending` and stays on item; a second pick replaces `pending`; `Space`/`Enter`, item navigation, or `window.addEventListener('pagehide', ...)` commits `pending` synchronously to `OKSATStore`.
       - Keyboard listener (attached to `window` while mounted, cleaned up if remounted; ignores `INPUT`/`TEXTAREA`/`SELECT` except `Escape`): `c` opens choices, `1–9` picks option or `1–4` grades revealed recall, `Space` reveals recall or commits pending, `d` toggles `Read more`, `u` jumps to next unanswered, `h` goes home, `ArrowRight`/`ArrowLeft` navigate items.
       - Jump slider `input.ok-jump-range` (`type="range"`, `1..filteredItems.length`): `input` event updates preview label **without** changing `currentId`; `change` / pointer-release jumps to that item.
       - Multi-tab `storage` event merges/updates `answers`, `firstCorrect`, `modes`, `revs` without echo-writing; `rev` bump clears stale item progress on load.
  3. **`oksat-study.html` & `js/oksat/learn.js`**:
     - In `oksat-study.html`: remove the 3 vendor `<script>` tags (`react`, `react-dom`, `htm`); add `<script src="js/oksat/terms.js">` and `<script src="js/oksat/item.js">` before `js/oksat/engine.js`.
     - In `js/oksat/learn.js`: delegate inline `practice` item rendering and the `terms` tooltip/inline parser to `window.OKSATItem` (keeping `learn.js`'s `rec.practice` storage isolated from `oksat:progress:*`, as pinned by `test-oksat-learn.mjs`).
  4. **Cleanup & Lint Alignment**:
     - Delete `react-18.3.1.production.min.js`, `react-dom-18.3.1.production.min.js`, `htm-3.1.1.umd.js` and remove them from `VENDOR_SHA384` in `tools/check-data.mjs`.
     - In `tools/lint-oksat.mjs`: replace `/\*\*|^#{1,6}\s|`/m` with `/^#{1,6}\s|`/m` plus `check-data.mjs`'s balanced `*` and `[[ ]]` check so modules may optionally use `**bold**`, `*italic*`, and `[[src|…]]` while existing plain-text modules remain 100% valid.
     - PR description includes `Closes #321`.
- **Verification**:
  - `node tools/prep.mjs && node tools/verify.mjs --full` → `check-data` OK, `smoke-pages` `16/16`, `test-oksat-engine` **`41/41`**, `test-oksat-learn` **`125/125`**.
  - `grep -rnE 'react-18|htm-3' . --exclude-dir=.git` returns `0` matches.
- **Re-plan if**:
  - Any `test-oksat-engine.mjs` or `test-oksat-learn.mjs` check fails for an architectural reason rather than a selector/event typo—never weaken or delete any test case in either file.

---

### `WP-M7`: `sk.oto` Automated `--status`, `--graduate`, and State-Only `WIP.md` (`sk.oto`)

- **Workspace**: `/Users/samipkafle/Desktop/sk.oto`
- **Touch list**:
  - Edit: `sync_vault.py`, `test_validate_wiki.py`, `WIP.md`, `AGENTS.md`, `IMPLEMENTATION_PLAN.md`, `README.md`
- **Exact changes**:
  1. **`sync_vault.py --status`**: runs `validate_wiki.py`, `validate_wiki.py --verify-personal`, `sweep.py`, lists `_drafts/*.md` count and `git status --porcelain` count in `<2s`, exiting `0` iff all three gates pass.
  2. **`sync_vault.py --graduate <draft_path> --vault <Vault> --tier "<Tier Prefix>"`**:
     - Validates `<draft_path>` exists in `_drafts/` and scores `12/12` on `sweep.py`'s `score_note()` check (with resolving outbound wiki-links once placed in `<Vault>/`).
     - Moves file to `<Vault>/<filename>` (`git mv` if tracked, `shutil.move` if untracked).
     - Finds `<Vault>/The * Knowledge Graph provides a structured mastery curriculum.md`, locates the target `### 🗂️ <Tier Prefix>... Atomic Knowledge Directory` section, and inserts `- [[<Note Stem>]]` alphabetically (aborts cleanly reversing the move if the tier heading is not found).
     - Computes and inserts the new note's personal-region SHA-256 into `.personal_guard.json`, runs `reconcile_scaffolding_metrics(WORKSPACE_ROOT, apply=True)`, appends a graduation entry to `STATE.md`, and runs `--status` to prove `0 errors, 0 warnings, 12.00/12 ATOM`.
  3. **State-only `WIP.md`**:
     - Remove `## Recent Session Log` from `sk.oto/WIP.md` (historical entries already live in `STATE.md` and `git log`).
     - Update `sk.oto/AGENTS.md` Rule 9 and `IMPLEMENTATION_PLAN.md` §A1 to specify that `WIP.md` holds live census metrics + open work items only (auto-reconciled by `sync_vault.py`), and `OPEN`/`CLOSE` run `python3 sync_vault.py --status`.
     - Add unit tests in `test_validate_wiki.py` covering `--graduate` on a temporary fixture vault.
- **Verification**:
  - `python3 test_validate_wiki.py` → all tests pass.
  - `python3 sync_vault.py --status` → `0 errors, 0 warnings, 100% personal guard, 12.00/12 ATOM`.
