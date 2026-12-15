# How work gets done

- **Owner:** decides, vets medical content, merges to `master` (that is the deploy).
- **Agent** (any model): does the task, inside the repo's rules (`AGENTS.md`), and opens one PR.
  Never makes an anatomy or clinical call, never sets `verified`, never merges.

**One task = one GitHub issue = one PR** (`Closes #n`). A spec in `plans/` only when the task carries
decisions or data other sessions must read; most tasks need none. No waves, rosters or review gates.

**Quiz topics** follow `.claude/skills/quiz-prep/SKILL.md` (Claude orchestrates; Gemini Hydrogen can do
the bounded steps through `/agy`).

**Handing work to Gemini** is optional and only for bounded work whose facts are already written down:
the orchestrating session runs it through `/agy`, reviews the diff, and owns the commit.

**Reader feedback** (the in-page widget, via `tools/feedback-worker/`): factual-error and outdated reports,
and every report from a wiki note, open in `skflx/ohns-wiki-skflx`; wording and suggestions from OKSAT
pages open here. One issue per report, never a mirror. A wiki issue from an OKSAT page names the note
under `### Note` (or carries `needs-note`) and the module or guide item under `### Also fix on site`:
fix the vault note first, then open one site PR for the item that says `Fixes skflx/ohns-wiki-skflx#n`,
so the two stay concordant. Triage both repos with `node tools/feedback.mjs`.

**When the owner must look:** say so in the PR, and for content add a box to the unit's vetting issue
(parent #412). Corrections come back as issue comments naming the item id.
