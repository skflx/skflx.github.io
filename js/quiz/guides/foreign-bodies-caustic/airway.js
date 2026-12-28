/* =============================================================
   Airway Foreign Body
   Quiz · Interactive learning · foreign-bodies-caustic · chapter 2
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   Plan: plans/quiz/2027-01-11-foreign-bodies-caustic.md. Claims: plans/quiz/claims/foreign-bodies-caustic.md.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'airway',
    title: 'Airway Foreign Body',
    kicker: '2 · Airway foreign body',
    lede: 'Suspect it from the story, use imaging only where it changes the plan, and rehearse the rescue before you start.',
    src: 'CP34 · ACR26 · AZZI23 · LIU14',
    tldr: [
        'A witnessed event outweighs the exam and the film.',
        '80 to 90% are bronchial, right more than left. Tracheal is rarer and more dangerous.',
        'Only 11% show on a film; up to a quarter of proven cases have normal films.',
        'Convincing story: bronchoscopy. Doubtful story in a stable child: low-dose CT.',
        'Object, forceps and scope come out as one unit. Then look again.',
        'Dropped at the glottis: push it into one bronchus and ventilate the other lung.',
    ],
    sections: [
        {
            id: 'fbc-suspect',
            ref: [
                'Pediatrics/Tracheobronchial foreign body aspiration presents with choking and air trapping requiring rigid bronchoscopy',
                'Pediatrics/Inspiratory, biphasic, and expiratory stridor localize pediatric airway obstruction to supraglottic, subglottic, and tracheobronchial subsites',
            ],
            n: '2.1',
            title: 'Suspecting it',
            blocks: [
                { t: 'p', x: 'The most useful finding is **a witnessed event**. Next come cough, reduced or asymmetric breath sounds, and wheeze. Think of it again when "asthma" ignores steroids and bronchodilators, or pneumonia keeps returning. [[src|CP34 pp. 483, 486]]' },
                {
                    t: 'table',
                    head: ['Site', 'Share', 'What to expect'],
                    rows: [
                        ['Bronchus', '80 to 90%', 'focal wheeze, asymmetric air entry; right side favored [[src|CP34 pp. 484, 488]]'],
                        [
                            'Larynx or trachea',
                            'the rest',
                            'larynx: inspiratory or biphasic stridor; thoracic trachea: expiratory noise [[src|CP27 pp. 382–385]]; can obstruct completely, so fastest route to the room',
                        ],
                    ],
                },
                { t: 'p', x: 'The **right main bronchus** is wider and runs more vertically. [[src|CP34 pp. 484, 488]]' },
                {
                    t: 'call',
                    k: 'pearl',
                    label: 'Keep this',
                    blocks: [
                        { t: 'p', x: 'Asthma usually causes wheeze on both sides. Treat one-sided wheeze in a toddler as a foreign body until you have looked.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Which single piece of history changes your plan most?', a: 'A witnessed choking or aspiration event.' },
                { t: 'check', id: 'c2', q: 'Which airway site is commonest, and which is most dangerous?', a: 'Bronchus (right) is commonest. Trachea is most dangerous, because it can block both lungs.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q8', 'foreign-bodies-caustic:q9', 'foreign-bodies-caustic:q10'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['airway-dx', 'case-asthma'] },
            ],
        },
        {
            id: 'fbc-image',
            ref: ['Pediatrics/Tracheobronchial foreign body aspiration presents with choking and air trapping requiring rigid bronchoscopy'],
            n: '2.2',
            title: 'What a film can and cannot do',
            blocks: [
                { t: 'p', x: 'Start with frontal and lateral films. Look for the object (visible in about **11%**), hyperinflation, collapse or infiltrate. Up to **25%** of children with a proven object have normal films. [[src|CP34 pp. 486–487]]' },
                { t: 'figure', src: 'images/quiz/foreign-bodies-caustic/ball-valve.svg', alt: 'Two schematic chests with an object in the right main bronchus. On inspiration both lungs fill; on expiration the right stays inflated and the mediastinum moves to the left.', cap: 'Ball-valve obstruction. Original schematic. From Cummings Ch 34, pp. 486–487.' },
                {
                    t: 'table',
                    head: ['Situation', 'Next step'],
                    rows: [
                        ['Convincing history, or focal signs, films normal', 'rigid bronchoscopy [[src|CP34 p. 487]]'],
                        ['Doubtful history, normal exam and films, stable', 'noncontrast low-dose chest CT [[src|ACR26]] [[src|CP34 p. 487]]'],
                        ['Severe distress', 'no imaging; operating room'],
                    ],
                },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Previous practice',
                    blocks: [
                        { t: 'p', x: 'Expiratory and decubitus films were the classic next step [[src|CR6 p. 136]]. The 2026 ACR criteria rate decubitus films and fluoroscopy **usually not appropriate** after negative films [[src|ACR26]]; Cummings had already noted that decubitus views add false positives. [[src|CP34 p. 487]] You still need to read an expiratory film, because exams show them.' },
                    ],
                },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'K.J. Lee keeps CT for symptoms that persist after a negative bronchoscopy, because CT may need its own anesthetic. [[src|KJL]] ACR 2026 and Cummings Pediatric put it earlier, for the doubtful case with normal films. [[src|ACR26]] [[src|CP34 p. 487]]' },
                    ],
                },
                {
                    t: 'deep',
                    title: 'How good is CT, really?',
                    blocks: [
                        { t: 'p', x: 'Pooled sensitivity was 98.8% and specificity 96.6% across 16 studies and 2056 children. [[src|AZZI23]]' },
                        { t: 'p', x: 'Those children were scanned because aspiration was already suspected, so the figures do not transfer to a child with a cold. In the pooled studies, 70% needed sedation. [[src|AZZI23]] A CT that delays bronchoscopy in a child with a clear history has no benefit to set against that.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Predict: with a right bronchial ball-valve object, which way does the mediastinum go on expiration?', a: 'To the left. The right lung stays full while the left empties.' },
                { t: 'check', id: 'c2', q: 'Same object, now completely blocking the bronchus. Which way?', a: 'To the right, toward the collapsed lung.' },
                { t: 'check', id: 'c3', q: 'When does CT help?', a: 'When the story is doubtful, the child is stable, and films and exam are negative. A negative CT then avoids an anesthetic.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q12', 'foreign-bodies-caustic:q13', 'foreign-bodies-caustic:q14'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['airway-imaging'] },
            ],
        },
        {
            id: 'fbc-anesthesia',
            ref: ['Laryngology/Rigid bronchoscopy technique for pediatric airway foreign body removal requires systematic distal-to-proximal examination'],
            n: '2.3',
            title: 'Sharing the airway',
            blocks: [
                { t: 'p', x: 'Agree the plan and the backup with anesthesia before the child enters the room. Topical lidocaine to the cords is dosed by weight. [[src|CP34 p. 489]]' },
                {
                    t: 'table',
                    head: ['', 'Spontaneous', 'Controlled'],
                    rows: [
                        [
                            'For',
                            'no pressure to push the object distally; breathing continues if it is dropped; airway widens on inspiration',
                            'steady depth, less movement and bucking',
                        ],
                        ['Against', 'too deep gives apnea, too light gives movement and possible bronchial injury', 'may push the object distally'],
                        ['Pooled data', 'more laryngospasm', 'OR 0.27 for laryngospasm; about 9 minutes shorter [[src|LIU14]]'],
                    ],
                },
                { t: 'p', x: 'Rationale from Cummings; pooled data from a meta-analysis of 864 children. Desaturation did not differ (OR 0.70, 95% CI 0.30 to 1.63), and that wide interval leaves room for a real difference either way. [[src|CP34 p. 489]] [[src|LIU14]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'Some notes, the owner\'s included, ban paralysis and positive pressure outright. Cummings calls the choice debated, says spontaneous breathing is usually desirable but hard to sustain, and the pooled data favor neither. Learn the reasons for each. [[src|CP34 p. 489]] [[src|CP2 p. 29]] [[src|LIU14]] [[src|sk.oto]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Give two reasons surgeons like spontaneous ventilation here.', a: 'No positive pressure to drive the object distally, and gas exchange continues if the object is dropped.' },
                { t: 'check', id: 'c2', q: 'What does controlled ventilation do better in pooled data?', a: 'Less laryngospasm and a shorter procedure.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q15', 'foreign-bodies-caustic:q16'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['airway-anesthesia'] },
            ],
        },
        {
            id: 'fbc-bronch',
            ref: [
                'Laryngology/Rigid bronchoscopy technique for pediatric airway foreign body removal requires systematic distal-to-proximal examination',
                'Laryngology/Rigid bronchoscopy requires 90-degree rotation through the glottis',
            ],
            n: '2.4',
            title: 'The bronchoscopy, and the bad minute',
            blocks: [
                {
                    t: 'sequence',
                    id: 's1',
                    q: 'Put the operation in order.',
                    items: [
                        'Test scopes, telescopes and forceps on the back table',
                        'Mask induction and topical lidocaine to the cords',
                        'Direct laryngoscopy: search the pharynx and larynx',
                        'Pass the bronchoscope and connect ventilation',
                        'Inspect the trachea and both bronchi',
                        'Grasp the object under vision',
                        'Withdraw object, forceps and scope as one unit',
                        'Repeat the bronchoscopy',
                    ],
                },
                { t: 'p', x: 'Sequence from Cummings. For a **sharp object**, grasp the sharp end and keep it within the tip of the scope. [[src|CP34 pp. 489–490]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'The bad minute',
                    blocks: [
                        { t: 'p', x: 'The object slips at the subglottis and the child cannot be ventilated. If you cannot retrieve it at once, **push it into a main bronchus** and ventilate the other lung. Tracheotomy or thoracotomy is rarely needed. [[src|CP34 p. 490]]' },
                    ],
                },
                {
                    t: 'deep',
                    title: 'Where flexible bronchoscopy fits',
                    blocks: [
                        { t: 'p', x: 'It reaches distal airways that a rigid scope cannot. One series removed 91.3% of objects this way. The objection is safety: the airway is unprotected, and there may be no way to ventilate if the object is dropped. [[src|CP34 p. 490]]' },
                        { t: 'p', x: 'CT has largely replaced diagnostic flexible bronchoscopy when suspicion is low. [[src|CP34 p. 490]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Say the rescue for a dropped object in one sentence.', a: 'Push it down into one main bronchus so the other lung can be ventilated, then regroup.' },
                { t: 'check', id: 'c2', q: 'Why look again after a clean removal?', a: 'A second object or fragment may remain.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q17', 'foreign-bodies-caustic:q18', 'foreign-bodies-caustic:q19'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['rigid-bronch'] },
            ],
        },
        {
            id: 'fbc-after',
            ref: ['Laryngology/Rigid bronchoscopy technique for pediatric airway foreign body removal requires systematic distal-to-proximal examination'],
            n: '2.5',
            title: 'After removal',
            blocks: [
                { t: 'p', x: 'Most children recover fully. Expect more trouble with **long dwell** and **organic material**: nut oils and proteins inflame, and organic matter swells. [[src|CP34 pp. 488, 490–491]]' },
                { t: 'ul', items: ['Laryngeal edema', 'Pneumothorax, pneumomediastinum, subcutaneous emphysema', 'Failure to remove the object'] },
                { t: 'p', x: 'Antibiotics and steroids are not routine. Dexamethasone may be used for significant edema, although steroids have not been shown to reduce complications. [[src|CP34 p. 490]]' },
                { t: 'check', id: 'c1', q: 'Which two features of the history predict a difficult bronchus?', a: 'Time since aspiration and organic material.' },
                { t: 'check', id: 'c2', q: 'New stridor in recovery: what two explanations come first?', a: 'Laryngeal edema, or another object or fragment.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q21', 'foreign-bodies-caustic:q22'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['airway-post'] },
            ],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['foreign-bodies-caustic/airway'] = window.__QUIZ_CHAPTER;
