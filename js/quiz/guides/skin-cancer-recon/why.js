/* =============================================================
   Why operate
   Quiz · Interactive learning · skin-cancer-recon · chapter 1
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'why',
    title: 'Margins, defect, choice',
    kicker: '1 · Why operate',
    review: 'draft',
    lede: 'A good repair starts before the flap is drawn: the tumor is out, the defect is described in full, and the simplest repair that keeps the free margins still has been chosen.',
    src: 'Baker ch. 18, 20 · Kwon 2011 · Dim-Jamora 2008',
    tldr: [
        'Permanent sections are the standard for melanoma in situ margins. They take one to several days, so the repair may be a second operation.',
        'The final defect is often much larger than the lesion you saw in clinic. Consent for that.',
        'When recurrence is likely, Baker’s cheek chapter says that direct closure, healing by itself or a skin graft may be better than a local flap.',
        'State site, size, depth, distance to a free margin, and the patient, in that order.',
        'Free margins to protect: nostril rim, lower lid, upper lip.',
    ],
    sections: [
        {
            id: 'margins',
            n: '1.1',
            title: 'Clear margins before a flap',
            ref: ['Head_and_Neck/Cutaneous head and neck melanoma is staged by Breslow depth and sentinel lymph node biopsy'],
            blocks: [
                { t: 'p', x: '**Why wait?** A flap moves the edges of the wound. If tumor is found at an edge later, nobody can say where that edge now lies, and the flap may have to be cut into or lost. [[src|Reasoning]]' },
                { t: 'h', x: 'The lesion is bigger than it looks' },
                { t: 'ul', items: [
                    'In one series of 23 patients, the final defect of melanoma in situ was 2 to 10 times the size of the visible lesion. [[src|Dim-Jamora 2008]]',
                    'The 5 mm margin for melanoma in situ comes from a 1992 consensus. Recurrence after it ran from 6% to 20% in the studies reviewed. [[src|Kwon 2011]]',
                    'On the head and neck, many lesions of lentigo maligna type needed 5 to 15 mm to clear. [[src|Kwon 2011]]',
                    'Biopsies read as in situ were upgraded to invasive disease after full excision in 5% to 67% of cases, 21% on average. [[src|Kwon 2011]]',
                ] },
                { t: 'h', x: 'Take the outer strip first' },
                { t: 'p', x: 'Cut out a narrow strip around the lesion, map it, and send it for permanent sections. The center stays in place until every edge is clear. Papers call this the square, perimeter or staged margin technique. [[src|Kwon 2011]]' },
                {
                    t: 'layers',
                    id: 'margin-steps',
                    alt: 'An irregular pigmented lesion. Three steps show a numbered outer strip of skin, one segment cut wider because it is positive, and the center removed after all edges are clear.',
                    base: 'images/quiz/skin-cancer-recon/mar-blank.svg',
                    mode: 'step',
                    layers: [
                        { id: 'strip', label: 'Step 1: outer strip out, mapped and numbered', src: 'images/quiz/skin-cancer-recon/mar-strip.svg' },
                        { id: 'positive', label: 'Step 2: only the positive segment is cut wider', src: 'images/quiz/skin-cancer-recon/mar-check.svg' },
                        { id: 'center', label: 'Step 3: all edges clear, center out, then repair', src: 'images/quiz/skin-cancer-recon/mar-done.svg' },
                    ],
                    cap: 'Schematic, not to scale for any stage of melanoma. Move the slider through the steps.',
                },
                {
                    t: 'table',
                    head: ['Way to check the edge', 'For', 'Against'],
                    rows: [
                        ['Permanent sections, edge read as a continuous sheet', 'The standard. Cells are easier to judge.', 'Repair waits one to several days. [[src|Kwon 2011]]'],
                        ['Frozen sections during surgery', 'Same-day repair.', 'Sensitivity for melanoma in situ was 59% in one study, mostly of difficult slides, and 100% in another, which left out 4 false negatives. [[src|Kwon 2011]]'],
                        ['Routine slices across the specimen', 'Simple.', 'Looks at less than 1% of the edge. [[src|Dim-Jamora 2008]]'],
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'Source conflict: flap after melanoma',
                    blocks: [
                        { t: 'p', x: 'Baker’s cheek chapter says that direct closure, secondary healing or a graft may be better when recurrence is likely, with a local flap kept for a second stage. The same chapter shows melanoma in situ of the cheek repaired with large local flaps, one after the square technique. [[src|Baker ch. 20]] The two fit together if the deciding facts are **clear margins** and **risk of recurrence**, not the word melanoma. [[src|Reasoning]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why does a flap over an uncertain margin cause trouble if the margin comes back positive?', a: 'The edges have been moved, so the positive edge can no longer be found with confidence. The flap may have to be opened or removed.' },
                { t: 'check', id: 'c2', q: 'Margins are pending and the patient has an open nasal wound. Name three ways to cover it for now.', a: 'A dressing with healing by itself, a skin graft, or simple direct closure if it does not move a free margin. The flap waits.' },
                { t: 'practice', refs: ['skin-cancer-recon:q1', 'skin-cancer-recon:q3'] },
            ],
            drill: [{ m: 'skin-cancer-recon', c: ['margins'] }],
        },
        {
            id: 'read',
            n: '1.2',
            title: 'Read the defect',
            ref: ['FPRS/Total nasal reconstruction requires three-layer structural restoration of lining, cartilage, and cover'],
            blocks: [
                { t: 'p', x: 'Look at the wound for a full minute and describe it aloud. Five facts decide the repair.' },
                {
                    t: 'table',
                    head: ['Fact', 'What it changes'],
                    rows: [
                        ['**Site**: which aesthetic unit or units', 'Scar position, and whether the rest of the unit is replaced'],
                        ['**Size**: measure width and height', 'Local skin or a flap from the forehead or cheek'],
                        ['**Depth**: skin, cartilage or bone, lining', 'How many layers you must rebuild'],
                        ['**Free margin**: distance to nostril rim, lower lid, lip', 'Which direction of pull is allowed'],
                        ['**Patient**: smoking, radiation, thick or thin skin, laxity, anticoagulants', 'How reliable the blood supply must be'],
                    ],
                },
                { t: 'p', x: '**Then test the skin.** Pinch the nasal bridge and the cheek beside the wound. A dorsal nasal flap needs 1 to 2 cm of spare skin on the bridge and glabella. [[src|Baker ch. 18]]' },
                { t: 'p', x: 'Woodard and Park ask four questions about any small nasal defect: which landmarks must not move, which way will the wound pull, where is there spare skin, and where can a scar hide? [[src|Woodard 2011]]' },
                { t: 'h', x: 'The nose has nine units' },
                {
                    t: 'layers',
                    id: 'nose-map',
                    alt: 'Front view of the midface. Two steps add the nasal aesthetic units and the zones of thin and thick skin.',
                    base: 'images/quiz/skin-cancer-recon/mid-blank.svg',
                    mode: 'step',
                    layers: [
                        { id: 'units', label: 'Units: tip, dorsum, columella, and paired sidewalls, alae and facets', src: 'images/quiz/skin-cancer-recon/mid-units.svg' },
                        { id: 'skin', label: 'Skin: thick at the very top, thin in the middle, thick over tip and ala, thin at facet and columella', src: 'images/quiz/skin-cancer-recon/mid-skin.svg' },
                    ],
                    cap: 'Schematic, after Baker Fig. 18-2. Name each area before you move the slider.',
                },
                { t: 'p', x: 'The soft-tissue **facet** is the thin skin at the nostril opening between the tip and the ala. It has no cartilage. [[src|Baker ch. 18]]' },
                { t: 'check', id: 'c1', q: 'Name the five facts to state about any skin cancer defect.', a: 'Site, size, depth, distance to a free margin, and the patient (smoking, radiation, skin type, laxity).' },
                { t: 'check', id: 'c2', q: 'Where on the nose is the skin thin, and where is it thick?', a: 'Thin: middle of the dorsum, upper sidewalls, facets, columella. Thick and sebaceous: tip, alae, and the lower sidewalls and dorsum. The dorsum thickens again near the glabella.' },
                { t: 'practice', refs: ['skin-cancer-recon:q4', 'skin-cancer-recon:q5'] },
            ],
            drill: [{ m: 'skin-cancer-recon', c: ['read'] }],
        },
        {
            id: 'choose',
            n: '1.3',
            title: 'Choose by site, size and depth',
            ref: ['FPRS/Rhombic and Limberg flaps transpose tissue into sixty-degree and one-hundred-twenty-degree defects'],
            blocks: [
                { t: 'p', x: 'Start with the simplest repair that keeps the free margins still. Move up when the wound is larger, deeper, closer to a margin, or in a patient with poor blood supply.' },
                {
                    t: 'figure',
                    src: 'images/quiz/skin-cancer-recon/fig-map.svg',
                    alt: 'Nose with labels. Upper nose: skin graft or transposition flap for 1 cm or less. Tip: bilobe flap under 1.5 cm, dorsal nasal flap to 2.5 cm. Ala: melolabial flap with rim cartilage. Facets and columella: skin graft for skin-only loss. Over 2 cm wide, bare bone or cartilage, or irradiated: forehead flap.',
                    label: 'Nose at a glance',
                    cap: 'Schematic. Size limits are Baker’s; section 4.3 lists where other papers differ. [[src|Baker ch. 18]]',
                },
                {
                    t: 'chooser',
                    id: 'defect-chooser',
                    title: 'Defect chooser',
                    src: 'Baker ch. 13, 18, 20',
                    axes: [
                        { k: 'site', label: 'Site', opts: [
                            { v: 'tip', x: 'Tip' }, { v: 'ala', x: 'Ala' }, { v: 'upper', x: 'Sidewall or dorsum' }, { v: 'facet', x: 'Facet or columella' },
                            { v: 'medial', x: 'Medial cheek' }, { v: 'malar', x: 'Malar cheek' }, { v: 'both', x: 'Nose and cheek' },
                        ] },
                        { k: 'size', label: 'Size', opts: [{ v: 's', x: '1 cm or less' }, { v: 'm', x: 'Over 1 to 2 cm' }, { v: 'l', x: 'Over 2 to 3 cm' }, { v: 'xl', x: 'Over 3 cm' }] },
                        { k: 'depth', label: 'Depth', opts: [{ v: 'skin', x: 'Skin and fat' }, { v: 'bare', x: 'Bare cartilage or bone' }, { v: 'through', x: 'Through the lining' }] },
                        { k: 'margin', label: 'Margins', opts: [{ v: 'clear', x: 'Clear' }, { v: 'wait', x: 'Not yet clear' }] },
                    ],
                    rows: [
                        { when: { margin: ['wait'] }, extra: true, tone: 'no', h: 'Do not move a flap yet', items: ['Dress it, graft it, or close it simply. Use the plan below once the edges are clear. [[src|Baker ch. 20]]'] },

                        { when: { site: ['tip'], size: ['s', 'm'], depth: ['skin'] }, h: 'Bilobe flap', items: [
                            'Best under 1.5 cm, at least 5 mm above the nostril rim, in thin skin. [[src|Baker ch. 18]]',
                            'Between 1.5 and 2 cm, or in lax older skin: dorsal nasal flap, for defects of 2.5 cm or less. [[src|Baker ch. 18]]',
                            'Thick oily skin raises the risk of flap loss and bulging. [[src|Baker ch. 18]]',
                        ] },
                        { when: { site: ['tip'], size: ['l'], depth: ['skin'] }, h: 'Forehead flap, or dorsal nasal flap up to 2.5 cm', items: [
                            'Over 2 cm wide is Baker’s usual size for a forehead flap. [[src|Baker ch. 13]]',
                            'More than half the tip gone: excise the rest of the tip and resurface it whole. [[src|Baker ch. 13]]',
                        ] },
                        { when: { site: ['tip', 'upper'], size: ['xl'], depth: ['skin'] }, h: 'Paramedian forehead flap', items: ['Flaps wider than 4.5 cm leave a forehead wound that cannot be closed fully. It heals by itself. [[src|Baker ch. 13]]'] },

                        { when: { site: ['ala'], depth: ['skin', 'bare'] }, h: 'Interpolated melolabial flap, two stages', items: [
                            'Resurface the whole ala, whatever the size of the defect. [[src|Baker ch. 18]]',
                            'Add a cartilage strip along the rim if soft tissue is missing. [[src|Baker ch. 18]]',
                            'Use the forehead instead in a young patient with no cheek fold, or a man with a heavy beard. [[src|Baker ch. 18]]',
                        ] },
                        { when: { site: ['ala'], size: ['s'], depth: ['skin'] }, extra: true, h: 'Shallow alternative', items: ['Skin-only loss in thin skin: full-thickness skin graft over a 5 mm cartilage strip. [[src|Baker ch. 18]]'] },

                        { when: { site: ['upper'], size: ['s'], depth: ['skin'] }, h: 'Direct closure, transposition flap or skin graft', items: [
                            'Direct closure is easiest here, up to about 1 cm. [[src|Baker ch. 18]]',
                            'A transposition flap suits 1 cm or less in thin skin. [[src|Baker ch. 18]]',
                        ] },
                        { when: { site: ['upper'], size: ['m'], depth: ['skin'] }, h: 'Skin graft above, bilobe flap below', items: [
                            'Upper sidewall: full-thickness skin graft. Lower sidewall: bilobe flap under 1.5 cm. [[src|Baker ch. 18]]',
                        ] },
                        { when: { site: ['upper'], size: ['l'], depth: ['skin'] }, h: 'Forehead flap, or dorsal nasal flap up to 2.5 cm', items: ['The dorsal nasal flap leaves thick skin at the medial canthus. [[src|Baker ch. 18]]', 'A skin graft is the simpler choice when you want to watch the site. [[src|Baker ch. 20]]'] },

                        { when: { site: ['facet'], size: ['s', 'm'], depth: ['skin'] }, h: 'Full-thickness skin graft', items: ['Works when only skin is missing, because the skin here is thin. [[src|Baker ch. 18]]'] },
                        { when: { site: ['facet'], size: ['l', 'xl'], depth: ['skin', 'bare'] }, h: 'Forehead flap', items: ['A defect this size has already left the facet or columella and involves the tip or ala. [[src|Reasoning]]'] },
                        { when: { site: ['tip', 'upper', 'facet'], size: ['s', 'm'], depth: ['bare'] }, h: 'Vascularized cover, usually a forehead flap', items: [
                            'A graft takes poorly on cartilage or bone without its lining membrane. Baker lists such wounds as best suited to the forehead flap. [[src|Baker ch. 13]]',
                            'Replace missing cartilage at the same operation. [[src|Baker ch. 18]]',
                        ] },
                        { when: { site: ['tip', 'upper'], size: ['l', 'xl'], depth: ['bare'] }, h: 'Forehead flap over a cartilage framework', items: ['Replace the missing cartilage or bone first, then cover it. [[src|Baker ch. 18]]'] },
                        { when: { site: ['tip', 'ala', 'upper', 'facet'], depth: ['through'] }, h: 'Three layers: lining, cartilage, skin', items: [
                            'Lining gap 1 cm or less in height: bipedicle flap of vestibular skin. [[src|Baker ch. 18]]',
                            'Lining gap over 1.5 cm: septal mucosal hinge flap. [[src|Baker ch. 18]]',
                            'Cartilage next. Then melolabial flap for the ala, forehead flap for anything larger. [[src|Baker ch. 18]]',
                        ] },

                        { when: { site: ['medial'], size: ['s'] }, h: 'Direct closure, or leave it to heal', items: ['Healing by itself suits 1 cm or less in the hollow beside the ala, away from the lid. [[src|Baker ch. 20]]'] },
                        { when: { site: ['medial'], size: ['m', 'l'] }, h: 'Island flap, or cheek pivotal advancement flap', items: [
                            'Low, beside the ala: V-Y island flap. [[src|Baker ch. 20]]',
                            'High, near the lid: pivotal advancement flap from one cut down the side of the nose. [[src|Baker ch. 20]]',
                            'Both must be fixed to bone when they approach the lid. [[src|Baker ch. 20]]',
                        ] },
                        { when: { site: ['medial'], size: ['xl'] }, h: 'Large advancement or cervicofacial flap', items: ['Baker shows a 5 × 3 cm medial cheek melanoma in situ closed by pivotal advancement. [[src|Baker ch. 20]]', 'A skin graft remains an option when recurrence is likely. [[src|Baker ch. 20]]'] },

                        { when: { site: ['malar'], size: ['s'] }, h: 'Ellipse in the crow’s-feet lines', items: ['Add an M-plasty at the end near the lid. [[src|Baker ch. 20]]'] },
                        { when: { site: ['malar'], size: ['m', 'l'] }, h: 'Transposition flap from the temple or cheek', items: ['Baker calls these very useful at 2 to 3 cm. Never use lid skin as the donor. [[src|Baker ch. 20]]', 'Stay in the fat just under the skin: the temporal branch is close. [[src|Baker ch. 20]]'] },
                        { when: { site: ['malar'], size: ['xl'] }, h: 'Rotation advancement or large transposition flap', items: ['Carry the incision above the level of the lateral canthus and fix the flap to the orbital rim. [[src|Baker ch. 20]]'] },

                        { when: { site: ['both'], depth: ['skin', 'bare'] }, h: 'Two repairs, one for each region', items: ['Cheek flap to the nasofacial sulcus first, fixed to bone. Then a graft or flap for the nose. [[src|Baker ch. 20]]'] },
                        { when: { site: ['both'], depth: ['through'] }, h: 'Cheek first, nose at a later stage', items: ['Rebuild the cheek as a stable platform. Return for lining, cartilage and cover of the ala. [[src|Baker ch. 20]]'] },
                        { when: { site: ['medial', 'malar'], depth: ['bare', 'through'] }, extra: true, h: 'Deep cheek wound', items: ['Expect more than skin. Check the facial nerve, parotid duct and mouth, and plan volume. [[src|Reasoning]]'] },
                    ],
                    note: 'A teaching aid, not an order. It does not know about radiation, smoking, earlier scars or laxity, and any of these can change the answer.',
                },
                { t: 'check', id: 'c1', q: 'Give Baker’s usual flap for each: 1 cm tip defect in thin skin; a skin and soft-tissue defect of the ala; a 3 cm tip and dorsum defect.', a: 'Bilobe flap. Interpolated melolabial flap with a cartilage rim strip. Paramedian forehead flap.' },
                { t: 'check', id: 'c2', q: 'What three findings push a nasal defect toward a forehead flap whatever its exact site?', a: 'Width over 2 cm, exposed cartilage or bone without its covering membrane, and an irradiated central face.' },
                { t: 'practice', refs: ['skin-cancer-recon:q6', 'skin-cancer-recon:q7'] },
            ],
            drill: [{ m: 'skin-cancer-recon', c: ['choose'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['skin-cancer-recon/why'] = window.__QUIZ_CHAPTER;
