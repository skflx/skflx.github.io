/* =============================================================
   Mechanism, presentation and the pediatric sleep study
   OKSAT · Interactive learning · pediatric-osa · chapter 1
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'mechanism-dx',
    title: 'Mechanism, presentation and the pediatric sleep study',
    kicker: '1 · Mechanism & diagnosis',
    lede: 'Why a child with big tonsils obstructs only in some sleep, how the presentation differs from an adult, and why a pediatric AHI of 12 is severe disease.',
    src: 'CP3 · LAM',
    tldr: [
        'SDB runs from primary snoring (about 8%) through UARS to OSA (1 to 4%). OSA peaks at 2 to 6 years, when the Waldeyer ring is largest relative to the airway, and again in adolescence with adult habitus and weight.',
        'Large tonsils alone do not cause OSA: anatomic load must outweigh neuromotor compensation, which fails in REM sleep and in hypotonic children.',
        'Children rarely present sleepy (13 to 20%); they present with behavior problems, enuresis, odd sleeping positions and, in infants, failure to thrive.',
        'A pediatric apnea lasts two breaths, not 10 seconds. Box 3.2: AHI above 1 is abnormal; 1 to 4 mild, 5 to 10 moderate, over 10 severe; nadir below 92%.',
        'Pulse oximetry and nap studies help only when positive; home PSG is not recommended in children unless a laboratory is unavailable.',
    ],
    sections: [
        {
            id: 'osa-pathogenesis',
            ref: [
                'Pediatrics/Non-rapid eye movement and rapid eye movement sleep architecture dictate pharyngeal muscle tone',
                'Pediatrics/Critical closing pressure Pcrit stratifies upper airway collapsibility from snorers to severe obstructive sleep apnea',
            ],
            n: '1.1',
            title: 'The spectrum, the two peaks and the balance',
            blocks: [
                {
                    t: 'kv',
                    rows: [
                        ['Primary snoring', 'Snoring without apnea, arousals or gas-exchange abnormality; about 8% of children. [[src|CP3]]'],
                        ['UARS', 'Rising inspiratory effort ending in arousal, without classic apneas or hypopneas; esophageal pressure −10 to −20 cm H₂O. [[src|CP3]]'],
                        ['Obstructive hypoventilation', 'Sustained partial obstruction with raised end-tidal CO₂. [[src|CP3]]'],
                        ['OSA', 'Recurrent complete or partial obstruction with disrupted ventilation and sleep; 1 to 4% of children. [[src|CP3]]'],
                    ],
                },
                { t: 'p', x: 'The Waldeyer ring (tonsils, adenoid, lingual tonsil) enlarges between 2 and 8 years and is **largest relative to the airway at 3 to 6 years**, which is the first prevalence peak. A second peak comes in **adolescence** with the adult body habitus and craniofacial structure. Boys are affected 50 to 100% more often, and Black children about 3.5 times more often. Weight matters more in older children; adenotonsillar size matters more in younger ones. [[src|CP3]]' },
                {
                    t: 'call',
                    k: 'mech',
                    label: 'Load against compensation',
                    blocks: [
                        { t: 'p', x: '**Large tonsils and adenoids alone do not cause SDB.** The current view is an underlying abnormality of upper airway motor control or tone that, combined with enlarged lymphoid tissue, produces dynamic obstruction during sleep. Events cluster in **REM sleep**, when pharyngeal tone is lowest, so symptoms can be absent for much of the night. [[src|CP3]]' },
                    ],
                },
                {
                    t: 'figure',
                    src: 'images/oksat/pediatric-osa/lymphoid-age-balance.svg',
                    alt: 'Schematic curves of Waldeyer ring size and OSA prevalence by age with peaks at 2 to 6 years and adolescence, above a balance of anatomic load against neuromotor compensation that tips in REM sleep.',
                    label: 'Figure 1.1',
                    cap: 'Two peaks, one balance. Schematic; ages and mechanism from Cummings Pediatric Ch. 3.',
                },
                { t: 'check', id: 'c1', q: 'Why does a child with 3+ tonsils sometimes have a normal sleep study, while a child with 2+ tonsils has severe OSA?', a: 'OSA needs anatomic load to outweigh neuromotor compensation. Tonsil size is only the load; airway tone varies between children and falls in REM sleep, so size correlates poorly with AHI.' },
                { t: 'check', id: 'c2', q: 'Name the two age peaks of pediatric OSA and the driver of each.', a: '2 to 6 years: lymphoid tissue largest relative to the airway (3 to 6 years). Adolescence: adult body habitus, craniofacial structure and weight.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatric-osa:q1', 'pediatric-osa:q4', 'pediatric-osa:q5'] },
            ],
            drill: [{ m: 'pediatric-osa', c: ['sdb-spectrum', 'epidemiology', 'pathophysiology', 'sleep-stage'] }],
        },
        {
            id: 'osa-presentation',
            ref: [
                'Pediatrics/Adenotonsillectomy is the first-line surgical treatment for pediatric obstructive sleep apnea',
            ],
            n: '1.2',
            title: 'Presentation, sequelae and the high-risk child',
            blocks: [
                {
                    t: 'cards',
                    cols: 2,
                    items: [
                        {
                            h: 'Child',
                            tone: 'early',
                            blocks: [
                                { t: 'ul', items: ['Snoring is nearly universal; OSA without snoring is extremely unusual', 'Paradoxic rib cage motion, neck hyperextension, unusual sleep positions, enuresis, diaphoresis', 'Daytime sleepiness in only **13 to 20%**', 'Behavior and neurocognitive problems in **8.5 to 63%**', 'Failure to thrive in about 10% of children, **42 to 56% of infants**', 'Source: [[src|CP3]]'] },
                            ],
                        },
                        {
                            h: 'Adult',
                            tone: 'late',
                            blocks: [
                                { t: 'ul', items: ['Daytime sleepiness is extremely common', 'Obesity and craniofacial anatomy dominate, not lymphoid tissue', 'Screened with questionnaires (Epworth over 10), which never diagnose on their own', 'Source: [[src|LAM]] [[src|CP3]]'] },
                            ],
                        },
                    ],
                },
                { t: 'p', x: 'Cardiovascular effects (diastolic hypertension, ventricular changes, cor pulmonale) are mostly subclinical and improve after T&A. **Routine echocardiography is not indicated, even in severe OSA**; obtain one only for congenital heart disease or signs of heart failure. [[src|CP3]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Down syndrome: parents do not report it',
                    blocks: [
                        { t: 'p', x: 'OSA in **57%** of children with Down syndrome, and 77% of their parents reported no sleep problem. The AAP recommends **PSG for every child with Down syndrome by age 4**, symptoms or not. Midface hypoplasia, macroglossia, narrow nasopharynx, short palate, hypotonia and obesity explain why OSA persists after T&A in up to 80%. [[src|CP3]]' },
                    ],
                },
                { t: 'p', x: 'Other high-risk groups: craniofacial syndromes (Pierre Robin, syndromic craniosynostosis), achondroplasia (foramen magnum stenosis), mucopolysaccharidoses (even tracheotomy may not secure the airway), Prader-Willi (PSG when growth hormone starts), neuromuscular disease and cerebral palsy, and sickle cell disease. [[src|CP3]]' },
                { t: 'check', id: 'c1', q: 'Which daytime feature is common in adult OSA but present in only about a sixth of children, and what replaces it in children?', a: 'Excessive daytime sleepiness (13 to 20% of children). Children show behavior and neurocognitive problems instead: hyperactivity, attention problems, aggression, poor school performance.' },
                { t: 'check', id: 'c2', q: 'A healthy 5-year-old has an AHI of 22. Does the child need an echocardiogram before T&A?', a: 'No. Routine echo has not yielded useful findings or predicted complications even in severe OSA. Obtain one for congenital heart disease or signs of heart failure.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatric-osa:q10', 'pediatric-osa:q12', 'pediatric-osa:q14', 'ta-tubes:q23'] },
            ],
            drill: [{ m: 'pediatric-osa', c: ['symptoms', 'sequelae', 'down-syndrome', 'other-syndromes', 'craniofacial'] }],
        },
        {
            id: 'osa-psg-reading',
            ref: [
                'Pediatrics/Pediatric polysomnography criteria define obstructive sleep apnea with an obstructive apnea-hypopnea index exceeding one',
                'Pediatrics/Polysomnographic event criteria differentiate obstructive, central, and mixed apneas through airflow sensors and thoracoabdominal effort monitoring',
                'Pediatrics/Adult polysomnography criteria define obstructive sleep apnea severity by apnea-hypopnea index thresholds of five, fifteen, and thirty',
            ],
            n: '1.3',
            title: 'Reading a pediatric polysomnogram',
            blocks: [
                { t: 'p', x: 'An obstructive apnea is cessation of airflow with continued effort. In adults it must last **at least 10 seconds**; in children, because they breathe faster, it lasts **two times the typical breath interval**. Normal children have an apnea index of 0.1 ± 0.5 per hour, so more than one per hour is abnormal. [[src|CP3]]' },
                {
                    t: 'table',
                    head: ['Box 3.2 value', 'Abnormal in a child'],
                    rows: [
                        ['Obstructive apnea index', 'over 1 per hour [[src|CP3]]'],
                        ['AHI', 'over 1 per hour: 1 to 4 mild, 5 to 10 moderate, over 10 severe [[src|CP3]]'],
                        ['SpO₂ nadir', 'below 92% [[src|CP3]]'],
                        ['Hypoventilation', 'peak EtCO₂ over 53 mm Hg, or over 50 mm Hg for more than 10% of sleep [[src|CP3]]'],
                        ['UARS', 'esophageal pressure −10 to −20 cm H₂O [[src|CP3]]'],
                    ],
                },
                {
                    t: 'figure',
                    src: 'images/oksat/pediatric-osa/psg-thresholds.svg',
                    alt: 'Two AHI rulers, child and adult, with severity bands, admission markers at AHI 10 and 24, an AHI of 12 marked severe in a child and mild in an adult, and airflow traces showing a two-breath pediatric apnea against a 10-second adult apnea.',
                    label: 'Figure 1.2',
                    cap: 'Same number, different disease. Schematic; Cummings Pediatric Ch. 3 Box 3.2, AASM adult bands, AAO-HNS 2019 and AAP admission thresholds.',
                },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'Hypoventilation time: the CP3 text says EtCO₂ of 50 mm Hg or more for **8 to 10%** of sleep; Box 3.2 says **more than 10%**. The percentage is not tested. [[src|CP3]]' },
                    ],
                },
                { t: 'p', x: 'Screening has limits. History and exam alone predict a positive PSG with 30 to 81% accuracy, and only **20 to 30% of snoring children** have a positive PSG. **Pulse oximetry and nap studies help only when positive.** The PSQ (sensitivity 78%, specificity 72%) predicts neurobehavioral morbidity and its response to surgery as well as or better than PSG. **Home PSG is not recommended in children** unless a laboratory is unavailable. [[src|CP3]]' },
                {
                    t: 'call',
                    k: 'pearl',
                    label: 'Adult contrast',
                    blocks: [
                        { t: 'p', x: 'In an uncomplicated adult with high pretest probability, a home sleep apnea test is acceptable, but a negative or inconclusive one leads to in-laboratory PSG, never a repeat home test. Adult severity is AHI 5, 15 and 30. [[src|LAM]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'A 6-year-old has an AHI of 7 with a nadir of 89%. Classify it, and say how an adult with the same AHI would be classified.', a: 'Moderate pediatric OSA (5 to 10), with an abnormal nadir (below 92%). The same AHI is mild in an adult (5 to 14).' },
                { t: 'check', id: 'c2', q: 'Why is a pediatric apnea defined by breath count rather than seconds?', a: 'Children breathe faster, so a 10-second rule would miss events. An apnea lasting two typical breath intervals counts.' },
                { t: 'check', id: 'c3', q: 'A snoring 5-year-old has normal overnight oximetry. What does that tell you?', a: 'Little. Oximetry has low sensitivity; it helps only when positive in a child with high suspicion. It does not exclude OSA.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatric-osa:q25', 'pediatric-osa:q26', 'pediatric-osa:q23', 'ta-tubes:q21', 'ta-tubes:q24', 'pediatric-osa:q59'] },
            ],
            drill: [
                { m: 'pediatric-osa', c: ['psg-criteria', 'screening-tools', 'clinical-accuracy', 'tonsil-anatomy', 'adult-contrast'] },
            ],
        },
    ],
};
