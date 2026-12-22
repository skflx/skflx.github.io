/* =============================================================
   Choosing the lift
   OKSAT · Interactive learning · brow-lift · chapter 2
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'planning',
    title: 'Choosing the lift',
    kicker: '2 · Planning',
    review: 'draft',
    lede: 'Find out what dropped, measure the forehead with a named landmark, then let the hairline choose the approach.',
    src: 'Lighthall 2013 · Terella 2013 · CR3 · Marten 1999 · Owner',
    tldr: [
        'In women the brow peaks between the **lateral limbus** and the **lateral canthus**. In men it is flat at the rim.',
        'Lift the brow with a finger, forehead relaxed. Fold gone: brow. Fold stays: lid skin. Low margin: levator.',
        'A forehead height means nothing without its lower landmark.',
        'Hairline not raised, forehead shortened, hairline lowered: three different promises.',
        'Brow first, then remeasure the lid. Leave at least 20 mm from lash to brow.',
    ],
    sections: [
        {
            id: 'brow-shape',
            n: '2.1',
            title: 'Where the brow should sit',
            ref: ['FPRS/Facial horizontal fifths and vertical thirds define baseline aesthetic analysis and proportions'],
            blocks: [
                { t: 'p', x: 'The goal is a brow in the right **shape**, not simply a higher one. Three lines set it. [[src|Terella 2013 p107]]' },
                {
                    t: 'figure',
                    src: 'images/oksat/brow-lift/brow-and-forehead.svg',
                    alt: 'Front view of a face. A vertical line from the nasal ala marks where the brow starts. The peak zone lies between the lateral limbus and the lateral canthus. A line from the ala through the lateral canthus marks where the brow ends. Two rulers measure the same forehead: 6.3 cm from the glabella and 5.2 cm from the brow.',
                    label: 'Brow landmarks and two forehead rulers',
                    cap: 'Schematic. The rulers on the forehead are used in section 2.3.',
                },
                {
                    t: 'table',
                    head: ['Part', 'Landmark'],
                    rows: [
                        ['Start', 'Vertical line up from the nasal ala'],
                        ['Peak, women', 'Between the lateral limbus and the lateral canthus, brow above the rim'],
                        ['Peak, men', 'No real arch; brow flat, at the rim'],
                        ['End', 'On a line from the ala through the lateral canthus'],
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'The female peak is placed over the lateral limbus, [[src|Lighthall 2013 p620]] at the limbus **or** the canthus, [[src|Terella 2013 p107]] or between them. [[src|CR3 p33]] **What this guide teaches:** the zone between the two holds all three.' },
                    ],
                },
                { t: 'call', k: 'pearl', label: 'The common error is medial', blocks: [{ t: 'p', x: 'In 69 postoperative brows from published endoscopic series, 62 peaked medially or centrally. [[src|Şibar 2025]] A high medial brow reads as surprise.' }] },
                { t: 'check', id: 'c1', q: 'Mark the start, peak and end of a woman’s brow on an imaginary face. How does a man’s differ?', a: 'Start: vertical from the ala. Peak: between lateral limbus and lateral canthus. End: on the ala to lateral canthus line.\nIn men the brow is flatter and sits at the rim.' },
                { t: 'check', id: 'c2', q: 'A plan puts most of the lift over the medial brow. What will the patient look like?', a: 'Surprised. The medial end rises and the peak moves the wrong way.' },
                { t: 'practice', refs: ['brow-lift:q13', 'brow-lift:q34'] },
            ],
            drill: [{ m: 'brow-lift', c: ['brow-shape'] }],
        },
        {
            id: 'three-ptoses',
            n: '2.2',
            title: 'Brow, lid skin or lid margin: which one dropped?',
            blocks: [
                { t: 'p', x: 'Three different problems look like "heavy eyelids". A brow lift fixes only one of them.' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Relax the forehead.** Eyes gently closed, then opened without raising the brows. Otherwise frontalis hides the ptosis. [[src|Owner]]' },
                        { n: '2', x: '**Lift the brow** to its planned height with a finger and look at the lid fold. [[src|Owner]]' },
                        { n: '3', x: '**Measure MRD1** (light reflex to upper lid margin). Normal is 4 to 5 mm. [[src|CR3]]' },
                        { n: '4', x: '**Check closure and the eye surface:** lagophthalmos, Bell’s phenomenon, dry eye, corneal sensation. [[src|Owner]]' },
                    ],
                },
                {
                    t: 'table',
                    head: ['Diagnosis', 'With the brow held up', 'Treat'],
                    rows: [
                        ['**Brow ptosis**', 'The fold clears', 'The brow'],
                        ['**Dermatochalasis**', 'Extra lid skin remains', 'Upper blepharoplasty'],
                        ['**Blepharoptosis**', 'The lid margin is still low', 'Levator work-up'],
                    ],
                },
                { t: 'call', k: 'trap', label: 'They coexist', blocks: [{ t: 'p', x: 'MRD1 below 4 mm, or a palpebral fissure under 10 mm, may signify lid ptosis. [[src|Lighthall 2013 p620]] Find it before surgery, because afterwards it looks like an uneven brow lift.' }] },
                { t: 'call', k: 'mech', label: 'Functional, not cosmetic', blocks: [{ t: 'p', x: 'For a functional lift, record visual fields with the brow and lid untaped and then taped, plus photographs at rest. Payer thresholds vary, so check yours. [[src|Owner]]' }] },
                { t: 'check', id: 'c1', q: 'You lift the brow. The lid fold vanishes, but the lid margin still sits near the pupil. What are the two diagnoses?', a: 'Brow ptosis (the fold cleared) and blepharoptosis (the margin is still low). The lift alone will leave the second.' },
                { t: 'check', id: 'c2', q: 'Why might a patient with severe brow ptosis have a normal measured brow height?', a: 'Frontalis is holding the brow up so the patient can see. Relax the forehead and measure again.' },
                { t: 'practice', refs: ['brow-lift:q14', 'brow-lift:q15', 'brow-lift:q16'] },
            ],
            drill: [{ m: 'brow-lift', c: ['three-ptoses'] }],
        },
        {
            id: 'forehead-height',
            n: '2.3',
            title: 'Forehead height and three hairline promises',
            blocks: [
                { t: 'p', x: 'The same forehead gives two different numbers, depending on where the ruler starts. The figure in 2.1 shows both on one face.' },
                {
                    t: 'table',
                    head: ['Measured from', 'Figure', 'Used for'],
                    rows: [
                        ['**Brow** to hairline', 'About 5 cm [[src|Lighthall 2013 p620]]', 'Ideal height'],
                        ['**Brow** to hairline', 'Under 6 cm [[src|CR3 p33]]', 'Suits an endoscopic lift'],
                        ['**Glabella** to hairline', '6.2 cm mean in Japanese women, 6.65 cm in men [[src|Kashiyama 2021]]', 'Average, not long'],
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'The owner’s self-test calls a forehead long above about 6 cm from the **glabella**. [[src|Owner]] The published 6 cm limit is measured from the **brow**. [[src|CR3 p33]] Applied to the glabella it calls an average forehead long.' },
                        { t: 'p', x: '**What this guide teaches:** write the landmark beside the number, and use the threshold as a prompt to think, not a rule.' },
                    ],
                },
                { t: 'h', x: 'What can you promise about the hairline?' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Not raised.** Skin comes off in front of the hair, so the hair stays put. Pretrichial: yes.' },
                        { n: '2', x: '**Forehead shortened.** The brow comes up toward a fixed hairline. Pretrichial: yes.' },
                        { n: '3', x: '**Hairline lowered.** The scalp behind is freed and moved forward. Pretrichial: only with scalp advancement. [[src|Marten 1999]]' },
                    ],
                },
                { t: 'call', k: 'pearl', label: 'Ask which edge moves', blocks: [{ t: 'p', x: 'Forehead edge up: a brow lift. Scalp edge down: a hairline-lowering operation.' }] },
                { t: 'check', id: 'c1', q: 'Your note says "forehead 6 cm". A colleague disagrees that it is long. How can you both be right?', a: 'You used different lower landmarks. 6 cm from the brow is above the usual limit; 6 cm from the glabella is about average.' },
                { t: 'check', id: 'c2', q: 'Explain to a patient why removing skin at the hairline does not bring the hairline down.', a: 'The forehead edge moves up to meet the hairline. The hair-bearing side stays where it is unless the scalp behind it is freed and advanced.' },
                { t: 'practice', refs: ['brow-lift:q17', 'brow-lift:q18', 'brow-lift:q19'] },
            ],
            drill: [{ m: 'brow-lift', c: ['forehead-height'] }],
        },
        {
            id: 'approach',
            n: '2.4',
            title: 'Choosing the approach',
            ref: [
                'FPRS/Coronal and pretrichial open browlifts address severe brow ptosis with high versus low hairlines',
                'FPRS/Endoscopic browlift releases the conjoint tendon and arcus marginalis along the supraorbital rim',
            ],
            blocks: [
                { t: 'p', x: 'Ask three questions in order: **Where is the hairline? How bad is the ptosis? Is it the same on both sides?** The table follows from the answers. [[src|Lighthall 2013 p620–622]]' },
                {
                    t: 'table', wide: true,
                    head: ['Approach', 'Best for', 'Hairline', 'Main cost'],
                    rows: [
                        ['**Pretrichial / trichophytic**', 'High hairline or long forehead', 'Not raised; forehead shortens', 'Scar at the hairline; scalp numbness'],
                        ['**Coronal**', 'Normal to low hairline', 'Rises', 'Hidden scar, wide numbness, hair loss'],
                        ['**Endoscopic**', 'Normal to low hairline, mild to moderate ptosis', 'Rises slightly [[src|Owner]]', 'Equipment, learning curve, fixation'],
                        ['**Midforehead**', 'Men with deep lines and hair loss', 'Unchanged', 'Scar in a forehead crease'],
                        ['**Direct**', 'One-sided or paralytic ptosis, thick male brows', 'Unchanged', 'Scar above the brow'],
                    ],
                },
                { t: 'call', k: 'pearl', label: 'Baldness is about the scar', blocks: [{ t: 'p', x: 'A review book says baldness does not rule out a brow lift; [[src|CR3 p33]] a technique paper lists it against **coronal** lifts. [[src|Lighthall 2013 p621]] Both are right: baldness limits where a scar can hide, not whether the brow can move.' }] },
                {
                    t: 'deep',
                    title: 'Paralytic brow ptosis',
                    blocks: [
                        { t: 'p', x: 'With frontalis paralysed, a direct lift is precise and one-sided. One textbook sets the paralysed brow about 4 to 8 mm above the other side, higher when the forehead skin is lax, and sutures it to periosteum. [[src|Baker p564]]' },
                        { t: 'p', x: 'Lifting the brow can worsen incomplete eye closure in facial palsy. Check lagophthalmos first and plan lid support with it. [[src|Owner]]' },
                        { t: 'p', x: 'The owner’s self-test calls the direct lift the most durable. [[src|Owner]] The one randomised trial read here does not support that for the conventional technique: in this 10-patient pilot the brow was back at its starting height by 12 months. [[src|Wannasupaphol 2026]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'High hairline, even bilateral ptosis, no hair loss. Which approach, and which one would make the proportions worse?', a: 'A hairline incision (pretrichial or trichophytic). A coronal lift would raise the hairline further.' },
                { t: 'check', id: 'c2', q: 'Why is "contraindicated in baldness" incomplete?', a: 'It applies to the coronal scar, which would show. Other approaches hide the scar elsewhere or accept a visible one.' },
                { t: 'practice', refs: ['brow-lift:q20', 'brow-lift:q21', 'brow-lift:q22'] },
            ],
            drill: [{ m: 'brow-lift', c: ['approach'] }],
        },
        {
            id: 'lid-safety',
            n: '2.5',
            title: 'Protect the eye: lid skin and tear film',
            ref: ['FPRS/Upper blepharoplasty requires precise skin crease marking to avoid lagophthalmos'],
            blocks: [
                { t: 'p', x: 'Raising the brow borrows skin from the upper lid. If too little is left, the lids will not close.' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Ask about dry eye** and lubricant drops. Suspicion calls for a Schirmer or tear break-up test and an eye review. [[src|Lighthall 2013 p620]]' },
                        { n: '2', x: '**Ask about previous blepharoplasty.** Those patients are most at risk of lagophthalmos. [[src|Terella 2013 p114]]' },
                        { n: '3', x: '**Set the brow first.** [[src|Lighthall 2013 p622]]' },
                        { n: '4', x: '**Remeasure the lid**, then trim only what is left over.' },
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'Skin to leave between lash line and brow: at least 15 mm, [[src|CR3 p35]] or more than 20 mm. [[src|Martin 2016]] **What this guide teaches:** at least 20 mm. Leaving more is easy to correct; an exposed cornea is not.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why does the brow go before the lids when both are planned?', a: 'The lift uses up lid skin. Cutting the lid first risks removing skin the raised brow needs, and the lids may not close.' },
                { t: 'check', id: 'c2', q: 'Which two parts of the history most raise the risk of an exposed cornea?', a: 'Dry-eye symptoms and a previous upper blepharoplasty.' },
                { t: 'practice', refs: ['brow-lift:q23', 'brow-lift:q24'] },
            ],
            drill: [{ m: 'brow-lift', c: ['lid-safety'] }],
        },
    ],
};
(window.OKSAT_CHAPTERS = window.OKSAT_CHAPTERS || {})['brow-lift/planning'] = window.__OKSAT_CHAPTER;
