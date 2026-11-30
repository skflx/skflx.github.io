# Verification

Run before pushing; CI (`.github/workflows/ci.yml`) runs `node tools/verify.mjs --full` on every PR.

```bash
node tools/verify.mjs              # changed-file mode: static checks + targeted browser smoke (~1–3s)
node tools/verify.mjs --fast       # deps-free static checks only (<1s)
node tools/verify.mjs --full       # all static checks + full Playwright suite (CI runs this)

# Individual suites (can also be run standalone)
node tools/check-data.mjs          # data, search index, security rules, asset stamps (deps-free)
node tools/test-hypocalcemia.mjs   # the clinical protocol, every branch (deps-free)
node tools/lint-oksat.mjs [slug]   # OKSAT modules
node tools/lint-oksat-guide.mjs [slug]  # OKSAT guides
node tools/feedback-worker/test-worker.mjs  # feedback Cloudflare Worker relay (deps-free)
node tools/smoke-pages.mjs         # every page boots with zero real console errors
node tools/test-oksat-engine.mjs   # answer lock, keyboard, rich text & terms
node tools/test-oksat-learn.mjs    # the learning viewer
node tools/test-oksat-feedback.mjs # in-page feedback widget
```

The browser suites need only Chromium; every page script is same-origin, so they run offline.

**Real console error:** a `console.error`, `pageerror` or same-origin `requestfailed` that
`tools/console-allowlist.json` does not match. The allowlist holds third-party noise only; a same-origin
404 is never allowlisted (it is how a script tag pointing at a deleted file gets caught).

**A new page:** add it to `PAGES` in `tools/smoke-pages.mjs` with a `ready(page)` that waits for its core
content (`page.waitForFunction`, never a sleep).

**Content:** no test judges medicine. The owner vets each guide and module by reading it at phone width
(vetting issues, parent #412).
