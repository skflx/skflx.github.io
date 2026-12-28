/* =============================================================
   Microtia, atresia and implants
   Quiz · Interactive learning · congenital-hearing-loss · chapter 5
   Guide data (docs/authoring-quiz-guide.md). Vetted by the owner 2026-12-28.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'outer-ear-implants',
    title: 'Microtia, atresia and implants',
    kicker: '5 · Habilitation',
    lede: 'The conductive side of congenital loss (how the outer and middle ear form, microtia, atresia and when to operate) and the sensorineural endpoint: who gets a cochlear implant, how early, and where gene therapy now fits.',
    src: 'CP18 · CP19 · CP17 · NAD13 · OTOF26 · CR6',
    tldr: [
        'Atresia: maximal 60 dB conductive loss, cochlea usually normal; ABR in the first 2–3 months.',
        'Bilateral atresia: softband bone conduction device in infancy. Unilateral: device optional.',
        'CT at 4–5 years when surgery is considered (earlier for stenosis: cholesteatoma). Atresiaplasty usually at 6–10 years; after rib graft, before Medpor; never with an inner ear anomaly.',
        'Jahrsdoerfer: normal stapes 2 points; 7 or more, 89% good result. Devices out-gain atresiaplasty (38 vs 24 dB).',
        'CI labelled from 7–9 months; only an absent cochlea or blocking ossification is absolute; implant fast after meningitis; vaccines per the current CDC schedule (PCV15 or PCV20).',
        'OTOF gene therapy has accelerated FDA approval (2026) for biallelic OTOF loss.',
    ],
    sections: [
        {
            id: 'chl-outer-ear-development',
            ref: ['Otology/The six auricular hillocks of His derive from the first and second branchial arches to form the pinna'],
            n: '5.1',
            title: 'How the outer and middle ear form',
            blocks: [
                { t: 'p', x: 'The auricle starts in **week 5** as six hillocks of His on the first and second arches, then rises from the neck as the mandible grows (weeks 8 to 12). Some lobule is almost always present even in severe microtia. [[src|CP18 p. 249]]' },
                { t: 'p', x: 'Meckel (first arch) cartilage makes the malleus except the manubrium and the incus except the long process; Reichert (second arch) makes the manubrium, the long process and the stapes except the footplate. [[src|CR6 p. 123]]' },
                {
                    t: 'call',
                    k: 'mech',
                    label: 'Why 60 dB',
                    blocks: [
                        { t: 'p', x: 'An atretic ear has no canal and an almost always fixed, malformed chain, so it loses the whole conductive path: a maximal loss of about **60 dB**, with bone conduction usually normal. About 5% of atretic ears have a cochlear deformity and 10% a canal malformation, so check bone conduction. [[src|CP19 p. 260]] [[src|CP13 p. 192]]' },
                    ],
                },
                {
                    t: 'figure',
                    src: 'images/quiz/congenital-hearing-loss/arch-map.svg',
                    alt: 'Right auricle with the six hillocks numbered by arch, first arch 1 to 3 (tragus, helical crus, helix) and second arch 4 to 6 (antihelix, antitragus, lobule), beside the ossicles coloured by first or second arch origin.',
                    cap: 'Two arches build the ear. Original schematic for this guide; board numbering, which Cummings notes is contested. [[src|CP18]] [[src|CR6 p. 123]]',
                },
                { t: 'check', id: 'c1', q: 'When does the auricle start to form, and what part survives even severe microtia?', a: 'Week 5 (hillocks of His); the lobule.' },
                { t: 'check', id: 'c2', q: 'What hearing do you expect in a typical atretic ear?', a: 'About 60 dB conductive with normal bone conduction.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q1', 'pediatrics:q4', 'pediatrics:q6'] },
            ],
            drill: [{ m: 'pediatrics', c: ['ear-development', 'physiology-links'] }],
        },
        {
            id: 'chl-microtia-canal',
            ref: [
                'FPRS/Microtia autologous costal cartilage framework stages balance four-stage Brent and two-stage Nagata reconstruction protocols',
                'Otology/Congenital aural atresia candidacy is graded by the ten-point Jahrsdoerfer scale',
            ],
            n: '5.2',
            title: 'Microtia, stenosis and cholesteatoma',
            blocks: [
                { t: 'p', x: 'Microtia with atresia is mostly unilateral, right 58%, male 63%. Look at the face: facial asymmetry 36.5%, facial nerve weakness 15.2%, and 40% of "isolated" cases are hemifacial microsomia; think of Treacher Collins and Goldenhar. [[src|CP19 p. 260]]' },
                { t: 'p', x: 'Get **ABR with air and bone conduction in the first 2 to 3 months**: the normal ear if unilateral, the cochleae if bilateral. [[src|CP19 p. 260]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Stenosis is the risky one',
                    blocks: [
                        { t: 'p', x: 'Canal cholesteatoma is very rare in complete atresia but occurs in about 1 in 5 stenotic canals, and in 50% by age 20 when the canal is under 4 mm (possibly inflated by children lost to follow-up). The risk is much greater at 2 mm or less; a canal of 2.5 mm or more, seen every 6 months, will probably be outgrown. CT is strongly considered at 4 to 5 years. [[src|CP19 pp. 259, 261, 269]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Complete atresia or a 3-mm stenotic canal: in which is CT strongly considered at 4–5 years even without surgical plans?', a: 'The stenotic canal, for cholesteatoma risk; the narrower the canal, the higher the risk.' },
                { t: 'check', id: 'c2', q: 'Name two syndromes to look for in a child with microtia.', a: 'Hemifacial microsomia (Goldenhar) and Treacher Collins.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q3', 'pediatrics:q15', 'cholesteatoma:q12'] },
            ],
            drill: [{ m: 'pediatrics', c: ['auricle-canal'] }],
        },
        {
            id: 'chl-atresia-decisions',
            ref: [
                'Otology/Congenital aural atresia candidacy is graded by the ten-point Jahrsdoerfer scale',
                'Pediatrics/Congenital aural atresiaplasty utilizes an anterior surgical approach along the glenoid fossa with split-thickness skin grafting to reconstruct the external auditory canal',
            ],
            n: '5.3',
            title: 'Atresia: score and timing',
            blocks: [
                { t: 'p', x: 'CT waits until canal surgery is considered, about **4 to 5 years** (later if after rib-graft auricular repair), unless cholesteatoma is suspected. Atresiaplasty is usually done at **6 to 10 years**; it is possible after 4 in some children, and the timing is debated. [[src|CP19 pp. 259, 261]]' },
                {
                    t: 'table',
                    head: ['Jahrsdoerfer item', 'Points'],
                    rows: [
                        ['Stapes: normal (1 if present but abnormal, 0 if absent)', '2 [[src|CP19 p. 261, Table 19.1]]'],
                        ['Oval window, middle ear space, facial nerve, malleus-incus complex, incus-stapes connection, mastoid pneumatization, round window, external ear', '1 each [[src|CP19 Table 19.1]]'],
                        ['Grade 7 or more', '89% reach SRT 30 dB or better (6 or less: 45%) [[src|CP19 p. 267]]; 6 is a possible candidate [[src|CP19 p. 261]]'],
                    ],
                },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'The exclusion',
                    blocks: [
                        { t: 'p', x: '**Any inner ear anomaly excludes atresiaplasty**, whatever the score. Risks otherwise: transient facial palsy about 6%, stenosis, TM lateralization, persistent conductive loss, rarely SNHL. [[src|CP19 pp. 259, 263, 266]]' },
                    ],
                },
                {
                    t: 'figure',
                    src: 'images/quiz/congenital-hearing-loss/jahrsdoerfer-score.svg',
                    alt: 'Jahrsdoerfer score schematic: an inner ear anomaly excludes surgery whatever the score; a normal stapes gives 2 points, eight other items 1 each; 7 or more gives a good result in 89 percent, 6 or less in 45 percent.',
                    cap: 'The score and its cutoff. Original schematic for this guide. [[src|CP19]]',
                },
                { t: 'check', id: 'c1', q: 'How many points is a normal stapes worth, and what score predicts a good result?', a: '2 points; 7 or more (89% reach SRT 30 dB or better).' },
                { t: 'check', id: 'c2', q: 'Score 8, but CT shows a hypoplastic cochlea. Operate?', a: 'No: any inner ear anomaly excludes atresiaplasty.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q13', 'pediatrics:q11', 'pediatrics:q65'] },
            ],
            drill: [{ m: 'pediatrics', c: ['atresia-decisions'] }],
        },
        {
            id: 'chl-atresia-amplification',
            ref: [
                'Otology/Transcutaneous and percutaneous bone conduction implants bypass conductive and mixed hearing losses',
                'FPRS/Porcine and porous polyethylene Medpor frameworks provide synthetic alternatives in microtia repair',
            ],
            n: '5.4',
            title: 'Device or surgery, and in what order',
            blocks: [
                { t: 'p', x: '**Bilateral** atresia: a bone conduction device on a soft band early in infancy, once bone thresholds are normal. **Unilateral**: device use is debated; no treatment, a softband device, or a hearing aid if there is an auricle are all options. Osseointegrated devices are FDA approved from **age 5**. [[src|CP19 pp. 259, 270]] [[src|CR6 p. 140]]' },
                { t: 'p', x: 'A systematic review found more gain with osseointegrated devices than atresiaplasty (**38.0 vs 24.1 dB**), PTA under 30 dB in 95.9% vs 60.3%, and atresiaplasty results that decline with time. These are pooled uncontrolled series with few device patients. Atresiaplasty localizes sound better. [[src|NAD13]] [[src|CP19 p. 270]]' },
                {
                    t: 'call',
                    k: 'pearl',
                    label: 'Sequence with the auricle',
                    blocks: [
                        { t: 'p', x: 'Atresiaplasty comes **after** autologous rib reconstruction (build the ear in unscarred skin) but **before** a Medpor framework (implant exposure). A bone conduction implant goes in after the microtia repair or at the second-stage elevation. [[src|CP19 p. 259]] [[src|CP18 p. 251]]' },
                    ],
                },
                {
                    t: 'figure',
                    src: 'images/quiz/congenital-hearing-loss/atresia-timeline.svg',
                    alt: 'Age timeline from birth to 12 years with hearing, imaging, auricle and canal tracks, above bars comparing the hearing gain of osseointegrated devices with atresiaplasty.',
                    cap: 'Microtia and atresia by age. Original schematic for this guide. [[src|CP18]] [[src|CP19]] [[src|NAD13]]',
                },
                { t: 'check', id: 'c1', q: 'Bilateral atresia at 2 months with normal bone conduction. Amplification?', a: 'Softband bone conduction device now.' },
                { t: 'check', id: 'c2', q: 'Rib graft or Medpor: which goes before the canal surgery?', a: 'Rib graft first, then canal; with Medpor, canal first.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q37', 'pediatrics:q12', 'pediatrics:q64'] },
            ],
            drill: [{ m: 'pediatrics', c: ['atresia-decisions', 'case-atresia'] }],
        },
        {
            id: 'chl-cochlear-implants',
            ref: [
                'Otology/Cochlear implant candidacy criteria include severe to profound bilateral sensorineural hearing loss',
                'Otology/Streptococcus pneumoniae vaccination is mandatory prior to cochlear implantation to prevent post-implantation bacterial meningitis',
            ],
            n: '5.5',
            title: 'Pediatric cochlear implants',
            blocks: [
                { t: 'p', x: 'FDA labelling now starts at **7 months** for one manufacturer (2025) and 9 months for another; Cummings (2021) gives 9 or 12. [[src|FDA25]] Candidacy is limited benefit from a hearing aid trial and missed auditory milestones. Implanted before 12 months, children reach language comparable to hearing peers in observational studies; bilateral access beats one implant, so keep sequential intervals short. [[src|CP17 pp. 236–238]]' },
                {
                    t: 'table',
                    head: ['Situation', 'Rule'],
                    rows: [
                        ['Absolute contraindications', 'only an absent cochlea or ossification that prevents insertion [[src|CP17 p. 238]]'],
                        ['Cochlear nerve deficiency', 'not absolute; with bilateral deficiency try CI in one ear before an ABI [[src|CP17 p. 238]]. One manufacturer\'s label does list a non-functional auditory nerve as a contraindication [[src|FDA25]]'],
                        ['After pneumococcal meningitis', 'serial testing; fibrosis shows first as lost T2 fluid signal; implant promptly, even outside FDA criteria [[src|CP17 p. 238]]'],
                        ['Vaccines', 'routine PCV15 or PCV20 series up to date, last dose at least 2 weeks before CI; from age 2, one PCV20 or PPSV23 dose if none was PCV20 [[src|CDC26]]. Previous practice: PCV13, then PPSV23 [[src|CP17 p. 240]]'],
                        ['Single-sided deafness', 'FDA approved from age 5; more than one manufacturer now has this label (Cummings 2021 lists one) [[src|FDA22]] [[src|CP17 p. 238]]'],
                    ],
                },
                {
                    t: 'figure',
                    src: 'images/quiz/iac-anatomy/mri-cnd-aplasia.svg',
                    alt: 'Oblique-sagittal schematic of the internal auditory canal with an empty anteroinferior quadrant where the cochlear nerve should be, and a narrow bony cochlear nerve canal.',
                    cap: 'What a missing cochlear nerve looks like: the anteroinferior quadrant is empty. Schematic from the internal auditory canal guide.',
                },
                { t: 'check', id: 'c1', q: 'Is cochlear nerve deficiency an absolute contraindication?', a: 'Not in Cummings: only an absent cochlea or insertion-blocking ossification is. One device label does list a non-functional nerve.' },
                { t: 'check', id: 'c2', q: 'Why the urgency after meningitis, and which scan shows it first?', a: 'Fibrosis then ossification can block insertion; T2 MRI shows lost fluid signal before CT shows bone.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q66', 'pediatrics:q36', 'pediatrics:q67'] },
            ],
            drill: [{ m: 'pediatrics', c: ['cochlear-implants', 'case-gjb2'] }],
        },
        {
            id: 'chl-gene-therapy',
            ref: ['Otology/Otoacoustic emissions evaluate outer hair cell integrity and differentiate cochlear from auditory neuropathy spectrum disorder'],
            n: '5.6',
            title: 'OTOF gene therapy',
            blocks: [
                { t: 'p', x: 'OTOF (DFNB9) causes profound prelingual recessive auditory neuropathy with normal emissions: the hair cells are alive but the synapse fails. [[src|K10]]' },
                { t: 'p', x: 'The FDA has approved an AAV OTOF gene therapy for biallelic OTOF loss; in the published trial 9 of 12 children (75%) met the 24-week hearing endpoint, and 80% of 20 did in the FDA review. The label needs working outer hair cells and **no earlier implant in that ear**. [[src|DBO25]] [[src|FDA26]] The implant remains the bypass when restoration is not possible. [[src|OTOF26]] The product is lunsotogene parvec (Otarmeni), an intracochlear infusion with **accelerated** approval (April 2026), so confirmatory data are still owed. [[src|FDA26]]' },
                {
                    t: 'call',
                    k: 'pearl',
                    label: 'What changes',
                    blocks: [
                        { t: 'p', x: 'A child with ANSD and a normal cochlear nerve now needs OTOF testing before the implant decision. [[src|OTOF26]] [[src|CP12 p. 173]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Which deafness gene has an FDA-approved gene therapy, and what phenotype does it cause?', a: 'OTOF; prelingual auditory neuropathy with normal OAEs.' },
                { t: 'check', id: 'c2', q: 'Why does OTOF loss suit gene replacement?', a: 'The hair cells are intact; only the synaptic protein is missing.' },
                { t: 'practice', title: 'Apply it', refs: ['pediatrics:q40'] },
            ],
            drill: [{ m: 'pediatrics', c: ['gene-therapy'] }],
        },
    ],
};
