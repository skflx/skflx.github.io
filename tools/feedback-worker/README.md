# Feedback Relay Worker

Zero-login Cloudflare Worker that receives feedback submissions from `skflx.github.io` and `ohns-wiki-skflx` and opens triaged GitHub issues via a fine-grained PAT.

Routing: every wiki report, and any **Factual error** or **Outdated** report from an OKSAT page, opens in `skflx/ohns-wiki-skflx`; **Wording** and **Suggestion** from OKSAT pages open in `skflx/skflx.github.io`. An OKSAT report names its first linked sk.oto note under `### Note` (or gets `needs-note` when the item has none) and locates the item (id, section, concepts, stem excerpt, data file, deep link). Agent rule: `docs/delegation.md`.

After changing `worker.js`, redeploy (`npx wrangler deploy`): the live site posts to the deployed copy.

## Setup

1. Create a **fine-grained personal access token** on GitHub scoped only to:
   - Repositories: `skflx/skflx.github.io` and `skflx/ohns-wiki-skflx`
   - Repository permissions: `Issues: Read and write`
2. Authenticate Wrangler and store the token as a Worker secret:

```bash
cd tools/feedback-worker
npx wrangler login
npx wrangler secret put GITHUB_TOKEN
npx wrangler deploy
```

## Optional environment variables

- `ALLOW_ORIGIN`: Comma-separated list of allowed `Origin` headers. Defaults to `https://skflx.github.io,http://localhost:8000,http://127.0.0.1:8000`.

## Local verification

```bash
node tools/feedback-worker/test-worker.mjs
```
