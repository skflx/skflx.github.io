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

**When the owner must look:** say so in the PR, and for content add a box to the unit's vetting issue
(parent #412). Corrections come back as issue comments naming the item id.
