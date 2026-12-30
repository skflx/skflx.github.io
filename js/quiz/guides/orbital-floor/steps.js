/* =============================================================
   Critical steps
   Quiz · Interactive learning · orbital-floor · chapter 4
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'steps',
    title: 'Critical steps',
    kicker: '4 · Critical steps',
    review: 'draft',
    lede: 'Get to bone, stay on bone, bring all the tissue back, and find solid bone behind the hole. Then the implant has something to rest on.',
    src: 'AO 2012 · Blessing 2021 · Giraddi 2012',
    tldr: [
        'Do forced duction first, so you know how tight the eye was.',
        'Cut periosteum on the front of the rim. Stay under it all the way back.',
        'See the whole edge of the hole before you choose an implant.',
        'To find the ledge, follow the back wall of the sinus upward until it turns into a shelf.',
        'The implant rests on bone in front and behind, and rises behind the eyeball.',
        'Repeat forced duction with the implant in. If it is tighter, take the implant out.',
    ],
    sections: [
        {
            id: 'st-reach',
            n: '4.1',
            title: 'Set up, and get to the edge of the hole',
            blocks: [
                { t: 'p', x: 'Step through the operation once. Each picture is a side view of the right orbit, front of the face to the left.' },
                {
                    t: 'layers',
                    id: 'st-op',
                    alt: 'Six side views of a floor repair: tissue hanging into the sinus; the preseptal route to the rim; periosteum raised to the edge of the hole; tissue lifted by a malleable retractor; an elevator following the back wall of the sinus up to the ledge; the implant resting on bone in front and on the ledge behind.',
                    base: 'images/quiz/orbital-floor/op-1.svg',
                    mode: 'step',
                    layers: [
                        { id: 'op1', label: '1. The problem', src: 'images/quiz/orbital-floor/op-1.svg' },
                        { id: 'op2', label: '2. Reach the rim', src: 'images/quiz/orbital-floor/op-2.svg' },
                        { id: 'op3', label: '3. Raise the periosteum', src: 'images/quiz/orbital-floor/op-3.svg' },
                        { id: 'op4', label: '4. Bring the tissue back', src: 'images/quiz/orbital-floor/op-4.svg' },
                        { id: 'op5', label: '5. Find the ledge', src: 'images/quiz/orbital-floor/op-5.svg' },
                        { id: 'op6', label: '6. Seat the implant', src: 'images/quiz/orbital-floor/op-6.svg' },
                    ],
                    cap: '[[vet|Schematic. The fracture, sinus, eyelid layers, instruments and implant are drawn by hand.]] Eyeball, muscles, optic nerve, rim and ledge traced from BodyParts3D, © The Database Center for Life Science, CC BY 4.0, modified.',
                },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Forced duction, both eyes.** Hold the conjunctiva and Tenon layer near the limbus and rotate the eye in each direction, above all up and down. Compare the sides. Tell anesthesia first, because traction can slow the heart.' },
                        { n: '2', x: '**Choose the route and expose the rim** (chapter 3).' },
                        { n: '3', x: '**Cut the periosteum on the front of the rim,** just below its edge. [[vet|This position keeps the cut away from the septum, which joins the periosteum at the edge.]] [[src|Reasoning]]' },
                        { n: '4', x: '**Lift periosteum over the rim and back along the floor.** The floor dips just behind the rim, so point the elevator down first. [[src|AO 2012]] At risk: pushing through thin floor.' },
                        { n: '5', x: '**Find the infraorbital nerve** lateral to the hole and keep it in view. At risk: nerve and its orbital artery.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why test forced duction before the incision?', a: 'It gives a baseline. Without it you cannot tell whether later tightness comes from swelling, from tissue still trapped, or from your implant.' },
                { t: 'check', id: 'c2', q: 'You cross the rim and push the elevator straight back. What goes wrong?', a: 'The floor dips behind the rim, so you leave the bone and enter orbital fat. Follow the dip down first.' },
                {
                    t: 'sequence',
                    id: 's1',
                    q: 'Order the exposure.',
                    items: ['Baseline forced duction', 'Expose the front of the rim', 'Cut periosteum', 'Lift periosteum over the rim', 'Reach the front edge of the hole'],
                },
                { t: 'practice', refs: ['orbit-noe-trauma:q45'] },
            ],
            drill: [{ m: 'orbit-noe-trauma', c: ['floor-steps'] }],
        },
        {
            id: 'st-free',
            n: '4.2',
            title: 'Bring the tissue back and find the ledge',
            blocks: [
                {
                    t: 'steps',
                    items: [
                        { n: '6', x: '**Work around the hole on solid bone.** Expose the lateral, medial and front edges before you pull anything out of the sinus.' },
                        { n: '7', x: '**Lift the tissue out hand over hand.** Suction in one hand, elevator in the other, moving a malleable retractor under the tissue as it comes up. [[src|Blessing 2021]] Do not pull with toothed forceps.' },
                        { n: '8', x: '**In a trapdoor, open the crack first.** Press the bone edge down or remove a small piece, then release the muscle. Pulling it through a closed crack can tear it. [[src|Reasoning]]' },
                        { n: '9', x: '**Follow the hole back to solid bone.** If you do not see it, put a fine elevator into the sinus, touch its back wall, and slide up until the wall turns into a shelf. That shelf is the ledge. [[src|AO 2012]] The inferior rectus lies just inside the fat above it.' },
                        { n: '10', x: '**Clear the ledge** enough to rest an implant on it, then stop. At risk: optic nerve and the vessels at the back.' },
                        { n: '11', x: '**Repeat forced duction** now that the tissue is free. [[src|Reasoning]] It should match the other eye.' },
                    ],
                },
                { t: 'p', x: 'The ledge can be damaged too. In a series of 34 orbits with severe defects it was missing in 82%, and the strut was disrupted in 68%. [[src|Blessing 2021]] These were referred severe cases, so the figures do not apply to ordinary blowouts. Chapter 5 covers what to do.' },
                { t: 'p', x: '**Bleeding:** warm wet packing and time first. Use bipolar cautery on a vessel you can see. Check along the infraorbital groove before you place the implant. [[src|Hwang 2014]] [[vet|Avoid cautery near the optic nerve.]]' },
                { t: 'check', id: 'c1', q: 'You see fat at the back of the defect and no bone. How do you find the ledge?', a: 'Pass a fine elevator into the sinus, touch the back wall, and slide it upward until it meets a shelf. Lift the fat off that shelf.' },
                { t: 'check', id: 'c2', q: 'Forced duction is still tight after you think everything is free. What do you do?', a: 'Go around the hole again, above all at the back and along the infraorbital nerve. Do not cover the hole with an implant yet.' },
                { t: 'practice', refs: ['orbit-noe-trauma:q44'] },
            ],
            drill: [{ m: 'orbit-noe-trauma', c: ['floor-ledge', 'floor-steps', 'entrapment'] }],
        },
        {
            id: 'st-implant',
            n: '4.3',
            title: 'Choose the implant',
            blocks: [
                { t: 'p', x: 'Decide by support first, then by age. No material has been shown to be best: a review of 48 studies and 3,475 repairs found too little evidence to prefer one. [[src|Avashia 2012]]' },
                {
                    t: 'table',
                    head: ['Defect', 'What the implant has to do', 'Options'],
                    rows: [
                        ['**Small, bone all around**', 'Keep tissue out of the sinus', 'Thin sheet that overlaps the edges by 3 to 4 mm. It often needs no screws [[src|AO 2012]]'],
                        ['**Large, ledge present**', 'Hold its shape across the gap and rise at the back', 'Titanium mesh, porous polyethylene with or without titanium, bone graft'],
                        ['**Large, ledge missing**', 'Carry the load from the front', 'Rigid, shaped plate fixed at the rim [[src|AO 2012]]'],
                        ['**Floor and medial wall**', 'Rebuild both walls and the angle between them', 'Preformed or patient-specific plate, or two pieces'],
                        ['**Child**', 'Free the muscle. Cover the gap if there is one', 'Often a resorbable sheet'],
                    ],
                },
                { t: 'p', x: 'AO names one main error: a thin flexible sheet across a large defect. It sags and the volume is not restored. [[src|AO 2012]]' },
                {
                    t: 'call', k: 'mech', label: 'Resorbable or permanent in children?',
                    blocks: [
                        { t: 'p', x: 'A review of 14 studies and 248 children found the least enophthalmos with resorbable implants (5.8%) and also the most double vision (26.4%). Permanent implants had 13.7% and 4.1%. [[src|Azzi 2018]] The groups were not matched. Children with trapped muscle, who are more likely to have double vision, may have received resorbable sheets more often. These rates do not show that a material caused either problem.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why does a thin resorbable sheet fail in a large defect with no ledge?', a: 'It has no support at the back and is not stiff enough to span the gap. It sags into the sinus.' },
                { t: 'check', id: 'c2', q: 'A small hole has bone on all sides. How much should the sheet overlap?', a: 'About 3 to 4 mm.' },
                { t: 'practice', refs: ['orbit-noe-trauma:q46', 'orbit-noe-trauma:q14'] },
            ],
            drill: [{ m: 'orbit-noe-trauma', c: ['materials'] }],
        },
        {
            id: 'st-seat',
            n: '4.4',
            title: 'Seat it, check it, close',
            blocks: [
                {
                    t: 'layers',
                    id: 'st-top',
                    alt: 'The right orbital floor from above with a hole medial to the infraorbital nerve. One implant covers the hole and reaches the posterior ledge. Another stops short and leaves the back of the hole open.',
                    base: 'images/quiz/orbital-floor/floor-bone.webp',
                    mode: 'toggle',
                    on: ['hole', 'seated'],
                    layers: [
                        { id: 'hole', label: 'Defect', src: 'images/quiz/orbital-floor/repair-hole.svg' },
                        { id: 'seated', label: 'Implant on the ledge', src: 'images/quiz/orbital-floor/repair-seated.svg' },
                        { id: 'short', label: 'Implant too short', src: 'images/quiz/orbital-floor/repair-short.svg' },
                    ],
                    cap: 'View from above, front of the face at the bottom. Show one implant at a time. [[vet|Schematic. The defect and implants are drawn by hand.]] Bone: BodyParts3D, © The Database Center for Life Science, CC BY 4.0, modified.',
                },
                {
                    t: 'steps',
                    items: [
                        { n: '12', x: '**Hold all tissue up** and slide the implant in over the ledge. Look at every edge for fat or muscle caught under it.' },
                        { n: '13', x: '**Check the shape.** It should rise behind the eyeball and toward the medial wall.' },
                        { n: '14', x: '**Keep it behind the rim.** An implant placed too far forward tips its back edge up toward the apex. [[src|Blessing 2021]]' },
                        { n: '15', x: '**Fix it if it can move,** with one or two screws near the rim. [[src|Reasoning]]' },
                        { n: '16', x: '**Forced duction again,** compared with the other side. We always do this at the end of the case. [[src|Owner]] If it is tighter, take the implant out and look for caught tissue.' },
                        { n: '17', x: '**Look at the eye from above and in front.** AO accepts an eye that sits 2 to 3 mm too far forward, because swelling will settle. It should not sit too high. [[src|AO 2012]]' },
                        { n: '18', x: '**Check the pupil** and compare it with the start of the case. [[src|Reasoning]]' },
                        { n: '19', x: '**Close.** Resuspend the cheek tissue if you lifted it. [[src|AO 2012]] Close conjunctiva with a few fine absorbable sutures, or leave it open in small incisions. [[src|P7]] Do not sew the septum. Repair the lateral canthus if you cut it.' },
                    ],
                },
                {
                    t: 'call', k: 'hook', label: 'Surgeons differ: scan during surgery?',
                    blocks: [
                        { t: 'p', x: 'In a series of 23 cheekbone and orbital repairs, a scan in the operating room showed that the surgeon’s judgment was wrong in 8. [[src|Sharma 2021]] The series is small and has no comparison group. In the survey, 64.8% did not image routinely after surgery. [[src|Perez 2025]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Forced duction was free before the implant and is tight after it. What does this mean?', a: 'Tissue is caught under or behind the implant, or the implant presses on a muscle. Take it out, free the tissue, and place it again.' },
                { t: 'check', id: 'c2', q: 'You trim the implant so that it sits flush with the front of the rim. What can happen at the back?', a: 'The back edge can tip up toward the orbital apex and press on the tissue there. Move the implant back so it sits behind the rim.' },
                { t: 'practice', refs: ['orbit-noe-trauma:q52', 'orbit-noe-trauma:q37'] },
            ],
            drill: [{ m: 'orbit-noe-trauma', c: ['floor-steps', 'case-floor'] }],
        },
        {
            id: 'st-after',
            n: '4.5',
            title: 'After the operation',
            blocks: [
                {
                    t: 'table',
                    head: ['Do', 'Why'],
                    rows: [
                        ['**Test vision and pupils** as the patient wakes, 1 to 4 hours later, and the next morning [[src|Park 2021]]', 'In a series of 426 repairs, 5 had orbital hemorrhage, from 4 hours to 12 days after surgery'],
                        ['**Ask about pain, pressure and vision** at each check, and teach the patient the same warning signs', 'Most of these patients go home before late bleeding would show'],
                        ['**Usual sinus precautions**, including no nose blowing or straining [[src|Owner]]', 'One late hemorrhage followed straining [[src|Blessing 2021]]. Air can also be forced into the orbit'],
                        ['**Antibiotics around the operation, not for days after**', 'Longer courses did not lower infection in pooled data. Only 377 of those patients had orbital fractures [[src|Delaplain 2020]]'],
                        ['**Measure eye movement and position** at follow-up', 'Double vision often improves over weeks. Enophthalmos may show only when swelling is gone'],
                        ['**CT** if movement, vision or position is worse than expected', 'It shows a poorly placed implant'],
                    ],
                },
                { t: 'p', x: 'Do not repeat forced duction in clinic. Test movement by asking the patient to look in each direction. [[src|Owner]]' },
                { t: 'p', x: 'Practice varies here. In the survey, 54.1% gave antibiotics after surgery for less than a week. [[src|Perez 2025]] Ask your attending how long sinus precautions last. No source read here sets the time.' },
                { t: 'check', id: 'c1', q: 'A nurse reports that the patient has strong pain and now sees only light. What do you do first?', a: 'Go to the bedside. Check vision, pupil and tension of the orbit. If they fit a hematoma, do the canthotomy and cantholysis before any scan.' },
                { t: 'check', id: 'c2', q: 'Why is the antibiotic evidence weaker for the orbit than for the mandible?', a: 'Only 6 studies with 377 orbital patients were pooled. Infection is rare, so a small difference could be missed.' },
                { t: 'practice', refs: ['orbit-noe-trauma:q12'] },
            ],
            drill: [{ m: 'orbit-noe-trauma', c: ['repair-complications', 'orbital-emergencies'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['orbital-floor/steps'] = window.__QUIZ_CHAPTER;
