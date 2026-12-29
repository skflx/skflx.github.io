# Congenital hearing loss: source audit

Audit date 2026-12-28, for the quiz on 2027-01-04. Scope: guide `congenital-hearing-loss` (start and 5 chapters), module `pediatrics` (73 items), 3 borrowed items, 9 figures and the 3 redrawn in PR #478. No content file was changed. Nothing here marks content verified: every clinical decision below is the owner's.

How to read the depth column: **full** = the passage was opened in the full text; **abstract** = only the abstract was read, which is not full verification; **excerpt** = only a search-engine excerpt or third-party summary was seen, which is weaker still.

## 1. Verdict

**Safe to run after the section 2 fixes.** 182 rows were checked: 120 supported, 48 partly supported, 8 contradicted, 5 outdated, 1 not found in the sources read. 159 of the 182 rows were checked directly against Cummings Pediatric Otolaryngology.

| | Rows | Supported | Partly | Contradicted | Outdated | Not found |
|---|---|---|---|---|---|---|
| Guide (start, 5 summaries, 23 sections, split by claim) | 94 | 63 | 24 | 4 | 2 | 1 |
| Module items | 73 | 51 | 16 | 4 | 2 | 0 |
| Borrowed items | 3 | 2 | 1 | 0 | 0 | 0 |
| Figures (9, plus 3 from PR #478) | 12 | 4 | 7 | 0 | 1 | 0 |

A row marked contradicted has at least one sentence that its source contradicts. In every such module item the key itself still stands.

The unit is mostly faithful to Cummings Pediatric Otolaryngology (2021). Its weak points are (a) congenital CMV, where the field moved after 2021 and the unit moved only part of the way, (b) a few numbers whose denominator or population was lost, and (c) device labelling. No keyed answer was found to be plainly wrong. Two items have a problem that a careful resident can argue: **q30** (Usher is a defensible distractor) and **q71** (the keyed age is later than the unit's own labelling facts). **q73** describes a score that its own findings make impossible.

Source priority used: Cummings Pediatric first, then the other sources the unit names, then newer guidelines and trials. Where a newer source differs from Cummings Pediatric, both are shown with dates.

**Status (2026-12-28):** the owner approved every change below, with the unit's current position kept for each conflict in section 3 unless the text now names both sides. All were applied in PR #509; the "Now" and "Unit now" text describes the unit before that. q2 was deleted. The potassium-recycling claim now cites Kikuchi 2000 (PMID 11810458, abstract). The owner vetted the unit on 2026-12-28. Still open: `partition-types.svg` labels the empty labyrinth Michel aplasia, and the AAP 2026 key action statements were read only as an abstract.

## 2. Fix before the quiz

Every textbook passage, full-text paper and abstract below was opened a second time before this section was closed, except where an entry says excerpt or unconfirmed. "Now" is the text in the file; "Proposed" is replacement text for the owner to accept, change or reject.

### 2.1 "No randomized trial has reported" is no longer true

- **Where:** guide 2.3 (`cmv.js`, "Practice changed" box); module q48.
- **Now (2.3):** `No randomized trial has reported, and neutropenia is real, so it is offered, not standard.`
- **Now (q48):** `No randomized trial has reported yet, and neutropenia is the main toxicity, which is why it is offered rather than standard`
- **Source:** According to PubMed, Kimberlin et al., J Pediatr 2024;268:113934 ([DOI](https://doi.org/10.1016/j.jpeds.2024.113934)); accepted manuscript read in full. Randomized, double-blind, placebo-controlled, 35 children with cCMV and SNHL, age 1 month to 3 years (mean about 18 months), 6 weeks of valganciclovir. Ears without worsening at 6 months: 76.9% treated, 96.4% placebo (P = .09). The authors list small size, a mixed sample (about three quarters symptomatic at birth), short treatment and short follow-up as limits. The trial does not test a start in the first weeks of life for isolated loss. The European consensus (2024) also cites it. No published result of the ValEAR trial was found.
- **Proposed (2.3):** `One small randomized trial (35 children, started at 1 month to 3 years of age) found no hearing benefit from 6 weeks of treatment. No randomized trial of an early start for isolated loss was found, and neutropenia is real, so it is offered, not standard.` with a new source tag for Kimberlin 2024.
- **Proposed (q48):** `One small randomized trial, started at 1 month to 3 years of age, found no hearing benefit; no randomized trial of an early start for isolated loss was found. Neutropenia is the main toxicity. That is why treatment is offered rather than standard`

### 2.2 The European consensus is misquoted

- **Where:** guide 2.3 (both boxes); q18 "Discrepancy"; q48 "detailed"; the claim table row for ECCI24.
- **Now (2.3):** `The European consensus (2024) treats isolated hearing loss for 6 months.` and `The European consensus also says before 1 month, and allows 1 to 3 months case by case.`
- **Now (q48):** `The European consensus goes further and treats isolated hearing loss for 6 months, as a weak recommendation`
- **Now (q18):** `The European consensus (2024) still says start before 1 month, and allows a start at 1 to 3 months case by case`
- **Source:** According to PubMed, Leruez-Ville et al., Lancet Reg Health Eur 2024;40:100892 ([DOI](https://doi.org/10.1016/j.lanepe.2024.100892)), full text, neonatal treatment section and its recommendation table. It recommends treating isolated SNHL (grade C) but the main text gives **no duration** for that group; 6 months is stated for infants with significant symptoms. On timing: start as soon as possible and before 1 month (grade A); a start at 1 to 3 months may still help, and **case by case applies after 3 months** (both grade C). The supplement was not reachable. A published corrigendum ([DOI](https://doi.org/10.1016/j.lanepe.2024.100974)) changes only the title.
- **Proposed (2.3, first box):** `The European consensus (2024) recommends treating isolated hearing loss (weak recommendation) and gives no duration for it in the main text.`
- **Proposed (2.3, second box):** `The European consensus also says before 1 month; it says a start at 1 to 3 months may still help, and leaves later starts to case-by-case decisions.`
- **Proposed (q48):** `The European consensus goes further and recommends treating isolated hearing loss, as a weak recommendation; its main text gives no duration for this group`
- **Proposed (q18):** `The European consensus (2024) still says start before 1 month; it says a start at 1 to 3 months may help and leaves later starts case by case`

### 2.3 "Must start within the first month" is stated as an absolute

- **Where:** q38 pearl, q18, q68, guide 2.3 and its check c1, `cmv` tldr, `cmv-clock.svg`.
- **Now (q38 pearl):** `valganciclovir must start within the first month`
- **Sources:** For the first month: Cummings Pediatric ch. 12 p. 171 (2021); Miller and Kim notes; Kimberlin 2015 (enrolled at 30 days or younger), According to PubMed N Engl J Med 2015 ([DOI](https://doi.org/10.1056/NEJMoa1404599)), full text. For a wider window: the European consensus (2024) as in 2.2; Chung 2024 (start before 13 weeks, abstract, [DOI](https://doi.org/10.1016/j.jpeds.2024.113945)); and the discussion in Kimberlin 2024, whose authors suggest the window may reach the first 3 months.
- **AAP 2026** ([DOI](https://doi.org/10.1542/peds.2026-078595)): an earlier search excerpt of a guideline summary said treatment for moderate-to-severe disease starts within 13 weeks and lasts 6 months. The full text returned an access error, and a second search on the audit date did not show the 13-week figure again. **Treat this as unconfirmed: someone with journal access must read the key action statements before the quiz.**
- The keyed answer of q18 (6 months, first month) is still the best of its four options.
- **Proposed (q38 pearl):** `Do not wait for the 3-month ABR: valganciclovir should start as early as possible, and the trial that showed benefit started it within the first month`
- **Proposed (2.3 conflict box, added sentence):** `Newer sources accept a later start, up to about 3 months, on weaker evidence.` If the AAP text confirms 13 weeks, name it here. Which window is keyed is an owner decision (section 3).

### 2.4 Dried blood spot sensitivity of 34% is a 2010 figure

- **Where:** guide 2.2 step 3 and check c2; q17 (detailed and "Correction"); `cmv-clock.svg`.
- **Now (2.2):** `sensitivity only 34%, specificity 99.9%, so a positive is diagnostic and a negative does not exclude`
- **Now (q17):** `whose sensitivity is only 34% (specificity 99.9%)` and `Correction: an earlier version gave the blood spot a 70–80% sensitivity; Cummings gives 34%.`
- **Sources:** Cummings Pediatric ch. 12 p. 169 does say 34%. According to PubMed it traces to Boppana 2010, JAMA ([DOI](https://doi.org/10.1001/jama.2010.423)): 11 of 32 infected infants, 34.4%, CI 18.6 to 53.2. Newer assays: Dollard 2021, JAMA Pediatr ([DOI](https://doi.org/10.1001/jamapediatrics.2020.5441)), 56 infected infants, 73.2% and 76.8% in two laboratories, 85.7% combined, specificity 100% (abstract). Kfoury 2026 ([DOI](https://doi.org/10.1001/jamaoto.2026.1767)), 86.3% (69 of 80), but in infants already found by expanded targeted testing, so not a population estimate (abstract). The European consensus cites a pooled 84.4%. One Chinese cohort reported 39.3% (excerpt), so assays still vary.
- The teaching message (positive proves it, negative does not exclude it) still holds. The version that q17 "corrected" was nearer the current data.
- **Proposed (2.2):** `sensitivity depends on the assay (34% in the 2010 study that Cummings cites, about 73 to 86% with newer methods), specificity over 99%, so a positive is diagnostic and a negative does not exclude`
- **Proposed (2.2 c2):** `Dried blood spot PCR: a positive proves it; a negative does not exclude it.`
- **Proposed (q17):** same sentence as 2.2, and delete the "Correction" line.
- **Proposed (figure):** replace `sensitivity 34%)` with `negative does not exclude)`.

### 2.5 "22 to 30% of children who passed" has the wrong denominator

- **Where:** `detect` tldr; guide 1.2; q42 detailed.
- **Now (1.2):** `Up to **22 to 30%** of children who passed the newborn screen are later diagnosed with hearing loss`
- **Now (tldr):** `Up to 22–30% of children who pass are diagnosed later`
- **Source:** Cummings Pediatric ch. 12 p. 166 is worded the same way, so the unit copied faithfully; the primary studies it cites measured the reverse. According to PubMed, Johnson 2005 ([DOI](https://doi.org/10.1542/peds.2004-1688)) and Weichbold 2006 ([DOI](https://doi.org/10.1542/peds.2005-1455); 23 of 105) estimate the share of **children with permanent hearing loss who had passed** the screen, or passed its second stage (22 to 25%; abstracts). As written, more than 1 in 5 passing newborns would be deaf, against a prevalence of 1 to 3 per 1000.
- **Proposed (1.2):** `About **22 to 30%** of children found to have permanent hearing loss had passed the newborn screen`
- **Proposed (tldr):** `About 22–30% of children with permanent hearing loss had passed the screen`
- **Proposed (q42):** `About 22 to 30% of children found to have permanent hearing loss had passed the newborn screen, from equipment, technique, mild loss and delayed onset`

### 2.6 q73: the score cannot be 5

- **Where:** q73 stem.
- **Now:** `Jahrsdoerfer 5, normal inner ear`
- **Source:** Cummings Pediatric ch. 19 p. 261 and Table 19.1. Points lost: absent stapes 2, no incus-stapes connection 1, poorly aerated middle ear 1, aberrant facial nerve 1, abnormal auricle 1. That leaves 4 at most. The same page says to abort if no stapes or oval window can be identified, which strengthens the key (d).
- **Proposed:** `Jahrsdoerfer 4 at best, normal inner ear`

### 2.7 q71: the keyed age is later than the label

- **Where:** q71 brief and choice a.
- **Now (brief):** `Implant from 9 or 12 months; implantation before 12 months gives language close to hearing peers; bilateral access is better.`
- **Now (choice a):** `Implant at 9–12 months, aiming for bilateral access with a short interval`
- **Source:** FDA summary for the MED-EL supplement P000025/S134 (approved November 2025, [FDA](https://www.accessdata.fda.gov/cdrh_docs/pdf/P000025S134B.pdf)), opened: ages 7 months to 17 years 11 months; the youngest group needs a three-frequency average of 90 dB HL or worse. The infant is 8 months old with profound loss, and the item's own explanation and guide 5.5 say 7 months. Cummings Pediatric ch. 17 p. 236 (2021) gives 9 or 12.
- **Proposed (choice a):** `Implant before 12 months, aiming for bilateral access with a short interval`
- **Proposed (brief):** `Implant before 12 months (labelled from 7 months for one manufacturer, 9 for another); language comes close to hearing peers, and bilateral access is better.`

### 2.8 Single-sided deafness: no longer one manufacturer

- **Where:** guide 5.5 table.
- **Now:** `FDA approved for one manufacturer from age 5`
- **Source:** Cummings Pediatric ch. 17 p. 238 (2021) says one. FDA records since: MED-EL P000025/S104, July 2019 (excerpt of the FDA record); Cochlear P970051/S205, January 2022, age 5 and up ([FDA page](https://www.fda.gov/medical-devices/recently-approved-devices/nucleus-24-cochlear-implant-system-p970051s205), opened); Advanced Bionics P960058/S167, July 2026, age 5 to 17 criteria included ([FDA record](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfPMA/pma.cfm?id=P960058S167), excerpt only, seen in two searches).
- **Proposed:** `FDA approved from age 5; more than one manufacturer now has this label (Cummings 2021 lists one)`

### 2.9 q30 and "Pendred is the commonest syndromic SNHL"

- **Where:** q30; guide 3.4 trap; guide 4.5.
- **Now (q30 stem):** `The most common syndromic form of SNHL is:` with distractor `Usher syndrome`.
- **Sources:** For Pendred: Cummings Review ch. 6 p. 118. Not in Cummings Pediatric: ch. 14 p. 202 supports only the commonest syndrome **found with EVA**. Against: a GeneReviews overview table (excerpt only) puts Usher first and Pendred second among recessive syndromic causes. Kirtane ch. 10 gives Pendred 4 to 10% of syndromal deafness and Usher 3 to 6% of deaf children, on different denominators. A resident who picks Usher has a source.
- **Proposed (q30 stem):** `The syndrome most often found with an enlarged vestibular aqueduct is:` The key (c) is unchanged, it now rests on Cummings Pediatric, and no distractor is defensible. If the owner prefers the original question: `According to Cummings Review, the most common syndromic form of SNHL is:`
- **Proposed (3.4, 4.5):** `Pendred is often taught as the commonest syndromic SNHL (Cummings Review); some sources rank Usher first.`

### 2.10 q54: Usher II is not "steady"

- **Where:** q54 pearl.
- **Now:** `II = moderate and steady (most common)`
- **Source:** Cummings Review ch. 6 p. 119: type II is moderate, often progressive, down-sloping, with normal vestibular function.
- **Proposed:** `II = moderate, down-sloping, normal balance (most common)`

### 2.11 Jahrsdoerfer stapes point

- **Where:** q11 (stem, brief); guide 5.3 table; `atresia-timeline.svg`.
- **Now (5.3):** `Stapes present`
- **Sources:** Cummings Pediatric ch. 19 p. 261 and Cummings Review ch. 6 p. 140: 2 for a normal stapes, 1 if present but abnormal, 0 if absent. Kirtane ch. 12 Table 12.1 (2013) uses the unit's shorter wording, so the unit is not alone, but the two Cummings books are more specific.
- **Proposed (5.3):** `Stapes: normal (1 if present but abnormal, 0 if absent)` with points `2`
- **Proposed (q11 stem):** `In the Jahrsdoerfer scale for atresiaplasty candidacy, a normal stapes is worth how many points?`
- **Proposed (q11 brief):** `Normal stapes = 2 points (1 if present but abnormal), the only 2-point item; 8 other items score 1 each, for 10.`

### 2.12 SLC26A4 allele shares apply to one population

- **Where:** guide 4.5 table; `malformations` tldr. (q63 already gives the population.)
- **Now (tldr):** `SLC26A4: M2 25%, M1 25%, M0 50%; sibling risk 1 in 4 unless M0.`
- **Source:** Cummings Pediatric ch. 14 p. 203: these shares are for North American white patients; in East Asian series M2 is 67 to 90% and M1 8 to 21%.
- **Proposed (tldr):** `SLC26A4 in North American white patients: M2 25%, M1 25%, M0 50% (East Asia: mostly M2); sibling risk 1 in 4 unless M0.` Use the same qualifier as a line under the table in 4.5.

### 2.13 OTOF gene therapy: add the larger number and two label limits

- **Where:** guide 5.6; q40.
- **Now (5.6):** `in early trials 75% of evaluable children met the 24-week hearing endpoint`
- **Sources:** 75% is 9 of 12 children (CI 43 to 95), According to PubMed Valayannopoulos et al., N Engl J Med ([DOI](https://doi.org/10.1056/NEJMoa2400521)), abstract. [FDA press release](https://www.fda.gov/news-events/press-announcements/fda-approves-first-ever-gene-therapy-treatment-genetic-hearing-loss-under-national-priority-voucher) and approval letter of April 23, 2026 (opened): 80% of 20 evaluable participants; label requires preserved outer hair cell function and **no previous cochlear implant in that ear**. Uncontrolled data. The implant limit matters clinically because an implant in an ear closes that option.
- **Proposed (5.6):** `in the published trial 9 of 12 children (75%) met the 24-week hearing endpoint, and 80% of 20 did in the FDA review. The label needs working outer hair cells and no earlier implant in that ear`

### 2.14 Garbled sentence

- **Where:** guide 5.5, first paragraph.
- **Now:** `Candidacy is candidacy is limited benefit from a hearing aid trial`
- **Proposed:** `Candidacy is limited benefit from a hearing aid trial`

## 3. Conflicts for the owner

No recommendation is made. CP = Cummings Pediatric Otolaryngology (2021).

| # | Question | Position A | Position B | Unit now |
|---|---|---|---|---|
| C1 | Latest start for valganciclovir | First month: CP ch. 12 p. 171 (2021); Miller and Kim; Kimberlin 2015 | Up to about 3 months on weaker evidence: ECCI 2024; Chung 2024; Kimberlin 2024 discussion. AAP 2026: 13 weeks, unconfirmed excerpt | First month |
| C2 | Treat isolated SNHL? | No, pending a trial: CP p. 171 (2021) | May be offered, 6 weeks: AAP 2026 (abstract and summaries). Recommended, grade C: ECCI 2024. German AWMF guideline 2025 allows it in the first 30 days ([DOI](https://doi.org/10.1007/s00106-026-01809-2), abstract) | AAP 2026 |
| C3 | Names for the groups | Symptomatic / asymptomatic: CP, Miller and Kim | cCMV disease / infection / isolated SNHL: AAP 2026 (abstract uses these terms) | Older terms |
| C4 | Hearing checks in cCMV | 3 to 6 monthly, then 6-monthly to 3 y, yearly to 6 y: Miller and Kim (AAA schedule) | Yearly to age 3: JCIH 2019. To at least 5 y: ECCI 2024 | Miller and Kim |
| C5 | Saliva after a feed | At least 90 minutes: CP p. 169 | More than 1 hour: [CDC laboratory page](https://www.cdc.gov/cytomegalovirus/php/laboratories/index.html), April 2024 | 90 minutes |
| C6 | Hearing loss in cCMV | Up to 75% symptomatic, 10 to 15% asymptomatic: CP p. 169 | About 1 in 3 and 1 in 10: Goderis 2014 systematic review ([DOI](https://doi.org/10.1542/peds.2014-1173), abstract) | CP |
| C7 | Jahrsdoerfer cutoff | 7 or more favourable: CP Table 19.1; 89% v 45% outcome split at 7, CP p. 267 | 6 or more is a possible candidate: CP p. 261 text; Cummings Review p. 140. Kirtane ch. 12: 8 good, 7 fair, 6 marginal, 5 poor | 7 or more |
| C8 | Age for atresiaplasty | 6 to 10 y: CP ch. 19 key points; 6 or 7 y: Kirtane ch. 12 | Possible after 4 y in some children, timing debated: CP p. 261 | "Not before 6" (tldr is absolute) |
| C9 | EVA cutoff | Midpoint 1.0 mm or more, or operculum 2.0 mm or more; classic over 1.5 mm: CP ch. 14 p. 201 | Over 2 mm: CP ch. 13 p. 185. Midpoint over 1 and operculum over 2: Cummings Review p. 115 | CP ch. 14 |
| C10 | First imaging study | MRI: CP ch. 12 p. 172; Cummings Review p. 117; JCIH 2019 notes MRI is usually enough before an implant | CT still first in many centres: CP ch. 13 p. 193; Kirtane ch. 10 (2013) | MRI ("now first"); q35 keys it without naming the CP ch. 13 view |
| C11 | Steroids after a sudden drop in EVA | Possibly helpful, limited data: CP ch. 13 pp. 186, 193 | No proven benefit: CP ch. 14 p. 204 | Says nothing proven; steroids not named |
| C12 | Cochlear nerve deficiency and implants | Not an absolute contraindication: CP ch. 17 p. 238 | The MED-EL label lists a non-functional auditory nerve as a contraindication (FDA, 2025) | CP; q66 does not mention the label |
| C13 | Commonest syndromic SNHL | Pendred: Cummings Review p. 118 | Usher: GeneReviews table (excerpt) | Pendred |
| C14 | M1 EVA phenotype | Variable (guide 4.5, no source for the word) | Moderate loss, unilateral or bilateral, normal thyroid iodine handling: CP ch. 14 Table 14.1. The same table lists M0 as severe to profound, while the text says M2 is worse than both | Variable |
| C15 | Oregon HB 2685 | As introduced: Miller and Kim | As enacted: Oregon Health Authority page (2026), opened | Enacted law |

**Figures, for the owner's eye only.** This audit checked labels, numbers and stated facts, not anatomy. In PR #478 the owner still has to judge: hillock positions and the ossicle shapes in `arch-map`; the cochlear sections, canal openings and otic capsule shading in `partition-types`; the position of midpoint, operculum and the new orientation labels in `eva-third-window`.

## 4. Weak or missing support

- **Kimberlin 2015 is described too strongly** (2.3, q18, q68: "gave better hearing"). Full text: the primary endpoint (best ear, 6 months) was not significant (P = .41). Total-ear hearing favoured 6 months at 12 months (73 v 57%, P = .01) and 24 months (77 v 64%, P = .04), without an untreated arm. The authors call the benefit modest. Neutropenia was 19% in the first 6 weeks, then 21% v 27% on placebo. Suggested wording: "modestly better hearing at 12 and 24 months and better development than 6 weeks".
- **Isolated SNHL counted as symptomatic** in that trial (hearing loss was treated as CNS disease), so the symptomatic / isolated line was drawn later than the evidence.
- **Chung 2024** (2.3, q48): 37 infants, 25 treated and 12 not, parents chose. The unit says "nonrandomized" but not how small. Abstract only.
- **Effusion with 11% SNHL** (1.2, q10, tldr, `screen-to-workup`): one study, 76 referred infants, about 5 of 49 (Boone 2005, [DOI](https://doi.org/10.1016/j.ijporl.2004.11.006), abstract). CP p. 169 also cites a study with 0 of 64, which the unit omits.
- **"Tubes earlier in high-risk infants"** (1.2): CP p. 169 says these infants also get tubes; "earlier" is not stated.
- **24% after OAE fail, AABR pass** (1.2, q42): Levit 2015 ([DOI](https://doi.org/10.1542/peds.2014-3784), abstract), 22 of 90, one hospital, includes persistent as well as permanent loss. Johnson 2005 found about 2% (21 of 973). Present it as one study.
- **Referral rates** (1.1): one study. CP Table 12.1 gives OAE 5.8 to 33% and AABR 0.8 to 4%.
- **Risk list** (1.2): ventilation and loop diuretics come from the 2007 list. JCIH 2019 Table 1 lists aminoglycosides over 5 days, exchange transfusion and hypoxic-ischaemic encephalopathy, and sends caregiver concern for immediate referral, which the unit does not say. "By 3 months" for CMV, ECMO and meningitis means 3 months **after the event**.
- **Universal CMV screening cost** (2.4, q51): the 5-fold and 28-fold figures are one side of a model. According to PubMed, Gantt 2016 ([DOI](https://doi.org/10.1001/jamapediatrics.2016.2016), abstract) found both strategies cost-effective and larger net savings with universal screening.
- **GJB2 "good implant outcomes" and "normal imaging"** (3.1, genetic tldr, q39 key): not found in Kirtane ch. 10 or CP ch. 17. The rest of q39's key (usually stable) is supported.
- **"GJB2 first"** (1.4 c1, 3.1 c1, `screen-to-workup`): not checked against the 2022 ACMG hearing loss resource ([DOI](https://doi.org/10.1016/j.gim.2022.03.018)), which was reachable only as an abstract.
- **Nadaraja 2013** (5.4, q12, q73): pooled uncontrolled series with small device numbers. "Do not decay with time" for devices (q73, `atresia-timeline`) is not in the abstract, which says only that atresiaplasty results declined. CP ch. 19 reports 64% stable at a mean 4.4 years.
- **Stenosis** (5.2 c1, q15): the "50% by age 20 under 4 mm" figure may include children lost to follow-up (CP p. 269). The same page says a canal of 2.5 mm or more with 6-monthly care will probably be outgrown, and that risk is much greater at 2 mm or less. q15's child has a 3 mm canal. "Needs CT regardless" is stronger than CP p. 261.
- **Pneumococcus 71%** (4.3): a review of 24 reported cases (CP p. 191).
- **Language "comparable to hearing peers"** (5.5, q66, q71): observational studies (CP p. 237).
- **Deaf toddler walking at 20 months = Usher I** (3.3 c1; q31): CP ch. 20 p. 278 notes late walking in most children with cCMV, so cCMV is a fair second answer to the open question in 3.3. q31 offers only Usher types and is safe.
- **Hillock 3 = helix** (q2, `arch-map`): the numbering was not found in Cummings Review or CP ch. 18, and CP p. 249 gives the first arch less of the ear. The item says it is contested. Consider dropping the MCQ rather than testing it.
- **Verloes criteria** (q29): the item itself says it has no source.
- **Alport** (q33, 3.2): "the rest autosomal recessive" leaves out dominant forms, listed in Kirtane ch. 10 and Cummings Review p. 118. **Treacher Collins** (3.4, q27): Kirtane gives TCOF1 in about 60%, so other genes exist.
- **PPSV23 not immunogenic under 2** (q67): no citation given.
- **Vaccines at least 2 weeks before surgery** (5.5, q67): on the CDC page, not in the unit.
- **Bonebridge and Medpor ages**: Medpor 3 to 5 years agrees with CP ch. 18; Bonebridge labelling was not checked.

## 5. Citation errors

| Where | Problem | Correct locator |
|---|---|---|
| `pediatrics.js` sources, OTOF26; `start.js` "review" | Title is wrong and the article is a commentary | Selvasingh and Shinn, "Restoration, Not Bypass: Otoferlin Gene Therapy and a New Era in Hearing Loss Treatment", 2026 ([DOI](https://doi.org/10.1002/ohn.70347)) |
| ECCI24, title | The published corrigendum renames the group | "European congenital cytomegalovirus initiative" ([DOI](https://doi.org/10.1016/j.lanepe.2024.100974)) |
| FDA26 | A better primary source exists | FDA press release and approval letter, April 23, 2026 |
| q14 [CP16] | Definition and anterosuperior site not found in CP ch. 16 | Sanna, Color Atlas of Endo-Otoscopy ch. 9, which supports the definition and classic site but found more posterior lesions in its own series |
| 3.2 pearl, q25: beta-blockers [K10] | Not in Kirtane | Cummings Review p. 119 |
| 2.2, q38, q47, `cmv-clock`: 90 minutes [MK · CP12] | Not in Miller and Kim | CP p. 169 only |
| 2.4, q51: Connecticut, July 2025 [MK] | Notes give no date | A state law tracker (excerpt only) |
| 2.3, q18: 6-month course and neutropenia [MK] | Notes support only the first-month start | CP p. 171 |
| 4.2, q59: 75 dB mean [CP13 p. 181] | Wrong page | CP p. 182 (41 ears) |
| 4.2, q22: IP-III X-linked, IP-I gusher risk [CP13 p. 182] | Not on that page | X-linked gusher: CP p. 191. IP-I gusher risk: not found |
| 4.4, q62: 51/28/21% and 40% profound [CP13 p. 182] | Wrong page | CP p. 186 |
| 4.2, q58, `partition-types`: capsule sign for Michel aplasia [CP13 p. 180] | The passage describes cochlear aplasia v ossification | Same page, but reword to "aplasia", or cite another source for Michel |
| q28: Waardenburg canal data [CP13 Table 13.2] | In the text, not the table | CP p. 188 |
| q37: air-conduction aids need a canal [CP19 p. 270] | Not stated there | CP p. 259 covers aids and the auricle |
| 3.1, q21: potassium recycling [K10] | Kirtane says small-molecule exchange | Not found in the sources read |
| 3.3: Usher II "later" [K10] | Not found in Kirtane | Cummings Review p. 119 (first or second decade) |
| 3.3: forelock and heterochromia [K10] | Better source | Cummings Review p. 118 |
| q67 "Previous practice" | Order and timing differ slightly | CP p. 240: start PCV13 before the implant, complete after, then PPSV23 |

All DOIs and PMIDs cited by the unit resolved to the stated authors, year and journal, except the OTOF26 title.

## 6. Internal inconsistencies

1. Implant age: q71 (9 to 12 months) v 5.5, tldr and q66 (7 months).
2. Usher II: q54 "steady" v Cummings Review p. 119; guide 3.3 is silent on progression.
3. SLC26A4 shares: 4.5 and tldr without population v q63 with it.
4. q73: findings v stated score.
5. IP-III modiolus: guide 4.2 says deficient modiolus with partial septation; borrowed `iac-anatomy:q135` and `partition-types` say absent modiolus with septa preserved.
6. `start.js` says three original figures; the guide has nine.
7. `start.js` says Dr. Kim's notes are keyed on conflict; 2.4 keys the enacted law over the notes. This is explained in place and is fair.
8. 2.4 "28-fold" and q51 agree with each other, but neither mentions the model's favourable result for universal screening.

Checked and fine: choice letters are referenced in q14, q21, q28, q48 and q68, and the viewer does not shuffle choices.

## 7. Claim table

**CP checked** = checked directly against Cummings Pediatric Otolaryngology, with chapter and page; a dash means that book does not carry the claim or was not the source. MK = Miller and Kim notes. CR = Cummings Review ch. 6. K10, K12 = Kirtane ch. 10, 12. "See 2.x" points to section 2. Status words: supported, partly, contradicted, outdated, not found, not reachable.

### 7.1 Guide

| Id | Claim | Status | Source and locator | CP checked | Depth |
|---|---|---|---|---|---|
| start | Sources, currency box, how to use | partly | OTOF26 is a commentary; nine figures, not three | chapters named exist | full |
| detect tldr | Five lines | contradicted | 22–30% denominator, see 2.5; rest supported | ch. 12 pp. 164–169 | full |
| 1.1 chl-screening a | 1–3 per 1000, double in NICU; risk screening finds half | supported | CP | ch. 12 p. 164 | full |
| 1.1 b | 1-3-6; 1-2-3 for states that meet it | supported | JCIH 2019 | ch. 12 pp. 164–165 | full |
| 1.1 c | OAE v AABR, misses, NICU over 5 days | supported | CP; referral rates are one study | ch. 12 pp. 165–166, Table 12.1 | full |
| 1.1 d | ANSD mechanism; c1, c2 | supported | CP | ch. 12 p. 173 | full |
| 1.2 chl-surveillance a | 22–30% of passers | contradicted | See 2.5 | ch. 12 p. 166 (same wording) | full; primary abstracts |
| 1.2 b | 24% after OAE fail, AABR pass | partly | One hospital, section 4 | ch. 12 p. 166 | full; primary abstract |
| 1.2 c | By 9 months; 3 months for CMV, ECMO, meningitis | supported | JCIH 2019 Table 1; add "after the event" | ch. 12 p. 166 (older 24–30 months) | full |
| 1.2 d | Risk indicator list | partly | 2007 list, section 4 | ch. 12 p. 166 | full |
| 1.2 e | Effusion 55–65%, 11% SNHL, 3 months then tubes | partly | "Earlier" not stated; small study | ch. 12 p. 169 | full |
| 1.3 chl-diagnostic-audiology a | Tone-burst ABR; ASSR adjunct | supported | CP | ch. 12 p. 167 | full |
| 1.3 b | Test by age table | supported | CP | ch. 12 pp. 167–168 | full |
| 1.3 c | ANSD management, 1 in 5 recover | supported | CP; one series | ch. 12 p. 173 | full |
| 1.4 chl-etiologic-workup a | CMV first, then laterality; 30% of 83 | supported | CP | ch. 12 pp. 168–169 | full |
| 1.4 b | Half genetic; imaging 27–39%; EVA; nerve in unilateral | supported | CP | ch. 12 p. 172 | full |
| 1.4 c | MRI first; CT misses 57%; 26% hypoplastic nerve | partly | CP ch. 13 p. 193 differs, C10 | ch. 12 pp. 172–173; ch. 13 p. 193 | full |
| 1.4 d | c1 "GJB2 first" | partly | Not checked against ACMG 2022 | ch. 12 p. 172 | abstract |
| cmv tldr | Five lines | partly | Start window, 2.3; rest supported | ch. 12 pp. 169–172 | full |
| 2.1 chl-cmv-burden a | 1 in 200; 10–15% symptomatic | supported | MK; CP | ch. 12 p. 169 | full |
| 2.1 b | 75% and 10–15% hearing loss | partly | Lower in Goderis 2014, C6 | ch. 12 p. 169 | full; review abstract |
| 2.1 c | Stria; over 40% pass; over half progress | supported | MK; CP | ch. 12 p. 169 | full |
| 2.1 d | Imaging pattern | supported | CP | ch. 12 p. 173; ch. 13 p. 194 | full |
| 2.1 e | c1: most loss arises in well babies | supported | Kimberlin 2024 introduction says the same; unit gives it as arithmetic | ch. 12 p. 169 (inputs) | full |
| 2.2 chl-cmv-diagnosis a | 21 days | supported | MK; CP; CDC page | ch. 12 p. 169 | full |
| 2.2 b | Saliva at 90 minutes, urine confirms | supported | CP; CDC says over 1 hour, C5; MK cited wrongly | ch. 12 p. 169 | full |
| 2.2 c | Blood spot 34%, 99.9% | outdated | See 2.4 | ch. 12 p. 169 | full; newer abstracts |
| 2.2 d | Oregon keeps spot 1 year, parental release | supported | MK; Oregon Health Authority page | – | full |
| 2.3 chl-cmv-treatment a | Work-up after a positive | supported | CP | ch. 12 pp. 172–173 | full |
| 2.3 b | 6 months, first month, better than 6 weeks | partly | Benefit modest; window, 2.3 | ch. 12 p. 171 | full |
| 2.3 c | IV ganciclovir: 0 v 41% worsened | supported | CP | ch. 12 p. 171 | full |
| 2.3 d | AAP 2026: 6 weeks may be offered | supported | Abstract plus summary excerpts; full text not reachable | ch. 12 p. 171 (2021: no treatment) | abstract |
| 2.3 e | ECCI: 6 months for isolated loss; 1–3 months case by case | contradicted | See 2.2 | – | full |
| 2.3 f | Dutch trial | supported | Chung 2024 | – | abstract |
| 2.3 g | No randomized trial has reported | contradicted | See 2.1 | ch. 12 p. 171 (true in 2021) | full |
| 2.4 chl-cmv-policy a | Targeted finds 57%, misses 43% | supported | Fowler 2017 ([DOI](https://doi.org/10.1542/peds.2016-2128)) | ch. 12 pp. 170–172 | full; primary abstract |
| 2.4 b | Universal costs 5× and 28× | partly | Model, one-sided, section 4 | ch. 12 p. 172 | full; primary abstract |
| 2.4 c | Only Minnesota and Connecticut; AAP recommends targeted plus expanded | supported | AAP abstract; state tracker excerpt; MK has no date | – | abstract, excerpt |
| 2.4 d | HB 2685 as enacted, 14 days, 21 days | supported | Oregon Health Authority page (before discharge or 14 days, whichever is earlier) | – | full |
| 2.4 e | Monitoring schedule | supported | MK; other schedules, C4 | ch. 12 p. 169 (follow-up need) | full |
| genetic tldr | Four lines | partly | GJB2 implant outcome not found | ch. 12 p. 172; ch. 13 pp. 188–189 | full |
| 3.1 chl-nonsyndromic a | Half genetic; 70% nonsyndromic; dominant later | supported | K10 | ch. 12 p. 172 | full |
| 3.1 b | GJB2 30–60%, 35delG 85%, stable | supported | K10; CR p. 117; European figures, 35delG not seen in Japanese patients | – | full |
| 3.1 c | OTOF, MT-RNR1, WFS1 | supported | K10; CPIC guideline ([DOI](https://doi.org/10.1002/cpt.2309)) avoids aminoglycosides in carriers | ch. 13 p. 177 | full; CPIC abstract |
| 3.1 d | Connexins recycle potassium; normal imaging | not found | K10 says small-molecule exchange; nothing on imaging | not found in ch. 12, 13, 17 | full |
| 3.2 chl-syndrome-screens a | Jervell and Lange-Nielsen; ECG; beta-blockers | supported | CR p. 119; K10 | – | full |
| 3.2 b | Branchio-oto-renal | supported | K10; CR p. 118 | ch. 13 p. 188 | full |
| 3.2 c | Alport | partly | Dominant form omitted | – | full |
| 3.2 d | Pendred, second decade | supported | CP | ch. 14 p. 202 | full |
| 3.3 chl-syndrome-eye-pigment a | Usher table, half of deaf-blindness, MYO7A 75% | supported | CR p. 119; K10; add that II often progresses | – | full |
| 3.3 b | Waardenburg types | supported | CR p. 118; K10 | ch. 13 p. 188 | full |
| 3.3 c | Stickler genes and COL11A2 | supported | CR p. 118; K10 | – | full |
| 3.3 d | c1: deaf, walks at 20 months | partly | cCMV also fits | ch. 20 p. 278 | full |
| 3.4 chl-syndrome-face a | Treacher Collins | partly | TCOF1 about 60%, K10 | – | full |
| 3.4 b | CHARGE percentages, canal sign | supported | CR p. 143 | ch. 13 pp. 188–189 | full |
| 3.4 c | Pendred commonest syndromic | partly | See 2.9 | ch. 14 p. 202 (EVA only) | full; excerpt against |
| malformations tldr | Five lines | partly | Allele shares lack population, 2.12 | ch. 13; ch. 14 p. 203 | full |
| 4.1 chl-arrest-ladder a | Week 8, weeks 26–28, weeks 4–8 | supported | CP | ch. 13 pp. 177, 179 | full |
| 4.1 b | Over 90% membranous; 20% bony; 55% partition | supported | CP | ch. 13 pp. 177–178, 180; ch. 12 p. 172 | full |
| 4.2 chl-partition a | IP-I, II, III table | partly | Types supported; IP-I gusher risk not found; wrong page for X-linked | ch. 13 pp. 182, 191; ch. 14 p. 201 | full |
| 4.2 b | 75 dB; 40% lateral canal | supported | CP; page is 182 | ch. 13 pp. 182–183 | full |
| 4.2 c | Capsule bone sign for Michel | partly | Passage is on cochlear aplasia | ch. 13 pp. 177, 180 | full |
| 4.3 chl-gusher-meningitis a | Gusher source; CT before stapes surgery | supported | CP | ch. 13 pp. 187, 191 | full |
| 4.3 b | Meningitis, 71% pneumococcal; no contact sport or scuba | supported | CP; 24 cases | ch. 13 pp. 191, 193 | full |
| 4.3 c | Canal under 3 mm | supported | CR p. 115 | ch. 13 p. 188 | full |
| 4.3 d | Stapes fixation in DFN3 disputed | supported | K10; CP | ch. 13 p. 191 | full |
| 4.4 chl-eva a | Cutoffs; commonest anomaly; MRI | supported | CP ch. 14; other cutoffs, C9 | ch. 14 p. 201; ch. 13 p. 185 | full |
| 4.4 b | Third window; low-frequency gap | supported | CP | ch. 14 p. 201 | full |
| 4.4 c | Course 51/28/21; 40% profound; minor trauma | supported | CP; page is 186 | ch. 13 p. 186; ch. 14 pp. 201–202 | full |
| 4.5 chl-pendred a | Commonest with EVA; goiter; perchlorate replaced | supported | CP | ch. 14 p. 202 | full |
| 4.5 b | Commonest syndromic SNHL | partly | See 2.9 | not in ch. 14 | full |
| 4.5 c | Allele table | partly | Population missing, 2.12; M1, C14 | ch. 14 pp. 203–204, Table 14.1 | full |
| 4.5 d | Counselling; sac surgery; implants work | supported | CP | ch. 14 pp. 202, 204–205; ch. 13 p. 193 | full |
| 4.5 e | Contralateral loss 54% v 4.9%; goiter age | supported | CP; K10 | ch. 14 p. 201; ch. 13 p. 186 | full |
| outer-ear tldr | Seven lines | partly | "Not before 6" absolute, C8; stapes, 2.11 | ch. 17, 19 | full |
| 5.1 chl-outer-ear-development a | Week 5, weeks 8–12, lobule | supported | CP | ch. 18 p. 249 | full |
| 5.1 b | Meckel and Reichert | supported | CR p. 123 | ch. 19 p. 260 | full |
| 5.1 c | 60 dB; 5% and 10% inner ear | supported | CP | ch. 19 p. 260; ch. 13 p. 192 | full |
| 5.2 chl-microtia-canal a | Side, sex, face figures | supported | CP | ch. 19 p. 260 | full |
| 5.2 b | ABR in 2–3 months | supported | CP | ch. 19 p. 260 | full |
| 5.2 c | Stenosis 1 in 5; 50% by 20; CT at 4–5 y | partly | Caveats omitted, section 4; K12 agrees on CT age | ch. 19 pp. 259, 261, 269 | full |
| 5.3 chl-atresia-decisions a | CT 4–5 y; surgery 6–10 y | supported | CP; K12 says 6 or 7; C8 | ch. 19 pp. 259, 261 | full |
| 5.3 b | Score table; 89% v 45% | partly | Stapes wording, 2.11; cutoff, C7 | ch. 19 pp. 261, 267, Table 19.1 | full |
| 5.3 c | Inner ear anomaly excludes; risks | supported | CP | ch. 19 pp. 259, 263, 266 | full |
| 5.4 chl-atresia-amplification a | Softband; unilateral options; age 5 | supported | CP; CR p. 140; K12 | ch. 19 pp. 259, 270 | full |
| 5.4 b | 38.0 v 24.1 dB; 95.9 v 60.3% | supported | Nadaraja 2013 ([DOI](https://doi.org/10.1097/MAO.0b013e3182a36065)) | ch. 19 p. 270 | abstract |
| 5.4 c | Rib, canal, Medpor order | supported | CP | ch. 19 p. 259; ch. 18 p. 251 | full |
| 5.5 chl-cochlear-implants a | 7 months, 9 months | supported | FDA summary; add profound-loss limit | ch. 17 p. 236 (9 or 12) | full |
| 5.5 b | Candidacy; language; bilateral | supported | CP; observational; typo, 2.14 | ch. 17 pp. 236–238 | full |
| 5.5 c | Contraindications; nerve; meningitis | supported | CP; label differs, C12 | ch. 17 p. 238 | full |
| 5.5 d | Vaccines | supported | CDC page | ch. 17 p. 240 (older plan) | full |
| 5.5 e | Single-sided deafness, one manufacturer | outdated | See 2.8 | ch. 17 p. 238 | full; excerpt for two devices |
| 5.6 chl-gene-therapy a | OTOF phenotype | supported | K10 | ch. 12 p. 173 (ANSD) | full |
| 5.6 b | Approval; 75%; accelerated | partly | See 2.13 | – | full |

### 7.2 Module `pediatrics`

| Id | Claim tested | Status | Source and locator | CP checked | Depth |
|---|---|---|---|---|---|
| q1 | Hillocks, week 5 | supported | CP | ch. 18 p. 249 | full |
| q2 | Hillock 3 = helix | partly | Numbering not found; contested, stated in item | ch. 18 p. 249 (differs) | full |
| q3 | Unilateral, right, male | supported | CP | ch. 18 p. 249; ch. 19 p. 260 | full |
| q4 | Meckel: malleus head, incus body | supported | CR p. 123 | ch. 19 p. 260 | full |
| q5 | Weeks 4–8 | supported | CP | ch. 13 pp. 177, 179 | full |
| q6 | 60 dB conductive | supported | CP | ch. 19 p. 260; ch. 13 p. 192 | full |
| q7 | EVA third window | supported | CP; bone-conduction boost has no citation | ch. 14 p. 201 | full |
| q8 | OAE = outer hair cells | supported | CP | ch. 12 p. 165 | full |
| q9 | Low frequency = apex | supported | K10 | ch. 17 p. 236 | full |
| q10 | Effusion does not exclude SNHL | supported | One small study, section 4 | ch. 12 p. 169 | full |
| q11 | Stapes 2 points | partly | See 2.11; key stands | ch. 19 p. 261, Table 19.1 | full |
| q12 | Device v atresiaplasty | supported | Nadaraja 2013 | ch. 19 p. 270 | abstract |
| q13 | CT at 4–5 y | supported | CP; K12 | ch. 19 p. 261 | full |
| q14 | Congenital cholesteatoma | partly | Key right; cited chapter does not say it; Sanna atlas ch. 9 does | ch. 16 (not found); ch. 19 p. 261 | full |
| q15 | Stenosis and cholesteatoma | partly | Key right; 3 mm caveat, section 4 | ch. 19 pp. 259, 261, 269 | full |
| q16 | cCMV leading non-genetic cause | supported | MK; CP | ch. 12 p. 169 | full |
| q17 | 21 days | outdated | Key right; 34% detail, 2.4 | ch. 12 p. 169 | full |
| q18 | Valganciclovir 6 months, first month | partly | Key best answer; window and ECCI, 2.2, 2.3 | ch. 12 p. 171 | full |
| q19 | CMV brain imaging | supported | CP; MK | ch. 12 p. 173; ch. 13 p. 194 | full |
| q20 | MT-RNR1 1555A>G | supported | K10 | ch. 13 p. 177 | full |
| q21 | GJB2 mechanism | partly | Best option; "potassium" not in cited source | not found | full |
| q22 | POU3F4 | supported | K10; wrong page | ch. 13 p. 191 | full |
| q23 | 1-3-6 | supported | JCIH 2019 | ch. 12 pp. 164–165 | full |
| q24 | VRA at 9 months | supported | CR p. 116 | ch. 12 pp. 167–168 | full |
| q25 | ECG | supported | CR p. 119; fix beta-blocker tag | – | full |
| q26 | Branchio-oto-renal | supported | K10; CR p. 118 | ch. 13 p. 188 | full |
| q27 | TCOF1 | supported | CR p. 118; K10 (about 60%) | – | full |
| q28 | Dystopia canthorum | supported | CR p. 118; K10; table locator wrong | ch. 13 p. 188 | full |
| q29 | CHARGE canals | supported | CR p. 143; Verloes line has no source | ch. 13 pp. 188–189 | full |
| q30 | Pendred commonest syndromic | partly | Usher defensible, 2.9 | ch. 14 p. 202 (EVA only) | full; excerpt against |
| q31 | Usher I, ERG | supported | CR p. 119; K10 | – | full |
| q32 | EVA commonest anomaly | supported | CP | ch. 14 p. 201; ch. 12 p. 172 | full |
| q33 | Alport, type IV collagen | partly | Key right; dominant form omitted | – | full |
| q34 | Potassium channel genes | supported | K10; CR p. 119 | – | full |
| q35 | MRI first | partly | Same book differs, C10 | ch. 12 pp. 172–173; ch. 13 p. 193 | full |
| q36 | Ossification urgency | supported | CP | ch. 17 p. 238; ch. 13 pp. 177, 180 | full |
| q37 | Softband in bilateral atresia | supported | CP; one locator wrong | ch. 19 pp. 259, 270 | full |
| q38 | Test for CMV now | partly | Key right; pearl absolute, 2.3 | ch. 12 pp. 168–169, 171 | full |
| q39 | GJB2 course | partly | Stable: yes. Anatomy and implant outcome: not found | not found in ch. 17 | full |
| q40 | OTOF approval | partly | Key right; numbers, 2.13 | – | full |
| q41 | AABR in NICU | supported | CP | ch. 12 pp. 164–166 | full |
| q42 | Audiology by 9 months | contradicted | Key right (JCIH 2019); denominator wrong, 2.5 | ch. 12 p. 166 | full |
| q43 | Work-up order | supported | CP | ch. 12 pp. 168–169, 172 | full |
| q44 | Hypoplastic nerve | supported | CP; CR p. 115 | ch. 12 p. 172 | full |
| q45 | ANSD management | supported | CP; CR p. 117 | ch. 12 p. 173 | full |
| q46 | Over 40% pass | supported | MK; CP | ch. 12 p. 169 | full |
| q47 | Confirm with urine | supported | CP; CDC; 90 minutes not in MK | ch. 12 p. 169 | full |
| q48 | AAP 2026, isolated SNHL | contradicted | Key supported; two sentences wrong, 2.1, 2.2 | ch. 12 pp. 171–173 | abstract for AAP; full for the rest |
| q49 | Evaluation after a positive | supported | CP | ch. 12 pp. 172–173 | full |
| q50 | Monitoring schedule | supported | MK; other schedules, C4 | ch. 12 p. 169 | full |
| q51 | Limit of targeted testing | supported | CP; cost is one-sided | ch. 12 pp. 170–172 | full |
| q52 | HB 2685 | supported | Oregon Health Authority page | – | full |
| q53 | Recessive pattern | supported | K10 | ch. 12 p. 172 | full |
| q54 | Usher II commonest | contradicted | Key right; "steady" wrong, 2.10 | – | full |
| q55 | Stickler | supported | CR p. 118; K10 | – | full |
| q56 | Arrest ladder | supported | CP | ch. 13 pp. 180–183, Table 13.1 | full |
| q57 | Scheibe | supported | CP | ch. 13 pp. 177–178 | full |
| q58 | Capsule bone sign | partly | Passage is on cochlear aplasia | ch. 13 p. 180 | full |
| q59 | IP-II | supported | CP; page for 75 dB is 182 | ch. 13 p. 182; ch. 14 p. 201 | full |
| q60 | Recurrent meningitis | supported | CP | ch. 13 pp. 191, 193 | full |
| q61 | Cincinnati cutoffs | supported | CP | ch. 14 p. 201 | full |
| q62 | Nothing proven in EVA | supported | CP; steroids, C11; page is 186 | ch. 14 pp. 202, 204–205; ch. 13 pp. 186, 193 | full |
| q63 | M2 sibling risk 1 in 4 | supported | CP | ch. 14 pp. 203–205, Table 14.1 | full |
| q64 | Rib, canal, Medpor order | supported | CP | ch. 19 p. 259; ch. 18 p. 251 | full |
| q65 | Inner ear anomaly excludes | supported | CP | ch. 19 pp. 259, 263, 266 | full |
| q66 | Absolute contraindication | partly | Key right by CP; label differs on nerve, C12 | ch. 17 pp. 236–238 | full |
| q67 | PCV15 or PCV20 | partly | Key right (CDC); "previous practice" order and PPSV23 line | ch. 17 p. 240 | full |
| q68 | Symptomatic treatment | partly | Key right; "better hearing" is modest, section 4 | ch. 12 pp. 171–173 | full |
| q69 | EVA after minor trauma | supported | CP | ch. 14 pp. 201–203; ch. 13 p. 191 | full |
| q70 | M0 sibling risk | supported | CP | ch. 14 pp. 202, 204, Table 14.1 | full |
| q71 | Implant plan at 8 months | outdated | See 2.7 | ch. 17 pp. 236–240 | full |
| q72 | Not yet, 6–10 y | supported | CP; timing debated, C8 | ch. 19 pp. 259, 261, 270; ch. 18 p. 251 | full |
| q73 | Low score, device | contradicted | Key right; score impossible, 2.6 | ch. 19 pp. 261, 267, Table 19.1 | full |

### 7.3 Borrowed items

| Id | Claim tested | Status | Source and locator | CP checked | Depth |
|---|---|---|---|---|---|
| iac-anatomy:q74 | IP-III, POU3F4, X-linked | supported | K10; the item's own reference (Xu 2024) was not opened | ch. 13 p. 191 (X-linked gusher) | full |
| iac-anatomy:q135 | Bulbous canal, absent modiolus | supported | K10; guide 4.2 says "deficient", section 6 | ch. 13 p. 191 | full |
| cholesteatoma:q12 | Michaels structure; earlier otitis allowed | partly | Sanna atlas ch. 9 supports structure, weeks 10–33 and site; the 2–7% figure and "otitis allowed" were not found in what was read | ch. 16 (mastoid volume only) | full |

### 7.4 Figures (labels, numbers and stated facts only)

| Id | Status | Finding | CP checked | Depth |
|---|---|---|---|---|
| arch-map (master) | partly | Ossicle origins supported (CR p. 123); hillock map contested, said on figure | ch. 18 p. 249 | full |
| arch-map (PR #478) | partly | Same facts; alt text drops the note on newer work while the figure keeps it | ch. 18 p. 249 | full |
| atresia-timeline | partly | Stapes wording, 2.11; "do not decay" not in abstract; ages supported | ch. 18; ch. 19 pp. 259–267 | full |
| cmv-clock | outdated | 34%, 2.4; first-month start, 2.3; 90 minutes is CP, not MK | ch. 12 pp. 169, 171 | full |
| eva-third-window (master) | supported | Cutoffs supported; bone-conduction boost uncited | ch. 14 p. 201 | full |
| eva-third-window (PR #478) | supported | Same facts; new orientation labels are the owner's to judge | ch. 14 p. 201 | full |
| malformation-ladder | supported | Weeks and shares 1, 26, 3, 15, 55% | ch. 13 Table 13.1; ch. 14 | full |
| partition-types (master) | partly | Capsule sign for Michel, section 5; septa in IP-III, section 6 | ch. 13 pp. 180, 182, 191 | full |
| partition-types (PR #478) | partly | Same | ch. 13 pp. 180, 182, 191 | full |
| screen-to-workup | partly | "GJB2 first" not checked against ACMG 2022; 11% weak; rest supported | ch. 12 pp. 164–172, Fig 12.1 | full |
| syndrome-tests | supported | All nine rows (CR; K10) | ch. 13 pp. 188–189; ch. 14 p. 202 | full |
| test-sites | partly | "Seen on MRI, not CT" is too strong, since a narrow canal on CT suggests it; potassium recycling not found | ch. 12 pp. 165, 173; ch. 13 p. 188; ch. 17 p. 238 | full |

## 8. What could not be checked

| Item | Why | Effect |
|---|---|---|
| AAP 2026 cCMV report, full text | Access refused | 13-week start, 6-week wording and disease categories rest on the abstract and excerpts. **Highest-value check left** |
| ECCI 2024 supplement | Not retrieved | A duration for isolated SNHL might be there |
| GeneReviews | Browser check | Pendred v Usher ranking is from an excerpt |
| ACMG 2022 | Abstract only | Panel v GJB2-first not settled |
| Nadaraja 2013, Chung 2024, Johnson 2005, Weichbold 2006, Levit 2015, Boone 2005, Gantt 2016, Goderis 2014, Fowler 2017, Dollard 2021, Kfoury 2026, Boppana 2010, OTOF trial | Abstract only | Counts as partial verification |
| Advanced Bionics and MED-EL single-sided records | Excerpts of FDA records | Dates and ages need one look at the FDA site |
| Kirtane Table 10.5; figures inside the textbook chapters | Missing from the text extraction | Captions read, images not |
| Xu 2024 (borrowed q74); Cummings Review ch. 2 (borrowed cholesteatoma q12) | Not opened | Keys supported from other sources |
| Newer EVA, atresia or microtia consensus | Limited searches found none | Absence is not proof |
| Bonebridge age label | Not checked | Not a unit claim |

**Snippet flags in the brief.** The brief lists several chapters as read only in snippets. The claim table says its rows were later read against the source text, but the brief was not updated. For this audit Cummings Pediatric ch. 12, 13, 14, 17, 18 and 19 were read in full.

**Sources read (titles only):** Cummings Pediatric Otolaryngology 2021, ch. 12, 13, 14, 17, 18, 19 (full) and 6, 16, 20 (relevant parts); Kirtane, Otology and Neurotology, ch. 10 and ch. 12; Cummings Review of Otolaryngology ch. 6; Miller and Kim, Pediatric Otolaryngology; Sanna, Color Atlas of Endo-Otoscopy, ch. 9; owner notes on congenital CMV, GJB2 and CMV, newborn screening, and syndromic hearing loss (cross-checks only, never the sole source).
