# Plans

Specs for implementation plans, one Markdown file each (`plans/<YYYY-MM-DD>-<task-name>.md`):
decisions, contracts and data that every agent reads offline, changed only through PRs. Live status lives
in GitHub Issues: each spec has a parent issue, with one sub-issue per work package (see `AGENTS.md`).
The column below says only whether the plan is still a work list.

A spec whose work shipped stays while content or code cites it (it is the record of its decisions). A spec
for work that was dropped is deleted; git history keeps it.

| Spec | Subject | Parent issue | Plan |
|---|---|---|---|
| [2026-11-30-learning-first-streamline](2026-11-30-learning-first-streamline.md) | learning-first workflow streamline across site, vault and wiki | #433 | in progress (M2 live flip pending Worker deploy) |
| [2026-12-28-source-and-language-audit](2026-12-28-source-and-language-audit.md) | check Quiz and the Wiki against books and papers, rewrite jargon, choose figures; pilot record in `quiz/2026-12-28-lip-reconstruction-audit.md` | #524 | in progress (pilot result: full pass for group C) |
| [2026-11-30-split-skull-base-atlas](2026-11-30-split-skull-base-atlas.md) | move 3D skull-base viewers to `skflx/skull-base-atlas` | skflx/skull-base-atlas#6 | approved |
| [2026-11-25-quiz-prep-pipeline](2026-11-25-quiz-prep-pipeline.md) | quiz-prep pipeline: one guide and one companion module per RR quiz session | none (one issue per quiz, under #386; briefs in `quiz/`) | active |
| [2026-12-22-brow-lift-source-conflicts](2026-12-22-brow-lift-source-conflicts.md) | brow lift: every point where papers, textbooks, sk.oto and the OR self-test disagree, and what the guide teaches meanwhile | #470 | active |
| [2026-12-23-operative-guides-source-conflicts](2026-12-23-operative-guides-source-conflicts.md) | nasal valve, scalp and cheek operative guides: where the sources disagree, and what the guides teach meanwhile | #472 | active |
| [2026-12-28-skin-cancer-recon-source-conflicts](2026-12-28-skin-cancer-recon-source-conflicts.md) | skin cancer reconstruction guide, nose and malar cheek: where the sources disagree, and what the guide teaches meanwhile | #520 | active |
| [2026-12-29-facial-feminization-source-conflicts](2026-12-29-facial-feminization-source-conflicts.md) | facial feminization guide: facts that disagree, technique that varies by surgeon, and open questions for Dr. Yang | #529 | reference |
| [2026-12-30-orbital-floor-source-conflicts](2026-12-30-orbital-floor-source-conflicts.md) | orbital floor guide: facts that disagree, technique that varies by surgeon, and open questions for the owner | #545 | reference |
| [2026-11-02-ear-anatomy-guide](2026-11-02-ear-anatomy-guide.md) | normal outer and middle ear: Quiz guide and question module | #206 (closed) | shipped; record |
| [2026-11-04-skoto-links](2026-11-04-skoto-links.md) | Quiz modules and guides linked to sk.oto maps, gated by `live` | #174 (closed) | shipped; record |
