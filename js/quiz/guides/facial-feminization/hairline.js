/* =============================================================
   Forehead, step by step (Dr. Yang)
   Quiz · Interactive learning · facial-feminization · chapter 3
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'hairline',
    title: 'Forehead, step by step (Dr. Yang)',
    kicker: '3 · Dr. Yang’s forehead',
    review: 'draft',
    lede: 'Dr. Sara Yang’s forehead operation from the hairline incision to the last suture. Chapter 1 covers when to set back the sinus. This chapter covers how she does it, and which layer you are in at each step.',
    src: 'Yang · Baker ch. 20, 21, 24 · Vaca 2017',
    tldr: [
        'Middle of the forehead: Dr. Yang goes under the galea. Temple: she goes under the superficial layer of the deep temporal fascia. Others stay on top of it.',
        'The frontal branch of the facial nerve is in the temporoparietal fascia, which is the galea continued into the temple. Stay deep to it.',
        'Raise the pericranium as its own flap. It later covers the bone and holds the brow sutures.',
        'The galea carries the closing tension, not the skin. Tension on the skin costs hair.',
    ],
    sections: [
        {
            id: 'hl-planes',
            n: '3.1',
            title: 'Which layer you are in',
            ref: ['FPRS/Scalp laceration repair requires layered subgaleal and galeal closure with galeatomy to achieve tension-free closure', 'FPRS/Pitanguy\'s line defines the danger zone for the frontal branch of the facial nerve'],
            blocks: [
                { t: 'p', x: 'Before you read on: name the layers from skin to bone in the midline, then again at the temple, a little above the zygomatic arch.' },
                {
                    t: 'table',
                    head: ['Midline forehead', 'Temple', 'What it carries'],
                    rows: [
                        ['Skin and fat', 'Skin and fat', 'Hair follicles. Over the forehead, the superficial sensory branches. [[src|Baker ch. 21]]'],
                        ['**Galea**, wrapped around frontalis', '**Temporoparietal fascia**', 'At the temple: superficial temporal artery and the **frontal branch of the facial nerve**. [[src|Baker ch. 24]]'],
                        ['Loose areolar tissue', 'Loose areolar tissue', 'Almost nothing. It opens with a finger. [[src|Baker ch. 24]]'],
                        ['**Pericranium**', '**Deep temporal fascia**. A few centimeters above the arch it splits into a superficial and a deep layer, with fat between. [[src|Baker ch. 24]]', 'Pericranium has its own blood supply, so it survives as a flap. [[src|Baker ch. 24]]'],
                        ['Bone', 'Temporalis, then bone', ''],
                    ],
                },
                {
                    t: 'figure',
                    src: 'images/quiz/brow-lift/temporal-line.svg',
                    alt: 'Cross-section from the forehead on the left to the temple on the right. A deep route runs under the galea, stops at the fused temporal line, then continues on the deep temporal fascia below the temporal branch.',
                    label: 'From forehead to temple',
                    cap: 'Schematic, shared with the brow lift guide. Dr. Yang’s route is the deep one, but at the temple she goes one layer deeper than drawn: under the superficial layer of the deep temporal fascia. The layers are fused at the temporal line, so you have to release them there to join the two pockets.',
                },
                { t: 'neighbors', id: 'hl-tpf-nb', g: 'tpf', label: 'Fill in what lies around the temporoparietal fascia' },
                { t: 'ul', items: [
                    '**Where the nerve is easiest to injure:** at the zygomatic arch. The temporoparietal fascia, the superficial layer of the deep temporal fascia and the periosteum fuse there, so there is no loose layer to stay in. [[src|Baker ch. 24]]',
                    '**Where it crosses:** 3 to 5 branches cross the middle of the arch, about 2 cm behind its front end and about a fingerbreadth behind the lateral orbital rim. The last one is about 1.8 cm in front of the helix. [[src|Baker ch. 20]]',
                    '**Where it ends:** it enters frontalis from the deep surface. [[src|Baker ch. 21]]',
                ] },
                {
                    t: 'call', k: 'hook', label: 'Surgeons differ: how deep to go at the temple',
                    blocks: [
                        { t: 'ul', items: [
                            '**Under the superficial layer of the deep temporal fascia.** Dr. Yang lifts all fascia off the deep layer. [[src|Yang]] Baker advises the same plane near the arch, because the nerve then stays in the flap. [[src|Baker ch. 24]]',
                            '**On top of the deep temporal fascia.** A systematic review advises against going between its two layers or through the fat there, because the temple can hollow afterwards. [[src|Vaca 2017]]',
                        ] },
                        { t: 'p', x: '**Shared goal:** the nerve stays in the flap. The deeper plane adds a layer between you and the nerve. The cost is a higher chance of temporal hollowing. If you go deeper, leave the fat pad alone. [[src|Reasoning]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'You are under the galea in the midline. Which layer is its continuation at the temple, and what runs in it?', a: 'The temporoparietal fascia. It carries the superficial temporal artery and the frontal branch of the facial nerve. Stay deep to it.' },
                { t: 'check', id: 'c2', q: 'Why is the zygomatic arch the most dangerous place for the frontal branch?', a: 'The layers fuse on the arch. The loose tissue that separates the nerve from the deep fascia is gone.' },
                { t: 'practice', refs: ['facial-feminization:q25', 'facial-feminization:q26'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['hl-planes'] }, { m: 'brow-lift', c: ['temporal-branch', 'temporal-line'] }],
        },
        {
            id: 'hl-expose',
            n: '3.2',
            title: 'Open and expose',
            ref: ['FPRS/Scalp laceration repair requires layered subgaleal and galeal closure with galeatomy to achieve tension-free closure'],
            blocks: [
                { t: 'p', x: '**Say the steps before you read on.** For each one, name what can be injured.' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Infiltrate the scalp** before draping. The mix is 1 mg epinephrine and tranexamic acid in 200 mL saline. The note leaves the volume injected blank. [[src|Yang]]' },
                        { n: '2', x: '**Cut 2 to 3 follicles behind the hairline,** with the blade beveled. [[src|Yang]] The bulbs stay on the scalp side and hair grows through the scar. At risk: hair, if the bevel is wrong. See the brow lift guide.' },
                        { n: '3', x: '**Turn down into the temple** as a vertical line at the level of the helical root. Hold the blade perpendicular to the scalp here, so it does not cut across follicles. Raney clips on the edges. [[src|Yang]]' },
                        { n: '4', x: '**Raise the middle of the flap under the galea** down to the supraorbital region, with blunt dissection and curved iris scissors. [[src|Yang]]' },
                        { n: '5', x: '**Raise the sides on the deep layer of the deep temporal fascia.** [[src|Yang]] At risk: frontal branch, in the flap above you.' },
                        { n: '6', x: '**Raise a large pericranial flap** with a 15 blade and a no. 9 periosteal elevator, to the orbital rims. [[src|Yang]] Do not button-hole it. You need it at closure. [[src|Reasoning]]' },
                        { n: '7', x: '**Free the supraorbital nerve** with a 2 mm osteotome if bone holds it. [[src|Yang]] At risk: numbness back to the parietal scalp. [[src|Baker ch. 21]]' },
                        { n: '8', x: '**Free the orbital contents from the roof,** then expose the lateral rim and the nasofrontal junction. [[src|Yang]] At risk: orbital contents.' },
                        { n: '9', x: '**Lay the flap back** for a few minutes while the burrs are prepared, so it reperfuses. [[src|Yang]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why does the blade angle change from beveled at the hairline to perpendicular at the temple?', a: 'At the hairline the bevel deliberately leaves bulbs behind, so hair grows through the scar. In the temple the aim is the opposite: cut as few follicles as possible.' },
                { t: 'check', id: 'c2', q: 'Name two jobs the pericranial flap has later in this operation.', a: 'It covers the reconstructed sinus wall, and the brow sutures pass through it.' },
                { t: 'practice', refs: ['facial-feminization:q27'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['hl-expose'] }, { m: 'brow-lift', c: ['incision', 'bevel'] }],
        },
        {
            id: 'hl-bone',
            n: '3.3',
            title: 'The bone work',
            blocks: [
                { t: 'p', x: 'This is a type III setback. Chapter 1 covers the choice of type and what lies behind the sinus.' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Pencil the ridge into quadrants** and burr one at a time with a 6 mm egg burr and irrigation. Free the edge of temporalis first, so the temporal crest can be burred too. Do not over-thin the anterior table. [[src|Yang]]' },
                        { n: '2', x: '**Mark the anterior table** from the coronal CT, measured from the nasofrontal junction. [[src|Yang]] At risk: dura, if the cut leaves the sinus.' },
                        { n: '3', x: '**Cut around it with the piezo saw** and lift it as one piece with a 4 mm osteotome. Shape it on the back table. [[src|Yang]]' },
                        { n: '4', x: '**Lower everything that would hold the plate forward:** the nasofrontal junction, the rims, and the ridge inside the sinus. [[src|Yang]] [[vet|Her note calls that ridge the “middle crest”. This guide reads it as the bony partition between the two sinuses.]]' },
                        { n: '5', x: '**Irrigate and look at both drainage openings.** Dr. Yang then fills the sinuses with mupirocin ointment. [[src|Yang]]' },
                        { n: '6', x: '**Fix the plate** with two 2-hole plates and 4 mm screws. Burr the edges flush. [[src|Yang]]' },
                        { n: '7', x: '**Reduce the orbital rim.** Mark 3 mm of height, cut with the curved piezo, smooth with a 4 mm burr. [[src|Yang]] At risk: orbital contents and the supraorbital nerve.' },
                        { n: '8', x: '**Lay the flap back down and look.** Check for more upper-lid space and more lateral lift before you move on. [[src|Yang]]' },
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'Ask before you copy this: the 3 mm margin',
                    blocks: [
                        { t: 'p', x: '[[vet|Dr. Yang’s note says the sinus marks were “exaggerated by 3 mm to allow for bone to bone contact”. It does not say in which direction.]] [[src|Yang]]' },
                        { t: 'p', x: 'Chapter 1 teaches a cut inside the sinus edge. A cut outside the edge gives the plate a ledge of bone to rest on, but it is no longer over air, and dura can be directly behind it. [[src|Reasoning]] Ask her which one she means.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'The plate will not sit back as far as planned. Where do you look for the bone that blocks it?', a: 'The nasofrontal junction, the orbital rims, and the partition between the two sinuses.' },
                { t: 'check', id: 'c2', q: 'What two things do you confirm before you close the sinus?', a: 'Both drainage openings are clear, and air remains between the plate and the posterior table.' },
                { t: 'practice', refs: ['facial-feminization:q28'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['hl-bone', 'fh-steps'] }],
        },
        {
            id: 'hl-close',
            n: '3.4',
            title: 'Brow, hairline and closure',
            ref: ['FPRS/Scalp reconstruction requires galeal score incisions and large rotational pinwheel flaps', 'FPRS/Scalp laceration repair requires layered subgaleal and galeal closure with galeatomy to achieve tension-free closure'],
            blocks: [
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Drill two holes that connect,** so a 2-0 Maxon can pass through the bone. It will hold the brow. [[src|Yang]]' },
                        { n: '2', x: '**Fill gaps in the bone** with bone dust, or thin outer-table grafts from the top of the frontal bone. Do not let them fall into the sinus. Seal with Tisseal. [[src|Yang]]' },
                        { n: '3', x: '**Lay the pericranial flap back** with 3-0 Vicryl. Bring the Maxon through it and lift the **lateral** peak of the brow. [[src|Yang]]' },
                        { n: '4', x: '**Suspend the lateral brow and midface:** 3-0 PDS from the superficial to the deep layer of the deep temporal fascia. [[src|Yang]] At risk: the frontal branch lies just superficial to this bite. [[src|Reasoning]]' },
                        { n: '5', x: '**Free the scalp behind the incision** under the galea, back to the edge of the table. [[src|Yang]]' },
                        { n: '6', x: '**Score the galea** three times if it will not reach. The vessels lie just superficial to it, so cut the galea only. [[src|Yang]] [[src|Baker ch. 24]]' },
                        { n: '7', x: '**Trim forehead skin last,** after you have seen that the scalp reaches without tension. Match the bevel of the first cut. [[src|Yang]]' },
                        { n: '8', x: '**Close:** 3-0 Vicryl in the galea, staples in the temple, running locking 5-0 nylon at the hairline. [[src|Yang]]' },
                    ],
                },
                { t: 'p', x: '**Why the galea takes the tension:** it is dense and does not stretch. Tension on the skin injures follicles and causes hair loss. [[src|Baker ch. 24]] Cautery near the edge can injure them too.' },
                { t: 'p', x: '**What to tell the patient:** in one series of 21 hairline advancements the mean change was 22 mm. All 21 had scalp numbness, and all recovered by 2 months. [[src|Espinosa 2025]] The abstract describes hairline surgery alone, without bone work, so do not promise the same recovery here.' },
                {
                    t: 'sequence',
                    id: 's1',
                    q: 'Put the forehead operation in Dr. Yang’s order.',
                    items: [
                        'Beveled hairline incision',
                        'Flap raised under the galea, and a separate pericranial flap',
                        'Anterior table cut out and lifted',
                        'Plate set back and fixed',
                        'Orbital rim reduced',
                        'Pericranium laid back and lateral brow lifted',
                        'Scalp advanced and extra forehead skin trimmed',
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why is the forehead skin trimmed after the scalp is advanced, not before?', a: 'You only know how much is spare once the scalp reaches without tension. Trimming first can leave a gap that has to be closed tight.' },
                { t: 'check', id: 'c2', q: 'You score the galea and it bleeds briskly. What did you cut?', a: 'A vessel just superficial to the galea. The cut went too deep. These vessels supply the scalp edge.' },
                { t: 'practice', refs: ['facial-feminization:q29', 'facial-feminization:q30'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['hl-close'] }, { m: 'brow-lift', c: ['advance-close', 'aftercare'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['facial-feminization/hairline'] = window.__QUIZ_CHAPTER;
