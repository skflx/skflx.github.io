/* =============================================================
   Approaches
   Quiz · Interactive learning · orbital-floor · chapter 3
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'approaches',
    title: 'Approaches',
    kicker: '3 · Approaches',
    review: 'draft',
    lede: 'All four routes end at the same place: the periosteum on the front of the infraorbital rim. They differ in where you cut, which layers you cross, and how the lower lid can heal badly.',
    src: 'Giraddi 2012 · Uemura 2016 · Cummings Pediatric Ch. 7 · AO 2012',
    tldr: [
        'Transconjunctival: no skin scar. Risk: the lid turns in (entropion).',
        'Through the skin: subciliary or subtarsal. Risk: the lid turns out (ectropion) or sits low (scleral show).',
        'Preseptal: between orbicularis and septum. Fat stays behind the septum.',
        'Retroseptal: straight through the fat to the rim.',
        'Canthotomy with inferior cantholysis widens the view. Repair the canthus at the end.',
        'Transcaruncular reaches the medial wall. The inferior oblique lies between it and the floor.',
    ],
    sections: [
        {
            id: 'ap-four',
            n: '3.1',
            title: 'Four routes to the same rim',
            blocks: [
                { t: 'p', x: 'Turn on one route at a time. Say the layers it crosses before you switch on the names.' },
                {
                    t: 'layers',
                    id: 'ap-routes',
                    alt: 'Side section of the lower eyelid with four routes to the infraorbital rim. 1, preseptal, crosses the conjunctiva below the tarsal plate and runs down in front of the septum. 2, retroseptal, starts near the fornix and passes through fat. 3, subciliary, starts in skin just below the lashes. 4, subtarsal, starts in skin lower down.',
                    base: 'images/quiz/orbital-floor/lid-base.svg',
                    mode: 'toggle',
                    on: ['preseptal'],
                    layers: [
                        { id: 'preseptal', label: '1. Transconjunctival, preseptal', src: 'images/quiz/orbital-floor/lid-preseptal.svg' },
                        { id: 'retroseptal', label: '2. Transconjunctival, retroseptal', src: 'images/quiz/orbital-floor/lid-retroseptal.svg' },
                        { id: 'subciliary', label: '3. Subciliary', src: 'images/quiz/orbital-floor/lid-subciliary.svg' },
                        { id: 'subtarsal', label: '4. Subtarsal', src: 'images/quiz/orbital-floor/lid-subtarsal.svg' },
                        { id: 'names', label: 'Names', src: 'images/quiz/orbital-floor/lid-names.svg' },
                    ],
                    cap: 'Front of the face to the left. [[vet|Schematic. The soft layers and all four routes are drawn by hand.]] Eyeball, muscles and rim traced from BodyParts3D, © The Database Center for Life Science, CC BY 4.0, modified.',
                },
                {
                    t: 'table',
                    head: ['Route', 'Cut', 'Plane', 'Main lid risk'],
                    rows: [
                        ['**Preseptal**', 'Conjunctiva just below the tarsal plate', 'Between orbicularis and septum', 'Entropion'],
                        ['**Retroseptal**', 'Conjunctiva lower, toward the fornix', 'Behind the septum, through fat', 'Entropion. Fat falls into the field'],
                        ['**Subciliary**', 'Skin about 2 mm below the lashes [[src|Giraddi 2012]]', 'Through orbicularis at a lower level, then in front of the septum', 'Ectropion, scleral show'],
                        ['**Subtarsal**', 'Skin crease at about mid-lid', 'Through orbicularis, then in front of the septum', 'Visible scar. Ectropion less often than with subciliary in some series'],
                    ],
                },
                { t: 'p', x: 'An existing laceration over the rim is a fifth route. Use it if it gives enough room. [[src|Reasoning]]' },
                { t: 'check', id: 'c1', q: 'Which two layers form the walls of the preseptal plane?', a: 'Orbicularis in front and the orbital septum behind.' },
                { t: 'check', id: 'c2', q: 'Why do the skin routes step down to a lower level before crossing the muscle?', a: 'So the cuts in skin and muscle do not lie on top of each other, and a strip of muscle stays on the tarsal plate to support the lid.' },
                { t: 'practice', refs: ['orbit-noe-trauma:q13'] },
            ],
            drill: [{ m: 'orbit-noe-trauma', c: ['lid-approaches', 'lid-planes'] }],
        },
        {
            id: 'ap-conj',
            n: '3.2',
            title: 'Transconjunctival, step by step',
            blocks: [
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Protect the eye** with a lubricated corneal shield. At risk: cornea.' },
                        { n: '2', x: '**Inject** 1 to 2 mL of 1% lidocaine with epinephrine 1:100,000, and wait 10 minutes. [[src|Uemura 2016]] Tell anesthesia. Watch the pupil: epinephrine can change it. [[src|Reasoning]]' },
                        { n: '3', x: '**Turn the lid out** with two traction sutures through the tarsal plate. [[src|Giraddi 2012]]' },
                        { n: '4', x: '**Cut conjunctiva and the layer under it** below the tarsal plate, from just lateral to the punctum to the lateral canthus. [[src|Giraddi 2012]] At risk: punctum and canaliculus at the medial end.' },
                        { n: '5', x: '**Put a traction stitch in the lower cut edge** of conjunctiva and pull it up over the eye. It covers the cornea and holds the tissue open. [[src|Uemura 2016]]' },
                        { n: '6', x: '**Choose the plane.** Preseptal: spread downward between orbicularis and septum. Retroseptal: spread through the fat toward the rim, and hold it back with a retractor.' },
                        { n: '7', x: '**Feel the rim and reach its front face.** Do not cut periosteum until bone is under the blade.' },
                    ],
                },
                {
                    t: 'call', k: 'hook', label: 'Surgeons differ: preseptal or retroseptal?',
                    blocks: [
                        { t: 'ul', items: [
                            '**Preseptal** keeps the fat contained and gives a clean view. It is a longer dissection inside the lid. In the survey, 53% used it. [[src|Perez 2025]]',
                            '**Retroseptal** is shorter and leaves the septum uncut. Fat has to be held back all the time. One surgeon reported no entropion or ectropion in 12 patients. [[src|Uemura 2016]]',
                        ] },
                        { t: 'p', x: 'The results do not settle it. One technique paper reports more lid problems with retroseptal. [[src|Bruneau 2015]] One comparison found fewer, without statistical significance. [[src|Barcic 2018]] A randomized split-face study found 5.2% and 7.3% (P = 0.53). [[src|Pitak-Arnnop 2024]] It is an unusual design, with 193 patients who all had isolated floor fractures on both sides, so read it with care.' },
                        { t: 'p', x: '**Where to cut for retroseptal also varies:** 2 to 3 mm below the tarsal plate [[src|Uemura 2016]], or in the fornix [[src|P7]].' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'You want to stay preseptal, and fat fills the field. What is your next move?', a: 'Stop and find the septum. Go back to the plane between it and orbicularis, or accept the retroseptal plane and hold the fat back with a retractor.' },
                { t: 'check', id: 'c2', q: 'Why does the conjunctival cut stop lateral to the punctum?', a: 'To protect the lower canaliculus, which drains tears from the punctum toward the lacrimal sac.' },
                { t: 'practice', refs: ['orbit-noe-trauma:q41', 'orbit-noe-trauma:q42'] },
            ],
            drill: [{ m: 'orbit-noe-trauma', c: ['lid-planes'] }],
        },
        {
            id: 'ap-extend',
            n: '3.3',
            title: 'Getting more room: lateral and medial',
            blocks: [
                { t: 'p', x: '**Lateral: canthotomy and inferior cantholysis.** Cut horizontally from the lateral canthus to the rim, about 7 to 10 mm. [[src|Giraddi 2012]] Then cut the inferior crus of the lateral canthal tendon. The lower lid swings down, and the conjunctival cut joins the lateral one.' },
                { t: 'p', x: 'At the end, sew the lower tarsal plate back to the inside of the lateral rim, at the right height. Too low or too far forward gives a rounded or drooping corner. AO describes fixing the tendon through the bone and setting it slightly tight. [[src|AO 2012]]' },
                {
                    t: 'call', k: 'hook', label: 'Surgeons differ: canthotomy in every case?',
                    blocks: [
                        { t: 'p', x: 'Some technique papers include it as a routine step. [[src|Giraddi 2012]] Others avoid it. One team reported 99 preseptal approaches without canthotomy, with 2% complications. [[src|Baumann 2001]] Another found canthal malposition only in its transconjunctival group, in 2 of 91, and now avoids canthotomy when it can. [[src|Neovius 2017]]' },
                        { t: 'p', x: '**A workable rule:** start without it. Add it when you cannot see the back of the defect. [[src|Reasoning]]' },
                    ],
                },
                { t: 'p', x: '**Medial: transcaruncular extension.** Cut between the caruncle and the fold beside it (plica). Follow the plane behind the lacrimal sac to the posterior lacrimal crest. Cut periosteum **behind** the crest, and dissect under it onto the medial wall. [[src|Scolozzi 2010]] At risk: lacrimal sac in front, anterior ethmoidal artery above, optic nerve at the back.' },
                {
                    t: 'call', k: 'hook', label: 'Surgeons differ: what to do with the inferior oblique',
                    blocks: [
                        { t: 'p', x: 'It lies between the floor and medial exposures. One technique cauterizes and cuts it at the rim to join them. [[src|Scolozzi 2010]] Another team keeps it attached and rotates the implant into place around it. They divided and repaired it in 2 orbits. [[src|Blessing 2021]]' },
                        { t: 'p', x: '**What this guide teaches:** leave it attached when you can. [[vet|If it must come off, lift its origin with the periosteum so it can fall back into place, and record it.]] [[src|Reasoning]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'After a canthotomy the lower lid still does not swing free. What is left to cut?', a: 'The inferior crus of the lateral canthal tendon. Canthotomy alone only opens the corner.' },
                { t: 'check', id: 'c2', q: 'Why cut periosteum behind the posterior lacrimal crest?', a: 'The lacrimal sac lies in front of that crest.' },
                { t: 'practice', refs: ['orbit-noe-trauma:q43'] },
            ],
            drill: [{ m: 'orbit-noe-trauma', c: ['lid-approaches', 'canthotomy'] }],
        },
        {
            id: 'ap-skin',
            n: '3.4',
            title: 'Through the skin, and what the lid data show',
            ref: ['Trauma/Soft tissue resuspension to facial bone plates prevents post-traumatic facial drooping and lower eyelid ectropion'],
            blocks: [
                { t: 'p', x: '**Subciliary.** Cut skin about 2 mm below the lashes. Lift skin for a few millimeters, cross orbicularis lower down, then follow the front of the septum to the rim. [[src|AO 2012]]' },
                { t: 'p', x: '**Subtarsal.** Cut in a skin crease at about mid-lid, cross orbicularis slightly lower, and follow the same plane. AO suggests a lower incision in older patients with a lax lid. [[src|AO 2012]] One randomized trial of 45 patients preferred this route, with a mean exposure time of about 10 minutes. [[src|Mohamed 2020]]' },
                { t: 'p', x: 'The septum can tighten as it scars and pull the lid down. Keep it whole, and do not sew it shut. [[src|Reasoning]]' },
                {
                    t: 'table',
                    head: ['Study', 'Ectropion or low lid', 'Entropion'],
                    rows: [
                        ['Pooled analysis of controlled studies [[src|Al-Moraissi 2017]]', 'More often after subciliary', 'More often after transconjunctival'],
                        ['128 patients [[src|Neovius 2017]]', 'Ectropion 8.1% subciliary, 2.2% transconjunctival. Difference not significant', 'None in either group'],
                        ['100 isolated floor fractures, measured on photographs [[src|Raschke 2016]]', 'Most lid retraction after subciliary', 'Not the main result'],
                        ['20 patients [[src|Giraddi 2012]]', 'Ectropion 3 of 10 subciliary, 1 of 10 transconjunctival, all temporary', '3 of 10 transconjunctival'],
                    ],
                },
                { t: 'p', x: 'The direction agrees across these studies, but most are not randomized and the event counts are small. The surgeon’s experience with a route may matter as much as the route.' },
                { t: 'check', id: 'c1', q: 'Which lid problem do you expect from each family of routes?', a: 'Skin routes: ectropion and scleral show. Transconjunctival routes: entropion.' },
                { t: 'check', id: 'c2', q: 'An 80-year-old has a lax lower lid. Why might a surgeon avoid subciliary?', a: 'A lax lid is pulled down more easily by scar. AO suggests a lower skin incision in these patients.' },
                { t: 'practice', refs: ['orbit-noe-trauma:q26'] },
            ],
            drill: [{ m: 'orbit-noe-trauma', c: ['lid-approaches', 'repair-complications'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['orbital-floor/approaches'] = window.__QUIZ_CHAPTER;
