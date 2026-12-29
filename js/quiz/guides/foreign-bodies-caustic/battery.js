/* =============================================================
   Button Battery
   Quiz · Interactive learning · foreign-bodies-caustic · chapter 4
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   Plan: plans/quiz/2027-01-11-foreign-bodies-caustic.md. Claims: plans/quiz/claims/foreign-bodies-caustic.md.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'battery',
    title: 'Button Battery',
    kicker: '4 · Button battery',
    lede: 'An alkali burn that keeps being made until the battery is out, and keeps extending after it is gone.',
    src: 'NCPC · ESP21 · SET21 · CP34',
    tldr: [
        'Current through wet tissue makes hydroxide at the negative pole. No leak is needed.',
        'Halo from the front, step on the side. Negative, Narrow, Necrotic.',
        'Esophageal battery: out within 2 hours, fasting or not.',
        'Honey on the way if over 12 months and under 12 hours. Never delay for it.',
        'Over 12 hours: CT for vascular injury before removal.',
        'Any bleeding in the following weeks is a sentinel bleed until excluded.',
    ],
    sections: [
        {
            id: 'fbc-burn',
            ref: [
                'Pediatrics/Pediatric esophageal button battery impaction causes liquefaction necrosis within two hours and mandates emergent endoscopic extraction',
            ],
            n: '4.1',
            title: 'How it burns',
            blocks: [
                {
                    t: 'call',
                    k: 'mech',
                    label: 'The circuit',
                    blocks: [
                        { t: 'p', x: 'Moist tissue connects the two poles. Water is split at the **negative pole**, hydroxide accumulates, and local pH reaches 12 to 13. The result is **liquefaction necrosis**. [[src|SET21]]' },
                    ],
                },
                { t: 'p', x: 'Visible injury has been seen in the laboratory at 15 minutes; serious injury can occur within **2 hours**. Leakage, pressure and lithium absorption are not important causes. [[src|SET21]] [[src|CP34 p. 485]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'The Headmirror survival guide lists pressure, leakage and mercury as causes, calls the necrosis coagulative in one section, and puts perforation at 6 hours. [[src|HM]] The battery review calls the injury at the negative pole liquefactive and puts the earliest acute perforations at 11 to 17 hours. [[src|SET21]] Treat 2 hours as the limit either way.' },
                    ],
                },
                { t: 'p', x: 'The **20 mm, 3 V lithium cell** does most of the harm: wide enough to lodge, strong enough to burn. Among children under 6 who swallowed one, 12.6% had a major complication. A "dead" cell still holds enough voltage. [[src|SET21]]' },
                { t: 'check', id: 'c1', q: 'Explain in two sentences why a battery that never leaks still causes a deep alkaline burn.', a: 'Tissue completes the circuit between the poles. Electrolysis at the negative pole generates hydroxide, which liquefies tissue.' },
                { t: 'check', id: 'c2', q: 'Does "it was dead" lower the urgency?', a: 'No. A residual 1.2 V is enough to injure.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q35', 'foreign-bodies-caustic:q36', 'foreign-bodies-caustic:q37'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['battery-mechanism'] },
            ],
        },
        {
            id: 'fbc-halo',
            ref: [
                'Pediatrics/Pediatric esophageal button battery impaction causes liquefaction necrosis within two hours and mandates emergent endoscopic extraction',
            ],
            n: '4.2',
            title: 'Halo, step and the 3 N\'s',
            blocks: [
                { t: 'figure', src: 'images/quiz/foreign-bodies-caustic/coin-vs-battery.svg', alt: 'Schematic frontal and lateral films of a coin and a button battery. The battery has a double ring and a step; its narrow side faces the airway.', cap: 'Coin or battery. Original schematic. From Sethia 2021; ESPGHAN 2021.' },
                { t: 'p', x: '**Negative, Narrow, Necrotic.** On the lateral film the narrower side is the negative pole. It predicts what will be injured. [[src|SET21]]' },
                {
                    t: 'table',
                    head: ['Narrow side faces', 'At risk', 'So you'],
                    rows: [
                        ['Forward', 'trachea, great vessels, recurrent laryngeal nerves', 'add laryngoscopy and bronchoscopy'],
                        ['Backward', 'spine', 'watch for neck stiffness and get an MRI once the battery is out'],
                    ],
                },
                { t: 'p', x: 'Mid-esophageal injury carries the greatest risk of an aortoesophageal fistula. [[src|ESP21]] [[src|SET21]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Zoom in',
                    blocks: [
                        { t: 'p', x: '"Coin" in a report describes a shape. Slim batteries may show neither halo nor step, so an uncertain disc with an uncertain history is treated as a battery. [[src|ESP21]] [[src|NCPC]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'What are the three N\'s, and what do they predict?', a: 'Negative, narrow, necrotic: the narrow side is the negative pole and burns the tissue it faces.' },
                { t: 'check', id: 'c2', q: 'Narrow side forward. What extra procedure do you add?', a: 'Direct laryngoscopy and bronchoscopy to inspect the posterior trachea.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q38', 'foreign-bodies-caustic:q39'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['battery-film', 'case-coin'] },
            ],
        },
        {
            id: 'fbc-remove',
            ref: [
                'Pediatrics/Pediatric esophageal button battery impaction causes liquefaction necrosis within two hours and mandates emergent endoscopic extraction',
            ],
            n: '4.3',
            title: 'Before and during removal',
            blocks: [
                {
                    t: 'table',
                    head: ['Step', 'Do', 'Limits'],
                    rows: [
                        [
                            'On the way',
                            'honey 10 mL every 10 minutes, up to 6 doses [[src|NCPC]]',
                            'over 12 months, under 12 hours, able to swallow; never delay leaving',
                        ],
                        ['In hospital', 'sucralfate 10 mL every 10 minutes, up to 3 doses [[src|NCPC]]', 'under 12 hours; stop at sedation'],
                        [
                            'Removal',
                            'within 2 hours, under direct vision, fasting or not [[src|ESP21]] [[src|SET21]]',
                            'no balloon or magnet retrieval',
                        ],
                        ['After it is out', '50 to 150 mL of 0.25% acetic acid with suction [[src|NCPC]]', 'only if there is no perforation'],
                    ],
                },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Over 12 hours',
                    blocks: [
                        { t: 'p', x: 'ESPGHAN advises **CT and a surgical consult before removal**, because the battery may be plugging a vascular injury. MRI is never done with the battery in place. Honey and sucralfate are avoided, because perforation is likelier. [[src|ESP21]] [[src|NCPC]] [[vet|CT before removal is one expert group\'s advice; the poison center guideline does not list it.]]' },
                    ],
                },
                {
                    t: 'call',
                    k: 'mech',
                    label: 'Why neutralize here but never a swallowed lye?',
                    blocks: [
                        { t: 'p', x: 'After removal you are rinsing a known burn with a small volume, under vision, with suction running. In animal work the tissue warmed by no more than 3 °C. A swallowed neutralizer is unmeasured and unseen, and its heat can worsen the burn. [[src|SET21]] [[src|BET09]]' },
                    ],
                },
                {
                    t: 'deep',
                    title: 'How strong is the evidence?',
                    blocks: [
                        { t: 'p', x: 'Honey and sucralfate: piglet and laboratory work. [[src|ESP21]] [[src|SET21]] A 2023 systematic review found one human series, of 8 children, only 2 of whom had honey, and both also had acetic acid. [[src|HON23]] Acetic acid: the same models plus a series of 6 children. [[src|SET21]]' },
                        { t: 'p', x: 'Both are cheap and low-risk, which is why guidelines adopted them early. Neither has been shown to change outcomes in children, so neither may cost time.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'State the two twelves for honey.', a: 'Older than 12 months, and less than 12 hours since ingestion.' },
                { t: 'check', id: 'c2', q: 'A stable child, battery in place for 16 hours. What comes before the scope, and why?', a: 'CT and a surgical consult, to find a vascular injury before the battery is moved.' },
                { t: 'check', id: 'c3', q: 'When is acetic acid irrigation wrong?', a: 'When there is a perforation.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q41', 'foreign-bodies-caustic:q42', 'foreign-bodies-caustic:q43'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['battery-removal', 'case-late-battery'] },
            ],
        },
        {
            id: 'fbc-late',
            ref: [
                'Pediatrics/Pediatric esophageal button battery impaction causes liquefaction necrosis within two hours and mandates emergent endoscopic extraction',
            ],
            n: '4.4',
            title: 'The weeks after',
            blocks: [
                { t: 'p', x: 'The burn extends after removal. Admit any child with mucosal injury, and get an esophagram at **1 to 2 days** before feeding. A second look at 2 to 4 days may help prognosis. Soft diet continues for up to 4 weeks. [[src|NCPC]] [[src|ESP21]]' },
                {
                    t: 'table',
                    head: ['Complication', 'Clue', 'Timing'],
                    rows: [
                        ['Perforation, mediastinitis', 'fever, tachycardia, chest pain', 'up to 48 days [[src|NCPC]]'],
                        ['Fistula to a vessel', 'any hematemesis or melena', 'up to 27 days, or about 4 weeks [[src|NCPC]] [[src|ESP21]]'],
                        ['Tracheoesophageal fistula', 'cough with feeds, pneumonia', 'up to about 4 weeks'],
                        ['Vocal fold paralysis', 'weak cry, stridor, aspiration', 'weeks to months'],
                        ['Spondylodiscitis', 'neck pain or stiffness', 'weeks to months'],
                        ['Stricture', 'dysphagia', 'weeks to months'],
                    ],
                },
                { t: 'p', x: 'In a review of 195 children with airway injury, cord paralysis followed shorter exposure than in the group as a whole (mean 17.8 against 138.7 hours). A battery removed the same day can still injure the nerves. [[src|PHIL22]]' },
                { t: 'p', x: 'Timing from the poison center and ESPGHAN; clues from the ENT review. [[src|NCPC]] [[src|ESP21]] [[src|SET21]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'The small bleed',
                    blocks: [
                        { t: 'p', x: 'Most battery deaths are from bleeding, often after a mild-looking burn. A teaspoon of blood on day 10 is a **sentinel bleed**: resuscitate, call cardiothoracic surgery, image. [[src|SET21]]' },
                    ],
                },
                {
                    t: 'deep',
                    title: 'Battery already in the stomach',
                    blocks: [
                        { t: 'p', x: '**Agreed:** remove it for symptoms or a swallowed magnet.' },
                        { t: 'p', x: '**Not agreed:** when to look again in a well child. Poison center: remove if 15 mm or more, age under 6, and still in the stomach at 4 days. ESGE: over 20 mm, re-image at 48 hours. ESPGHAN: 7 to 14 days if diagnosed early. [[src|NCPC]] [[src|ESGE17]] [[src|ESP21]]' },
                        { t: 'p', x: 'Passing through does not prove the esophagus is unharmed. Consider endoscopy if the ingestion was unwitnessed or more than 12 hours ago. [[src|ESP21]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Day 12, one small hematemesis, child now playing. Your differential has one item at the top. What is it?', a: 'Aortoesophageal (or other vascular) fistula with a sentinel bleed.' },
                { t: 'check', id: 'c2', q: 'Weak cry and stridor at 2 weeks. First test?', a: 'Awake flexible laryngoscopy, looking for vocal fold paralysis.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q45', 'foreign-bodies-caustic:q46', 'foreign-bodies-caustic:q48'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['battery-late'] },
            ],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['foreign-bodies-caustic/battery'] = window.__QUIZ_CHAPTER;
