/* =============================================================
   Approach to a salivary mass
   OKSAT · Interactive learning · salivary-tumors · chapter 1
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'approach',
    title: 'Approach to a salivary mass',
    kicker: '1 · Approach to a mass',
    lede: 'Which gland, which red flags, which scan, when a needle helps, which side of the styloid, and what changes in a child.',
    src: 'RR · CR5 · A21 · MIL2 · AND27 · P24',
    tldr: [
        'The smaller the gland, the likelier its tumor is malignant: parotid, then submandibular, then minor glands.',
        'Most salivary cancers present as a painless mass; pain, facial weakness, fixation and nodes are the red flags.',
        'MRI for a suspected neoplasm; bright T2 leans benign, intermediate to low T2 leans malignant.',
        'FNA informs (lymphoma, inflammation, metastasis, counseling) more than it decides; read it through the Milan risk categories.',
        'Parapharyngeal space: carotid pushed back means prestyloid and usually salivary; pushed forward means poststyloid, nerve or paraganglion.',
        'In children MEC is still the commonest cancer, and a solid mass deserves more suspicion than in an adult.',
    ],
    sections: [
        {
            id: 'sal-anatomy-physiology',
            ref: [
                'Otology/The greater and lesser petrosal nerves function as parasympathetic couriers connecting middle ear nerves to the lacrimal and parotid glands',
            ],
            n: '1.1',
            title: 'Anatomy and secretomotor wiring',
            blocks: [
                { t: 'p', x: 'The facial nerve runs between the superficial and deep lobes of the parotid; the retromandibular vein and external carotid run within the gland. Stensen duct crosses the masseter, pierces the buccinator and opens opposite the maxillary second molar. The sublingual gland drains by several short ducts of Rivinus. [[src|RR]]' },
                { t: 'p', x: 'At rest the submandibular glands make about **70%** of saliva and the parotids about **25%**. Parasympathetic drive gives high-volume watery saliva; sympathetic drive gives low-volume, protein-rich saliva. [[src|RR]]' },
                {
                    t: 'table',
                    head: ['Gland', 'Nucleus', 'Route', 'Ganglion', 'Last leg'],
                    rows: [
                        ['Parotid', 'inferior salivatory', 'CN IX, Jacobson nerve, lesser petrosal', 'otic', 'auriculotemporal nerve [[src|RR]]'],
                        ['Submandibular, sublingual', 'superior salivatory', 'chorda tympani (CN VII)', 'submandibular', 'lingual nerve [[src|RR]]'],
                    ],
                },
                {
                    t: 'call',
                    k: 'hook',
                    label: 'Why this wiring matters later',
                    blocks: [
                        { t: 'p', x: 'Frey syndrome is the parotid\'s parasympathetic fibers regrowing into skin sweat glands, which is why tympanic neurectomy is on its treatment list. [[src|RR]]' },
                    ],
                },
                { t: 'p', x: 'Dry mouth is treated by imitating the parasympathetics: the two FDA-approved sialogogues are **pilocarpine** (mainly M3) and **cevimeline** (M1 and M3), both muscarinic agonists. The gland\'s pluripotent reserve cells sit in the **intercalated duct**. [[src|RRP]]' },
                {
                    t: 'figure',
                    src: 'images/oksat/salivary-tumors/parotid-secretomotor.webp',
                    alt: 'Line diagram: CN IX gives the tympanic nerve and lesser petrosal nerve to the otic ganglion, whose fibers ride V3 (auriculotemporal) to the parotid gland.',
                    cap: 'The parotid secretomotor path. From Alisa Phillips\' resident review deck (2026), used with the owner\'s permission; original source not credited in the deck.',
                },
                { t: 'check', id: 'c1', q: 'Trace the parotid secretomotor path from the brainstem.', a: 'Inferior salivatory nucleus, CN IX, Jacobson nerve, lesser petrosal nerve, otic ganglion, auriculotemporal nerve.' },
                { t: 'check', id: 'c2', q: 'Which gland makes most resting saliva, and which nerve carries its secretomotor fibers to the ganglion?', a: 'Submandibular (about 70%); the chorda tympani, riding the lingual nerve to the submandibular ganglion.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q1', 'salivary-tumors:q2', 'ear-anatomy:q36'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['anatomy-physiology'] }],
        },
        {
            id: 'sal-epidemiology',
            n: '1.2',
            title: 'Which gland, which odds',
            blocks: [
                { t: 'p', x: 'Salivary tumors are **3 to 10%** of head and neck neoplasms. As the gland gets smaller, the share of its tumors that are malignant rises. [[src|RR]]' },
                {
                    t: 'table',
                    head: ['Site', 'Share of salivary tumors', 'Benign'],
                    rows: [
                        ['Parotid', 'about 70%', 'about 75% [[src|CR5]]'],
                        ['Submandibular', 'about 22%', 'about 57% [[src|CR5]]'],
                        ['Minor glands', 'about 8%', 'mostly malignant [[src|CR5]]'],
                    ],
                },
                {
                    t: 'call',
                    k: 'pearl',
                    label: 'Rule of 80s',
                    blocks: [
                        { t: 'p', x: 'Of parotid tumors, **80%** are benign; 80% of those are PA; 80% of PAs are in the parotid; 80% of parotid PAs are in the superficial lobe; 80% of untreated PAs stay benign. [[src|RR]]' },
                    ],
                },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'Cummings Review misprints the minor-gland malignancy figure. Know the direction (minor glands are mostly malignant), not the number. [[src|CR5]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Rank parotid, submandibular and minor glands by the chance that a tumor there is malignant.', a: 'Minor glands highest, then submandibular, then parotid: the smaller the gland, the likelier malignant.' },
                { t: 'check', id: 'c2', q: 'Which lobe holds most parotid PAs, and why does that shape the standard operation?', a: 'The superficial lobe (about 80%), lateral to the nerve, so removing the superficial lobe or part of it is usually enough.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q3', 'salivary-tumors:q4'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['epidemiology'] }],
        },
        {
            id: 'sal-red-flags',
            ref: [
                'Head_and_Neck/The parapharyngeal space is an inverted pyramid connecting peritonsillar, masticator, parotid, and retropharyngeal spaces',
            ],
            n: '1.3',
            title: 'Red flags',
            blocks: [
                { t: 'p', x: 'Most salivary cancers present only as a **painless mass**, so a painless lump is not reassurance. [[src|CR5]]' },
                {
                    t: 'table',
                    head: ['Finding', 'Points to'],
                    rows: [
                        ['Pain, facial nerve weakness, fixation to skin or deep tissue, cervical nodes', 'malignancy [[src|CR5]]'],
                        ['Tongue weakness or numbness with a submandibular mass', 'malignancy (XII, lingual) [[src|CR5]]'],
                        ['Reduced gag, aspiration, palatal asymmetry, hoarseness, dysphagia', 'deep lobe or parapharyngeal extension (IX, X) [[src|CR5]]'],
                        ['Shoulder weakness, tongue atrophy, ptosis', 'XI, XII, sympathetic chain [[src|CR5]]'],
                    ],
                },
                { t: 'p', x: 'Not every parotid swelling is a tumor: viral and bacterial parotitis, stones, Sjogren syndrome and reactive nodes all enlarge it. [[src|CR5]]' },
                { t: 'check', id: 'c1', q: 'A patient with a 2-cm parotid mass says it never hurts. Does that lower your suspicion of cancer?', a: 'No. Most salivary cancers present as a painless mass.' },
                { t: 'check', id: 'c2', q: 'Which exam findings tell you a parotid tumor has reached the parapharyngeal space?', a: 'Lower cranial nerve deficits (gag, palate, voice, swallowing, shoulder, tongue) and ptosis from the sympathetic chain; look at the oropharynx too.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q5', 'salivary-tumors:q6'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['red-flags'] }],
        },
        {
            id: 'sal-fna-imaging',
            n: '1.4',
            title: 'Imaging and the needle',
            blocks: [
                { t: 'p', x: 'MRI is the study of choice for a palpable lesion or suspected neoplasm; CT suits inflammatory disease; ultrasound helps with palpable lesions and guides FNA. For a small, clearly benign mass imaging rarely changes management; it matters when cancer is possible (extent, nerves, perineural spread, skull base). [[src|RR]] [[src|CR5]]' },
                {
                    t: 'table',
                    head: ['MRI pattern', 'Favors'],
                    rows: [
                        ['Bilateral, high T2, non-enhancing', 'Warthin tumor [[src|CR5]]'],
                        ['Unilateral, high T2, enhancing', 'PA [[src|CR5]]'],
                        ['Intermediate to low T2', 'malignancy [[src|CR5]]'],
                    ],
                },
                { t: 'p', x: 'Salivary FNA is about **73%** sensitive and **91%** specific for benign vs malignant, but only about **48%** accurate for the exact type. It is better at benign than malignant tumors. [[src|RR]] [[src|CR5]]' },
                {
                    t: 'cards',
                    cols: 2,
                    items: [
                        {
                            h: 'When FNA earns its place',
                            blocks: [
                                { t: 'p', x: 'Neoplasm unlikely (children), sialadenitis or systemic disease likely, suspected metastasis or lymphoma, or a high-risk surgical patient. It also helps counsel and plan; there is no needle-track seeding. [[src|RR]] [[src|CR5]]' },
                            ],
                        },
                        {
                            h: 'Look-alike pairs',
                            blocks: [
                                { t: 'p', x: 'Basal cell adenoma vs ACC; duct obstruction vs MEC; oncocytic lesion vs acinic cell carcinoma. [[src|CR5]]' },
                            ],
                        },
                    ],
                },
                {
                    t: 'table',
                    head: ['Milan category (2nd ed.)', 'Risk of malignancy'],
                    rows: [
                        ['Non-diagnostic', '15% [[src|MIL2]]'],
                        ['Non-neoplastic', '11% [[src|MIL2]]'],
                        ['Atypia of undetermined significance', '30% [[src|MIL2]]'],
                        ['Benign neoplasm', 'under 3% [[src|MIL2]]'],
                        ['SUMP (neoplasm of uncertain malignant potential)', '35% [[src|MIL2]]'],
                        ['Suspicious for malignancy', '83% [[src|MIL2]]'],
                        ['Malignant', 'over 98% [[src|MIL2]]'],
                    ],
                },
                { t: 'p', x: 'When cancer is suspected ASCO asks for neck ultrasound, contrast CT and/or MRI; FNA or core biopsy (core if FNA is inadequate) with a Milan report; MRI with diffusion when perineural or skull base spread is a concern; and PET/CT for advanced high-grade disease. [[src|A21]]' },
                { t: 'check', id: 'c1', q: 'A healthy adult has a 2-cm mobile superficial parotid mass and is booked for surgery. Will FNA change the plan?', a: 'Rarely. FNA earns its place when it could avoid surgery (lymphoma, inflammation, metastasis) or for counseling; here it informs more than it decides.' },
                { t: 'check', id: 'c2', q: 'Which FNA result is basaloid and benign-looking yet hides a cancer you must not miss?', a: 'Basal cell adenoma vs adenoid cystic carcinoma.' },
                { t: 'check', id: 'c3', q: 'Order these Milan categories by risk: benign neoplasm, SUMP, atypia, suspicious.', a: 'Benign neoplasm (under 3%), atypia (30%), SUMP (35%), suspicious (83%).' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q7', 'salivary-tumors:q8', 'salivary-tumors:q9'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['fna-imaging'] }],
        },
        {
            id: 'sal-pps',
            ref: [
                'Head_and_Neck/The parapharyngeal space is an inverted pyramid connecting peritonsillar, masticator, parotid, and retropharyngeal spaces',
                'Head_and_Neck/Parapharyngeal space fat and styloid process displacement vectors localize deep neck masses and differentiate parotid, neurogenic, and mucosal lesions',
            ],
            n: '1.5',
            title: 'The parapharyngeal space: which side of the styloid',
            blocks: [
                { t: 'p', x: 'The styloid divides the space. **Prestyloid** tumors push the internal carotid **posteriorly** and are mostly benign salivary tumors. **Poststyloid** tumors push it **anteriorly** and are mostly paragangliomas and nerve sheath tumors. [[src|AND27]]' },
                {
                    t: 'figure',
                    src: 'images/oksat/salivary-tumors/pps-compartments.svg',
                    alt: 'Three axial panels: a prestyloid tumor pushing the internal carotid back, a poststyloid tumor pushing it forward, and a deep lobe dumbbell squeezed through the stylomandibular tunnel.',
                    label: 'Figure 1.1',
                    cap: 'Which side of the styloid. Schematic axial views; Andersen (Cohen atlas Ch 27), RR deck, Cummings Review Ch 5.',
                },
                { t: 'p', x: 'Deep lobe tumors reach the space through the **stylomandibular tunnel**, between the mandible and the stylomandibular ligament, which gives the dumbbell its waist. Among poststyloid lesions, schwannomas enhance and paragangliomas show flow voids. MRI is preferred; FNA is often inconclusive and not mandatory. [[src|RR]] [[src|CR5]] [[src|AND27]]' },
                { t: 'check', id: 'c1', q: 'MRI shows the internal carotid pushed forward by a parapharyngeal mass. Which two tumor families lead the list?', a: 'Poststyloid: paraganglioma and nerve sheath tumor (schwannoma).' },
                { t: 'check', id: 'c2', q: 'What structure makes the waist of a deep lobe dumbbell tumor?', a: 'The stylomandibular ligament (the stylomandibular tunnel between it and the mandible).' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q11', 'salivary-tumors:q12'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['pps'] }],
        },
        {
            id: 'sal-pediatric',
            ref: [
                'Pediatrics/Infantile hemangiomas exhibit rapid neonatal proliferation followed by slow involution driven by GLUT-1 positivity',
            ],
            n: '1.6',
            title: 'Children',
            blocks: [
                { t: 'p', x: 'Hemangioma is the most common benign tumor of the parotid region in infants and children, and PA the most common benign epithelial tumor. A solid salivary mass in a child is more likely malignant than the same mass in an adult. [[src|P24]]' },
                { t: 'p', x: 'MEC is the most common salivary malignancy in adults and children; acinic cell carcinoma is second in children. FNA is most useful when a neoplasm is unlikely, as it often is in children. [[src|CR5]] [[src|RR]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Owner to confirm',
                    blocks: [
                        { t: 'p', x: 'The Cummings Pediatric chapter was not reread for this draft; its two claims here wait for the owner\'s check. [[src|P24]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Name the most common parotid-region tumor in an infant and the most common salivary malignancy in a child.', a: 'Hemangioma; mucoepidermoid carcinoma (acinic cell carcinoma second).' },
                { t: 'check', id: 'c2', q: 'Does a solid parotid mass in a 10-year-old carry more or less cancer risk than in a 40-year-old?', a: 'More: solid salivary masses in children are more likely malignant.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q13', 'salivary-tumors:q14'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['pediatric'] }],
        },
    ],
};
