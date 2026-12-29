/* =============================================================
   Why operate
   Quiz · Interactive learning · nasal-valve-repair · chapter 1
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'why',
    title: 'Why operate',
    kicker: '1 · Why operate',
    review: 'draft',
    lede: 'The indication is a site, not a symptom. Find what narrows or collapses, then match the graft and the cartilage to it.',
    src: 'Ji 2022 · Samra 2018 · Gunter 2006 · Kim 2016 · Vaezeafshar 2018 · Liyanage 2025',
    tldr: [
        'Valve collapse is a **clinical** diagnosis: watch quiet, then deep inspiration.',
        'Internal valve: septum, upper lateral cartilage, head of the inferior turbinate. External valve: everything at the nostril.',
        'A bent septum that causes no symptoms is not a reason to operate.',
        'Name each graft by the problem it solves.',
        'Septal cartilage first. Ear suits curved grafts that carry little load; rib suits straight grafts that carry load.',
        'Own and cadaver rib look alike for dorsal onlays. Load-bearing tip grafts may resorb more often with cadaver rib.',
    ],
    sections: [
        {
            id: 'find-site',
            n: '1.1',
            title: 'Find the site that fails',
            ref: ['Sinus/Acoustic rhinometry and rhinomanometry evaluate internal nasal valve geometry and dynamic airflow resistance through cross-sectional area and transnasal pressure measurements'],
            blocks: [
                { t: 'p', x: 'Before you read on: a patient breathes better when the cheek is pulled sideways. Which valve is weak?' },
                { t: 'p', x: 'You cannot tell. That is the **classic Cottle** test, and it opens both valves at once. [[src|Samra 2018]] Support one structure at a time instead.' },
                {
                    t: 'table', wide: true,
                    head: ['Support this with a curette', 'If breathing improves', 'Look for'],
                    rows: [
                        ['**Upper lateral cartilage**', 'Internal valve (zone 1)', 'Pinched middle vault, high septal deviation, inverted V'],
                        ['**Lateral crus**', 'External valve (zone 2)', 'Deep supra-alar groove, narrow nostrils, "parenthesis" tip'],
                        ['Neither', 'Septum, turbinate or mucosa', 'Decongest and look again'],
                    ],
                },
                { t: 'p', x: 'The lateral crus is the most common site of collapse, and earlier reductive rhinoplasty the most common cause. [[src|Samra 2018]]' },
                {
                    t: 'kv',
                    rows: [
                        ['Internal valve', 'Septum, upper lateral cartilage, head of the inferior turbinate. About 1.3 cm inside the nostril, with an angle of 10 to 15°. [[src|Ji 2022]]'],
                        ['External valve', 'Caudal septum, medial crura, alar rim, nasal sill. [[src|Ji 2022]]'],
                        ['Zones of the side wall', 'Zone 1 is the upper wall: upper lateral cartilage and scroll. Zone 2 is the ala. [[src|Tsao 2013]]'],
                        ['Wall collapse grade', 'How far the wall moves toward the septum on inspiration. 0 none; 1 up to a third of the way; 2 up to two thirds; 3 beyond that. Record a grade for each zone on each side. [[src|Vaezeafshar 2018]]'],
                    ],
                },
                { t: 'p', x: 'How far to trust the grade: five trainees scoring 15 endoscopy clips agreed well (kappa 0.77). [[src|Tsao 2013]] That shows the grade is **repeatable in zone 1**. It was not tested in zone 2. In a later series the zone 1 grade tracked the NOSE score before surgery (R = 0.68), [[src|Vaezeafshar 2018]] but an association across patients does not prove that the wall is the cause in yours.' },
                {
                    t: 'figure',
                    src: 'images/quiz/nasal-valve-repair/middle-vault.svg',
                    alt: 'Three cross-sections of the middle vault. Normal: 10 to 15 degrees between septum and upper lateral cartilage. Narrow angle: the cartilage lies close to the septum. Spreader grafts: a strip on each side of the dorsal septum pushes the cartilage out.',
                    label: 'The internal valve',
                    cap: 'Schematic. The shaded wedge is the space a spreader graft reopens.',
                },
                { t: 'p', x: 'Look for the valve **before a septoplasty**, not after it fails. In one group’s revision septoplasties, 51% needed valve treatment as well. [[src|Dobratz 2009]]' },
                { t: 'h', x: 'Ask before you book' },
                { t: 'ul', items: [
                    'Does the finding explain the complaint? A deviated septum without symptoms is not an indication, and a NOSE score under 30 is mild obstruction that seldom leads to surgery. [[src|Most 2017]]',
                    'Decongestant sprays and intranasal drugs. One senior author waits until sprays have been stopped for 6 months and intranasal drugs for a year, with a drug screen. [[src|Most 2017]] That is one surgeon’s threshold, not a studied cutoff.',
                    'Sleep apnea treated with a nasal mask. After bone cuts the mask may have to stay off, so arrange another treatment beforehand. [[src|Ishii 2017]]',
                    'Previous nasal surgery or trauma, and what was taken out',
                    'Cocaine, GPA, relapsing polychondritis: disease that destroys the cartilage you plan to use',
                    'Blood thinners and smoking',
                    'Steroid spray trial, and body dysmorphic disorder screening [[src|Study doc]]',
                ] },
                { t: 'check', id: 'c1', q: 'Why is the classic Cottle test a poor guide to which graft to use?', a: 'Pulling the cheek opens the internal and external valves together. It shows that support helps, not where.' },
                { t: 'check', id: 'c2', q: 'Name the three borders of the internal valve and the normal angle.', a: 'Septum, upper lateral cartilage and the head of the inferior turbinate. 10 to 15 degrees.' },
                { t: 'check', id: 'c3', q: 'You record "right side wall, zone 1, grade 3". What did you see, and what does it not prove?', a: 'On inspiration the upper wall, at the upper lateral cartilage and scroll, moved more than two thirds of the way to the septum. It does not prove that this is the cause of the symptoms: relief when you support that wall is the evidence for that.' },
                { t: 'practice', refs: ['nasal-valve-repair:q1', 'nasal-valve-repair:q2'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['find-site'] }],
        },
        {
            id: 'match-graft',
            n: '1.2',
            title: 'Match the graft to the problem',
            ref: [
                'FPRS/Spreader grafts restore internal nasal valve patency and prevent inverted-V deformity',
                'FPRS/Alar batten and lateral crural strut grafts prevent external nasal valve inspiratory collapse',
            ],
            blocks: [
                { t: 'p', x: '**Draw it first.** Sketch this nose on paper, place all six grafts, then switch them on one at a time.' },
                {
                    t: 'layers',
                    id: 'nose-map',
                    alt: 'Front and side views of the nasal bones, upper lateral cartilages and lower lateral cartilages. Switches add labels and six grafts: spreader, lateral crural strut, alar batten, alar rim, butterfly and columellar strut.',
                    base: 'images/quiz/nasal-valve-repair/nose-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'labels', label: 'Labels', src: 'images/quiz/nasal-valve-repair/nose-labels.svg' },
                        { id: 'spreader', label: 'Spreader', src: 'images/quiz/nasal-valve-repair/g-spreader.svg' },
                        { id: 'strut', label: 'Lateral crural strut', src: 'images/quiz/nasal-valve-repair/g-strut.svg' },
                        { id: 'batten', label: 'Alar batten', src: 'images/quiz/nasal-valve-repair/g-batten.svg' },
                        { id: 'rim', label: 'Alar rim', src: 'images/quiz/nasal-valve-repair/g-rim.svg' },
                        { id: 'butterfly', label: 'Butterfly', src: 'images/quiz/nasal-valve-repair/g-butterfly.svg' },
                        { id: 'columellar', label: 'Columellar strut', src: 'images/quiz/nasal-valve-repair/g-columellar.svg' },
                    ],
                    cap: 'Schematic. A dashed outline means the graft lies deep to the cartilage.',
                },
                {
                    t: 'table', wide: true,
                    head: ['Problem', 'Graft or move', 'Where it sits'],
                    rows: [
                        ['Narrow internal angle', '**Spreader graft**; spreader flap if the cartilage is tall enough', 'Between dorsal septum and upper lateral cartilage [[src|Gunter 2006]]'],
                        ['Upper lateral cartilage sucks in', '**Flaring suture**; **butterfly graft**, mostly in revision [[src|Samra 2018]]', 'Across the dorsum, over the caudal upper lateral cartilages'],
                        ['Lateral crus weak, concave or too steep', '**Lateral crural strut graft**, with repositioning', 'Deep to the crus, out to the pyriform edge [[src|Gunter 2006]]'],
                        ['Wall weak beyond the crus', '**Alar batten graft**', 'Pocket at the point of worst collapse, resting on the pyriform edge [[src|Gunter 2006]]'],
                        ['Rim collapses or notches, mild to moderate', '**Alar rim graft**', 'Along the nostril margin [[src|Ji 2022]]'],
                        ['Rim and tip both weak', '**Articulated rim graft**, sutured to the dome', 'Rim, often with a septal extension graft [[src|Ji 2022]]'],
                    ],
                },
                {
                    t: 'call', k: 'mech', label: 'Who is at risk in the middle vault',
                    blocks: [{ t: 'p', x: 'The upper lateral cartilages are held up by the nasal bones above and the septum in the midline. Expect them to fall inward when that hold is weak: short nasal bones, long or weak upper lateral cartilages, thin skin, earlier surgery or trauma, or a tall narrow dorsum. In these noses plan to rebuild the middle vault whenever you detach it. [[src|Kim 2016]]' }],
                },
                { t: 'p', x: '**Too steep** means the crus lies less than 30° from the midline (cephalic malposition), so the rim has no cartilage in it. [[src|Ji 2022]]' },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'Ji 2022 and Gunter 2006 describe battens as a standard answer to lateral wall collapse. Samra 2018 finds them limited, because nothing supports their medial end, and prefers a lateral crural strut.' },
                        { t: 'p', x: 'Two series do not settle it. After battens, 34 patients rated their breathing 6.3 out of 10, up from 2.7, but 16% had an unwanted widening of the middle vault. [[src|Schlosser 1999]] After repair with lateral crural struts, rim grafts or both, 44 patients fell from 69 to 25 on the NOSE score at 12 months. [[src|Vaezeafshar 2018]] Neither study compared the two grafts, and in the second most patients also had septoplasty or turbinate reduction.' },
                        { t: 'p', x: '**What this guide teaches:** strut when the crus itself is the problem, batten when the wall **lateral to** the crus is the problem.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'The crus is strong and well placed, but the wall just lateral to it caves in. Which graft?', a: 'An alar batten graft, in a pocket at the point of maximal collapse and resting on the pyriform edge.' },
                { t: 'check', id: 'c2', q: 'Which graft lies deep to the lateral crus, and which lies between septum and upper lateral cartilage?', a: 'Deep to the crus: lateral crural strut graft. Between septum and upper lateral cartilage: spreader graft.' },
                { t: 'practice', refs: ['nasal-valve-repair:q3', 'nasal-valve-repair:q4', 'nasal-valve-repair:q5'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['match-graft'] }],
        },
        {
            id: 'cartilage',
            n: '1.3',
            title: 'Septum, ear or rib',
            ref: [
                'FPRS/Auricular conchal cartilage grafts provide curved structural support for the alar and nasal valves',
                'FPRS/Costal cartilage harvest and concentric carving prevent structural graft warping in revision rhinoplasty',
            ],
            blocks: [
                { t: 'p', x: 'Septal cartilage is the first choice for most of these grafts. [[src|Gunter 2006]] The question in the room is what to do when it is gone.' },
                {
                    t: 'cards', cols: 2,
                    items: [
                        { h: 'Ear: curved and flexible', blocks: [
                            { t: 'ul', items: ['Close to the operative field', 'Good: batten, butterfly, rim graft, small onlay', 'Poor: anything long, straight and loaded [[src|Study doc]]', 'Two battens come from one bowl [[src|Ji 2022]]'] },
                        ] },
                        { h: 'Rib: straight and strong', blocks: [
                            { t: 'ul', items: ['Long pieces, and plenty of them', 'Good: rebuilding the strut, long spreaders, lateral crural struts, columellar strut', 'Own rib: chest scar, pleural risk, warping', 'Cadaver rib: no chest wound, shorter case; resorption and cost are the questions [[src|Study doc]]'] },
                        ] },
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Ear for a lateral crural strut?** Ji 2022 lists septal, conchal or rib cartilage. Samra 2018 says ear is generally too weak and prefers septum. Gunter 2006: septum first, rib if there is none left.' },
                        { t: 'p', x: '**What this guide teaches:** plan septum or rib for a strut. Keep ear for curved grafts.' },
                    ],
                },
                { t: 'h', x: 'Own rib or cadaver rib' },
                {
                    t: 'table', wide: true,
                    head: ['Review', 'Graft studied', 'What it found'],
                    rows: [
                        ['[[src|Vila 2020]]', 'Dorsal onlay, 28 studies', 'No difference in warping, resorption, infection or revision'],
                        ['[[src|Liyanage 2025]]', 'Dorsal augmentation, 36 studies', 'No significant pooled difference. Raw resorption 0.9% own, 13.8% cadaver'],
                        ['[[src|Kowalski 2024]]', 'Tip support grafts, 14 studies', 'More resorption with cadaver rib: 2.4% against 0.5%'],
                        ['[[src|Luan 2022]]', 'Cadaver rib only, 10 studies', 'Warping 2.1%, resorption 1.3%, infection 1.8%, revision 3.0%'],
                    ],
                },
                { t: 'p', x: 'Why the raw and pooled figures in Liyanage differ: one series contributed most of the resorbed cadaver grafts, and it counted partial resorption. In all, 35 of the 36 studies had a single arm, so the two grafts were almost never compared directly. [[src|Liyanage 2025]]' },
                {
                    t: 'call', k: 'pearl', label: 'Say it aloud',
                    blocks: [{ t: 'p', x: '"Septum first. If it is used up, ear for curved, low-load grafts and rib for straight, load-bearing ones. Cadaver rib avoids a chest wound, and the pooled complication rates look similar, but the studies are single-arm and the resorption signal is strongest where the graft carries load."' }],
                },
                { t: 'check', id: 'c1', q: 'The septum is empty and the plan is bilateral battens. Which donor, and why?', a: 'Ear. Battens are short and curved, and one conchal bowl can supply both.' },
                { t: 'check', id: 'c2', q: 'Why does "no significant difference" between own and cadaver rib not settle the matter?', a: 'Almost all the studies are single-arm, resorption is defined differently between them, and the reviews cover different grafts. Tip support grafts did show more resorption with cadaver rib.' },
                { t: 'practice', refs: ['nasal-valve-repair:q6', 'nasal-valve-repair:q7'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['cartilage'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['nasal-valve-repair/why'] = window.__QUIZ_CHAPTER;
