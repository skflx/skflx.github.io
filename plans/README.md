# Plans

Specs for implementation plans, one Markdown file each (`plans/<YYYY-MM-DD>-<task-name>.md`):
decisions, contracts and data that every agent reads offline, changed only through PRs. Live status lives
in GitHub Issues: each spec has a parent issue, with one sub-issue per work package (see `AGENTS.md`).
The column below says only whether the plan is still a work list.

A spec whose work shipped stays while content or code cites it (it is the record of its decisions). A spec
for work that was dropped is deleted; git history keeps it.

| Spec | Subject | Parent issue | Plan |
|---|---|---|---|
| [2026-11-29-ssb-olsb-unify](2026-11-29-ssb-olsb-unify.md) | SSB and OLSB in one viewer, one id space; freeze rules | #410 | **frozen** |
| [2026-11-25-quiz-prep-pipeline](2026-11-25-quiz-prep-pipeline.md) | quiz-prep pipeline: one guide and one companion module per RR quiz session | none (one issue per quiz, under #386; briefs in `quiz/`) | active |
| [2026-11-23-iac-anatomy-guide](2026-11-23-iac-anatomy-guide.md) | internal auditory canal: OKSAT guide, question module, sk.oto `ref` renderer | #326 | content built; reviews and owner listing open |
| [2026-11-23-iac-anatomy-handoff](2026-11-23-iac-anatomy-handoff.md) | IAC serial queue and Gemini handoff | #326 | as above |
| [2026-11-23-iac-anatomy-ledger](2026-11-23-iac-anatomy-ledger.md) | `[GROUND]` truth-concordance ledger for the IAC guide | #326 | as above |
| [2026-11-04-tbone-sources](2026-11-04-tbone-sources.md) | real-DICOM temporal bone sources (OpenEar ZETA) | #244 | frozen with OLSB; B4 awaits the owner (#301) |
| [2026-10-07-ssb-roadmap](2026-10-07-ssb-roadmap.md) | SSB decision record (O1–O14) | #266 | record only |
| [2026-11-02-ear-anatomy-guide](2026-11-02-ear-anatomy-guide.md) | normal outer and middle ear: OKSAT guide and question module | #206 (closed) | shipped; record |
| [2026-11-03-uw-temporal-bone-volume](2026-11-03-uw-temporal-bone-volume.md) | internal 3D reference volume from the UW temporal bone atlas | #225 (closed) | shipped; record |
| [2026-11-04-skoto-links](2026-11-04-skoto-links.md) | OKSAT modules and guides linked to sk.oto maps, gated by `live` | #174 (closed) | shipped; record |
| [2026-11-09-ear-truth-concordance](2026-11-09-ear-truth-concordance.md) | OLSB checked against the real temporal bone CT; one volume contract with SSB | #247 (closed) | shipped; record |
| [2026-11-10-jc-whisking-auditory-cortex](2026-11-10-jc-whisking-auditory-cortex.md) | journal-club OKSAT guide on auditory cortex and whisking movements | none | shipped; record |
