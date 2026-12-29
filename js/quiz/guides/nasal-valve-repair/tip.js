/* =============================================================
   The tip
   Quiz · Interactive learning · nasal-valve-repair · chapter 6
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'tip',
    title: 'The tip',
    kicker: '6 · The tip',
    review: 'draft',
    lede: 'Tip surgery has three parts, in this order: fix the base in the midline, set how far the tip projects and how much it is rotated, then shape the lateral crura. Support the alar rims before you close.',
    src: 'Toriumi 2020 · Ghavami 2008 · Hamilton 2016 · Foda 1999 · Kridel 1999 · Guyuron 2003',
    tldr: [
        'Fix the base first. A shaped tip on a weak base drops.',
        'Lateral crural steal: more projection, more rotation. Lateral crural overlay: less projection, more rotation.',
        'A crus less than 30° from the midline must be moved, not only narrowed.',
        'Each dome suture that narrows the tip can also hollow the lateral crus and pull up the rim.',
        'Do not call a columella "hanging" until you have measured the rim.',
    ],
    sections: [
        {
            id: 'tip-base',
            n: '6.1',
            title: 'Fix the base',
            ref: [
                'FPRS/Tongue-in-groove and septal extension grafts provide rigid columellar and tip stabilization',
                'FPRS/Columellar strut grafts support the medial crural footplates to maintain tip projection',
            ],
            blocks: [
                { t: 'p', x: 'Press the tip toward the face and let go. How firmly it springs back tells you how much support is left. [[src|Lam 2002]] Which structures are you testing?' },
                { t: 'p', x: 'The classical list has three major supports: the strength of the lower lateral cartilages, their attachment to the upper lateral cartilages at the scroll, and the attachment of the medial crura to the caudal septum. [[src|Lam 2002]] Most approaches to the tip divide at least one of them. What you divide, you must replace.' },
                {
                    t: 'table', wide: true,
                    head: ['Method', 'What it does', 'Good for', 'Cost'],
                    rows: [
                        ['**Columellar strut**', 'A strip between the medial crura. A floating strut stops 2 to 3 mm short of the spine and adds 1 to 2 mm of projection; for 3 mm or more it must be fixed [[src|Ghavami 2008]]', 'Weak medial crura, small gains', 'Can shift; limited control of rotation'],
                        ['**Tongue-in-groove**', 'Suture the medial crura onto the caudal septum. The position of the suture sets projection, rotation and columellar show [[src|Kridel 1999]]', 'Hanging columella with a long, midline caudal septum', 'Stiff columella; needs spare caudal septum'],
                        ['**Caudal septal extension graft**', 'Lengthen the caudal septum with a graft and suture the crura to it [[src|Toriumi 2020]]', 'Short or weak caudal septum; firm control of the tip', 'Uses cartilage; stiff tip; can block a nostril if it leaves the midline'],
                    ],
                },
                { t: 'p', x: 'Position rules for tongue-in-groove: crura sutured **farther forward** on the septum gain projection; a deeper groove at the **front** rotates the tip up; a deeper groove at the **back** reduces columellar show and rotates it down. [[src|Kridel 1999]]' },
                { t: 'p', x: 'In 287 patients, 97% of results were called satisfactory and 3% were revised. [[src|Kridel 1999]] The surgeons judged their own photographs, and counted patients as dissatisfied only if they asked for revision, so 97% is a best case.' },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Which base?** Ghavami 2008 starts with a columellar strut and adds a suture from crura to septum later. Toriumi 2020 prefers a caudal septal extension graft because it controls position best. Kridel 1999 sutures the crura straight to the septum. [[src|Ghavami 2008]] [[src|Toriumi 2020]] [[src|Kridel 1999]]' },
                        { t: 'p', x: '**What this guide teaches:** let the caudal septum decide. Long and straight: tongue-in-groove. Short or weak: extension graft. Already strong, with weak medial crura: strut. No study compares the three.' },
                        { t: 'p', x: '**Do the medial crura attach to the septum at all?** Lam 2002 lists the attachment as a major support. Daniel 1988 dissected cadavers and found that the two overlap without a direct ligament. [[src|Lam 2002]] [[src|Daniel 1988]] The practical advice is the same either way: separating them loses projection, so suture them back.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'You need 4 mm more projection. Why is a floating columellar strut the wrong choice?', a: 'It rests in soft tissue and adds only 1 to 2 mm. A larger gain needs a strut or graft fixed to the septum or spine.' },
                { t: 'check', id: 'c2', q: 'The columella hangs and the caudal septum is long, straight and central. Which method treats both, and how?', a: 'Tongue-in-groove. Suturing the medial crura back over the caudal septum hides the excess columella and fixes the base.' },
                { t: 'practice', refs: ['nasal-valve-repair:q42', 'nasal-valve-repair:q43'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['tip-base'] }, { m: 'facial-analysis', c: ['tip-support'] }],
        },
        {
            id: 'tip-move',
            n: '6.2',
            title: 'Set projection and rotation',
            ref: ['FPRS/Lateral crural steal and overlay maneuvers dynamically modify tip rotation and projection'],
            blocks: [
                { t: 'p', x: 'Picture the tip as a **tripod**: the two lateral crura are the upper legs, and the paired medial crura are the lower leg. Predict where the tip goes if you shorten both upper legs.' },
                {
                    t: 'figure',
                    src: 'images/quiz/nasal-valve-repair/tripod.svg',
                    alt: 'Three side views of the tip as a tripod, with the nose pointing left. Start: two lateral crura above, paired medial crura below. Steal: the tip moves outward and upward. Overlay: the tip moves back toward the face and upward.',
                    label: 'Steal and overlay',
                    cap: 'Schematic, not to scale. Gray dashes mark the starting position.',
                },
                {
                    t: 'table', wide: true,
                    head: ['', 'Lateral crural steal', 'Lateral crural overlay'],
                    rows: [
                        ['**How**', 'Move the dome laterally: borrow lateral crus and add it to the medial leg', 'Divide the lateral crus, overlap the ends and suture them'],
                        ['**Projection** (Goode ratio)', 'Up 0.06', 'Down 0.05'],
                        ['**Rotation** (nasolabial angle)', 'Up 10°', 'Up 13°'],
                        ['**Use for**', 'Drooping **and** underprojected tip', 'Markedly drooping **and** overprojected tip'],
                        ['**Source**', '[[src|Foda 1999]], 18 patients', '[[src|Foda 1999]], 10 patients'],
                    ],
                },
                { t: 'p', x: 'Both rotate the tip, so the question that separates them is **projection**. The measurements were taken at 6 months in 28 patients who were not randomized, and 14 of them had stable results at 2 years. [[src|Foda 1999]] Read the numbers as the direction and rough size of the change, not a promise for one patient.' },
                {
                    t: 'cards', cols: 2,
                    items: [
                        { h: 'More projection', blocks: [{ t: 'ul', items: ['Restore the base first', 'Suture the crura farther forward on the septum', 'Lateral crural steal', 'Tip graft last, if sutures are not enough [[src|Ghavami 2008]]'] }] },
                        { h: 'Less projection', blocks: [{ t: 'ul', items: ['Lower an overgrown septum (tension nose)', 'Release the medial crura from the septum', 'Suture the crura farther back', 'Lateral crural overlay [[src|Johnson 1995]] [[src|Foda 1999]]'] }] },
                    ],
                },
                {
                    t: 'call', k: 'pearl', label: 'Do not fake projection',
                    blocks: [{ t: 'p', x: 'Lowering the dorsum makes a tip look better projected without moving it. If the tip was too low to begin with, you now have a small nose with a low tip. Project the tip itself. [[src|Ghavami 2008]]' }],
                },
                { t: 'check', id: 'c1', q: 'The tip droops and sticks out too far. Steal or overlay?', a: 'Overlay. It rotates the tip up and brings it back. A steal would rotate it but add projection.' },
                { t: 'check', id: 'c2', q: 'Using the tripod, explain why losing medial crural support makes the tip droop.', a: 'The lower leg shortens or gives way, so the tip moves down and back.' },
                { t: 'practice', refs: ['nasal-valve-repair:q44', 'nasal-valve-repair:q45', 'facial-analysis:q35'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['tip-move'] }, { m: 'facial-analysis', c: ['tripod', 'tip-projection', 'tip-rotation'] }],
        },
        {
            id: 'tip-refine',
            n: '6.3',
            title: 'Refine the lateral crura',
            ref: [
                'FPRS/Cephalic trim of lower lateral cartilages must preserve at least six millimeters of lateral crus',
                'FPRS/Alar batten and lateral crural strut grafts prevent external nasal valve inspiratory collapse',
            ],
            blocks: [
                { t: 'p', x: 'The aim is not a small tip. It is an unbroken highlight that runs from the tip to the alar lobule, with shadow above it. [[src|Hamilton 2016]] [[src|Toriumi 2020]] A narrow tip between two hollows looks pinched and breathes badly.' },
                { t: 'h', x: 'First question: which way do the crura point?' },
                {
                    t: 'figure',
                    src: 'images/quiz/nasal-valve-repair/crus-angle.svg',
                    alt: 'Two front views of the tip. Well placed: the lateral crura run outward toward the outer corners of the eyes. Too steep: they run upward, less than 30 degrees from the midline, and the rim below has no cartilage.',
                    label: 'The angle decides the operation',
                    cap: 'Schematic. Measure from the midline to the long axis of the crus.',
                },
                {
                    t: 'table', wide: true,
                    head: ['Angle from the midline', 'Tip', 'Do this'],
                    rows: [
                        ['More than 30°', 'Bulbous or boxy, rim supported', 'Dome sutures, with a strut graft under the crus if it is weak. Leave the crus where it is [[src|Toriumi 2020]]'],
                        ['Less than 30°', 'Bulbous, with a rim that has no support', 'Free the crus from the vestibular skin, move it into a lower pocket, and support it with a strut 28 to 30 mm long [[src|Toriumi 2020]]'],
                    ],
                },
                { t: 'p', x: 'There is a second axis. Seen from the front, the crus should lie flat, facing outward, with its short axis roughly perpendicular to the septum. When it is turned on edge, parallel to the septum, it closes like a hinge on inspiration. The clue is a ball-shaped tip with a shadow on each side, like parentheses. Dome sutures alone make a smaller ball and leave the collapse. [[src|Hamilton 2016]]' },
                { t: 'p', x: 'The full lateral crural strut graft does several jobs: it flattens a boxy tip, holds a moved crus in place and lowers a retracted rim. Its designers reported graft-related problems in 4.5% of 88 patients followed for at least 3 months, did not measure breathing, and advise it only when simpler methods fail. [[src|Gunter 1997]]' },
                { t: 'h', x: 'Then sutures' },
                {
                    t: 'table', wide: true,
                    head: ['Suture', 'Use for', 'Side effect to look for'],
                    rows: [
                        ['**Transdomal**, through one dome', 'A wide arch', 'Hollows the lateral crus, more so the farther it sits from the apex of the dome [[src|Ghavami 2008]]'],
                        ['**Interdomal**, between domes', 'Well-shaped domes too far apart', 'Can flatten the tip or merge two tip points into one [[src|Guyuron 2003]] [[src|Ghavami 2008]]'],
                        ['**Medial crura to septum**', 'More projection and rotation', 'Pulls the columella in [[src|Guyuron 2003]]'],
                        ['**Lateral crural spanning**', 'Convex lateral crura', 'Can lengthen the nose, turn the tip down and retract the rim [[src|Guyuron 2003]]'],
                    ],
                },
                { t: 'p', x: 'Two authors describe the same goal for the dome in different words: place the suture near the **upper** (cephalic) edge, or angle it so that the **lower** (caudal) edge stands higher. [[src|Hamilton 2016]] [[src|Toriumi 2020]] Either way the lower edge stays full and supports the rim. After each suture look at the rim, not only the tip. If the crus has hollowed, loosen the suture or add a strut or rim graft.' },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Trim the upper edge of the crus?** Ghavami 2008 trims and keeps at least 6 mm. Foda 1999 keeps at least 5. Abdelwahab 2020 keeps 7 to 9. Toriumi 2020 and Foulad 2017 largely avoid the classic trim: they flatten or tighten the crus instead, because lost width is lost support. [[src|Ghavami 2008]] [[src|Foda 1999]] [[src|Abdelwahab 2020]] [[src|Toriumi 2020]] [[src|Foulad 2017]]' },
                        { t: 'p', x: '**What this guide teaches:** trim only width that is truly excess and keep at least 6 mm, [[src|Ghavami 2008]] more if the cartilage is weak. Never trim a steep crus to treat a bulbous tip.' },
                    ],
                },
                { t: 'h', x: 'Flatten by tension or by graft' },
                { t: 'ul', items: [
                    '**Lateral crural tensioning:** move 4 to 6 mm of lateral crus into the medial leg and hold the tip on a septal extension graft. The shorter, taut crus lies flatter. In 114 patients, 5.3% had a revision after a mean of 8.7 months. [[src|Foulad 2017]] Follow-up is short, breathing was not measured objectively, and almost all patients also had spreader grafts.',
                    '**Miniature lateral crural strut:** 10 to 14 mm long, under the upper half of the crus, for a mildly convex crus that does not need moving. [[src|Abdelwahab 2020]] Appearance scores improved, but there was no comparison group, only 33 of 52 patients were analyzed, and all of them also had tongue-in-groove.',
                ] },
                { t: 'check', id: 'c1', q: 'A bulbous tip has lateral crura 25° from the midline. The plan is a cephalic trim and dome sutures. What do you say?', a: 'The rim already has no cartilage behind it. Trimming takes more support away and invites notching and collapse. Free the crura, move them lower and support them with struts.' },
                { t: 'check', id: 'c2', q: 'You tie a transdomal suture and the tip looks better, but the crus beside it is now concave. What have you risked, and what are your options?', a: 'A pinched tip, a retracted rim and external valve collapse. Loosen or move the suture, or support the crus with a strut graft or the rim with a rim graft.' },
                { t: 'check', id: 'c3', q: 'Interdomal or transdomal: each dome is narrow and well shaped, but they are 8 mm apart.', a: 'Interdomal. The arches are fine; only the distance between them is wrong.' },
                { t: 'practice', refs: ['nasal-valve-repair:q46', 'nasal-valve-repair:q47', 'nasal-valve-repair:q48'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['tip-refine'] }, { m: 'facial-analysis', c: ['tip-defining-points', 'brow-tip-line'] }],
        },
        {
            id: 'rim',
            n: '6.4',
            title: 'Rim or columella: which one is wrong?',
            ref: ['FPRS/Alar rim retraction requires non-anatomical contour grafts, batten grafts, or composite chondrocutaneous grafting based on the Gorney classification'],
            blocks: [
                { t: 'p', x: 'Too much columella shows from the side. That has two opposite causes, and treating the wrong one makes the nose look worse.' },
                { t: 'p', x: 'Draw the **long axis of the nostril** on the side view. The rim should lie 1 to 2 mm above it and the columella 1 to 2 mm below it. [[src|Gunter 1996]] Added together, that is the 2 to 4 mm of columellar show that other authors quote. [[src|Kridel 1999]] [[src|Hamilton 2016]] Measuring the two halves tells you what the total cannot: **which side is out of place**.' },
                {
                    t: 'figure',
                    src: 'images/quiz/nasal-valve-repair/rim-columella.svg',
                    alt: 'Four side views of the nostril with its long axis dashed. Balanced: rim and columella equally close. Hanging columella: the columella lies too far below. Retracted ala: the rim lies too far above. Retracted columella: the columella lies too close.',
                    label: 'Measure from the dashed line',
                    cap: 'Schematic. The part that is out of place is drawn in red.',
                },
                {
                    t: 'table', wide: true,
                    head: ['Gunter class', 'What is wrong', 'Treat'],
                    rows: [
                        ['I', 'Hanging columella', 'Trim the caudal septum or membranous septum, or tongue-in-groove [[src|Gunter 1996]] [[src|Kridel 1999]]'],
                        ['II', 'Retracted ala', 'Bring the rim down: reposition the crus, or a composite graft of skin and cartilage [[src|Gunter 1996]]'],
                        ['III', 'Both I and II', 'Treat both, each by its own amount [[src|Gunter 1996]]'],
                        ['IV', 'Hanging ala', 'Excise a strip of vestibular skin, 3 mm at most [[src|Gunter 1996]]'],
                        ['V', 'Retracted columella', 'Columellar strut or contour graft [[src|Gunter 1996]]'],
                        ['VI', 'Both IV and V', 'Treat both [[src|Gunter 1996]]'],
                    ],
                },
                { t: 'h', x: 'Prevent retraction before you close' },
                { t: 'p', x: 'The last few millimeters of the rim have no cartilage even in a normal nose. [[src|Lam 2002]] They depend on the crus behind them. Trimming the crus, hollowing it with a tight dome suture, or moving it down leaves the rim to scar upward. Add a rim graft when any of these has been done and the rim looks weak. Choose an articulated rim graft, sutured to the tip, when the corner of the nostril is weak too. [[src|Ghavami 2008]] [[src|Foulad 2017]]' },
                { t: 'check', id: 'c1', q: 'Five millimeters of columella shows. The columella is 2 mm below the nostril axis. What is wrong, and which operation would be a mistake?', a: 'The rim is 3 mm above the axis, so the ala is retracted. Trimming the caudal septum would shorten the nose and leave the rim where it is.' },
                { t: 'check', id: 'c2', q: 'Name three steps in tip surgery that can lead to alar retraction.', a: 'Over-trimming the lateral crus, a tight dome suture that hollows it, and lateral crural spanning sutures or repositioning without support.' },
                { t: 'practice', refs: ['nasal-valve-repair:q49', 'facial-analysis:q46'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['rim', 'case-shape'] }, { m: 'facial-analysis', c: ['alar-columellar', 'columellar-show'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['nasal-valve-repair/tip'] = window.__QUIZ_CHAPTER;
