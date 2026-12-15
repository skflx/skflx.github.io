# Quiz brief: Salivary gland tumors and malignancy (Dr. Andersen, quiz 2026-12-21)

Blueprint for `.claude/skills/quiz-prep/SKILL.md`. Issue: #386 (per-quiz #389 folded into it).

**Status: READY FOR EXECUTOR (v4).** The owner has supplied every source there is (2026-12-14: "make do and be
ready to adjust"). Facts live in `plans/quiz/claims/salivary-tumors.md`; **the executor writes no fact that
is not a claim row**. Nothing is vetted. Goal of the unit: **OHNS boards and clinical knowledge**; Andersen is
a surgeon who also asks pathology. Pediatric, submandibular and minor glands in scope; three SVGs approved.

## 1. Identity & Mode

- Mode `new-unit`; slug `salivary-tumors`; subspecialty `hn_onc`; `draft: true`; one guide + one module.
- Contrast axis: **benign vs malignant, and what each changes in the operation** (extent, nerve, neck, RT).
  Every chapter has one comparison table on that axis.
- Reuse by `practice` ref (verify fit first, never duplicate): `facial-reanimation:q6` (trunk landmarks, §4.3),
  `facial-reanimation:q20` (nerve sacrifice/graft, §5.1), `ear-anatomy:q36` (Jacobson → otic ganglion, §1.1),
  `congenital-neck-masses:q24` (first-cleft anomaly → parotidectomy approach, §4.4).
- Each module item carries its sk.oto `ref` (#450 parity rule); section `ref` rows in §4.

## 2. Sources & Conflict Rulings

Tags and full citations: claim table header. Rank: `AND24/25/27` + `OWN` (faculty) > `A21` (guideline) >
`RR` (local RR deck) > `CR5`, `P24` (board text) > `ALB12`, `ECD`, `ARM92`, `BOON18`, `UPD`, `WHO22`, `MIL2`,
`AJCC8` > owner notes (`SGN`, `CLAY`, vault). Owner audit file `salivary_claims.md` (2026-12-14) supplied the
`A21` recommendation numbers and flagged errors in the vault notes; its `std`-only rows are not used.

Conflicts, keyed:

1. **Monitoring.** `AND24/27` (2011): Andersen no monitor; co-authors monitor. **Key `OWN`: he now monitors
   when dissecting the nerve.** Frame: landmarks and exposure, not technology, make it safe (editor).
2. **GAN / EJV / deep lobe handling.** Surgeon contrasts only (Andersen vs Eisele, Kraus, Burkey). No key.
3. **Benign extent.** `CR5`/vault: superficial parotidectomy; `ALB12`, `ECD`, `UPD`: ECD = similar recurrence,
   less transient palsy and Frey, for small mobile superficial PA. **Key: SP, partial SP and ECD are all
   accepted; enucleation is the wrong answer.** Note selection bias.
4. **Neck levels, parotid cN0.** `RR` I–IV vs **`A21` II–IV (key)**; I–V only for cN+.
5. **Elective-neck triggers.** `RR`: >4 cm, high grade, cN+; `UPD` adds ACC. **Key `A21`: high grade or
   T3–T4.** ACC is low occult-node risk (`RR`) but gets PORT always (`A21` 3.1). Never key "ACC → END".
6. **Occult-node figures.** `RR` >40% high grade; `ARM92` 49%; `UPD` ~34%. Test direction (grade and size),
   not the number.
7. **Adjuvant chemo.** Owner vault notes say PORT ± cisplatin for CexPA/SDC. **Key `A21` 4.1: no routine
   concurrent chemo outside a trial.**
8. **Frey incidence.** `CR5` 35–60%, `RR` 2–80%, `ALB12` 26% after SP. Never test the number.
9. **Trunk depth.** `AND24` ~1 cm; `CR5`/`RR` 1–1.5 cm deep and inferior; TM suture 6–8 mm. Key ranges.
10. **Nomenclature.** Use WHO 2022 names (polymorphous adenocarcinoma, CRTC1-MAML2, secretory carcinoma) with
    the old name in parentheses once.
11. **Minor-gland %** (`CR5` misprint) and **PA recurrence decimals** (`RR` misprint): never tested.

## 3. Touch List

`js/oksat/guides/salivary-tumors/*.js`, `js/oksat/modules/salivary-tumors.js`, `js/oksat/manifest.js`,
`js/oksat/terms.js`, `images/oksat/salivary-tumors/` (3 SVGs + textbook figures), `README.md`, `docs/wip.md`,
`*.html` stamps. Single pass (5 chapters, ~58 items + 12 case items).

## 4. Chapter & Section Blueprints

Item line: `id type | stem → key [tag] | distractors`. Executor writes prose, 4 options, `brief`, `detailed`
(mechanism → application → pearl), all from claim rows. ~20% recall. 2–3 checks per section from the same rows.

### 1. Approach to a salivary mass (~12 min)

TL;DR: smaller gland → likelier malignant; painless mass is the usual cancer presentation; MRI for suspected
neoplasm; FNA informs, rarely decides; PPS = which side of the styloid. Table: benign vs malignant clues.

#### 1.1 Anatomy and secretomotor wiring (`anatomy-physiology`, ref: petrosal nerves note)
- q1 recall | trace parotid parasympathetics: IX → Jacobson/lesser petrosal → otic ganglion → auriculotemporal [RR s12]
- q2 mcq | submandibular secretomotor path → chorda tympani → lingual → submandibular ganglion [RR s13] | otic ganglion, IX, auriculotemporal
- practice `ear-anatomy:q36`
#### 1.2 Epidemiology (`epidemiology`)
- q3 mcq | which gland's tumor most likely malignant → minor (palate) [RR s15; CR5 p.99] | parotid, SMG, sublingual-as-benign trap
- q4 mcq | rule of 80s statement that is false (e.g., "80% of PA in deep lobe") [RR s21]
#### 1.3 Red flags (`red-flags`)
- q5 mcq | parotid mass + which finding most predicts malignancy → facial weakness [CR5 p.100] | size 2 cm, mobility, slow growth
- q6 mcq | parotid mass + hoarseness, palatal asymmetry, Horner → deep lobe/PPS extension [CR5 p.100]
#### 1.4 FNA and imaging (`fna-imaging`)
- q7 mcq | FNA most useful when → suspected lymphoma/inflammatory/metastasis or high-risk patient [RR s41; CR5 p.100] | "always required before parotidectomy"
- q8 mcq | FNA look-alike: basal cell adenoma ↔ ACC [CR5 p.100] | pairs swapped
- q9 mcq | Milan SUMP vs benign neoplasm vs AUS by ROM → SUMP ~35% [MIL2]
- q10 mcq | bilateral high-T2 non-enhancing masses in a smoker → Warthin [CR5 p.100] | PA, MEC, lymphoma
#### 1.5 Parapharyngeal space (`pps`, ref: PPS inverted pyramid; PPS displacement vectors) — SVG 2
- q11 mcq | PPS mass pushes ICA posteriorly → prestyloid, deep lobe PA [AND27] | paraganglioma, schwannoma
- q12 mcq | dumbbell deep-lobe tumor: structure causing the waist → stylomandibular ligament [RR s62–63] | stylopharyngeus, sphenomandibular ligament, pterygomandibular raphe, CN VII
#### 1.6 Children (`pediatric`)
- q13 mcq | solid parotid mass in a 10-year-old, most likely malignancy → MEC; acinic second [CR5 pp.100–101; P24 spot-check]
- q14 recall | infant parotid-region mass, most common benign → hemangioma [P24 spot-check]

### 2. Benign tumors (~8 min)

TL;DR: PA = pseudopods, so no enucleation; Warthin = old smoker, tail, hot scan, may observe; monomorphic
adenomas mimic. Table: PA vs Warthin vs basal cell adenoma.

#### 2.1 Pleomorphic adenoma (`pleomorphic-adenoma`, ref: PA cuff note)
- q15 mcq | why enucleation recurs → pseudopodia/satellite nodules (~1/4) [RR s46]
- q16 mcq | small mobile superficial PA: acceptable operations → SP, partial SP or ECD; ECD less Frey/transient palsy [ALB12; ECD] | enucleation, total with nerve sacrifice
- q17 mcq | 85-year-old with PA, observe vs operate → observation reasonable at advanced age [RR s20]
- q18 recall | malignant transformation trend → rises with time (~1.5% at 5 y, ~10% at 15 y) [RR s19]
#### 2.2 Warthin (`warthin`, ref: Warthin note)
- q19 mcq | smoker, tail mass: tumor linked to smoking → Warthin (papillary cystadenoma lymphomatosum) [RR s22] | MEC, ACC, PA, acinic
- q20 mcq | Tc-99m pertechnetate hot nodule → Warthin (oncocytes) [RR s23]
#### 2.3 Other benign (`other-benign`, ref: HIV note)
- q21 mcq | upper lip submucosal nodule → canalicular adenoma [RR s24]
- q22 mcq | HIV + bilateral cystic parotid swelling → lymphoepithelial cysts [CLAY Q8 spot-check]

### 3. Malignant tumors (~14 min)

TL;DR: MEC most common, grade decides; ACC = nerves and late lungs; SDC = AR/HER2, nodes; CexPA = old mass
that sped up; parotid SCC is usually metastatic skin cancer. Table: tumor × grade × nodes × PNI × marker.

#### 3.1 MEC (`mec`, ref: MEC note)
- q23 mcq | MEC high-grade features → squamoid, solid, few cysts [RR s31]
- q24 mcq | fusion CRTC1-MAML2 (old MECT1) ↔ MEC [CR5 p.101; WHO22] | MYB-NFIB, ETV6-NTRK3, PLAG1
- q25 mcq | palatal ulcer that mimics MEC on biopsy → necrotizing sialometaplasia [CR5 p.100]
#### 3.2 ACC (`acc`, ref: ACC note)
- q26 mcq | palate tumor with V2 pain/numbness → ACC with PNI [RR s33–34]
- q27 mcq | ACC worst pattern → solid >30% [RR s34] | tubular, cribriform
- q28 mcq | ACC long-term pattern → late lung metastases [CR5 p.101; RR s34]
#### 3.3 Low-grade others (`low-grade-others`, ref: AciCC, clear cell notes)
- q29 mcq | hard/soft palate junction, low grade, PNI possible → polymorphous adenocarcinoma [RR s35; WHO22]
- q30 mcq | ETV6-NTRK3 → secretory carcinoma; NTRK inhibitor [WHO22; A21 6.5]
- q31 recall | acinic cell carcinoma site and behavior → parotid, low grade, local > regional recurrence [RR s35]
#### 3.4 High grade (`high-grade`, ref: SDC, CexPA notes)
- q32 mcq | elderly man, rapid parotid mass, AR+ → SDC; AR ~96%, HER2 ~29% [BOON18; CR5 p.101]
- q33 mcq | 20-year-old mass that suddenly grows → carcinoma ex PA [RR s36]
#### 3.5 Secondary (`secondary`, ref: cSCC, Sjögren notes)
- q34 mcq | scalp/ear cSCC, then parotid mass within a year → metastatic cSCC; parotidectomy + neck + PORT [RR s37]
- q35 mcq | SS-A/SS-B positive, parotid swelling → MALT lymphoma risk [RR s36, s69–70] | Hodgkin, CLL, CML, DLBCL
#### 3.6 Staging and prognosis (`staging-prognosis`)
- q36 mcq | 3 cm parotid tumor invading the facial nerve → T4a [AJCC8] | T3, T4b
- q37 mcq | carotid encasement / pterygoid plates → T4b [AJCC8]
- q38 recall | worse-prognosis features → site (SMG/minor), size, age >50, palsy/pain, grade, PNI/bone, margins [CR5 p.102]

### 4. The operation (Andersen) (~14 min)

TL;DR: go fast where the nerve never is, slow where it is; four rules; landmarks over gadgets; the PPS opens
when the stylomandibular ligament is cut. Table: fast-and-safe vs slow-and-meticulous steps.

#### 4.1 Setup (`setup`, ref: superficial parotidectomy note)
- q39 mcq | Andersen's monitoring today → monitors when dissecting the nerve; avoid long paralytics [OWN; AND24]
- q40 mcq | incision with best cosmesis but poor anterior exposure → facelift [AND24 step 2]
#### 4.2 Safe zones (`safe-zones`) — SVG 1
- q41 mcq | which dissection is "fast and safe" → off SCM / along PBD / along tragal cartilage to pointer [AND24 steps 4–6] | dividing tissue at the stylomastoid foramen
#### 4.3 Finding the trunk (`trunk-id`, ref: trunk landmarks note) — SVG 1
- q42 mcq | TM suture: trunk depth → 6–8 mm medial [CR5 p.101; RR s49]
- q43 mcq | trunk obscured by tumor: next step → retrograde from a peripheral branch (marginal over RMV; buccal along duct) [AND24 Eisele; RR s49]
- q44 mcq | structure mistaken for the trunk → small parallel superficial artery [AND24 step 7]
- q45 recall | Andersen's four rules [AND24 step 7]
- practice `facial-reanimation:q6`
#### 4.4 Extent of resection (`extent`, ref: total parotidectomy note) — SVG 3
- q46 mcq | low-grade T1 superficial cancer → partial superficial parotidectomy acceptable [A21 2.3]
- q47 mcq | deep lobe tumor options → Andersen removes superficial lobe; Kraus preserves it via lower division [AND24 step 9]
- practice `congenital-neck-masses:q24`
#### 4.5 PPS surgery (`pps-surgery`)
- q48 mcq | key maneuver for mandibular retraction → divide stylomandibular ligament (deeper than nerve) [AND27 step 9]
- q49 mcq | Andersen's ECA handling and why → vessel loop, retract, not ligate; less first bite [AND27 step 10]
#### 4.6 Submandibular and minor glands (`submandibular-minor`, ref: SMG excision note)
- q50 mcq | protects XII and lingual during SMG excision → keep mylohyoid fibers in view [AND25 step 4]
- q51 mcq | protect the marginal branch → ligate facial vessels low, reflect up [AND25 step 3]

### 5. Nerve, neck, RT, complications, recurrence (~12 min)

TL;DR: nerve working → keep it; not working → take it and graft; neck for high grade or T3–4 (II–IV); PORT
list; no routine chemo; Frey vs first bite. Table: complication × mechanism × treatment.

#### 5.1 Facial nerve management (`nerve-management`, ref: nerve sacrifice, immediate grafting notes)
- q52 mcq | intact nerve, tumor peels off → preserve (R1 acceptable) [CR5 p.101; A21 2.5]
- q53 mcq | frozen "indeterminate" and nerve intact → do not sacrifice on that alone [A21 2.2]
- practice `facial-reanimation:q20`
#### 5.2 Neck and adjuvant therapy (`neck-adjuvant`)
- q54 mcq | cN0 high-grade parotid cancer → elective ND levels II–IV [A21 2.7–2.8] | I–V, observation, I–III
- q55 mcq | resected ACC, clear margins → PORT (all ACC) [A21 3.1]
- q56 mcq | SDC adjuvant → PORT; no routine concurrent chemo or adjuvant AR/HER2 off trial [A21 4.1, 4.3]
#### 5.3 Complications (`complications`, ref: Frey notes)
- q57 mcq | gustatory sweating mechanism and test → aberrant parasympathetic regeneration; Minor starch-iodine [RR s53–54]
- q58 mcq | cramping at the first bite after PPS surgery → first-bite syndrome (sympathetic loss) [CR5 p.101]
#### 5.4 Recurrent PA (`recurrent-pa`)
- covered by `case-pa-recurrence` items (no standalone item)

## 5. Synthesis Cases (module, 3 items each, ids `case-*-1..3`)

- `case-tail-mass`: older male smoker, soft tail mass, hot pertechnetate → Warthin → observe vs excise [RR s22–23].
- `case-pa-recurrence`: scar nodules 10 y after SP → multinodular recurrent PA → MRI → options ladder; RT [RR s46–47].
- `case-paretic` (**naive-wrong**): parotid mass + partial CN VII weakness; naive "preserve" is wrong → resect
  involved branches to a negative margin + graft + neck (II–IV) + PORT [A21 2.6, 2.7, 3.2; CR5 p.101].
- `case-pps`: dysphagia, tonsil bulge, dumbbell, ICA posterior → deep lobe PA → transcervical(-parotid),
  stylomandibular ligament, irrigate if spill [AND27; RR s62].

## 6. Figures

Textbook (credited, unmodified, `/oksat-module` §2): `cummings_figures/ch12/fig-12-40` (PA MRI),
`fig-12-41` (MEC), `cummings_figures/ch11/fig-11-94` (SDC), `cummings_ped_figures/ch24/fig-24-3` (gland
anatomy). Bespoke SVGs (owner-approved 2026-12-14; label "schematic"; tokens only, no raw colors):

1. **`trunk-map.svg`** (lateral, right side, ~640×420): EAC/tragal cartilage with pointer tip; mastoid tip;
   PBD running anteroinferiorly from the mastoid to the hyoid; SCM anterior border; styloid (dashed, deep);
   trunk exiting the stylomastoid foramen ~1 cm deep and inferior to the pointer, 6–8 mm medial to the TM
   suture, just above PBD; pes anserinus. Shade SCM, PBD and tragal cartilage strips "fast, safe"; hatch the
   trunk zone "slow". Labels: the four landmarks. [AND24; RR s49]
2. **`pps-compartments.svg`** (axial, ~640×420): mandibular ramus, medial pterygoid, pharynx, styloid with the
   tensor-vascular-styloid fascia dividing pre- from poststyloid; ICA, IJV, X in the poststyloid box. Panel A:
   prestyloid tumor pushing ICA posteriorly; panel B: poststyloid tumor pushing ICA anteriorly; inset: deep
   lobe dumbbell through the stylomandibular tunnel. [AND27; RR s62; CR5 p.100]
3. **`parotidectomy-extent.svg`** (coronal through the gland, nerve plane as a line, 5 small multiples):
   extracapsular (tumor + thin cuff), partial superficial, superficial (all lateral to nerve), total (both
   lobes, nerve kept), radical (total + nerve). Caption: indications per `A21` 2.3–2.6, `ALB12`.

## 7. Open / adjust-on-arrival

- `P24` rows are spot-check: confirm locators in Cummings Peds Ch 24 before shipping q13–q14.
- New owner material outranks `RR`/`CR5`; re-key conflicts 3–6 if it disagrees.
- Ranula (Cohen Ch 26, Andersen) out of scope unless asked.
