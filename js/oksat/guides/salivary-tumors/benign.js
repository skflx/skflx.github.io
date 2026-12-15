/* =============================================================
   Benign tumors
   OKSAT · Interactive learning · salivary-tumors · chapter 2
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'benign',
    title: 'Benign tumors',
    kicker: '2 · Benign tumors',
    lede: 'Pleomorphic adenoma and why it is never shelled out, Warthin tumor and why it can be watched, and the monomorphic look-alikes.',
    src: 'RR · ALB12 · ECD · UPD · CR5',
    tldr: [
        'PA has pseudopodia beyond the capsule in about a quarter, so enucleation recurs; superficial, partial superficial and extracapsular dissection are all accepted for a small mobile superficial tumor.',
        'Untreated PA can turn malignant, and the risk climbs with time; observation is favored only at advanced age.',
        'Warthin tumor: older smoker, parotid tail, often multifocal or bilateral, hot on pertechnetate; observation is acceptable.',
        'Monomorphic adenomas have one cell type; basal cell adenoma mimics ACC, canalicular adenoma lives in the upper lip.',
    ],
    sections: [
        {
            id: 'sal-pleomorphic-adenoma',
            ref: [
                'Head_and_Neck/Pleomorphic adenoma requires superficial parotidectomy with a cuff of normal tissue to prevent pseudopod recurrence',
            ],
            n: '2.1',
            title: 'Pleomorphic adenoma',
            blocks: [
                { t: 'p', x: 'PA (benign mixed tumor) is the most common salivary neoplasm: painless, slow, usually in the tail or superficial lobe of the parotid. It is biphasic, epithelial and myoepithelial cells in a chondromyxoid stroma. [[src|RR]] [[src|SGN]]' },
                {
                    t: 'call',
                    k: 'mech',
                    label: 'Why enucleation fails',
                    blocks: [
                        { t: 'p', x: 'About **one quarter** of PAs have satellite nodules or pseudopodia beyond the capsule. Shelling the tumor leaves them behind, and recurrence follows from them, from capsular tears and spillage, and from multifocality. [[src|RR]]' },
                    ],
                },
                {
                    t: 'table',
                    head: ['Operation', 'Recurrence', 'Transient weakness', 'Frey syndrome'],
                    rows: [
                        ['Extracapsular dissection', 'not different', '8.0%', '4.5% [[src|ALB12]]'],
                        ['Superficial parotidectomy', 'not different', '20.4%', '26.1% [[src|ALB12]]'],
                    ],
                },
                { t: 'p', x: 'A 2025 meta-analysis agrees and suits extracapsular dissection to mobile superficial PAs up to **3 cm**; it needs a margin of about **4 to 5 mm**, and partial superficial parotidectomy is the option when it is unsuitable. [[src|ECD]] [[src|UPD]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'Cummings Review and the vault note teach superficial parotidectomy; the extracapsular series favor smaller, superficial tumors (selection bias). Keyed: superficial, partial superficial and extracapsular dissection are all acceptable for a small mobile superficial PA; **enucleation is the wrong answer**. [[src|CR5]] [[src|ALB12]]' },
                    ],
                },
                { t: 'p', x: 'Untreated, the transformation risk climbs: about **1.5%** at 5 years and about **10%** at 15 years. In a decision model, observation and surgery were similar from about age 70, and observation was favored only from about **88.5** (superficial lobe) or **83.4** (deep lobe). [[src|RR]]' },
                { t: 'p', x: 'Its signature gene is **PLAG1** (pleomorphic adenoma gene 1), with **HMGA2** second. It is also the most common tumor of the lacrimal gland; in minor glands it favors the hard palate, then the upper lip. [[src|RRP]]' },
                {
                    t: 'figure',
                    src: 'images/oksat/salivary-tumors/pleomorphic-adenoma-histology.webp',
                    alt: 'H&E: pale blue chondromyxoid stroma beside epithelial ducts and myoepithelial cells.',
                    cap: 'Pleomorphic adenoma: biphasic, epithelial and myoepithelial cells in a chondromyxoid stroma. From Alisa Phillips\' resident review deck (2026), used with the owner\'s permission; original source not credited in the deck.',
                },
                { t: 'check', id: 'c1', q: 'Why does a shelled-out PA come back?', a: 'Pseudopodia and satellite nodules beyond the capsule (about a quarter of tumors) are left behind; spillage and multifocality add to it.' },
                { t: 'check', id: 'c2', q: 'Name three acceptable operations for a 2-cm mobile superficial PA, and the one that is not.', a: 'Superficial parotidectomy, partial superficial parotidectomy, extracapsular dissection; not enucleation.' },
                { t: 'check', id: 'c3', q: 'A 45-year-old with a PA asks to watch it. What does time do to the risk?', a: 'It rises: about 1.5% at 5 years and 10% at 15 years; observation is favored only at advanced age.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q15', 'salivary-tumors:q16', 'salivary-tumors:q17'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['pleomorphic-adenoma'] }],
        },
        {
            id: 'sal-warthin',
            ref: [
                'Head_and_Neck/Warthin tumor presents as a cystic parotid neoplasm associated with smoking and bilateral occurrence',
            ],
            n: '2.2',
            title: 'Warthin tumor',
            blocks: [
                { t: 'p', x: 'Warthin tumor (papillary cystadenoma lymphomatosum) occurs almost only in the parotid, usually the tail. It is the second most common benign salivary tumor, linked to smoking, multifocal in up to **20%** and bilateral in about **10%**. [[src|RRP]] [[src|OWN]]' },
                { t: 'p', x: 'Its oncocytes are packed with mitochondria, so it takes up Tc-99m pertechnetate and FDG. Histology: a double layer of oncocytes, papillae, lymphoid stroma and cysts. It can be observed if asymptomatic, or excised. [[src|RR]]' },
                {
                    t: 'table',
                    head: ['', 'PA', 'Warthin', 'Basal cell adenoma'],
                    rows: [
                        ['Patient', 'any age', 'older smoker', 'adult [[src|RR]]'],
                        ['Where', 'tail or superficial lobe', 'tail; multifocal or bilateral', 'parotid [[src|RR]]'],
                        ['Clue', 'bright T2, enhancing', 'bright T2, non-enhancing; hot scan', 'mimics solid ACC [[src|CR5]] [[src|RR]]'],
                        ['Plan', 'resect with a cuff', 'observe or excise', 'resect [[src|RR]]'],
                    ],
                },
                { t: 'p', x: 'Other names: **papillary cystadenoma lymphomatosum** and **adenolymphoma**, which describe its histology. It is occasionally found inside cervical nodes, supporting origin from salivary tissue trapped in nodes. [[src|RRP]]' },
                {
                    t: 'figure',
                    src: 'images/oksat/salivary-tumors/warthin-histology.webp',
                    alt: 'Low-power H&E: papillary fronds of pink epithelium lining cystic spaces, each with a dense lymphoid core.',
                    cap: 'Warthin tumor: oncocytic papillae over lymphoid stroma. From Alisa Phillips\' resident review deck (2026), used with the owner\'s permission; original source not credited in the deck.',
                },
                { t: 'check', id: 'c1', q: 'Which parotid tumor lights up on a pertechnetate scan, and why?', a: 'Warthin tumor; its oncocytes are rich in mitochondria.' },
                { t: 'check', id: 'c2', q: 'An older smoker has bilateral soft parotid masses. What is the leading diagnosis and is surgery mandatory?', a: 'Warthin tumor; no, it can be observed if asymptomatic.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q10', 'salivary-tumors:q19', 'salivary-tumors:q20'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['warthin'] }],
        },
        {
            id: 'sal-other-benign',
            ref: [
                'Head_and_Neck/Head and neck manifestations of HIV encompass Kaposi sarcoma, benign lymphoepithelial cysts of the parotid, and opportunistic infections',
            ],
            n: '2.3',
            title: 'Monomorphic adenomas and cysts',
            blocks: [
                { t: 'p', x: 'Monomorphic adenomas have one cell type: **basal cell adenoma** (mimics solid ACC), **canalicular adenoma** (upper lip minor glands, often multifocal), **oncocytoma** and **myoepithelioma**. [[src|RR]]' },
                { t: 'p', x: 'In a patient with HIV, bilateral cystic parotid enlargement is usually benign lymphoepithelial cysts. [[src|CLAY]]' },
                { t: 'p', x: '**Oncocytoma** is benign but can mimic malignancy; rule out metastatic renal cell carcinoma and oncocytic (formerly Hurthle cell) thyroid carcinoma. [[src|RRP]]' },
                {
                    t: 'figure',
                    src: 'images/oksat/salivary-tumors/lymphoepithelial-cyst-histology.webp',
                    alt: 'H&E of a benign lymphoepithelial cyst: cyst (C) lined by epithelium (E) within dense lymphoid tissue (L).',
                    cap: 'Benign lymphoepithelial cyst, the bilateral cystic parotid lesion of HIV. From Alisa Phillips\' resident review deck (2026), used with the owner\'s permission; original source not credited in the deck.',
                },
                {
                    t: 'figure',
                    src: 'images/oksat/salivary-tumors/oncocytoma-histology.webp',
                    alt: 'H&E: sheets of large cells with abundant granular pink cytoplasm.',
                    cap: 'Oncocytoma: granular eosinophilic cytoplasm from mitochondrial hyperplasia. From Alisa Phillips\' resident review deck (2026), used with the owner\'s permission; original source not credited in the deck.',
                },
                { t: 'check', id: 'c1', q: 'An older adult has a submucosal nodule of the upper lip. Which benign salivary tumor leads?', a: 'Canalicular adenoma.' },
                { t: 'check', id: 'c2', q: 'A young adult has bilateral cystic parotid swelling. What test do you send first?', a: 'HIV; benign lymphoepithelial cysts are the likely cause.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q21', 'salivary-tumors:q22', 'salivary-tumors:q75'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['other-benign'] }],
        },
    ],
};
