# Quiz design principles

The design system behind `quiz.html`, `quiz-study.html` and `quiz-learn.html`.
Implemented as CSS custom properties in `css/quiz.css`: components consume only
tokens, never raw values, so a retheme is a one-block edit.

## 1. Principles

1. **An instrument, not a brochure.** Paper and ink, hairline rules instead of
   shadowed cards, and monospace for anything that is data (labels, counts,
   keys). Same system as the site (`css/site.css`), expressed as `--ok-*` tokens.
2. **Calm feedback.** Correct and incorrect are a deep green and a crimson, each
   with a faint tint, readable across a 100-question session in both themes.
   Neither is reused for decoration.
3. **One hue per subspecialty.** Each owns a hue (`QUIZ_SUBSPECIALTIES` in
   `js/quiz/manifest.js`), carried by module accent bars, hub ticks and concept
   chips. Colour always means something.
4. **Recall before recognition.** Every question opens on a recall gate: the stem
   alone, with **Reveal answer** (answer from memory, then self-grade) or **Show
   the choices** (answer as an MCQ). Seeing the options is a choice, not the
   default, so the tool can tell "knew it cold" from "got it with the choices".
5. **First-attempt honesty.** An answer locks on first attempt, whether recalled
   or picked. No re-answering to game the score. The first attempt is never
   overwritten. A pick or self-grade waits 1.5 s (`LOCK_MS` in
   `js/quiz/engine.js`) before it locks, with no feedback shown, so a slipped
   key or thumb can be undone (Esc) or changed; Space/Enter or leaving the item
   locks it at once.
6. **Keyboard first.** At the gate, space or enter reveals a memory attempt and
   `c` opens the choices; then 1–4 self-grade a revealed answer, or 1–9 and a–d
   select an option once the choices are open. ←/→ navigate, space/enter advance
   once answered, `u` next unanswered, `r` random, `h`/esc home. On the
   module landing, Enter begins (or continues; space still scrolls) and `r` opens a random
   question. `?` (or Keyboard shortcuts in the question map) lists every key. The
   pointer is optional. The map beside the question holds every question by section,
   coloured by its first attempt; on phones it opens from "All questions". Previous
   and Next stay at the bottom of the screen.
7. **Token-driven theming.** Light and dark (`data-theme`) and font sets
   (`data-font`) are attribute switches on `<html>`; no component knows its theme.
8. **Degrade gracefully.** The engine tolerates sparse modules (no taxonomy, no
   explanations): missing data removes UI rather than breaking it. Storage reads
   are fail-safe.
9. **Feedback colour is state, never decoration.** Inside a question, red is a
   miss and green a pass; an option letter is ink until answered, the revealed
   answer is ruled in the accent, and a self-grade keeps its own colour
   ("Got it partially" is accent, "Guessed" ochre), never a pass card. Feedback
   is a faint tint with a coloured left rule, not a filled panel. A partial is
   neither pass nor miss: it is not counted correct on first attempt, earns
   half credit in concept mastery.

## 2. Colour tokens

Values live in `css/quiz.css` (light and dark blocks). Subspecialty hues live in
`QUIZ_SUBSPECIALTIES`; changing them is an owner decision (`docs/decisions.md` §7).

| Token | Role |
|---|---|
| `--ok-bg` | canvas (paper / ink) |
| `--ok-surface` | cards, modal |
| `--ok-text` | primary text; primary buttons |
| `--ok-accent` | actions, focus, progress (audiogram blue; not red, because red is a miss: `docs/decisions.md` §5) |
| `--ok-ochre` | kickers, review-due (audiogram red) |
| `--ok-correct` | pass |
| `--ok-incorrect` | miss |

Text on a signal fill is `--on-signal` (`css/site.css`).

## 3. Typography: font themes

Three roles: `--ok-font-display` (titles, stems, numbers), `--ok-font-body`
(prose, explanations), `--ok-font-ui` (chips, kickers, controls). Two themes,
switched by `data-font` from the "Aa" topbar button; persisted only on an
explicit pick (`quiz:typeface`).

| `data-font` | Display | Body | UI | When |
|---|---|---|---|---|
| `instrument` (default) | Archivo | Archivo | IBM Plex Mono | the site's own faces; self-hosted |
| `hyperlegible` | Atkinson Hyperlegible | Atkinson Hyperlegible | Atkinson Hyperlegible | maximum legibility; self-hosted |

Both are self-hosted in `fonts/`, so Quiz makes no third-party request. Body text is at
least 15px; stems use the display face at about 1.15–1.4rem; UI and meta text is
11px or 12.5px in the UI face, so it reads as chrome, not content. Archivo has no italic
here, so `em` in titles is set upright (no faux italic).

## 4. Space, shape, motion

- One type scale, as tokens in `css/quiz.css`: `--ok-fs-xs` and `--ok-fs-sm`
  for mono UI and meta, `--ok-fs-md`, `--ok-fs-body`, `--ok-fs-lg` and `--ok-fs-h`
  for prose and controls; titles and stems keep their fluid clamp. A new size is
  a new step there, not a literal.
- Radii `--ok-radius` (4px), except pills (999px) and circles. Square is the house style.
- One content column, `--ok-maxw`, with generous bottom padding.
- Hub modules are ruled rows under a subspecialty rule, not floating cards.
- Hub topics are never folded away: every one is visible, with a jump list beside them.
- The module landing: a left mono kicker, the wide title, one
  mono facts line, then actions and the domains as ruled rows with the hue tick.
  No meter until the first answer, and then a 2px rule, not a card.
- Recall grades sit in one row, the two that send a card back set apart from the
  two that move it on.
- Motion 150–350ms ease; `fade-up` on view changes; everything honours
  `prefers-reduced-motion`.
- No drop shadows; hover is a colour or border change.

## 5. Hub signals

The hub answers one question, *what should I do next?*, with these signals and
nothing else:

- **Line** under each Guide or Questions link of a topic row: its length is how much
  there is (sections or questions, against the largest entry), and it fills in the
  subspecialty hue as work is done.
- **Continue** (only when there is one): the module or guide touched last, while
  unfinished, as the one solid panel on the page.
- **Weak concepts** (only when there are any): the lowest-accuracy concepts tried
  at least three times with a miss, each linking to the concept in the viewer.

Progress is never framed as a score, streak or badge. It is a record.

## 6. Voice

Kickers are small-caps labels ("Neurotology Module"): the subject, not the tool's name.
Explanations teach mechanism → application → pearl. Buttons are verbs ("Begin",
"Reveal answer", "Show the choices"). No exclamation marks, no
gamification chrome.

## 7. Interactive learning

`quiz-learn.html` follows the same system (`css/quiz.css` tokens;
`css/quiz-learn.css` adds only layout). Its authoring rules are in
`docs/authoring-quiz-guide.md`.

- **Predict, then reveal.** A retrieval prompt offers a box to commit an answer
  before the model answer; the typed text stays in the tab. Grades are a record
  for the learner, never a score.
- **Colour means one thing.** Callouts carry the only colour: pearl = vermilion
  (act), mechanism = blue (science), trap = crimson, hook = neutral. The guide's
  subspecialty hue marks the section number, progress bar and active chapter,
  never small text.
- **A guide never grades the module.** Questions answered in place are recorded
  in the guide's own record; the module keeps its locked first attempt and schedule.
- **Square, hairline, mono for chrome**: no shadows, no pills above headings,
  evidence and source chips in the UI face.
- **Figures are reused**: an SVG from `images/quiz/` loads as an image on its
  own white ground and is labelled schematic. Do not redraw one that exists.
