/* =============================================================
   Septoplasty, nasal valve repair and turbinate reduction
   OKSAT · Interactive learning · nasal-valve-repair · chapter 0
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'start',
    review: 'draft',
    title: 'Septoplasty, nasal valve repair and turbinate reduction',
    kicker: 'Start here',
    lede: 'A blocked nose can fail at the septum, the turbinate, the internal valve or the external valve. This guide prepares one operation on all four: why to operate, the steps that matter, and what to do when a step fails.',
    intro: [
        { t: 'h', x: 'Know these cold' },
        { t: 'ul', items: [
            'Find the site first. A curette that holds up the **upper lateral cartilage**, then the **lateral crus**, tells you which valve to repair.',
            'Narrow angle: spreader. Weak lateral crus: strut. Weak wall beyond the crus: batten. Pinched rim: rim graft.',
            'Cartilage order: septum, then ear for curved low-load grafts, then rib for straight load-bearing grafts.',
            'Leave a continuous **L-strut**, attached at the keystone, with a curved inner corner.',
            'Cut the perpendicular plate. Never twist it.',
            'Two tears facing each other become a hole. Repair at least one before you leave.',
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
                ['Caudal septum off the midline', 'Free it, shorten it, fix it to the nasal spine. If it is badly bent, say "open approach" now.'],
                ['Large turbinate that shrinks with decongestant', 'Mucosa-sparing reduction with outfracture. A steroid spray trial should already be on file.'],
                ['Patient mostly wants a different shape', 'Stop and separate the two goals. Function and appearance need separate consent.'],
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
            ],
            cap: 'Then the question module: rapid-fire recall and one case.',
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
                    h: 'Trials and laboratory studies, 1999 to 2022',
                    blocks: [
                        { t: 'p', x: 'Septoplasty and turbinate trials, valve cadaver work and L-strut modelling. **Abstracts only**, and each chip says so.' },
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
                { t: 'p', x: 'Checked 2026-12. The sources disagree on L-strut width, on ear cartilage for lateral crural struts, on battens, and on how much cadaver rib resorbs. Each conflict is marked where it matters. Draft: medical content not yet verified by the owner.' },
            ],
        },
        {
            t: 'call', k: 'hook', label: 'What this guide leaves out',
            blocks: [
                { t: 'p', x: 'Cosmetic rhinoplasty, dorsal reduction, tip refinement, implants and radiofrequency valve treatment. No attending’s preferences are recorded: ask yours about strut width, graft order, splints and antibiotics.' },
            ],
        },
    ],
};
(window.OKSAT_CHAPTERS = window.OKSAT_CHAPTERS || {})['nasal-valve-repair/start'] = window.__OKSAT_CHAPTER;
