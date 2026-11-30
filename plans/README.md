# Plans

Specs for implementation plans, one Markdown file each (`plans/<YYYY-MM-DD>-<task-name>.md`):
decisions, contracts and data that every agent reads offline, changed only through PRs. Live status lives
in GitHub Issues: each spec has a parent issue, with one sub-issue per work package (see `AGENTS.md`).
The column below says only whether the plan is still a work list.

A spec whose work shipped stays while content or code cites it (it is the record of its decisions). A spec
for work that was dropped is deleted; git history keeps it.

| Spec | Subject | Parent issue | Plan |
|---|---|---|---|
| [2026-11-30-split-skull-base-atlas](2026-11-30-split-skull-base-atlas.md) | move 3D skull-base viewers to `skflx/skull-base-atlas` | skflx/skull-base-atlas#6 | approved |
| [2026-11-25-quiz-prep-pipeline](2026-11-25-quiz-prep-pipeline.md) | quiz-prep pipeline: one guide and one companion module per RR quiz session | none (one issue per quiz, under #386; briefs in `quiz/`) | active |
| [2026-11-23-iac-anatomy-guide](2026-11-23-iac-anatomy-guide.md) | internal auditory canal: OKSAT guide, question module, sk.oto `ref` renderer | #326 | content built; reviews and owner listing open |
| [2026-11-23-iac-anatomy-handoff](2026-11-23-iac-anatomy-handoff.md) | IAC serial queue and Gemini handoff | #326 | as above |
| [2026-11-23-iac-anatomy-ledger](2026-11-23-iac-anatomy-ledger.md) | `[GROUND]` truth-concordance ledger for the IAC guide | #326 | as above |

| [2026-11-02-ear-anatomy-guide](2026-11-02-ear-anatomy-guide.md) | normal outer and middle ear: OKSAT guide and question module | #206 (closed) | shipped; record |
| [2026-11-03-uw-temporal-bone-volume](2026-11-03-uw-temporal-bone-volume.md) | internal 3D reference volume from the UW temporal bone atlas | #225 (closed) | shipped; record |
| [2026-11-04-skoto-links](2026-11-04-skoto-links.md) | OKSAT modules and guides linked to sk.oto maps, gated by `live` | #174 (closed) | shipped; record |
| [2026-11-10-jc-whisking-auditory-cortex](2026-11-10-jc-whisking-auditory-cortex.md) | journal-club OKSAT guide on auditory cortex and whisking movements | none | shipped; record |
