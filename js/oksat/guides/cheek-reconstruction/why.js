/* =============================================================
   Why operate
   OKSAT · Interactive learning · cheek-reconstruction · chapter 1
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'why',
    title: 'Why operate',
    kicker: '1 · Why operate',
    review: 'draft',
    lede: 'Closing the skin is the easy part. The reason to plan is everything the skin was hiding: a hollow, an eyelid, and a nerve.',
    src: 'Baker · Al Shetawi 2017 · Jacono 2014 · Tan 2006',
    tldr: [
        'Describe the defect by unit, depth, and distance from the eyelid.',
        'Primary closure, then cervicofacial flap, then free flap. Radiation and depth move you up.',
        'Subcutaneous plane: simple, thin, safe for the nerve. Deep plane: thicker, better perfused, close to the nerve.',
        'Over a fresh parotid bed the choice is made partly by what the ablation left.',
    ],
    sections: [
        {
            id: 'defect',
            n: '1.1',
            title: 'Read the defect',
            ref: ['FPRS/Cheek reconstruction partitions defects into suborbital, preauricular, and buccomandibular aesthetic zones to direct tissue recruitment along relaxed skin tension lines'],
            blocks: [
                { t: 'p', x: '**Draw it first.** Sketch this face, mark the cheek units, and shade where skin is easiest to borrow. Then switch on the answer.' },
                {
                    t: 'layers',
                    id: 'units-map',
                    alt: 'Side view of face, ear and neck. Switches add the cheek units with how freely each moves, and the facial nerve.',
                    base: 'images/oksat/cheek-reconstruction/face-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'units', label: 'Cheek units', src: 'images/oksat/cheek-reconstruction/cheek-units.svg' },
                        { id: 'nerve-line', label: 'Facial nerve', src: 'images/oksat/cheek-reconstruction/cheek-nerve-line.svg' },
                    ],
                    cap: 'Schematic. Then add the nerve and see which units it crosses.',
                },
                {
                    t: 'table',
                    head: ['Ask', 'Because'],
                    rows: [
                        ['Which **unit**?', 'Medial and buccal skin moves; zygomatic skin is the most fixed [[src|Baker]]'],
                        ['How **deep**?', 'Skin alone needs a flap. Skin and parotid need a flap **and** volume'],
                        ['How near the **eyelid**?', 'Any downward pull shows as ectropion'],
                        ['Is the **facial nerve** working and intact?', 'It decides eye protection and grafting'],
                        ['**Radiation, smoking, diabetes**?', 'Choose the most reliable flap, not the neatest [[src|Baker]]'],
                        ['Is there a **neck dissection**?', 'The incisions must join. The flap base must survive it'],
                    ],
                },
                { t: 'check', id: 'c1', q: 'What four things can a parotidectomy with skin loss remove?', a: 'Skin, volume, eyelid support and facial nerve function.' },
                { t: 'check', id: 'c2', q: 'Which cheek unit has the least mobile skin?', a: 'The zygomatic unit, held down by firm attachments to the malar bone.' },
                { t: 'practice', refs: ['cheek-reconstruction:q1', 'cheek-reconstruction:q2'] },
            ],
            drill: [{ m: 'cheek-reconstruction', c: ['defect'] }],
        },
        {
            id: 'flap',
            n: '1.2',
            title: 'Choose the flap',
            ref: [
                'FPRS/The Mustarde cervicofacial rotation-advancement flap recruits cervical and preauricular tissue laxity to reconstruct large cheek and lower eyelid defects',
                'FPRS/The anterolateral thigh free flap provides versatile soft tissue volume based on the LCFA',
            ],
            blocks: [
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Primary closure.** Small lateral defects, scar in the preauricular crease.' },
                        { n: '2', x: '**Cervicofacial flap.** The workhorse for lateral defects over 3 cm. [[src|Baker]] Defects up to 14 × 10 cm have been covered. [[src|Manana]]' },
                        { n: '3', x: '**Regional flap.** Supraclavicular artery flap when parotid and neck skin are both missing, up to 24 × 8 cm. [[src|Baker]]' },
                        { n: '4', x: '**Free flap.** Anterolateral thigh or radial forearm when the hole is deep, radiated, or through to the mouth. [[src|Study doc]]' },
                    ],
                    cap: 'Climb only as far as the defect makes you.',
                },
                { t: 'p', x: 'Flaps combine. After radical parotidectomy one group used an anterolateral thigh flap for volume **and** a cervicofacial flap for matching skin, with a nerve graft, an eyelid weight and a canthopexy in the same plan. [[src|Ch’ng 2012]]' },
                { t: 'h', x: 'Reasons to stop and rethink' },
                { t: 'ul', items: [
                    'Earlier radiation to the flap, active infection, or a hole into the mouth: listed as contraindications to a cervicofacial flap alone [[src|Manana]]',
                    'Margin not yet clear with a high risk of recurrence: close simply now, spend the flap later [[src|Baker]]',
                    'Smoking: stop 2 weeks before and 1 week after [[src|Manana]]',
                ] },
                { t: 'check', id: 'c1', q: 'Why is the neck such a good donor for the cheek?', a: 'It is loose, close by, and matches in color, thickness and hair. The donor scar hides in a crease or hairline.' },
                { t: 'check', id: 'c2', q: 'Name two findings that push you from a cervicofacial flap to a free flap.', a: 'Any two: earlier radiation of the donor skin, a deep volume defect, a through-and-through defect, or a neck already scarred by other incisions.' },
                { t: 'practice', refs: ['cheek-reconstruction:q3', 'cheek-reconstruction:q4'] },
            ],
            drill: [{ m: 'cheek-reconstruction', c: ['flap'] }],
        },
        {
            id: 'plane',
            n: '1.3',
            title: 'Choose the plane',
            ref: ['FPRS/Cheek reconstruction employs deep SMAS plane elevation superficial to the zygomaticus major to restore volume contour defects while preserving the facial nerve'],
            blocks: [
                { t: 'p', x: '**Draw it first.** Two sections: parotid in place, and after superficial parotidectomy. Draw both flap planes on each, then add the nerve.' },
                {
                    t: 'layers',
                    id: 'plane-map',
                    alt: 'Two sections through the lateral cheek, before and after superficial parotidectomy. Switches add labels, the subcutaneous plane and the deep plane. After parotidectomy the nerve branches lie uncovered on the deep lobe.',
                    base: 'images/oksat/cheek-reconstruction/planes-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'labels', label: 'Labels', src: 'images/oksat/cheek-reconstruction/planes-labels.svg' },
                        { id: 'superficial', label: 'Subcutaneous plane', src: 'images/oksat/cheek-reconstruction/planes-superficial.svg' },
                        { id: 'deep', label: 'Deep plane', src: 'images/oksat/cheek-reconstruction/planes-deep.svg' },
                    ],
                    cap: 'Schematic, not to scale. SMAS means the superficial musculoaponeurotic system.',
                },
                {
                    t: 'table', wide: true,
                    head: ['', 'Subcutaneous', 'Deep (beneath the SMAS)'],
                    rows: [
                        ['Blood supply', 'Subdermal, random', 'Carries SMAS and platysma; thicker'],
                        ['Nerve', 'Nerve stays covered', 'Works next to the nerve'],
                        ['Contour', 'Thin', 'Adds some volume'],
                        ['Edge necrosis', '24 of 69 (35%) [[src|Jacono 2014]]', '0 of 19 [[src|Jacono 2014]]'],
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**For the deep plane:** 88 Mohs defects. [[src|Jacono 2014]] But it was one surgeon, the deep group came mostly later, necrosis was counted from 0.25 cm², and **nobody had a parotidectomy**.' },
                        { t: 'p', x: '**Against a clear winner:** a pooled review found no difference between 284 superficial and 44 deep flaps [[src|Huynh 2021]], and 32 subcutaneous flaps had 9% minor necrosis [[src|Austen 2009]].' },
                        { t: 'p', x: '**Closest to this operation:** Al Shetawi 2017 raised the flap **superficial to the SMAS over the parotid** and beneath platysma in the neck, with 2 wound problems in 28. Tan 2006 used the deep plane in 18 patients, 11 with parotidectomy, with 1 marginal necrosis. Neither had a comparison group.' },
                    ],
                },
                { t: 'call', k: 'pearl', label: 'Say it aloud', blocks: [{ t: 'p', x: '"Over the parotid I stay superficial to the SMAS and go beneath platysma in the neck. The deep plane is better perfused, but its best evidence excludes parotidectomy, and here the nerve is already exposed. I would go deep for a smoker or a radiated cheek, with the branches in view."' }] },
                { t: 'p', x: 'Ask the ablative surgeon what is left. If the SMAS went with the specimen, there is no deep plane over the bed. If the skin flap was already raised for the parotidectomy, you inherit that plane. [[src|Reasoning]]' },
                { t: 'check', id: 'c1', q: 'Why does a finished parotidectomy change the risk of the deep plane?', a: 'The gland no longer covers the nerve. The branches lie in the floor of the pocket, exposed to traction, cautery, sutures and drains.' },
                { t: 'check', id: 'c2', q: 'Jacono found 35% against 0% edge necrosis. Give two reasons not to apply that directly here.', a: 'No patient had a parotidectomy, and it was one surgeon’s retrospective series in which most deep-plane flaps came later. The necrosis threshold was also very small.' },
                { t: 'practice', refs: ['cheek-reconstruction:q5', 'cheek-reconstruction:q6'] },
            ],
            drill: [{ m: 'cheek-reconstruction', c: ['plane'] }],
        },
    ],
};
(window.OKSAT_CHAPTERS = window.OKSAT_CHAPTERS || {})['cheek-reconstruction/why'] = window.__OKSAT_CHAPTER;
