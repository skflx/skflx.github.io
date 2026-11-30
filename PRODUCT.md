# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: residents using the tools.** Otolaryngology residents and trainees, often on a phone on call or between cases, or at a desk studying. They come for a tool (QUIZ/OKSAT, CPT, SHINDO, PDF, the wiki) and want it in as few taps as possible.
- **Also primary: nurses.** Bedside nurses are the audience for Airway Rounds (head, neck and airway quiz) and for the owner's bedside airway teaching.
- Evaluators (faculty, fellowship programs) and the cochlear implant community are not target audiences. The personal pages still need to leave any visitor knowing who the owner is.

## Product Purpose

skflx.github.io is the personal site of an otolaryngology resident and a set of free clinical study and workflow tools built for residents and nurses. Success means:

- A resident reaches any tool in two taps, even mid-shift.
- Study continues across visits: OKSAT progress is still there when someone returns (stored in their browser, no login).
- A visitor leaves knowing who the owner is: training, the hearing-loss and cochlear implant story, and research focus.
- Corrections and suggestions come back through the feedback widget, improving OKSAT and the sk.oto wiki as open education (FOAMed).

## Positioning

The tools are written by a practising otolaryngology resident for co-residents and nurses, from the owner's own sources and local protocols (for example the OHSU postoperative hypocalcemia protocol, verbatim). The owner vets every clinical fact. The owner is also a cochlear implant user who researches bimodal hearing, a perspective no neighbouring site can claim.

## Operating Context

- Used on phones and hospital workstations, on unreliable hospital and conference-room wifi.
- OKSAT study: recall-first questions, interactive guides, spaced repetition, all saved locally in the browser.
- Airway Rounds is run live for teams, on projectors and in teaching rooms.
- The sk.oto wiki (a separate repo) is where clinical notes are written; this site links to it.

## Capabilities and Constraints

- Static GitHub Pages site: plain HTML, CSS and vanilla JS, no build step, no framework, no third-party scripts, no trackers. Rules live in `AGENTS.md`.
- **Free and open, no login, ever.** Every tool and module stays free with no accounts.
- **Works offline at the bedside** is a commitment for the clinical tools. Today only Airway Rounds is built to run with no network; extending offline use to the other tools is an open item.
- Progress and settings stay in the visitor's browser; nothing is uploaded.
- Only the owner makes anatomy and clinical calls and vets medical content.
- Open: the CV lives in the separate `skflx/cv` repo and is not on this site yet; where it will appear is undecided.

## Brand Commitments

- Name and wordmark: `skflx.MD`; owner's name as the hero.
- Short tool names: QUIZ (OKSAT), CPT, SHINDO (Shindo Protocol), PDF, AIRWAY (Airway Rounds), WIKI (sk.oto).

## Evidence on Hand

- Real tools and content in this repo: OKSAT modules and guides, CPT table, hypocalcemia protocol, Airway Rounds question bank, PDF splitter.
- The owner's research (bimodal hearing, binaural pitch fusion; 2026 CORE Grant Resident Research Award) and publications via PubMed.
- No testimonials, usage numbers or endorsements exist; do not invent them.

## Product Principles

1. Speed to the tool beats everything on the page: two taps from anywhere.
2. Free, open and login-free, so anyone in the hospital can use it now.
3. Clinical content is source-grounded and owner-vetted; uncertainty is shown, never hidden.
4. It must keep working on bad networks and small screens.
5. Feedback is invited everywhere content can be wrong.
