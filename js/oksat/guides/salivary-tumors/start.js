/* =============================================================
   Salivary gland tumors and malignancy
   OKSAT · Interactive learning · salivary-tumors · chapter 0
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   Plan: plans/quiz/2026-12-21-salivary-tumors.md. Claims: plans/quiz/claims/salivary-tumors.md.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'start',
    title: 'Salivary Gland Tumors and Malignancy',
    kicker: 'Start here',
    lede: 'Working up a salivary mass, telling benign from malignant, and what each answer changes in the operation: extent, the facial nerve, the neck and radiotherapy. Built around Dr. Andersen\'s own parotid, submandibular and parapharyngeal chapters.',
    intro: [
        {
            t: 'cards',
            cols: 1,
            items: [
                {
                    h: 'Andersen, Cohen and Clayman Atlas of Head & Neck Surgery, 2011',
                    blocks: [
                        { t: 'p', x: '**Ch 24 Superficial Parotidectomy, Ch 25 Submandibular Gland Excision, Ch 27 Parapharyngeal Space Tumor**, all written by Dr. Andersen with commentary from Eisele, Kraus, Friedlander and Burkey. Faculty source: keyed on every operative question. [[src|AND24]] [[src|AND25]] [[src|AND27]]' },
                    ],
                },
                {
                    h: 'ASCO guideline on salivary gland malignancy, 2021',
                    blocks: [
                        { t: 'p', x: '**Geiger et al., J Clin Oncol 2021.** Keyed for extent of resection, nerve, neck, radiotherapy and systemic therapy, by recommendation number. [[src|A21]]' },
                    ],
                },
                {
                    h: 'OHSU resident review deck, 2024',
                    blocks: [
                        { t: 'p', x: '**Salivary Gland Disease & Surgery** (Colcord). Anatomy, tumor types, landmarks, neck and complications. [[src|RR]]' },
                    ],
                },
                {
                    h: 'Cummings Review of Otolaryngology, 2017, and Cummings Pediatric, 2021',
                    blocks: [
                        { t: 'p', x: 'Board-review text for work-up, pathology, prognosis and complications (Ch 5), and salivary disease in children (Ch 24). [[src|CR5]] [[src|P24]]' },
                    ],
                },
                {
                    h: 'Classification, cytology and trials, 1992 to 2025',
                    blocks: [
                        { t: 'p', x: 'WHO 2022 salivary update, the Milan cytology system (2nd ed.), AJCC 8 staging, and the studies behind the numbers: Armstrong 1992 (occult nodes), Albergotti 2012 and Salzano 2025 (extracapsular dissection), Boon 2018 (salivary duct carcinoma). [[src|WHO22]] [[src|MIL2]] [[src|AJCC8]] [[src|ARM92]] [[src|ALB12]] [[src|ECD]] [[src|BOON18]]' },
                    ],
                },
            ],
        },
        {
            t: 'call',
            k: 'trap',
            label: 'Currency check',
            blocks: [
                { t: 'p', x: 'Checked 2026-12. The atlas is from 2011; where Dr. Andersen\'s practice has changed (he now monitors the facial nerve when he dissects it), his current practice is keyed. Where the RR deck and older texts disagree with ASCO 2021 (neck levels, elective neck triggers, adjuvant chemotherapy), ASCO is keyed and a **Source conflict** box says so. Tumor names follow WHO 2022, with the old name once in parentheses.' },
            ],
        },
        { t: 'h', x: 'How to use it' },
        {
            t: 'ul',
            items: [
                'Each section teaches, asks you to predict before revealing (**Check yourself**), puts module questions in front of you, and links to drill that concept.',
                'The thread through every chapter is **benign vs malignant, and what each changes in the operation**: extent, nerve, neck, radiotherapy.',
                'Three figures carry the operative anatomy: finding the trunk, the parapharyngeal space, and the extent ladder.',
            ],
        },
        { t: 'h', x: 'Rate yourself first (optional)' },
        {
            t: 'table',
            head: ['Chapter', 'Draw it cold', 'Blurry', 'Never learned'],
            rows: [
                ['1 Approach to a salivary mass', '', '', ''],
                ['2 Benign tumors', '', '', ''],
                ['3 Malignant tumors', '', '', ''],
                ['4 The operation', '', '', ''],
                ['5 Nerve, neck, radiotherapy and complications', '', '', ''],
            ],
        },
    ],
};
