/* =============================================================
   Pediatric obstructive sleep apnea
   OKSAT · Interactive learning · pediatric-osa · chapter 0
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   Plan: plans/quiz/2026-12-14-peds-osa.md. Claims: plans/quiz/claims/peds-osa.md.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'start',
    title: 'Pediatric Obstructive Sleep Apnea',
    kicker: 'Start here',
    lede: 'Why children obstruct, how their sleep studies are read, who needs a study before tonsillectomy, what CHAT showed, who stays overnight, and where OSA hides after T&A, with the adult contrast throughout.',
    intro: [
        {
            t: 'cards',
            cols: 1,
            items: [
                {
                    h: 'Cummings Pediatric Otolaryngology 2021',
                    blocks: [
                        { t: 'p', x: '**Goldstein, Ch. 3, Evaluation and Management of Pediatric Obstructive Sleep Apnea.** Core source and keyed on every pediatric question: spectrum, pathogenesis, Box 3.2 PSG values, AAP vs AAO-HNS, CHAT, medical therapy, T&A outcomes, perioperative risk, syndromes, DISE and salvage surgery. Tag **CP3**.' },
                    ],
                },
                {
                    h: 'AAO-HNS tonsillectomy guideline update, 2019',
                    blocks: [
                        { t: 'p', x: '**Mitchell et al., Otolaryngol Head Neck Surg 2019;160:187–205 (PMID 30921525).** Newer than the 2011 guideline that CP3 cites: adds age under 2 to the PSG list; admission, analgesia, steroid, antibiotic and codeine statements. Tag **CPG 2019**.' },
                    ],
                },
                {
                    h: 'CHAT, 2013',
                    blocks: [
                        { t: 'p', x: '**Marcus et al., N Engl J Med 2013;368:2366–76 (PMID 23692173).** The randomized trial of early T&A vs watchful waiting. Tag **CHAT**.' },
                    ],
                },
                {
                    h: 'Miller and Kim, OHSU teaching notes, 2025',
                    blocks: [
                        { t: 'p', x: 'Local faculty notes on intracapsular vs total tonsillectomy, regrowth and revision rates, and the Doernbecher postoperative protocol. Tag **MK**.' },
                    ],
                },
                {
                    h: 'Dr. Lam, diagnosis of sleep apnea, 2025',
                    blocks: [
                        { t: 'p', x: 'Adult OSA teaching notes (Friedman staging, DISE and VOTE, AASM home testing). Used only for the adult contrast. Tag **LAM**.' },
                    ],
                },
            ],
        },
        {
            t: 'call',
            k: 'trap',
            label: 'Currency check',
            blocks: [
                { t: 'p', x: 'Checked 2026-12. CP3 cites the 2011 AAO-HNS guideline; where the 2019 update differs (age under 2 for PSG), the 2019 statement is keyed. PATS, the trial in mild SDB that CP3 lists as ongoing, is not taught here. Where sources disagree, a **Source conflict** box gives the keyed rule.' },
            ],
        },
        { t: 'h', x: 'How to use it' },
        {
            t: 'ul',
            items: [
                'Each section teaches, asks you to predict before revealing (**Check yourself**), puts module questions in front of you, and links to drill that concept.',
                'Questions come from two modules: **Pediatric OSA** (this quiz) and **Tubes & Tonsils** (the OR primer, reused in place rather than copied).',
                'Five figures carry the high-yield numbers: the scoring thresholds, the two age peaks, the PSG and admission pathway, CHAT, and the sites of persistent OSA.',
            ],
        },
        { t: 'h', x: 'Rate yourself first (optional)' },
        {
            t: 'table',
            head: ['Chapter', 'Draw it cold', 'Blurry', 'Never learned'],
            rows: [
                ['1 Mechanism, presentation and the sleep study', '', '', ''],
                ['2 Who gets a PSG, CHAT and treatment', '', '', ''],
                ['3 Perioperative safety and persistent OSA', '', '', ''],
            ],
        },
    ],
};
