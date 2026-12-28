---
name: practice-audit
description: Monthly check on how the owner works with Claude Code across their repos - shows the numbers, asks what is working, and proposes at most five changes. Use when asked for the practice audit or by its scheduled task. Proposes only.
disable-model-invocation: true
---

# Practice audit

**Goal:** less of the owner's attention per shipped change. Simple, elegant, parsimonious, useful: if a
proposal would not make one of those truer, drop it.

**It only proposes.** Change no file, issue, setting or scheduled task until the owner says yes to that item.

**Never read** email, calendar, case logs, or personal and residency scheduled tasks. This repo is public:
nothing about the private repos, sessions or memories goes into its issues or PRs.

## 1. Gather (scripts first, then only what they flag)

1. `node tools/practice-data.mjs 30 <private repos the task names>`: PR and issue flow, reader reports, "Next time" lines, page views.
2. The last audit: the newest closed or open issue labelled `practice-audit` here. Note which proposals were
   accepted, and whether each one did what it promised.
3. Session outcomes: titles and status of the last 30 days' Claude Code sessions. Open one only if it failed
   or was repeated.
4. `wc -c` of each active repo's `AGENTS.md`, skill list and open `ready` issues.
5. What changed in Claude Code since the last audit (its changelog), and whether the main model changed. After
   a new major model, look first for instructions it no longer needs.

Read a file, PR or transcript only when a number above points at it.

## 2. Judge

- A number is a prompt for a question, not a verdict. Say what it cannot show: views include the owner's own,
  one month is a small sample, and fast merges may mean trust or may mean no time to read.
- Look for: the same correction twice, a rule nobody follows, a tool nobody opens, a scheduled task whose runs
  change nothing, PRs that wait, two places that say the same thing.

## 3. Ask and propose (one message, under one screen)

1. **The month in five numbers**, each with last month's.
2. **Three questions:** What helped? What got in the way? What did you stop using? Name real candidates from
   the data so each can be answered in a word.
3. **At most five proposals**, best first, numbered for a yes or no. Each has: what changes, the evidence, what
   it saves, and how the next audit will tell whether it worked. **At least one deletes something.**

## 4. Record

After the owner answers, open one issue here labelled `practice-audit`, titled `Practice audit YYYY-MM`: the
numbers for the public repos, the proposals, and yes or no for each. That issue is the log; keep no other file. Each
accepted item becomes its own issue labelled `ready`, in its own repo, and the record issue is closed.

If two audits in a row produce nothing the owner acts on, the next one proposes deleting this skill.
