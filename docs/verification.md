# Verification

Run before pushing; CI (`.github/workflows/ci.yml`) runs the same list on every PR.

```bash
node tools/check-data.mjs          # data, security rules, asset stamps (deps-free, instant)
node tools/test-hypocalcemia.mjs   # the clinical protocol, every branch (deps-free)
node tools/lint-oksat.mjs [slug]   # OKSAT modules
node tools/lint-oksat-guide.mjs [slug]  # OKSAT guides
node tools/smoke-pages.mjs         # every page boots with zero real console errors
node tools/test-oksat-engine.mjs   # answer lock, SRS, keyboard
node tools/test-oksat-learn.mjs    # the learning viewer
```

Frozen systems keep their own suites, run by hand when touched: `node tools/test-ssb.mjs [--only a,b]`
and `node tools/ssb-content.mjs`.

The browser suites need only Chromium; every page script is same-origin, so they run offline.

**Real console error:** a `console.error`, `pageerror` or same-origin `requestfailed` that
`tools/console-allowlist.json` does not match. The allowlist holds third-party noise only; a same-origin
404 is never allowlisted (it is how a script tag pointing at a deleted file gets caught).

**A new page:** add it to `PAGES` in `tools/smoke-pages.mjs` with a `ready(page)` that waits for its core
content (`page.waitForFunction`, never a sleep).

**Content:** no test judges medicine. The owner vets each guide and module by reading it at phone width
(vetting issues, parent #412).
