---
name: quiz-prep
description: Build the study unit for one RR quiz session on skflx.github.io (one Quiz guide + one companion module, linked to the Wiki), from the owner's sources, with Opus orchestrating and Gemini Hydrogen executing. Use when the owner starts a quiz topic, drops sources for a quiz, or says "quiz prep", "next quiz", or names a quiz faculty and topic.
---

# Quiz prep

Spec and decisions: `plans/2026-11-25-quiz-prep-pipeline.md`. Schema and verification come from the two
authoring skills, `/quiz-guide` and `/quiz-module`; this file is only the order of work and the split between models.

**The unit:** one guide (`/quiz-guide`) and one companion module (`/quiz-module`), one module concept per
guide section (or `mode: guide-for-existing-module` when a companion module already exists: reuse its items
via `practice` refs and `drill` links without duplicating questions). Every section ends with 2 to 3 `check`
prompts, a `practice` block of 1 to 3 module items (never repeating the same `module:item` ref across
sections in one guide), and its `drill` row. Section `ref` rows name Wiki notes from
`tools/skoto-notes.json`. Size: 3 to 5 content chapters, 15 to 25 sections, 40 to 70 items; a bigger topic
expands only after the owner says so.

**Roles:** orchestrator Claude Opus; executor Gemini Hydrogen at medium effort (`gemini-4-hydrogen-medium`),
sent by the orchestrator through the `/agy` skill; reviewer one frontier model from the *other* family.
Hydrogen may escalate (see "Escalation"). The owner merges and vets medicine. Swap any of these when the
owner says so; keep the process light.

## Order of work

Single-PR default (`gemini/<slug>`) for `<=6` chapters and `<=75` items; split into steps A and B only when
a topic exceeds 6 chapters or 75 items.

| # | Step | Who | Output |
|---|---|---|---|
| 1 | Intake | owner | sources in the thread |
| 2 | Source map | orchestrator | every source read (or named unreadable), ranked; posted in the thread |
| 3 | Grill | orchestrator, `/grill-me` | one round: mode (`new-unit` vs `guide-for-existing-module`), chapters, likely test points, contrast axis, skips, any special-case SVG, size |
| 4 | Brief | orchestrator | `plans/quiz/<YYYY-MM-DD>-<slug>.md` from `plans/quiz/TEMPLATE.md` (`<=250` lines: blueprints only, no pre-written prose or 4-option strings); one GitHub issue |
| 5 | Execute | Hydrogen | single pass (or step A then spot-check then step B if `>6` chapters or `>75` items); PR |
| 6 | Review | other-family reviewer | `docs/delegation.md` §7 review against the brief; orchestrator adjudicates |
| 7 | Ship | owner | merge with `draft: true`; vetting continues live |

Record the wall-clock time of steps 2, 4, 5 and 6 in the issue; the owner uses it to tune the split.

## The orchestrator's rules

- **Rank sources & range-synthesis (#406 item 10):** faculty's own material > board-review text > RR deck >
  vault notes, weighting newer guidelines over older decks when guidelines evolved. When sources disagree on
  a cutoff or range, synthesize the explicit clinical range or key to the newer/higher-ranked source rather
  than averaging, and flag it under `Source conflict` / `Discrepancy:`. Anything no source states is checked
  on PubMed or the web and recorded, or labelled "added".
- **Blueprints, not prose.** Keep the brief `<=250` lines: put every claim with its `[Tag]`, item scenario,
  keyed answer + `[Tag]`, and `distractor_pool` in the brief, and let Hydrogen write the full lesson prose
  and 4 option strings. A fact missing from the brief is a `BLOCKED:` from Hydrogen, not a guess.
- **Reuse before writing (`guide-for-existing-module` fast path).** Read the modules that already cover the
  topic (`grep` concepts in `js/quiz/modules/`); an existing item goes in a `practice` ref, not a duplicate.
  When the topic already has a full module, use `mode: guide-for-existing-module` to author only the guide
  (plus synthesis cases or bridge items if requested).
- **Figures:** textbook figures first, credited and unmodified (`/quiz-module` §2). A bespoke SVG only when
  the owner OKs it in the grill, and only from a geometry spec in the brief.
- **Synthesis cases are required:** 3 to 4 `case-*` sequences, one whose naive answer is wrong.
- **Skip what the pipeline drops:** no separate ledger, handoff or chapter briefs, no sub-issues, no
  appraisal chapter unless the faculty assigned papers.

## Sending executor work (orchestrator, via `/agy`)

Run the executor pass with `/agy` from the repo root, `--model gemini-4-hydrogen-medium` and no `--mode`
(this account has no `auto`; the default mode still edits files and runs commands, and `plan` is not
enforced, so say "do not edit files" in any read-only prompt). Prompt:

```
Run issue #<n> (<single pass | step A | step B>): follow .claude/skills/quiz-prep/SKILL.md "Executor
protocol" steps 4, 5 and 7, with the brief plans/quiz/<file>.md. Skip steps 1, 2, 3 and 6. Touch only
the brief's Touch list. Do not create, switch, or delete git branches or worktrees. Do not commit, stash,
or push. Leave all changes uncommitted. End your response with a list of files changed and anything left
undone.
```

`/agy` forbids the executor from touching git, so protocol steps 1, 3 and 6 (fetch, branch, commit, push,
PR, tick) are the orchestrator's: branch before the send, then review the diff and open the PR after it.

**Escalation.** If a task is too hard for Hydrogen (a conflict it cannot key, an item it cannot write
from the brief), it stops with `TOO HARD: <what> — want advisor input`, not a guess. The orchestrator
then either answers in the brief or sends that one question to Neon (`gemini-4-neon-high`, or another
frontier model on AGY) with "do not edit files" in the prompt, writes the answer into the brief, and resumes Hydrogen on the
same `--conversation`.

**Budget.** After every AGY send, report in the thread: the run's tokens (`usage.total_tokens`) and the
running AGY total for the current 5-hour window and week, plus Claude's 5-hour and weekly percent used
(`get_usage`). The AGY CLI does not expose its own remaining quota; if it fails on a limit, say so and
pause. Warn the owner as soon as either side passes about 70% of a window, before starting the next step.

## Executor protocol

1. `git fetch origin && git checkout master && git pull`. Read `AGENTS.md`, `docs/delegation.md` §3, the
   brief, and only the spec sections the brief names (`docs/authoring-quiz-guide.md`,
   `docs/authoring-quiz.md`).
2. If an earlier split PR (step A) is open and unmerged when running step B, stop and report "Waiting on merge of #<n>".
3. Branch `gemini/<slug>` (or `gemini/<slug>-<a|b>` when split). Touch only the brief's Touch list.
4. Write from the brief's blueprints: no ungrounded claim, number, eponym, direction or answer key.
5. Verify: `node tools/stamp-assets.mjs` (when HTML/CSS/JS stamps changed), then `node tools/verify.mjs --slug <slug>`
   (and `node tools/verify.mjs` before PR). Fix until green; never weaken a test.
6. (Orchestrator, when sent via `/agy`.) Commit one short line, push, open a PR to `master` with `Closes #<n>`
   (on step B if split), and the tail of `node tools/verify.mjs`. Tick the issue. Never merge.
7. Stop with `BLOCKED: <why>` in the PR when the brief lacks a fact, a practice ref contradicts the brief, or a
   change outside Touch is needed (if split-worthy `>800` lines, open PR with what is done).

## Hand-off (orchestrator, after review)

What shipped and its size; the times recorded; source conflicts and single-source claims; what could not be
read; figures used and their rights; that nothing is clinically verified.
