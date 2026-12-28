/* =============================================================
   The critical steps
   Quiz · Interactive learning · nasal-valve-repair · chapter 2
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'steps',
    title: 'The critical steps',
    kicker: '2 · Critical steps',
    review: 'draft',
    lede: 'Five pieces of work: straighten the septum without weakening it, correct a bent strut, harvest cartilage, place each graft, and reduce the turbinate without stripping its mucosa.',
    src: 'Lupa 2019 · Most 2017 · Kim 2006 · Ji 2022 · Samra 2018 · Gunter 2006',
    tldr: [
        'The right septal plane is almost bloodless: pearly white, slightly gritty cartilage.',
        'Leave the strut wide, continuous and curved at the corner.',
        'If the strut itself is bent, removing cartilage behind it will not straighten the nose. Correct the strut.',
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
                    base: 'images/quiz/nasal-valve-repair/septum-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'labels', label: 'Labels', src: 'images/quiz/nasal-valve-repair/septum-labels.svg' },
                        { id: 'strut', label: 'L-strut', src: 'images/quiz/nasal-valve-repair/septum-strut.svg' },
                        { id: 'danger', label: 'Danger points', src: 'images/quiz/nasal-valve-repair/septum-danger.svg' },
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
                { t: 'p', x: 'Start on the **concave** side. Scoring works on the concave face, so if scoring straightens the septum the other flap may never need to be raised. With a spur, start on the side of the spur, and tunnel above it and below it before you free it. [[src|Dobratz 2009]]' },
                { t: 'h', x: 'If the caudal septum is off the midline' },
                { t: 'p', x: 'Free it from the maxillary crest, trim the strip that makes it too tall, swing it to the midline and suture it to the nasal spine: figure-of-eight 3-0 polyglactin [[src|Lupa 2019]] or 4-0 polydioxanone. [[src|Samra 2018]] Trim sparingly: the septum must still reach the spine, or the tip loses height. [[src|Pastorek 2000]] If the strut itself is bent, use section 2.2.' },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**How wide a strut?** At least 15 mm, says one atlas. [[src|Lupa 2019]] Kim 2006 and Johnson 1995 also say 15. Most 2017 accepts 10 to 15 mm and prefers 15 at the keystone. Kridel 1999 and Lam 2002 accept 10. Davis 2017 says no single number fits every nose, because weak cartilage needs a wider strut. [[src|Kim 2006]] [[src|Johnson 1995]] [[src|Most 2017]] [[src|Kridel 1999]] [[src|Lam 2002]] [[src|Davis 2017]]' },
                        { t: 'p', x: '**What this guide teaches:** aim for 15 mm, and never less than 10. Width is not the only variable: in a computer model stress peaked at the inner corner, and a curved cut lowered it by 44%. [[src|Menapace 2021]] In cadavers the strut failed at the bony junction. [[src|Mau 2007]] Measure the caudal limb **where it sits on the nasal spine**: at least 10 mm must rest there. [[src|Most 2017]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Which three features make an L-strut strong?', a: 'Width, a curved inner corner, and a firm attachment at the keystone.' },
                { t: 'check', id: 'c2', q: 'Your flap is bleeding and thin. What went wrong, and what do you do?', a: 'You are above the perichondrium. Go back to the incision edge, cut down to pearly, gritty cartilage and restart under the perichondrium.' },
                { t: 'practice', refs: ['nasal-valve-repair:q8', 'nasal-valve-repair:q9', 'nasal-valve-repair:q10'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['septum'] }],
        },
        {
            id: 'bent-strut',
            n: '2.2',
            title: 'When the strut itself is bent',
            ref: [
                'Sinus/Caudal septoplasty corrects caudal subluxation and external valve collapse through swinging-door relocation and L-strut preservation',
                'FPRS/The caudal septal extension graft controls tip projection and rotation via rigid septal overlap',
            ],
            blocks: [
                { t: 'p', x: 'A standard septoplasty removes cartilage **behind** the strut, so it cannot correct a bend **in** the strut. Decide which limb is bent, dorsal or caudal, and how badly.' },
                { t: 'h', x: 'Caudal limb: from mild to severe' },
                {
                    t: 'table', wide: true,
                    head: ['What you find', 'What to do', 'Watch for'],
                    rows: [
                        ['Straight cartilage, sitting to one side of the spine', '**Move it.** Free it from the crest and suture it to the spine. Or leave the excess height, flip the lower edge over the spine to the other side, and let the spine hold it there. [[src|Pastorek 2000]]', 'Over-trimming, which costs tip projection'],
                        ['Mild to moderate bend, adequate strength', '**Splint it** with a straight batten of cartilage or thin ethmoid bone, or tuck it between the medial crura and suture it there (tongue-in-groove). [[src|Most 2017]] [[src|Kim 2006]]', 'Bulk in the nostril; a stiffer columella'],
                        ['Short or weak caudal septum, still fixed to the spine', '**Extend it** with a caudal septal extension graft, overlapped by at least 1 cm and held with three or more mattress sutures. [[src|Kim 2006]]', 'The graft must end in the midline'],
                        ['Caudal limb unusable, dorsal limb straight', '**Replace it** (anterior septal reconstruction): keep a dorsal limb, set a straight graft into a notch in the spine and suture it to the dorsal limb. [[src|Most 2017]]', 'Leave 1.5 cm of height at the keystone'],
                        ['Both limbs unusable', '**Rebuild the L-strut outside the nose** (extracorporeal septoplasty), or leave a dorsal remnant of at least 1.5 cm at the keystone and rebuild the rest. [[src|Kim 2006]]', 'A notch at the rhinion if the keystone is released [[src|Most 2017]]'],
                    ],
                },
                { t: 'p', x: 'The usual reason to stop at replacing the caudal limb is the keystone. If it is never released, the bridge cannot step off there. In 77 patients the NOSE score fell from 68 to 16 at late follow-up, with three complications. [[src|Most 2017]] There was no comparison group, and the technique’s own author reports the result.' },
                { t: 'p', x: 'Freeing the lining around the front lower corner of the septum also detaches the medial crura, so the tip drops back. Restore it with a suture between the columella and the septum. [[src|Most 2017]]' },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Score the concave side of the caudal septum?** Kim 2006 cross-hatches it to reduce its memory, then splints it. Pastorek 2000 says not to score a caudal septum that you are about to flip over the spine, because the flip depends on its stiffness. [[src|Kim 2006]] [[src|Pastorek 2000]]' },
                        { t: 'p', x: '**What this guide teaches:** score only cartilage that will also be splinted. Neither paper reports outcomes for scoring by itself.' },
                    ],
                },
                { t: 'h', x: 'Dorsal limb' },
                { t: 'p', x: 'A high dorsal deviation is easily missed, and it narrows the internal valve on its side. [[src|Dobratz 2009]] Correct a significant one through an open approach, in this order:' },
                { t: 'ol', items: [
                    'Free both upper lateral cartilages from the septum.',
                    'If the nasal bones are also deviated, do the bone cuts now, because the septum can move with them. [[src|Kim 2006]]',
                    'Look again. Release alone may straighten the septum.',
                    'Splint what remains with spreader grafts, thicker on the concave side. [[src|Kim 2006]]',
                ] },
                { t: 'p', x: '**Clocking suture:** a mattress suture placed higher on one side than the other pulls the dorsal septum toward the midline and adds no width. In cadavers it moved the septum by at most 3° with the septum intact, 6° after an L-strut was cut, and 12° with the caudal limb removed. [[src|Keeler 2017]] It is an adjustment after release, not a substitute for it. The study measured the change at once, in cadavers, so it does not show that the correction lasts.' },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**One spreader graft, or two?** Dobratz 2009 and Kim 2016 place a single graft on the concave side. Kim 2006 generally avoids a single graft, because it can curve along with the septum and correct nothing. [[src|Dobratz 2009]] [[src|Kim 2016]] [[src|Kim 2006]]' },
                        { t: 'p', x: '**What this guide teaches:** two grafts of different thickness when the septum still bends after release; one on the concave side only when the septum is straight after release and that side alone is narrow. No study compares them.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why does a well-done standard septoplasty leave a crooked caudal strut crooked?', a: 'It removes cartilage behind the strut and leaves the strut as it was. A bend in the strut needs moving, splinting, extending or replacing.' },
                { t: 'check', id: 'c2', q: 'The caudal limb is shattered, but the dorsal limb is straight and firm. Why replace only the caudal limb?', a: 'The keystone stays attached, so the dorsum keeps its support and does not notch at the rhinion.' },
                { t: 'check', id: 'c3', q: 'When would you prefer a clocking suture to a thicker spreader graft?', a: 'When a small deviation of the released dorsal septum remains and the middle vault is already wide enough. The suture shifts the septum without adding width.' },
                { t: 'practice', refs: ['nasal-valve-repair:q26', 'nasal-valve-repair:q27'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['bent-strut'] }],
        },
        {
            id: 'harvest',
            n: '2.3',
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
            n: '2.4',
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
                { t: 'p', x: 'Sizes vary between authors. A spreader is 20 to 25 mm long, 3 to 4 high and 2 to 3 thick in Kim 2016, thicker than in the table. [[src|Kim 2016]] A lateral crural strut that also has to **move** the crus is longer, 28 to 30 mm, because it must reach a new pocket. [[src|Toriumi 2020]]' },
                { t: 'h', x: 'Where it is difficult' },
                { t: 'ul', items: [
                    '**The lateral end of a strut.** Set it just superficial to the pyriform rim, or it slides inward and narrows the airway. Keep the pocket **below** the alar groove, or its end shows. [[src|Gunter 2006]]',
                    '**The batten pocket.** Mark the point of collapse with the patient awake and upright, before local anesthetic swells it. Warn about fullness over the ala. [[src|Ji 2022]] [[src|Reasoning]]',
                    '**The flaring suture.** Permanent suture from one upper lateral cartilage, over the dorsum, to the other. It needs no graft. [[src|Ji 2022]]',
                ] },
                { t: 'call', k: 'mech', label: 'Why combine', blocks: [{ t: 'p', x: 'In six cadaver heads, spreader grafts alone widened the valve by 5% and flaring sutures alone by 9%; neither was significant. Together they gave 19%, which was. [[src|Schlosser 1999]] The heads did not have narrow valves, and a cadaver has no muscle tone and no airflow. The result is a reason to combine the two, not proof that patients breathe better.' }] },
                { t: 'p', x: '**Spreader graft or spreader flap?** A flap folds the spare height of the upper lateral cartilage inward and needs no harvested cartilage, but it only works if there is spare height, usually after a hump has been lowered. [[src|Kim 2016]] In a pooled review the NOSE score fell by about 27 points with either one, and by 20 points in patients who had **neither**. The differences were not significant. [[src|Buba 2022]] The groups were not randomized, and surgeons probably left out the graft in noses that did not need it, so this does not show that grafts are useless. It does mean that you cannot quote it as proof that they help.' },
                { t: 'check', id: 'c1', q: 'A lateral crural strut looks perfect in the open nose, but afterwards the airway is narrower. What probably happened?', a: 'Its lateral end sits medial to the pyriform rim and has been displaced into the airway.' },
                { t: 'check', id: 'c2', q: 'What must be marked before local anesthetic goes in, and why?', a: 'The point of maximal sidewall collapse. Injection and lying flat hide it, and a batten in the wrong place does nothing.' },
                { t: 'practice', refs: ['nasal-valve-repair:q13', 'nasal-valve-repair:q14'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['place-grafts'] }],
        },
        {
            id: 'turbinate',
            n: '2.5',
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
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['nasal-valve-repair/steps'] = window.__QUIZ_CHAPTER;
