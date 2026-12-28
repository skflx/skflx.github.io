/* =============================================================
   Detect: screening and diagnosis
   Quiz · Interactive learning · congenital-hearing-loss · chapter 1
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'detect',
    title: 'Detect: screening and diagnosis',
    kicker: '1 · Detect',
    lede: 'The 1-3-6 timeline, the two screening tools and what each misses, the child who passes and still loses hearing, and the workup order once a loss is confirmed.',
    src: 'CP12 · CR6 · JCIH19',
    tldr: [
        'Screen by 1 month, diagnose by 3, intervene by 6; risk-factor screening alone finds at most half.',
        'OAE misses auditory neuropathy, so any NICU stay over 5 days gets AABR.',
        'About 22–30% of children with permanent hearing loss had passed the screen; a risk indicator means diagnostic audiology by 9 months, or within 3 months of CMV, ECMO or meningitis.',
        'Effusion after a failed screen does not rule out SNHL underneath (11% in one small study).',
        'Workup: CMV first, then bilateral to genetics and unilateral to MRI.',
    ],
    sections: [
        {
            id: 'chl-screening',
            ref: ['Pediatrics/Newborn hearing screening follows the one-three-six EHDI timeline with early CMV testing'],
            n: '1.1',
            title: '1-3-6 and the two screens',
            blocks: [
                { t: 'p', x: 'Neonatal hearing loss affects 1 to 3 per 1000 births, about double in the NICU; screening only infants with risk factors finds at most half of it. [[src|CP12 p. 164]]' },
                { t: 'p', x: 'The benchmark is **1-3-6**: screen by 1 month, diagnostic evaluation by 3 months, intervention by 6 months. JCIH 2019 keeps it and asks states that already meet it to aim for **1-2-3**. [[src|CP12 pp. 164–165]] [[src|JCIH19]]' },
                {
                    t: 'table',
                    head: ['', 'OAE', 'AABR'],
                    rows: [
                        ['Tests', 'outer hair cells; needs a normal middle ear', 'the pathway to the brainstem (click 30–45 dB HL) [[src|CP12 p. 165]]'],
                        ['Misses', 'auditory neuropathy', 'some mild loss [[src|CP12 p. 165]]'],
                        ['Referral rate', '5.8% in one study; range 5.8–33%', '0.8% in the same study (two-step 1.6%); range 0.8–4% [[src|CP12 p. 165, Table 12.1]]'],
                        ['Use', 'well babies', 'any NICU stay over 5 days [[src|CP12 p. 166]]'],
                    ],
                },
                {
                    t: 'call',
                    k: 'mech',
                    label: 'Why the NICU gets AABR',
                    blocks: [
                        { t: 'p', x: 'In ANSD the outer hair cells work, so emissions are present, but the signal fails at the inner hair cell synapse or the nerve. An OAE screen passes these babies; only an ABR-based screen catches them. [[src|CP12 p. 173]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why does a NICU graduate need AABR rather than OAE?', a: 'OAE misses auditory neuropathy, which is commoner after a NICU stay; AABR tests through the nerve.' },
                { t: 'check', id: 'c2', q: 'State 1-3-6, and JCIH 2019\'s stretch goal.', a: 'Screen by 1 month, diagnose by 3, intervene by 6; states meeting it should aim for 1-2-3.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q23', 'pediatrics:q41'] },
            ],
            drill: [{ m: 'pediatrics', c: ['screening'] }],
        },
        {
            id: 'chl-surveillance',
            ref: ['Pediatrics/Newborn hearing screening follows the one-three-six EHDI timeline with early CMV testing'],
            n: '1.2',
            title: 'Passed, then lost',
            blocks: [
                { t: 'p', x: 'About **22 to 30%** of children found to have permanent hearing loss had passed the newborn screen: equipment, technique, mild loss, and delayed onset. [[src|CP12 p. 166]] [[src|JOH05]] [[src|WEI06]] Failing OAE and then passing AABR is not a clean pass either: hearing loss followed in 22 of 90 such infants at one hospital, and in about 2% in a larger US study. [[src|LEV15]] [[src|JOH05]]' },
                { t: 'p', x: 'Children with a risk indicator get diagnostic audiology whatever the screen showed, timed by the risk: **by 9 months** for family history, NICU over 5 days, craniofacial anomalies and syndromes; **no later than 3 months after the event** for in utero CMV, ECMO and meningitis. Older sources, Cummings included, give one check at 24 to 30 months (the 2007 rule). [[src|JCIH19]] [[src|CP12 p. 166]]' },
                { t: 'p', x: 'Risk indicators (2019): family history, NICU over 5 days, ECMO, aminoglycosides over 5 days, exchange transfusion for hyperbilirubinemia, hypoxic-ischemic encephalopathy, in utero infection, craniofacial anomalies, syndromes, culture-positive postnatal infection, temporal bone fracture and chemotherapy. **Caregiver concern means immediate referral.** The 2007 list in Cummings also has ventilation and loop diuretics. [[src|JCIH19]] [[src|CP12 p. 166]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'The effusion trap',
                    blocks: [
                        { t: 'p', x: 'Middle ear effusion is present in **55 to 65%** of infants who fail the screen, but some still have SNHL underneath: **11%** in one study of 76 referred infants, none of 64 in another. Do the diagnostic ABR with bone conduction; do not blame the fluid. The Cummings authors allow about 3 months for the fluid to clear, then place tubes. [[src|CP12 p. 169]] [[src|BOO05]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'A baby with a family history of childhood deafness passed the screen. What follow-up?', a: 'Diagnostic audiology by 9 months regardless of the pass (JCIH 2019); older sources say 24–30 months.' },
                { t: 'check', id: 'c2', q: 'A referred infant has bilateral effusion. Does that explain the referral?', a: 'Not by itself: some of these infants have SNHL under the fluid (11% in one small study); test with bone conduction.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q42', 'pediatrics:q10'] },
            ],
            drill: [{ m: 'pediatrics', c: ['surveillance'] }],
        },
        {
            id: 'chl-diagnostic-audiology',
            ref: ['Otology/Otoacoustic emissions evaluate outer hair cell integrity and differentiate cochlear from auditory neuropathy spectrum disorder'],
            n: '1.3',
            title: 'Confirming the loss',
            blocks: [
                { t: 'p', x: 'Under 6 months the diagnostic standard is **frequency-specific tone-burst ABR with air and bone conduction**, usually in natural sleep; ASSR complements it but does not replace it. [[src|CP12 p. 167]]' },
                {
                    t: 'table',
                    head: ['Developmental age', 'Test'],
                    rows: [
                        ['Under about 5–6 months', 'tone-burst ABR, OAE, tympanometry (1000-Hz probe) [[src|CP12 p. 167]]'],
                        ['6 months to 2 years', 'visual reinforcement audiometry [[src|CP12 pp. 167–168]]'],
                        ['2 to 5 years', 'conditioned play audiometry [[src|CP12 pp. 167–168]]'],
                        ['Over about 5 years', 'conventional audiometry [[src|CP12 pp. 167–168]]'],
                    ],
                },
                { t: 'p', x: '**ANSD**: OAEs present, ABR absent or abnormal. Causes include OTOF, ototoxic drugs and cochlear nerve hypoplasia. Hearing aids only if behavioral responses are poor, at conservative gain; some children move to CI, and about 1 in 5 recover thresholds in one series. [[src|CP12 p. 173]] [[src|CR6 p. 117]]' },
                {
                    t: 'figure',
                    src: 'images/quiz/congenital-hearing-loss/test-sites.svg',
                    alt: 'Pathway from middle ear to outer hair cells, inner hair cells, synapse, cochlear nerve and brainstem, with OAE covering only the first two and ABR the whole path; an auditory neuropathy panel shows a present emission beside an ABR with no neural waves, and OTOF, GJB2 and cochlear nerve deficiency are placed on the path.',
                    cap: 'Where each test listens. Original schematic for this guide. [[src|CP12]] [[src|CP17]] [[src|K10]]',
                },
                { t: 'check', id: 'c1', q: 'Which behavioral test fits a 9-month-old, and which a 3-year-old?', a: 'VRA at 9 months; conditioned play audiometry at 3 years.' },
                { t: 'check', id: 'c2', q: 'Present OAEs, absent ABR. Why not fit hearing aids to the ABR?', a: 'In ANSD the ABR does not estimate thresholds; aid conservatively by behavioral response, and consider CI if no progress.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q24', 'pediatrics:q8', 'pediatrics:q45'] },
            ],
            drill: [{ m: 'pediatrics', c: ['diagnostic-audiology'] }],
        },
        {
            id: 'chl-etiologic-workup',
            ref: [
                'Pediatrics/Connexin 26 mutations in GJB2 and congenital CMV infection are leading causes of non-syndromic pediatric sensorineural hearing loss',
                'Otology/Inner ear malformations are classified by Jackler and Sennaroglu based on embryonic arrest timing and cochleovestibular architecture',
            ],
            n: '1.4',
            title: 'CMV first, then genes or images',
            blocks: [
                { t: 'p', x: 'For idiopathic SNHL, test **CMV first** whatever the laterality. If it is negative, **bilateral** loss goes to genetic testing and **unilateral or asymmetric** loss to imaging. A CMV-first approach found CMV-related loss in 30% of 83 children and was the cheapest per diagnosis except in ANSD. [[src|CP12 pp. 168–169]]' },
                { t: 'p', x: 'About half of congenital loss is genetic, 70% of that nonsyndromic. Imaging finds an inner ear abnormality in 27 to 39%: EVA commonest overall, a hypoplastic cochlear nerve commonest in unilateral loss. [[src|CP12 p. 172]]' },
                {
                    t: 'call',
                    k: 'pearl',
                    label: 'MRI is now first',
                    blocks: [
                        { t: 'p', x: 'MRI shows the cochlear nerve and avoids radiation; CT misses about 57% of inner ear soft tissue abnormalities, and 26% of unilateral SNHL has a hypoplastic nerve. Usually one study, not both. [[src|CP12 pp. 172–173]] [[src|CR6 p. 117]] Another chapter of the same book notes that many centers still start with CT. [[src|CP13 p. 193]]' },
                    ],
                },
                {
                    t: 'figure',
                    src: 'images/quiz/congenital-hearing-loss/screen-to-workup.svg',
                    alt: 'Flow schematic: screen by 1 month (AABR for NICU over 5 days), diagnostic ABR by 3 months, intervention by 6 months; CMV first, then bilateral loss to genetics and unilateral loss to MRI.',
                    cap: 'From screen to cause. Original schematic for this guide, after Cummings Fig 12.1 and the 2019 joint committee statement. [[src|CP12]] [[src|JCIH19]]',
                },
                { t: 'check', id: 'c1', q: 'CMV is negative. A child has bilateral profound loss; another has unilateral loss. Next test for each?', a: 'Bilateral: genetic testing (GJB2, alone or in a panel). Unilateral: MRI.' },
                { t: 'check', id: 'c2', q: 'What is the commonest imaging finding in unilateral SNHL?', a: 'A hypoplastic cochlear nerve (EVA is commonest overall).' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q43', 'pediatrics:q35', 'pediatrics:q44'] },
            ],
            drill: [{ m: 'pediatrics', c: ['etiologic-workup'] }],
        },
    ],
};
