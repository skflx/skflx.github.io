/* =============================================================
   Endonasal skull base approaches
   Quiz · Interactive learning · eea-skull-base · chapter 0
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'start',
    review: 'draft',
    title: 'Endonasal skull base approaches (EEA)',
    kicker: 'Start here',
    lede: 'One entry, several exits. You open the sphenoid sinus the same way each time, then remove bone in the direction of the tumor. This guide teaches the anatomy around that sinus first, then the transsphenoidal operation step by step, then what each extended corridor adds.',
    intro: [
        { t: 'h', x: 'Know these cold' },
        { t: 'ul', items: [
            '**The artery to the flap crosses the face of the sphenoid below its natural opening and above the choana.** Move that mucosa down, unbroken, before you enlarge the opening downward.',
            '**The back wall from top to bottom in the midline:** planum, tuberculum, sella, clival recess.',
            '**The lateral opticocarotid recess** lies between the optic nerve (above) and the carotid (below and medial). **The medial opticocarotid recess** marks the lateral limit of bone removal above the sella.',
            '**A septum inside the sphenoid often ends on the carotid canal.** Cut it or drill it. Never twist it.',
            '**Follow the vidian canal backward to reach the front bend of the petrous carotid.** It is a guide, not a guarantee: confirm with navigation and Doppler.',
            '**In the cavernous sinus, nerve VI is the one beside the artery.** III, IV, V1 and V2 are in the lateral wall.',
            '**Decide on the repair before the first cut,** because the flap has to be protected before the sphenoid is opened.',
        ] },
        { t: 'h', x: 'Five minutes before the case' },
        {
            t: 'table',
            head: ['Check', 'Why it changes the operation'],
            rows: [
                ['Where the tumor sits: sella, above it, behind it, or lateral', 'It chooses the corridor (section 1.1)'],
                ['Sphenoid air: does it reach under and behind the sella?', 'Little air means fewer landmarks and more drilling'],
                ['Where each septum inside the sinus ends', 'If it ends on a carotid, drill it'],
                ['Both carotids, in three planes: distance apart, bare bone, bulge into the sinus', 'This is the width of your safe window'],
                ['A posterior ethmoid cell above or beside the sphenoid (Onodi cell)', 'The optic nerve may be in it'],
                ['Septum: which way it bends, spurs, earlier surgery, perforation', 'It decides the flap side, and whether there is a flap at all'],
                ['Expected leak: none, small, or a cistern opened', 'Rescue flap, or full flap from the start'],
                ['Vision, fields and hormones on record; steroid plan agreed', 'You need a baseline to compare with tonight'],
            ],
        },
        { t: 'p', x: 'Say the plan in one breath: **the corridor, the two structures that limit it, the flap side, and the repair for the leak I expect.**' },
        { t: 'h', x: 'How to use it' },
        {
            t: 'steps',
            items: [
                { n: '1', x: '**Choose the corridor** (target, scan, repair)' },
                { n: '2', x: '**Anatomy** (way in, back wall, carotid, cavernous sinus, pterygoid base). Draw each one before you switch on the answers.' },
                { n: '3', x: '**Transsphenoidal steps** (the operation you will see most)' },
                { n: '4', x: '**Extended corridors** (planum, pterygoid, clivus, cribriform plate)' },
                { n: '5', x: '**Backup plan** (choose the repair, carotid injury, trouble afterwards, clinic)' },
            ],
            cap: 'Short on time: read chapter 2, then sections 3.2 to 3.6. The question module has recall and four cases.',
        },
        { t: 'h', x: 'Sources' },
        {
            t: 'cards',
            cols: 1,
            items: [
                {
                    h: 'Atlas of Endoscopic Sinus and Skull Base Surgery, 2nd ed. (2019)',
                    blocks: [{ t: 'p', x: 'The main source for technique. Chapters 8, 16, 19, 24, 25 and 27 to 31, text read in full.' }],
                },
                {
                    h: 'Papers read in full (2014 to 2024)',
                    blocks: [{ t: 'p', x: '**Kraimer** 2024 (repair by site), **Padhye** 2014 and **Sharma** 2022 (carotid injury), **Dallan** 2024 and **Lakshman** 2022 (vidian canal), **Zhang** 2020 (rescue flap), **Mohyeldin** 2020 (tuberculum meningioma video and text).' }],
                },
                {
                    h: 'Papers read as abstracts only (2006 to 2026)',
                    blocks: [{ t: 'p', x: 'All the rest, including the randomized lumbar drain trial and most of the carotid anatomy studies. Each source chip says so.' }],
                },
                {
                    h: 'Study doc (2026)',
                    blocks: [{ t: 'p', x: 'The owner’s own notes on how one OHSU team sets up, closes and debrides. Unpublished, one team’s way.' }],
                },
            ],
        },
        {
            t: 'call', k: 'trap', label: 'Currency check',
            blocks: [
                { t: 'p', x: 'Checked 2026-12. Sources disagree on the lumbar drain, on how far to trust the vidian canal, on blood pressure during a carotid bleed, and on the cause of lateral recess leaks. Each is marked where it matters. Draft: medical content not yet verified by the owner.' },
            ],
        },
        {
            t: 'call', k: 'hook', label: 'What this guide leaves out',
            blocks: [
                { t: 'p', x: 'Medical treatment of pituitary tumors, radiotherapy, the open approaches, and the approach to the upper neck joint through the nose. Tumor dissection is described only as far as an otolaryngology resident needs to follow it. Ask your team about flap side, when a full flap is raised, sealant, packing and lumbar drains: these vary most.' },
            ],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['eea-skull-base/start'] = window.__QUIZ_CHAPTER;
