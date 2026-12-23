/* =============================================================
   The critical steps
   OKSAT · Interactive learning · cheek-reconstruction · chapter 2
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'steps',
    title: 'The critical steps',
    kicker: '2 · Critical steps',
    review: 'draft',
    lede: 'Four places where this operation is won: a high incision, a respected nerve, a flap hung from bone, and a filled hollow.',
    src: 'Al Shetawi 2017 · Baker · Manana · De Virgilio 2021',
    tldr: [
        'The incision climbs above the lateral canthus before it turns down to the ear.',
        'One incision should serve parotid, neck and flap.',
        'Temporal branch over the arch, marginal mandibular along the jaw: slow down at both.',
        'Anchor to the orbital rim and zygoma before you trim anything.',
        'Fat, dermal matrix and fascia are the best-supported barriers against Frey syndrome.',
    ],
    sections: [
        {
            id: 'incision',
            n: '2.1',
            title: 'Plan the incision',
            ref: ['FPRS/The Mustarde cervicofacial rotation-advancement flap recruits cervical and preauricular tissue laxity to reconstruct large cheek and lower eyelid defects'],
            blocks: [
                { t: 'p', x: '**Draw it first.** Put a round defect on the cheek and draw one line that serves the flap, the parotid and the neck.' },
                {
                    t: 'layers',
                    id: 'incision-map',
                    alt: 'Side view of face, ear and neck. Switches add the facial nerve and a cervicofacial incision from the defect, above the lateral canthus, to the sideburn, down in front of the ear, round the lobule, then along the hairline or into a neck crease.',
                    base: 'images/oksat/cheek-reconstruction/face-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'incision', label: 'Incision', src: 'images/oksat/cheek-reconstruction/cheek-incision.svg' },
                        { id: 'nerve-line', label: 'Facial nerve', src: 'images/oksat/cheek-reconstruction/cheek-nerve-line.svg' },
                    ],
                    cap: 'Schematic. The two lower limbs are alternatives, not both.',
                },
                {
                    t: 'table',
                    head: ['Defect', 'Path of the incision'],
                    rows: [
                        ['**Zone A:** in front of a line dropped from midway between lateral canthus and helical root', 'Upper outer corner → sideburn → in front of the ear → lobule → neck crease'],
                        ['**Zone B, upper:** behind that line, above the tragus', 'Lower back corner → in front of the ear → lobule → neck crease'],
                        ['**Zone B, lower:** behind that line, below the tragus', 'As for upper zone B, but take in the mastoid skin before the neck'],
                        ['**From**', '[[src|Al Shetawi 2017]]'],
                    ],
                },
                { t: 'p', x: 'All of these flaps are **anteriorly based**. A neck crease gives more movement; a hairline limb behind the ear hides the scar better. [[src|Baker]] For more reach, continue onto the chest: stop 2 cm short of the sternal edge and do not pass the nipple. [[src|Manana]]' },
                { t: 'check', id: 'c1', q: 'Where must the incision pass in relation to the lateral canthus, and why?', a: 'Above it. The flap then pulls upward and sideways on the lid instead of dragging it down.' },
                { t: 'check', id: 'c2', q: 'Neck crease or postauricular hairline: what do you trade?', a: 'The crease gives more movement. The hairline gives a better hidden scar.' },
                { t: 'practice', refs: ['cheek-reconstruction:q7', 'cheek-reconstruction:q8'] },
            ],
            drill: [{ m: 'cheek-reconstruction', c: ['incision'] }],
        },
        {
            id: 'elevate',
            n: '2.2',
            title: 'Raise it over the nerve',
            ref: [
                'FPRS/The great auricular nerve emerges at Erb\'s point and is vulnerable during rhytidectomy',
                'Head_and_Neck/Superficial parotidectomy dissects the facial nerve branches to resect the lateral salivary lobe',
            ],
            blocks: [
                { t: 'p', x: 'Draw the five branches on the same face, then mark the two places where a flap is most likely to injure one.' },
                {
                    t: 'layers',
                    id: 'nerve-map',
                    alt: 'Side view of face, ear and neck. Switches add the facial nerve branches with the zygomatic arch and great auricular nerve, and the flap incision.',
                    base: 'images/oksat/cheek-reconstruction/face-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'nerve', label: 'Nerves', src: 'images/oksat/cheek-reconstruction/cheek-nerve.svg' },
                        { id: 'incision-line', label: 'Flap incision', src: 'images/oksat/cheek-reconstruction/cheek-incision-line.svg' },
                    ],
                    cap: 'Schematic. Branch number and position vary.',
                },
                {
                    t: 'sequence',
                    id: 's1',
                    q: 'Put the flap in order, after a finished parotidectomy.',
                    items: [
                        'Find and test the exposed branches with the ablative team',
                        'Cut above the canthus to the ear and into the neck',
                        'Raise superficial to the SMAS over the cheek',
                        'Go beneath platysma in the neck',
                        'Rotate, and check the lid before trimming',
                        'Fill the hollow and place the barrier',
                        'Anchor to the orbital rim and zygoma',
                        'Drain, then close in layers',
                    ],
                },
                { t: 'h', x: 'Where it is difficult' },
                { t: 'ul', items: [
                    '**Zygomatic arch.** The temporal branch crosses it about a fingerbreadth behind the lateral orbital rim. [[src|Baker]] Stay in the subcutaneous fat there.',
                    '**Beyond the parotid.** Branches leave its front edge and turn superficial. Stay **on top of** zygomaticus major; the natural plane slips beneath it, and the nerve enters its deep side. [[src|Baker]]',
                    '**Jawline.** Below platysma, the marginal mandibular branch is next. Do not trust the retromandibular vein alone: in about a tenth of one series a lower branch ran deep to it, not over it. [[src|Mehel 2026]]',
                    '**Behind the ear.** The great auricular nerve lies on sternocleidomastoid. Save it: it was preserved in all 28 flaps of one series [[src|Al Shetawi 2017]], and it may be today’s nerve graft.',
                    '**The front of the flap.** Dividing the submental artery there removes supply to the tip. [[src|Manana]]',
                ] },
                {
                    t: 'deep', title: 'How deep is the temporal branch at the arch?',
                    blocks: [
                        { t: 'p', x: 'A 1989 dissection of 12 heads placed it on the undersurface of the temporoparietal fascia, "quite superficial" as it crosses the arch. [[src|Stuzin 1989]] A 2020 study of 36 hemifaces found it enters the SMAS only about 10 mm **above** the arch, so at the arch itself it lies deeper. [[src|Pankratz 2020]]' },
                        { t: 'p', x: 'The two agree on what matters: subcutaneous is safe over the arch, and below the SMAS is not.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Name the two places where a cervicofacial flap most threatens the facial nerve, with the branch.', a: 'Over the zygomatic arch: temporal branch. Along the lower border of the mandible, beneath platysma: marginal mandibular branch.' },
                { t: 'check', id: 'c2', q: 'You raise the SMAS toward the smile line. Which muscle marks the safe floor, and on which side do you stay?', a: 'Zygomaticus major. Stay superficial to it, because its nerve enters from the deep side.' },
                { t: 'practice', refs: ['cheek-reconstruction:q9', 'cheek-reconstruction:q10'] },
            ],
            drill: [{ m: 'cheek-reconstruction', c: ['elevate'] }, { m: 'salivary-tumors', c: ['trunk-id'] }],
        },
        {
            id: 'lid',
            n: '2.3',
            title: 'Hold the eyelid up',
            ref: ['FPRS/Cheek flap reconstruction requires deep periosteal suspension to the orbital rim and lateral retinaculum to prevent lower eyelid retraction and ectropion'],
            blocks: [
                { t: 'p', x: 'Ectropion starts on the table and shows weeks later. Mark the anchor points before you look.' },
                {
                    t: 'layers',
                    id: 'suspension-map',
                    alt: 'Side view of the face. Switches add the flap incision and deep anchor points at the lateral orbital rim and zygoma, the inferior orbital rim and the nasofacial sulcus.',
                    base: 'images/oksat/cheek-reconstruction/face-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'suspension', label: 'Anchor points', src: 'images/oksat/cheek-reconstruction/cheek-suspension.svg' },
                        { id: 'incision-line', label: 'Flap incision', src: 'images/oksat/cheek-reconstruction/cheek-incision-line.svg' },
                    ],
                    cap: 'Schematic. Arrows show the direction of support.',
                },
                { t: 'ol', items: [
                    '**Before:** pull the lid down and let go. Slow return means a lax lid.',
                    '**Incision:** above the lateral canthus. Lash-line incisions suit only firm young lids; use the orbital rim in older patients. [[src|Baker]]',
                    '**Anchor:** periosteum of the inferior and lateral orbital rim and the nasofacial sulcus, with long-lasting absorbable suture. [[src|Baker]]',
                    '**Direction:** up and sideways. No vertical pull on the lid.',
                    '**Extra support:** lateral canthopexy in older or lax lids [[src|Baker]]; a Frost suture for the first days [[src|Manana]].',
                ] },
                { t: 'call', k: 'mech', label: 'Why bone', blocks: [{ t: 'p', x: 'A cheek flap is heavy and scars downward. If the skin edge carries the weight, the lid follows it. If the periosteum carries it, the skin edges only need to meet.' }] },
                { t: 'check', id: 'c1', q: 'Name the anchor points for a cheek flap near the eyelid.', a: 'Periosteum of the inferior orbital rim, the lateral orbital rim and zygoma, and the nasofacial sulcus.' },
                { t: 'check', id: 'c2', q: 'Which patient needs a canthopexy added at the first operation?', a: 'One with a lax lower lid, usually older, or with facial weakness, when the defect or the flap edge reaches the lid.' },
                { t: 'practice', refs: ['cheek-reconstruction:q11', 'cheek-reconstruction:q12'] },
            ],
            drill: [{ m: 'cheek-reconstruction', c: ['lid'] }],
        },
        {
            id: 'contour',
            n: '2.4',
            title: 'Fill the hollow, block Frey',
            ref: [
                'Head_and_Neck/Frey syndrome results from aberrant auriculotemporal reinnervation of sweat glands after parotidectomy',
                'Head_and_Neck/Intradermal botulinum toxin and topical aluminum chloride treat symptomatic Frey syndrome',
            ],
            blocks: [
                { t: 'p', x: 'One layer can do two jobs: replace volume, and keep cut parasympathetic fibers away from the sweat glands of the skin.' },
                {
                    t: 'table', wide: true,
                    head: ['Option', 'Volume', 'Odds of clinical Frey against nothing', 'Watch for'],
                    rows: [
                        ['Temporoparietal fascia', 'Little', '0.07 (0.004 to 0.57)', 'Temporal scar, hair loss, temporal branch'],
                        ['Dermal matrix', 'Little', '0.09 (0.02 to 0.35)', 'Cost; seroma'],
                        ['Free fat or dermis-fat', 'Good', '0.11 (0.03 to 0.42)', 'Partial resorption: overfill a little'],
                        ['Sternocleidomastoid flap', 'Moderate', '0.38 (0.18 to 0.73)', 'Neck hollow; spinal accessory nerve'],
                        ['SMAS flap', 'Little', '0.42 (0.19 to 0.97)', 'Only if the SMAS was spared'],
                        ['**From**', '', '[[src|De Virgilio 2021]]', '[[src|Study doc]]'],
                    ],
                },
                { t: 'p', x: 'Read those ranges. They overlap widely, so the **ranking** is weak while the main message is strong: a barrier beats none. Two other pooled analyses agree for dermal matrix: relative risk of symptoms 0.32 [[src|Zeng 2012]] and 0.22 [[src|Linn 2022]].' },
                { t: 'ul', items: [
                    'Deep hollow, no radiation: **fat**',
                    'Shallow bed, low volume need: **dermal matrix**',
                    'Neck already open, muscle healthy: **sternocleidomastoid**, based superiorly on occipital branches [[src|Study doc]]',
                    'Large, radiated or through SMAS and muscle: **free flap** with its own fat',
                ] },
                { t: 'p', x: 'If recurrence is a concern, ask before you bury tissue in the bed: a bulky fill can hide a nodule. [[src|Reasoning]]' },
                { t: 'check', id: 'c1', q: 'Trace the fibers that cause Frey syndrome, from brainstem to skin.', a: 'Inferior salivatory nucleus, glossopharyngeal nerve, tympanic (Jacobson) nerve, lesser petrosal nerve, otic ganglion, auriculotemporal nerve. After injury they regrow into sweat glands and vessels of the skin.' },
                { t: 'check', id: 'c2', q: 'Fascia has the lowest odds ratio, 0.07. Why is it not proven to be the best barrier?', a: 'Its interval runs from 0.004 to 0.57 and overlaps dermal matrix and fat almost completely. The network rests partly on indirect comparisons.' },
                { t: 'practice', refs: ['cheek-reconstruction:q13', 'cheek-reconstruction:q14', 'salivary-tumors:q57'] },
            ],
            drill: [{ m: 'cheek-reconstruction', c: ['contour'] }],
        },
    ],
};
(window.OKSAT_CHAPTERS = window.OKSAT_CHAPTERS || {})['cheek-reconstruction/steps'] = window.__OKSAT_CHAPTER;
