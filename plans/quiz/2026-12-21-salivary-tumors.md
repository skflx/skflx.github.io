# Quiz brief: Salivary gland tumors and malignancy (Dr. Andersen, quiz 2026-12-21)

Blueprint for `.claude/skills/quiz-prep/SKILL.md`. Issue: #386 (the per-quiz issue #389 was folded into it).

**Status: DRAFT v3 (source map + outline + owner answers + Cohen atlas).** Waiting on the owner's folder of prior
teachings/lectures (step 1 intake), then the claim table and full item blueprints. Nothing below is vetted;
every number is what the tagged source says.

**Owner answers (2026-12-14):** Andersen is a surgeon but will ask pathology. The goal of every quiz unit is
**OHNS boards and clinical knowledge**, so be judicious: test what boards test, skip trivia. Pediatric,
submandibular and minor gland tumors are **in scope**. **All three bespoke SVGs** approved (§6). The last
salivary RR deck is added as a source (`RR`); a folder of prior teachings/lectures is coming.

## 1. Identity & Mode

- Mode: `new-unit` (no salivary module or guide exists). Slug: `salivary-tumors` (provisional).
- Subspecialty: `hn_onc`. Contrast axis: **benign vs malignant, and what each changes in the operation**
  (extent of resection, nerve handling, neck, adjuvant RT). Surgery is the spine; pathology is tested at
  board depth because it drives every surgical decision.
- Existing `practice` refs to reuse (candidates, confirm each item's fit before use): `facial-reanimation:q6`
  (trunk landmarks), `facial-reanimation:q11`, `facial-reanimation:q20` (nerve sacrifice and grafting),
  `ear-anatomy:q36` (Jacobson nerve to otic ganglion: Frey and tympanic neurectomy),
  `congenital-neck-masses:q24`, `q25` (first-cleft anomalies need a parotidectomy approach).
- Every module item also carries its sk.oto `ref` (parity rule, #450).

## 2. Sources & Conflict Rulings

| Tag | Source | Rank | Covers | Readable |
|---|---|---|---|---|
| `AND` | Cohen JI, Clayman GL, *Atlas of Head & Neck Surgery* (Saunders 2011), Unit II §B, all by **Peter E. Andersen**: Ch 24 Superficial Parotidectomy (commentary Eisele, Kraus), Ch 25 Submandibular Gland Excision (Gross, Wax), Ch 27 Parapharyngeal Space Tumor (Burkey, Friedlander). Drive PDFs; owner's summary *Study Guides/Parotidectomy ala Andersen.md* | 1 (faculty) | positioning, incision, flaps, safe zones, trunk ID, superficial/deep lobe, SMG excision nerves, PPS steps, closure | yes, all three chapters |
| `OWN` | owner, 2026-12-14: Andersen **now monitors the facial nerve** in parotid surgery whenever he dissects the nerve | 1 | updates the atlas stance | yes |
| `FAC` | owner's folder of prior teachings/lectures (no Andersen slides exist) | 2 | TBD | **pending** |
| `RR` | *Salivary Gland Disease & Surgery* RR deck (Colcord, 1/8/2024; adapted from March, Gerecci, Gu), 71 slides | 2 (RR deck, local) | anatomy, innervation, rule of 80s, PA/Warthin/monomorphic, MEC/ACC grading, AciCC, EMC, SDC, PLGA, CexPA, lymphoma, metastases, imaging, FNA (Batsakis), elective neck, PORT, recurrent PA, 5 landmarks, Frey, sialocele, sialadenitis; 4 board-style MCQs (s62–70) | yes, text + MCQ slides |
| `CR5` | *Cummings Review* 2017 Ch 5 pp. 99–102 (`cummings_raw/ch05_head_neck_raw.md`) | 3 | distribution, histology %, malignancy signs, FNA, MRI signal, PPS, AJCC 7 table, MEC/ACC/PLGA/AciCC/CexPA/SDC, landmarks, nerve mgmt, complications, PORT, neutrons | yes |
| `CR11` `CR12` | same book Ch 11 pathology, Ch 12 radiology (salivary sections) | 3 | histology look-alikes, imaging signs | located |
| `P24` | *Cummings Pediatric Otolaryngology* 2021 Ch 24 (`cummings_ped_raw/ch24_raw.md`) | 2 | pediatric salivary tumors: hemangioma, PA, MEC, AciCC; size-of-gland rule | located |
| `CLAY` | Drive *Study Guides/Parotid pathology prep for Clayburgh - QA.md* (25 tiered Qs) | 4 (owner notes) | anatomy, benign, malignant, surgical decisions, complications | headings |
| `SGN` | Drive *Study Guides/Salivary gland neoplasms.md* | 4 | benign/malignant tables, workup | yes |
| `V` | sk.oto `Head_and_Neck/` salivary notes (§4 `ref` column) | 4 (unvetted) | section links | titles |
| `EXT` | AJCC 8 (2017) major salivary; WHO 2022 (5th ed) salivary classification; Milan System (2nd ed 2023); ASCO 2021 salivary malignancy guideline (Geiger); Kligerman 2020 *JAMA Oto* (PA observation, cited by `RR`) | PubMed/web | anything newer than `CR5`/`RR` | not yet |

Not read: KJ Lee salivary chapter (`KJ Lee.pdf`). Figures available: `cummings_figures/ch12/fig-12-40` (PA),
`fig-12-41` (MEC), `cummings_figures/ch11/fig-11-94` (SDC), `house_atlas_figures/ch11/fig-11-11` (nerve
exposure), `cummings_ped_figures/ch24/fig-24-3` (gland anatomy); `RR` s63 dumbbell drawing (third-party,
credit unknown: use only if its source is found).

### Conflicts and source errors (proposed keying)

1. **Staging edition.** `CR5` prints AJCC 7 (2010). Key to AJCC 8 (T categories carry over; N adds ENE).
   Verify on `EXT` before any staging item.
2. **Nomenclature.** `CR5`/`RR`/`SGN` say PLGA and MECT1-MAML2; WHO renamed PLGA *polymorphous
   adenocarcinoma*; MECT1 is CRTC1; secretory carcinoma (ex-MASC, ETV6-NTRK3). Current names first, old in
   parentheses. Verify against WHO 2022.
3. **Minor gland split.** `CR5`: minor 18% benign / 85% malignant (sums to 103%, typo). Test the rule
   (`RR` s15: smaller gland, likelier malignant), never the figure.
4. **Trunk depth.** `AND` ~1 cm deep to the tragal pointer; `CR5`/`RR` 1–1.5 cm deep and inferior; TM suture
   6–8 mm (`CR5`, `RR`). Key a range. `RR` adds the styloid (5–8 mm deep to TM suture) and "stylomastoid
   foramen is the single most constant landmark".
5. **Nerve monitoring.** `AND` (2011): Andersen relaxes fully and watches the face, no monitor; Eisele,
   Kraus, Friedlander monitor. **Keyed to `OWN`: Andersen now monitors when dissecting the nerve.** The
   editor's point stands for any item: landmarks and wide exposure, not technology, make it safe.
   **GAN, EJV, deep lobe** stay contrasts with no key: Andersen divides GAN (Friedlander too; Eisele, Kraus,
   Burkey preserve its posterior branch); Andersen spares the EJV, Kraus divides it; Andersen removes the
   superficial lobe for deep lobe tumors, Kraus and Eisele preserve or imbricate it.
6. **Frey incidence.** `CR5` 35–60%; `RR` 2–80%. Never test a percentage; test mechanism, Minor
   starch-iodine, treatment ladder, and prevention (`RR` s55: thick flap + partial superficial
   parotidectomy; SCM flap/implants did not change incidence).
7. **PA recurrence.** `RR` s18–19 reads "5% rate of nonrecurrence with superficial parotidectomy" (typo for
   recurrence) and 0.4% after total. Confirm the figures in `EXT` before keying; test enucleation/spillage
   → recurrence, not the decimals.
8. **FNA performance.** `CR5` "high sensitivity, specificity"; `RR` (Cummings) 73% sensitive, 91% specific,
   48% exact-type accuracy. Key `RR`'s numbers as "specificity > sensitivity; poor subtype accuracy".
9. **ACC rank.** `CR5`: second most common in the parotid; `RR`: second overall, most common in minor
   glands (2/3, palate). Compatible; key "MEC first overall; ACC most common in minor glands/SMG".
10. **Benign extent.** `AND` Ch 24 describes superficial parotidectomy only; `V` (PA note) says superficial
    with a cuff; current practice also uses partial superficial parotidectomy and extracapsular dissection
    (`RR` s55 credits partial superficial with less Frey). Key from `EXT`; Andersen's chapter is silent.

## 3. Touch List

Single pass: `js/oksat/guides/salivary-tumors/*.js`, `js/oksat/modules/salivary-tumors.js`,
`js/oksat/manifest.js`, `js/oksat/terms.js`, `images/oksat/salivary-tumors/`, `README.md`, `docs/wip.md`,
`*.html` stamps. Claim table: `plans/quiz/claims/salivary-tumors.md` (public copy, quotes stripped).

## 4. Chapter & Section Outline (skeleton; blueprints filled after `FAC` arrives)

Target: 5 chapters, 24 sections, ~60 items (≈20% recall), 4 synthesis cases. Each section ends with 2–3
checks, a `practice` block and a `drill` row. The four `RR` MCQs (dumbbell → stylomandibular ligament; N0
neck → elective treatment for T3–4; smoking → Warthin; Sjögren → MALT) are seeds, rewritten, not copied.

### 1. Approach to a salivary mass (`RR`, `CR5`, `CR12`, `P24`)

| § | Concept | Likely test points | `ref` (sk.oto) |
|---|---|---|---|
| 1.1 | `anatomy-physiology` | gland relations (CN VII between lobes, RMV, ECA); ducts; parasympathetic routes (IX → Jacobson → lesser petrosal → otic → auriculotemporal; VII → chorda → submandibular ganglion) | petrosal nerves |
| 1.2 | `epidemiology` | rule of 80s; gland size vs malignancy; MEC and PA most common; non-tumor DDx (parotitis, stones, Sjögren, nodes) | — |
| 1.3 | `red-flags` | pain, CN VII weakness, fixation, nodes, XII/lingual (SMG); deep lobe/PPS signs (IX, X, XI, XII, Horner) | — |
| 1.4 | `fna-imaging` | FNA pros/limits, Batsakis indications, look-alike pairs, Milan categories; US vs MRI vs CT; T2 patterns; Warthin pertechnetate uptake | — |
| 1.5 | `pps` | prestyloid vs poststyloid; ICA displacement; flow voids; dumbbell through stylomandibular tunnel | PPS inverted pyramid; PPS displacement vectors |
| 1.6 | `pediatric` | hemangioma commonest infant parotid mass; children's solid salivary masses more often malignant; MEC then AciCC | — |

### 2. Benign tumors (`RR`, `CR5`, `SGN`)

| § | Concept | Likely test points | `ref` |
|---|---|---|---|
| 2.1 | `pleomorphic-adenoma` | three components; pseudopods and satellite nodules; malignant transformation over time; observation in the elderly (Kligerman) | PA cuff note |
| 2.2 | `warthin` | papillary cystadenoma lymphomatosum; smokers; multifocal/bilateral; Tc-99m and FDG uptake; observation option | Warthin note |
| 2.3 | `other-benign` | monomorphic adenomas (BCA mimics solid ACC; canalicular upper lip; oncocytoma); HIV lymphoepithelial cysts | HIV note |

### 3. Malignant tumors (`RR`, `CR5`, `CR11`, `EXT`)

| § | Concept | Likely test points | `ref` |
|---|---|---|---|
| 3.1 | `mec` | most common (adult + child); low vs high grade by mucous vs squamoid/solid; CRTC1-MAML2; necrotizing sialometaplasia mimic | MEC note |
| 3.2 | `acc` | minor glands/palate; tubular > cribriform > solid; PNI 70–75%; nodes rare, late lung mets; MYB-NFIB | ACC note |
| 3.3 | `low-grade-others` | acinic cell; polymorphous adenocarcinoma (palate); epithelial-myoepithelial; secretory (ETV6-NTRK3) | AciCC, clear cell notes |
| 3.4 | `high-grade` | salivary duct carcinoma (AR+, HER2); carcinoma ex PA (rapid growth of an old mass); metastasizing PA | SDC, CexPA notes |
| 3.5 | `secondary` | metastatic cutaneous SCC (risk factors), melanoma, Merkel; lymphoma, MALT with Sjögren | cSCC, Sjögren notes |
| 3.6 | `staging-prognosis` | AJCC 8 T (2/4 cm, extraparenchymal, T4a vs T4b structures); prognostic variables | — |

### 4. The operation (Andersen) (`AND`, `RR`, `CR5`)

| § | Concept | Likely test points | `ref` |
|---|---|---|---|
| 4.1 | `setup` | positioning, oral intubation, monitoring stance, modified Blair vs facelift, subplatysmal flaps | superficial parotidectomy note |
| 4.2 | `safe-zones` | nerve never enters SCM or crosses PBD; tragal perichondrium; fast vs slow steps | — |
| 4.3 | `trunk-id` | tragal pointer, TM suture, PBD, styloid, stylomastoid foramen; four cardinal rules; artery mimicking the trunk; retrograde branches; mastoidectomy last resort | trunk landmarks note |
| 4.4 | `extent` | extracapsular, partial superficial, superficial, total, radical; deep lobe delivery (Andersen vs Kraus vs Eisele) | total parotidectomy note |
| 4.5 | `pps-surgery` | transcervical(-parotid) steps; stylomandibular ligament (deep to the nerve); ECA loop vs ligation; poststyloid: XI, XII, IJV, ICA, X first | — |
| 4.6 | `submandibular-minor` | `AND` Ch 25: marginal branch in the gland's fascia, protected by ligating facial vessels low and reflecting up; mylohyoid in view protects XII and lingual (deep to it); digastric as the floor; divide the submandibular ganglion, ligate the duct distal to any stone; facial artery ligated above PBD. Minor gland wide excision; palate | SMG excision note |

### 5. Nerve, neck, RT, complications, recurrence (`RR`, `CR5`, `AND`, `EXT`)

| § | Concept | Likely test points | `ref` |
|---|---|---|---|
| 5.1 | `nerve-management` | intact nerve preserved (R1); paretic nerve resected to negative margin; GAN/sural/ansa grafts; immediate grafting | nerve sacrifice, immediate grafting notes |
| 5.2 | `neck-adjuvant` | elective neck for >4 cm/T3–4 and high grade; high- vs low-risk histologies; occult rate SMG > parotid; levels (parotid I–IV, SMG I–III); PORT indications; neutrons | — |
| 5.3 | `complications` | transient vs permanent paresis; Frey (mechanism, starch-iodine, ladder, prevention); first bite; sialocele/fistula; GAN numbness | Frey notes (×2) |
| 5.4 | `recurrent-pa` | spillage and pseudopods; multinodular scar recurrence; MRI; options from observation to wide-field resection and RT | — |

## 5. Synthesis Cases (module only)

- `case-tail-mass`: older male smoker, soft tail mass, hot on pertechnetate → Warthin; observe vs excise.
- `case-pa-recurrence`: scar nodules a decade after superficial parotidectomy → multinodular recurrent PA;
  MRI, extent, RT, transformation risk.
- `case-paretic`: parotid mass + partial CN VII weakness → naive "preserve the nerve" is wrong; resect to a
  negative margin + graft + neck + PORT.
- `case-pps`: dysphagia, medial tonsil bulge, dumbbell mass, ICA pushed posteriorly → deep lobe PA;
  transcervical approach and the stylomandibular ligament.

## 6. Figures (all three SVGs approved, 2026-12-14)

Textbook first where they fit (§2 list, credited, unmodified). Bespoke SVGs, geometry specs to be written
into this brief before the executor pass (schematic, owner vets):

1. **Trunk-finding map** (lateral view): tragal pointer, TM suture, styloid, PBD, mastoid tip,
   stylomastoid foramen, with the safe zones (SCM, PBD, tragal cartilage) shaded. §4.2–4.3.
2. **Prestyloid vs poststyloid PPS** (axial): styloid and tensor-vascular-styloid fascia as the divider,
   ICA displacement arrows per tumor class, the dumbbell through the stylomandibular tunnel. §1.5, 4.5.
3. **Extent-of-parotidectomy ladder** (coronal cut through the gland with the nerve plane):
   extracapsular → partial superficial → superficial → total → radical. §4.4.

## 7. Still open

- `FAC` folder (prior RR teachings/lectures): read and rank on arrival.
- Optional: Bell, **Andersen**, Fernandes, *Oral, Head and Neck Oncology and Reconstructive Surgery*
  (Elsevier 2017) is in Drive; Andersen co-edited it, so its salivary chapters could key conflict 10.
- Cohen Ch 26 (Excision of Ranula, also Andersen) is out of scope (not a tumor) unless the owner wants it.
