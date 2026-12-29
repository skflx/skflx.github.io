/* =============================================================
   Caustic Ingestion
   Quiz · Interactive learning · foreign-bodies-caustic · chapter 5
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   Plan: plans/quiz/2027-01-11-foreign-bodies-caustic.md. Claims: plans/quiz/claims/foreign-bodies-caustic.md.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'caustic',
    title: 'Caustic Ingestion',
    kicker: '5 · Caustic ingestion',
    lede: 'Protect the airway, resist the reflexes that do harm, look once at the right time, and book the follow-up before the child feels better.',
    src: 'CP34 · ESGE17 · USTA14',
    tldr: [
        'Alkali liquefies and goes deep; acid coagulates and favors the stomach. Suspect both sites with either.',
        'No emesis, charcoal, neutralizing or blind nasogastric tube.',
        'A clean mouth does not clear the esophagus.',
        'Symptomatic: flexible endoscopy at 12 to 24 hours. After 48 hours, stay out.',
        'A circumferential burn is grade IIb, the grade with a real stricture risk.',
        'Contrast study at about 3 weeks; long-term cancer surveillance after a stricture.',
    ],
    sections: [
        {
            id: 'fbc-agent',
            ref: ['Laryngology/Caustic ingestion injury is graded endoscopically by the Zargar classification within forty-eight hours'],
            n: '5.1',
            title: 'Agent and injury',
            blocks: [
                {
                    t: 'table',
                    head: ['', 'Alkali', 'Acid'],
                    rows: [
                        ['Household sources', 'drain and oven cleaner, hair relaxer', 'toilet bowl cleaner, rust remover, pool cleaner'],
                        ['Necrosis', '**liquefaction**: saponifies fat, thromboses vessels', '**coagulation**: eschar slows penetration'],
                        ['Favors', 'esophagus', 'stomach, with pyloric stenosis'],
                        ['Taste', 'little warning', 'foul, so less is swallowed'],
                    ],
                },
                { t: 'p', x: 'Mechanisms and sources: [[src|CP34 pp. 491–493]]. Treat this as a tendency: ESGE advises the same suspicion for both, since each can scar the esophagus. [[src|ESGE17]]' },
                { t: 'p', x: 'Solids stick and burn focally in the mouth and supraglottis. **Liquids** coat the esophagus and give circumferential injury. [[src|CP34 p. 491]]' },
                {
                    t: 'call',
                    k: 'pearl',
                    label: 'Detergent pods',
                    blocks: [
                        { t: 'p', x: 'Drowsiness and airway edema are the danger. CNS depression or respiratory distress means intensive care. [[src|CP34 pp. 491, 493]]' },
                    ],
                },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Bleach',
                    blocks: [
                        { t: 'p', x: 'A small sip of household bleach is usually a minor irritant. [[src|CP34 p. 493]] Large volumes or industrial strength can be corrosive. [[src|UKHSA]] Household bleach is alkaline: ignore the "pH 7" printed in both Cummings books, and the listing among acids. [[src|CP34 p. 491]] [[src|CR6 p. 137]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why does alkali penetrate deeper than acid?', a: 'Liquefaction dissolves tissue and leaves no barrier; acid forms a coagulum that slows it.' },
                { t: 'check', id: 'c2', q: 'Vomiting of undigested food 5 weeks after an acid ingestion. Where is the lesion?', a: 'The gastric outlet: antral or pyloric stenosis.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q49', 'foreign-bodies-caustic:q50', 'foreign-bodies-caustic:q51'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['caustic-mechanism'] },
            ],
        },
        {
            id: 'fbc-first',
            ref: ['Laryngology/Caustic ingestion injury is graded endoscopically by the Zargar classification within forty-eight hours'],
            n: '5.2',
            title: 'The first hour',
            blocks: [
                { t: 'p', x: 'Airway first. Hoarseness, stridor or retractions call for flexible laryngoscopy by the most experienced person present, and flexible intubation if needed. Then fluids, nothing by mouth, the container, poison control, and chest and abdominal films for free air. [[src|CP34 p. 493]]' },
                {
                    t: 'table',
                    head: ['Do not', 'Because'],
                    rows: [
                        ['Induce vomiting', 'it burns the esophagus and larynx again'],
                        ['Give charcoal', 'it does not adsorb caustics'],
                        ['Neutralize', 'the exothermic reaction can worsen the burn [[src|BET09]]'],
                        ['Pass a tube blindly', 'it can perforate'],
                        ['Give sucralfate or acid suppression before the scope', 'no shown benefit, and any agent can hide the mucosa'],
                    ],
                },
                { t: 'p', x: 'All but neutralization from Cummings. [[src|CP34 p. 493]] **Dilution** with water or milk is listed as treatment in Cummings Review; Cummings Pediatric calls it unproven in humans. Both cap it at 15 mL/kg. [[src|CR6 p. 137]] [[src|CP34 p. 493]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Previous practice',
                    blocks: [
                        { t: 'p', x: 'Cummings Review lists a large-bore nasogastric tube, antacids, broad-spectrum antibiotics and steroids for all caustic esophageal injury. [[src|CR7 p. 168]] The current answer is selective: a tube only under vision, antibiotics and steroids by grade. [[src|CR6 p. 136]] [[src|CP34 p. 494]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Sucralfate: yes for which ingestion, no for which, and why?', a: 'Yes for a recent esophageal battery, which is still generating hydroxide. No after a caustic liquid: the contact is over and it obscures endoscopy.' },
                { t: 'check', id: 'c2', q: 'A hoarse child after drain cleaner: esophagus or larynx first?', a: 'Larynx. Secure the airway, then plan endoscopy.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q53', 'foreign-bodies-caustic:q54', 'foreign-bodies-caustic:q55'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['caustic-first'] },
            ],
        },
        {
            id: 'fbc-look',
            ref: ['Laryngology/Caustic ingestion injury is graded endoscopically by the Zargar classification within forty-eight hours'],
            n: '5.3',
            title: 'Whom to scope, and when',
            blocks: [
                { t: 'figure', src: 'images/quiz/foreign-bodies-caustic/caustic-timeline.svg', alt: 'Timeline after caustic ingestion: airway first, endoscopy at 12 to 24 hours, no endoscopy from 48 hours to about 2 weeks, then stricture and a contrast study at 3 weeks.', cap: 'When to look and when to stay out. Original schematic; curve illustrative. From Cummings Ch 34, pp. 492, 494; ESGE/ESPGHAN 2017.' },
                { t: 'p', x: '**Who.** Anyone with symptoms or signs: oral lesions, vomiting, drooling, dysphagia, hematemesis, dyspnea or pain. Endoscopy may be withheld in a truly asymptomatic child with assured follow-up; that is a weak recommendation. [[src|ESGE17]] A 2026 prospective study of 283 children found no severe lesion in any child without symptoms, but does not extend this to those under 18 months or with developmental delay. [[src|GRA26]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'The clean mouth',
                    blocks: [
                        { t: 'p', x: 'In one series 61% of children **without** oral lesions had esophageal injury. [[src|CP34 p. 494]] Equally, most symptomatic children (82% in another series) had none, so symptoms justify a look and do not make the diagnosis. [[src|CP34 p. 494]]' },
                    ],
                },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'ESGE and Cummings Review: within 24 hours. [[src|ESGE17]] [[src|CR7 p. 168]] Cummings: 12 to 48 hours, because an early look may under-grade the burn. [[src|CP34 p. 494]] Its algorithm says 24 to 48. [[src|CP34 p. 492]] **12 to 24 hours** satisfies the first three.' },
                    ],
                },
                { t: 'p', x: 'Use a **flexible** scope. Most endoscopists stop at the first circumferential lesion. After 48 hours, image instead. [[src|CP34 p. 494]]' },
                { t: 'check', id: 'c1', q: 'Drooling 2-year-old, clean mouth, drain cleaner. Scope?', a: 'Yes, within 24 hours. A clean mouth does not exclude esophageal injury.' },
                { t: 'check', id: 'c2', q: 'Why not on day 5?', a: 'Necrotic tissue is sloughing and the wall is weak, so instrumentation may perforate it.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q56', 'foreign-bodies-caustic:q57', 'foreign-bodies-caustic:q58'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['caustic-endoscopy', 'case-lye'] },
            ],
        },
        {
            id: 'fbc-grade',
            ref: ['Laryngology/Caustic ingestion injury is graded endoscopically by the Zargar classification within forty-eight hours'],
            n: '5.4',
            title: 'Grade, then treat',
            blocks: [
                {
                    t: 'table',
                    head: ['Zargar', 'Finding', 'What it changes'],
                    rows: [
                        ['0', 'normal', 'feed'],
                        ['I', 'edema, hyperemia', 'does well whatever you do'],
                        ['IIa', 'superficial, **not** circumferential', 'supportive care'],
                        ['IIb', 'deep, **circumferential** ulcers', 'stricture risk; consider steroid; plan nutrition and imaging'],
                        ['IIIa, IIIb', 'scattered, then extensive necrosis', 'antibiotics; perforation risk; surgery aware'],
                        ['IV', 'perforation', 'surgery'],
                    ],
                },
                { t: 'p', x: '[[vet|The table does not say where a deep ulcer on one wall belongs; this guide counts it as IIb.]] Grades from Table 34.3; the plan column combines Cummings and ESGE. [[src|CP34 pp. 492, 494]] [[src|ESGE17]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict: steroids',
                    blocks: [
                        { t: 'p', x: '**ESGE:** 3 days of high-dose IV steroid for **IIb only**. [[src|ESGE17]] **Cummings:** unproven; a pooled analysis of 572 patients showed no benefit in grade II, perhaps because doses were low. [[src|CP34 p. 494]]' },
                        { t: 'p', x: 'ESGE rests on one trial of 83 children: strictures on barium in 14.3% with treatment and 45.0% without. [[src|USTA14]]' },
                        { t: 'p', x: '**Check the drug name.** The trial used **methylprednisolone** 1 g/1.73 m² per day. [[src|USTA14]] The guideline prints that dose as **dexamethasone** [[src|ESGE17]], which is roughly five times as potent. [[vet|This guide names methylprednisolone, as in the trial, and not the guideline\'s dexamethasone.]] Do not copy the dose from the guideline; confirm with pharmacy.' },
                    ],
                },
                { t: 'p', x: '**Antibiotics** for grade III or perforation. The Italian guideline is reported to start at grade II. [[src|CP34 p. 494]] [[src|SIG20]]' },
                { t: 'check', id: 'c1', q: 'What one word separates IIa from IIb?', a: 'Circumferential.' },
                { t: 'check', id: 'c2', q: 'For which grade is there a positive steroid trial, and what are its limits?', a: 'IIb. One trial, 83 children, no blinding mentioned in the abstract, and the guideline names a different drug.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q60', 'foreign-bodies-caustic:q61', 'foreign-bodies-caustic:q62'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['caustic-grade'] },
            ],
        },
        {
            id: 'fbc-scar',
            ref: ['Laryngology/Caustic ingestion injury is graded endoscopically by the Zargar classification within forty-eight hours'],
            n: '5.5',
            title: 'The scar',
            blocks: [
                { t: 'p', x: 'Fibroblasts arrive by day 4, necrosis is complete by day 7, and granulation gives way to contraction after week 2. The child often feels better just as the stricture starts. [[src|CP34 p. 492]]' },
                {
                    t: 'steps',
                    items: [
                        {
                            n: '1',
                            x: '**About 3 weeks:** contrast esophagram, earlier for dysphagia. [[src|CP34 p. 492]]',
                        },
                        {
                            n: '2',
                            x: '**Symptomatic stricture:** balloon or bougie dilation. [[src|ESGE17]]',
                        },
                        {
                            n: '3',
                            x: '**Refractory:** keeps closing despite repeated dilation. Consider topical mitomycin C or a temporary stent. [[src|ESGE17]] In a trial of 38 children, mitomycin C outlasted injected triamcinolone in strictures over 3 cm. [[src|ZAK26]]',
                        },
                        {
                            n: '4',
                            x: '**Failure:** esophageal replacement, with sobering long-term results. [[src|CP34 p. 494]]',
                        },
                    ],
                },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'Cancer risk after a stricture is given as 1 to 4% [[src|CP34 p. 494]] or 1 in 7 [[src|CR7 p. 168]]. Both call for long-term follow-up and neither gives an interval. Remember the direction.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'When do you book the contrast study, and when is it done?', a: 'Book it at discharge, for about 3 weeks after the ingestion.' },
                { t: 'check', id: 'c2', q: 'What does an adult with a childhood lye stricture need when dysphagia changes?', a: 'Endoscopy with biopsy. Carcinoma can arise in the stricture.' },
                { t: 'practice', title: 'Apply it', refs: ['foreign-bodies-caustic:q63', 'foreign-bodies-caustic:q64'] },
            ],
            drill: [
                { m: 'foreign-bodies-caustic', c: ['caustic-late'] },
            ],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['foreign-bodies-caustic/caustic'] = window.__QUIZ_CHAPTER;
