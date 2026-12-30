/* =============================================================
   Choose the corridor
   Quiz · Interactive learning · eea-skull-base · chapter 1
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'why',
    title: 'Choose the corridor',
    kicker: '1 · Choose the corridor',
    review: 'draft',
    lede: 'The tumor picks the direction, the carotids and optic nerves set the width, and the expected leak decides what you do to the septum before anything else.',
    src: 'Atlas ch. 27 to 31 · Kraimer 2024 · Zwagerman 2019',
    tldr: [
        'The sella is the center. Planum and tuberculum are above and in front, clivus below, pterygoid base to the side.',
        'Read the scan for five things: air, septa, carotids, optic nerve, septum of the nose.',
        'A leak is high-flow when a cistern or ventricle is opened, or the dural hole is larger than 1 cm².',
        'Protect the flap before you open the sphenoid. Afterwards may be too late.',
    ],
    sections: [
        {
            id: 'corridor',
            n: '1.1',
            title: 'Which corridor for which target',
            ref: [
                'Sinus/Transsellar EEA provides direct access to pituitary adenomas and Rathke cleft cysts',
                'Sinus/Transplanum and transtuberculum EEA corridors expose suprasellar craniopharyngiomas',
                'Sinus/Transpterygoid EEA exposes juvenile nasopharyngeal angiofibromas and lateral sphenoid defects',
                'Sinus/Transclival EEA provides midline access to clival chordomas and chondrosarcomas',
                'Sinus/Transcribriform EEA provides access to olfactory groove meningiomas and esthesioneuroblastomas',
            ],
            blocks: [
                { t: 'p', x: '**Predict first.** On the blank section, name the five stretches of bone from front to back. Say what lies directly behind each one. Then switch on the layers.' },
                {
                    t: 'layers',
                    id: 'sagittal-corridors',
                    alt: 'Midline section through the nose, sphenoid sinus, sella and clivus. Switches add the vessels, the five corridors and labels.',
                    base: 'images/quiz/eea-skull-base/sagittal-blank.webp',
                    mode: 'toggle',
                    layers: [
                        { id: 'corridors', label: 'Corridors', src: 'images/quiz/eea-skull-base/sagittal-corridors.svg' },
                        { id: 'vessels', label: 'Vessels', src: 'images/quiz/eea-skull-base/sagittal-vessels.svg' },
                        { id: 'labels', label: 'Labels', src: 'images/quiz/eea-skull-base/sagittal-labels.svg' },
                        { id: 'vessel-labels', label: 'Vessel labels', src: 'images/quiz/eea-skull-base/sagittal-vessel-labels.svg' },
                    ],
                    cap: 'Schematic, nose to the left. 1 cribriform plate, 2 planum, 3 tuberculum, 4 sella, 5 clivus. [[vet|Hand-placed anatomy: check the positions.]]',
                },
                {
                    t: 'table', wide: true,
                    head: ['Corridor', 'Typical target', 'What limits it', 'Behind the dura'],
                    rows: [
                        ['**Transsellar**', 'Pituitary adenoma, Rathke cleft cyst', 'Both carotids and cavernous sinuses', 'Gland, then the diaphragm with the chiasm above it'],
                        ['**Transtuberculum, transplanum**', 'Tuberculum or planum meningioma, tumor above the sella such as craniopharyngioma', 'Medial opticocarotid recesses and optic canals', 'Chiasm, stalk, superior hypophyseal arteries, anterior communicating artery'],
                        ['**Transpterygoid**', 'Lateral recess leak or encephalocele, angiofibroma, tumor beside the carotid', 'V2 above, vidian canal and petrous carotid behind', 'Middle fossa and temporal lobe'],
                        ['**Transclival**', 'Chordoma, chondrosarcoma', 'Paraclival carotids; Eustachian tubes lower down', 'Nerve VI, basilar artery, pons'],
                        ['**Transcribriform**', 'Esthesioneuroblastoma, olfactory groove meningioma', 'Both orbits', 'Olfactory bulbs, frontal lobes'],
                    ],
                },
                { t: 'p', x: 'Targets and limits are from the atlas. [[src|Atlas ch. 25]] [[src|Atlas ch. 27]] [[src|Atlas ch. 29]] [[src|Atlas ch. 30]] Corridors are combined when a tumor crosses more than one: a large adenoma that climbs above the sella may need the tuberculum removed as well. [[src|Reasoning]]' },
                {
                    t: 'call', k: 'mech', label: 'Why go through the nose at all',
                    blocks: [{ t: 'p', x: 'The optic nerves and carotids lie **lateral** to a midline tumor. From below you reach the tumor without crossing them, and you meet its dural blood supply first. A tumor that lies lateral to the optic nerve or carotid loses this advantage. [[src|Mohyeldin 2020]] [[src|Reasoning]]' }],
                },
                { t: 'check', id: 'c1', q: 'A tumor sits above a normal-sized sella, in front of the stalk. Which bone comes off, and what stops you laterally?', a: 'The tuberculum and the back of the planum. The medial opticocarotid recesses and optic canals stop you on each side.' },
                { t: 'check', id: 'c2', q: 'Name what lies behind the dura of the clivus.', a: 'Nerve VI, the basilar artery and the pons.' },
                { t: 'practice', refs: ['eea-skull-base:q1', 'eea-skull-base:q2'] },
            ],
            drill: [{ m: 'eea-skull-base', c: ['corridor'] }],
        },
        {
            id: 'scan',
            n: '1.2',
            title: 'Read the scan before the room does',
            ref: [
                'Sinus/Sphenoid sinus pneumatization patterns dictate carotid and optic canal exposure',
                'Sinus/Intersphenoid sinus septations frequently insert directly onto the internal carotid canal',
                'Sinus/Onodi cells place the optic nerve and carotid artery at risk during posterior ethmoidectomy',
                'Sinus/Opticocarotid recesses on coronal CT demarcate the paraclinoid ICA and optic strut',
            ],
            blocks: [
                { t: 'p', x: 'Use CT for bone and air, and MRI for tumor, chiasm and carotid. Load both on navigation. [[src|Atlas ch. 28]] [[src|Atlas ch. 29]] Go through the same five questions each time.' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Air (sagittal).** *Sellar or postsellar*: air reaches under or behind the sella, so the bulges are visible. *Presellar*: air stops in front of the sella. *Conchal*: almost no air, so you drill to find everything. [[src|Atlas ch. 28]]' },
                        { n: '2', x: '**Septa inside the sinus (axial and coronal).** Follow each one to where it ends. In one review, 49% of sphenoids had at least one septum attached to a carotid. [[src|Sharma 2022]]' },
                        { n: '3', x: '**Carotids (all three planes).** Distance between them, bulge into the sinus, missing bone. The bone can be under 0.5 mm thick, is missing in up to 22%, and the two arteries can be as close as 4 mm. [[src|Padhye 2014]]' },
                        { n: '4', x: '**Optic nerve (coronal).** Look for an **Onodi cell**, a posterior ethmoid cell that sits above or beside the sphenoid and may contain the nerve. [[src|Atlas ch. 28]]' },
                        { n: '5', x: '**Nose.** Septal bend and spurs, earlier surgery, sinus infection. The bend helps choose the flap side. Active bacterial sinusitis may mean treating that first. [[src|Atlas ch. 29]]' },
                    ],
                },
                {
                    t: 'table',
                    head: ['Air pattern', 'How common', 'In the room'],
                    rows: [
                        ['Conchal', '5 to 10% [[src|Atlas ch. 27]]', 'No landmarks. Navigation, Doppler, diamond drill in the midline'],
                        ['Presellar', '25 to 30% [[src|Atlas ch. 27]]', 'You see the front of the sella. The clivus and paraclival carotids are buried'],
                        ['Air under or behind the sella', '65% [[src|Atlas ch. 27]]', 'The full set of bulges. More landmarks, and thinner bone over the arteries'],
                    ],
                },
                { t: 'p', x: '**Risk factors for carotid injury:** revision surgery, earlier radiotherapy, bromocriptine treatment and acromegaly. [[src|Padhye 2014]]' },
                {
                    t: 'call', k: 'trap', label: 'Same air, two names',
                    blocks: [{ t: 'p', x: 'One chapter calls the commonest pattern “sellar”, two others call it “postsellar”. [[src|Atlas ch. 29]] [[src|Atlas ch. 27]] [[src|Atlas ch. 28]] The groupings differ, not the anatomy. Describe what you see: “air reaches the clivus” is clearer than either label.' }],
                },
                { t: 'check', id: 'c1', q: 'You see a posterior ethmoid cell above the sphenoid on the coronal CT. What is the danger?', a: 'It is an Onodi cell. The optic nerve, sometimes the carotid, may run in its wall, so entering it as if it were the sphenoid puts the nerve at risk.' },
                { t: 'check', id: 'c2', q: 'What do you lose, and what do you gain, when the sphenoid has very little air?', a: 'You lose the bulges that show carotid, optic nerve and sella. You gain thicker bone over the arteries, but you must drill it, guided by navigation and Doppler.' },
                { t: 'practice', refs: ['eea-skull-base:q3', 'eea-skull-base:q4'] },
            ],
            drill: [{ m: 'eea-skull-base', c: ['scan'] }],
        },
        {
            id: 'plan-repair',
            n: '1.3',
            title: 'Plan the repair before the approach',
            ref: [
                'Sinus/The Hadad-Bassagasteguy nasoseptal flap is pedicled on the posterior septal artery',
                'Sinus/Vascularized nasoseptal and regional pedicled flaps provide robust skull base reconstruction for high-flow CSF leaks and large dural defects',
            ],
            blocks: [
                { t: 'p', x: 'Opening the sphenoid downward and removing the back of the septum both cut across the artery that feeds the nasoseptal flap. So the question “will I need a flap?” is answered **first**.' },
                {
                    t: 'table', wide: true,
                    head: ['What you expect', 'Example', 'What to do to the septum first'],
                    rows: [
                        ['No leak, or a small one', 'Small adenoma inside the sella', 'Rescue flap: cut only the back upper part and push the artery down out of the way. [[src|Rivera-Serrano 2011]]'],
                        ['Uncertain', 'Large adenoma that stretches the diaphragm', 'Rescue flap, finished into a full flap if a leak appears. In 113 adenomas done this way, 27 leaked during surgery and 23 of the flaps were completed. [[src|Zhang 2020]]'],
                        ['Cistern will be opened', 'Tuberculum meningioma, craniopharyngioma, clival tumor', 'Full nasoseptal flap at the start, stored out of the way. [[src|Atlas ch. 29]] [[src|Atlas ch. 31]]'],
                    ],
                },
                { t: 'h', x: 'What “high-flow” means' },
                { t: 'p', x: '**High-flow:** a cistern or ventricle is opened into the nose, **or** the dural hole is larger than 1 cm². [[src|Kraimer 2024]] [[src|Zwagerman 2019]] The atlas uses only the first part. [[src|Atlas ch. 31]] High-flow or large defects get several layers with a flap that carries its own blood supply. [[src|Atlas ch. 31]]' },
                {
                    t: 'call', k: 'pearl', label: 'Which side for the flap',
                    blocks: [{ t: 'p', x: 'Either side works. Tumor side, septal bend, spurs and sphenoid shape decide. [[src|Atlas ch. 29]] For a clival tumor, one team takes the flap from the side opposite the most lateral tumor. [[src|Atlas ch. 30]] For a transpterygoid approach, the artery on the tumor side is often divided, so take the flap from the other side. [[src|Reasoning]]' }],
                },
                {
                    t: 'call', k: 'hook', label: 'Surgeons differ',
                    blocks: [{ t: 'p', x: '**A flap for every pituitary case, or only when it leaks?** In a survey of 121 centers, a rescue flap was the commonest choice when no leak was expected (56%). [[src|Gazmenga 2026]] The shared goal is to leave the artery usable. A full flap that turns out not to be needed still costs crusting, and can cost smell. [[src|Kraimer 2024]]' }],
                },
                { t: 'check', id: 'c1', q: 'Why not open the sphenoid first and raise the flap later if it leaks?', a: 'Enlarging the opening downward cuts the posterior septal artery. The flap would then have no blood supply.' },
                { t: 'check', id: 'c2', q: 'Give two findings that make a leak high-flow.', a: 'A cistern or ventricle opened into the nose, or a dural defect larger than 1 cm².' },
                { t: 'practice', refs: ['eea-skull-base:q5', 'eea-skull-base:q6'] },
            ],
            drill: [{ m: 'eea-skull-base', c: ['plan-repair'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['eea-skull-base/why'] = window.__QUIZ_CHAPTER;
