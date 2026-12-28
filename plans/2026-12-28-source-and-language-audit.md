# Source and language audit: Quiz and Wiki

- **Status**: in progress. The pilot (section 6) is done: a key was wrong and 15% of items were contradicted, so group C gets the full pass
- **Parent issue**: #524. The Wiki part continues skflx/ohns-wiki-skflx#17.
- **Goal**: every fact is right and traceable, no important fact is missing, the wording is plain, and the figures are the ones textbook authors chose to draw.

## 1. What was measured (2026-12-28)

**Quiz.** 28 modules and 14 guides. An "inline tag" is a `[TAG]` after a statement that opens its citation.

| Group | Units | State |
|---|---|---|
| **A. Already checked against sources** | `pediatrics` (with its guide), `skin-cancer-recon` | `pediatrics` had a line-by-line audit on 2026-12-28. `skin-cancer-recon` had its drawings checked against Baker. |
| **B. Built from named sources** | `congenital-neck-masses`, `salivary-tumors`, `pediatric-osa`, `cholesteatoma`, `ear-anatomy`, `iac-anatomy`, `brow-lift`, `spa-ligation`, `nasal-valve-repair`, `scalp-reconstruction`, `cheek-reconstruction` | Facts were taken from the sources while writing. Four operative guides (`brow-lift`, `spa-ligation`, `scalp-reconstruction`, `cheek-reconstruction`) say their textbook figures were not checked. The `cholesteatoma`, `ear-anatomy` and `iac-anatomy` modules have no inline tags. |
| **C. Not traceable** | 15 modules, 726 items (section 3), and the `ar-crs-aerd` guide | Almost no inline tags. Several modules name one study guide or slide deck as their only source. The guide has about 2 citations per 1000 words; the others have 9 to 24. |

Group C was ticked as vetted in #419. That records that the owner read it, not that each fact was traced, so the audit reports to the owner and does not change the vetted state.

**Wiki.** 1008 notes.

- 1007 notes name a source, but 329 give no page, chapter or DOI. Thirty-seven cite Baker's *Local Flaps* under a title that is not one of its chapters.
- 362 notes are linked from Quiz. Of the other 646, 97 contain a drug dose, a cancer stage or a guideline.
- 30 notes cite a Quiz module as a source, and some modules cite the vault. **Agreement between Quiz and Wiki is therefore not evidence.** Both must be checked against a book or paper.
- Six notes that cite Baker chapters 13, 18 or 20 were read against those chapters. This was a convenience sample, so it gives no error rate. It does show that a citation can be attached to a note without supporting it:

| Note | Finding |
|---|---|
| Three-stage forehead flap | Says Baker champions the three-stage flap. Chapter 13 says the middle stage is **not necessary in most patients**. |
| Lateral tarsal strip | Cites chapter 20, p. 539. That page mentions routine canthopexy only; the tarsal strip, Whitnall's tubercle and the distraction test appear nowhere in the chapter. |
| Relaxed skin tension lines | The TGF-β, creep and stress-relaxation statements are not in the cited chapter. |
| Alar cartilage grafts | "Elevates by 3 to 8 mm" is not in the cited chapter. |
| Rotation flaps | Gives an arc of 4 to 5 times the defect width; chapter 20 gives about 4 times the diameter. |
| Cheek repair in the deep plane | The two statements checked (stay superficial to zygomaticus major; 24 × 8 cm supraclavicular flap) are **supported**. |

"Not in the cited chapter" means the citation is wrong. The statement may still be true and need another source.

## 2. One pass per unit

Read each unit once and do all four checks together. One sub-issue, one PR.

1. **Accuracy.** Check every keyed answer, number, dose, threshold, named classification and nerve or vessel relationship against the source text, not against the Wiki or memory. Mark each: supported, partly, contradicted, outdated, not found. Add the inline tag as you go.
2. **Completeness.** Compare the source chapter's headings, tables and key points with the unit. List what a resident must know and the unit lacks. Add only that.
3. **Figures.** Go through the source chapter's drawings and pick by the rule in section 5.
4. **Language.** Rewrite by shared rule 9 in `AGENTS.md`. A word list does not find this: it caught few phrases per module, so it must be read. Typical cases: a metaphor in place of the statement ("effusion is the tumor's first ambassador"), a slogan ("Uncertain pathology never buys a facial nerve", still in `salivary-tumors`), an invented label ("the Path-of-Least-Resistance Trap"), and intensifiers ("mandates", "strictly", "catastrophic") stronger than the source.

**What goes to the owner.** Wording and citations are changed directly. Every change to a clinical statement is a row in the PR: item, old text, new text, source and page. Merging the PR is the approval. Where two good sources disagree, the item states both and the conflict goes on one list for decision.

**Saved progress.** Keep item, concept and check ids. Raise an item's `rev` only if its answer changes, because that clears the reader's saved answer.

**How deep to read.** Full text for anything cited. If only an abstract could be read, the citation says so.

## 3. Game plan for the 15 weakly sourced modules (group C)

"Ready" means the text or figures are already extracted in the owner's Drive.

| Order | Unit | Items | Rests on now | Check against | Ready |
|---|---|---|---|---|---|
| **1 (pilot)** | `lip-reconstruction` | 52 | one study guide, Baker | Baker ch. 19 | text and figures |
| 2 | `ta-tubes` | 47 | one study guide | AAO-HNSF tympanostomy tube and tonsillectomy guidelines; Cummings Pediatric | book chapters; guidelines to fetch |
| 3 | `facial-reanimation` | 42 | one curriculum chapter | Kirtane ch. 30, reanimation papers in Drive, one recent review | text and figures |
| 4 | `vestibular-schwannoma` | 46 | one curriculum chapter | Kirtane ch. 31, House Clinic Atlas ch. 3, 5, 6, current guideline | text and figures |
| 5 | `temporal-bone-trauma` | 24 | resident decks | Kirtane ch. 29, Color Atlas of Endo-Otoscopy §3.5 | text and figures |
| 6 | `mandible-fractures`, `facial-trauma-evaluation` | 71 | resident decks | AO CMF ch. 1, 2, 6 | text and figures |
| 7 | `midface-fractures`, `orbit-noe-trauma` | 78 | resident decks | AO CMF ch. 3 to 5 | text and figures |
| 8 | `dtc-risk-stratification` | 25 | 2025 ATA guideline | the guideline's full text | only summaries seen in Drive |
| 9 | `otoplasty` | 55 | StatPearls, vault | Baker ch. 22, 23; Kirtane ch. 11 | text and figures |
| 10 | `allergy-testing` | 96 | authored prompts; ICAR 2023 for a few | ICAR 2023, Cummings Review ch. 8 | book text |
| 11 | `facial-analysis` | 64 | Cummings Review, a deck, vault | Cummings Review ch. 3 | text and figures |
| 12 | `crs-ars`, `aerd-biologics`, `ar-crs-aerd` guide | 126 | EPOS 2020, named papers | the same papers, plus biologic approvals since | papers named; mainly needs tags |

Order: units with one non-textbook source first, then those with material ready. `allergy-testing` has the most recorded conflicts (31), but needs the longest source, so it follows the shorter units.

**Start from work already done.** `parity/CONFLICTS.md` in the wiki repo lists 171 places where a module and a note disagree or a module gives no source. Settle a unit's rows during its pass; do not search for them again.

**Groups A and B: no re-audit.** Do only these:

- Check the textbook figures for `scalp-reconstruction` (Baker ch. 24), `brow-lift` (Baker ch. 13, 21, 24) and `spa-ligation` (Atlas of Endoscopic Sinus and Skull Base Surgery ch. 3, 4). For `cheek-reconstruction`, compare its drawings with Baker ch. 20, whose line drawings have now been viewed.
- Add inline tags to the `cholesteatoma`, `ear-anatomy` and `iac-anatomy` modules from their guides, which already cite each statement's source.
- Rewrite jargon when a unit is next opened for another reason.

## 4. Wiki

`content/` is generated from the owner's vault, so no file there is edited. Each finding is posted on skflx/ohns-wiki-skflx#17 as exact replacement text for the owner to apply in the vault.

| Step | Notes | What is done |
|---|---|---|
| 1. Linked from Quiz | 362 | Checked in the same pass as the module that links them, against the same source. |
| 2. Not linked, but with a dose, stage or guideline | 97 | Every such number checked, whichever folder it is in. |
| 3. The rest | 549 | A random 20 per folder (7 folders). At most 1 contradicted: fix what was found and leave the folder. Two or more: check the folder. |

Step 3 is a stopping rule, not proof. Finding 0 errors in 20 notes is still compatible with a true error rate up to about 14% (95% confidence). It is acceptable here because steps 1 and 2 have already covered the notes with the most use and the most risk.

**When a literature review is needed.** Only if practice has moved since the textbook, or the note states an outcome, dose, stage or recommendation. Then:

1. Find the current guideline from the responsible society.
2. Find the most recent systematic review, normally from the last 5 years. Add a landmark trial only if the note names one or the review turns on it.
3. Read them in full, note study design, sample size and who was studied, and stop once they answer the question.

Do one review per topic and use it for every note and module on that topic. Likely topics: biologics for polyps and aspirin-exacerbated disease, thyroid cancer, HPV-positive throat cancer, melanoma and other skin cancer, sleep apnea, tubes and tonsillectomy, sudden hearing loss, vestibular schwannoma.

**Not needed:** a literature search for settled anatomy, embryology, physical principles or classic operative steps. One textbook page is enough.

**Skip:** the neck-mass notes already fact-checked in skflx/ohns-wiki-skflx#8. Their findings only need applying.

## 5. Which figures to redraw

Textbook authors show what they think needs a picture. Redraw one when all three hold:

1. It shows a position, a sequence or a measurement that words explain badly.
2. The unit teaches or asks about that point and has no drawing of it.
3. It is a line drawing or a labelled design. Result photographs are not redrawn.

If two books draw the same point, it goes first. Expect three to six per unit; fewer is fine. Draw from scratch, label it schematic, and name the figure it follows in the caption. Never copy or trace a book image, and never commit one.

## 6. Pilot, and what decides the rest

Do `lip-reconstruction` first, with the Wiki notes it links. Its source text and figures are ready, and it includes every part of the work. Report:

- the number of items in each category (supported, partly, contradicted, outdated, not found);
- how many clinical changes the owner had to read;
- figures added, facts added, and what took the longest.

| Pilot result | Then |
|---|---|
| Any keyed answer wrong, or more than 10% of items contradicted | Full pass for all of group C |
| No key wrong and 10% or fewer contradicted | For the rest of group C, check keyed answers and numbers only, and add tags |

One module cannot represent the other 14: this one already names a textbook, so it may look better than those built from decks. If the shorter check is chosen, unit 2 (`ta-tubes`) gets the full pass too, as a second test.

The quiz queue (#386) comes first in any week that has one. Units 1 to 5 are worth most before the in-service exam on 2027-03-06.
