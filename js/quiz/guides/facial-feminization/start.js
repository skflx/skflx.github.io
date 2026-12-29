/* =============================================================
   Facial feminization
   Quiz · Interactive learning · facial-feminization · chapter 0
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'start',
    review: 'draft',
    title: 'Facial feminization',
    kicker: 'Start here',
    lede: 'Chapters 1 and 2 teach how to choose the forehead and chin operations, and what to do when a step fails. Chapters 3 to 6 follow Dr. Sara Yang’s operative note from hairline to neck, with the anatomy around each cut.',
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
            'At the temple, stay deep to the **temporoparietal fascia**. The frontal branch of the facial nerve runs in it.',
            'At the jaw angle, stay under the **periosteum**. The facial artery and the marginal mandibular branch are outside it.',
            'On the thyroid cartilage, find the **anterior commissure** first. The cut stays at least 4 mm above it. [[src|Yang]]',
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
                ['Jaw angles that flare outward', 'Thin the outer surface. Remove the corner only if it is also too low or square.'],
                ['Calcified or previously cut thyroid cartilage', 'Needle and flexible scope to find the commissure. [[src|Reasoning]]'],
            ],
        },
        {
            t: 'sequence',
            id: 's1',
            q: 'Dr. Yang’s note runs from top to bottom. Put its parts in order.',
            items: ['Forehead bone and orbital rims', 'Brow lift and scalp advancement', 'Septorhinoplasty', 'Fat grafting', 'Jaw angle and chin', 'Laryngochondroplasty'],
        },
        { t: 'h', x: 'Sources' },
        {
            t: 'cards',
            cols: 1,
            items: [
                { h: 'Dr. Sara Yang’s operative note template, OHSU, 2026', blocks: [{ t: 'p', x: 'The steps in chapters 3 to 6 are hers and are tagged [[src|Yang]]. It is one surgeon’s technique, not a published source. Details of single patients were removed. Where her note is unclear, the text is marked in red for checking.' }] },
                { h: 'Textbooks for the anatomy, 2012 and 2014', blocks: [{ t: 'p', x: '**Baker**, *Local Flaps in Facial Reconstruction*, on the scalp, forehead, cheek and lips; the **AO** manual on the mandible and on genioplasty. Only the sections cited were read.' }] },
                { h: 'Read in full: atlas chapters, technique papers and reviews, 1989 to 2026', blocks: [{ t: 'p', x: 'Two chapters of the *Atlas of Operative Techniques in Gender Affirmation Surgery* (2023), by **Capitán** and by **Di Maggio**; **Dang** 2021, **Louis** 2021, **Moghadam** 2024, **Hu** 2024 and two papers by **Pokrowiecki** (2024) on facial feminization; **Guyuron** 2008, **Sati** 2011 and **Zide** 1999 on the chin; **Garritano** 2018, **Stuzin** 1989 and **Pankratz** 2020 on the nerves; the **AO** manual on the frontal sinus; **Istranov** 2026 on the thyroid cartilage; and most of **Vrapciu** 2026 on the marginal mandibular branch.' }] },
                { h: 'Read as abstracts only, 1992 to 2026', blocks: [{ t: 'p', x: 'The sinus, chin, nerve-canal and larynx measurements, the CT and screw-count series, the complication series, and the papers on temporal hollowing, lip lift and fat embolism. Each citation says so.' }] },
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
                { t: 'p', x: 'The steps here are one sequence, not the only right one. Chapters 1 and 2 give a common version, and chapters 3 to 6 give Dr. Yang’s. Learn what each step protects, then ask your attending how they do it: incision, sinus mucosa, plates, and chin approach.' },
            ],
        },
        {
            t: 'call', k: 'hook', label: 'What this guide leaves out',
            blocks: [
                { t: 'p', x: 'Face and neck lift: Dr. Yang’s note lists it but gives no steps. Brow position and incision detail are in the brow lift guide. Each rhinoplasty step is in the nasal valve and rhinoplasty guide.' },
            ],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['facial-feminization/start'] = window.__QUIZ_CHAPTER;
