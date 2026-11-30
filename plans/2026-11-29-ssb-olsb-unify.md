# Spec: unify SSB and OLSB (2026-11-29, frozen)

> **Frozen; decided by Dec 15, 2026 (#421):** useful tool or retired.  No work package starts until then. Status lives in the parent
> issue (`plans/README.md`). This file holds the target, the decisions to make first, and the order.

## While frozen

Only these land on `ssb.html`, `OLSB.html`, `js/ssb/`, `js/olsb/`, `ssb/`, `tbone/` and their pipelines:
bug fixes, deletions, and edits that come out of the owner's vetting. No new features, data, stages,
specimens or pipeline steps. The SSB Scope stage is **on hold**: it stays as it is, labelled on the page.

## Today

| | SSB (`ssb.html`) | OLSB (`OLSB.html`) |
|---|---|---|
| Region | sinus and skull base | middle ear, mastoid, IAC |
| Geometry | generated from UW CT (`tools/ssb-pipeline/`) | procedural, in mm (`js/olsb/volume.js`) |
| Ids | typed graph, `ssb/content/` | glossary, `js/olsb/glossary.js` |
| Views | Specimen, CT, Scope (on hold) | 3D model, 2D dioramas, Real CT |
| Shared already | `ct.json` v1 header and the generic functions of `js/ssb/volume.js` (`plans/2026-11-09-ear-truth-concordance.md` C2, C4) | |

Two three.js viewers, two id schemes, two pipelines, two CT folders, two test paths.

## Target

One viewer, SSB's shell (stage switch, tree, search, panel, CT stage), holding two specimens: the sinus
head and the temporal bone. One id space. One test suite. This reverses C1 and C4 of the ear-truth spec;
that is the point.

## Decisions before any WP (owner)

- **U1, id space.** Recommended: glossary ids become SSB graph nodes with the same ids (no rename; guides
  and `#sel=` links keep working), and `check-data` fails on a collision. The glossary file then goes.
- **U2, OLSB geometry.** Keep the procedural model as the temporal-bone specimen (drill states survive), or
  replace it with a segmented real CT (ZETA, #244) once that is accepted.
- **U3, 2D dioramas.** Keep as the no-WebGL fallback, or delete.
- **U4, URLs.** `OLSB.html` is linked by guides' hotspot blocks and by `atlas.html`. Keep it as the
  temporal-bone entry of the shared viewer, or retire it (delete, no stub) and repoint the links.

## Order once unfrozen

1. U1 id merge, with its `check-data` rule. Nothing visible changes.
2. The temporal-bone specimen loads in SSB's shell behind a hash key; OLSB's tests move into `test-ssb.mjs`.
3. Parity check by the owner; then U3 and U4 as decided.
4. Delete what the shared viewer replaced, and its docs, in the same change.
