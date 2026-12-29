/* =============================================================
   Esophageal Foreign Body
   Quiz · Interactive learning · foreign-bodies-caustic · chapter 3
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   Plan: plans/quiz/2027-01-11-foreign-bodies-caustic.md. Claims: plans/quiz/claims/foreign-bodies-caustic.md.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'esophagus',
    title: 'Esophageal Foreign Body',
    kicker: '3 · Esophageal foreign body',
    lede: 'Identify the level and the object; together they decide how soon it has to come out.',
    src: 'CP34 · ESGE17 · WALTZ05 · FBI26',
    tldr: [
        'Four narrowings; the object usually sits just beyond the cricopharyngeus.',
        'Two views on every film. The lateral settles the site and shows a battery\'s step.',
        'Under 2 hours: battery, sharp, or anything with symptoms.',
        'Under 24 hours: quiet coin, quiet food bolus, magnets in reach.',
        'Food impaction in a child: biopsy for eosinophilic esophagitis.',
        'Fever and tachycardia after esophagoscopy: perforation.',
    ],
    sections: [
        {
            id: 'fbc-sites',
            ref: [
                'Laryngology/Esophageal foreign body locations correspond to anatomic narrowings at the cricopharyngeus, aortic arch, and lower esophageal sphincter',
            ],
            n: '3.1',
            title: 'Four narrowings',
            blocks: [
                { t: 'figure', src: 'images/quiz/foreign-bodies-caustic/narrowings.svg', alt: 'Front view of the esophagus with four narrowings numbered from top to bottom, and the structure beside each.', cap: 'The four sites where objects stop. Original schematic. From Cummings Ch 34, p. 488; ESPGHAN 2021.' },
                { t: 'p', x: 'In a healthy child the object stops **just beyond the cricopharyngeus**. If it stops elsewhere, consider a congenital or acquired stenosis. [[src|CP34 p. 488]]' },
                {
                    t: 'call',
                    k: 'hook',
                    label: 'The same sites matter for caustics',
                    blocks: [
                        { t: 'p', x: 'Caustics linger at the same narrowings, so strictures form at the cricopharyngeus, arch and lower sphincter. [[src|CP34 p. 494]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Name the four, top to bottom.', a: 'Cricopharyngeus, aortic arch, left main bronchus, lower esophageal sphincter.' },
                { t: 'check', id: 'c2', q: 'At which level does a battery worry a cardiothoracic surgeon most?', a: 'The mid-esophagus, where the great vessels are close and the aortoesophageal fistula risk is greatest.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q23', 'foreign-bodies-caustic:q24'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['eso-sites'] },
            ],
        },
        {
            id: 'fbc-film',
            ref: [
                'Laryngology/Esophageal foreign body locations correspond to anatomic narrowings at the cricopharyngeus, aortic arch, and lower esophageal sphincter',
            ],
            n: '3.2',
            title: 'Reading the film',
            blocks: [
                { t: 'p', x: 'Always get two views. A disc seen **face-on in the frontal view** is probably esophageal; one seen **edge-on** is probably tracheal. The rule is not reliable enough to act on alone. The lateral film shows whether the disc is behind the airway. [[src|CP34 p. 487]]' },
                { t: 'p', x: 'In a small child an esophageal object can present as **stridor**, because the soft trachea is compressed from behind. In one series 47% had no symptoms, but 92% of ingestions had been witnessed. [[src|CP34 p. 486]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Barium',
                    blocks: [
                        { t: 'p', x: 'It is not a first study: it is generally not indicated, and it makes extraction harder. For a suspected swallowed object with negative films, noncontrast chest CT is usually appropriate. [[src|CP34 p. 487]] [[src|ACR26]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'A disc is face-on in the frontal view. What is your next film, and why?', a: 'The lateral: it confirms the disc is behind the airway and shows whether it has a battery\'s step.' },
                { t: 'check', id: 'c2', q: 'Why might an esophageal coin cause stridor?', a: 'It compresses the soft posterior trachea.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q25', 'foreign-bodies-caustic:q26'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['eso-film'] },
            ],
        },
        {
            id: 'fbc-clock',
            ref: [
                'Laryngology/Esophageal foreign body locations correspond to anatomic narrowings at the cricopharyngeus, aortic arch, and lower esophageal sphincter',
            ],
            n: '3.3',
            title: 'The clock',
            blocks: [
                { t: 'figure', src: 'images/quiz/foreign-bodies-caustic/removal-clock.svg', alt: 'Four columns of urgency from now to observe, with the objects that belong in each.', cap: 'The removal clock. Original schematic. From ESGE/ESPGHAN 2017; ESPGHAN 2021; Cummings Ch 34, p. 488.' },
                { t: 'p', x: '**Coins.** A healthy, asymptomatic, older child with a smooth object in the mid or distal esophagus for less than 24 hours may be observed for **8 to 16 hours** and re-imaged. Young age, symptoms, sharp or caustic objects, or more than 24 hours rule this out. [[src|CP34 p. 488]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'ESGE removes esophageal coins within 24 hours even without symptoms [[src|ESGE17]]; Cummings allows observation [[src|CP34 p. 488]]. [[vet|The two rules for coins fit together if observation ends inside the 24 hours.]] The coin trial had only 60 children, with 23% and 30% passing spontaneously, so it cannot show that waiting is as safe. [[src|WALTZ05]]' },
                    ],
                },
                { t: 'ul', items: ['**Magnets.** Two or more, or one plus metal, trap bowel between them: perforation, fistula, volvulus. Remove what the scope can reach within 24 hours; involve surgery for the rest. [[src|CP34 p. 484]] [[src|ESGE17]]', '**Food bolus.** Look for eosinophilic esophagitis or a stricture in every case. [[src|CP34 p. 484]] [[src|ESGE17]] In one cohort 40% of children with eosinophilic esophagitis had food impaction. [[src|CP35 p. 500]]', '**Water beads.** Radiolucent, and they swell in the bowel. Ultrasound may help. [[src|FBI26]] [[src|ACR26]]'] },
                { t: 'sequence', id: 's1', q: 'Put these in order, most urgent first.', items: ['Silent, cyanotic toddler', 'Button battery in the esophagus, swallowed 1 hour ago', 'Coin in the distal esophagus, no symptoms', 'Single small magnet in the stomach, no symptoms'] },
                { t: 'check', id: 'c1', q: 'What moves any esophageal object into the 2-hour column?', a: 'Symptoms: drooling, inability to swallow saliva, respiratory distress.' },
                { t: 'check', id: 'c2', q: 'Why are two magnets worse than one?', a: 'They attract across bowel loops and necrose the walls between them.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q27', 'foreign-bodies-caustic:q28', 'foreign-bodies-caustic:q29'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['eso-timing'] },
            ],
        },
        {
            id: 'fbc-scope',
            ref: [
                'Laryngology/Esophageal foreign body locations correspond to anatomic narrowings at the cricopharyngeus, aortic arch, and lower esophageal sphincter',
            ],
            n: '3.4',
            title: 'Esophagoscopy',
            blocks: [
                { t: 'p', x: '**Intubate** most children: the object passes the larynx on its way out, and the scope compresses the trachea. High objects carry the greatest aspiration risk. An object in view of the laryngoscope may come out with a laryngoscope and Magill forceps. [[src|CP34 pp. 488–490]]' },
                { t: 'ul', items: ['Never pass a rigid scope blindly past an area of injury. [[src|CP34 p. 490]]', 'No meat-dissolving enzyme: it can necrose the esophagus. [[src|CP34 p. 490]]', 'Afterwards watch for fever, tachycardia and tachypnea. [[src|CP34 p. 490]]'] },
                {
                    t: 'call',
                    k: 'pearl',
                    label: 'Keep this',
                    blocks: [
                        { t: 'p', x: 'Fever and tachycardia after esophagoscopy mean perforation until imaging says otherwise. Use water-soluble contrast. [[src|CP34 pp. 490, 494]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Give two reasons to intubate.', a: 'Protect against aspiration of the object, and against tracheal compression by the scope.' },
                { t: 'check', id: 'c2', q: 'Six hours after a difficult extraction: temperature 38.8, heart rate 160. Plan?', a: 'Nothing by mouth, chest film for mediastinal air, water-soluble esophagram, antibiotics and surgical review for presumed perforation.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q32', 'foreign-bodies-caustic:q33', 'foreign-bodies-caustic:q34'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['esophagoscopy'] },
            ],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['foreign-bodies-caustic/esophagus'] = window.__QUIZ_CHAPTER;
