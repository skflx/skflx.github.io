/* =============================================================
   Malignant tumors
   OKSAT · Interactive learning · salivary-tumors · chapter 3
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'malignant',
    title: 'Malignant tumors',
    kicker: '3 · Malignant tumors',
    lede: 'The cancers that get tested, sorted by what decides their behavior: grade, nerves, nodes and markers. Then staging and prognosis.',
    src: 'RR · CR5 · WHO22 · BOON18 · AJCC8 · A21',
    tldr: [
        'MEC is the most common salivary cancer; grade (cystic and mucous vs solid and squamoid) decides its behavior; CRTC1-MAML2.',
        'ACC: palate and minor glands, perineural invasion in about 70 to 75%, few nodes, late lung metastases; solid pattern is worst; MYB-NFIB.',
        'Low-grade others: acinic cell carcinoma (parotid, local recurrence), polymorphous adenocarcinoma (palate junction), secretory carcinoma (ETV6-NTRK3).',
        'SDC: elderly men, androgen receptor positive, HER2 in about a third, early nodes. Carcinoma ex PA: an old lump that suddenly grows.',
        'Squamous carcinoma in the parotid is usually metastatic skin cancer; Sjogren raises the risk of MALT lymphoma.',
        'AJCC 8: facial nerve, skin, mandible or ear canal is T4a; skull base, pterygoid plates or carotid encasement is T4b.',
    ],
    sections: [
        {
            id: 'sal-mec',
            ref: [
                'Head_and_Neck/Mucoepidermoid carcinoma is graded by AFIP Brandwein criteria and driven by CRTC1-MAML2 translocation',
            ],
            n: '3.1',
            title: 'Mucoepidermoid carcinoma',
            blocks: [
                { t: 'p', x: 'MEC is the most common salivary malignancy, usually parotid, built from mucous, intermediate and squamoid (epidermoid) cells. It carries the CRTC1-MAML2 fusion, t(11;19) (older name MECT1). [[src|RR]] [[src|CR5]] [[src|WHO22]]' },
                {
                    t: 'table',
                    head: ['Grade', 'Looks like', 'Behaves like'],
                    rows: [
                        ['Low', 'mucous cells, cystic', 'indolent; low occult-node risk [[src|RR]]'],
                        ['High', 'squamoid, solid, few cysts', 'high occult-node risk; more locoregional failure [[src|RR]] [[src|CR5]]'],
                    ],
                },
                { t: 'p', x: 'Treatment is surgery, with radiotherapy for high grade, positive margins or nodes. On a small biopsy, necrotizing sialometaplasia of the palate and adenosquamous carcinoma can mimic MEC; on FNA, so can duct obstruction. [[src|RR]] [[src|CR5]]' },
                {
                    t: 'figure',
                    src: 'images/oksat/salivary-tumors/mec-histology.webp',
                    alt: 'Two H&E panels: mucin-filled cysts lined by mucous, intermediate and epidermoid cells, and a more solid area.',
                    cap: 'Mucoepidermoid carcinoma. From Alisa Phillips\' resident review deck (2026), used with the owner\'s permission; original source not credited in the deck.',
                },
                { t: 'check', id: 'c1', q: 'Which features make an MEC high grade?', a: 'Squamoid (epidermoid) cells in solid sheets with few cysts.' },
                { t: 'check', id: 'c2', q: 'A palatal ulcer biopsy reads "MEC". Which benign mimic should be excluded?', a: 'Necrotizing sialometaplasia.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q23', 'salivary-tumors:q24', 'salivary-tumors:q25'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['mec'] }],
        },
        {
            id: 'sal-acc',
            ref: [
                'Head_and_Neck/Adenoid cystic carcinoma exhibits prominent perineural invasion and late distant hematogenous metastasis',
            ],
            n: '3.2',
            title: 'Adenoid cystic carcinoma',
            blocks: [
                { t: 'p', x: 'ACC is about **10%** of salivary malignancies; it is most common in minor glands (palate), then submandibular and sublingual, and is the most common sinonasal salivary cancer. Perineural invasion is seen in about **70 to 75%**. Nodes are uncommon (except from the submandibular gland); growth is slow and distant metastases, mostly lung, come late. It carries MYB-NFIB, t(6;9). [[src|RR]] [[src|CR5]]' },
                {
                    t: 'ol',
                    items: [
                        'Tubular: best [[src|RR]]',
                        'Cribriform ("Swiss cheese") [[src|RR]]',
                        'Solid: worst; more than 30% solid is grade III [[src|RR]]',
                    ],
                },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'One review lists ACC as a trigger for elective neck dissection; the RR deck lists it as low occult-node risk, and ASCO\'s triggers are high grade or T3 to T4. Keyed: ACC is not an automatic neck dissection, but every resected ACC gets postoperative radiotherapy. [[src|UPD]] [[src|RR]] [[src|A21]]' },
                    ],
                },
                { t: 'p', x: 'Perineural invasion is seen in about **70 to 75%**; metastases are usually distant, most often lung, and nodes are uncommon except in solid tumors. [[src|RRP]]' },
                {
                    t: 'figure',
                    src: 'images/oksat/salivary-tumors/acc-patterns.webp',
                    alt: 'Three H&E panels: A tubular, B cribriform, C solid.',
                    cap: 'Adenoid cystic carcinoma: tubular, cribriform, solid, from best to worst prognosis. From Alisa Phillips\' resident review deck (2026), used with the owner\'s permission; original source not credited in the deck.',
                },
                { t: 'check', id: 'c1', q: 'Order the ACC patterns from best to worst.', a: 'Tubular, cribriform, solid (over 30% solid is grade III).' },
                { t: 'check', id: 'c2', q: 'Fifteen years after treatment for ACC, where is failure most likely to show up?', a: 'Distant, usually the lung; ACC metastasizes late.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q26', 'salivary-tumors:q27', 'salivary-tumors:q28'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['acc'] }],
        },
        {
            id: 'sal-low-grade-others',
            ref: [
                'Head_and_Neck/Acinic cell carcinoma presents as an indolent low-grade parotid neoplasm with serous acinar differentiation',
                'Head_and_Neck/Salivary clear cell neoplasms comprise a challenging diagnostic spectrum characterized by distinct immunohistochemical profiles and recurrent gene fusions',
            ],
            n: '3.3',
            title: 'Acinic cell, polymorphous and secretory carcinoma',
            blocks: [
                {
                    t: 'table',
                    head: ['Tumor', 'Where', 'Behavior', 'Marker'],
                    rows: [
                        ['Acinic cell carcinoma', 'parotid in about 90%; occasionally bilateral', 'mostly low grade; local recurrence more than regional', '2nd most common in children [[src|RR]] [[src|CR5]]'],
                        ['Polymorphous adenocarcinoma (formerly polymorphous low-grade adenocarcinoma)', 'minor glands, hard and soft palate junction', 'low grade; perineural spread possible; 2nd most common minor-gland carcinoma', '[[src|RR]] [[src|CR5]] [[src|WHO22]]'],
                        ['Secretory carcinoma', 'salivary glands', 'fusion-defined (WHO 2022)', 'ETV6-NTRK3; NTRK-targetable [[src|WHO22]]'],
                    ],
                },
                { t: 'p', x: 'WHO 2022 removed non-salivary-specific entities (hemangioma, lipoma, lymphoma) from the salivary chapter and added fusion-defined tumors. In recurrent or metastatic disease ASCO asks for NTRK testing in secretory carcinoma. [[src|WHO22]] [[src|A21]]' },
                { t: 'p', x: 'Polymorphous adenocarcinoma shows a concentric whorled, "eye of the storm" pattern and is about twice as common in women. [[src|RRP]]' },
                {
                    t: 'figure',
                    src: 'images/oksat/salivary-tumors/pac-histology.webp',
                    alt: 'H&E: uniform cells in cords and tubules whorling around a nerve (N).',
                    cap: 'Polymorphous adenocarcinoma whorling around a nerve. From Alisa Phillips\' resident review deck (2026), used with the owner\'s permission; original source not credited in the deck.',
                },
                { t: 'check', id: 'c1', q: 'Which low-grade palatal carcinoma is not ACC but can also spread along nerves?', a: 'Polymorphous adenocarcinoma, at the junction of the hard and soft palate.' },
                { t: 'check', id: 'c2', q: 'Which fusion defines secretory carcinoma, and why does it matter?', a: 'ETV6-NTRK3; it makes the tumor a candidate for an NTRK inhibitor.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q29', 'salivary-tumors:q30', 'salivary-tumors:q31'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['low-grade-others'] }],
        },
        {
            id: 'sal-high-grade',
            ref: [
                'Head_and_Neck/Salivary duct carcinoma is an aggressive high-grade malignancy expressing androgen receptors and HER2',
                'Head_and_Neck/Carcinoma ex pleomorphic adenoma arises from longstanding benign mixed tumors and is stratified by capsular invasion into noninvasive, minimally invasive, and widely invasive subtypes',
            ],
            n: '3.4',
            title: 'Salivary duct carcinoma and carcinoma ex PA',
            blocks: [
                { t: 'p', x: 'SDC is high grade by definition and resembles breast ductal carcinoma; it affects elderly men, is androgen receptor positive with a HER2-positive subset, and is ER and PR negative. In 177 patients: androgen receptor positive about **96%**, HER2 about **29%**, node-positive at diagnosis about **68%**; the number of positive nodes predicted survival. [[src|CR5]] [[src|BOON18]]' },
                { t: 'p', x: 'Carcinoma ex PA is the most common malignant mixed tumor: rapid growth of a long-standing mass, treated with surgery and postoperative radiotherapy, with poor survival. A metastasizing PA has benign histology yet metastasizes. [[src|RR]]' },
                {
                    t: 'call',
                    k: 'pearl',
                    label: 'The high-grade group',
                    blocks: [
                        { t: 'p', x: 'High-grade MEC, solid ACC, SDC, SCC, adenocarcinoma NOS and undifferentiated carcinoma fail locoregionally more often; CexPA, SDC, high-grade MEC, SCC, adenocarcinoma NOS and undifferentiated carcinoma carry the high occult-node risk. [[src|CR5]] [[src|RR]]' },
                    ],
                },
                {
                    t: 'figure',
                    src: 'images/oksat/salivary-tumors/sdc-histology.webp',
                    alt: 'H&E: large ducts of pleomorphic tumor cells with central comedo necrosis.',
                    cap: 'Salivary duct carcinoma: intraductal growth with comedo necrosis, like high-grade breast ductal carcinoma. From Alisa Phillips\' resident review deck (2026), used with the owner\'s permission; original source not credited in the deck.',
                },
                { t: 'check', id: 'c1', q: 'Elderly man, fast hard parotid mass, nodes, ductal histology. Which two markers do you ask for?', a: 'Androgen receptor (positive in nearly all) and HER2 (about a third).' },
                { t: 'check', id: 'c2', q: 'A parotid lump present for 20 years has grown fast for 3 months. What is the worry?', a: 'Carcinoma ex pleomorphic adenoma.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q32', 'salivary-tumors:q33', 'salivary-tumors:q18'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['high-grade'] }],
        },
        {
            id: 'sal-secondary',
            ref: [
                'Head_and_Neck/High-risk cutaneous squamous cell carcinoma drains first to parotid and perifacial nodal basins',
                'Head_and_Neck/Sjogren syndrome causes autoimmune sicca with parotid enlargement and markedly elevated MALT lymphoma risk',
            ],
            n: '3.5',
            title: 'Metastatic skin cancer and lymphoma',
            blocks: [
                { t: 'p', x: 'SCC in the parotid is usually **metastatic cutaneous SCC**, typically within a year of the index lesion. Risk factors: size over **2 cm**, thickness over **4 mm**, recurrence, perineural invasion, and a preauricular or ear site. Treatment is parotidectomy, neck dissection and postoperative radiotherapy. [[src|RR]]' },
                { t: 'p', x: 'Sjogren patients (SS-A, SS-B) are at higher risk of parotid lymphoma, and MALT lymphoma is the most common extranodal type. FNA earns its place here, because lymphoma does not need a parotidectomy. [[src|RR]] [[src|CR5]]' },
                {
                    t: 'figure',
                    src: 'images/oksat/salivary-tumors/malt-histology.webp',
                    alt: 'H&E: sheets of small lymphoid cells effacing the gland, arrows on lymphoepithelial lesions.',
                    cap: 'MALT lymphoma of the parotid, the lymphoma of Sjogren syndrome. From Alisa Phillips\' resident review deck (2026), used with the owner\'s permission; original source not credited in the deck.',
                },
                { t: 'check', id: 'c1', q: 'A parotid biopsy shows SCC. What do you examine before calling it a primary?', a: 'The scalp, ear and face skin, and the history of prior skin cancers: most parotid SCC is metastatic cutaneous SCC.' },
                { t: 'check', id: 'c2', q: 'Which lymphoma does Sjogren syndrome predispose to?', a: 'MALT lymphoma.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q34', 'salivary-tumors:q35'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['secondary'] }],
        },
        {
            id: 'sal-staging-prognosis',
            ref: [
                'Head_and_Neck/Total parotidectomy with facial nerve sacrifice is indicated for direct malignant nerve invasion',
            ],
            n: '3.6',
            title: 'Staging and prognosis',
            blocks: [
                {
                    t: 'table',
                    head: ['AJCC 8 (major glands)', 'Definition'],
                    rows: [
                        ['T1', 'up to 2 cm, no extraparenchymal extension [[src|AJCC8]]'],
                        ['T2', 'over 2 to 4 cm, no extraparenchymal extension [[src|AJCC8]]'],
                        ['T3', 'over 4 cm, or extraparenchymal extension [[src|AJCC8]]'],
                        ['T4a', 'skin, mandible, ear canal, facial nerve [[src|AJCC8]]'],
                        ['T4b', 'skull base, pterygoid plates, carotid encasement [[src|AJCC8]]'],
                    ],
                },
                { t: 'p', x: 'Extraparenchymal extension counts only when clinical or macroscopic. AJCC 8 adds extranodal extension (ENE) to the N category. [[src|AJCC8]]' },
                { t: 'p', x: 'Prognosis is worse with submandibular or minor gland site, larger size, age over 50, facial palsy or pain, high grade, perineural or bone invasion, and positive margins. [[src|CR5]]' },
                { t: 'p', x: 'Other features linked to nodal metastasis or worse outcome: submandibular or sublingual primary, T3 or T4, age over 50, facial palsy or pain, perineural or bone invasion, positive margins, high Ki-67 (adenoid cystic, mucoepidermoid) and HER2 overexpression (salivary duct, mucoepidermoid). [[src|RRP]]' },
                { t: 'check', id: 'c1', q: 'A 3-cm parotid cancer invades the facial nerve. What is its T category?', a: 'T4a; nerve invasion overrides size.' },
                { t: 'check', id: 'c2', q: 'Which three findings make a salivary cancer T4b?', a: 'Skull base invasion, pterygoid plate invasion, carotid encasement.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q36', 'salivary-tumors:q37', 'salivary-tumors:q38'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['staging-prognosis'] }],
        },
    ],
};
