/* =============================================================
   Inner ear malformations and EVA
   Quiz · Interactive learning · congenital-hearing-loss · chapter 4
   Guide data (docs/authoring-quiz-guide.md). Vetted by the owner 2026-12-28.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'malformations',
    title: 'Inner ear malformations and EVA',
    kicker: '4 · Malformations',
    lede: 'The earlier the arrest, the worse the ear. Then the malformations that change surgery (gushers, meningitis, absent nerves) and the commonest one you can see: the enlarged vestibular aqueduct and Pendred syndrome.',
    src: 'CP13 · CP14 · CR6 · K10',
    tldr: [
        'Most malformations are arrests in weeks 4–8; Michel, common cavity, cochlear aplasia, hypoplasia, incomplete partition, normal.',
        'Membranous-only malformations (Scheibe) are commoner still and invisible; only about 20% of congenital SNHL shows a bony anomaly.',
        'IP-III (POU3F4, X-linked) gushes; recurrent meningitis gets an inner ear CT and pneumococcal vaccine.',
        'EVA: third-window low-frequency gap, stepwise drops after minor trauma; no surgery helps and sac surgery harms.',
        'SLC26A4 in North American white patients: M2 25%, M1 25%, M0 50% (East Asia: mostly M2); sibling risk 1 in 4 unless M0.',
    ],
    sections: [
        {
            id: 'chl-arrest-ladder',
            ref: ['Otology/Inner ear malformations are classified by Jackler and Sennaroglu based on embryonic arrest timing and cochleovestibular architecture'],
            n: '4.1',
            title: 'The arrest ladder',
            blocks: [
                { t: 'p', x: 'The membranous labyrinth has its adult shape by the end of **week 8**; the otic capsule finishes ossifying by birth; hair cells mature by weeks 26 to 28. Most malformations are arrests during **weeks 4 to 8**, genetic or teratogenic. [[src|CP13 pp. 177, 179]]' },
                {
                    t: 'figure',
                    src: 'images/quiz/congenital-hearing-loss/malformation-ladder.svg',
                    alt: 'Ladder schematic: before week 4 Michel aplasia, week 4 common cavity, week 5 cochlear aplasia, week 6 hypoplasia, week 7 incomplete partition with 1.5 turns, week 8 normal 2.5 turns, with each share of cochlear malformations.',
                    cap: 'Cochlear malformations by the week development stopped. Original schematic for this guide, after Jackler as given in Cummings Ch 13 (Table 13.1). [[src|CP13]]',
                },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Commonest what?',
                    blocks: [
                        { t: 'p', x: 'Over 90% of congenital deafness comes from **membranous-only** malformations, Scheibe commonest, invisible on imaging. Only about 20% of congenital SNHL shows a bony anomaly (other series give 27–39%). Among cochlear malformations, incomplete partition is commonest (55%); the commonest visible anomaly overall is EVA. [[src|CP13 pp. 177–178, 180]] [[src|CP12 p. 172]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Order the Jackler malformations from earliest to latest arrest.', a: 'Michel, common cavity (wk 4), cochlear aplasia (wk 5), hypoplasia (wk 6), incomplete partition (wk 7), normal (wk 8).' },
                { t: 'check', id: 'c2', q: 'What is the commonest malformation behind congenital deafness, and why does CT miss it?', a: 'Scheibe (cochleosaccular) dysplasia; it is membranous only.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q5', 'pediatrics:q56', 'pediatrics:q57'] },
            ],
            drill: [{ m: 'pediatrics', c: ['cochlear-malformations', 'inner-ear-development'] }],
        },
        {
            id: 'chl-partition',
            ref: ['Otology/Inner ear malformations are classified by Jackler and Sennaroglu based on embryonic arrest timing and cochleovestibular architecture'],
            n: '4.2',
            title: 'Partitions, and aplasia vs ossification',
            blocks: [
                {
                    t: 'table',
                    head: ['Sennaroglu', 'Anatomy', 'Remember'],
                    rows: [
                        ['IP-I', 'no modiolus, no interscalar septa: cystic', 'the cystic cochleovestibular malformation [[src|CP13 p. 182]]'],
                        ['IP-II (Mondini)', 'normal basal turn, cystic apex; with enlarged vestibule and EVA', 'think Pendred [[src|CP13 p. 182]] [[src|CP14 p. 201]]'],
                        ['IP-III', 'absent modiolus, septa preserved; IAC opens into the cochlea', 'X-linked (POU3F4); stapes gusher [[src|CP13 p. 191]] [[src|K10]]'],
                    ],
                },
                { t: 'p', x: 'Mean three-tone threshold in incomplete partition was 75 dB; about 40% of malformed cochleae also have a dysplastic lateral canal. [[src|CP13 pp. 182–183]]' },
                {
                    t: 'call',
                    k: 'pearl',
                    label: 'Aplasia or meningitis?',
                    blocks: [
                        { t: 'p', x: 'A CT with no visible cochlea: look at the otic capsule bone **in front of the IAC**. Absent in aplasia, dense in labyrinthitis ossificans, which follows meningitis and is not congenital. [[src|CP13 pp. 177, 180]]' },
                    ],
                },
                {
                    t: 'figure',
                    src: 'images/quiz/congenital-hearing-loss/partition-types.svg',
                    alt: 'Mid-modiolar sections of a normal cochlea and incomplete partition types I, II and III, then axial sketches of Michel aplasia beside labyrinthitis ossificans, told apart by the otic capsule bone in front of the canal.',
                    cap: 'Partition defects and the empty labyrinth. Original schematic for this guide, after the Sennaroglu classification. [[src|CP13]] [[src|K10]]',
                },
                { t: 'check', id: 'c1', q: 'Normal basal turn, cystic apex, big vestibule, big aqueduct. Name it.', a: 'IP-II, Mondini dysplasia.' },
                { t: 'check', id: 'c2', q: 'How do you tell aplasia from ossification on CT?', a: 'Otic capsule bone anterior to the IAC: absent in aplasia, dense in ossification.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q58', 'pediatrics:q59', 'iac-anatomy:q74'] },
            ],
            drill: [{ m: 'pediatrics', c: ['cochlear-malformations'] }],
        },
        {
            id: 'chl-gusher-meningitis',
            ref: ['Otology/Streptococcus pneumoniae vaccination is mandatory prior to cochlear implantation to prevent post-implantation bacterial meningitis'],
            n: '4.3',
            title: 'Gushers, meningitis and missing nerves',
            blocks: [
                { t: 'p', x: 'A gusher at stapes surgery or implantation comes mostly from an IAC-to-vestibule connection through a modiolar or fundal defect, and can be X-linked; **get a CT before stapes surgery for congenital conductive loss**. [[src|CP13 pp. 187, 191]]' },
                { t: 'p', x: 'Recurrent meningitis without an obvious source: CT of the inner ear; most such meningitis is pneumococcal (71% in a review of 24 cases), so vaccinate. Avoid contact sports and scuba diving with inner ear malformations. [[src|CP13 pp. 191, 193]]' },
                { t: 'p', x: 'A narrow IAC (under 3 mm) with a working facial nerve usually means no cochlear nerve; MRI decides before an implant. [[src|CR6 p. 115]] [[src|CP13 p. 188]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'Genetics texts describe DFN3 as congenital stapes fixation; Cummings doubts true fixation and attributes the air-bone gap to altered cochlear mechanics. Either way, stapes surgery is the wrong move. [[src|K10]] [[src|CP13 p. 191]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'A boy with an X-linked family history has mixed loss and a bulbous lateral IAC. What do you not do?', a: 'Stapes surgery: IP-III (POU3F4) gushes.' },
                { t: 'check', id: 'c2', q: 'Two meningitis episodes, no source. Workup?', a: 'Temporal bone CT for an inner ear malformation; pneumococcal vaccination.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q22', 'pediatrics:q60', 'iac-anatomy:q135'] },
            ],
            drill: [{ m: 'pediatrics', c: ['gusher-meningitis'] }],
        },
        {
            id: 'chl-eva',
            ref: ['Otology/Pendred syndrome causes sensorineural hearing loss and euthyroid goiter due to SLC26A4 mutations with enlarged vestibular aqueducts'],
            n: '4.4',
            title: 'The enlarged vestibular aqueduct',
            blocks: [
                { t: 'p', x: 'EVA is the commonest osseous inner ear anomaly in children with SNHL. Classic (Valvassori): midpoint over **1.5 mm**. Cincinnati: **1.0 mm or more** at the midpoint or **2.0 mm or more** at the operculum. MRI shows the enlarged endolymphatic duct and sac. [[src|CP14 p. 201]]' },
                {
                    t: 'call',
                    k: 'mech',
                    label: 'Third window',
                    blocks: [
                        { t: 'p', x: 'The big aqueduct is a second soft spot in the inner ear wall. It gives a **low-frequency air-bone gap with a normal middle ear**: suspect EVA before placing tubes in a dry ear. [[src|CP14 p. 201]]' },
                    ],
                },
                { t: 'p', x: 'Loss is sensorineural or mixed, often asymmetric, and fluctuates or drops stepwise after **minor head trauma** or barotrauma; course 51% stable, 28% fluctuating, 21% progressive; at least 40% end profound. Prelingual children may walk late or seem clumsy. [[src|CP14 pp. 201–202]] [[src|CP13 p. 186]]' },
                {
                    t: 'figure',
                    src: 'images/quiz/congenital-hearing-loss/eva-third-window.svg',
                    alt: 'Axial sketch of a right temporal bone with the vestibular aqueduct running from the common crus to its operculum on the posterior surface, midpoint and operculum marked and the Valvassori and Cincinnati cutoffs, beside a third-window diagram and an audiogram with a low-frequency air-bone gap.',
                    cap: 'Measure the aqueduct, then explain the gap. Original schematic for this guide. [[src|CP14]] [[src|CR6 p. 115]]',
                },
                { t: 'check', id: 'c1', q: 'Give the Cincinnati EVA cutoffs.', a: '1.0 mm or more at the midpoint, or 2.0 mm or more at the operculum.' },
                { t: 'check', id: 'c2', q: 'Low-frequency air-bone gap, normal tympanogram, SNHL. What before tubes?', a: 'Image for EVA (third window).' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q7', 'pediatrics:q32', 'pediatrics:q61'] },
            ],
            drill: [{ m: 'pediatrics', c: ['eva-pendred', 'physiology-links'] }],
        },
        {
            id: 'chl-pendred',
            ref: ['Otology/Pendred syndrome causes sensorineural hearing loss and euthyroid goiter due to SLC26A4 mutations with enlarged vestibular aqueducts'],
            n: '4.5',
            title: 'Pendred, genotype and counseling',
            blocks: [
                { t: 'p', x: 'Pendred is the commonest syndrome with EVA: autosomal recessive SLC26A4 (pendrin). It is often taught as the commonest syndromic SNHL (Cummings Review); some sources rank Usher first. Goiter is incompletely penetrant and usually not before the second decade, so a child looks nonsyndromic; most are euthyroid. Sequencing and imaging have replaced the perchlorate test. [[src|CP14 p. 202]] [[src|CR6 p. 118]]' },
                {
                    t: 'table',
                    head: ['SLC26A4 alleles', 'Share of EVA', 'Phenotype', 'Sibling risk'],
                    rows: [
                        ['M2 (two)', 'about 25%', 'bilateral EVA, worse loss, thyroid defect', '1 in 4 [[src|CP14 pp. 203–204]]'],
                        ['M1 (one)', 'about 25%', 'moderate loss, unilateral or bilateral; normal thyroid iodine handling', '1 in 4 [[src|CP14 pp. 203–204]]'],
                        ['M0 (none)', 'about 50%', 'no SLC26A4 cause found', 'about 0 [[src|CP14 pp. 203–204]]'],
                    ],
                },
                { t: 'p', x: 'These shares are for North American white patients; in East Asian series M2 is 67 to 90%. [[src|CP14 p. 203]]' },
                { t: 'p', x: 'Counsel helmets and no scuba or hyperbaric oxygen, but no avoidance or drug has been shown to stop progression. Steroids after a sudden drop are unproven: one Cummings chapter calls them possibly helpful on limited data, the other finds no proven benefit. [[src|CP13 pp. 186, 193]] [[src|CP14 p. 204]]' },
                { t: 'p', x: 'Endolymphatic sac surgery made hearing worse in about half. Implants work as well as in normal anatomy. EVA is not a simple arrest: the aqueduct grows after birth. [[src|CP14 pp. 202, 204–205]] [[src|CP13 p. 193]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'Contralateral loss in unilateral EVA: one series 54%, another 4.9%; Cummings Ch 13 states 50%. Teach as unsettled. Goiter age: Kirtane says about 8 years, Cummings the second decade (keyed). [[src|CP14 p. 201]] [[src|CP13 p. 186]] [[src|K10]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'M0 EVA: sibling risk and thyroid plan?', a: 'About 0; no routine thyroid ultrasound.' },
                { t: 'check', id: 'c2', q: 'Parents ask for sac surgery to save hearing. Answer?', a: 'No: it worsened hearing in about half; nothing proven stops progression.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q30', 'pediatrics:q63', 'pediatrics:q62'] },
            ],
            drill: [{ m: 'pediatrics', c: ['eva-pendred', 'case-eva'] }],
        },
    ],
};
