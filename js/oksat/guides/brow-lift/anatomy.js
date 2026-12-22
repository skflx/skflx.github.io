/* =============================================================
   The anatomy in the way
   OKSAT · Interactive learning · brow-lift · chapter 1
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'anatomy',
    title: 'The anatomy in the way',
    kicker: '1 · Anatomy',
    review: 'draft',
    lede: 'Five layers, one muscle that lifts, and three nerves that change depth. Know which nerve lies in which layer and the plane chooses itself.',
    src: 'Terella 2013 · Lighthall 2013 · Knize 1995, 1996 · Shin 2023 · Yildiz 2026',
    tldr: [
        'Skin, fat, frontalis in the galea, loose areolar tissue, periosteum.',
        'Frontalis is the main brow elevator. Its support fades near the **temporal line**, so the lateral brow falls first.',
        'The supraorbital nerve splits: **superficial** on the muscle to forehead skin, **deep** under the galea to the scalp.',
        'The temporal branch crosses the temple with the **temporoparietal fascia** and enters muscle from below.',
        'At the temple, stay above the nerve or on the deep temporal fascia. Never between.',
    ],
    sections: [
        {
            id: 'layers',
            n: '1.1',
            title: 'Five layers, three planes',
            ref: ['FPRS/Forehead reconstruction requires subcutaneous or subfrontalis dissection planes to prevent motor paralysis of the frontalis muscle'],
            blocks: [
                { t: 'p', x: 'The forehead is scalp with a muscle in it. From outside in: **skin**, **subcutaneous fat**, **frontalis within the galea**, **loose areolar tissue**, **periosteum** (pericranium). [[src|Terella 2013 p106]]' },
                {
                    t: 'figure',
                    src: 'images/oksat/brow-lift/layers.svg',
                    alt: 'Side view of the forehead cut from front to back. From outside in: skin, fat, frontalis and galea, loose areolar tissue, periosteum and bone. The superficial sensory branch lies on the muscle and the deep branch lies under the galea. The incision is at the front hairline.',
                    label: 'Forehead in section',
                    cap: 'Schematic. The two yellow lines are the two divisions of the supraorbital nerve: one above the muscle, one below it.',
                },
                {
                    t: 'table',
                    head: ['Plane', 'Opened between', 'What makes it easy or hard'],
                    rows: [
                        ['**Subcutaneous**', 'Fat and frontalis', 'No natural gap; the surgeon makes it, and the flap is thin'],
                        ['**Subgaleal**', 'Galea and periosteum', 'Loose areolar tissue opens almost by itself'],
                        ['**Subperiosteal**', 'Periosteum and bone', 'Clean and firm; attached at the rim and the temporal line'],
                    ],
                },
                {
                    t: 'call', k: 'mech', label: 'The glide plane cuts both ways',
                    blocks: [{ t: 'p', x: 'Loose areolar tissue lets a surgeon raise the flap easily. It also lets the brow slide down with age: a subgaleal glide space is one of the structures Knize linked to brow descent. [[src|Knize 1996]]' }],
                },
                { t: 'check', id: 'c1', q: 'Name the five layers from skin to bone, and the plane that opens in each gap below the fat.', a: 'Skin, fat, frontalis and galea, loose areolar tissue, periosteum.\nBetween fat and muscle: subcutaneous. Between galea and periosteum: subgaleal. Between periosteum and bone: subperiosteal.' },
                { t: 'check', id: 'c2', q: 'Why is the subgaleal plane the easiest to raise?', a: 'Loose areolar tissue joins the galea to the periosteum only weakly, so it separates with little force.' },
                { t: 'practice', refs: ['brow-lift:q1', 'brow-lift:q2'] },
            ],
            drill: [{ m: 'brow-lift', c: ['layers'] }],
        },
        {
            id: 'muscles',
            n: '1.2',
            title: 'One muscle lifts, the rest pull down',
            blocks: [
                { t: 'p', x: '**Frontalis** is the main brow elevator. The muscles around it pull down. [[src|Terella 2013 p106]] [[src|Lighthall 2013 p620]]' },
                {
                    t: 'figure',
                    src: 'images/oksat/brow-lift/muscles.svg',
                    alt: 'Front view of the right half of the face. Frontalis fills the forehead with vertical fibres. Corrugator is drawn dashed beneath its lower inner edge. Orbicularis rings the eye and procerus runs over the nasal root. The hairline incision is dashed.',
                    label: 'Brow muscles',
                    cap: 'Schematic. The dashed outline shows corrugator deep to frontalis.',
                },
                {
                    t: 'table',
                    head: ['Muscle', 'Moves the brow', 'Skin line it leaves'],
                    rows: [
                        ['Frontalis', 'Up', 'Horizontal, across the forehead'],
                        ['Corrugator', 'In and down', 'Vertical, between the brows'],
                        ['Procerus', 'Medial end down', 'Transverse, at the nasal root'],
                        ['Orbicularis (upper fibres)', 'Down along its length', 'Lateral lines beside the eye [[src|sk.oto]]'],
                    ],
                },
                { t: 'call', k: 'hook', label: 'Lines cross the pull', blocks: [{ t: 'p', x: 'A crease forms at a right angle to the muscle that makes it. Vertical glabellar lines mean corrugator.' }] },
                {
                    t: 'call', k: 'mech', label: 'Why the lateral brow falls first',
                    blocks: [
                        { t: 'p', x: 'If aging only stretched skin, the whole brow would drop evenly. It does not. In 20 cadavers Knize found less deep support laterally and three forces acting around the temporal line. [[src|Knize 1996]]' },
                        { t: 'ul', items: [
                            '**Frontalis tone** holds the brow up, but only medial to the temporal line.',
                            '**Gravity** slides the tissue lateral to the line downward over the temporalis fascia.',
                            '**Corrugator and lateral orbicularis** pull down against a weak opponent.',
                        ] },
                    ],
                },
                { t: 'check', id: 'c1', q: 'A patient has deep vertical lines between the brows and a transverse line at the nasal root. Which muscles?', a: 'Corrugator for the vertical lines and procerus for the transverse line.' },
                { t: 'check', id: 'c2', q: 'Explain to a student why the outer brow drops before the inner brow.', a: 'Frontalis suspends the brow only medial to the temporal line. Lateral to it there is little deep support, so gravity and the depressors win.' },
                { t: 'practice', refs: ['brow-lift:q4', 'brow-lift:q3'] },
            ],
            drill: [{ m: 'brow-lift', c: ['muscles'] }],
        },
        {
            id: 'sensory',
            n: '1.3',
            title: 'Sensory nerves: one nerve, two depths',
            blocks: [
                { t: 'p', x: 'Two branches of the ophthalmic nerve leave the orbit at the rim: the **supratrochlear** nerve medially and the **supraorbital** nerve lateral to it. The supraorbital nerve then divides, and the two halves run at different depths. [[src|Knize 1995]]' },
                {
                    t: 'figure',
                    src: 'images/oksat/brow-lift/nerves.svg',
                    alt: 'Front view of the left half of the face. The supratrochlear nerve and the superficial supraorbital branches climb the forehead. The deep supraorbital branch sweeps laterally and continues up into the scalp beside the temporal line. The temporal branch crosses the temple and enters muscle about 1 cm above the rim. The sentinel vein lies lateral to the orbit.',
                    label: 'Nerves of the forehead and temple',
                    cap: 'Schematic. The deep branch runs up beside the temporal line to the scalp.',
                },
                {
                    t: 'table',
                    head: ['Division', 'Layer', 'Skin it supplies'],
                    rows: [
                        ['**Superficial** (medial)', 'Over frontalis', 'Forehead, and only the front edge of the scalp in 90% of subjects [[src|Knize 1995]]'],
                        ['**Deep** (lateral)', 'Between galea and periosteum', 'Scalp behind the hairline (frontoparietal)'],
                    ],
                },
                { t: 'call', k: 'pearl', label: 'Layer, then nerve, then territory', blocks: [{ t: 'p', x: 'Numb **forehead** means the superficial division. Numb **scalp** means the deep one.' }] },
                { t: 'h', x: 'Finding them at the rim' },
                {
                    t: 'table',
                    head: ['Nerve', 'Distance from the midline'],
                    rows: [
                        ['Supratrochlear', 'About 1.5 to 2 cm [[src|Yildiz 2026]] [[src|Domeshek 2019]]'],
                        ['Supraorbital', 'About 2 to 2.7 cm, near the **medial limbus** line [[src|Kabakcı 2025]] [[src|Domeshek 2019]]'],
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'The supraorbital notch is often taught as midpupillary. The measurements put it 5 to 10 mm medial to the pupil (section 4.3). [[src|Kabakcı 2025]] [[src|Yildirim 2015]]' },
                        { t: 'p', x: 'It is also often not a notch. In one series 68 of 132 openings were closed foramina, which you cannot feel. [[src|Kabakcı 2025]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'After an open lift the forehead feels normal but the scalp behind the cut is numb. Which nerve, in which layer?', a: 'The deep (lateral) division of the supraorbital nerve, between galea and periosteum in the lateral forehead.' },
                { t: 'check', id: 'c2', q: 'You cannot feel a supraorbital notch. What do you do differently?', a: 'Assume a foramen. Treat the zone about 2 to 2.7 cm from the midline as occupied and slow down there.' },
                { t: 'practice', refs: ['brow-lift:q5', 'brow-lift:q7'] },
            ],
            drill: [{ m: 'brow-lift', c: ['sensory'] }],
        },
        {
            id: 'temporal-branch',
            n: '1.4',
            title: 'The temporal branch',
            ref: ['FPRS/Pitanguy\'s line defines the danger zone for the frontal branch of the facial nerve'],
            blocks: [
                { t: 'p', x: 'The **temporal (frontal) branch** of the facial nerve moves frontalis. Cut it and that side of the forehead goes flat and the brow drops.' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Zygomatic arch.** It crosses the middle third, just above the periosteum, about 1.5 cm lateral to the orbital rim. [[src|Lighthall 2013 p620]]' },
                        { n: '2', x: '**Temple.** It climbs with the temporoparietal fascia, superficial to the deep temporal fascia. [[src|Lighthall 2013 p620]]' },
                        { n: '3', x: '**Brow.** It enters the **undersurface** of the muscle about 1 cm above the rim. [[src|Terella 2013 p106]]' },
                    ],
                    cap: 'Because it enters from below, a pocket in the fat above frontalis never meets it.',
                },
                { t: 'call', k: 'pearl', label: 'A zone, not a line', blocks: [{ t: 'p', x: '**Pitanguy’s line**, tragus to just above the lateral brow, tells you when to worry. It is not the nerve. A 45-hemiface dissection counted about three twigs (3.2 ± 1.1), spread 18 to 62 mm from the lateral canthus. [[src|Shin 2023]]' }] },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Which layer?** Within the temporoparietal fascia, [[src|Terella 2013 p106]] on its deep surface, [[src|CR3 p47]] or in the thin innominate fascia just beneath it. [[src|Shin 2023]]' },
                        { t: 'p', x: '**What this guide teaches:** all three keep the nerve superficial to the deep temporal fascia. Dissection **on** that fascia is below the nerve whichever is right.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Trace the temporal branch from the arch to frontalis: layer at each stage, and the surface it enters.', a: 'Over the arch just above periosteum, then with the temporoparietal fascia across the temple, then into the undersurface of the muscle about 1 cm above the rim.' },
                { t: 'check', id: 'c2', q: 'Three sources give three layers for this nerve. Why does the safe deep plane not change?', a: 'In all three the nerve is superficial to the deep temporal fascia. Working on that fascia stays below it.' },
                { t: 'practice', refs: ['brow-lift:q9', 'brow-lift:q12'] },
            ],
            drill: [{ m: 'brow-lift', c: ['temporal-branch'] }],
        },
        {
            id: 'temporal-line',
            n: '1.5',
            title: 'Where the brow is pinned: temporal line, rim and sentinel vein',
            ref: [
                'FPRS/The sentinel vein marks the trajectory of the frontal branch of the facial nerve',
                'FPRS/Endoscopic browlift releases the conjoint tendon and arcus marginalis along the supraorbital rim',
            ],
            blocks: [
                { t: 'p', x: 'Two dense attachments hold the brow to bone. Until they are released, pulling on the flap only stretches it. [[src|Lighthall 2013 p619]]' },
                {
                    t: 'kv',
                    rows: [
                        ['Temporal line (conjoined tendon)', 'The deep temporal fascia, the frontal periosteum and the lateral edge of the galea fuse here. It pins the lateral brow. Some authors keep "conjoined tendon" for its lower end at the lateral orbital rim. [[src|Terella 2013 p106]]'],
                        ['Arcus marginalis', 'Along the orbital rim, where the frontal periosteum fuses with the galea. It pins the brow from below.'],
                    ],
                },
                {
                    t: 'figure',
                    src: 'images/oksat/brow-lift/temporal-line.svg',
                    alt: 'Cross-section from the forehead on the left to the temple on the right. A superficial route runs in fat above the temporal branch. A deep route runs under the galea, stops at the fused temporal line, then continues on the deep temporal fascia below the temporal branch. The sentinel vein crosses the deep route.',
                    label: 'Crossing the temporal line',
                    cap: 'Schematic. Teal arrows are the two safe routes. The temporal branch lies between them.',
                },
                { t: 'call', k: 'pearl', label: 'Above or below, never between', blocks: [{ t: 'p', x: 'Cross the temple in the fat, above the nerve, or on the deep temporal fascia, below it.' }] },
                { t: 'h', x: 'The sentinel vein' },
                { t: 'p', x: 'The **sentinel vein** (medial zygomaticotemporal vein) crosses the deep pocket about 1 cm lateral to the frontozygomatic suture. The nerve is close, within about 2 mm in one account, and lies in the flap **superficial** to it. [[src|Terella 2013 p106]] [[src|Lighthall 2013 p620]]' },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Keep it or divide it?** One team preserves it, because dividing it has caused temporal varicosities. [[src|Terella 2013 p112]] A second paper accepts preservation or cautery on one page and asks for preservation on another. [[src|Lighthall 2013 p620, p622]] The owner’s notes divide it with bipolar. [[src|sk.oto]]' },
                        { t: 'p', x: '**What this guide teaches:** ask your attending. If it is divided, use bipolar at its **deep** end, away from the nerve.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Which two attachments must be released before the lateral brow will move, and what fuses at each?', a: 'Temporal line: deep temporal fascia, frontal periosteum and galea.\nArcus marginalis: frontal periosteum and galea along the orbital rim.' },
                { t: 'check', id: 'c2', q: 'You see the sentinel vein. Where is the nerve, and how does that change your cautery?', a: 'Close by, in the flap superficial to the vein. Avoid heat on the flap side; if you divide the vein, use bipolar at its deep end.' },
                { t: 'practice', refs: ['brow-lift:q11', 'brow-lift:q10'] },
            ],
            drill: [{ m: 'brow-lift', c: ['temporal-line'] }],
        },
    ],
};
(window.OKSAT_CHAPTERS = window.OKSAT_CHAPTERS || {})['brow-lift/anatomy'] = window.__OKSAT_CHAPTER;
