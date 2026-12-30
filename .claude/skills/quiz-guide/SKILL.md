---
name: quiz-guide
description: Build or extend a Quiz interactive guide on skflx.github.io (js/quiz/guides/<slug>/<chapter>.js + manifest entry), the first-pass study guide with retrieval prompts that drills into the question modules, including operative guides (Operate). Use when asked for an interactive module, study guide, first-pass guide, operative guide, or "teach me X" content for Quiz, or to turn a study guide or artifact into one.
---

# Quiz guide

Two tiers: a **guide** for first-pass learning with active recall inside it, then the **question
modules** (`/quiz-module`) for locked first attempts. A guide is built together
with its questions; a guide with nothing to drill into is unfinished.

Spec: `docs/authoring-quiz-guide.md` (schema, blocks, markup, checkers, refs). Read it once, then
work here. Shipped examples: `ear-anatomy`, `iac-anatomy` (the standard shape: one companion module, one
concept per section); `scalp-reconstruction` (operative, §2). For an RR quiz session, start from `/quiz-prep`,
which sets size and the model split.

## 0. Work with the owner

The owner wants to be questioned. Ask before building when a choice changes the amount of work or the
product, and offer a recommended default so the answer is one click. Typical forks:

- scope (chapters) and the sources it stands on;
- questions with no home module: a new module, or interleaved into existing ones;
- which questions move into modules (default: board-style MCQs only; the guide's retrieval prompts
  stay in the guide);
- any clinical call (the owner verifies medicine).

Do not ask what the sources, `docs/decisions.md` or this file already settle. Teach as you would in a
room: predict first, then explain, then check.

## 1. Order of work

1. **Pin down** topic, sources (Drive PDFs, vault notes, an existing artifact), subspecialty (a key of
   `QUIZ_SUBSPECIALTIES`), and chapter list.
2. **Sources** follow `/quiz-module` §1: rank them, read what you cite, reconcile disagreements openly (a
   `trap` labelled "Source conflict"), verify on PubMed or the web anything the sources do not state, and
   record what you could not read.
3. **Outline** chapters of 3 to 10 sections, 15 to 50 minutes each, as a ladder (foundations, entity,
   work-up, management, appraisal). Each chapter opens with a `tldr` of 3 to 6 bullets.
4. **Write sections**, one idea each: teaching blocks, then 2 to 3 `check` prompts, then a `practice`
   block (1 to 3 module items) and a `drill` row to the section's own concept, and `ref` rows to the
   Wiki notes (`tools/skoto-notes.json`). Anything beyond first pass goes in `deep`.
   Use a `tool` only for a criteria set the learner applies with a threshold.
5. **Questions.** Read the target modules' items and concepts before inlining anything. Add only what
   is new: a vignette that applies a section, or a fact no item covers. A duplicate is skipped. New
   items in a studied module take new ids, appended in their section (never renumber, reorder options
   or change `correct`). No module for the topic: build one with `/quiz-module`. Choose concept keys
   with the drill rows in mind.
6. **Terms.** Run `node tools/check-data.mjs`; for each acronym it names, add the full name to
   `js/quiz/terms.js` (or, rarely, `PLAIN`, per the spec's Terms rules). Never write a prompt that
   asks what an abbreviation stands for.
7. **Wire** `drill` rows and `practice` refs to keys and ids that exist. `check-data` fails any that do not.
8. **Register** the guide in `QUIZ_GUIDES` (`js/quiz/manifest.js`), with `draft: true`, then
   `node tools/quiz-update.mjs "What changed, in one sentence"` (the updates page), then `node tools/prep.mjs`.
9. **Verify**, all of it:
   ```bash
   node tools/verify.mjs --slug <slug>  # static checks + targeted smoke (or --full for all browser suites)
   ```
   Then read the chapters in both themes and at phone width (`tools/smoke-lib.mjs`; screenshots are the
   only proof the page teaches rather than merely loads).
10. **Content review** before hand-off: traceability (every claim to a named source), pearls (every
    item's `detailed` ends on one; reread each and rewrite any that needs decoding, `AGENTS.md` shared rule 9,
    without changing the fact), distractors (from neighbouring lists, not absurdities).
11. **Docs pass** per `AGENTS.md` (Documentation second pass): `README.md`, `docs/wip.md`, the owning
    spec. No counts that rot.

## 2. Operative guides (Operate)

One operation, prepared for the room. Shipped examples: `nasal-valve-repair`, `scalp-reconstruction`,
`cheek-reconstruction`, `spa-ligation`, `skin-cancer-recon`, `eea-skull-base`. What differs from a topic guide:

- **`group: 'operate'`** on the guide and its module lists both under the hub's Operate section.
- **The same three chapters after Start**: *Why operate* (the indication and the choice it forces),
  *Critical steps* (in operative order, each with the structure at risk), *Backup plan* (what to do when a
  step fails, in the room and afterwards).
  A related operation can follow as extra chapters in the same guide (`nasal-valve-repair` adds rhinoplasty); keep
  existing chapter, section and check ids, because progress is stored under them.
- **Reread the paper for each causal claim after drafting.** Numbers survive note-taking better than reasons do: a
  draft gave the wrong reason for starting a septal flap on the concave side until the paper was searched again.
- **Figures are practice sheets**: a blank drawing as a `layers` block, answers (labels, incisions, planes,
  grafts) switched on one at a time. Drawn for the purpose and labelled schematic; never traced from a book.
  List the labels layer last so it stays on top, then switch **every** layer on at once and look: labels collide there.
  Generate a set of related drawings from one script with shared outlines, so a face or flap is corrected once. A base
  image that carries its own label needs a look under every step: a later label can cover it.
  Where bone shape matters, render it from the BodyParts3D meshes (CC BY 4.0) instead of drawing it, add the labels, and
  save WebP. Set-up, how to change a figure, and what to improve: `rendered-figures.md` in this folder.
- **Say what was studied: patients, cadavers or a model.** Read the methods line for it. A draft called 8 cadaver orbits
  "8 patients" because the note kept only the number.
- **Look at the book's figures, not only its text and legends, before drawing.** Reading the text alone, a guide drew a
  flap as if its base were cut, left out where the extra skin forms, and missed the graft a lining flap needs. Extracted
  book figures may already be in the owner's Drive. Take the idea and the numbers, name the figure, redraw from scratch.
- **Check the direction of every canal, nerve and vessel against a measurement paper before drawing it.** A draft ran the vidian
  canal the wrong way (inward going back); two CT studies settled it.
- **For anatomy in depth, use a `layers` block in `step` mode with a `labels` drawing per step**, so the learner can predict the
  next layer with the labels off (`eea-skull-base`, section 2.6).
- **Rebuild a paper's numbers before repeating its P value or criticizing its design.** One abstract's P < 0.05 was 0.08 on its own
  counts; another printed its two expected rates in the wrong groups, which had first been taught as a flaw of the trial.
- **Check each drawing against the guide's own sentences about the same structures.** One figure put the sphenoid ostium just under
  the cribriform plate while the text beside it said, correctly, level with the roof of the maxillary sinus. The owner caught it.
- **When the operation is a choice among many repairs, use a `chooser` block** and split the steps by region
  (`skin-cancer-recon`: the nose, the malar cheek).
- **When a source reports two numbers that clash, look for its explanation** before listing them: a review quoted 59%
  and 100% sensitivity and said, two lines later, that the samples were chosen differently.
- **Say what a step rests on.** A step no source states is tagged `[[src|Reasoning]]`; one resting only on
  the owner's unpublished outline, `[[src|Study doc]]`. Declare both in the companion module's `meta.sources`.
- **Surgeons disagree more than textbooks admit.** With more than a couple of conflicts, record them in
  `plans/<date>-<slug>-source-conflicts.md` (each position, its source, how much of it was read, what the
  guide teaches meanwhile) and open one issue for the owner's decisions. Teach both sides until decided.
- **Different technique is not a conflict** (owner, 2026-12-29: "everyone does it differently"). Keep "Source conflict" for
  facts that disagree, such as a measurement or a rate. Where surgeons do a step differently, label it "Surgeons differ",
  show the ways and the goal they share, and do not ask the owner to pick one.
- **Check a textbook's "never" against the paper it cites.** One atlas said nerve deficits "have not been described"
  and cited a series that reports them in 13%.

## 3. Converting an existing study guide

Convert structurally rather than retyping: parse the content into blocks, keep its wording, then review
the output as a reader. Map custom widgets onto blocks (comparison panels to `cards`, ladders to `steps`,
checkers to `tool`); do not add a block type for one chapter. Re-draw nothing that already exists in
`images/quiz/`. Keep its source conflicts and currency warnings. Strip its decorative colour: callouts
carry the only colour.

## 4. Hand-off

In this order: what shipped (guide, chapters, sections, modules added or extended, item counts); what was
verified and how; source conflicts and claims resting on one source; what could not be read; what was
deduplicated and why; figures reused or drawn; and that nothing is clinically verified (the owner sets
that); and the backfill list, the high-yield facts the guide teaches that no Wiki note covers, added to
`skflx/ohns-wiki-skflx#9` (formats: `VOCABULARY.md` in that repo; never edit the wiki's `content/`).
One PR, per `AGENTS.md`.

## 5. Improve this file

The owner wants these playbooks refined continually. When a guide teaches a lesson that would have saved
the work (a correction from the owner, a review finding, a check that caught you), add it here in the same
PR: one line, in the step where it applies, replacing whatever it makes untrue. A rule a script can check
goes in `tools/lint-quiz-guide.mjs` instead.
