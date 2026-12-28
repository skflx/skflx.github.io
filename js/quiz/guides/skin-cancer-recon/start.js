/* =============================================================
   Skin cancer defects: nose and malar cheek
   Quiz · Interactive learning · skin-cancer-recon · chapter 0
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'start',
    review: 'draft',
    title: 'Skin cancer defects: nose and malar cheek',
    kicker: 'Start here',
    lede: 'One surgeon takes out the melanoma and another closes the hole. This guide prepares the second half of that day: read the defect, choose the repair, and know the steps for the nose and the cheekbone.',
    intro: [
        { t: 'h', x: 'Know these cold' },
        { t: 'ul', items: [
            'Melanoma in situ often extends past its visible edge. **Confirm clear margins before you move a flap.**',
            'Describe the defect in this order: **site, size, depth, distance to a free margin, patient.**',
            'On the nose, **skin thickness** decides which local flap is safe. The upper nose is thin; the tip and ala are thick.',
            'Every ala that has lost its soft tissue needs a **strip of cartilage along the rim**, even though a normal ala has none.',
            'On the cheekbone, borrow skin from the **temple or the cheek below, never from the lower lid.**',
            'Hang a cheek flap from **bone**, so that the lid carries no weight.',
        ] },
        { t: 'h', x: 'Five minutes before the case' },
        {
            t: 'table',
            head: ['If you find', 'Then plan'],
            rows: [
                ['Margins not yet read on permanent sections', 'Dressing, skin graft or simple closure. Keep the flap for the second stage.'],
                ['Small tip or lower sidewall defect, thin skin, clear of the rim', 'Bilobe flap, based laterally.'],
                ['Skin and soft-tissue loss of the ala', 'Melolabial flap in two stages, over a cartilage strip.'],
                ['Large nasal defect, or bare bone or cartilage', 'Paramedian forehead flap. Ask about smoking and earlier forehead scars.'],
                ['Hole through the lining', 'Plan lining first, then cartilage, then skin.'],
                ['Small or medium defect of the cheekbone', 'Ellipse in the crow’s-feet lines, or a rhombic flap from the temple or cheek.'],
                ['Large defect of the cheekbone or medial cheek', 'Cheek advancement or cervicofacial flap, fixed to the orbital rim.'],
                ['One wound across nose and cheek', 'Cheek flap to the nasofacial sulcus first. Separate cover for the nose.'],
            ],
        },
        { t: 'p', x: 'Say the plan in one breath: **are the margins clear, what is missing in each layer, which flap, which free margin is at risk, and what protects it.**' },
        { t: 'h', x: 'How to use it' },
        {
            t: 'steps',
            items: [
                { n: '1', x: '**Why operate** (margins, reading the defect, and a chooser by site, size and depth)' },
                { n: '2', x: '**The nose** (units, bilobe, melolabial, forehead, layers, skin graft)' },
                { n: '3', x: '**The malar cheek** (nerve, small and large repairs, medial cheek, eyelid, nose with cheek)' },
                { n: '4', x: '**If it goes wrong** (flap trouble, a positive margin, the evidence)' },
            ],
            cap: 'Then the question module. For melanoma margins by depth and for sentinel nodes, use the scalp guide, section 1.1. For a cheek defect over a parotidectomy bed, use the cheek guide.',
        },
        { t: 'h', x: 'Sources' },
        {
            t: 'cards',
            cols: 1,
            items: [
                {
                    h: 'Primary source, 2014',
                    blocks: [
                        { t: 'p', x: '**Baker**, Local Flaps in Facial Reconstruction, 3rd ed: chapter 13 (forehead flap), chapter 18 (nose) and chapter 20 (cheek). Text read in full; the line drawings of flaps, and a selection of the case photographs, were checked. Figures here are new schematics that name the Baker figure they follow. The steps follow Baker unless a chip says otherwise.' },
                    ],
                },
                {
                    h: 'Melanoma margins, 2008 to 2011',
                    blocks: [
                        { t: 'p', x: '**Dim-Jamora** 2008 and **Kwon** 2011, two reviews of melanoma in situ and margin control. Read in full. Both predate current guidelines.' },
                    ],
                },
                {
                    h: 'Nasal reconstruction, 2003 to 2021',
                    blocks: [
                        { t: 'p', x: '**Singh** 2003, **Woodard** 2011, **Paddack** 2012, **Weathers** 2013, **Menick** 2014, **Dibelius** 2017, **Chen** 2018, **David** 2019 and **Gourishetti** 2021. Read in full.' },
                    ],
                },
                {
                    h: 'Cheek reconstruction, 2014 to 2019',
                    blocks: [
                        { t: 'p', x: '**Jacono** 2014 and **Cass** 2019. Read in full.' },
                    ],
                },
            ],
        },
        {
            t: 'call', k: 'trap', label: 'Currency check',
            blocks: [
                { t: 'p', x: 'Checked 2026-12. The current NCCN melanoma guideline was not read, so margin widths here come from older reviews. Draft: medical content not yet verified by the owner.' },
            ],
        },
        {
            t: 'call', k: 'hook', label: 'What this guide leaves out',
            blocks: [
                { t: 'p', x: 'Eyelid, lip and ear repair, total nasal reconstruction and free flaps. No attending’s preferences are recorded: ask yours about two or three forehead stages, frozen or permanent sections, and when to close.' },
            ],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['skin-cancer-recon/start'] = window.__QUIZ_CHAPTER;
