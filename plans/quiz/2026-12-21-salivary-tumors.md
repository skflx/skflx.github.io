# Quiz brief: Salivary gland tumors and malignancy (Dr. Andersen, quiz 2026-12-21)

Blueprint for `.claude/skills/quiz-prep/SKILL.md`. Issue: #386 (the per-quiz issue #389 was folded into it).

**Status: DRAFT (step 2 source map + outline).** Waiting on the owner's additional info (step 1 intake), then
the grill (§7), then the claim table and full item blueprints. Nothing below is vetted; every number is what
the tagged source says.

## 1. Identity & Mode

- Mode: `new-unit` (no salivary module or guide exists). Slug: `salivary-tumors` (provisional).
- Subspecialty: `hn_onc`. Contrast axis: **benign vs malignant, and what each changes in the operation**
  (extent of parotidectomy, nerve handling, neck, adjuvant RT). The schedule bills the quiz as *Surgical
  management of salivary gland tumors*, so surgery is the spine and pathology serves it.
- Existing `practice` refs to reuse (candidates, confirm each item's fit before use): `facial-reanimation:q6`
  (trunk landmarks), `facial-reanimation:q11`, `facial-reanimation:q20` (nerve sacrifice and grafting),
  `ear-anatomy:q36` (Jacobson nerve to otic ganglion: Frey and tympanic neurectomy),
  `congenital-neck-masses:q24`, `q25` (first-cleft anomalies need a parotidectomy approach).

## 2. Sources & Conflict Rulings

| Tag | Source (Drive `study-guide-test` unless noted) | Rank | Covers | Readable |
|---|---|---|---|---|
| `AND` | *Study Guides/Parotidectomy ala Andersen.md* (Andersen's technique with Burkey, Eisele, Kraus, Friedlander comments) | 1 (faculty) | positioning, incision, flaps, safe zones, trunk ID, superficial/deep lobe, PPS steps, closure | yes, all |
| `CR5` | *Cummings Review* 2017 Ch 5 pp. 99–102 (`cummings_raw/ch05_head_neck_raw.md`) | 3 | distribution, histology %, malignancy signs, FNA, MRI signal, PPS, AJCC 7 table, MEC/ACC/PLGA/AciCC/CexPA/SDC, landmarks, nerve mgmt, complications, adjuvant RT, neutrons | yes |
| `CR11` `CR12` | same book Ch 11 pathology, Ch 12 radiology (salivary sections) | 3 | histology look-alikes, imaging signs | located, not yet read |
| `P24` | *Cummings Pediatric Otolaryngology* 2021 Ch 24 (`cummings_ped_raw/ch24_raw.md`) | 2 | pediatric salivary tumors: hemangioma, PA, MEC, AciCC; size-of-gland rule | located, not yet read |
| `CLAY` | *Study Guides/Parotid pathology prep for Clayburgh - QA.md* (25 tiered Qs) | 4 (owner notes) | anatomy, benign, malignant, surgical decisions, complications, inflammatory | headings |
| `SGN` | *Study Guides/Salivary gland neoplasms.md* (vault-style note) | 4 | benign/malignant tables, workup | yes |
| `V` | sk.oto `Head_and_Neck/` salivary notes (list in §4 `ref` rows) | 4 (unvetted) | section links | titles |
| `EXT` | AJCC 8 (2017) major salivary; WHO 2022 (5th ed) salivary classification; Milan System for salivary cytopathology (2nd ed 2023); ASCO 2021 salivary malignancy guideline (Geiger) | check on PubMed/web | anything newer than `CR5` | not yet |

Not read: KJ Lee salivary chapter (in `KJ Lee.pdf`), Cummings main-text salivary chapters (not in Drive as
far as I can see). Figures available: `cummings_figures/ch12/fig-12-40` (PA), `fig-12-41` (MEC),
`cummings_figures/ch11/fig-11-94` (SDC), `house_atlas_figures/ch11/fig-11-11` (nerve exposure),
`cummings_ped_figures/ch24/fig-24-3` (gland anatomy).

### Conflicts already visible (proposed keying; confirm in the grill)

1. **Staging edition.** `CR5` prints AJCC 7 (2010). Key to AJCC 8 (T categories carry over; N adds ENE).
   Verify on `EXT` before any staging item.
2. **Nomenclature.** `CR5`/`SGN` say PLGA and MECT1-MAML2; WHO renamed PLGA *polymorphous adenocarcinoma*
   and MECT1 is CRTC1; secretory carcinoma (ex-MASC, ETV6-NTRK3). Teach current names with the old one in
   parentheses. Verify against WHO 2022.
3. **Minor gland split.** `CR5`: minor salivary 18% benign / 85% malignant (sums to 103%, a typo). Never test
   the exact figure; teach "smaller gland, likelier malignant" (rule of 80s family, `CLAY` Q10, `P24`).
4. **Trunk depth.** `AND`: ~1 cm deep to the tragal pointer. `CR5`: 1–1.5 cm deep and inferior; TM suture
   6–8 mm. Key a range, not a single number.
5. **Nerve monitoring.** `AND` (Andersen) does not monitor: full relaxation, visual watch through clear
   drapes; Eisele/Kraus/Friedlander monitor. Teach as faculty-stance contrast; no "correct" key.
6. **Great auricular nerve.** Andersen divides it routinely; Burkey/Eisele/Kraus preserve (posterior branch).
   Same treatment as 5.
7. **Frey incidence.** `CR5` 35–60%; clinical vs starch-iodine rates differ widely across sources. Never test a
   percentage; test mechanism, diagnosis (Minor starch-iodine), and treatment ladder.
8. **Benign extent.** `V` (PA note) says superficial parotidectomy with a cuff; current practice also uses
   partial superficial parotidectomy and extracapsular dissection. Needs `EXT` and Andersen's own stance.

## 3. Touch List

Single pass: `js/oksat/guides/salivary-tumors/*.js`, `js/oksat/modules/salivary-tumors.js`,
`js/oksat/manifest.js`, `js/oksat/terms.js`, `images/oksat/salivary-tumors/`, `README.md`, `docs/wip.md`,
`*.html` stamps. Claim table: `plans/quiz/claims/salivary-tumors.md` (public copy, quotes stripped).

## 4. Chapter & Section Outline (skeleton; blueprints filled after the grill)

Target: 5 chapters, ~20 sections, ~55 items (≈20% recall), 4 synthesis cases. Each section ends with 2–3
checks, a `practice` block and a `drill` row.

### 1. Approach to a salivary mass (`CR5`, `CR12`, `P24`, `CLAY`)

| § | Concept | Likely test points | `ref` (sk.oto) |
|---|---|---|---|
| 1.1 | `epidemiology` | gland distribution; benign/malignant by gland; rule of 80s; PA and MEC most common (adult and child); hemangioma in infants | — |
| 1.2 | `red-flags` | pain, CN VII weakness, fixation, nodes, CN XII/lingual (SMG); deep lobe/PPS signs (IX, X, XI, XII, Horner) | — |
| 1.3 | `fna-imaging` | FNA value and its look-alike pairs (BCA vs ACC, obstruction vs MEC, oncocytic vs AciCC); Milan categories; US first, MRI for deep/malignant; T2 signal patterns | — |
| 1.4 | `pps` | prestyloid vs poststyloid; ICA displacement direction; flow voids; approach list | PPS inverted pyramid; PPS displacement vectors |

### 2. Benign tumors (`CR5`, `SGN`, `CLAY`, `P24`)

| § | Concept | Likely test points | `ref` |
|---|---|---|---|
| 2.1 | `pleomorphic-adenoma` | biphasic stroma; incomplete capsule and pseudopods; enucleation recurrence; recurrent multinodular PA; malignant transformation | PA cuff note |
| 2.2 | `warthin` | smokers, older men, bilateral/multifocal; tail of parotid; oncocytic + lymphoid; Tc-99m uptake; observation option | Warthin note |
| 2.3 | `other-benign` | oncocytoma, basal cell adenoma (vs ACC), canalicular adenoma (upper lip); HIV lymphoepithelial cysts | HIV note |

### 3. Malignant tumors (`CR5`, `CR11`, `SGN`, `EXT`)

| § | Concept | Likely test points | `ref` |
|---|---|---|---|
| 3.1 | `mec` | most common (adult + child); grade drives treatment; CRTC1-MAML2; FNA mimic necrotizing sialometaplasia | MEC note |
| 3.2 | `acc` | cribriform/tubular/solid (solid worst); perineural spread (V2/V3, VII); late lung mets; MYB-NFIB; long follow-up | ACC note |
| 3.3 | `low-grade-others` | acinic cell (parotid, 2nd in children); polymorphous adenocarcinoma (palate); secretory carcinoma (ETV6-NTRK3, NTRK inhibitors) | AciCC, clear cell notes |
| 3.4 | `high-grade` | salivary duct carcinoma (AR+, HER2; elderly men); carcinoma ex PA (capsular invasion tiers); SCC in parotid = metastatic cutaneous until proved otherwise | SDC, CexPA, cSCC notes |
| 3.5 | `staging-prognosis` | AJCC 8 T (2/4 cm, extraparenchymal, T4a/T4b structures); prognostic variables | — |

### 4. The operation (Andersen) (`AND`, `CR5`)

| § | Concept | Likely test points | `ref` |
|---|---|---|---|
| 4.1 | `setup` | positioning, oral intubation, monitoring stance, modified Blair vs facelift, subplatysmal flaps | superficial parotidectomy note |
| 4.2 | `safe-zones` | nerve never enters SCM or crosses PBD; tragal perichondrium; fast vs slow steps | — |
| 4.3 | `trunk-id` | tragal pointer, TM suture, PBD, stylomastoid foramen; four cardinal rules; artery that mimics the trunk; retrograde dissection (marginal over facial vessels, buccal along duct) | trunk landmarks note |
| 4.4 | `extent` | extracapsular, partial superficial, superficial, total, radical; deep lobe delivery (Andersen vs Kraus vs Eisele) | total parotidectomy note |
| 4.5 | `pps-surgery` | transcervical(-parotid) steps; stylomandibular ligament (deep to nerve); ECA loop vs ligation; poststyloid: XI, XII, IJV, ICA, X first | — |

### 5. Margins of the operation: nerve, neck, RT, complications (`CR5`, `AND`, `EXT`)

| § | Concept | Likely test points | `ref` |
|---|---|---|---|
| 5.1 | `nerve-management` | intact nerve preserved (R1 accepted); paretic nerve resected to negative margin; graft options (GAN, sural, ansa); immediate grafting | nerve sacrifice, immediate grafting notes |
| 5.2 | `neck-adjuvant` | therapeutic vs elective neck (high grade, T3–4); levels; PORT indications; neutrons (RTOG-MRC trial) | — |
| 5.3 | `complications` | transient vs permanent paresis; Frey (mechanism, starch-iodine, treatment ladder incl. thick flaps); first bite (deep lobe/PPS, ECA); salivary fistula/sialocele; GAN numbness | Frey notes (×2) |
| 5.4 | `submandibular` | SMG tumors: higher malignancy rate; marginal mandibular, lingual, XII preservation (needs a source) | SMG excision note |

## 5. Synthesis Cases (module only)

- `case-tail-mass`: older male smoker, soft tail mass → Warthin; observe vs excise.
- `case-pa-recurrence`: young woman years after "shell-out" → multinodular recurrent PA; extent and RT.
- `case-paretic`: parotid mass + partial CN VII weakness → naive answer "preserve the nerve" is wrong;
  resect to negative margin + graft + neck + PORT.
- `case-pps`: dysphagia, medial tonsil bulge, ICA pushed posteriorly → deep lobe PA; transcervical approach
  and stylomandibular ligament.

## 6. Figures

Textbook first: the five Cummings/House figures listed in §2 (credited, unmodified). Proposed bespoke SVGs
(owner to approve 0–3 in the grill; geometry specs written after approval):

1. **Trunk-finding map** (lateral view): tragal pointer, TM suture, PBD, mastoid tip, stylomastoid foramen,
   with the safe zones (SCM, PBD, tragal cartilage) shaded. Highest yield; maps to §4.2–4.3.
2. **Prestyloid vs poststyloid PPS** (axial): styloid and tensor-styloid fascia as the divider, ICA
   displacement arrows for each tumor class. Maps to §1.4/4.5.
3. **Extent-of-parotidectomy ladder** (coronal cut through the gland with the nerve plane): extracapsular
   → partial superficial → superficial → total → radical. Maps to §4.4.

## 7. Open questions for the owner (the grill)

1. **Scope:** the schedule says *Surgical management*; you said *Tumors and malignancy*. Keep the split
   above (pathology ch 1–3, surgery ch 4–5), or weight surgery heavier?
2. **Andersen material:** do slides or a reading list exist? Which book is `AND` from, so it can be cited?
3. **Peds:** a pediatric section (hemangioma, MEC/AciCC in children) or skip?
4. **Submandibular and minor glands:** in or out (§5.4)?
5. **Figures:** which of the three SVGs?
6. Anything else you are adding (Cummings chapters, papers, KJ Lee)?
