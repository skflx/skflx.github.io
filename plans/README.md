# Plans

Specs for implementation plans, one Markdown file each (`plans/<YYYY-MM-DD>-<task-name>.md`):
decisions, contracts and data that every agent reads offline, changed only through PRs. Status never
lives here: each spec has a parent GitHub issue, with one sub-issue per work package (see `AGENTS.md`).

| Spec | Subject | Parent issue |
|---|---|---|
| [2026-11-02-ear-anatomy-guide](2026-11-02-ear-anatomy-guide.md) | normal outer and middle ear: OKSAT guide and question module | #206 |
| [2026-11-03-uw-temporal-bone-volume](2026-11-03-uw-temporal-bone-volume.md) | internal 3D reference volume from the UW temporal bone atlas | #225 |
| [2026-11-04-skoto-links](2026-11-04-skoto-links.md) | OKSAT modules and guides linked to sk.oto maps, gated by `live` | #174 |
| [2026-11-04-tbone-sources](2026-11-04-tbone-sources.md) | real-DICOM temporal bone sources beyond the UW atlas | #244 |
| [2026-11-09-ear-truth-concordance](2026-11-09-ear-truth-concordance.md) | OLSB checked against the real temporal bone CT; one volume contract with SSB | #247 |
| [2026-11-10-ssb-nasal-framework](2026-11-10-ssb-nasal-framework.md) | SSB `nasal-framework` diorama spec | #267 |
| [2026-11-10-jc-whisking-auditory-cortex](2026-11-10-jc-whisking-auditory-cortex.md) | journal-club OKSAT guide on auditory cortex and whisking movements | none |
| [2026-11-23-iac-anatomy-guide](2026-11-23-iac-anatomy-guide.md) | internal auditory canal: ground-up OKSAT guide, question module, sk.oto `ref` renderer | #326 |
| [2026-11-23-iac-anatomy-handoff](2026-11-23-iac-anatomy-handoff.md) | IAC serial queue and Gemini handoff (one prompt, one step, one PR) | #326 |
| [2026-11-23-iac-anatomy-ledger](2026-11-23-iac-anatomy-ledger.md) | `[GROUND]` truth-concordance ledger for the IAC guide | #326 |
| [2026-11-25-quiz-prep-pipeline](2026-11-25-quiz-prep-pipeline.md) | quiz-prep pipeline: one guide and one companion module per RR quiz session | none (one issue per quiz; briefs in `quiz/`) |
| [2026-11-29-ssb-olsb-unify](2026-11-29-ssb-olsb-unify.md) | **frozen**: SSB and OLSB in one viewer, one id space; freeze rules | #410 |
| [2026-10-07-ssb-roadmap](2026-10-07-ssb-roadmap.md) | SSB decisions, work package specs, content backlog | #266 |
| [2026-11-20-ponytail-audit-fixes](2026-11-20-ponytail-audit-fixes.md) | ponytail-audit fixes: OKSAT timezone SRS & hub Resume, PDF splitter, CPT fallback, palette stamps | pending (`gh` CLI unavailable) |
