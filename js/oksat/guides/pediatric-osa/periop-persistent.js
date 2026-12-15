/* =============================================================
   Perioperative safety and persistent OSA
   OKSAT · Interactive learning · pediatric-osa · chapter 3
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'periop-persistent',
    title: 'Perioperative safety and persistent OSA',
    kicker: '3 · Periop & persistent OSA',
    lede: 'Who stays overnight and why, the medication rules from the 2019 guideline, the complications specific to the obstructed child, and the level-by-level workup when OSA survives T&A.',
    src: 'CPG 2019 · CP3 · MK',
    tldr: [
        'Respiratory complications after T&A: 0 to 1.3% in all children vs 16 to 27% with OSA.',
        'Admit overnight (AAO-HNS 2019): age under 3, or AHI 10 or more, or nadir below 80%. AAP: AHI 24 or more, nadir below 80%, or peak EtCO₂ 60 or more.',
        'One intraoperative dose of IV dexamethasone; ibuprofen, acetaminophen or both; no perioperative antibiotics; no codeine under 12 (FDA also warns against it at 12 to 18 with obesity or OSA); avoid ketorolac (bleeding 4.4 to 18%).',
        'Postobstructive pulmonary edema after relief of chronic obstruction; hyponatremia from hypotonic fluids; neck pain over 2 weeks after adenoidectomy means C1 to C2 subluxation.',
        'Persistent OSA: repeat PSG, then DISE or cine MRI. Sites: adenoid regrowth, turbinates, lingual tonsil, macroglossia, glossoptosis, sleep-state laryngomalacia, lateral walls. Stage surgery in children.',
    ],
    sections: [
        {
            id: 'osa-admission',
            ref: [
                'Pediatrics/High-risk pediatric criteria mandate overnight inpatient admission following adenotonsillectomy',
                'Pediatrics/Postoperative airway management in sleep surgery requires continuous pulse oximetry and avoidance of oversedation',
            ],
            n: '3.1',
            title: 'Who stays overnight',
            blocks: [
                { t: 'p', x: 'Respiratory complications after T&A run **0 to 1.3%** in the general pediatric population but **16 to 27%** in children with OSA. Risk factors: age under 3, pulmonary hypertension or other cardiac disease, craniofacial syndromes, failure to thrive, hypotonia, acute airway obstruction, morbid obesity, and severe sleep study indices. Residual OSA is present on the first postoperative night in children with severe disease. [[src|CP3]]' },
                {
                    t: 'table',
                    head: ['Admit overnight if', 'AAO-HNS 2019', 'AAP'],
                    rows: [
                        ['Age', '**under 3** [[src|CPG 2019]]', 'not stated in CP3'],
                        ['AHI', '**10 or more** [[src|CPG 2019]]', '**24 or more** [[src|CP3]]'],
                        ['SpO₂ nadir', 'below 80% [[src|CPG 2019]]', 'below 80% [[src|CP3]]'],
                        ['CO₂', 'not listed', 'peak EtCO₂ 60 mm Hg or more [[src|CP3]]'],
                    ],
                },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'The two societies define "severe" differently. Keyed: **AAO-HNS 2019** (AHI 10 or more, nadir below 80%, or both, or age under 3). A healthy 5-year-old with AHI 12 is admitted under AAO-HNS but not under the AAP AHI cutoff. [[src|CPG 2019]] [[src|CP3]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'A healthy 23-month-old has AHI 6 and nadir 89%. Admit or discharge?', a: 'Admit overnight: age under 3 alone qualifies, whatever the AHI.' },
                { t: 'check', id: 'c3', q: 'Is Down syndrome by itself in the 2019 admission statement?', a: 'No. The statement names only age under 3 and severe OSA; Down syndrome is in the supporting text as a reason for a low threshold to observe.' },
                { t: 'p', x: 'The statement stops there. Its supporting text asks for a **low threshold** to observe children with cardiac complications of OSA, Down syndrome, neuromuscular disease, failure to thrive, craniofacial anomalies, or a current or recent respiratory infection; obese children (body mass index over the 95th percentile) without a preoperative PSG; and children unlikely to drink or to manage pain. Consider pediatric intensive care for AHI over 30, desaturation events, or a known difficult airway. Mild or moderate OSA does not rule out monitoring if the child obstructs or desaturates after surgery. [[src|CPG 2019]]' },
                { t: 'check', id: 'c2', q: 'Give both societies\' AHI thresholds for overnight admission.', a: 'AAO-HNS 2019: AHI 10 or more. AAP: AHI 24 or more. Both: nadir below 80%. AAP adds peak EtCO₂ 60 or more.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatric-osa:q40', 'pediatric-osa:q65', 'pediatric-osa:q70', 'ta-tubes:q31', 'ta-tubes:q51', 'ta-tubes:q29'] },
            ],
            drill: [{ m: 'pediatric-osa', c: ['admission'] }],
        },
        {
            id: 'osa-periop-meds',
            ref: [
                'Pediatrics/Post-tonsillectomy hemorrhage is classified into primary within twenty-four hours and secondary beyond twenty-four hours',
            ],
            n: '3.2',
            title: 'Medications and complications',
            blocks: [
                {
                    t: 'kv',
                    rows: [
                        ['Dexamethasone', 'A single intraoperative IV dose (strong recommendation); reduces vomiting and pain in the first 24 hours without raising bleeding in a randomized trial. [[src|CPG 2019]] [[src|CP3]]'],
                        ['Analgesia', 'Ibuprofen, acetaminophen or both. A Cochrane review found no added bleeding with NSAIDs, but **ketorolac** is avoided (hemorrhage 4.4 to 18%). [[src|CPG 2019]] [[src|CP3]]'],
                        ['Codeine', '**Never under 12** (AAO-HNS strong recommendation; FDA contraindication 2017). FDA also warns against it at 12 to 18 with obesity or OSA: CYP2D6 ultrarapid metabolizers accumulate morphine. [[src|CPG 2019]] [[src|CP3]]'],
                        ['Antibiotics', 'Not given or prescribed perioperatively; they reduce only fever. [[src|CPG 2019]] [[src|CP3]]'],
                        ['Fluids', 'Rehydrate with **isotonic** fluid; hypotonic fluid with ADH release causes potentially lethal hyponatremia. [[src|CP3]]'],
                    ],
                },
                {
                    t: 'call',
                    k: 'mech',
                    label: 'Complications that belong to the obstructed child',
                    blocks: [
                        { t: 'ul', items: ['**Postobstructive pulmonary edema** after relief of chronic obstruction: oxygen, PEEP or ventilation, fluid restriction, diuretics, possibly steroids. [[src|CP3]]', '**C1 to C2 subluxation** (Grisel) when neck pain lasts more than 2 weeks after adenoidectomy. [[src|CP3]]', '**Hemorrhage** 0.1 to 3%; secondary bleeding peaks on day 6 to 7 with eschar slough; a clot in the fossa must be removed; repeated bleeding raises pseudoaneurysm. [[src|CP3]]', '**Sickle cell disease**: hydrate and transfuse to hemoglobin 10 g/dL before surgery. [[src|CP3]]'] },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why is codeine dangerous after T&A, and in which age groups is it barred or warned against?', a: 'CYP2D6 ultrarapid metabolizers convert it to toxic morphine levels, worst in children with OSA. Never under 12; FDA warns against it at 12 to 18 with obesity or OSA.' },
                { t: 'check', id: 'c2', q: 'Which NSAID is avoided after tonsillectomy, and why?', a: 'Ketorolac: hemorrhage 4.4 to 18%. Ibuprofen does not raise bleeding.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatric-osa:q42', 'pediatric-osa:q43', 'pediatric-osa:q45', 'pediatric-osa:q46', 'pediatric-osa:q49', 'ta-tubes:q49'] },
            ],
            drill: [{ m: 'pediatric-osa', c: ['analgesia', 'periop-adjuncts', 'periop-complications', 'hemorrhage'] }],
        },
        {
            id: 'osa-persistent',
            ref: [
                'Pediatrics/Pediatric DISE identifies persistent multi-level airway collapse following adenotonsillectomy',
                'Pediatrics/Lingual tonsil hypertrophy causes persistent pediatric obstructive sleep apnea and base of tongue collapse',
                'Pediatrics/Tracheostomy provides immediate definitive relief for severe life-threatening refractory obstructive sleep apnea',
            ],
            n: '3.3',
            title: 'When OSA persists after T&A',
            blocks: [
                { t: 'p', x: 'Counsel before surgery that SDB may persist or recur. With persistent symptoms, **repeat the PSG** to confirm and grade it, then find the level: **DISE** (propofol, dexmedetomidine, or dexmedetomidine with ketamine; VOTE and other scores correlate with PSG) or **cine MRI**, which shows multiple sites. [[src|CPG 2019]] [[src|CP3]]' },
                {
                    t: 'figure',
                    src: 'images/oksat/pediatric-osa/persistent-osa-sites.svg',
                    alt: 'Schematic midsagittal child airway with eight numbered sites of persistent obstruction and a key giving the finding, the fix and the reported result for each.',
                    label: 'Figure 3.1',
                    cap: 'Find the level, then fix one at a time. Schematic; sites and outcomes from Cummings Pediatric Ch. 3.',
                },
                {
                    t: 'call',
                    k: 'pearl',
                    label: 'Stage it in children',
                    blocks: [
                        { t: 'p', x: 'Children with residual OSA often obstruct at several levels. Adults may have multilevel surgery at once; children should be **staged**, because multilevel surgery carries a higher risk of oropharyngeal scarring and stenosis, and widening one level often improves the others. [[src|CP3]]' },
                    ],
                },
                {
                    t: 'table',
                    head: ['Procedure', 'Reported result'],
                    rows: [
                        ['Supraglottoplasty (sleep-state laryngomalacia, over 2 years, 3.9%)', 'AHI falls; cure to AHI under 1 only 10.5 to 19% [[src|CP3]]'],
                        ['Lingual tonsillectomy', 'AHI under 1 in 17%, under 5 in 51%; worse if overweight [[src|CP3]]'],
                        ['Genioglossus advancement + tongue-base RFA', 'success 61% (AHI 14.1 to 6.4) [[src|CP3]]'],
                        ['Posterior midline glossectomy', 'success 59% [[src|CP3]]'],
                        ['Hypoglossal nerve stimulation', 'adolescents with Down syndrome: AHI fell 56 to 85% [[src|CP3]]'],
                        ['Mandibular distraction', '7 of 8 infants avoided tracheotomy; best if nonsyndromic and neurologically intact [[src|CP3]]'],
                        ['Tracheotomy', 'curative; if CPAP fails, RDI over 60, SpO₂ below 70%; most remain dependent at 24 months [[src|CP3]]'],
                    ],
                },
                { t: 'check', id: 'c1', q: 'Persistent snoring 3 months after T&A in a child with Down syndrome. What is the next step before DISE?', a: 'Repeat PSG to confirm and grade residual OSA.' },
                { t: 'check', id: 'c2', q: 'DISE shows obstruction at the nose, tongue base and supraglottis. Why not fix all three at once?', a: 'In children, multilevel surgery risks oropharyngeal scarring and stenosis, and improving one level often improves the others, so surgery is staged.' },
                { t: 'check', id: 'c3', q: 'List the sites of persistent obstruction after T&A.', a: 'Adenoid regrowth, inferior turbinate hypertrophy, lingual tonsil hypertrophy, macroglossia, glossoptosis, occult (sleep-state) laryngomalacia, lateral pharyngeal wall collapse.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatric-osa:q50', 'pediatric-osa:q51', 'pediatric-osa:q52', 'pediatric-osa:q53', 'pediatric-osa:q63', 'pediatric-osa:q69'] },
            ],
            drill: [{ m: 'pediatric-osa', c: ['persistent-workup', 'persistent-surgery', 'skeletal-surgery', 'obesity'] }],
        },
    ],
};
