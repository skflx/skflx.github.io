/* =============================================================
   Why operate
   OKSAT · Interactive learning · scalp-reconstruction · chapter 1
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'why',
    title: 'Why operate',
    kicker: '1 · Why operate',
    review: 'draft',
    lede: 'The melanoma sets the size of the hole, its depth, and when you may fill it. Only then does the scalp get a vote.',
    src: 'ESMO 2025 · ASCO–SSO 2018 · Baker · Desai 2015',
    tldr: [
        'Margin follows Breslow thickness: 0.5 cm in situ, 1 cm thin, 2 cm thick. The 1 to 2 mm band is where guidelines differ.',
        'Sentinel node biopsy: not for T1a, discuss for T1b, recommend above 1 mm.',
        'Known clear margins first, rearranged tissue second.',
        'Choose the closure by size, site, radiation and what is left on the bone.',
    ],
    sections: [
        {
            id: 'melanoma',
            n: '1.1',
            title: 'What the melanoma decides',
            ref: [
                'Head_and_Neck/Cutaneous head and neck melanoma is staged by Breslow depth and sentinel lymph node biopsy',
                'Head_and_Neck/The MSLT-1 and MSLT-2 trials establish sentinel lymph node biopsy utility and ultrasound surveillance safety in melanoma',
            ],
            blocks: [
                { t: 'p', x: 'Before you read on: a scalp melanoma is one and a half millimeters thick. What margin, and does the patient need node mapping?' },
                {
                    t: 'table', wide: true,
                    head: ['Breslow thickness', 'Clinical margin', 'Sentinel node biopsy'],
                    rows: [
                        ['In situ', '0.5 cm', 'No'],
                        ['Under 0.8 mm, not ulcerated (T1a)', '1 cm', 'Not routine'],
                        ['0.8 to 1.0 mm, or thinner with ulceration (T1b)', '1 cm', 'Discuss'],
                        ['Over 1.0 to 2.0 mm (T2)', '**1 cm** or **1 to 2 cm**', 'Recommended'],
                        ['Over 2.0 mm (T3, T4)', '2 cm', 'Recommended; T4 worded more softly in the 2018 guideline'],
                        ['**From**', '[[src|ESMO 2025]] [[src|Leilabadi 2014]]', '[[src|ESMO 2025]] [[src|ASCO 2018]]'],
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**The 1 to 2 mm band.** Europe says 1 cm up to 2 mm. [[src|ESMO 2025]] The American scheme quoted in 2014 says 1 to 2 cm. [[src|Leilabadi 2014]]' },
                        { t: 'p', x: '**What it rests on:** trials that left the head and neck out or nearly so. One compared 1 with 3 cm on trunk and limbs only. [[src|Hayes 2016]] In a pilot of 1 against 2 cm, 7% of tumors were head and neck, and the wider margin raised the need for reconstruction from 14% to 35%. [[src|Moncrieff 2018]]' },
                    ],
                },
                { t: 'h', x: 'How deep' },
                { t: 'p', x: 'The usual depth is through fat down to the galea, taking galea or pericranium if the tumor is deep or touches it. [[src|Study doc]] One series found **worse** disease-free survival after subgaleal than supragaleal resection. [[src|Sparks 2017]] It was retrospective, 107 patients, and thicker tumors may simply have been cut deeper. Do not use it to argue for a shallow excision.' },
                { t: 'h', x: 'Where it drains' },
                { t: 'p', x: 'The scalp itself lacks nodes. It drains to parotid, posterior auricular, occipital and neck nodes. [[src|Baker]] In 128 patients level II was the most common site (48%), and 26% had a sentinel node behind the ear or at the occiput. [[src|Carmichael 2019]] So position and drape for all of them.' },
                { t: 'p', x: 'Do it **with** the wide excision when possible. [[src|ESMO 2025]] Excision and flaps change the drainage. If the node is positive, completion dissection did not improve melanoma survival; it caused more lymphedema (24% against 6%). [[src|MSLT-II 2017]]' },
                { t: 'check', id: 'c1', q: 'Which thickness band do the guidelines disagree on, and what are the two answers?', a: 'Over 1.0 to 2.0 mm. ESMO says 1 cm; the American scheme says 1 to 2 cm.' },
                { t: 'check', id: 'c2', q: 'Why must mapping come before the flap?', a: 'Moving scalp tissue alters its lymphatic drainage, so a later scan may point to the wrong node.' },
                { t: 'practice', refs: ['scalp-reconstruction:q1', 'scalp-reconstruction:q2', 'scalp-reconstruction:q3'] },
            ],
            drill: [{ m: 'scalp-reconstruction', c: ['melanoma'] }],
        },
        {
            id: 'wait',
            n: '1.2',
            title: 'Close now, or wait for the margin',
            blocks: [
                { t: 'p', x: 'This is the decision most likely to be tested in the room. A rotation flap moves the wound edge. If the margin comes back positive, no one can say where that edge now lies.' },
                {
                    t: 'cards', cols: 2,
                    items: [
                        { h: 'Close today', blocks: [
                            { t: 'ul', items: ['Margins already final', 'Or: primary closure, where the scar still marks the edge', 'Or: a graft that can be lifted off'] },
                        ] },
                        { h: 'Wait', blocks: [
                            { t: 'ul', items: ['Melanoma with ill-defined borders', 'A closure that needs a large flap', 'High risk of local recurrence', 'Bone must be kept moist and covered meanwhile'] },
                        ] },
                    ],
                },
                { t: 'p', x: 'Baker accepts multiple flaps only when the margin is confidently clear, because recurrence under a flap is hard to see. When the risk is high, a skin graft goes on first and the flap comes later. [[src|Baker]] The size-based algorithms also start from a clear margin. [[src|Desai 2015]]' },
                { t: 'h', x: 'Why not a frozen section?' },
                { t: 'p', x: 'Freezing distorts melanocytes, and routine vertical slices look at under 1% of the edge. [[src|Dim-Jamora 2008]] Reported accuracy against permanent sections runs from 100% sensitivity in one study to 59% in another. [[src|Kwon 2011]] Permanent sections are the reference standard. In 343 head and neck melanomas in situ, 5 mm cleared only 65%, and 15 mm was needed for 97%. [[src|Felton 2016]]' },
                { t: 'call', k: 'pearl', label: 'Say it aloud', blocks: [{ t: 'p', x: '"If the margins are final I will rotate a flap. If not, I will cover the wound with something I can remove, and come back."' }] },
                { t: 'p', x: 'Waiting has a cost: a second anesthetic, wound care, and dry bone if the pericranium is gone. In Mohs defects, grafting after 6 days was linked to **fewer** complications (odds ratio 0.52). [[src|David 2019]] That was a retrospective study of facial skin grafts, so it shows that a short wait is safe for grafts, not that it helps scalp flaps.' },
                { t: 'check', id: 'c1', q: 'Margins are pending. Which closures keep the edge findable?', a: 'Primary closure, a skin graft, a dermal template, or a dressing. A rotated flap does not.' },
                { t: 'check', id: 'c2', q: 'Most frozen-section data here come from which disease, and why does that matter?', a: 'Melanoma in situ. Accuracy for invasive scalp melanoma cannot be assumed from it.' },
                { t: 'practice', refs: ['scalp-reconstruction:q4', 'scalp-reconstruction:q5'] },
            ],
            drill: [{ m: 'scalp-reconstruction', c: ['wait'] }],
        },
        {
            id: 'choose',
            n: '1.3',
            title: 'Match the closure to the defect',
            ref: [
                'FPRS/Scalp local flap design exploits loose temporoparietal tissue laxity and galeal scoring to reconstruct rigid vertex defects',
                'FPRS/Tissue expansion biomechanics generate vascularized skin for large pediatric and scalp defects',
                'Head_and_Neck/The latissimus dorsi myocutaneous free flap covers massive soft tissue and skull base defects',
            ],
            blocks: [
                {
                    t: 'table', wide: true,
                    head: ['Defect', 'First choice', 'Change it if'],
                    rows: [
                        ['Up to about 3 cm', 'Primary closure with wide undermining [[src|Baker]]', 'Vertex and tight: use a flap'],
                        ['About 3 to 6 cm', 'Rotation; O-to-Z or pinwheel at the vertex [[src|Baker]]', 'Hairline would move: expansion, if you can wait [[src|Desai 2015]]'],
                        ['Up to 9 × 12 cm', 'Three-flap (Orticochea) [[src|Baker]]', 'Radiated: free flap [[src|Desai 2015]]'],
                        ['Larger, or through bone', 'Free flap, often latissimus with a skin graft [[src|Baker]]', 'Patient not fit: burr, template, delayed graft'],
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'The cutoffs do not match. Desai uses **area**: under 9, 9 to 30, and over 30 cm². It also quotes another scheme with cuts at 10 and 50 cm². [[src|Desai 2015]] Baker uses **diameter**. A round 3 cm defect is only 7 cm²; a round 6 cm defect is already 28 cm².' },
                        { t: 'p', x: '**What this guide teaches:** quote size, then let site and radiation overrule it. A medium defect at the vertex is harder than a larger one at the temple. [[src|Reasoning]]' },
                    ],
                },
                { t: 'h', x: 'What pushes you up the ladder' },
                { t: 'ul', items: [
                    '**Radiation**, before or after: grafts and thin local flaps do poorly; free tissue holds [[src|Baker]] [[src|Desai 2015]]',
                    '**Bare bone** with no pericranium',
                    '**Exposed dura** or a spinal fluid leak',
                    '**Earlier scars** that have cut the pedicle you need',
                ] },
                { t: 'check', id: 'c1', q: 'Name the four facts that choose the closure.', a: 'Size, site (tight or loose), radiation, and whether pericranium remains.' },
                { t: 'check', id: 'c2', q: 'Why is tissue expansion rarely the answer on the day of a melanoma excision?', a: 'It needs a stable, healed wound and about two months of filling. It is a later, secondary procedure.' },
                { t: 'practice', refs: ['scalp-reconstruction:q6', 'scalp-reconstruction:q7'] },
            ],
            drill: [{ m: 'scalp-reconstruction', c: ['choose'] }],
        },
    ],
};
(window.OKSAT_CHAPTERS = window.OKSAT_CHAPTERS || {})['scalp-reconstruction/why'] = window.__OKSAT_CHAPTER;
