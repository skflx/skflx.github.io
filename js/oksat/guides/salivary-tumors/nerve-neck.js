/* =============================================================
   Nerve, neck, radiotherapy, complications and recurrence
   OKSAT · Interactive learning · salivary-tumors · chapter 5
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'nerve-neck',
    title: 'Nerve, neck, radiotherapy and complications',
    kicker: '5 · Nerve, neck & aftercare',
    lede: 'The decisions that follow the diagnosis: keep or take the nerve, treat the neck or not, who gets radiotherapy, why chemotherapy is not routine, and the complications that get asked.',
    src: 'A21 · CR5 · RR · ARM92 · UPD',
    tldr: [
        'Nerve working and separable: keep it, accept a close margin, radiate. Nerve weak before surgery or encased: resect the involved branches and graft.',
        'Never sacrifice the nerve on an indeterminate frozen section.',
        'Elective neck for high grade or T3 to T4 (ASCO); a cN0 parotid primary takes levels II to IV.',
        'Postoperative radiotherapy for every resected ACC and for high grade, positive margins, perineural invasion, nodes, lymphovascular invasion or T3 to T4; no routine concurrent chemotherapy.',
        'Frey: parasympathetic regrowth into sweat glands (starch-iodine test). First bite: lost sympathetic input after deep lobe or parapharyngeal surgery.',
    ],
    sections: [
        {
            id: 'sal-nerve-management',
            ref: [
                'Head_and_Neck/Total parotidectomy with facial nerve sacrifice is indicated for direct malignant nerve invasion',
                'Head_and_Neck/Immediate facial nerve grafting with the great auricular or sural nerve restores facial reanimation',
            ],
            n: '5.1',
            title: 'Keep or take the facial nerve',
            blocks: [
                {
                    t: 'table',
                    head: ['Before surgery', 'At surgery', 'Do'],
                    rows: [
                        ['Nerve works', 'tumor peels off along a plane', 'preserve; a microscopic margin is accepted [[src|CR5]] [[src|A21]]'],
                        ['Nerve weak or paralyzed', 'branches involved', 'resect the involved branches to a negative margin [[src|CR5]] [[src|A21]]'],
                        ['Either', 'branches encased or grossly invaded by confirmed cancer', 'resect; reconstruct where possible [[src|A21]] [[src|UPD]]'],
                        ['Nerve works', 'frozen section indeterminate', 'do not sacrifice on that alone [[src|A21]]'],
                    ],
                },
                { t: 'p', x: 'ASCO sets no House-Brackmann threshold: impaired movement plus involvement is enough. Reconstruction options are primary neurorrhaphy, mastoid mobilization, or a cable graft from the great auricular, sural or ansa. [[src|A21]] [[src|CR5]]' },
                { t: 'check', id: 'c1', q: 'Normal facial function, and the cancer peels off the nerve. Keep or take?', a: 'Keep it; accept a close or microscopic margin and plan radiotherapy.' },
                { t: 'check', id: 'c2', q: 'Frozen section says "indeterminate" and the nerve works. Can that justify sacrifice?', a: 'No. ASCO: nerve resection should not rest on an indeterminate diagnosis alone.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q52', 'salivary-tumors:q53', 'facial-reanimation:q20'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['nerve-management'] }],
        },
        {
            id: 'sal-neck-adjuvant',
            n: '5.2',
            title: 'The neck and adjuvant therapy',
            blocks: [
                { t: 'p', x: 'ASCO: elective neck treatment for **high grade or T3 to T4**; a cN0 parotid primary takes **levels II to IV**; a positive neck takes the involved and at-risk levels, up to I to V. [[src|A21]]' },
                { t: 'p', x: 'Occult nodes in one older series: **12%** overall, **49%** in high grade vs **7%** in low or intermediate grade, **20%** at 4 cm or larger vs **4%** below; only grade and size mattered. Submandibular primaries carry more occult disease than minor glands or the parotid. [[src|ARM92]] [[src|RR]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'The RR deck lists levels I to IV for the parotid and triggers of over 4 cm, high grade or cN+; one review adds ACC. Occult-node figures range widely by series. Keyed: ASCO (high grade or T3 to T4; II to IV for cN0 parotid). Test the direction (grade and size drive occult disease), not a percentage. [[src|RR]] [[src|UPD]] [[src|A21]]' },
                    ],
                },
                {
                    t: 'table',
                    head: ['Postoperative radiotherapy (ASCO)', 'Strength'],
                    rows: [
                        ['All resected ACC', 'recommended [[src|A21]]'],
                        ['High grade, positive margins, perineural invasion, nodal metastases, lymphovascular invasion, T3 to T4', 'recommended [[src|A21]]'],
                        ['Close margins, intermediate grade', 'may be offered [[src|A21]]'],
                        ['Timing', 'start within 8 weeks [[src|A21]]'],
                        ['Perineural invasion', 'may cover the named nerve to the skull base [[src|A21]]'],
                        ['Modality', 'no heavy-particle preference over photon or electron [[src|A21]]'],
                    ],
                },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'The owner\'s vault notes teach radiotherapy with or without cisplatin for CexPA and SDC. ASCO: **no routine concurrent chemotherapy, and no adjuvant androgen receptor or HER2 therapy, outside a trial**. Keyed to ASCO. [[src|A21]]' },
                    ],
                },
                { t: 'p', x: 'For recurrent or metastatic disease ASCO allows lenvatinib or sorafenib for ACC; androgen receptor, HER2 and NTRK targets for other types (test androgen receptor in SDC, NTRK in secretory carcinoma); and no checkpoint inhibitors unless the tumor mutational burden is high or the tumor is microsatellite unstable. Neutrons improved locoregional control but not survival in an older trial of unresectable disease, with more toxicity. [[src|A21]] [[src|CR5]]' },
                { t: 'check', id: 'c1', q: 'Which two features trigger elective neck treatment under ASCO, and which levels for a cN0 parotid primary?', a: 'High grade or T3 to T4; levels II to IV.' },
                { t: 'check', id: 'c2', q: 'A small ACC is resected with clear margins. Radiotherapy, neck dissection, both or neither?', a: 'Radiotherapy (every resected ACC); no automatic neck dissection.' },
                { t: 'check', id: 'c3', q: 'Does an androgen receptor and HER2 positive SDC get adjuvant targeted therapy or concurrent chemotherapy?', a: 'Not outside a trial; radiotherapy is the adjuvant, and the targets are for recurrent or metastatic disease.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q54', 'salivary-tumors:q55', 'salivary-tumors:q56'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['neck-adjuvant'] }],
        },
        {
            id: 'sal-complications',
            ref: [
                'Head_and_Neck/Frey syndrome results from aberrant auriculotemporal reinnervation of sweat glands after parotidectomy',
                'Head_and_Neck/Intradermal botulinum toxin and topical aluminum chloride treat symptomatic Frey syndrome',
            ],
            n: '5.3',
            title: 'Complications',
            blocks: [
                {
                    t: 'table',
                    head: ['Complication', 'Mechanism', 'Management'],
                    rows: [
                        ['Facial weakness', 'traction or injury; immediate in about 46%, permanent in 1 to 4%, more after revision or extended surgery', 'expectant if the nerve is intact [[src|CR5]]'],
                        ['Frey syndrome', 'cut parotid parasympathetics regrow into sweat glands (sympathetic but cholinergic)', 'Minor starch-iodine test; antiperspirant, glycopyrrolate roll-on, botulinum toxin, tympanic neurectomy [[src|RR]] [[src|CR5]]'],
                        ['First-bite syndrome', 'lost sympathetic input after deep lobe or parapharyngeal surgery; myoepithelial cells hypersensitive to parasympathetic drive', 'botulinum toxin; most improve [[src|CR5]]'],
                        ['Sialocele, fistula', 'leak from residual gland', 'aspiration, pressure dressing, anticholinergics; botulinum toxin if persistent [[src|RR]] [[src|CR5]]'],
                    ],
                },
                { t: 'p', x: 'A thick skin flap and partial superficial parotidectomy best prevent symptomatic Frey syndrome; a sternocleidomastoid flap or implants did not change its incidence. [[src|RR]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'Frey incidence ranges from single digits to most patients, depending on the source and on whether it is asked about or tested. The number is not tested; the mechanism and prevention are. [[src|CR5]] [[src|RR]] [[src|ALB12]]' },
                    ],
                },
                { t: 'p', x: 'A prospective series of 132 superficial parotidectomies for benign tumors found palsy in **40.2%** on day 1, **28.3%** at 2 weeks, **3.9%** at 6 months and **1.6%** at 12 months. [[src|RRP]]' },
                {
                    t: 'figure',
                    src: 'images/oksat/salivary-tumors/frey-mechanism.webp',
                    alt: 'Diagram: normally sympathetic fibers go to sweat glands and parasympathetic fibers to the parotid; after surgery, cut parasympathetic fibers regrow into the sweat-gland pathway.',
                    cap: 'Proposed mechanism of Frey syndrome. From Alisa Phillips\' resident review deck (2026), used with the owner\'s permission; original source not credited in the deck.',
                },
                { t: 'check', id: 'c1', q: 'Sweating over the cheek with meals: mechanism and confirming test?', a: 'Frey syndrome: parasympathetic fibers regrow into sweat glands; Minor starch-iodine test.' },
                { t: 'check', id: 'c2', q: 'Cramping pain with the first bite after parapharyngeal surgery: what was lost?', a: 'Sympathetic input to the parotid, leaving its myoepithelial cells hypersensitive.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q57', 'salivary-tumors:q58', 'salivary-tumors:q77'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['complications'] }],
        },
        {
            id: 'sal-recurrent-pa',
            ref: [
                'Head_and_Neck/Pleomorphic adenoma requires superficial parotidectomy with a cuff of normal tissue to prevent pseudopod recurrence',
            ],
            n: '5.4',
            title: 'Recurrent pleomorphic adenoma',
            blocks: [
                { t: 'p', x: 'Recurrent PA comes from capsular tear or spillage, pseudopodia and multifocality, and typically returns as **multiple nodules in the scar bed**. Image with MRI. Options climb a ladder: observation, local resection, nerve sacrifice, wide-field resection, radiotherapy. [[src|RR]]' },
                { t: 'p', x: 'If the capsule ruptures at the first operation, irrigate extensively (Burkey). Permanent weakness is more likely after revision surgery. [[src|AND27]] [[src|CR5]]' },
                {
                    t: 'figure',
                    src: 'images/oksat/salivary-tumors/recurrent-pa-mri.webp',
                    alt: 'Coronal MRI: a multinodular grape-like cluster of recurrent pleomorphic adenoma in the parotid bed.',
                    cap: 'Multinodular recurrence on MRI. From Alisa Phillips\' resident review deck (2026), used with the owner\'s permission; original source not credited in the deck.',
                },
                { t: 'check', id: 'c1', q: 'Why is a recurrent PA usually several nodules rather than one?', a: 'It seeds from spillage, residual pseudopodia and multifocality across the scar bed.' },
                { t: 'check', id: 'c2', q: 'What should be done the moment a PA capsule tears in the field?', a: 'Irrigate extensively, finish the excision and record it for follow-up.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q62', 'salivary-tumors:q64', 'salivary-tumors:q70'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['recurrent-pa'] }],
        },
    ],
};
