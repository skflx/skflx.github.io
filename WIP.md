# WIP — #406 Review + Repo Audit Fixes

## Done
- Created branch `fix-406-review-audit`.
- WP-1 (`js/oksat/engine.js`, `tools/test-oksat-engine.mjs`, `plans/quiz/2026-11-30-cholesteatoma-item-fixes.md`): added per-item `rev` stale-progress clearing, synchronous `pagehide`/`visibilitychange` localStorage flush, and regression tests (55/55 passed).
- WP-2 (`js/oksat/modules/cholesteatoma.js`, `js/oksat/guides/cholesteatoma/cholesteatoma-dx.js`, `js/oksat/guides/cholesteatoma/complications.js`): marked rewritten items `rev: 2`, fixed q52, q57, q56, q38, q26, q9, q44, q33, and moved q58/q57 practice refs to later sections.
- WP-3 (`PLAN.md`): replaced symlink with a regular file pointing to `plans/`.
- Stamped assets (`oksat-study.html`), verified `check-data.mjs` (199/199), `lint-oksat.mjs cholesteatoma` (OK), `lint-oksat-guide.mjs cholesteatoma` (OK).
- Created follow-up issues #407 (q50 redesign) and #408 (OKSAT guide practice spacing).
- Next: commit, push, and open PR closing #406.
