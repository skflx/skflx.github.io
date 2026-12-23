/* =============================================================
   Scalp reconstruction after melanoma excision
   OKSAT · Interactive learning · scalp-reconstruction · chapter 0
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'start',
    review: 'draft',
    title: 'Scalp reconstruction after melanoma excision',
    kicker: 'Start here',
    lede: 'The scalp is stiff, vascular and hard to close. Melanoma adds two rules: the margin must be known before tissue is moved, and the nodes must be mapped before drainage is disturbed.',
    intro: [
        { t: 'h', x: 'Know these cold' },
        { t: 'ul', items: [
            'Ask three things first: **how thick is it, are the margins final, is there pericranium left?**',
            'Do not rotate a flap over a margin nobody has read. A graft or a dressing buys time.',
            'Vertex is tight. Temples, forehead and low occiput give.',
            'Rotation flap length is **4 to 6 times** the defect width.',
            'Score the galea only. The vessels lie just above it.',
            'A skin graft lives on pericranium. It does not live on bare bone.',
        ] },
        { t: 'h', x: 'Five minutes before the case' },
        {
            t: 'table',
            head: ['If you find', 'Then plan'],
            rows: [
                ['Margins not yet read', 'Dressing, dermal template or skin graft now. Flap when the report is final.'],
                ['Small defect in loose scalp', 'Wide subgaleal undermining, galea closed first, then skin.'],
                ['Small to medium defect at the vertex', 'One large rotation flap, O-to-Z or pinwheel. Not a small transposition flap.'],
                ['Pericranium intact, high risk of recurrence', 'Split-thickness skin graft: quick, and the site stays easy to watch.'],
                ['Bare bone', 'Cover it with vascularized tissue, or burr the outer table and stage it.'],
                ['Previous or planned radiation, or a very large defect', 'Vascularized cover. Raise free flap early, not after a local flap fails.'],
                ['Sentinel node biopsy planned', 'Map before the wide excision. Prepare the neck, parotid and occiput.'],
            ],
        },
        { t: 'p', x: 'Say the plan in one breath: **depth and margin, status of the margin, what is left on the bone, the flap and its pedicle, the backup.**' },
        { t: 'h', x: 'How to use it' },
        {
            t: 'steps',
            items: [
                { n: '1', x: '**Why operate** (what the melanoma decides, close or wait, which closure)' },
                { n: '2', x: '**The critical steps** (planes, design, raising and scoring, bone)' },
                { n: '3', x: '**If it goes wrong** (it will not close, afterwards, in discussion)' },
            ],
            cap: 'Then the question module: rapid-fire recall and one case.',
        },
        { t: 'h', x: 'Sources' },
        {
            t: 'cards',
            cols: 1,
            items: [
                {
                    h: 'Scalp reconstruction, 2014 to 2015',
                    blocks: [
                        { t: 'p', x: '**Baker**, chapter 24 (2014), and **Desai** 2015, a narrative review with a size-based algorithm. Text read in full; one algorithm figure was not checked.' },
                    ],
                },
                {
                    h: 'Melanoma guidelines, 2014 to 2025',
                    blocks: [
                        { t: 'p', x: '**ESMO** 2025 (surgical sections read), **ASCO–SSO** 2018 (abstract only), and **Leilabadi** 2014, a review that quotes the American margins of its day.' },
                    ],
                },
                {
                    h: 'Margin processing, 2008 to 2016',
                    blocks: [
                        { t: 'p', x: '**Kwon** 2011 and **Dim-Jamora** 2008 read in full; **Felton** 2016 as an abstract. All three concern melanoma in situ, not invasive scalp melanoma.' },
                    ],
                },
                {
                    h: 'Trials and scalp series, 2013 to 2019',
                    blocks: [
                        { t: 'p', x: 'Margins, nodes and scalp outcomes. **Abstracts only.**' },
                    ],
                },
                {
                    h: 'The owner’s earlier study document, 2026',
                    blocks: [
                        { t: 'p', x: 'A machine-drafted outline. Not a primary source; its chips read **Study doc**.' },
                    ],
                },
            ],
        },
        {
            t: 'call', k: 'trap', label: 'Currency check',
            blocks: [
                { t: 'p', x: 'Checked 2026-12. The current NCCN melanoma guideline could not be opened here, so its margins are quoted from a 2014 review. **Confirm margin and node criteria at nccn.org before you state them.** Draft: medical content not yet verified by the owner.' },
            ],
        },
        {
            t: 'call', k: 'hook', label: 'What this guide leaves out',
            blocks: [
                { t: 'p', x: 'Systemic therapy, staging beyond the operation, parotidectomy and neck dissection technique, and free flap harvest. No attending’s preferences are recorded: ask yours about waiting for margins, scoring distance and drains.' },
            ],
        },
    ],
};
(window.OKSAT_CHAPTERS = window.OKSAT_CHAPTERS || {})['scalp-reconstruction/start'] = window.__OKSAT_CHAPTER;
