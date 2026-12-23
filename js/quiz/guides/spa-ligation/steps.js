/* =============================================================
   The critical steps
   Quiz · Interactive learning · spa-ligation · chapter 2
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'steps',
    title: 'The critical steps',
    kicker: '2 · Critical steps',
    review: 'draft',
    lede: 'Four pieces of work: get a dry view, raise the right flap in the right place, find the crest and the foramen, and seal every branch.',
    src: 'Man 2019 · McClurg 2014 · Pop 2023 · Simmen 2006',
    tldr: [
        'Blood is the main obstacle. Head up, block, decongest, warm water.',
        'Cut down to bone, about 1 cm in front of the back attachment of the middle turbinate.',
        'Stay under the periosteum. The artery will tent the flap.',
        'If the foramen is hard to see, punch away the crest.',
        'Finish by naming each branch, ending with the posterior septal artery.',
    ],
    sections: [
        {
            id: 'see',
            n: '2.1',
            title: 'Get a dry view',
            ref: ['Sinus/TIVA and greater palatine canal blocks optimize surgical field visibility in FESS'],
            blocks: [
                { t: 'p', x: '**Order matters.** Pack out, clear the clot, **look for a bleeding point**, and only then shrink the nose.' },
                {
                    t: 'table',
                    head: ['Do', 'Why'],
                    rows: [
                        ['General anesthetic with a tube', 'Protects the airway from blood [[src|Man 2019]]'],
                        ['Head up, at least 15° [[src|Pop 2023]]', 'Less venous bleeding'],
                        ['Greater palatine block through the mouth, 1% lidocaine with 1:100,000 epinephrine [[src|Man 2019]]', 'Tightens the internal maxillary artery upstream'],
                        ['Oxymetazoline pledgets, **after** the first look [[src|Man 2019]] [[src|Kosugi 2018]]', 'Space and less ooze'],
                        ['Warm water irrigation, 50 °C [[src|Man 2019]]', 'Slows the ooze and washes the scope'],
                        ['Bipolar and clips both open on the table', 'You may need either in seconds [[src|Reasoning]]'],
                    ],
                },
                { t: 'call', k: 'mech', label: 'Why the palatal block works', blocks: [{ t: 'p', x: 'The greater palatine canal leads up to the pterygopalatine fossa, where the artery divides. Fluid and epinephrine placed there act on the vessel **before** it enters the nose. [[src|Reasoning]]' }] },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Decongest first or look first?** The atlas prepares the nose, then operates. [[src|Man 2019]] The S-point authors look first, at normal pressure. [[src|Kosugi 2018]]' },
                        { t: 'p', x: '**What this guide teaches:** look, then decongest. It costs a minute, and the operation may turn out to be a single touch of cautery.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Anesthesia offers to drop the pressure before you have looked. What do you say?', a: 'Not yet. Keep it normal until the first look is done, then lower it if the field needs it.' },
                { t: 'check', id: 'c2', q: 'Why does a block given in the mouth help bleeding in the nose?', a: 'The canal leads to the pterygopalatine fossa, so the epinephrine constricts the artery before it branches into the nose.' },
                { t: 'practice', refs: ['spa-ligation:q10'] },
            ],
            drill: [{ m: 'spa-ligation', c: ['see'] }],
        },
        {
            id: 'expose',
            n: '2.2',
            title: 'Incision and flap',
            ref: ['Sinus/Endoscopic sphenopalatine artery ligation requires crista ethmoidalis resection and systematic multi-branch control to prevent recurrent epistaxis'],
            blocks: [
                { t: 'p', x: '**Draw it first.** On the blank wall, mark the incision and the direction of the flap. Then switch on the answer.' },
                {
                    t: 'layers',
                    id: 'wall-incision',
                    alt: 'Right lateral nasal wall seen from the midline. Switches add the incision with the direction of the flap, the foramen and crest, and labels.',
                    base: 'images/quiz/spa-ligation/wall-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'incision', label: 'Incision and flap', src: 'images/quiz/spa-ligation/wall-incision.svg' },
                        { id: 'foramen', label: 'Foramen and crest', src: 'images/quiz/spa-ligation/wall-foramen.svg' },
                        { id: 'labels', label: 'Labels', src: 'images/quiz/spa-ligation/wall-labels.svg' },
                    ],
                    cap: 'Schematic.',
                },
                {
                    t: 'sequence',
                    id: 's1',
                    q: 'Put the operation in order.',
                    items: [
                        'Look for a bleeding point before decongesting',
                        'Block, decongest and ease the middle turbinate medially',
                        'Cut down to bone in front of the back attachment of the turbinate',
                        'Raise the flap backward under the periosteum',
                        'Find the crest, then the foramen behind it',
                        'Seal the trunk and every branch',
                        'Lay the flap back and place the turbinate medially',
                    ],
                },
                { t: 'h', x: 'The cut' },
                { t: 'ul', items: [
                    '**Where:** vertical, about 1 cm in front of where the middle turbinate attaches at the back. [[src|Man 2019]]',
                    '**How to feel it:** press from front to back. The sinus wall gives; the palatine bone does not. Cut on the firm bone. [[src|Man 2019]]',
                    '**How deep:** mucosa **and** periosteum, in one pass. [[src|Man 2019]]',
                ] },
                { t: 'h', x: 'The flap' },
                { t: 'p', x: 'Sweep backward, starting low and working up. [[src|Man 2019]] Carry it below the crest as well, because the foramen and any second foramen can lie lower. [[src|Alherabi 2014]] A flap that suddenly tents and will not lift is held by the artery. Slow down there.' },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Open the maxillary sinus?** Only if the artery is hard to find, says the atlas. [[src|Man 2019]] Every time, say a review and a 28-patient series. [[src|McClurg 2014]] [[src|Pop 2023]]' },
                        { t: 'p', x: '**What this guide teaches:** start without it, and open the sinus as soon as you are lost. Its back wall leads you to the foramen, and opening that wall leads you to the artery upstream.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'The wall gives under your elevator where you planned to cut. What does that tell you?', a: 'You are over the maxillary sinus, too far forward. Move back until the bone is firm.' },
                { t: 'check', id: 'c2', q: 'The flap tents at one point. What is it, and what do you stop doing?', a: 'It is the artery leaving the foramen. Stop sweeping, and dissect around it.' },
                { t: 'practice', refs: ['spa-ligation:q11', 'spa-ligation:q12', 'spa-ligation:q13'] },
            ],
            drill: [{ m: 'spa-ligation', c: ['expose'] }],
        },
        {
            id: 'crest',
            n: '2.3',
            title: 'The crest and the foramen',
            ref: ['Sinus/The crista ethmoidalis guides endoscopic sphenopalatine artery ligation'],
            blocks: [
                { t: 'p', x: '**Predict first.** This is the view with the flap up. Name what you see. Then ask yourself what is still hidden.' },
                {
                    t: 'layers',
                    id: 'close-crest',
                    alt: 'Close view of the lateral wall with the flap raised: bare palatine bone, crest and foramen. Switches add labels, the crest removal, the branches and a possible second foramen.',
                    base: 'images/quiz/spa-ligation/close-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'crest', label: 'Remove the crest', src: 'images/quiz/spa-ligation/close-crest.svg' },
                        { id: 'branches', label: 'Branches', src: 'images/quiz/spa-ligation/close-branches.svg' },
                        { id: 'accessory', label: 'Second foramen', src: 'images/quiz/spa-ligation/close-accessory.svg' },
                        { id: 'labels', label: 'Labels', src: 'images/quiz/spa-ligation/close-labels.svg' },
                    ],
                    cap: 'Schematic. The nostril is to the left. The second foramen is drawn in one possible place.',
                },
                { t: 'h', x: 'What to do' },
                { t: 'ul', items: [
                    'Find the crest just in front of, or just below and in front of, the tented artery. [[src|Man 2019]]',
                    'If it blocks your view, take it with the front rim of the foramen, using a 1 mm Kerrison punch. [[src|Man 2019]]',
                    'Free the artery all the way round with a ball-tip probe, so that a clip can close across it. [[src|Man 2019]]',
                    'Then look **above, behind and below** for the next branch.',
                ] },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Remove the crest every time?** The atlas calls it optional. [[src|Man 2019]] A blinded randomized trial of 42 patients found a better view, a shorter operation, and less bleeding **in the first 48 hours only**. [[src|Saraceni Neto 2017]]' },
                        { t: 'p', x: '**What this guide teaches:** remove it whenever it hides any part of the foramen. Quote the trial for exposure. Do not quote it for long-term rebleeding: it did not show that.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'What exactly did the crest trial prove, and what did it not?', a: 'Better exposure, a shorter operation and less bleeding within 48 hours. Not a lower rebleeding rate after that.' },
                { t: 'check', id: 'c2', q: 'Why free the artery all the way round before you clip it?', a: 'A clip that catches tissue or bone does not close fully, and can slip.' },
                { t: 'practice', refs: ['spa-ligation:q14'] },
            ],
            drill: [{ m: 'spa-ligation', c: ['crest'] }],
        },
        {
            id: 'control',
            n: '2.4',
            title: 'Seal every branch, then close',
            ref: [
                'Sinus/Endoscopic sphenopalatine artery ligation requires crista ethmoidalis resection and systematic multi-branch control to prevent recurrent epistaxis',
                'Sinus/Topical hemostatic matrix agents and nasal packing mitigate postoperative epistaxis and synechiae',
            ],
            blocks: [
                {
                    t: 'layers',
                    id: 'close-seal',
                    alt: 'Close view of the foramen with the flap raised. Switches add the branches, then the clip and cautery points.',
                    base: 'images/quiz/spa-ligation/close-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'branches', label: 'Branches', src: 'images/quiz/spa-ligation/close-branches.svg' },
                        { id: 'seal', label: 'Seal', src: 'images/quiz/spa-ligation/close-seal.svg' },
                        { id: 'accessory', label: 'Second foramen', src: 'images/quiz/spa-ligation/close-accessory.svg' },
                    ],
                    cap: 'Schematic.',
                },
                { t: 'h', x: 'Seal' },
                { t: 'p', x: 'Clip the trunk and each main branch, then bipolar the ends. Bipolar alone is also accepted. [[src|Man 2019]] Do not use monopolar near the skull base. [[src|Naidoo 2019]]' },
                { t: 'h', x: 'The posterior septal artery' },
                { t: 'p', x: 'It leaves upward and backward, out of the line you are working in. In 292 patients at one center, bleeding within 30 days that needed a major intervention fell from 28.6% to 7.8% when this branch was cauterized as a separate step. [[src|Alani 2026]]' },
                { t: 'p', x: 'That comparison is weak: 257 patients against 35, not randomized, and the abstract does not say whether the two groups were treated in the same years. It is still a cheap step aimed at a known gap.' },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Clip or cautery?** Rebleeding was 7.2% after cautery and 15.1% after ligation in one pooled analysis of 896 cases. [[src|Kitamura 2019]] It was 12.7% and 13.8% in a later review, no real difference. [[src|Dispenza 2024]] In one cohort, leaving out diathermy raised late failure sixfold. [[src|Nouraei 2007]] In another, technique made no difference. [[src|Hey 2019]]' },
                        { t: 'p', x: '**What this guide teaches:** nobody has randomized it. Always include bipolar, add a clip where the vessel is large, and care more about **how many** branches than about which tool.' },
                    ],
                },
                { t: 'h', x: 'Before you leave' },
                { t: 'steps', items: [
                    { n: '1', x: 'Ask for a normal blood pressure and watch.' },
                    { n: '2', x: 'Say each vessel: trunk, lateral branches, posterior septal, second foramen.' },
                    { n: '3', x: 'Look high on the septum once more.' },
                    { n: '4', x: 'Lay the flap over the bone. Place the turbinate medially so it does not scar to the side wall.' },
                    { n: '5', x: 'Resorbable spacer in the middle meatus, if you use one.' },
                ], cap: 'Steps 1 to 3 are this guide’s own checklist. Steps 4 and 5 are from Man 2019.' },
                { t: 'check', id: 'c1', q: 'The trunk is clipped and the field is dry at a pressure of 85 systolic. Are you done?', a: 'No. Bring the pressure up and watch, then account for the branches one by one, including the posterior septal artery.' },
                { t: 'check', id: 'c2', q: 'Why is "28.6% to 7.8%" not proof that the extra step works?', a: 'The groups were very unequal and not randomized. Surgeons, years and patient selection could explain part of the gap.' },
                { t: 'practice', refs: ['spa-ligation:q15', 'spa-ligation:q16', 'spa-ligation:q17'] },
            ],
            drill: [{ m: 'spa-ligation', c: ['control'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['spa-ligation/steps'] = window.__QUIZ_CHAPTER;
