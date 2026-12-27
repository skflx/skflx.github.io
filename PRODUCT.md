# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: residents using the tools.** Otolaryngology residents and trainees, often on a phone on call or between cases, or at a desk studying. They come for a tool (Quiz, CPT, Shindo, PDF, the Wiki) and want it in as few taps as possible.
- **Also primary: nurses.** Bedside nurses are the audience for Airway (head, neck and airway quiz) and for the owner's bedside airway teaching.
- Evaluators (faculty, fellowship programs) and the cochlear implant community are not target audiences. The personal pages still need to leave any visitor knowing who the owner is.

## Product Purpose

skflx.github.io is the personal site of an otolaryngology resident and a set of free clinical study and workflow tools built for residents and nurses. Success means:

- A resident reaches any tool in two taps, even mid-shift.
- Study continues across visits: Quiz progress is still there when someone returns (stored in their browser, no login).
- A visitor leaves knowing who the owner is: training, the hearing-loss and cochlear implant story, and research focus.
- Corrections and suggestions come back through the feedback widget, improving Quiz and the Wiki as open education (FOAMed).

## Positioning

The tools are written by a practising otolaryngology resident for co-residents and nurses, from the owner's own sources and local protocols (for example the OHSU postoperative hypocalcemia protocol, verbatim). The owner vets every clinical fact. The owner is also a cochlear implant user who researches bimodal hearing, a perspective no neighbouring site can claim.

## Operating Context

- Used on phones and hospital workstations, on unreliable hospital and conference-room wifi.
- Quiz: recall-first questions and interactive guides, with progress saved locally in the browser.
- Airway is run live for teams, on projectors and in teaching rooms.
- The Wiki (a separate repo) publishes the owner's clinical notes; this site links to it.

## Capabilities and Constraints

- Static GitHub Pages site: plain HTML, CSS and vanilla JS, no build step, no framework, no third-party scripts; the one analytics is GoatCounter page counts (`docs/security.md` rule 7). Rules live in `AGENTS.md`.
- **Free and open, no login, ever.** Every tool and module stays free with no accounts.
- **Works offline at the bedside** is a commitment for the clinical tools. Today only Airway is built to run with no network; extending offline use to the other tools is an open item.
- Progress and settings stay in the visitor's browser; nothing is uploaded.
- Only the owner makes anatomy and clinical calls and vets medical content.
- The CV (`cv.html`, `cv-timeline.html`, `documents/cv.pdf`) is generated from the private `skflx/cv` repo, which stays private.

## Brand Commitments

- Name and wordmark: `skflx.MD`, also the hero; the owner's name opens from its dot.
- One name per tool: Quiz, Wiki, Airway, Shindo, CPT, PDF (`AGENTS.md`, Names).

## Evidence on Hand

- Real tools and content in this repo: Quiz modules and guides, CPT table, hypocalcemia protocol, needle and suture reference, Airway question bank, PDF splitter.
- The owner's research (bimodal hearing, binaural pitch fusion; 2026 CORE Grant Resident Research Award) and publications via PubMed.
- No testimonials, usage numbers or endorsements exist; do not invent them.

## Product Principles

1. Speed to the tool beats everything on the page: two taps from anywhere.
2. Free, open and login-free, so anyone in the hospital can use it now.
3. Clinical content is source-grounded and owner-vetted; uncertainty is shown, never hidden.
4. It must keep working on bad networks and small screens.
5. Feedback is invited everywhere content can be wrong.
