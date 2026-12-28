/* =============================================================
   The Choking Child
   Quiz · Interactive learning · foreign-bodies-caustic · chapter 1
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   Plan: plans/quiz/2027-01-11-foreign-bodies-caustic.md. Claims: plans/quiz/claims/foreign-bodies-caustic.md.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'child',
    title: 'The Choking Child',
    kicker: '1 · The choking child',
    lede: 'Who chokes, why the child in front of you may look well, and what to do when no air is moving.',
    src: 'CP34 · AHA25',
    tldr: [
        'Boys under 3; nuts and seeds in the airway, coins in the esophagus.',
        'Three phases: impaction, a quiet interval of hours to weeks, then complications.',
        'A child who can cough and make sound is left to cough.',
        'Severe obstruction: 5 back blows, then 5 chest thrusts (infant) or 5 abdominal thrusts (child).',
        'No blind finger sweep at any age.',
    ],
    sections: [
        {
            id: 'fbc-who',
            ref: ['Pediatrics/Tracheobronchial foreign body aspiration presents with choking and air trapping requiring rigid bronchoscopy'],
            n: '1.1',
            title: 'Who and what',
            blocks: [
                { t: 'p', x: 'Aerodigestive foreign bodies peak in **boys under 3**. Toddlers explore with the mouth, lack molars to grind nuts, have an immature swallow, and run while eating. [[src|CP34 p. 484]]' },
                {
                    t: 'table',
                    head: ['', 'Airway', 'Esophagus'],
                    rows: [
                        ['Usual object', 'nuts, seeds, vegetable matter', 'coins, pins [[src|CP34 pp. 483–484]]'],
                        ['How common', 'half as common', 'about twice the bronchial rate'],
                        ['Left alone', 'never', 'most pass to the stomach'],
                        ['Needs a scope', 'every reasonable suspicion', '10 to 20% of those seen [[src|CP34 pp. 483–484]]'],
                    ],
                },
                {
                    t: 'call',
                    k: 'pearl',
                    label: 'Keep this',
                    blocks: [
                        { t: 'p', x: 'An airway object always has to come out, so you decide only how soon. An esophageal object may pass on its own, so you first decide whether to remove it.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why are nuts the classic aspirated object at age 2?', a: 'No molars to grind them, an immature swallow, and eating while moving.' },
                { t: 'check', id: 'c2', q: 'Which site is commoner, and which is never simply observed?', a: 'Esophageal is commoner. An airway object is never left to pass.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q1', 'foreign-bodies-caustic:q2'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['epidemiology'] },
            ],
        },
        {
            id: 'fbc-phases',
            ref: ['Pediatrics/Tracheobronchial foreign body aspiration presents with choking and air trapping requiring rigid bronchoscopy'],
            n: '1.2',
            title: 'Three phases, one trap',
            blocks: [
                {
                    t: 'steps',
                    items: [
                        {
                            n: '1',
                            x: '**Impaction.** Choking, gagging, coughing. Often witnessed, often brief.',
                        },
                        {
                            n: '2',
                            x: '**Quiet interval.** The object settles and the reflexes tire. Hours to weeks.',
                        },
                        {
                            n: '3',
                            x: '**Complications.** Obstruction, infection or perforation.',
                        },
                    ],
                },
                { t: 'p', x: 'The phases apply to both the airway and the esophagus. [[src|CP34 p. 486]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'The quiet interval',
                    blocks: [
                        { t: 'p', x: 'A child who choked last night and is well this morning is in phase two until proven otherwise. A normal exam and a normal film do not close the case. [[src|CP34 pp. 486–487]]' },
                    ],
                },
                { t: 'p', x: 'Ask the parent four things: what was in the hand, who saw it, when, and whether the swallow was ever a problem before. Ask for a matching object from home. [[src|CP34 p. 486]]' },
                { t: 'check', id: 'c1', q: 'A toddler choked on trail mix yesterday and is playful now. What has probably happened?', a: 'Either the object was expelled or it has settled and the reflexes have tired. You cannot tell from the exam, so the history drives the work-up.' },
                { t: 'check', id: 'c2', q: 'Why does the second phase delay diagnosis?', a: 'Symptoms fade while the object stays, for hours to weeks.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q3', 'foreign-bodies-caustic:q4'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['phases'] },
            ],
        },
        {
            id: 'fbc-bls',
            ref: ['Pediatrics/Tracheobronchial foreign body aspiration presents with choking and air trapping requiring rigid bronchoscopy'],
            n: '1.3',
            title: 'When no air moves',
            blocks: [
                { t: 'p', x: 'First decide whether air is moving. **Coughing and making sound** means mild obstruction: let the child clear it and watch. **Silent** means severe: act. [[src|AHA25]]' },
                {
                    t: 'table',
                    head: ['Severe obstruction', 'Infant (under 1 year)', 'Child'],
                    rows: [
                        ['Cycle', '5 back blows, 5 **chest** thrusts', '5 back blows, 5 **abdominal** thrusts [[src|AHA25]]'],
                        ['Why the thrust differs', 'abdominal organs are easily injured', 'the classic maneuver, now second'],
                        ['Becomes unresponsive', 'CPR, compressions first', 'CPR, compressions first'],
                        ['Finger sweep', 'only for an object you can see', 'only for an object you can see'],
                    ],
                },
                { t: 'p', x: 'Repeat the cycle until the object is out or the child becomes unresponsive. During CPR, look in the mouth each time you open the airway. [[src|AHA25]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Previous practice',
                    blocks: [
                        { t: 'p', x: 'Before 2025 a choking child got abdominal thrusts first. Back blows now lead: observational data suggested they clear objects better, and one sequence is easier to teach. The evidence is limited. [[src|AHA25]]' },
                    ],
                },
                {
                    t: 'call',
                    k: 'mech',
                    label: 'Why "do nothing" can be right',
                    blocks: [
                        { t: 'p', x: 'A partial obstruction still ventilates. A blind sweep, chest physiotherapy or a bronchodilator can shift the object and make the obstruction complete. [[src|CP34 p. 490]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Infant or child: which thrust, and why?', a: 'Infant: chest, because abdominal thrusts injure the abdominal organs. Child: abdominal. Both follow 5 back blows.' },
                { t: 'check', id: 'c2', q: 'A 3-year-old is red, coughing and crying after a grape. What do you do with your hands?', a: 'Nothing yet. Air is moving. Encourage coughing and be ready to start if the child goes silent.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q5', 'foreign-bodies-caustic:q6', 'foreign-bodies-caustic:q7'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['choking-bls'] },
            ],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['foreign-bodies-caustic/child'] = window.__QUIZ_CHAPTER;
