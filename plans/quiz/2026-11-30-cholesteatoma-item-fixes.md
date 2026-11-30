# Cholesteatoma OKSAT module: item-by-item fix plan

Target: `js/oksat/modules/cholesteatoma.js` (55 items, `draft: true`). Content source: `plans/quiz/2026-11-30-cholesteatoma-chronic-ear.md` (the brief). Tags in square brackets are the brief's source tags. Anything not in the brief is labelled "added - verify". This is a plan only; no rewrite is in this PR.

## Summary

- The 12 case items q44-q55 are replaced. q44, q45, q47, q48, q50-q54 become new vignettes and new decisions. q46 is rewritten. q49 and q55 (recall) stay in content but become self-contained.
- Every stem becomes self-contained (no "In the same paired case"). Each case repeats its short vignette in every stem and adds a changed finding.
- Each case asks about one patient, one thing at a time. The adult-vs-child contrast stays, but it now lives in the naive wrong answer (adult rule applied to a child), not in a two-patient stem.
- Compound MCQs are cut to one ask: q2, q4, q5, q9, q16, q18, q19, q21, q22, q28, q29, q30, q31, q32, q34, q35, q36, q39, q40, q42, q43. Facts that fall out either move to `detailed` or to 3 new appended items (q56-q58).
- Absurd distractors are replaced across the module. The keyed option is trimmed to the core claim and is no longer the longest option.
- Two housekeeping fixes: q10 carries a wrong concept (`peds-adult-com-timing`), and the sk.oto ref in guide section 3.3 conflicts with the Source-conflict box (item 6).

## Rules (apply to every item)

1. Keep a distractor only if it is high-yield: a real board misconception, or a fact that is true in another context (another site, age, source, or classification). Otherwise replace it with a plausible option of the same length and structure that has exactly one fact wrong.
2. The keyed option is trimmed to its core claim. It must not be the longest or the most hedged option (check by character count).
3. One ask per stem. A two-part stem is allowed only when each option varies one fact against the key (see q20).
4. Each stem answers from memory with the choices hidden. Stems name the structure, not the number. Numbers go only in options and explanations.
5. Distractors reuse brief facts (neighbouring lists, source conflicts, inverted ratios). A new claim outside the brief is marked "added - verify" in the table, and the executor tags it `Caveat:` in `detailed`.
6. Keyed letters stay where they are for items that keep their id (a=11, b=13, c=11, d=11 now). New items: q56=a, q57=c, q58=d. Run `lint-oksat` to confirm no letter exceeds 40%.
7. No markdown in the module. `\n` and `• ` only. `detailed` ends with "Pearl:". Where sources disagree, add "Discrepancy:" (brief conflicts #1-#7).
8. Ids stay. Reusing ids does NOT reset stored history by itself; bump `rev` on rewritten items so the engine clears their stale progress and SRS (acceptable because the module is `draft: true`; owner to confirm). New items get new ids, appended.
9. Never test a single cut-off age, month, or ET angle (brief conflicts #5, #6, #7).

## 1. Case items (q44-q55): new vignettes

Each case: one patient, a short raw-findings vignette, and a changed finding in Q2 and Q3. "Overlap" names the nearest earlier item so the executor can confirm the angle is different.

### case-retraction-cholesteatoma

Vignette V1 (repeat a trimmed version in every stem): a 3-year-old girl with recurrent AOM since infancy, a left posterosuperior pars tensa retraction pocket that has deepened over 12 months, no otorrhea, 15-dB air-bone gap, normal right ear, reliable family.

| id | problem | planned change | tag |
|---|---|---|---|
| q44 (key b) Q1 Interpret | Duplicate of q14. Keyed option is the longest. | **Stem:** "What explains why a child this age develops a deepening pars tensa pocket?" **Key b:** Mesenchyme persists in the TM lamina propria (normally resorbed within months), impairing elastin maturation in an inflamed ear. **a** keep: "Her pars tensa lacks a central fibrous layer" (true of the pars flaccida, a J5 swap). **c** replace: "Her Eustachian tube is already adult length and 45 degrees, so negative pressure transmits directly" (K14 adult figures applied to a child). **d** keep: "Pars flaccida origin explains most pediatric pockets" (adult pattern; pars tensa is 60% in K18). Overlap: q14 (pars tensa 2x), different fact. | K18, J5, K14 |
| q45 (key d) Q2 Integrate | Duplicate of q18 and q17. "Same paired case" stem. | **Changed finding:** now 7 years old with fetid otorrhea, a keratin-filled pocket, new vertigo and headache. **Stem:** "What imaging now?" **Key d:** High-resolution temporal bone CT now, because red-flag symptoms are present. **a (naive wrong answer)** keep: "None; cholesteatoma is a clinical diagnosis" (true without red flags, E52). **b** replace: "Contrast MRI alone first". **c** keep: "Non-EPI DWI MRI to confirm the diagnosis before CT" (the postoperative residual tool). Contrast MRI when intracranial spread is suspected goes in `detailed`. Overlap: q18 (only if split as below). | E52, K16, C2 |
| q46 (key a) Q3 Choose | Duplicate of q34-level CWU/CWD logic in q23/q25. "Same paired case" stem. | **Changed finding:** after staged CWU with obliteration, a 6-month non-EPI DWI MRI shows a bright 4-mm focus. **Stem:** "Next step?" **Key a:** Second-stage CWU to remove the residual cholesteatoma. **c (naive wrong answer)**: "Bright signal is nonspecific; rely on 10-year otoscopic follow-up." **b** keep: "Convert to CWD without re-exploring" (conversion applies only when recurrence or canal wall absorption is found at second stage, E53). **d** replace: "Repeat the MRI with echo-planar DWI" (EPI artifact at the skull base, q19 distractor logic). Overlap: q19/q26 principle, here applied as a decision. | K16, P16, E53 |

### case-labyrinthine-fistula

Vignette V2: a 9-year-old girl with bilateral cholesteatoma and episodic vertigo, reliable family, preoperative CT read as "intact otic capsule", a small sclerotic left mastoid.

| id | problem | planned change | tag |
|---|---|---|---|
| q47 (key c) Q1 Interpret | Near-verbatim q38. Compound (3 asks). | **Stem:** "Why is her small, sclerotic mastoid relevant to labyrinthine risk?" **Key c:** Dense lateral bone directs erosive force medially toward the otic capsule, so fistulae are more common. **a** keep: "A small mastoid protects the labyrinth because disease decompresses into cells" (the inverse; also q38 b). **b** replace: "Fistula risk depends only on the CT read; a normal read excludes it" (restates q38 a; make it plainer than ">95%"). **d** replace: "A small mastoid makes the posterior canal the usual fistula site" (one fact wrong; 90% LSCC). Overlap: q38 tests CT sensitivity; this tests mechanism. | J8, K15 |
| q48 (key b, naive) Q2 Integrate | Duplicate of q39. Two-patient compound. Option a "Mandatory primary CWD... matrix stripped in Patient B" is absurd as written. | **Changed finding:** at surgery the left lateral canal shows a 4-mm fistula under the matrix. **Stem:** "Which canal-wall plan fits this child?" (one ask; matrix handling stays in q39). **Key b:** CWU is acceptable; CWD is not mandatory in children for bilateral disease or a fistula. **a (naive wrong answer)** keep: "Primary CWD is mandatory (bilateral disease plus fistula), as in adults" (conflict #1, K16/J8 vs P16). **c** keep: "Atticotomy alone" (disease extends past Prussak, K16). **d** keep: "Modified Bondy because the labyrinth is at risk" (needs intact chain and lateral attic disease, E55). Overlap: q24 (bilateral). If the owner finds it too close, swap to the matrix-handling twin. | P16, K16, E52 |
| q49 (recall) Q3 | Refers to "Patient A" (not self-contained). Ototoxic drops overlap q39 (which loses that part, see q39). | Keep the content and bullets. Rewrite the stem to restate V2: "In the 9-year-old with bilateral cholesteatoma and a lateral canal fistula, undergoing canal-wall-up surgery, the canal lumen is entered..." | J8, E52, E53 |

### case-mastoiditis-complications

Vignette V3: an 18-month-old boy with a right cochlear implant has fever, a fluctuant postauricular swelling pushing the pinna laterally and inferiorly, tenderness over the fossa mastoidea, and CT showing breakdown of the mastoid air-cell septa.

| id | problem | planned change | tag |
|---|---|---|---|
| q50 (key d) Q1 Interpret | Duplicate of q34 (route) and q22 (CN VII). Compound. Key longest. | **Stem:** "Which type of mastoiditis does the CT describe?" **Key d:** Coalescent mastoiditis (erosion of air-cell septations). **a** keep: masked mastoiditis (partially treated, still painful, no septal erosion; true in another context). **b** keep: petrous apicitis with Gradenigo syndrome (the other classic complication). **c** replace: "Bezold abscess" (location is the neck, wrong for this stem). Overlap: none; the coalescent/masked claim is unasked. | C2, K15 |
| q51 (key a) Q2 Integrate | Duplicate of q40. Compound (3 asks). | **Changed finding:** day 5, picket-fence fevers and postauricular edema; contrast CT shows an empty delta sign. **Stem:** "Beyond treating the thrombosis, what extra workup is specific to a child?" **Key a:** Screen for prothrombotic disorders. **b** keep: "Lumbar puncture before further imaging" (misconception, K15). **c** keep: "No extra workup; the infection explains the thrombosis" (the pediatric trap). **d** replace: "Echocardiography for septic emboli" (added - verify, plausible but not in brief). q40 loses the hematology half (see q40). | K15 |
| q52 (key c, naive) Q3 Choose | Duplicate of q35. "Same paired case" stem. Options b and d are absurd. | **Stem:** "Suppose he had no cochlear implant. What is standard care for the subperiosteal abscess?" **Key c:** IV ceftriaxone, ventilation tube, and cortical mastoidectomy. **a (naive wrong answer):** "I&D, myringotomy tube and IV antibiotics without mastoidectomy" (the implant-salvage pathway applied to a child without an implant). **b** replace: "Oral amoxicillin-clavulanate and observation". **d** replace: "Cortical mastoidectomy with a tube and oral antibiotics only". Source: the non-implant standard comes from the untagged §4.1 claim (ref `Pediatrics/Pediatric acute mastoiditis...`), so label **added - verify** and add a `Caveat:` in `detailed`. Overlap: q35 (the implant pathway). | P16 (implant), §4.1 claim (non-implant) |

### case-congenital-tympanoplasty-ocr

Vignette V4: a 4-year-old girl with a pearly white anterosuperior mass behind an intact TM, two AOMs at age 1, no otorrhea, no perforation, no prior ear surgery; CT shows a small, underdeveloped mastoid.

| id | problem | planned change | tag |
|---|---|---|---|
| q53 (key b) Q1 Interpret | Duplicate of q12. Compound (3 asks). | **Stem:** "How should her small mastoid be interpreted?" **Key b:** Expected; pediatric cholesteatoma, even congenital, has smaller mastoid volume. **a** replace: "Argues against congenital disease, which arises in hyperpneumatized mastoids" (one fact wrong, conflict #2 flavor). **c** keep: "Suggests acquired disease from a retraction pocket" (the usual first reflex). **d** replace: "Signals chronic obstruction requiring CWD" (one fact wrong, neutral). Overlap: q12 (AOM exclusion). | P16 |
| q54 (key d) Q2 Integrate | Duplicate of q11. "Wait strictly until age 15" is absurd. | **Changed finding:** seen again at 7, after missing follow-up, the mass now extends into the epitympanum with ossicular involvement. **Stem:** "What approach fits?" **Key d:** Staged surgery (advanced disease; recurrence up to two-thirds). **a (naive wrong answer):** "Single-stage extended tympanotomy, as for early disease." **b** keep: "Observe; congenital lesions involute" (no spontaneous involution, K16). **c** keep: "Primary CWD as in adults" (adult logic, P16). Overlap: q13 (staging in general); this tests a changed finding. | K16, J8, E56 |
| q55 (recall) Q3 | Refers to "the 3-year-old girl". Part (1) cement and part (2) incus overlap q31/q32. | Make self-contained ("Suppose she is now 9 after staged surgery, with a 3-mm distal incus erosion..."). Parts: (1) preferred pediatric reconstruction and rate (incus interposition 75% vs TORP ~1/3 at 5 years, P16, E51), (2) cartilage between an alloplastic prosthesis and the TM halves extrusion, 7.9% to 3.7% (K17), (3) replace cement with teen counseling: unilateral moderate CHL is often accepted and teens decline hearing aids or OCR (P16). Cement stays in q31. | P16, E51, K17 |

## 2. Section items (q1-q43): per item

"Clean" = no change except where noted. Key letters preserved.

| id | problem | planned change | tag |
|---|---|---|---|
| q1 (b) | c and d are filler (Group A strep; Mycoplasma). | a keep (AOM triad, true in AOM). c replace: "Proteus mirabilis, Pseudomonas aeruginosa, and Moraxella catarrhalis". d replace: "Streptococcus pneumoniae, Pseudomonas aeruginosa, and Enterococcus". Each has one fact wrong. | K15 |
| q2 (c) | Three-part compound. d (bony isthmus, 30 degrees, salpingopharyngeus) is absurd. | Stem: "What explains autophony after rapid weight loss, and what is the primary ET dilator?" (drop the angle; it is a conflict item, move to `detailed`). Key c: Atrophy of Ostmann fat pad; tensor veli palatini. a replace: "Hypertrophy of Ostmann fat pad; tensor veli palatini". b keep: "Atrophy of Ostmann fat pad; levator veli palatini" (palatal-muscle confusion). d replace: "Atrophy of Ostmann fat pad; tensor tympani" (middle-ear muscle). | C2, K14 |
| q4 (a) | Key is the longest, two claims. d self-contradicts. | Key a trimmed: "Greater low-frequency CHL (round-window phase cancellation) and higher cholesteatoma risk". b replace: "Greater high-frequency CHL (round-window phase cancellation) and higher cholesteatoma risk". c keep, reworded: "Equal hearing loss; perforation size, not location, decides" (Merchant/Rosowski, E36, true in another context). d replace: "Greater low-frequency CHL but lower cholesteatoma risk because marginal perforations keep a fibrous annulus". | J5, E35, E36 |
| q5 (d) | Management plus Sadé grade (two asks). Key longest. c is absurd. | Stem: management only. Key d trimmed: "Observe; operate only if CHL or frequent otorrhea develops". a keep: long-term ventilation tube (E33 says tubes do not change evolution). b keep: immediate cartilage tympanoplasty (valid for severe pockets, K18). c replace: "Lift the drape off the stapes and place Silastic" (added - verify). Sadé III/IV definitions move to `detailed`. | E33, K18 |
| q6 (b) | d (Gelfoam in the ET orifice) is absurd. | d replace: "Start oral antibiotics to prevent otitis" (added - verify; a plausible reflex). a keep (iatrogenic cholesteatoma reflex). c keep (stated as overkill; keep reasoning in `detailed`). Key b stays shortest. | E40 |
| q7 (c) | a (halves ~5%) and b (rim) are absurd. | Grid of four: a "Lowers graft failure but not hearing". b "Improves hearing but not graft failure". c key: "Neither graft failure nor hearing differs". d keep: "Improves both by expanding the air volume" (the air-reservoir rationale). | E53, E41 |
| q8 (a) | Key is long. Otherwise sound. | Key trimmed: "Lateralization; graft lateral to the TM remnant, medial to the malleus handle". a/b/c keep (b = blunting, the other lateral-graft complication; c = a placement swap). d keep (iatrogenic cholesteatoma is a real graft complication). | J5, E36 |
| q9 (d) | Asks two scenarios; key d is longest. a-c include absurd or reversed pairs. | Keep the two-scenario form but each option pairs one true with one false. Key d: only-hearing ear + stapes fixation with tympanosclerosis (staged). a: only-hearing ear + small central perforation (second half wrong). b: large myringosclerosis plaques + stapes fixation (plaques are removed, J5/E39). c: anterior perforation without rim + stapes fixation (overlay, not a contraindication, E39). | E40, E44 |
| q10 (recall) | Stem names "butterfly graft sizing". Bullet 3 packs two steps (5 steps, "list four"). Concept `peds-adult-com-timing` is wrong. | Stem: remove the parenthesis. Four bullets: freshen the edge; remove dense plaques; elevate anterior meatal skin lateral-to-medial; Gelfoam in the ET orifice. Butterfly graft 1 mm wider moves to `detailed`. Concepts: `tympanoplasty-technique` only. | E36, J5, E39, E45 |
| q11 (b) | Options a and d duplicate ("contralateral ear irrelevant"). Key longest. | Stem ask: most reliable predictor of closure; timing in `detailed`. Key b: "A healthy contralateral ear". a keep: "Age, with a fixed minimum age" (the age-cutoff trap). c keep: "Adenoid size at surgery" (true cause of worse outcomes in younger children, P16). d replace: "Graft material (fascia vs cartilage)" (added - verify). Timing counseling (~10 years, earlier for otorrhea or hearing loss) stays in `brief` as sentence 2. Never test a single cutoff. | P16 |
| q12 (c) | b (40%) and d are absurd. Stem has no ask. | Stem: "Does prior AOM exclude congenital cholesteatoma, and what is its proposed origin?" Key c: Prior AOM does not exclude it; persistence of Michaels structure. a keep: AOM excludes it; primary acquired. b replace: "AOM does not exclude; arises from a pars flaccida retraction pocket". d replace: "AOM excludes it; arises from Michaels structure" (a swap). 10-33 weeks to `detailed`. | E56 |
| q13 (a) | b, c, d absurd. | Options become stage-vs-approach pairs. a key: "Early protympanic: single-stage extended tympanotomy, 0-13% recurrence; advanced: staged, up to two-thirds". b: "Early and advanced both single-stage, 0-13%". c: "Early: staged CWU; advanced: single-stage". d: "Early: single-stage, up to two-thirds recurrence; advanced: staged, 0-13%" (numbers swapped). | K16, J8, E56 |
| q14 (d) | b and c near-identical. Key longest. | Key d trimmed: "Twice as often from the pars tensa, in an underdeveloped mastoid". a keep (erosion proves congenital; the misconception). b keep (adult pattern: pars flaccida, ossicles spared). c replace: "Twice as often from the pars tensa, but in a highly cellular, hyperpneumatized mastoid" (E47/E48, conflict #2, true in another source). | P16, E47/E48 |
| q15 (b) | d ("pure pressure necrosis") absurd. | d replace: "Elevated Ki-67/MIB-1, increased apoptosis, elevated MMPs" (one fact wrong). a keep (cholesterol granuloma triad). c keep (tympanosclerosis plaques). | K16 |
| q16 (c) | Compound (nerve plus routing). d near-key. | Ask nerve only. Options: key c geniculate ganglion; a vertical facial nerve (keep, another site); b chorda tympani (keep, facial recess); d replace: "Jacobson tympanic nerve" (added - verify). Routing moves to new q58. | C2 |
| q18 (b) | Compound (scutum plus intracranial). a absurd. | Ask only the CT discriminator. Key b: "Scutum erosion". a replace: "Hyperdense plaque within the TM" (that is tympanosclerosis). c replace: "Mastoid sclerosis". d replace: "Ossicular displacement without erosion". The "CT mandatory" misconception and the contrast-MRI rule now live in q45. | E43 |
| q19 (a) | Three clauses in the key. b, c, d absurd. | Stem: which sequence and appearance detect residual disease after CWU. Key a: "Non-EPI DWI (HASTE): bright (restricted diffusion)". b keep: contrast T1 with avid enhancement (granulation also enhances). c replace: "Non-EPI DWI: dark (signal void)". d keep: "Echo-planar DWI: bright" (EPI artifact trap). Clinical impact stays in q26. | K16, P16 |
| q20 (b) | d (congenital pearl) absurd. a/b/c tests two things. | Keep two-part. Key b: "Residual; under tympanic CN VII, stapes, facial recess, sinus tympani". a: "Recurrent (a new pocket); same sites" (classification wrong). c: "Residual; mastoid tip and zygomatic root" (sites wrong). d replace: "Recurrent; hypotympanum and Koerner septum". | J8 |
| q21 (d) | Compound pair. b and c are absurd. | Ask one: the flat plate lateral to the antrum. Key d: Koerner septum. a keep: Citelli angle (sinodural; true landmark). b keep: the cog (true landmark, wrong region). c replace: "Tegmen plate". The lateral canal at the second genu goes to `detailed` (E53). | J7, E53 |
| q22 (a) | Compound (incision plus Silastic). b-d absurd. | Ask the incision risk. Key a: CN VII superficial in the lower limb (no mastoid tip yet). b replace: "Greater auricular nerve" (added - verify). c replace: "Posterior auricular artery bleeding". d replace: "Mastoid emissary vein". Silastic goes to `detailed`. | J7, E53 |
| q23 (c) | b (50%) and d (zero recidivism) absurd. Key long. | Key c trimmed: "Open cavities are poorly tolerated, and cortical bone regrowth narrows the meatoplasty". a keep (hyperpneumatized mastoids, E47 conflict). b replace: "Pediatric disease is limited to the attic, so CWD is unnecessary" (contradicts P16). d replace: "CWD has higher recidivism than CWU in children" (the adult result inverted). | P16 |
| q24 (a) | Key long. c and d absurd. | Key a trimmed: "CWU with surveillance is appropriate; bilateral disease does not mandate CWD in children". b keep (adult mandate, conflict #1). c replace: "Operate the worse ear only; observe the other" (added - verify). d replace: "CWD in the worse ear, CWU in the better ear". | P16, K16, J8 |
| q25 (d) | a absurd. Key triple-feature. | Key d trimmed: "Cholesteatoma in an only-hearing ear with severe mastoid hypopneumatization". a replace: "First unilateral cholesteatoma with a well-pneumatized mastoid" (CWU candidate). b keep (atticotomy candidate). c keep (pediatric CWU). | K16, J8 |
| q26 (b) | Two claims in the key. d absurd. | Key b trimmed: "Earlier in children (about 6 months) than adults (6-18 months)". a replace: "Later in children, so the mastoid can finish pneumatizing". c keep ("negative DWI ends follow-up"). d replace: "Second-look is routine after CWD but not after CWU". Do not test an exact month. | K17, J8 |
| q28 (c) | Compound (errors plus landmarks). b, d absurd. | Ask the four errors only. Key c: narrow meatus, high facial ridge, overhanging edges, prominent mastoid tip. a keep (wide meatoplasty, amputated tip, bevel: the correct recipe reversed). b replace: "Wide meatoplasty, low ridge, obliterated cavity, short tip". d replace: "Narrow meatus, low ridge, no overhangs, prominent tip". Facial nerve landmarks (cochleariform process, digastric ridge) go to `detailed`. | E54 |
| q29 (d) | Shaky: "signature complication" plus a material. | Stem: "In modified Bondy, which material is avoided medial to the malleus head and incus body?" Key d: bone paste (fixation risk). a keep: cartilage (the correct material). b keep: Silastic. c replace: fascia. SNHL from acoustic trauma goes to `detailed`. | E55 |
| q30 (b) | Four-way grab-bag. | One ask: effect of mastoid/attic obliteration on 5-year revision in children. Key b: lowers it (15-20% to 2-3%). a: no change. c: raises it. d replace: "Lowers it, but only in CWU". Gantz, scutal cartilage, atticotomy and retrograde go to `detailed`. | P16, K16, J8 |
| q31 (a) | Three claims in the key. Options b, c absurd. | Stem: "3-mm distal incus erosion, intact mobile stapes superstructure; which graft is preferred?" Key a: autologous incus. b: bone cement (gap exceeds 1-2 mm). c: TORP. d: fascia myringostapediopexy (P16). Cartilage extrusion fact moves to q55. | E51, K17 |
| q32 (c) | Two topics. a, b, d absurd. | Ask percutaneous BCDs in children. Key c: 44% revision and 8% fracture. a: "Fewer complications than in adults". b: "Almost never need revision". d: "Overgrowth is managed awake in clinic without revision". | P16 |
| q33 (recall) | Grab-bag of three unrelated asks. Rinne figures have no tag in the brief. | Keep Rinne thresholds plus one point: the 0.25-mm prosthesis shortening (K17). Move laser stapes superstructure to `detailed`. Label Rinne thresholds "added - verify" (untagged in brief §3.5). | K17, J8 |
| q34 (b) | Compound (adult Bezold, infant route, 9:1 ratio). | Ask one: infant postauricular abscess route. Key b: open cribriform channels. a: tympanomastoid suture. c: squamosal bone erosion. d: lateral sinus thrombosis. 9:1 ratio goes to `detailed`. Bezold goes to new q56. | K15 |
| q35 (d) | Compound (implant plus Gradenigo). a-c absurd. | Ask one: cochlear implant plus subperiosteal abscess. Key d: I&D, tube, IV antibiotics. a: explant plus CWD. b: oral antibiotics alone. c: I&D alone. Gradenigo goes to new q57. | P16 |
| q36 (a) | Compound (injury site plus erosion site). | Ask the iatrogenic site. Key a: second genu (cutting-burr swipe). b: stylomastoid foramen. c: geniculate ganglion. d: labyrinthine segment. Erosion site to `detailed`. | J7, J8 |
| q38 (c) | Key has 3 claims. a absurd. | Key c trimmed: "CT misses many fistulae, so presume one; 90% are lateral canal". a replace: "High-resolution CT is sensitive enough that a normal read excludes a fistula". b keep (inverse of the pneumatization link). d keep (posterior canal 90%). | K15, J8 |
| q39 (b) | Compound (matrix plus precaution). d absurd. | Ask matrix handling only. Key b: "CWD: leave matrix on the fistula; CWU: remove it, second-look at 6 months". a keep (swapped). c replace: "Remove it in both". d replace: "Leave it in both". Ototoxic-drops precaution stays in q49. | E52, J8 |
| q40 (d) | Compound (imaging plus hematology). a-c absurd. | Ask the imaging confirmation. Key d: empty delta sign on contrast CT. a: ring-enhancing lesion (abscess). b: non-enlarged ventricles with normal CSF (hydrocephalus). c replace: "Scutum erosion on noncontrast CT". Hematology moves to q51. | K15 |
| q42 (c) | Compound. d absurd. | Key c trimmed: "Otitic hydrocephalus; worsening vision triggers optic nerve decompression". a keep (Gradenigo; CN VI). b replace: "Otitic hydrocephalus; any papilledema triggers immediate decompression". d replace: "Cerebellar abscess; urgent drainage". | K16 |
| q43 (a) | Compound. c, d absurd. | Ask subdural empyema only. Key a: "MRI preferred; LP contraindicated". b keep (early LP before imaging). c replace: "Noncontrast CT alone suffices". d replace: "Low mortality, so IV antibiotics alone". Abscess mortality goes to `detailed`. | K16, E52 |

Clean (no stem or option change): q3, q17, q27, q37, q41. Recall items with no problem found.

## 3. New appended items (ids q56-q58)

| id | one ask | key and distractors | tag |
|---|---|---|---|
| q56 (a) | Adult tender neck swelling deep to SCM, chronic ear disease: which abscess? | Key a: Bezold abscess (medial mastoid tip cortex, medial to SCM). b: Citelli abscess. c: postauricular subperiosteal abscess. d: parapharyngeal abscess. Concepts: `mastoiditis-apicitis`. | K15 |
| q57 (c) | Chronic otorrhea, retrobulbar pain, ipsilateral lateral gaze palsy. | Key c: petrous apicitis (Gradenigo). a: otitic hydrocephalus (CN VI too). b: lateral sinus thrombosis. d: cavernous sinus thrombosis (added - verify). Anterior apex 10% pneumatized goes to `detailed`. | K15, C2 |
| q58 (d) | Posterior epitympanic vs posterior mesotympanic cholesteatoma: which routing? | Key d: epitympanic lateral to the ossicles, mesotympanic medial. a: both lateral. b: both medial. c: epitympanic medial, mesotympanic lateral. | J8 |

## 4. Source-conflict ref (finding 6)

- `js/oksat/guides/cholesteatoma/surgery.js`, section `staging-surveillance`, `ref` array: the sk.oto title "Second-look surgery or non-EPI DWI MRI is indicated twelve to eighteen months after canal wall up mastoidectomy" fixes a single adult interval, against the guide's "range, earlier in children" (K17: 6 months children, 6-18 adults; conflict #6).
- Plan A (preferred): swap it out of the `ref` array for another sk.oto title. The executor searches the sk.oto titles (`Otology/...`) for a second-look/DWI card whose title states no interval; if none exists, drop the ref.
- Plan B (fallback): keep the ref and add one sentence to the Source-conflict `call` in that section: "The sk.oto card gives one adult interval; teach the range."
- Run `check-data` after the change, since ref titles may be validated.

## 5. What the executor (Sonnet) touches

- `js/oksat/modules/cholesteatoma.js`: all edits above; append q56-q58; ids retained for q1-q55.
- `js/oksat/manifest.js`: module `count` 55 to 58.
- `js/oksat/guides/cholesteatoma/surgery.js`: the `ref` swap (section 3.3, §4 above).
- `js/oksat/guides/cholesteatoma/complications.js`: `practice` refs for 4.1 (add `cholesteatoma:q56`, `q57`); section 4.3/4.4 refs keep q38-q43.
- `js/oksat/guides/cholesteatoma/cholesteatoma-dx.js`: `practice` refs for 2.3 (add `cholesteatoma:q58`).
- Nothing else. `*.html` stamps: run `node tools/stamp-assets.mjs` only if an asset file changed.

## 6. Verify (from repo root)

```
node tools/check-data.mjs
node tools/lint-oksat.mjs cholesteatoma
node tools/lint-oksat-guide.mjs cholesteatoma
node tools/test-oksat-learn.mjs
node tools/smoke-pages.mjs --page 'oksat-study.html?m=cholesteatoma'
```

Also: confirm no option is longer than the key (script check), no stem contains "same paired" or "Patient A/B", and answer letters stay under 40% (lint-oksat).

## 7. Open points for the owner

- In-place id reuse resets study history for changed items. Fine while `draft: true`; confirm.
- Cases are now single-patient. The pediatric-vs-adult axis lives in the naive wrong answers (q46 c, q48 a, q52 a, q54 a).
- Brief claims are largely exhausted by q1-q43. New case questions therefore test changed findings or decisions, not new facts; q48 (CWD in a child) overlaps q24. The executor flags any remaining overlap in `detailed` as "Cross-check".
- Untagged or outside-the-brief material: q33 Rinne figures, q52 non-implant standard care (§4.1 untagged claim), distractors marked "added - verify" (q5 c, q6 d, q11 d, q16 d, q22 b, q24 c, q51 d, q57 d).
