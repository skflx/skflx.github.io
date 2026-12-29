# Quiz brief: Congenital hearing loss (Dr. Kim, quiz 2027-01-04)

Blueprint for `.claude/skills/quiz-prep/SKILL.md`. Issue: #386 (umbrella).

**Status: v3 (built 2026-12-15, vetted by the owner 2026-12-28).** Guide (start + 5 chapters, 23 sections) and the rebuilt `pediatrics` module (73 items) are on the branch; built in the cloud thread without an executor. Scope settled (§7). Claim table `plans/quiz/claims/congenital-hearing-loss.md`
(Cummings Peds Ch 12–14, 17, 19; MK; KIR10; CR6; JCIH19; NAD13) holds every fact the unit may teach. Goal of the unit:
**OHNS boards and clinical knowledge** (owner, 2026-12-14). Owner (2026-12-15): existing sources suffice.

## 1. Identity & Mode

- Guide slug `congenital-hearing-loss`; subspecialty `pediatrics`.
- Mode (owner, 2026-12-15): **rebuild the old `pediatrics` module in place** as the
  companion module. It is already "Pediatric Hearing Loss" (40 MCQ, no sources, no `skoto` refs, no recall
  items). Keep the slug: saved progress is keyed to it (`docs/decisions.md` §3) and `tools/test-quiz-engine.mjs`
  and `tools/test-quiz-feedback.mjs` use it as their fixture. Retitle to "Congenital & Pediatric Hearing Loss".
  Item ids `q1`–`q40` keep their ids when kept or fixed; new items start at `q41`.
- Contrast axis: **what the newborn screen catches vs what it misses** (cCMV delayed onset, EVA progression,
  ANSD on OAE-only screens, mild and unilateral loss).
- Reuse by `practice` ref (fit verified 2026-12-15, never duplicate):
  `iac-anatomy:q61` (EVA width, §4.2; see conflict 4), `iac-anatomy:q71`, `q132` (cochlear nerve deficiency,
  §4.3), `iac-anatomy:q74`, `q135` (IP-III, POU3F4, gusher, §4.1), `otoplasty:q53`, `q54` (microtia timing and
  framework-before-canal, §5.2), `cholesteatoma:q12`, `q53` (congenital cholesteatoma, §5.1 aside only).

## 2. Sources (map, ranked)

All read 2026-12-15 through the Drive connector unless marked. Drive ids are in the private source catalogue.

| Tag | Source | Rank | Covers | Read |
|---|---|---|---|---|
| MK | Miller and Kim, OHSU teaching notes (`Study Guides/Miller and Kim - Pediatric Otolaryngology.md`); same tag and citation as the peds-OSA unit | 1 (faculty: Dr. Yuna Kim) | cCMV core data, 21-day window, saliva PCR then urine, DBS, valganciclovir before 1 month, AAA monitoring schedule, targeted vs universal screening, Oregon HB 2685 | yes |
| CP12 | Cummings Pediatric Otolaryngology 2021, Ch 12, Early detection and diagnosis of infant hearing loss | 2 (core) | epidemiology, NHS, risk factors, workup flowsheet Fig 12-1 (CMV first, then GJB2/panel; unilateral, imaging) | snippet only |
| CP13 | same, Ch 13, Congenital malformations of the inner ear | 2 | embryology, Jackler and Sennaroglu classes, Fig 13-1 | snippet only |
| CP14 | same, Ch 14, Enlarged vestibular aqueduct | 2 | EVA definitions (Valvassori >1.5 mm; Cincinnati ≥1.0 midpoint or ≥2.0 operculum), SLC26A4 | snippet only |
| CP17 | same, Ch 17, Pediatric cochlear implantation | 2 | candidacy, age, meningitis/ossification, CND | not yet |
| CP18 | same, Ch 18, Microtia reconstruction | 3 | microtia epidemiology (overlaps `otoplasty`) | snippet only |
| CP19 | same, Ch 19, Congenital aural atresia (Kesser, Chang) | 2 | maximal 60 dB CHL, early ABR with bone, Jahrsdoerfer, BCD vs atresiaplasty | snippet only |
| KIR10 | Kirtane, Otology and Neurotology 2013, Ch 10, Molecular genetics of hearing loss | 3 | GJB2, syndromic genes, inheritance shares | not yet |
| CR6 | Cummings Review 2017, Ch 6 Pediatrics (and Ch 2 Otology where needed) | 3 (board text) | board-style syndromes | not yet |
| CMVG, WPH, OCC | owner notes: `Congenital CMV and hearing loss.md`, `Workup of pediatric hearing loss.md`, `Pediatric hearing loss - OCC - QA.md` | 4 (owner notes) | cross-check only, never sole source | CMVG, WPH yes; OCC not yet |
| JCIH19, CMV17, VGC15, ACMG22 | guidelines and trials to fetch (JCIH 2019 position statement; Rawlinson 2017 cCMV consensus; Kimberlin 2015 NEJM valganciclovir 6 wk vs 6 mo; ACMG 2022 hearing-loss evaluation guideline) | 2 (newer than CP) | key numbers where sources disagree | PubMed/web, not yet |

Figures available: Cummings Peds Ch 12 (workup flowsheet), Ch 13 (Jackler schematic), Ch 14 captions JSON;
`MASTER_IMAGE_CANDIDATES.md` not yet checked.

## 3. Conflicts found so far (to key in the claim table)

1. **Valganciclovir start window.** MK: benefit when started before 1 month. CMVG: within 6 weeks. Key MK,
   checked against CMV17 and VGC15. Duration 6 months (`pediatrics:q18`) to confirm against VGC15.
2. **cCMV incidence and delayed loss.** MK 1 in 200, >40% of affected children pass NHS, 35–45% develop SNHL
   after passing; CMVG 0.7% (1 in 150) and 7–15% SNHL if asymptomatic. These measure different denominators.
   Test direction (most are asymptomatic, many pass the screen, loss is often delayed and progressive), not a
   single number, unless CMV17 settles it.
3. **Testing window.** MK, WPH, `pediatrics:q17`: 21 days. Oregon HB 2685 (MK): test within 14 days of birth.
   Not a conflict: 21 days is the biology, 14 days the Oregon protocol. Teach both, labelled.
4. **EVA definition.** WPH and `iac-anatomy:q61`: >1.5 mm or wider than the posterior canal (Valvassori).
   CP14: newer Cincinnati criteria ≥1.0 mm midpoint or ≥2.0 mm operculum. Key CP14 (newer); keep q61 as the
   classic definition and add the Cincinnati criteria in the guide. Owner decides whether q61 is reworded.
5. **First-line imaging.** `pediatrics:q35` and WPH key MRI; CP12 Fig 12-1 orders imaging for unilateral SNHL
   without naming a first study. To check CP12/CP13 text before keying; CT-vs-MRI trade-off is the test point.
6. **Otic capsule ossification.** `pediatrics:q5` keys week 16. CP13: ossification "complete by birth"; inner
   ear membranous labyrinth formed by week 8. Probably a wrong key (ossification begins ~week 15–16); rewrite.

## 4. Old `pediatrics` module: item disposition (proposed)

| Items | Disposition |
|---|---|
| q1–q4 (hillocks, meatal plug, first-arch ossicles) | keep; tag CP18/CP19; guide §5 |
| q5 | fix (conflict 6) |
| q6, q7, q9 (transformer ratio, 4 kHz notch, tonotopy) | keep, reframed to tie into congenital loss (§7 Q3) |
| q8 (OAE = OHC) | keep, §1.2 |
| q10 ("90–95% of pediatric HL is conductive") | unsourced and ambiguous (prevalence of transient OME vs permanent loss); rewrite or delete |
| q11–q13 (Jahrsdoerfer, BCD vs atresiaplasty meta-analysis, associations) | keep; verify numbers in q12 against CP19 |
| q14 (congenital cholesteatoma) | keep; overlaps `cholesteatoma:q12`; one of them goes as `practice` ref only |
| q15, q22 (ossicular anomaly, DFN3) | keep; q22 pairs with `iac-anatomy:q74` |
| q16–q19, q38 (cCMV) | keep; re-key to MK/CP12; add new cCMV items (Kim focus) |
| q20 (MT-RNR1 A1555G) | keep |
| q21, q39 (GJB2) | keep |
| q23–q25 (1-3-6, VRA, JLN ECG) | keep |
| q26–q34 (syndromes) | keep; verify q29 Verloes criteria, q30 Pendred "most common AR syndromic" |
| q35 | conflict 5 |
| q36 (meningitis → urgent CI) | keep, §5.3 |
| q37 (microtia/atresia case) | keep; compare with `otoplasty:q53` |
| q40 (OTOF gene therapy) | keep, dated: re-check 2025–26 trial status before keying |

All kept items get a source tag, a `skoto` ref, and (where the engine supports it) a recall path.

## 5. Chapters (outline; section blueprints after §7)

Start chapter + 5 content chapters, ~20 sections, module target ~65 items (35–38 kept + ~25–30 new).

1. **Detect: screening and diagnosis** (CP12, MK, JCIH19). 1-3-6 (and the newer 1-2-3 goal if JCIH19 says
   so); OAE vs AABR, why NICU babies get AABR (ANSD); risk factors and who needs surveillance after a pass;
   test by developmental age (ABR, VRA, CPA); ANSD. `ref`: `Pediatrics/Newborn hearing screening follows the
   one-three-six EHDI timeline with early CMV testing`, `Otology/Otoacoustic emissions evaluate outer hair
   cell integrity and differentiate cochlear from auditory neuropathy spectrum disorder`.
2. **Congenital CMV** (Kim's own teaching; heaviest chapter). Epidemiology, stria vascularis, symptomatic vs
   asymptomatic, delayed and progressive loss; saliva PCR then urine within 21 days, DBS after; valganciclovir
   window and duration; monitoring schedule; targeted vs universal screening; Oregon HB 2685.
   `ref`: `Pediatrics/Congenital cytomegalovirus infection is the most common non-genetic cause of pediatric
   sensorineural hearing loss`.
3. **Genetic hearing loss** (KIR10, CR6, ACMG22). Share genetic vs acquired; nonsyndromic AR, GJB2 and the K⁺
   recycling mechanism; syndromic AD (Waardenburg, BOR, Stickler, Treacher Collins), AR (Pendred, Usher, JLN),
   X-linked (Alport, DFN3/IP-III), mitochondrial (aminoglycoside); workup order (CMV, genetics, imaging, eye,
   ECG, renal). `ref`: the GJB2, Pendred, Usher, Waardenburg, JLN, Alport, BOR, Stickler, Treacher Collins notes.
4. **Inner ear malformations and EVA** (CP13, CP14). Jackler and Sennaroglu by embryonic arrest; IP-I/II/III;
   EVA definitions, progression, head-trauma counselling; cochlear nerve deficiency; CT vs MRI.
   `ref`: `Otology/Inner ear malformations are classified by Jackler and Sennaroglu based on embryonic arrest
   timing and cochleovestibular architecture`, Pendred note.
5. **Conductive congenital loss and habilitation** (CP19, CP18, CP17). Microtia and atresia: grading,
   Jahrsdoerfer, BCD early vs atresiaplasty later, framework before canal; CI candidacy age, meningitis and
   ossification, pneumococcal vaccine, CI in malformed cochleae. `ref`: atresia, CI candidacy, BCD, pneumococcal
   vaccination notes.

Synthesis cases (module, one naive-wrong each): failed screen with petechiae (cCMV); passed screen, progressive
fluctuating loss after a fall (EVA); bilateral profound GJB2 at 9 months (CI); unilateral grade III microtia
with atresia, normal other ear (naive-wrong: early atresiaplasty).

## 6. Figures (owner: original SVGs, 2026-12-15)

Bespoke schematic SVGs, each cited on its caption:
- `cmv-clock`: one timeline from birth to age 6: 14-day Oregon test, 21-day congenital window, treat before
  1 month, 6-month course, monitoring every 3–6 months to 1 y, every 6 months to 3 y, yearly to 6 y (MK).
- `malformation-ladder`: gestational week of arrest vs Jackler/Sennaroglu class (Michel → cochlear aplasia →
  common cavity → IP-I → hypoplasia → IP-II/EVA), with CI implication per rung (CP13).
- `screen-to-workup`: pass/refer branches, NICU AABR, CMV first, bilateral → genetics, unilateral → imaging
  (CP12 Fig 12-1 logic, redrawn).

## 7. Open questions for the owner

1. ~~Consolidation~~ decided 2026-12-15: rebuild `pediatrics` in place.
2. ~~Figures~~ decided 2026-12-15: original SVGs, always (no textbook figures).
3. ~~q6, q7, q9~~ decided 2026-12-15: keep, reframed to tie physiology to congenital loss (e.g. tonotopy to
   the high-frequency pattern of cCMV/EVA, transformer loss to the 60 dB atresia ceiling).
4. ~~Kim slides~~ decided 2026-12-15: none; build from MK + Cummings Peds + the sources above.

## 8. Touch list (after §7)

`js/quiz/guides/congenital-hearing-loss/*.js`, `js/quiz/modules/pediatrics.js`, `js/quiz/manifest.js`,
`js/quiz/sources.js`, `js/quiz/terms.js`, `images/quiz/congenital-hearing-loss/`,
`plans/quiz/claims/congenital-hearing-loss.md`, `docs/wip.md`, stamps via `node tools/prep.mjs`.
