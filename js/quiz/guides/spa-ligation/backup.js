/* =============================================================
   Backup plan
   Quiz · Interactive learning · spa-ligation · chapter 3
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'backup',
    title: 'If it goes wrong',
    kicker: '3 · Backup plan',
    review: 'draft',
    lede: 'You cannot find it, it tears, or it bleeds again on Thursday. Decide now what you will do.',
    src: 'McClurg 2014 · Naidoo 2019 · Man 2019 · Dispenza 2024',
    tldr: [
        'Lost: open the maxillary sinus and follow its back wall.',
        'Torn artery: pack, wait, then go upstream.',
        'Rebleeding means a missed branch, a slipped clip or a different artery. Look before you repeat.',
        'Next artery after a sound ligation: the anterior ethmoid.',
        'Most of the evidence is retrospective. Know the two small trials that are not.',
    ],
    sections: [
        {
            id: 'bailout',
            n: '3.1',
            title: 'Trouble in the room',
            ref: [
                'Sinus/Transcaruncular and Lynch external approaches provide direct access to the frontoethmoidal suture line for anterior ethmoidal artery ligation in refractory epistaxis',
                'Sinus/The 24-12-6 rule governs anterior and posterior ethmoidal artery surgical localization',
            ],
            blocks: [
                { t: 'p', x: 'Cover the right-hand column and answer each row aloud.' },
                {
                    t: 'table',
                    head: ['You see', 'Do this'],
                    rows: [
                        ['Red screen, no landmarks', 'Pledgets and time. Head up, ask about pressure, repeat the palatal block if the dose allows. Do not cauterize what you cannot see. [[src|Reasoning]]'],
                        ['No foramen where you expected it', 'Feel for the crest. If there is none, open the maxillary sinus and follow its back wall toward the nose. [[src|Man 2019]]'],
                        ['The artery tears and pulls back into the foramen', 'Pack it. Punch away the crest and the front rim, then follow the vessel into the pterygopalatine fossa and seal it there. [[src|McClurg 2014]]'],
                        ['Everything sealed, still bleeding from above', 'Look at the S-point and the ethmoid roof. Go on to the anterior ethmoid artery if that is the source. [[src|McClurg 2014]]'],
                        ['A mass at the foramen', 'Stop. Do not biopsy a vascular mass. Pack and image. [[src|Reasoning]]'],
                    ],
                },
                { t: 'h', x: 'The next artery: anterior ethmoid' },
                { t: 'p', x: 'For a nosebleed, use an **external** incision, with a scope to help. An endonasal route needs wide sinus surgery at the skull base just to save a small scar. [[src|Naidoo 2019]]' },
                { t: 'kv', rows: [
                    ['Way in', 'Lynch incision, or through the caruncle, then under the periosteum. [[src|Naidoo 2019]]'],
                    ['Landmark', 'The frontoethmoid suture line, measured from the anterior lacrimal crest.'],
                    ['Distances', '**24 mm** to the anterior ethmoid artery, **12 mm** more to the posterior, **6 mm** more to the optic nerve. [[src|Naidoo 2019]]'],
                    ['At risk', 'Optic nerve and superior oblique, both from heat. [[src|Naidoo 2019]]'],
                    ['Afterwards', 'Vision and eye movement every hour for 6 hours. [[src|Naidoo 2019]]'],
                ] },
                { t: 'call', k: 'trap', label: 'If the ethmoid artery is cut and disappears', blocks: [{ t: 'p', x: 'It has retracted into the orbit and is bleeding there. A tense, bulging eye with falling vision needs **lateral canthotomy and cantholysis now**. In the operating room, decompress the orbit. [[src|Naidoo 2019]]' }] },
                { t: 'check', id: 'c1', q: 'The artery tears flush with the bone. Why is more cautery at the hole the wrong first move?', a: 'The stump has pulled back out of reach. You need bone off and the vessel upstream in view.' },
                { t: 'check', id: 'c2', q: 'Say the three distances, and what each one reaches.', a: '24 mm to the anterior ethmoid artery, 12 mm more to the posterior ethmoid artery, 6 mm more to the optic nerve. They are averages, not guarantees.' },
                { t: 'practice', refs: ['spa-ligation:q18', 'spa-ligation:q19'] },
            ],
            drill: [{ m: 'spa-ligation', c: ['bailout'] }],
        },
        {
            id: 'aftercare',
            n: '3.2',
            title: 'Trouble afterwards',
            ref: [
                'Sinus/Retrobulbar hematoma requires emergent bedside lateral canthotomy and cantholysis',
                'Sinus/Topical hemostatic matrix agents and nasal packing mitigate postoperative epistaxis and synechiae',
            ],
            blocks: [
                { t: 'p', x: 'Routine care: head up, avoid high blood pressure, saline. [[src|McClurg 2014]] The atlas watches patients for about 12 hours. [[src|Man 2019]]' },
                {
                    t: 'table', wide: true,
                    head: ['Problem', 'Clue', 'Action'],
                    rows: [
                        ['Early rebleed', 'First days, same side', 'Resuscitate, look with a scope. Missed branch or slipped clip: go back. High source: S-point or ethmoid. [[src|McClurg 2014]]'],
                        ['Rebleed with no source seen', 'Sound clips, dry foramen', 'Choose between ethmoid ligation and angiography. In one small series, ethmoid ligation controlled three of four failures. [[src|Howe 2012]]'],
                        ['Numb palate, teeth or lip', 'Same side, no bleeding', 'Explain and wait. In one series all four cases cleared within 2 weeks. [[src|Chitsuthipakorn 2020]]'],
                        ['Dry eye', 'Same side', 'Lubricate. Usually temporary. [[src|Dispenza 2024]]'],
                        ['Crusting', 'Weeks', 'Saline and clinic cleaning. 34% in one series. [[src|Snyderman 1999]]'],
                        ['Pale or black turbinate, septal hole', 'Pain, crust, smell', 'Rare tissue loss, reported after both sides were ligated. [[src|Elsheikh 2013]] Clean, keep moist, follow.'],
                        ['Bulging eye, falling vision', 'After ethmoid surgery', 'Canthotomy and cantholysis at the bedside. Do not wait for a scan. [[src|Naidoo 2019]]'],
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Can this operation numb the palate?** The atlas says nerve deficits have not been described. [[src|Man 2019]] A 38-patient series from 1999 reported tingling or numbness of the palate and nose in 13%. [[src|Snyderman 1999]] Two later series report it too. [[src|Chitsuthipakorn 2020]] [[src|Pop 2023]]' },
                        { t: 'p', x: '**What this guide teaches:** the reports exist, so put numbness and a dry eye in the consent. The nerves share the fossa with the artery.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Give the three explanations for bleeding after a ligation that looked complete.', a: 'A missed branch, a clip that slipped, or a different artery, usually the anterior ethmoid or its S-point.' },
                { t: 'check', id: 'c2', q: 'Why might the eye be dry after a nasal operation?', a: 'The nerve fibers for tears relay in the ganglion just beyond the foramen, beside the artery you sealed.' },
                { t: 'practice', refs: ['spa-ligation:q20', 'spa-ligation:q21'] },
            ],
            drill: [{ m: 'spa-ligation', c: ['aftercare'] }],
        },
        {
            id: 'defend',
            n: '3.3',
            title: 'Defend the plan',
            blocks: [
                { t: 'p', x: 'For each claim, know the study and its weak point.' },
                {
                    t: 'table', wide: true,
                    head: ['Claim', 'Best support', 'Weak point'],
                    rows: [
                        ['Ligation beats more packing', 'Randomized trial: 89% success, shorter stay, less than half the cost [[src|Moshaver 2004]]', '19 patients'],
                        ['Operate early', 'Surgery within 24 hours: 3 days in hospital against 6 [[src|McDermott 2016]]', 'Sicker patients wait longer. Early surgery also shortens the stay by definition'],
                        ['About one in eight bleeds again', '12 to 13% in two reviews [[src|Kitamura 2019]] [[src|Dispenza 2024]]', 'Follow-up runs from months to years, and "rebleed" is defined differently'],
                        ['Complications are rare, 3%', 'Review of 454 patients [[src|Dispenza 2024]]', 'The count leaves out one series in which nearly all 45 patients had fewer tears'],
                        ['Embolization causes more strokes', '1.1 to 1.5% in a review [[src|Swords 2017]]', 'A national sample of 1,813 admissions found no difference in stroke or blindness [[src|Sylvester 2017]]. Billing data can miss both'],
                        ['Add the anterior ethmoid artery', '3 of 20 against 0 of 25 rebled [[src|Asanau 2009]]', 'Not significant'],
                        ['Seal the posterior septal artery', '7.8% against 28.6% [[src|Alani 2026]]', '257 patients against 35, one center, not randomized'],
                        ['Remove the crest', 'Blinded randomized trial [[src|Saraceni Neto 2017]]', '42 patients; benefit in the first 48 hours only'],
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**One side or both, one artery or two?** Doing both sides gave no fewer rebleeds than one (9.8% against 5.6%, not significant). [[src|Alani 2026]] Tissue loss has been reported after both sides. [[src|Elsheikh 2013]] A review suggests adding the anterior ethmoid artery when the site is unknown. [[src|McClurg 2014]]' },
                        { t: 'p', x: '**What this guide teaches:** treat the side and the vessel you have evidence for. If you have no evidence, that is a reason to look again before it is a reason to tie more arteries.' },
                    ],
                },
                { t: 'call', k: 'pearl', label: 'If you are asked "what is the evidence?"', blocks: [{ t: 'p', x: 'Two small randomized trials, one against packing and one on the crest. We found no trial against embolization, and none of clip against cautery. The rest is retrospective. Say so before someone else does.' }] },
                { t: 'check', id: 'c1', q: 'A paper shows that early surgery halves the hospital stay. Name the bias.', a: 'Confounding by indication: sicker patients wait longer. The waiting days are also counted in the stay itself.' },
                { t: 'check', id: 'c2', q: 'A review reports 3% complications. What do you ask before you quote it?', a: 'Which studies reported complications at all, and whether any were left out of the count. Here one was, and it had the highest rate.' },
                { t: 'practice', refs: ['spa-ligation:q22'] },
            ],
            drill: [{ m: 'spa-ligation', c: ['defend', 'case-rebleed'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['spa-ligation/backup'] = window.__QUIZ_CHAPTER;
