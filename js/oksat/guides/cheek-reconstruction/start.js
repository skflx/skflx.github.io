/* =============================================================
   Cheek reconstruction after parotidectomy
   OKSAT · Interactive learning · cheek-reconstruction · chapter 0
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'start',
    review: 'draft',
    title: 'Cheek reconstruction after parotidectomy',
    kicker: 'Start here',
    lede: 'Skin, volume, eyelid, nerve. A parotidectomy with skin loss can take all four, and one cervicofacial flap repairs only the first. Plan each one by name.',
    intro: [
        { t: 'h', x: 'Know these cold' },
        { t: 'ul', items: [
            'Name what is missing: **skin, volume, eyelid support, facial nerve.**',
            'The cervicofacial flap borrows loose skin from neck and preauricular cheek.',
            'After parotidectomy the nerve lies uncovered in the pocket. That changes the plane question.',
            'Go **high** at the lateral canthus and hang the flap from bone, never from the lid.',
            'Fill the hollow and place a barrier in the same operation.',
            'A cut branch is repaired today, while the ends are easy to find.',
        ] },
        { t: 'h', x: 'Five minutes before the case' },
        {
            t: 'table',
            head: ['If you find', 'Then plan'],
            rows: [
                ['Small lateral defect, loose skin', 'Primary closure or a local flap. Do not raise a neck for it.'],
                ['Larger skin defect over the parotid', 'Cervicofacial flap, its incision running into the parotidectomy and neck incisions.'],
                ['Defect reaching the lower lid', 'Incision above the lateral canthus, anchor to orbital rim, consider canthopexy or a Frost suture.'],
                ['Smoker, earlier radiation, or radiation to come', 'Thicker, better-perfused tissue: deep plane where it exists, or a free flap.'],
                ['Deep hollow after parotidectomy', 'Fat, muscle or fascia under the skin. Decide the donor before draping.'],
                ['Facial nerve weak before surgery', 'Assume invasion is possible. Consent for sacrifice, graft and eye protection.'],
                ['A branch is cut or taken', 'Primary repair or interposition graft now. Eye protection now.'],
            ],
        },
        { t: 'p', x: 'Say the plan in one breath: **what is missing, the flap and its plane, where it hangs, what fills the hollow, what protects the eye.**' },
        { t: 'h', x: 'How to use it' },
        {
            t: 'steps',
            items: [
                { n: '1', x: '**Why operate** (read the defect, choose the flap, choose the plane)' },
                { n: '2', x: '**The critical steps** (incision, elevation, eyelid, contour)' },
                { n: '3', x: '**If it goes wrong** (nerve, flap and lid, in discussion)' },
            ],
            cap: 'Then the question module. For the parotidectomy itself, use the salivary tumors guide.',
        },
        { t: 'h', x: 'Sources' },
        {
            t: 'cards',
            cols: 1,
            items: [
                {
                    h: 'Flap design and technique, 2014 to 2017',
                    blocks: [
                        { t: 'p', x: '**Baker**, chapter 20 (2014), **Al Shetawi** 2017 (incision by zone) and **Jacono** 2014 (plane), plus an undated open-access surgical atlas (**Manana**). All read in full.' },
                    ],
                },
                {
                    h: 'Flap series, 2006 to 2021',
                    blocks: [
                        { t: 'p', x: '**Tan** 2006 is the only flap series here with many parotidectomies. **Austen** 2009, **Huynh** 2021 and **Ch’ng** 2012 as well. **Abstracts only.**' },
                    ],
                },
                {
                    h: 'Frey syndrome, 2012 to 2022',
                    blocks: [
                        { t: 'p', x: '**De Virgilio** 2021, **Zeng** 2012 and **Linn** 2022, three pooled analyses. **Abstracts only.**' },
                    ],
                },
                {
                    h: 'Nerve anatomy, 1989 to 2026',
                    blocks: [
                        { t: 'p', x: '**Pankratz** 2020 read in full; **Stuzin** 1989 and **Mehel** 2026 as abstracts.' },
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
                { t: 'p', x: 'Checked 2026-12. The main unsettled question is the plane: the best-known comparison favors the deep plane but included no parotidectomy. Draft: medical content not yet verified by the owner.' },
            ],
        },
        {
            t: 'call', k: 'hook', label: 'What this guide leaves out',
            blocks: [
                { t: 'p', x: 'Parotidectomy technique and tumor staging (salivary tumors guide), dynamic reanimation (facial reanimation module), and free flap harvest. No attending’s preferences are recorded: ask yours about plane, fat or dermal matrix, and drains.' },
            ],
        },
    ],
};
(window.OKSAT_CHAPTERS = window.OKSAT_CHAPTERS || {})['cheek-reconstruction/start'] = window.__OKSAT_CHAPTER;
