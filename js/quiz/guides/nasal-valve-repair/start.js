/* =============================================================
   Septoplasty, nasal valve repair and turbinate reduction
   Quiz · Interactive learning · nasal-valve-repair · chapter 0
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'start',
    review: 'draft',
    title: 'Septoplasty, nasal valve and rhinoplasty',
    kicker: 'Start here',
    lede: 'A blocked nose can fail at the septum, the turbinate, the internal valve or the external valve. Chapters 1 to 3 prepare one operation on all four: why to operate, the steps that matter, and what to do when a step fails. Chapters 4 to 6 add shape: planning, the dorsum and the tip.',
    intro: [
        { t: 'h', x: 'Know these cold' },
        { t: 'ul', items: [
            'Find the site first. A curette that holds up the **upper lateral cartilage**, then the **lateral crus**, tells you which valve to repair.',
            'Narrow angle: spreader. Weak lateral crus: strut. Weak wall beyond the crus: batten. Pinched rim: rim graft.',
            'Cartilage order: septum, then ear for curved low-load grafts, then rib for straight load-bearing grafts.',
            'Leave a continuous **L-strut**, attached at the keystone, with a curved inner corner.',
            'Cut the perpendicular plate. Never twist it.',
            'Two tears facing each other become a hole. Repair at least one before you leave.',
            'Cutting a hump off removes what holds the middle vault open. Rebuild it in the same operation.',
            'Tip order: fix the base, set projection and rotation, then shape the lateral crura.',
        ] },
        { t: 'h', x: 'Five minutes before the case' },
        {
            t: 'table',
            head: ['If you find', 'Then plan'],
            rows: [
                ['Primary nose, straight strong septum behind the strut', 'Septal cartilage for every graft. Ear stays prepped as the backup.'],
                ['Previous septoplasty or soft, empty septum', 'Assume the septum cannot supply grafts. Consent for ear **and** rib, and settle own or cadaver rib beforehand.'],
                ['Upper lateral cartilage support opens the nose', 'Internal valve: spreader grafts, with or without a flaring suture.'],
                ['Lateral crus support opens the nose', 'External valve: lateral crural strut graft, repositioned if the crus points too steeply toward the eye.'],
                ['Caudal septum off the midline', 'Free it, shorten it, fix it to the nasal spine. If the strut itself is bent, see section 2.2 and plan an open approach.'],
                ['Large turbinate that shrinks with decongestant', 'Mucosa-sparing reduction with outfracture. A steroid spray trial should already be on file.'],
                ['Patient also wants a different shape', 'Separate the two goals. Function and appearance need separate consent and separate follow-up. Then chapter 4.'],
                ['Hump with short nasal bones or thin skin', 'Plan the middle vault repair before you plan the reduction.'],
                ['Bulbous tip with weak rims', 'Measure the angle of the lateral crura. Under 30° from the midline, move them; do not trim them.'],
            ],
        },
        { t: 'p', x: 'Say the plan in one breath: **the site that fails, the graft that fixes it, the cartilage it comes from, and the backup.**' },
        { t: 'h', x: 'How to use it' },
        {
            t: 'steps',
            items: [
                { n: '1', x: '**Why operate** (site, graft, cartilage)' },
                { n: '2', x: '**The critical steps** (septum, grafts, harvest, turbinate)' },
                { n: '3', x: '**If it goes wrong** (in the room, afterwards, and in discussion)' },
                { n: '4', x: '**Plan the shape** (who to operate on, what creates the look, the order of steps)' },
                { n: '5', x: '**The dorsum** (hump, preservation, bones, pollybeak and saddle)' },
                { n: '6', x: '**The tip** (base, projection and rotation, lateral crura, rim)' },
            ],
            cap: 'For a purely functional case, chapters 1 to 3 are enough. Then the question module: rapid-fire recall and two cases.',
        },
        { t: 'h', x: 'Sources' },
        {
            t: 'cards',
            cols: 1,
            items: [
                {
                    h: 'Technique papers and chapters, 2006 to 2022',
                    blocks: [
                        { t: 'p', x: '**Ji** 2022 and **Samra** 2018 on valve repair, **Gunter** 2006 on graft names and positions, and **Lupa** 2019 on septoplasty. All read in full. One author of Samra 2018 consulted for an implant maker.' },
                    ],
                },
                {
                    h: 'Rib cartilage evidence, 2020 to 2025',
                    blocks: [
                        { t: 'p', x: '**Liyanage** 2025 read in full. **Vila** 2020, **Kowalski** 2024 and **Luan** 2022 read as abstracts only.' },
                    ],
                },
                {
                    h: 'Facial plastics curriculum papers, 1988 to 2023',
                    blocks: [
                        { t: 'p', x: 'Papers on the septum, valve, dorsum and tip, and the American rhinoplasty **guideline** (Ishii 2017). Read in full, except that one scan was poor (Gunter 1996), one lacked its first page (Gunter 1997) and one had unreadable tables (Buba 2022). **Most are technique papers and expert opinion.** Several outcome series come from the surgeon who designed the technique, without a comparison group.' },
                    ],
                },
                {
                    h: 'Trials and laboratory studies, 2007 to 2022',
                    blocks: [
                        { t: 'p', x: 'Septoplasty and turbinate trials, extracorporeal septoplasty, and L-strut modelling. **Abstracts only**, and each chip says so.' },
                    ],
                },
                {
                    h: 'The owner’s earlier study document, 2026',
                    blocks: [
                        { t: 'p', x: 'A machine-drafted outline, used for structure and practical detail. It is not a primary source. A chip reading **Study doc** marks a step that no paper read here confirms.' },
                    ],
                },
            ],
        },
        {
            t: 'call', k: 'trap', label: 'Currency check',
            blocks: [
                { t: 'p', x: 'Checked 2026-12. The sources disagree on, among other points, L-strut width, battens, single spreader grafts, antibiotics, who suits dorsal preservation, how to fix the tip base, and cephalic trim. Each conflict is marked where it matters. Draft: medical content not yet verified by the owner.' },
            ],
        },
        {
            t: 'call', k: 'hook', label: 'What this guide leaves out',
            blocks: [
                { t: 'p', x: 'Alar base reduction, cleft rhinoplasty, septal perforation repair, implants, fillers and radiofrequency valve treatment. No attending’s preferences are recorded: ask yours about strut width, graft order, splints and antibiotics.' },
            ],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['nasal-valve-repair/start'] = window.__QUIZ_CHAPTER;
