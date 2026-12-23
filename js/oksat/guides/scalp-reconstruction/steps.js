/* =============================================================
   The critical steps
   OKSAT · Interactive learning · scalp-reconstruction · chapter 2
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'steps',
    title: 'The critical steps',
    kicker: '2 · Critical steps',
    review: 'draft',
    lede: 'The scalp opens easily and closes badly. The work is planning a flap big enough, raising it in the bloodless plane, and making the galea take the tension.',
    src: 'Baker · Desai 2015',
    tldr: [
        'Raise under the galea, leave the pericranium on the bone.',
        'Draw the flap larger than looks reasonable: 4 to 6 times the defect width.',
        'Keep a named artery in the base.',
        'Score galea across the direction of pull, and stop when it gives.',
        'Close the galea first. The skin should meet without tension.',
        'Leave the standing cone. Cutting it narrows the pedicle.',
    ],
    sections: [
        {
            id: 'planes',
            n: '2.1',
            title: 'Planes, vessels, loose and tight',
            ref: ['FPRS/Scalp local flap design exploits loose temporoparietal tissue laxity and galeal scoring to reconstruct rigid vertex defects'],
            blocks: [
                { t: 'p', x: '**Draw it first.** Name the layers from skin to diploe, then mark the flap plane and the vessels.' },
                {
                    t: 'layers',
                    id: 'layer-map',
                    alt: 'Section through scalp and skull. Switches add the layer names, the flap plane with the vessels, and galeal scoring cuts.',
                    base: 'images/oksat/scalp-reconstruction/layers-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'labels', label: 'Layers', src: 'images/oksat/scalp-reconstruction/layers-labels.svg' },
                        { id: 'plane', label: 'Flap plane & vessels', src: 'images/oksat/scalp-reconstruction/layers-plane.svg' },
                        { id: 'scoring', label: 'Scoring', src: 'images/oksat/scalp-reconstruction/layers-scoring.svg' },
                    ],
                    cap: 'Schematic, not to scale.',
                },
                { t: 'p', x: 'Now the map. Mark where the scalp moves, where the arteries enter, and where a melanoma may drain.' },
                {
                    t: 'layers',
                    id: 'head-map',
                    alt: 'Side view of the head. Switches add tight and loose zones, the arteries, and the node groups.',
                    base: 'images/oksat/scalp-reconstruction/head-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'zones', label: 'Tight & loose', src: 'images/oksat/scalp-reconstruction/head-zones.svg' },
                        { id: 'arteries', label: 'Arteries', src: 'images/oksat/scalp-reconstruction/head-arteries.svg' },
                        { id: 'nodes', label: 'Nodes', src: 'images/oksat/scalp-reconstruction/head-nodes.svg' },
                    ],
                    cap: 'Schematic. Switch on one layer at a time.',
                },
                { t: 'ul', items: [
                    '**Tight:** the vertex, where the galea is dense and no muscle lies under it [[src|Baker]]',
                    '**Loose:** forehead, temples, and occiput below the nuchal line [[src|Baker]]',
                    '**Midline:** few vessels cross it, so do not ask a flap to live across it [[src|Baker]]',
                ] },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Where are the vessels?** Baker puts them within the galea and temporoparietal fascia; elsewhere the same chapter says immediately superficial to it. Desai puts them in the subcutaneous layer.' },
                        { t: 'p', x: '**What to do with it:** both agree they lie at or above the galea. So the subgaleal plane is safe, and a score that goes **through** the galea is not.' },
                    ],
                },
                { t: 'p', x: 'At the temple the plane changes. The temporal branch runs in the temporoparietal fascia. Near the arch, go **deep** to the superficial layer of the deep temporal fascia. [[src|Baker]]' },
                { t: 'check', id: 'c1', q: 'Why is the vertex tight and the temple loose?', a: 'The vertex has a dense galea with no muscle beneath it. The temple has a thinner galea over muscle, which stretches.' },
                { t: 'check', id: 'c2', q: 'Your flap crosses into the temple. Which nerve is at risk, and where does it run?', a: 'The temporal branch of the facial nerve, in the temporoparietal fascia. Pass deep to it.' },
                { t: 'practice', refs: ['scalp-reconstruction:q8', 'scalp-reconstruction:q9'] },
            ],
            drill: [{ m: 'scalp-reconstruction', c: ['planes'] }],
        },
        {
            id: 'design',
            n: '2.2',
            title: 'Draw the flap',
            ref: [
                'FPRS/Rotation flaps redistribute closing tension along a curvilinear arc of rotation',
                'FPRS/Scalp reconstruction requires galeal score incisions and large rotational pinwheel flaps',
            ],
            blocks: [
                { t: 'p', x: '**Draw it first.** Four heads, four defects. Draw a different flap on each, then compare.' },
                {
                    t: 'layers',
                    id: 'flap-map',
                    alt: 'Four heads seen from above, each with a round defect. Switches add the incisions for rotation, O-to-Z, pinwheel and three-flap repairs, and arrows for flap movement.',
                    base: 'images/oksat/scalp-reconstruction/flaps-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'cuts', label: 'Cuts', src: 'images/oksat/scalp-reconstruction/flaps-cuts.svg' },
                        { id: 'moves', label: 'Movement', src: 'images/oksat/scalp-reconstruction/flaps-moves.svg' },
                    ],
                    cap: 'Schematic. The dashed line on flap 1 is an optional back-cut.',
                },
                {
                    t: 'table', wide: true,
                    head: ['Flap', 'Use it for', 'Price'],
                    rows: [
                        ['**Rotation**', 'Most defects', 'One very long scar'],
                        ['**O-to-Z**', 'Vertex; two flaps share the tension', 'Two scars; central T-points'],
                        ['**Pinwheel**', 'Central defects; three flaps turn the same way', 'Three scars and a tight center'],
                        ['**Three-flap (Orticochea)**', 'Large defects, up to 9 × 12 cm [[src|Baker]]', 'The whole scalp is undermined; hair direction is scrambled'],
                    ],
                },
                { t: 'h', x: 'Five design rules' },
                { t: 'ol', items: [
                    'Border length 4 to 6 times the defect width [[src|Baker]] [[src|Desai 2015]]',
                    'A named artery in a wide base',
                    'Curve follows the hairline; bevel follows the hair shafts [[src|Baker]]',
                    'Forehead and hair-bearing scalp get **separate** flaps [[src|Baker]]',
                    'Bring skin from the loose side toward the tight side',
                ] },
                { t: 'p', x: 'Worked example: a defect 5 cm wide needs a border of 20 to 30 cm. [[src|Baker]] If that will not fit without crossing the midline or an old scar, use two or three flaps.' },
                { t: 'check', id: 'c1', q: 'Why must scalp rotation flaps be so much longer than facial ones?', a: 'The galea barely stretches and the skull is convex, so reach comes from length and wide undermining, not elasticity.' },
                { t: 'check', id: 'c2', q: 'What does a back-cut gain, and what does it cost?', a: 'It lowers tension and adds reach. It narrows the pedicle and can cut its artery.' },
                { t: 'practice', refs: ['scalp-reconstruction:q10', 'scalp-reconstruction:q11'] },
            ],
            drill: [{ m: 'scalp-reconstruction', c: ['design'] }],
        },
        {
            id: 'raise',
            n: '2.3',
            title: 'Raise, score, close',
            ref: ['FPRS/Scalp laceration repair requires layered subgaleal and galeal closure with galeatomy to achieve tension-free closure'],
            blocks: [
                {
                    t: 'sequence',
                    id: 's1',
                    q: 'Put the rotation flap in order.',
                    items: [
                        'Confirm the margin and draw the flap',
                        'Cut along the hair shafts, clips on the edges',
                        'Raise under the galea, pericranium stays down',
                        'Undermine the surrounding scalp widely',
                        'Test the reach, then score the galea if short',
                        'Pin the leading edge into the defect',
                        'Close galea by halves, then skin',
                    ],
                },
                { t: 'h', x: 'Where it is difficult' },
                { t: 'ul', items: [
                    '**Bleeding edges.** Use hemostatic clips, then brief bipolar when they come off. Monopolar above the galea kills follicles. [[src|Desai 2015]]',
                    '**Losing the pericranium.** If it lifts with the flap, stop and find the areolar plane again. It is your fallback bed for a graft.',
                    '**Scoring too deep.** Cut from the underside, through galea only, across the direction of pull. The vessels sit just beyond. [[src|Baker]]',
                    '**The tip that will not reach.** Undermine more and score before you back-cut. Each score gains about 1 to 2 mm. [[src|Study doc]]',
                    '**The standing cone.** Leave it. It flattens, and excising it narrows the base. [[src|Baker]]',
                ] },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**How far apart are the scores?** About 1 cm. [[src|Study doc]] Or 15 to 20 mm. [[src|Desai 2015]] No source read here compares them. Desai also notes slightly more hematoma after scoring.' },
                        { t: 'p', x: '**What this guide teaches:** start at 15 to 20 mm, stretch, and add scores between only if you need them. [[src|Reasoning]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Which layer carries the tension at closure, and why?', a: 'The galea. It is strong, and it spares the hair follicles in the skin above it.' },
                { t: 'check', id: 'c2', q: 'The flap is 1 cm short. What do you try, in order?', a: 'Wider subgaleal undermining, then galeal scoring, then time and traction. A back-cut comes last, with the artery identified.' },
                { t: 'practice', refs: ['scalp-reconstruction:q12', 'scalp-reconstruction:q13'] },
            ],
            drill: [{ m: 'scalp-reconstruction', c: ['raise'] }],
        },
        {
            id: 'bone',
            n: '2.4',
            title: 'Grafts and bare bone',
            ref: ['FPRS/Calvarial bone denuded of periosteum requires outer table burring to diploic bone or vascularized flap coverage to prevent osteonecrosis'],
            blocks: [
                { t: 'p', x: 'One question decides this section: **is there pericranium?**' },
                {
                    t: 'cards', cols: 2,
                    items: [
                        { h: 'Pericranium present', blocks: [
                            { t: 'ul', items: ['Split-thickness skin graft takes', 'Suits a bald vertex, or a site you must watch', 'Thin, hairless, dented', 'Avoid if radiation is coming: it breaks down [[src|Baker]]'] },
                        ] },
                        { h: 'Pericranium gone', blocks: [
                            { t: 'ul', items: ['Local flap over the bone; graft the donor site', 'Pericranial or temporoparietal fascia flap, then graft', 'Burr the outer table to bleeding diploe, granulate, graft later', 'Dermal template, then graft'] },
                        ] },
                    ],
                },
                { t: 'p', x: 'Healing by secondary intention also works in selected patients: 38 wounds down to bone all healed, in about 7 weeks with pericranium and 13 weeks without. [[src|Desai 2015]]' },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Burr the outer table?** Baker sees some benefit, because it opens the diploe. Desai lists it as an option but notes authors who report poor healing and an unacceptable risk.' },
                        { t: 'p', x: '**What this guide teaches:** vascularized cover first. Burr when the patient cannot have a flap, and never in a bed that will be radiated without one. [[src|Reasoning]]' },
                    ],
                },
                { t: 'p', x: 'A vacuum dressing is contraindicated while tumor may remain in the bed. [[src|Desai 2015]]' },
                { t: 'check', id: 'c1', q: 'Why does a skin graft fail on bare bone?', a: 'Cortical bone without pericranium has no surface vessels to nourish the graft.' },
                { t: 'check', id: 'c2', q: 'Name three ways to cover bare calvarium without a free flap.', a: 'A rotated scalp flap, a pericranial or temporoparietal fascia flap with a graft, and burring or a dermal template followed by a delayed graft.' },
                { t: 'practice', refs: ['scalp-reconstruction:q14', 'scalp-reconstruction:q15'] },
            ],
            drill: [{ m: 'scalp-reconstruction', c: ['bone'] }],
        },
    ],
};
(window.OKSAT_CHAPTERS = window.OKSAT_CHAPTERS || {})['scalp-reconstruction/steps'] = window.__OKSAT_CHAPTER;
