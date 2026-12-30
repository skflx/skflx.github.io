/* =============================================================
   Orbital floor repair
   Quiz · Interactive learning · orbital-floor · chapter 0
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'start',
    review: 'draft',
    title: 'Orbital floor repair',
    kicker: 'Start here',
    lede: 'How to repair an orbital floor fracture: the layers from skin to bone, who needs an operation and how soon, the routes through the lower eyelid, the steps, and what to do when a step fails.',
    intro: [
        { t: 'h', x: 'Know these cold' },
        { t: 'ul', items: [
            'Check vision, pupils and the eyeball before the fracture. A ruptured globe or falling vision changes the plan.',
            'The floor is thinnest **medial to the infraorbital nerve**. Blowouts start there.',
            'Behind the eyeball the floor **slopes up**. An implant has to rise with it.',
            'The **posterior ledge** is the palatine bone at the back of the floor. It is about 33 mm behind the rim [[src|Gooris 2017]], and the implant rests on it.',
            'The **inferomedial strut** is the bone where the floor meets the medial wall. It is a different structure from the ledge.',
            'A child with a quiet, white eye who cannot look up may have a trapped muscle. Release it within 24 hours, and at once if the **oculocardiac reflex** does not resolve. [[src|P7]]',
            'Large defects, about half of the floor or more, are the usual size reason to repair. Practices differ.',
            'The **preseptal** route stays in front of the orbital septum and keeps fat out of the way. The **retroseptal** route goes through the fat.',
            'Test **forced duction** in the operating room: before you start, after the tissue is free, and after the implant is in.',
            'Severe pain, a bulging tense orbit and falling vision after surgery mean an **orbital hematoma** until proven otherwise. Do the canthotomy and cantholysis at the bedside, before CT.',
        ] },
        { t: 'h', x: 'Five minutes before the case' },
        {
            t: 'table',
            head: ['If you find', 'Then plan'],
            rows: [
                ['Bone on all sides of a small defect', 'Lift the tissue out and cover the hole with a thin sheet that overlaps bone. [[src|AO 2012]]'],
                ['No bone left at the back of the floor', 'Look for the posterior ledge before you choose an implant. Use a rigid, shaped one. [[src|AO 2012]]'],
                ['Medial wall also broken', 'Plan a transcaruncular extension, and check that the implant covers both walls. [[src|Blessing 2021]]'],
                ['Rounded or displaced inferior rectus on CT', 'Expect tissue in the sinus. Free it from every edge of the hole.'],
                ['Child with a narrow crack and a trapped muscle', 'Same-day release. The hole may need little or no implant. [[src|Reasoning]]'],
                ['Bradycardia, nausea or fainting on upgaze', 'Tell anesthesia before anyone pulls on the eye. Go now if it does not resolve. [[src|P7]]'],
                ['Displaced rim or cheekbone', 'Put the rim back first. It is the front support for the floor implant. [[src|Reasoning]]'],
                ['Blood thinner or bleeding disorder', 'Settle the plan with the prescriber. Arrange close vision checks afterward. [[src|Reasoning]]'],
            ],
        },
        {
            t: 'sequence',
            id: 's1',
            q: 'Put the parts of the operation in order.',
            items: ['Forced duction test and eye shield', 'Incision through the lower lid', 'Cut the periosteum on the front of the rim', 'Lift tissue out of the sinus', 'Find the posterior ledge', 'Seat the implant', 'Repeat forced duction, then close'],
        },
        { t: 'h', x: 'Sources' },
        {
            t: 'cards',
            cols: 1,
            items: [
                { h: 'Textbooks, 2012 and 2021', blocks: [{ t: 'p', x: 'The **AO** manual, chapter 3.4 on orbital fractures, for the shape of the floor and the steps. *Cummings Pediatric Otolaryngology*, chapter 7, for trapdoor fractures and the lid routes. [[src|AO 2012]] [[src|P7]]' }] },
                { h: 'Papers read in full, 2010 to 2025', blocks: [{ t: 'p', x: '**Blessing** 2021 on large defects with no posterior support; **Uemura** 2016 and **Giraddi** 2012 on lid routes; **Hwang** 2010 on lower lid anatomy; **Perez** 2025, a survey of surgeons; **Park** 2021, **Latona** 2022 and **Oester** 2012 on orbital hematoma and its release.' }] },
                { h: 'Papers read as abstracts only, 2001 to 2026', blocks: [{ t: 'p', x: 'Most measurement studies, the meta-analyses on size, timing and lid routes, and the reviews of implant materials and antibiotics. Each citation says so.' }, { t: 'p', x: 'Steps tagged [[src|Reasoning]] are inferred from the anatomy. Text in red is for the owner to check.' }] },
            ],
        },
        {
            t: 'call', k: 'trap', label: 'Currency check',
            blocks: [
                { t: 'p', x: 'Most studies compare patients who were operated on early or late, or through one route or another, because a surgeon chose it. Worse injuries may have been treated differently, so the differences are not proof of cause. Checked 2026-12. Draft: medical content not yet verified by the owner.' },
            ],
        },
        {
            t: 'call', k: 'hook', label: 'Surgeons do this operation differently',
            blocks: [
                { t: 'p', x: 'The size that needs repair, preseptal or retroseptal route, routine or selective canthotomy, implant material and postoperative imaging all vary. The guide shows the main ways. Ask your attending which they use and why.' },
            ],
        },
        {
            t: 'call', k: 'hook', label: 'What this guide leaves out',
            blocks: [
                { t: 'p', x: 'Cheekbone fractures and naso-orbito-ethmoid fractures have their own question modules. This guide covers the rim only where it changes the floor repair, and the medial wall only where it is part of the same defect. Orbital roof fractures are not covered.' },
            ],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['orbital-floor/start'] = window.__QUIZ_CHAPTER;
