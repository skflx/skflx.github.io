/* =============================================================
   Chin
   Quiz · Interactive learning · facial-feminization · chapter 2
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'chin',
    title: 'Chin',
    kicker: '2 · Chin',
    review: 'draft',
    lede: 'Decide whether the chin is too wide, too tall or too square. Then make a horizontal cut that clears the nerve canal, and keep the pieces attached to soft tissue.',
    src: 'Guyuron 2008 · Capitán 2023 · Di Maggio 2023 · Lin 2020',
    tldr: [
        'Name the problem first: width, height, shape or projection.',
        'The nerve canal dips below the mental foramen. 6 mm of clearance covers most patients, not all.',
        'T-osteotomy: one horizontal cut, two vertical cuts, take out the central block, bring the sides together.',
        'Do not strip the side pieces bare. They need their soft tissue to survive.',
        'Repair the mentalis. If you do not, the chin pad can drop.',
    ],
    sections: [
        {
            id: 'ch-plan',
            n: '2.1',
            title: 'Why operate, and what to change',
            blocks: [
                { t: 'p', x: 'Men tend to have a square chin with two points of light reflection. Women tend to have a rounder chin with one. [[src|Guyuron 2008]]' },
                {
                    t: 'table',
                    head: ['Problem', 'Bone operation'],
                    rows: [
                        ['**Too wide**', 'Horizontal cut, then remove a central block (T-osteotomy). Reported blocks: 6 to 12 mm [[src|Sati 2011]]'],
                        ['**Too tall**', 'Two horizontal cuts, and remove the bone between them [[src|Guyuron 2008]], or remove the lower border [[src|Capitán 2023]]'],
                        ['**Too wide and too tall**', 'Remove a horizontal strip and a central block together, as one T-shaped piece [[src|Di Maggio 2023]]'],
                        ['**Off center**', 'Horizontal cut, and slide the lower piece across [[src|Pokrowiecki chin]]'],
                        ['**Wide or square at the sides**', 'Cut away bone on each side and leave the middle in place, so nothing needs a plate [[src|Bao 2026]]'],
                    ],
                },
                {
                    t: 'call', k: 'hook', label: 'Surgeons differ: does the chin need narrowing?',
                    blocks: [
                        { t: 'p', x: 'Technique papers describe narrowing as the usual feminizing step. [[src|Pokrowiecki chin]] A study of 43 male and 43 female skulls concluded that most patients do not need less width, that height reduction could be considered, and that contour matters most. [[src|Fodor 2025]] Skulls show average anatomy. They do not show what patients want or how soft tissue will drape.' },
                        { t: 'p', x: '**Shared goal:** a contour that suits this patient. Measure width and height separately before you choose.' },
                    ],
                },
                {
                    t: 'call', k: 'hook', label: 'Surgeons differ: how to shorten a tall chin',
                    blocks: [
                        { t: 'ul', items: [
                            '**Remove the lower border.** Nothing needs a plate. One team prefers this because the middle-strip method leaves a weak lower piece that can die, and puts roots and nerves at more risk. [[src|Capitán 2023]]',
                            '**Remove a middle strip.** Another team avoids cutting the lower border, because it leaves a sharp edge that can be felt and can detach the tongue and digastric muscles, which may narrow the airway. [[src|Di Maggio 2023]]',
                        ] },
                        { t: 'p', x: 'Neither chapter gives numbers for these risks. Both agree on one point: if the lower border is removed, resuspend the soft tissue under the chin. [[src|Capitán 2023]] [[src|Di Maggio 2023]]' },
                    ],
                },
                { t: 'p', x: 'Be careful with simply shaving the point of the chin through the mouth. The bone gets smaller but the soft tissue does not, so the chin pad can sag. [[src|Zide 1999]]' },
                { t: 'check', id: 'c1', q: 'A chin is narrow enough but too tall. Why does a T-osteotomy not solve this?', a: 'Taking out a central block reduces width only. Height needs a horizontal slice of bone removed.' },
                { t: 'check', id: 'c2', q: 'What can go wrong if the bony point is shaved through the mouth and nothing else is done?', a: 'The soft tissue loses its support and the chin pad sags.' },
                { t: 'practice', refs: ['facial-feminization:q12', 'facial-feminization:q13'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['ch-plan'] }],
        },
        {
            id: 'ch-risk',
            n: '2.2',
            title: 'Anatomy at risk',
            blocks: [
                { t: 'p', x: 'Before you look: where is the lowest point of the nerve, compared with the foramen you can see?' },
                {
                    t: 'figure',
                    src: 'images/quiz/facial-feminization/chin-risk.webp',
                    alt: 'Front view of the mandible. The mental nerves leave their foramina. A dashed line shows the canal dipping below each foramen before it turns up to exit. The horizontal osteotomy passes below the dip, 6 mm under the foramen.',
                    label: 'The canal runs lower than the foramen',
                    cap: 'Schematic on a real mandible model with the chin lengthened. [[vet|The course of the canal is drawn by hand.]] Bone: BodyParts3D, © The Database Center for Life Science, CC BY 4.0, modified.',
                },
                {
                    t: 'table',
                    head: ['Clearance below the foramen', 'Source'],
                    rows: [
                        ['At least 4.5 mm: the average depth of the dip', 'Dissection and dry bone [[src|Hwang 2005]]'],
                        ['At least 5 mm, and below the canine root', 'Technique review [[src|Guyuron 2008]]. One team plans its cutting guides with the same 5 mm margin from the nerve [[src|Capitán 2023]]'],
                        ['At least 6 mm, from the canal’s lower border at the foramen: no permanent nerve injury in 50 cases, 3 in the 50 before', 'One surgeon, before and after [[src|Ousterhout 1996]]. An atlas chapter gives the same 6 mm minimum, from where the nerve exits [[src|Di Maggio 2023]]'],
                        ['5 to 6 mm still leaves 9.9% of sides at risk. 7 mm leaves 2.5%, 8 mm leaves 0.5%', '634 sides on cone-beam CT [[src|Lin 2020]]'],
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'Source conflict: how far below?',
                    blocks: [
                        { t: 'p', x: 'An average is not a safe limit: about half of patients have a deeper dip than the average. A lower cut is safer for the nerve but leaves a thinner piece to plate. [[src|Reasoning]]' },
                        { t: 'p', x: '**What this guide teaches:** trace the canal on this patient’s CT and clear its lowest point. Without a tracing, keep at least 6 mm [[src|Ousterhout 1996]], and 7 to 8 mm where the chin is tall enough. [[src|Lin 2020]]' },
                    ],
                },
                { t: 'ul', items: [
                    '**Tooth roots:** the canine is the longest. Cut below it. [[src|Guyuron 2008]] Screws can injure roots too.',
                    '**Blood supply:** side pieces stripped of all soft tissue can resorb. [[src|Pokrowiecki chin]]',
                    '**Mentalis:** it holds up the lower lip and chin pad. Leave a cuff of muscle on the bone to sew to. [[src|Capitán 2023]]',
                ] },
                { t: 'check', id: 'c1', q: 'Why is 5 mm below the mental foramen not safe for everyone?', a: 'The canal can dip lower than that before it turns up to the foramen. At 5 to 6 mm about 1 side in 10 was at risk in a CT study.' },
                { t: 'check', id: 'c2', q: 'Name the two structures that set the upper limit of the horizontal cut.', a: 'The lowest point of the nerve canal, and the tip of the canine root.' },
                { t: 'practice', refs: ['facial-feminization:q14', 'facial-feminization:q15'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['ch-risk'] }],
        },
        {
            id: 'ch-steps',
            n: '2.3',
            title: 'The critical steps (narrowing)',
            blocks: [
                { t: 'p', x: '**Say the steps before you read on.** For each one, name what can be injured.' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Incise** about 1 cm to the lip side of the sulcus, so there is enough tissue on the gum side to sew to. [[src|Guyuron 2008]] Divide mentalis and leave a cuff on the bone. [[src|Capitán 2023]] At risk: watertight closure.' },
                        { n: '2', x: '**Expose bone and find both mental nerves.** [[src|Guyuron 2008]] Leave the lower border attached. [[src|Pokrowiecki chin]] At risk: mental nerve, blood supply.' },
                        { n: '3', x: '**Mark the midline** on the bone with the saw. [[src|Guyuron 2008]] Carry the mark above and below the planned cut. [[src|Reasoning]] At risk: symmetry.' },
                        { n: '4', x: '**Cut horizontally** below the canal and the canine root, with retractors guarding the nerves. [[src|Guyuron 2008]] Finish the inner cortex on both sides, so the piece does not break. [[src|Reasoning]]' },
                        { n: '5', x: '**Cut out the central block.** Leave the side pieces on their soft tissue. [[src|Pokrowiecki chin]]' },
                        { n: '6', x: '**Bring the sides together and fix them** with at least 2 screws in each piece. [[src|Guyuron 2008]] Keep screws away from roots.' },
                        { n: '7', x: '**Burr the step** where each side piece now sits inside the jawline. [[src|Pokrowiecki chin]]' },
                        { n: '8', x: '**Repair mentalis at the level where it was divided,** then close mucosa. [[src|Guyuron 2008]] At risk: lip position.' },
                    ],
                },
                {
                    t: 'call', k: 'hook', label: 'Surgeons differ: through the mouth or under the chin?',
                    blocks: [
                        { t: 'p', x: '**Through the mouth:** one team uses only this route. [[src|Capitán 2023]] It leaves no skin scar. [[src|Reasoning]] **Under the chin:** one team prefers it. It reports less contamination and lip ptosis, and the nerve stays above the saw. The same incision reaches the thyroid cartilage. [[src|Di Maggio 2023]] Neither chapter compares the two with patient numbers.' },
                        { t: 'p', x: 'The steps above are for the mouth. **Shared goals:** see and protect the mental nerves, and restore soft-tissue support.' },
                    ],
                },
                {
                    t: 'layers',
                    id: 'ch-narrow',
                    alt: 'Three views of the same chin. 1: one horizontal and two vertical cuts marked. 2: the central block taken out. 3: the two side pieces joined in the midline with two miniplates, leaving a step at each side.',
                    base: 'images/quiz/facial-feminization/chin-step-1.webp',
                    mode: 'step',
                    layers: [
                        { id: 'cuts', label: '1. Cuts', src: 'images/quiz/facial-feminization/chin-step-1.webp' },
                        { id: 'block', label: '2. Central block out', src: 'images/quiz/facial-feminization/chin-step-2.webp' },
                        { id: 'join', label: '3. Join and fix', src: 'images/quiz/facial-feminization/chin-step-3.webp' },
                    ],
                    cap: 'Steps 4 to 7. Schematic on a real mandible model. [[vet|The bone cuts were placed by hand.]] Soft tissue is left out. Bone: BodyParts3D, © The Database Center for Life Science, CC BY 4.0, modified.',
                },
                { t: 'check', id: 'c1', q: 'Why mark the midline before the horizontal cut?', a: 'Once the lower piece is free there is no fixed reference. The mark shows whether the chin is centered when you plate it.' },
                { t: 'check', id: 'c2', q: 'You join the side pieces and feel a ledge along the jaw. What is it, and what do you do?', a: 'The side pieces moved inward and the mandible above did not. Burr the ledge until the jawline is smooth.' },
                { t: 'practice', refs: ['facial-feminization:q16', 'facial-feminization:q17'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['ch-steps'] }],
        },
        {
            id: 'ch-backup',
            n: '2.4',
            title: 'If it goes wrong',
            blocks: [
                {
                    t: 'table',
                    head: ['What happens', 'First move'],
                    rows: [
                        ['**Mental nerve is cut**', '[[vet|Repair the mental nerve without tension, and record it.]] [[src|Reasoning]]'],
                        ['**Nerve is intact but the lip is numb**', 'Record the area and follow it. Numbness can come from stretch or from injury inside the canal.'],
                        ['**A side piece has come free**', '[[vet|A free side piece is now a bone graft. Fix it rigidly, cover it well, and watch for infection and resorption.]] [[src|Reasoning]]'],
                        ['**Chin is off center**', 'Take the screws out and line up the midline marks before closing.'],
                        ['**Wound opens**', 'After an osteotomy it may heal with local care. An exposed implant usually has to come out. [[src|Guyuron 2008]]'],
                        ['**Chin pad sags or lower teeth show**', 'Suspect a failed mentalis repair. Reattach the muscle to bone. [[src|Sati 2011]]'],
                    ],
                },
                {
                    t: 'call', k: 'hook', label: 'Surgeons differ: plate three pieces, or trim the sides in place?',
                    blocks: [
                        { t: 'p', x: 'In one series, 136 patients had a plated three-piece genioplasty and 42 had bone removed from each side without plates. Revision: 12.5% against 0 (P = 0.008). Abscess: 7.4% against 0. [[src|Bao 2026]]' },
                        { t: 'p', x: 'The patients were not randomized. The abscess difference alone could be chance (our Fisher exact test from the published counts, P = 0.12). [[src|Reasoning]]' },
                        { t: 'p', x: 'The two do different things: only the plated operation removes the middle. Match the operation to the named problem.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Three weeks after surgery the lower teeth show at rest. What failed?', a: 'Most likely the mentalis repair, so the lip and chin pad have dropped.' },
                { t: 'check', id: 'c2', q: 'No abscess occurred in 42 patients. Why does that not prove the method has no infection risk?', a: 'With 42 patients and no events, a true rate of up to about 8% is still possible.' },
                { t: 'practice', refs: ['facial-feminization:q18', 'facial-feminization:q19'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['ch-backup'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['facial-feminization/chin'] = window.__QUIZ_CHAPTER;
