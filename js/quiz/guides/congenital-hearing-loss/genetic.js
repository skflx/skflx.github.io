/* =============================================================
   Genetic and syndromic loss
   Quiz · Interactive learning · congenital-hearing-loss · chapter 3
   Guide data (docs/authoring-quiz-guide.md). Vetted by the owner 2026-12-28.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'genetic',
    title: 'Genetic and syndromic loss',
    kicker: '3 · Genetic',
    lede: 'Half of congenital loss is genetic and most of that looks nonsyndromic. The board questions are GJB2, the syndromes with an organ you must check, and the syndromes you recognize from the face, eyes or skin.',
    src: 'K10 · CR6 · CP12 · CP13 · CP14',
    tldr: [
        'About 50% of congenital loss is genetic; about 70% of hereditary loss is nonsyndromic. Recessive: prelingual, severe to profound.',
        'GJB2 (connexin 26) is the commonest recessive nonsyndromic cause: potassium recycling; usually stable.',
        'Check an organ: ECG for JLN, renal ultrasound for BOR, urinalysis for Alport, thyroid for Pendred.',
        'Recognize: Usher (RP, ERG), Waardenburg (dystopia canthorum in type 1), Stickler (myopia, Robin), Treacher Collins (TCOF1), CHARGE (absent canals).',
    ],
    sections: [
        {
            id: 'chl-nonsyndromic',
            ref: ['Pediatrics/Connexin 26 mutations in GJB2 and congenital CMV infection are leading causes of non-syndromic pediatric sensorineural hearing loss'],
            n: '3.1',
            title: 'Nonsyndromic genes',
            blocks: [
                { t: 'p', x: 'About half of congenital loss is genetic; of hereditary loss about **70%** is nonsyndromic and **15 to 30%** syndromic. Recessive loss is prelingual and severe to profound; dominant loss starts later and is milder. [[src|CP12 p. 172]] [[src|K10]]' },
                {
                    t: 'table',
                    head: ['Gene', 'What to know'],
                    rows: [
                        ['GJB2 (connexin 26, DFNB1)', 'commonest recessive nonsyndromic cause, 30–60% of it; 35delG up to 85% of mutant alleles in Europeans; usually not progressive [[src|K10]] [[src|CR6 p. 117]]'],
                        ['OTOF (DFNB9)', 'profound prelingual auditory neuropathy with normal OAEs; otoferlin works at the inner hair cell synapse [[src|K10]]'],
                        ['MT-RNR1 1555A>G', 'maternal; aminoglycoside susceptibility; only 15–20% of exposed carriers went deaf [[src|K10]]'],
                        ['WFS1 (DFNA6)', 'dominant low-frequency SNHL: an apical lesion [[src|K10]]'],
                    ],
                },
                {
                    t: 'call',
                    k: 'mech',
                    label: 'Connexin 26',
                    blocks: [
                        { t: 'p', x: 'Connexins assemble into connexons that couple the supporting cells of the organ of Corti and the cells of the stria vascularis into networks. [[src|K10]] Those networks are the likely route that returns potassium from the hair cells to the endolymph; break them and the cochlea cannot reset. [[src|KIK00]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'A deaf infant of hearing parents, CMV negative, normal exam. Which gene is the likeliest cause?', a: 'GJB2 (connexin 26), the commonest recessive nonsyndromic cause; test it alone or in a panel.' },
                { t: 'check', id: 'c2', q: 'Which mitochondrial variant matters before a NICU gentamicin course, and how is it inherited?', a: 'MT-RNR1 1555A>G, maternally.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q53', 'pediatrics:q21', 'pediatrics:q20'] },
            ],
            drill: [{ m: 'pediatrics', c: ['nonsyndromic', 'case-gjb2'] }],
        },
        {
            id: 'chl-syndrome-screens',
            ref: [
                'Otology/Jervell and Lange-Nielsen syndrome combines congenital profound sensorineural hearing loss with a prolonged QT interval',
                'Pediatrics/Branchio-oto-renal syndrome pairs branchial fistulas, preauricular pits, structural renal dysplasia, and mixed hearing loss',
                'Otology/Alport syndrome manifests with progressive sensorineural hearing loss, anterior lenticonus, and progressive glomerulonephritis',
            ],
            n: '3.2',
            title: 'Syndromes with an organ to check',
            blocks: [
                {
                    t: 'table',
                    head: ['Syndrome', 'Inheritance, gene', 'Ear', 'Check'],
                    rows: [
                        ['Jervell and Lange-Nielsen', 'recessive; KCNQ1, KCNE1 (potassium channel)', 'severe-profound congenital SNHL', 'ECG: long QT, syncope, sudden death [[src|CR6 p. 119]] [[src|K10]]'],
                        ['Branchio-oto-renal', 'dominant; EYA1 (SIX1)', 'pits about 80%; conductive, SNHL or mixed', 'renal ultrasound; branchial cysts up to 60% [[src|K10]] [[src|CR6 p. 118]]'],
                        ['Alport', '80% X-linked COL4A5; recessive COL4A3/4; dominant forms exist', 'progressive high-frequency SNHL, late childhood', 'urinalysis: hematuric nephritis; anterior lenticonus [[src|K10]] [[src|CR6 p. 120]]'],
                        ['Pendred', 'recessive; SLC26A4', 'SNHL with EVA', 'thyroid, usually second decade (chapter 4) [[src|CP14 p. 202]]'],
                    ],
                },
                {
                    t: 'call',
                    k: 'pearl',
                    label: 'One channel, two organs',
                    blocks: [
                        { t: 'p', x: 'In JLN the same potassium channel serves cardiac repolarization and strial potassium secretion. Beta-blockers lower the risk of sudden death but do not remove it. [[src|K10]] [[src|CR6 p. 119]]' },
                    ],
                },
                {
                    t: 'figure',
                    src: 'images/quiz/congenital-hearing-loss/syndrome-tests.svg',
                    alt: 'Outline of a child linking nine hearing loss syndromes to the other organ involved, each with its inheritance, clue, gene and test.',
                    cap: 'Which other organ, and the test that finds it. Original schematic summary for this guide. [[src|CR6]] [[src|K10]]',
                },
                { t: 'check', id: 'c1', q: 'Which test do you order in every infant with severe-to-profound congenital SNHL, and for what?', a: 'ECG, for Jervell and Lange-Nielsen (long QT).' },
                { t: 'check', id: 'c2', q: 'Preauricular pits and a lateral neck sinus in a child with mixed loss: what imaging outside the head?', a: 'Renal ultrasound (BOR).' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q25', 'pediatrics:q26', 'pediatrics:q33'] },
            ],
            drill: [{ m: 'pediatrics', c: ['syndrome-screens'] }],
        },
        {
            id: 'chl-syndrome-eye-pigment',
            ref: [
                'Otology/Usher syndrome combines congenital sensorineural hearing loss with progressive retinitis pigmentosa and vestibular dysfunction',
                'Otology/Waardenburg syndrome causes sensorineural hearing loss with pigmentary abnormalities and dystopia canthorum',
                'Pediatrics/Stickler syndrome combines progressive sensorineural hearing loss, spondyloepiphyseal dysplasia, and retinal detachment',
            ],
            n: '3.3',
            title: 'Eyes and pigment',
            blocks: [
                {
                    t: 'table',
                    head: ['Usher type', 'Hearing', 'Vestibular', 'Retinitis pigmentosa'],
                    rows: [
                        ['I', 'congenital profound', 'areflexic: late sitting, walking', 'first decade [[src|CR6 p. 119]]'],
                        ['II (commonest)', 'moderate, down-sloping, often progressive', 'normal', 'first or second decade [[src|CR6 p. 119]]'],
                        ['III', 'progressive', 'variable', 'variable [[src|CR6 p. 119]]'],
                    ],
                },
                { t: 'p', x: 'Usher is autosomal recessive, half of deaf-blindness; **electroretinography** diagnoses the eye disease early; MYO7A is about 75% of type I. [[src|CR6 p. 119]] [[src|K10]] Late walking is not specific: it is also common in congenital CMV. [[src|CP20 p. 278]]' },
                { t: 'p', x: '**Waardenburg** (dominant): white forelock, heterochromia, a melanocyte defect that also hits the stria. Type 1 has **dystopia canthorum** (PAX3); type 2 lacks it (MITF) and has more SNHL; type 3 adds limb anomalies; type 4 adds Hirschsprung disease. [[src|CR6 p. 118]] [[src|K10]]' },
                { t: 'p', x: '**Stickler** (dominant; COL2A1, COL11A1, COL11A2): high myopia and retinal detachment, joint disease, Pierre Robin sequence, mixed or sensorineural loss; the COL11A2 form spares the eye. [[src|CR6 p. 118]] [[src|K10]]' },
                { t: 'check', id: 'c1', q: 'A profoundly deaf toddler walked at 20 months. Which syndrome, and which test for the eyes?', a: 'Usher type I; electroretinography. Congenital CMV also delays walking, so exclude it.' },
                { t: 'check', id: 'c2', q: 'What separates Waardenburg type 1 from type 2?', a: 'Dystopia canthorum (type 1, PAX3); type 2 (MITF) lacks it and has more hearing loss.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q31', 'pediatrics:q28', 'pediatrics:q55'] },
            ],
            drill: [{ m: 'pediatrics', c: ['syndrome-eye-pigment'] }],
        },
        {
            id: 'chl-syndrome-face',
            ref: [
                'Pediatrics/Treacher Collins syndrome results from TCOF1 mutations causing mandibulofacial dysostosis and conductive hearing loss',
                'Pediatrics/CHARGE syndrome is diagnosed by coloboma, heart defects, choanal atresia, growth retardation, genital anomalies, and ear abnormalities',
            ],
            n: '3.4',
            title: 'Faces and canals',
            blocks: [
                { t: 'p', x: '**Treacher Collins** (dominant; TCOF1 in about 60%): mandibular and zygomatic hypoplasia, down-slanting fissures, lower-lid coloboma, microtia and atresia with ossicular anomalies; **bilateral symmetry** separates it from hemifacial microsomia. [[src|CR6 p. 118]] [[src|K10]]' },
                { t: 'p', x: '**CHARGE** (CHD7): coloboma 75–90%, heart defects 50–85%, choanal atresia 35–65%, ear anomalies or deafness over 90%. The most specific imaging sign is **hypoplastic or absent semicircular canals**. [[src|CR6 p. 143]] [[src|CP13 pp. 188–189]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Most common',
                    blocks: [
                        { t: 'p', x: 'Pendred is often taught as the commonest syndromic SNHL (Cummings Review); some sources rank Usher first. Usher type II is the commonest Usher; GJB2 is the commonest recessive nonsyndromic cause. Do not swap them. [[src|CR6 p. 118]] [[src|K10]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Choanal atresia and no semicircular canals on CT. Which gene?', a: 'CHD7 (CHARGE).' },
                { t: 'check', id: 'c2', q: 'Symmetric malar hypoplasia with bilateral microtia: syndrome and gene?', a: 'Treacher Collins, TCOF1.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q27', 'pediatrics:q29', 'pediatrics:q54'] },
            ],
            drill: [{ m: 'pediatrics', c: ['syndrome-eye-pigment', 'syndrome-screens'] }],
        },
    ],
};
