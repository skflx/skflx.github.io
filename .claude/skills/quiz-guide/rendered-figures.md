# Rendered bone figures: how to repeat, change and improve them

Use this when a figure depends on true bone shape (osteotomies, plates, a sinus, a nerve canal). For skin, flaps and
incisions, a drawn SVG is quicker. The shared helpers are in `tools/bone_figures.py`. Each topic has its own script beside it:
`tools/ffs-figures.py` (facial feminization; cuts and moves bone), `tools/jaw-angle-figure.py`, `tools/mandible-figures.py`, `tools/midface-figures.py`
and `tools/orbit-figures.py` (lines, plates and tinted bones on the whole skull).

## How it works

1. Load real bone meshes from BodyParts3D. Coordinates are millimetres: x to the patient's left, y back, z up.
2. Change the bone with solid cuts (`manifold3d`): split, subtract, move.
3. Render the scene (`vtk`) from a fixed camera, with soft shading in the creases.
4. Project 3D points to the picture with the same camera, so lines and labels land on the anatomy.
5. Put labels over the render as SVG text, then save the whole picture as WebP through Chromium at double size.

`check-data` refuses an SVG with an embedded picture. That is why the last step saves WebP. Do not loosen the check.

## Set up

Needs about 1 GB of disk. Work in the scratchpad, never in the repo.

```bash
apt-get install -y libosmesa6 libegl1 libgl1-mesa-dri        # run apt-get update first if this fails
python3 -m venv venv && venv/bin/pip install vtk==9.7.3 trimesh==5.2.6 manifold3d==4.0.0 scipy==1.18.1 rtree==1.4.1 pillow==13.0.0 numpy==2.6.0
mkdir bp3d && cd bp3d
B=https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST
curl -sSO $B/isa_parts_list_e.txt; curl -sSO $B/isa_element_parts.txt; curl -sS -o isa.zip $B/isa_BP3D_4.0_obj_99.zip
unzip -q isa.zip      # must leave a folder isa_BP3D_4.0_obj_99/ beside the two lists
cd .. && mkdir out && venv/bin/python <repo>/tools/ffs-figures.py bp3d out        # all figures, under a minute
```

Add `fig_risk`, `fig_steps`, `fig_section` or `fig_chin` to draw one group. Write to a scratch folder, look, then copy the
files in. Before any change, run it untouched: it should match the files in the repo.

## Change a facial feminization figure

| To change | Edit |
|---|---|
| A label or its position | `T(x, y, text)` in that figure's function, in picture units |
| A leader line | `L(from, to)`; give `to` as `P((x, y, z))` so it follows the bone |
| The view | the camera: position, point looked at, and half the visible height in mm |
| Size of the brow ridge | the number passed to `bone()`: 6 is the male ridge, 0.8 the result |
| Size or shape of the sinus | the list of ellipsoids in `blob()` |
| Osteotomy distance from the sinus edge | the scale in `win(.88)`: 1 is the sinus edge |
| Chin length | 1.35 in `stretch()` |
| Level of the chin cut | `PT` and `NRM` |
| Width of the chin block | `w`, half the width in mm |
| Nerve canal course | the points in `ian()` and in `k` inside `fig_chin()` |

## Start a new figure

- Search `isa_parts_list_e.txt` for the part. It has bones, teeth, nerves, vessels and muscles, and names are exact.
- Start the script with `from bone_figures import *`. `hit()` finds the bone surface along a direction, `trace()` lays a line
  on the bone and drops the hidden parts, `miniplate()` lays a plate on it, `shot()` renders and returns the projection.
- After changing `tools/bone_figures.py`, run every script again and compare the pictures with the ones in the repo.
- Check the anatomy against the module's own text first. Where the two disagree, leave the text alone and tell the owner.
- Look at operative photographs and book figures first for exposure and angle. Never trace or commit them.
- List each file in the slug's `ATTRIBUTION.md`, add the slug to `ATTRIBUTED` in `tools/check-data.mjs`, and put the credit
  in each caption: "BodyParts3D, © The Database Center for Life Science, CC BY 4.0, modified".
- Say in the caption (or at the end of the question's `detailed`) what is not from the model, wrapped in `[[vet|…]]`: it shows
  in red while the guide or module is a Draft, and is listed in issue #538 until the owner confirms it (`docs/decisions.md` §9).

## What went wrong, and the fix

- **New figures looked glossy and used extra colours beside the shipped ones.** Before drawing, put `jaw-angle.webp`, `chin-risk.webp`
  and `larynx.svg` (`images/quiz/facial-feminization/`) on one sheet with the draft: matte shading, white background, and
  soft colours, which the owner prefers (2026-12-30): artery `#b4574d`, nerve `#d9bb6c`, vein `#a3b1c9`, dura `#dddbd3`. Blue areas mean
  vein only, and `#941b1b` a cut or limit. Tell routes apart by number, not by colour.
- **The skull has no frontal sinus and no mandibular canal.** Both were made up from measurements. Check that the space you
  need exists in the mesh before planning the figure.
- **The canal is drawn twice**, once as a tube and once as a dashed line. Change both or they will disagree.
- **Lines fell onto the orbital roof.** Find the front surface with a ray from the front, and reject points too far back.
- **The BodyParts3D larynx and floor of the mouth are wrong.** The vocal ligament meets the cartilage near the notch, not halfway
  down, and the suprahyoid muscles attach about 10 mm too high. Draw these as SVG schematics.
- **Labels drifted off the anatomy** when read from the render window after it closed. Compute the projection instead.
- **The bone plate stuck out after setback.** It has to be reshaped to the new contour, not only moved back, as in surgery.
- **A rendered figure passed on this machine and failed in CI**, because `check-data` reads only tracked files. Run
  `git add` before `node tools/verify.mjs`.
- **A band went up the orbital rim when it should have followed the zygomatic arch.** Its points were picked in one view and drawn in
  another. Pick points in the view the figure uses, and check that each named structure has its line.
- **A plate screw landed on the fracture line.** `miniplate()` puts screws at 0, 3/8, 5/8 and 1 of its length, so centre the
  plate on the fracture.
- **`trace()` leaves short stubs** where a line dips behind an edge. Drop runs shorter than about 5 units.
- **Tinting regions by position leaves slivers.** Assign the regions in order, each taking a share of what is left, and let
  the last one take the remainder.
- **When subagents draw the figures**, give each its own script and folder, keep the shared files to yourself, and look at every
  picture yourself. The band and screw problems above were found that way, not by the worker.
- Look at every figure on one contact sheet, then in the page at phone width. Labels smaller than 14 units are hard to read
  in a `layers` block on a phone.

## Layers, labels and soft tissue

`tools/orbital-floor-figures.py` and `tools/orbital-floor-sections.py` are the examples.

- Save the bare render as the base, each tissue as its own transparent WebP, and the names as a separate SVG. The reader can
  then switch names off to test themselves, and the text stays sharp.
- Split the names by depth. A name whose structure is hidden points at the wrong thing.
- Shape missing soft tissue (fat, septum, tendons, skin) over the mesh from published descriptions, and mark it `[[vet|…]]`.
- Cut the mesh before you trust it for a section. The BodyParts3D maxilla is nearly solid, with no real sinus or thin floor,
  so the orbital sections are drawn by hand over traced outlines of the parts that are right.

## Worth improving next

- The background is always white, which is bright in dark theme. Try a transparent background.
- The older figures have labels in the picture and no soft tissue. Redo them the way described under "Layers".
- Add the variations the guide describes but does not show: burring only, shortening the chin by either method, a
  supraorbital foramen beside a notch.
- Shape the sinus and canal from an openly licensed CT instead of by hand. The skull-base atlas CT is not cleared for this.
