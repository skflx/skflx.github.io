/* =============================================================
   Congenital CMV
   OKSAT · Interactive learning · congenital-hearing-loss · chapter 2
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   Faculty source: Miller and Kim notes [MK], keyed first.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'cmv',
    title: 'Congenital CMV',
    kicker: '2 · Congenital CMV',
    lede: 'Dr. Kim\'s topic: the commonest congenital infection, why it hides behind a passed screen, the 21-day window, who gets valganciclovir, and how Oregon is moving to screen for it.',
    src: 'MK · CP12',
    tldr: [
        'About 1 in 200 births; only 10–15% symptomatic; hearing loss in up to 75% of symptomatic and 10–15% of asymptomatic infants.',
        'Over 40% pass the newborn screen; loss can start late and progress.',
        'Saliva PCR (at least 90 minutes after a feed), confirmed by urine, within 21 days.',
        'Symptomatic: valganciclovir for 6 months, started within the first month; watch neutrophils. Isolated SNHL: not routinely treated.',
        'Hearing checks every 3–6 months in year 1, every 6 months to age 3, yearly to age 6. Oregon House Bill 2685: test within 14 days.',
    ],
    sections: [
        {
            id: 'chl-cmv-burden',
            ref: ['Pediatrics/Congenital cytomegalovirus infection is the most common non-genetic cause of pediatric sensorineural hearing loss'],
            n: '2.1',
            title: 'Burden and course',
            blocks: [
                { t: 'p', x: 'Congenital CMV is the commonest congenital infection and the leading non-genetic cause of childhood hearing loss: about **1 in 200** US births (0.5 to 1.7% of newborns). Only **10 to 15%** are symptomatic at birth. [[src|MK]] [[src|CP12 p. 169]]' },
                {
                    t: 'table',
                    head: ['', 'Symptomatic (10–15%)', 'Asymptomatic (85–90%)'],
                    rows: [
                        ['Hearing loss', 'up to 75% [[src|CP12 p. 169]]', '10–15% [[src|CP12 p. 169]]'],
                        ['Clues', 'petechiae or blueberry muffin rash, hepatosplenomegaly, microcephaly, periventricular calcifications [[src|MK]]', 'none; often passes the screen [[src|MK]]'],
                    ],
                },
                {
                    t: 'call',
                    k: 'mech',
                    label: 'Why the screen misses it',
                    blocks: [
                        { t: 'p', x: 'The virus targets the **stria vascularis** and the loss follows inflammation, so it can begin after birth. Over **40%** of infected infants pass the newborn screen, and more than half of those with loss at birth progress. [[src|MK]] [[src|CP12 p. 169]]' },
                    ],
                },
                { t: 'p', x: 'Imaging in symptomatic infants: periventricular calcifications, polymicrogyria and other cortical malformation, white matter signal change and cysts. [[src|CP12 p. 173]] [[src|CP13 p. 194]]' },
                { t: 'check', id: 'c1', q: 'Why does most cCMV hearing loss arise in babies who looked well at birth?', a: 'Asymptomatic infants outnumber symptomatic ones about 9 to 1, and 10–15% of them lose hearing, often after the screen.' },
                { t: 'check', id: 'c2', q: 'A cCMV infant passed the screen. Is she safe?', a: 'No: over 40% pass, and loss can be delayed and progressive; she needs scheduled audiology.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q16', 'pediatrics:q46', 'pediatrics:q19'] },
            ],
            drill: [{ m: 'pediatrics', c: ['cmv-burden'] }],
        },
        {
            id: 'chl-cmv-diagnosis',
            ref: ['Pediatrics/Congenital cytomegalovirus infection is the most common non-genetic cause of pediatric sensorineural hearing loss'],
            n: '2.2',
            title: 'The 21-day window',
            blocks: [
                { t: 'p', x: 'Only a specimen from the first **21 days** proves the infection is congenital; after that it may have come from breast milk or contact. [[src|MK]] [[src|CP12 p. 169]]' },
                {
                    t: 'steps',
                    items: [
                        '**Saliva PCR** first, collected at least **90 minutes after breastfeeding** (milk virus gives false positives). [[src|MK]] [[src|CP12 p. 169]]',
                        '**Urine PCR** to confirm a positive saliva. [[src|MK]] [[src|CP12 p. 169]]',
                        'Missed the window? The stored **dried blood spot**: sensitivity only 34%, specificity 99.9%, so a positive is diagnostic and a negative does not exclude. Oregon keeps it 1 year; retrieval needs parental release. [[src|CP12 p. 169]] [[src|MK]]',
                    ],
                },
                {
                    t: 'figure',
                    src: 'images/oksat/congenital-hearing-loss/cmv-clock.svg',
                    alt: 'Timeline schematic from birth to 6 years: testing window to 21 days, Oregon target 14 days, valganciclovir started within the first month for 6 months, and hearing checks to age 6.',
                    cap: 'The congenital CMV clock. Original schematic for this guide, from Dr. Kim\'s notes and Cummings Ch 12. [[src|MK]] [[src|CP12]]',
                },
                { t: 'check', id: 'c1', q: 'Positive saliva PCR on day 5 in a breastfed infant. Next step?', a: 'Confirm with urine PCR; saliva can be contaminated by milk.' },
                { t: 'check', id: 'c2', q: 'A 3-month-old is newly found to have SNHL. How can cCMV still be shown?', a: 'Dried blood spot PCR: a positive proves it; a negative (34% sensitivity) does not exclude it.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q17', 'pediatrics:q47'] },
            ],
            drill: [{ m: 'pediatrics', c: ['cmv-diagnosis'] }],
        },
        {
            id: 'chl-cmv-treatment',
            ref: ['Pediatrics/Congenital cytomegalovirus infection is the most common non-genetic cause of pediatric sensorineural hearing loss'],
            n: '2.3',
            title: 'Who gets valganciclovir',
            blocks: [
                { t: 'p', x: 'After a positive test: CBC with differential, CMP, ophthalmology within 2 weeks, head ultrasound (MRI if abnormal or CNS signs), a **diagnostic ABR whatever the screen showed**, and early intervention. These results sort the infant into symptomatic or not. [[src|CP12 pp. 172–173]]' },
                { t: 'p', x: '**Symptomatic** infants: valganciclovir (oral prodrug of ganciclovir) for **6 months**, started **within the first month**, gave better hearing and neurodevelopment than 6 weeks (Kimberlin 2015). The older trial of 6 weeks of IV ganciclovir in infants with CNS disease found no hearing deterioration at 6 months versus 41% untreated. The main toxicity is **neutropenia**. [[src|CP12 p. 171]] [[src|MK]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'Isolated SNHL or mild disease: Cummings says consensus statements do **not** recommend treatment pending a trial. Practice is shifting and some centers treat; ask Dr. Kim. An owner note gives a 6-week start window; Dr. Kim\'s notes and Cummings say the first month, which is keyed. [[src|CP12 p. 171]] [[src|MK]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Dose length and start deadline for valganciclovir in symptomatic cCMV?', a: '6 months, started within the first month of life.' },
                { t: 'check', id: 'c2', q: 'What lab do you follow on treatment, and why?', a: 'CBC with differential: neutropenia is the main toxicity.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q18', 'pediatrics:q48', 'pediatrics:q49'] },
            ],
            drill: [{ m: 'pediatrics', c: ['cmv-treatment'] }],
        },
        {
            id: 'chl-cmv-policy',
            ref: ['Pediatrics/Newborn hearing screening follows the one-three-six EHDI timeline with early CMV testing'],
            n: '2.4',
            title: 'Screening policy and monitoring',
            blocks: [
                {
                    t: 'table',
                    head: ['Strategy', 'What it finds', 'What it misses'],
                    rows: [
                        ['Hearing-targeted (fail the screen, under 3 weeks)', '57% of CMV-related SNHL present at birth; Utah first, 2013 [[src|CP12 pp. 170–172]]', '43% plus all late-onset loss (Fowler 2017) [[src|CP12 pp. 171–172]]'],
                        ['Universal', 'more cases, including late-onset risk', 'about 5× the cost per cCMV case, 28× per hearing-loss case (Gantt) [[src|CP12 p. 172]]'],
                    ],
                },
                { t: 'p', x: 'Universal screening runs only in Minnesota and Connecticut; targeted testing is the default. **Oregon House Bill 2685** directs the Oregon Health Authority to build a protocol: test **within 14 days** of birth, ideally before discharge; results to parents and the primary care provider; insurers cover it; it starts once CMV is on the newborn blood spot panel. [[src|MK]]' },
                { t: 'p', x: 'Hearing monitoring (AAA): diagnostics by 3 months even after a pass; then every **3 to 6 months** in year 1, every **6 months** from 1 to 3 years, and **yearly** from 3 to 6. [[src|MK]]' },
                { t: 'check', id: 'c1', q: 'What does hearing-targeted CMV testing miss?', a: 'About 43% of CMV-related loss and every late-onset case.' },
                { t: 'check', id: 'c2', q: 'Oregon House Bill 2685: by what age, and when does it take effect?', a: 'Test within 14 days of birth; operative once CMV is on the newborn blood spot panel.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q50', 'pediatrics:q51', 'pediatrics:q52'] },
            ],
            drill: [{ m: 'pediatrics', c: ['cmv-policy', 'case-cmv'] }],
        },
    ],
};
