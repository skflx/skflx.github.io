# Facial feminization: where the sources differ

- **Status**: reference; nothing here blocks the guide. The owner's view (2026-12-29): surgeons do this differently, so technique differences are shown, not settled
- **Created**: 2026-12-29
- **Used by**: the `facial-feminization` guide and its same-slug module

## How each source was read

Full text: the sources without a note in the module's `meta.sources`, including two chapters the owner supplied from the *Atlas of Operative Techniques in Gender Affirmation Surgery* (Elsevier, 2023): Ch. 4 (Capitán) and Ch. 12 (Di Maggio). The two chapters describe each team's own practice, with almost no complication numbers or follow-up.

Abstract only: marked in `meta.sources`. This covers most measurement studies, so numbers 1 and 2 below rest partly on abstracts.

Operative note: chapters 3 to 6 follow Dr. Sara Yang's facial feminization note template (OHSU, supplied by the owner in December 2026), tagged `[Yang]`. It is one surgeon's technique. Single-patient findings and billing codes were left out.

Textbooks (owner's Drive): Baker, *Local Flaps in Facial Reconstruction*, Ch. 19, 20, 21, 24, and the AO manual, Ch. 2 and 7. Only the anatomy and technique sections cited were read.

No source: steps tagged `[Reasoning]`. The main ones are what to do for a dural tear, a cut mental nerve and a free chin piece. These need the owner's check most.

## Facts that disagree

| # | Question | Positions | The guide |
|---|---|---|---|
| 1 | Clearance below the mental foramen | 4.5 mm (Hwang 2005). 5 mm (Guyuron 2008, Capitán 2023). 6 mm (Ousterhout 1996, Di Maggio 2023). 7 to 8 mm (Lin 2020). They do not all measure from the same point | Trace the canal. Without a tracing, at least 6 mm, 7 to 8 mm if the chin is tall enough |
| 2 | How common is each forehead type | Type I 8 to 9%, type III 82% (Dang 2021). Type I 3 to 5% (Louis 2021). Type III 75% (Pokrowiecki forehead), 79% (Brody-Camp 2024), 93.5% (Moghadam 2024) | "About 75% to 94%" for type III |
| 3 | Safe sinus depth after setback | 5 mm is one team's selection rule. The same paper says the safe depth is unknown (Moghadam 2024) | 5 mm, named as a working rule |
| 4 | Nasofrontal angle, male and female | About 130° and 145° (Dang 2021). 119.9° and 133.5° on CT (Lee MK 2010, abstract, doi:10.1016/j.jcms.2010.02.001) | No number given |
| 5 | CT before every case | No, after 422 cases without a leak (Brody-Camp 2024). Yes (Louis 2021, Capitán 2023, Di Maggio 2023) | CT for all |
| 6 | Marginal mandibular branch below the jaw border | 19% to 39% behind the facial artery (Vrapciu 2026). 39% of sides, any branch (Marcuzzo 2020, abstract). 0 to 10 mm below the antegonial notch (AO ch. 2) | The range, and no fixed safe distance |
| 7 | Voice change after laryngochondroplasty | 29% lasting, in a voice clinic (Nuyen 2023, abstract). 23% temporary and none lasting, without stroboscopy (Istranov 2026) | Both, with the bias of each. No rate for the patient |
| 8 | Complications of jaw angle reduction | 5.87% stated, but the cases listed add up to 11 of 528, about 2% (Chen 2018, abstract) | The stated rate, with this mismatch |

## Questions for Dr. Yang

Her note does not settle these. Each is marked in red in the guide.

1. Sinus marks "exaggerated by 3 mm to allow for bone to bone contact": outside or inside the sinus edge? Chapter 1 teaches a cut inside the edge.
2. "Middle crest", removed with a rongeur: the partition between the two sinuses?
3. "Mental crease" for the neck incision: that name usually means the fold between lip and chin. Submental or cervicomental crease?
4. Open rhinoplasty and lip lift: in one operation, or staged?
5. The note lists a face and neck lift but has no steps for it.

## Technique that varies by surgeon (no decision needed)

| Question | Ways |
|---|---|
| Choose the operation | By type (Dang 2021, Moghadam 2024). Setback for every forehead (Capitán 2023) |
| Sinus mucosa | Keep undamaged mucosa (Capitán 2023). Strip it and leave the duct open (Di Maggio 2023). Ablate only a small sinus (Pokrowiecki forehead; not in the guide) |
| Forehead fixation | Screws or plates, mesh for gaps (Capitán 2023, Louis 2021). Two small plates (Pokrowiecki forehead). One screw each side of the cut (Lee 2022). No plates (Di Maggio 2023) |
| Upper outer rim | Burr (Louis 2021, Capitán 2023). Cut (Pokrowiecki forehead, Di Maggio 2023) |
| Narrow the chin | Usual step (Pokrowiecki chin). Often not needed (Fodor 2025) |
| Shorten the chin | Lower border (Capitán 2023). Middle strip (Guyuron 2008, Di Maggio 2023) |
| Chin approach | Mouth (Guyuron 2008, Capitán 2023). Under the chin (Di Maggio 2023) |
| Plate three pieces or trim the sides | Bao 2026 compares both, not randomized |
| Plane at the temple | Under the superficial layer of the deep temporal fascia (Yang, Baker ch. 24 near the arch). Not between its layers, because of hollowing (Vaca 2017, abstract) |
| Muscles under the chin | Keep the front lower attachment (AO ch. 7). Release and sew back through drill holes (Yang) |
| Find the anterior commissure | Diamond mark on the cartilage (Yang, Adams 1999). Needle and flexible scope (Nuyen 2023, for diagnosis) |

Hairline bevel, arcus marginalis release and frontal branch distances are in `2026-12-22-brow-lift-source-conflicts.md`.

## Figures to vet

Drawn by `tools/ffs-figures.py` from the BodyParts3D skull (CC BY 4.0). Changed from the source model: brow ridge enlarged, frontal sinus carved in, chin lengthened, nerve canal drawn by hand. Please check the sinus outline, the osteotomy lines and the course of the canal. `jaw-angle.webp` (`tools/jaw-angle-figure.py`) adds a hand-drawn canal, facial artery, masseter outline, marginal mandibular branch and cut.

Hand-drawn SVG schematics: `chin-muscles*` (muscle shapes and attachments) and `larynx*` (gap between the thyroepiglottic and vocal ligaments, and the 4 mm limit).
