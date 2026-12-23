/* =============================================================
   The critical steps
   OKSAT · Interactive learning · nasal-valve-repair · chapter 2
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'steps',
    title: 'The critical steps',
    kicker: '2 · Critical steps',
    review: 'draft',
    lede: 'Four pieces of work: straighten the septum without weakening it, harvest, place each graft, reduce the turbinate without stripping it.',
    src: 'Lupa 2019 · Ji 2022 · Samra 2018 · Gunter 2006',
    tldr: [
        'The right septal plane is almost bloodless: pearly white, slightly gritty cartilage.',
        'Leave the strut wide, continuous and curved at the corner.',
        'Fix spreader grafts to the septum **before** you reattach the upper lateral cartilages.',
        'A lateral crural strut must end over the pyriform rim, below the alar groove.',
        'Reduce turbinate bone and submucosa. Keep the mucosa.',
    ],
    sections: [
        {
            id: 'septum',
            n: '2.1',
            title: 'The septum: straighten it, keep the strut',
            ref: ['Sinus/Caudal septoplasty corrects caudal subluxation and external valve collapse through swinging-door relocation and L-strut preservation'],
            blocks: [
                { t: 'p', x: '**Draw it first.** Mark on paper what you may take from this septum and what must stay. Then switch on the strut.' },
                {
                    t: 'layers',
                    id: 'septum-map',
                    alt: 'Side view of the septum: quadrangular cartilage, perpendicular plate, vomer, maxillary crest and nasal spine. Switches add labels, the L-shaped strut that must stay, and the places where harm happens.',
                    base: 'images/oksat/nasal-valve-repair/septum-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'labels', label: 'Labels', src: 'images/oksat/nasal-valve-repair/septum-labels.svg' },
                        { id: 'strut', label: 'L-strut', src: 'images/oksat/nasal-valve-repair/septum-strut.svg' },
                        { id: 'danger', label: 'Danger points', src: 'images/oksat/nasal-valve-repair/septum-danger.svg' },
                    ],
                    cap: 'Schematic. The dashed window is the cartilage you may harvest.',
                },
                {
                    t: 'sequence',
                    id: 's1',
                    q: 'Put the septoplasty in order.',
                    items: [
                        'Decongest, inject, wait',
                        'Incise at the caudal septum',
                        'Raise the flap under the perichondrium',
                        'Cut the cartilage behind the strut and raise the other side',
                        'Remove bent cartilage and bone',
                        'Fix the caudal septum to the nasal spine',
                        'Quilt the flaps together',
                    ],
                },
                { t: 'h', x: 'Where it is difficult' },
                { t: 'ul', items: [
                    '**Finding the plane.** Bare cartilage is pearly white and feels gritty. If the flap bleeds or shreds, you are too shallow. [[src|Lupa 2019]]',
                    '**The bony junction.** Perichondrium and periosteum do not run into each other, so fibers cross there and tear. Raise each side of the junction separately. [[src|Lupa 2019]]',
                    '**The perpendicular plate.** Cut it with a double-action rongeur. Twisting can crack the skull base. [[src|Lupa 2019]] [[src|Study doc]]',
                ] },
                { t: 'h', x: 'If the caudal septum is off the midline' },
                { t: 'p', x: 'Free it from the maxillary crest, trim the strip that makes it too tall, swing it to the midline and suture it to the nasal spine: figure-of-eight 3-0 polyglactin [[src|Lupa 2019]] or 4-0 polydioxanone. [[src|Samra 2018]] If the strut itself is badly bent, plan extracorporeal septoplasty through an open approach.' },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**How wide a strut?** At least 15 mm, says one atlas. [[src|Lupa 2019]] At least 10 mm, says the study outline, which notes that many surgeons keep 15. [[src|Study doc]]' },
                        { t: 'p', x: '**What this guide teaches:** aim for 15 mm, and never less than 10. Width is not the only variable: in a computer model stress peaked at the inner corner, and a curved cut lowered it by 44%. [[src|Menapace 2021]] In cadavers the strut failed at the bony junction. [[src|Mau 2007]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Which three features make an L-strut strong?', a: 'Width, a curved inner corner, and a firm attachment at the keystone.' },
                { t: 'check', id: 'c2', q: 'Your flap is bleeding and thin. What went wrong, and what do you do?', a: 'You are above the perichondrium. Go back to the incision edge, cut down to pearly, gritty cartilage and restart under the perichondrium.' },
                { t: 'practice', refs: ['nasal-valve-repair:q8', 'nasal-valve-repair:q9', 'nasal-valve-repair:q10'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['septum'] }],
        },
        {
            id: 'harvest',
            n: '2.2',
            title: 'Harvest: ear and rib',
            ref: [
                'FPRS/Auricular conchal cartilage grafts provide curved structural support for the alar and nasal valves',
                'FPRS/Costal cartilage harvest and concentric carving prevent structural graft warping in revision rhinoplasty',
            ],
            blocks: [
                { t: 'p', x: 'Harvest only after the septum has been opened and measured, unless you already know it is empty.' },
                {
                    t: 'table', wide: true,
                    head: ['', 'Ear', 'Own rib'],
                    rows: [
                        ['**Way in**', 'In front of or behind the ear', 'Over the 6th or 7th cartilage; under the breast fold in women'],
                        ['**Take**', 'Cymba and cavum of the concha', 'A straight cartilage segment'],
                        ['**Protect**', 'Crus of the helix and antihelical fold', 'Pleura: stay under the perichondrium all the way round'],
                        ['**Before closing**', 'Bolster or quilting sutures against hematoma', 'Saline leak test, then layered closure'],
                        ['**Source**', '[[src|Study doc]]', '[[src|Study doc]]'],
                    ],
                },
                { t: 'h', x: 'Rib warps toward its uncut side' },
                { t: 'p', x: 'Cartilage holds tension at its surface. Trim one side only and it bends toward the other. So carve from the **center**, take equal amounts from opposite sides, and leave the pieces in saline for 15 to 30 minutes to show their bend before you shape them. [[src|Study doc]] Cadaver rib needs the same care: pooled warping was about 6% for both. [[src|Liyanage 2025]]' },
                { t: 'call', k: 'pearl', label: 'Use the bend', blocks: [{ t: 'p', x: 'If a spreader graft still curves, turn the curve **toward the septum** so its ends do not lift away. [[src|Ji 2022]]' }] },
                { t: 'check', id: 'c1', q: 'How do you test for a pleural tear, and what counts as positive?', a: 'Fill the wound with saline and ask for a sustained positive-pressure breath. Bubbles mean a tear.' },
                { t: 'check', id: 'c2', q: 'What do you preserve so a harvested ear keeps its shape?', a: 'The crus of the helix and the antihelical fold.' },
                { t: 'practice', refs: ['nasal-valve-repair:q11', 'nasal-valve-repair:q12'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['harvest'] }],
        },
        {
            id: 'place-grafts',
            n: '2.3',
            title: 'Place each graft',
            ref: [
                'FPRS/Spreader grafts restore internal nasal valve patency and prevent inverted-V deformity',
                'FPRS/Alar batten and lateral crural strut grafts prevent external nasal valve inspiratory collapse',
            ],
            blocks: [
                {
                    t: 'table', wide: true,
                    head: ['Graft', 'Size', 'The step that matters'],
                    rows: [
                        ['Spreader', '15 to 25 × 3 to 5 × 1 to 2 mm', 'Fix to the septum first, then bring the upper lateral cartilages back [[src|Gunter 2006]]'],
                        ['Lateral crural strut', '15 to 25 × 3 to 4 mm', 'Free the vestibular skin from the crus; 2 or 3 sutures; end over the pyriform rim'],
                        ['Alar batten', '10 to 15 × 4 to 8 mm', 'Tight pocket at the marked point, convex side out, resting on the pyriform edge'],
                        ['Alar rim', '15 to 25 × 2 to 3 mm', 'Pocket along the rim; suture around the graft, not through it'],
                        ['Articulated rim', '20 to 25 × 5 to 6 × 1 to 2 mm', 'Two mattress sutures to the dome'],
                        ['**Sizes from**', '[[src|Ji 2022]]', ''],
                    ],
                },
                { t: 'h', x: 'Where it is difficult' },
                { t: 'ul', items: [
                    '**The lateral end of a strut.** Set it just superficial to the pyriform rim, or it slides inward and narrows the airway. Keep the pocket **below** the alar groove, or its end shows. [[src|Gunter 2006]]',
                    '**The batten pocket.** Mark the point of collapse with the patient awake and upright, before local anesthetic swells it. Warn about fullness over the ala. [[src|Ji 2022]] [[src|Reasoning]]',
                    '**The flaring suture.** Permanent suture from one upper lateral cartilage, over the dorsum, to the other. It needs no graft. [[src|Ji 2022]]',
                ] },
                { t: 'call', k: 'mech', label: 'Why combine', blocks: [{ t: 'p', x: 'In six cadaver heads, spreader grafts alone widened the valve by 5% and flaring sutures alone by 9%; neither was significant. Together they gave 19%, which was. [[src|Schlosser 1999]] Small numbers, no muscle tone, no breathing: a reason to combine, not proof.' }] },
                { t: 'check', id: 'c1', q: 'A lateral crural strut looks perfect in the open nose, but afterwards the airway is narrower. What probably happened?', a: 'Its lateral end sits medial to the pyriform rim and has been displaced into the airway.' },
                { t: 'check', id: 'c2', q: 'What must be marked before local anesthetic goes in, and why?', a: 'The point of maximal sidewall collapse. Injection and lying flat hide it, and a batten in the wrong place does nothing.' },
                { t: 'practice', refs: ['nasal-valve-repair:q13', 'nasal-valve-repair:q14'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['place-grafts'] }],
        },
        {
            id: 'turbinate',
            n: '2.4',
            title: 'Turbinate: reduce, do not strip',
            ref: ['Sinus/Inferior turbinate submucosal resection with outfracture provides durable volume reduction while preserving ciliated mucosal function'],
            blocks: [
                { t: 'p', x: 'The head of the turbinate is one border of the internal valve, so a large one can undo a good valve repair.' },
                { t: 'ul', items: [
                    '**Shrink:** submucosal microdebrider, radiofrequency or coblation',
                    '**Move:** fracture the bone outward',
                    '**Remove bone only:** submucous resection',
                    '**Avoid:** wide mucosal excision, which risks crusting, bleeding, atrophic rhinitis and empty nose syndrome [[src|Samra 2018]] [[src|Study doc]]',
                ] },
                { t: 'p', x: 'Bleeding comes from the **posterior end**, where the inferior turbinate branch of the sphenopalatine artery enters. [[src|Study doc]] Look there first.' },
                { t: 'h', x: 'Does it add anything to septoplasty?' },
                { t: 'p', x: 'In a trial of 137 patients, adding reduction of the opposite turbinate gave better symptom scores at every visit but the first, and septoplasty alone slipped back at 24 to 48 months. [[src|Samarei 2020]] In a separate series, a nose without an anterior septal deviation did better after turbinate surgery. [[src|Harju 2022]] The practical reading: fix the septum if it is bent, and do not expect the turbinate to do its job.' },
                { t: 'check', id: 'c1', q: 'Why does the turbinate opposite a deviated septum often need attention?', a: 'It has enlarged into the wider side. Once the septum is central, it narrows that side.' },
                { t: 'check', id: 'c2', q: 'Brisk bleeding after turbinate reduction: where do you look first?', a: 'The posterior end, where the branch of the sphenopalatine artery enters.' },
                { t: 'practice', refs: ['nasal-valve-repair:q15', 'nasal-valve-repair:q16'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['turbinate'] }],
        },
    ],
};
(window.OKSAT_CHAPTERS = window.OKSAT_CHAPTERS || {})['nasal-valve-repair/steps'] = window.__OKSAT_CHAPTER;
