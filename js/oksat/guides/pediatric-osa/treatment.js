/* =============================================================
   Who gets a sleep study, what CHAT showed, and treatment
   OKSAT · Interactive learning · pediatric-osa · chapter 2
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'treatment',
    title: 'Who gets a sleep study, what CHAT showed, and treatment',
    kicker: '2 · PSG indications & treatment',
    lede: 'The AAO-HNS vs AAP split on testing, the trial every examiner asks about, what "cure" means after T&A, medical therapy for mild disease, and intracapsular vs total tonsillectomy.',
    src: 'CPG 2019 · CHAT · CP3 · MK',
    tldr: [
        'AAO-HNS 2019: PSG before tonsillectomy if age under 2, obesity, Down syndrome, craniofacial, neuromuscular, sickle cell or mucopolysaccharidosis; advocate PSG when the need is uncertain or exam and history disagree. AAP and ATS: PSG for snoring children before T&A.',
        'Tonsillectomy is recommended for OSA documented by PSG (AAO-HNS 2019).',
        'CHAT (464 children, 5 to 9 years): PSG normalized in 79% after early T&A vs 46% with watchful waiting; attention and executive function (the primary outcome) did not differ; behavior, symptoms and quality of life improved.',
        '"Cure" after T&A swings with the cutoff: 66.3% (AHI under 1 to 5), 59.8% (AHI under 1), 27.2% (AHI under 1, multicenter). Residual OSA: age over 7, obesity, severe OSA, asthma.',
        'Mild OSA: intranasal steroid (budesonide normalized 54.1% with AHI 2 to 7) or montelukast; CPAP 86 to 100% efficacy with 60 to 80% adherence; oxygen alone is never the treatment.',
        'Intracapsular tonsillectomy: less pain and bleeding, equal AHI benefit, regrowth 3.8 to 6%, revision 0.4 to 1.39%, highest under age 2.',
    ],
    sections: [
        {
            id: 'osa-psg-indications',
            ref: [
                'Pediatrics/Pediatric polysomnography criteria define obstructive sleep apnea with an obstructive apnea-hypopnea index exceeding one',
            ],
            n: '2.1',
            title: 'Who needs a PSG before tonsillectomy',
            blocks: [
                { t: 'p', x: 'In the United States about **90% of children** have T&A for SDB without a preoperative PSG. Because only 20 to 30% of snoring children have a positive study, the ATS (1996) and AAP (2012) recommend PSG before T&A to separate primary snoring from OSA. The AAO-HNS reserves it for selected children. [[src|CP3]]' },
                {
                    t: 'table',
                    head: ['AAO-HNS 2019', 'Children'],
                    rows: [
                        ['Refer for PSG before tonsillectomy', '**age under 2**, obesity, Down syndrome, craniofacial abnormality, neuromuscular disorder, sickle cell disease, mucopolysaccharidosis [[src|CPG 2019]]'],
                        ['Advocate PSG', 'none of those, but the need for surgery is uncertain, or exam and reported severity disagree [[src|CPG 2019]]'],
                        ['Recommend tonsillectomy', 'OSA documented by overnight PSG [[src|CPG 2019]]'],
                        ['PSG after surgery', 'persistent symptoms; before CPAP or BiPAP [[src|CP3]]'],
                    ],
                },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'CP3 cites the 2011 AAO-HNS list, which has **no age criterion**. The 2019 update added **age under 2**. Keyed to 2019. [[src|CP3]] [[src|CPG 2019]]' },
                    ],
                },
                {
                    t: 'figure',
                    src: 'images/oksat/pediatric-osa/psg-admission-pathway.svg',
                    alt: 'Flow from a snoring child through two forks for preoperative PSG and a third fork for overnight admission, with AAP contrasts and four worked examples.',
                    label: 'Figure 2.1',
                    cap: 'Three forks that get tested. Schematic pathway keyed to the AAO-HNS 2019 guideline; AAP and ATS contrasts from Cummings Pediatric Ch. 3.',
                },
                { t: 'check', id: 'c1', q: 'Name the conditions for which AAO-HNS 2019 says to refer a child for PSG before tonsillectomy.', a: 'Age under 2, obesity, Down syndrome, craniofacial abnormalities, neuromuscular disorders, sickle cell disease, mucopolysaccharidoses.' },
                { t: 'check', id: 'c2', q: 'A healthy 6-year-old has classic witnessed apneas but 1+ tonsils. What next?', a: 'PSG. Exam and reported severity disagree, so AAO-HNS advocates a study before deciding on surgery.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatric-osa:q28', 'pediatric-osa:q29', 'pediatric-osa:q64'] },
            ],
            drill: [{ m: 'pediatric-osa', c: ['psg-indications'] }],
        },
        {
            id: 'osa-chat-cure',
            ref: [
                'Pediatrics/Adenotonsillectomy is the first-line surgical treatment for pediatric obstructive sleep apnea',
                'Pediatrics/Nasal steroid sprays and montelukast provide medical therapy for mild pediatric sleep-disordered breathing',
                'Pediatrics/Rapid maxillary expansion widens the hard palate and nasal floor to improve pediatric nasal breathing and OSA',
            ],
            n: '2.2',
            title: 'CHAT, the meaning of cure, and medical therapy',
            blocks: [
                { t: 'p', x: 'CHAT randomized **464 children aged 5 to 9** with OSA **without prolonged desaturation** to early T&A or watchful waiting and reassessed them at 7 months. PSG normalized in **79% vs 46%**. The primary outcome, attention and executive function on NEPSY, **did not differ** (7.1 vs 5.1 points, P = 0.16). Behavior, quality of life, symptoms and PSG improved more with surgery. [[src|CHAT]]' },
                { t: 'p', x: 'Normalization after surgery was less frequent in **Black children, obese children and those with baseline AHI above the median**. [[src|CP3]]' },
                {
                    t: 'figure',
                    src: 'images/oksat/pediatric-osa/chat-and-cure.svg',
                    alt: 'Bar chart of CHAT PSG normalization, 79 percent after early adenotonsillectomy and 46 percent with watchful waiting, beside outcome markers and bars for cure rates by AHI cutoff: 66.3, 59.8, 27.2 and 79 percent.',
                    label: 'Figure 2.2',
                    cap: 'Surgery fixes the sleep study, not the test score. Schematic summary with bars drawn to scale; CHAT (NEJM 2013) and Cummings Pediatric Ch. 3.',
                },
                {
                    t: 'call',
                    k: 'mech',
                    label: 'Why cure rates range from 25 to 100%',
                    blocks: [
                        { t: 'p', x: 'Each series picks its own cutoff. Friedman 2009 (23 studies, 1079 children): **66.3%** with study-defined cure (AHI under 1 to 5) and **59.8%** with AHI under 1. Bhattacharjee (578 children): only **27.2%** reached AHI under 1. Predictors of residual SDB: **age over 7, obesity, severe OSA, chronic asthma**. Persistent OSA is 33 to 76% in obese vs 15 to 37% in nonobese children. [[src|CP3]]' },
                    ],
                },
                {
                    t: 'table',
                    head: ['Nonsurgical option', 'Fits', 'Number to know'],
                    rows: [
                        ['Watchful waiting', 'mild OSA, healthy child', '46% normalized in CHAT [[src|CHAT]]'],
                        ['Intranasal steroid', 'mild OSA (budesonide trial: AHI 2 to 7)', 'normalized 54.1%; sustained 8 weeks off therapy [[src|CP3]]'],
                        ['Montelukast', 'AHI 2 to 30 (16-week trial); residual mild OSA after T&A', 'AHI fell vs placebo [[src|CP3]]'],
                        ['CPAP or BiPAP', 'craniofacial, neuromuscular, obese; T&A ineffective or not indicated; persistent OSA', '86 to 100% efficacy, 60 to 80% adherence [[src|CP3]]'],
                        ['Rapid maxillary expansion', 'narrow maxillary arch; persistent OSA after T&A', 'short-term cure (AHI under 1) 25.6% [[src|CP3]]'],
                        ['Supplemental oxygen', 'bridge only, with EtCO₂ monitoring', 'never sole or long-term treatment [[src|CP3]]'],
                    ],
                },
                { t: 'check', id: 'c1', q: 'What did CHAT show for its primary outcome, and what did surgery improve?', a: 'No difference in attention and executive function (NEPSY). Surgery improved PSG (79% vs 46% normalized), behavior, quality of life and symptoms.' },
                { t: 'check', id: 'c2', q: 'A parent asks whether T&A will cure their child. Which four features predict residual OSA?', a: 'Age over 7, obesity, severe OSA, chronic asthma.' },
                { t: 'check', id: 'c3', q: 'Why must a child with severe OSA on oxygen alone have end-tidal CO₂ monitored?', a: 'Oxygen can worsen alveolar hypoventilation; it is not a sole or long-term treatment.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatric-osa:q31', 'pediatric-osa:q32', 'pediatric-osa:q34', 'pediatric-osa:q35', 'ta-tubes:q22', 'ta-tubes:q54'] },
            ],
            drill: [{ m: 'pediatric-osa', c: ['natural-history', 'chat-trial', 'ta-outcomes', 'medical-therapy'] }],
        },
        {
            id: 'osa-tonsil-technique',
            ref: [
                'Pediatrics/Extracapsular total tonsillectomy and intracapsular subtotal tonsillotomy differ in postoperative hemorrhage and recovery',
            ],
            n: '2.3',
            title: 'Intracapsular vs total tonsillectomy',
            blocks: [
                { t: 'p', x: 'Intracapsular tonsillectomy removes the bulk of the tonsil and leaves the capsule as a **biologic dressing** over the constrictors. Compared with total tonsillectomy it gives less pain (especially days 5 to 6), less postoperative bleeding (often a third of the 2 to 4% after total), a quicker return to diet, and **equal improvement in AHI and OSA-18**. [[src|MK]] [[src|CP3]]' },
                {
                    t: 'cards',
                    cols: 2,
                    items: [
                        {
                            h: 'Regrowth',
                            blocks: [
                                { t: 'p', x: 'Regrowth **3.8 to 6%**; revision only **0.4 to 1.39%**. CP3: 6% regrowth, 0.1% completion tonsillectomy at a mean 6 months. [[src|MK]] [[src|CP3]]' },
                            ],
                        },
                        {
                            h: 'Who regrows',
                            blocks: [
                                { t: 'p', x: 'Revision is most likely after surgery **under age 2** (up to 18 times), with **GERD**, or with severe OSA and comorbidities. Counsel families of children under 4 about a 1 to 2% regrowth risk. [[src|MK]]' },
                            ],
                        },
                    ],
                },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'The Tubes & Tonsils module once quoted 5 to 15% revision; it now keys to the local faculty figures above. Test the direction (less pain and bleeding, some regrowth, rare revision), not a decimal. [[src|MK]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'State the trade-off of intracapsular tonsillectomy in one sentence, with the numbers.', a: 'Less pain and bleeding with equal OSA benefit, at the cost of regrowth in about 4 to 6% and revision in about 1% or less, highest under age 2.' },
                { t: 'check', id: 'c2', q: 'Which children are most likely to need revision after intracapsular tonsillectomy?', a: 'Those operated on under age 2 (up to 18 times the risk), those with GERD, and those with severe OSA or comorbidities.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatric-osa:q39', 'ta-tubes:q34', 'ta-tubes:q37', 'ta-tubes:q32', 'ta-tubes:q28'] },
            ],
            drill: [{ m: 'pediatric-osa', c: ['ta-technique'] }],
        },
    ],
};
