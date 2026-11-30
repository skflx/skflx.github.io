/* =============================================================
   Internal auditory canal: bony box to surgical corridor
   OKSAT · Interactive learning · iac-anatomy · chapter 0
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'start',
    review: 'draft',
    title: 'Internal auditory canal: bony box to surgical corridor',
    kicker: 'Start here',
    lede: 'The internal auditory canal is a short bony tube whose nerves turn as they cross it, and whose surgical anatomy changes with the direction you enter it from. This guide builds it from the bone out.',
    tldr: [
        'The canal is about 1 cm long and runs in line with the ear canal, not along the petrous pyramid.',
        'The fundus is fixed: two crests, four nerves, one small extra canal. Everything medial to it moves.',
        'The cochleovestibular bundle turns about 90° inside the canal.',
        'You read it on CT for bone and on heavily T2-weighted MRI for nerves.',
        'Translabyrinthine, middle fossa and retrosigmoid surgeons see the same fundus from three sides.',
        'Disease follows the anatomy: a bottleneck at the meatal foramen, end arteries, air cells that leak.',
    ],
    intro: [
        {
            t: 'cards',
            cols: 1,
            items: [
                {
                    h: 'House Clinic Atlas 2012',
                    blocks: [
                        { t: 'p', x: '**Friedman, Slattery, Brackmann**, *Lateral Skull Base Surgery: The House Clinic Atlas*, Thieme 2012, ch. 3, 5, 6 (middle fossa, retrosigmoid, translabyrinthine).' },
                    ],
                },
                {
                    h: 'Otology and Neurotology 2013',
                    blocks: [
                        { t: 'p', x: '**Kirtane, de Souza, Sanna**, Thieme 2013, ch. 1, 2, 6, 9, 30, 31.' },
                    ],
                },
                {
                    h: 'Ear Surgery Illustrated 2019',
                    blocks: [
                        { t: 'p', x: '**Jackler**, Thieme 2019, ch. 9, 10.' },
                    ],
                },
                {
                    h: 'Stanford Skull Base Surgery Atlas 2009',
                    blocks: [
                        { t: 'p', x: 'Figures © RK Jackler (Thieme 2009), used with the atlas’s educational permission.' },
                    ],
                },
                {
                    h: 'UW CT temporal bone module, accessed 2026',
                    blocks: [
                        { t: 'p', x: 'University of Washington Department of Radiology, used with permission.' },
                    ],
                },
            ],
        },
        {
            t: 'call',
            k: 'trap',
            label: 'Currency check',
            blocks: [
                { t: 'p', x: 'Checked 2026-11. The bony anatomy does not change; what moves is the degree of nerve rotation taught (this guide: about 90°), cutoffs for a narrow canal and a narrow cochlear nerve canal, and the share of schwannomas that start on each vestibular nerve. Draft: medical content not yet verified by the owner.' },
            ],
        },
        { t: 'h', x: 'How to use it' },
        {
            t: 'steps',
            items: [
                { n: '1', x: '**The bony box** (osteology, fundus)' },
                { n: '2', x: '**The wiring** (neurovascular)' },
                { n: '3', x: '**Reading the tube** (imaging)' },
                { n: '4', x: '**Entering the tube** (approaches)' },
            ],
            cap: 'Then mechanisms (clinical correlations), cases (synthesis), and the evidence (appraisal).',
        },
        { t: 'h', x: 'Tier targets' },
        {
            t: 'table',
            head: ['Level', 'Aim to know'],
            rows: [
                ['**Junior** (PGY-1/2)', 'Fundal quadrants and crests; canal dimensions; the normal four-dot MRI; where a vestibular schwannoma sits.'],
                ['**Senior** (PGY-3/4)', 'The six walls; the 90° turn; middle fossa landmarks; which corridor for which hearing and fundal extent.'],
                ['**Chief / boards** (PGY-5)', 'The meatal foramen bottleneck; cochlear nerve deficiency, narrow bony cochlear nerve canal and IP-III before implantation; the retrosigmoid lateral blind spot; AICA and subarcuate artery salvage; CSF leak tracts.'],
            ],
        },
        {
            t: 'call',
            k: 'hook',
            label: 'What this guide leaves out',
            blocks: [
                { t: 'p', x: 'External and middle ear (see *ear-anatomy*); schwannoma management choices (see the *vestibular-schwannoma* module); trauma work-up (see *temporal-bone-trauma*).' },
            ],
        },
    ],
};
(window.OKSAT_CHAPTERS = window.OKSAT_CHAPTERS || {})['iac-anatomy/start'] = window.__OKSAT_CHAPTER;
