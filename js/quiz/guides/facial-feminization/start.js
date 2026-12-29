/* =============================================================
   Facial feminization: forehead and chin
   Quiz · Interactive learning · facial-feminization · chapter 0
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'start',
    review: 'draft',
    title: 'Facial feminization: forehead and chin',
    kicker: 'Start here',
    lede: 'Two bone operations. The forehead chapter sets back the front wall of the frontal sinus. The chin chapter narrows or shortens the chin. Each chapter covers why to operate, what is at risk, the steps, and what to do when a step fails.',
    intro: [
        { t: 'h', x: 'Know these cold' },
        { t: 'ul', items: [
            'The CT decides the forehead operation: how thick is the **anterior table**, and how deep is the sinus behind it?',
            'Burring alone cannot flatten a prominent sinus with a thin front wall. That needs an **osteotomy and setback** (type III).',
            'Keep the bone cut inside the edge of the frontal sinus. Outside or above it, the saw can reach dura.',
            'Leave air between the two tables. If they touch, trapped mucosa can form a **mucocele** years later.',
            'The nerve canal in the jaw can run **below** the mental foramen. Measure the chin cut from the foramen, and add a margin for that dip.',
            'Leave soft tissue attached to the chin pieces, and repair the **mentalis** when you close.',
            'Too little correction is the main reason for a second operation.',
        ] },
        { t: 'h', x: 'Five minutes before the case' },
        {
            t: 'table',
            head: ['If you find', 'Then plan'],
            rows: [
                ['Thick front wall, or no sinus behind the ridge', 'Type I: burr only.'],
                ['Prominent ridge, thin front wall, deep sinus', 'Type III: osteotomy, setback, plates.'],
                ['Shallow sinus that a setback would close', 'Type I+: burr, accept small openings, cover them with skull graft.'],
                ['Earlier frontal fracture, sinus disease or forehead surgery', 'CT in every case. Ask how the sinus drains.'],
                ['High hairline', 'Hairline incision and scalp advancement. Low hairline: coronal incision.'],
                ['Wide, square chin', 'Horizontal cut, remove a central block, bring the sides together.'],
                ['Tall chin', 'Remove a horizontal slice of bone. Narrowing alone will not shorten it.'],
            ],
        },
        { t: 'h', x: 'Sources' },
        {
            t: 'cards',
            cols: 1,
            items: [
                { h: 'Read in full: atlas chapters, technique papers and reviews, 1989 to 2024', blocks: [{ t: 'p', x: 'Two chapters of the *Atlas of Operative Techniques in Gender Affirmation Surgery* (2023), by **Capitán** and by **Di Maggio**; **Dang** 2021, **Louis** 2021, **Moghadam** 2024, **Hu** 2024 and two papers by **Pokrowiecki** (2024) on facial feminization; **Guyuron** 2008, **Sati** 2011 and **Zide** 1999 on the chin; **Garritano** 2018, **Stuzin** 1989 and **Pankratz** 2020 on the nerves; the **AO** manual on the frontal sinus.' }] },
                { h: 'Read as abstracts only, 1996 to 2026', blocks: [{ t: 'p', x: 'The sinus, chin and nerve-canal measurements, the CT and screw-count series, and the chin complication series. Each citation says so.' }] },
            ],
        },
        {
            t: 'call', k: 'trap', label: 'Currency check',
            blocks: [
                { t: 'p', x: 'The evidence is weak. These are single-team series and expert technique, without randomized comparison, and most have short follow-up for a problem such as mucocele that appears late. Where technique varies, the guide shows the main ways. Checked 2026-12. Draft: medical content not yet verified by the owner.' },
            ],
        },
        {
            t: 'call', k: 'hook', label: 'Surgeons do these operations differently',
            blocks: [
                { t: 'p', x: 'The steps here are one common sequence, not the only right one. Learn what each step protects, then ask your attending how they do it: incision, sinus mucosa, plates, and chin approach.' },
            ],
        },
        {
            t: 'call', k: 'hook', label: 'What this guide leaves out',
            blocks: [
                { t: 'p', x: 'Nose, jaw angle and tracheal shave. Brow position, incision detail and closure are in the brow lift guide.' },
            ],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['facial-feminization/start'] = window.__QUIZ_CHAPTER;
