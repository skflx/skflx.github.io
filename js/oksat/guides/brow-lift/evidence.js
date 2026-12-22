/* =============================================================
   What the evidence can support
   OKSAT · Interactive learning · brow-lift · chapter 4
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   Conflict record: plans/2026-12-22-brow-lift-source-conflicts.md
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'evidence',
    title: 'What the evidence can support',
    kicker: '4 · Evidence',
    review: 'draft',
    lede: 'Most of this operation rests on small retrospective series and expert habit. This chapter takes the five claims you will hear most and says how far each one reaches.',
    src: 'Primary studies 1995–2026; chips marked "abstract read" were not read in full',
    tldr: [
        'The bevel has one blinded comparison behind it, and it was a **facelift** trial.',
        'Mowlavi 2007 measured temporal follicles in cadavers. It did not measure scars or the frontal hairline.',
        'Knize’s "always cut" is about the **coronal** incision.',
        'A distance without its landmark is not a fact.',
        'Lasting lift is a few millimetres and looks alike across approaches, in studies too weak to prove equality.',
    ],
    sections: [
        {
            id: 'ev-bevel',
            n: '4.1',
            title: 'Claim: cutting across the follicles gives a better scar',
            blocks: [
                {
                    t: 'cards', cols: 1,
                    items: [
                        {
                            h: 'Split-face facelift trial (Camirand and Doucet 1997)',
                            blocks: [
                                { t: 'p', x: '**Claim:** a cut across the follicles heals better than a parallel one.' },
                                { t: 'p', x: '**Numbers:** 30 patients, one side each way, patients and examiners blinded. The across side looked better in 95%. [[src|Camirand 1997]]' },
                                { t: 'p', x: '**Limits:** facelift hairline, not frontal. Only the abstract was read, so scar scale and follow-up are unknown here. The authors open by saying the profession had not settled the question.' },
                            ],
                        },
                        {
                            h: 'Temporal follicle histology (Mowlavi 2007)',
                            blocks: [
                                { t: 'p', x: '**Claim it is cited for:** better frontal brow-lift scars.' },
                                { t: 'p', x: '**Numbers:** 227 temporal follicles from 16 cadavers, leaving the skin at 16 ± 3°. [[src|Mowlavi 2007]]' },
                                { t: 'p', x: '**Limits:** no patient healed in this study. The frontal hairline is its background, not its data. It explains why the cut might work; it does not show that it does.' },
                            ],
                        },
                        {
                            h: 'Brow and face trial (Feinendegen 2019)',
                            blocks: [
                                { t: 'p', x: '**Numbers:** five patients, bevelled against vertical, scar scores 15 against 18.4, p = 0.7. [[src|Feinendegen 2019]]' },
                                { t: 'p', x: '**Limits:** far too small to detect a difference. "Not significant" here means "not answered".' },
                            ],
                        },
                    ],
                },
                { t: 'call', k: 'pearl', label: 'What this guide teaches', blocks: [{ t: 'p', x: 'Cutting across the follicles is a reasoned departure from the usual rule, with **indirect** support. No controlled trial has tested it at the frontal hairline. Say both halves.' }] },
                { t: 'check', id: 'c1', q: 'Defend the across-follicle bevel in two sentences, including its weakness.', a: 'It keeps the bulbs in the scalp edge so hair regrows through the scar, and a blinded split-face trial favoured it. That trial was in facelifts, and nobody has tested it at the frontal hairline.' },
                { t: 'check', id: 'c2', q: 'What three things do you check before using a paper to support a technique?', a: 'Site, subjects and endpoint: was it this location, in living patients, measuring the outcome you claim?' },
                { t: 'practice', refs: ['brow-lift:q41', 'brow-lift:q42'] },
            ],
            drill: [{ m: 'brow-lift', c: ['ev-bevel'] }],
        },
        {
            id: 'ev-plane',
            n: '4.2',
            title: 'Claim: a deep plane saves scalp sensation',
            blocks: [
                {
                    t: 'cards', cols: 1,
                    items: [
                        {
                            h: 'Cadaver study of the deep division (Knize 1998)',
                            blocks: [
                                { t: 'p', x: '**Numbers:** in 25 cadavers a coronal incision always cut the deep supraorbital division, with a subgaleal or a subperiosteal flap. [[src|Knize 1998]]' },
                                { t: 'p', x: '**The author’s conclusion:** the claim is half right. A subperiosteal plane is the better one for sensation, but only with **limited** incisions placed clear of the nerve. [[src|Knize 1998]]' },
                                { t: 'p', x: '**Limits:** coronal incision only. Extending it to a full-depth pretrichial cut is a sensible inference, not a finding.' },
                            ],
                        },
                        {
                            h: 'Sensation after open and endoscopic lifts (Guillot 2011)',
                            blocks: [
                                { t: 'p', x: '**Numbers:** in 21 patients followed forward, open lifts were number to 12 to 14 weeks and no different by 24 to 26 weeks. In 58 other patients studied in retrospect, open was still worse at 6 to 18 months and not after 18. [[src|Guillot 2011]]' },
                                { t: 'p', x: '**Why the two arms disagree:** different patients, different designs, small numbers. The honest answer is "months, sometimes more than a year".' },
                            ],
                        },
                        {
                            h: 'Flap blood supply (Guyuron 1999, Fattahi 2015)',
                            blocks: [
                                { t: 'p', x: '**Numbers:** delayed healing in 3 patients with subcutaneous flaps, 2 of them smokers. [[src|Guyuron 1999]] A subgaleal version was proposed for better supply. [[src|Fattahi 2015]]' },
                                { t: 'p', x: '**Limits:** three patients and a technique note. A reason for care in smokers, not a rate.' },
                            ],
                        },
                    ],
                },
                { t: 'call', k: 'pearl', label: 'What this guide teaches', blocks: [{ t: 'p', x: 'The **incision** decides the fate of the deep division as much as the plane does. Every plane has a sensory cost, and it usually improves.' }] },
                { t: 'check', id: 'c1', q: 'Someone says, "We go subperiosteal, so the scalp stays sensate." What is missing?', a: 'The incision. If it crosses the deep division on the way to bone, the plane cannot save it.' },
                { t: 'check', id: 'c2', q: 'Why does "no difference at six months" not mean "sensation is normal at six months"?', a: 'It compares two operated groups. Both may still be reduced from before surgery.' },
                { t: 'practice', refs: ['brow-lift:q43', 'brow-lift:q40'] },
            ],
            drill: [{ m: 'brow-lift', c: ['ev-plane'] }],
        },
        {
            id: 'ev-landmarks',
            n: '4.3',
            title: 'Claim: the nerve is exactly here',
            blocks: [
                { t: 'p', x: 'Most landmark arguments end once you ask what each number was measured from.' },
                {
                    t: 'table', wide: true,
                    head: ['Structure', 'Figure one', 'Figure two', 'Why they differ'],
                    rows: [
                        ['Temporal branch enters muscle', 'About 1 cm above the **rim** [[src|Terella 2013 p106]]', '1.5 to 2 cm above the **lateral brow** [[src|Hong 2025]]', 'Different landmark'],
                        ['Pitanguy’s line, start', '0.5 cm **below** the tragus [[src|CR3 p47]]', '0.5 cm **in front of** it [[src|Terella 2013 p106]]', 'Definition drifted'],
                        ['Pitanguy’s line, end', '1.5 cm **above** the lateral brow [[src|CR3 p47]]', '1.5 cm **lateral** to it [[src|Terella 2013 p106]]', 'Definition drifted'],
                        ['Supraorbital opening', '**Medial limbus** line [[src|sk.oto]]', '**Midpupil** line [[src|Owner]]', 'The second does not fit the measurements'],
                    ],
                },
                {
                    t: 'deep',
                    title: 'Work it out: is the notch at the pupil?',
                    blocks: [
                        { t: 'ol', items: [
                            'The mean distance between pupils is 62.5 mm, so each pupil sits about 31 mm from the midline. [[src|Yildirim 2015]]',
                            'Mean supraorbital distance is 21 to 23 mm in one study and 26.5 mm in another. [[src|Kabakcı 2025]] [[src|Domeshek 2019]]',
                            'The opening is therefore about 5 to 10 mm **medial** to the pupil, near the medial limbus. [[src|Yildirim 2015]] [[src|Kabakcı 2025]]',
                        ] },
                        { t: 'p', x: 'This is arithmetic across different populations, not a published comparison. It is good enough to retire "midpupillary", not to replace your finger.' },
                    ],
                },
                { t: 'call', k: 'pearl', label: 'Count authors, not papers', blocks: [{ t: 'p', x: 'The two technique papers behind the rim figure share a senior author. Treat them as one opinion. [[src|Terella 2013]] [[src|Lighthall 2013]]' }] },
                { t: 'check', id: 'c1', q: 'Two papers give 1 cm and 2 cm for the same nerve. What is your first question?', a: 'Measured from where? The rim and the lateral brow are at different heights.' },
                { t: 'check', id: 'c2', q: 'Use an interpupillary distance to test the claim that the supraorbital notch is midpupillary.', a: 'Half of about 62 mm is 31 mm. Measured openings average 21 to 27 mm from the midline, so they lie medial to the pupil.' },
                { t: 'practice', refs: ['brow-lift:q44', 'brow-lift:q45'] },
            ],
            drill: [{ m: 'brow-lift', c: ['ev-landmarks'] }],
        },
        {
            id: 'ev-durability',
            n: '4.4',
            title: 'Claim: this lift is bigger, and it lasts',
            blocks: [
                {
                    t: 'table', wide: true,
                    head: ['Study', 'Lift', 'Read it with this in mind'],
                    rows: [
                        ['Meta-analysis, 22 studies [[src|Karanfilian 2026]]', '3.8 lateral, 3.0 central, 2.4 medial mm at 21 months', 'No difference by incision in front of or behind the hairline. Abstract only'],
                        ['Meta-analysis, endoscopic only [[src|Şibar 2025]]', '4.4 lateral, 3.9 central, 3.3 medial mm', '11 of 12 studies retrospective; I² 93 to 98%, so the average hides large differences'],
                        ['Modified pretrichial, 46 women [[src|Martin 2016]]', '1.9 lateral mm at 3 months, SD 2.2', 'SD larger than the mean: some brows did not rise. No control; one unblinded grader'],
                        ['Lateral pretrichial, 28 women [[src|Aliyeva 2025]]', '16 to 25 mm', 'Not anatomically plausible; its statistics do not fit each other'],
                        ['Direct lift, randomised, 10 patients [[src|Wannasupaphol 2026]]', 'Conventional arm back to baseline at 12 months', 'Pilot; periosteal fixation kept 2.1 mm more, 95% CI −0.5 to 4.7'],
                    ],
                },
                { t: 'call', k: 'trap', label: 'Three traps in one table', blocks: [{ t: 'ul', items: [
                    '**Skin removed is not lift.** Centimetres come off; millimetres stay.',
                    '**Peak timing.** A 2-week or first-visit result overstates the lasting lift. [[src|Wannasupaphol 2026]] [[src|Garg 2026]]',
                    '**Who came back?** Late results describe patients who returned.',
                ] }] },
                { t: 'call', k: 'pearl', label: 'What this guide teaches', blocks: [{ t: 'p', x: 'Quote about 3 to 4 mm laterally and expect some descent. [[src|Karanfilian 2026]] [[src|Atiyeh 2026]] Whether a lift "holds" is disputed: one series was stable at a mean of 6 years, [[src|Aslan Gülbitti 2022]] another fell gradually over 5. [[src|Dayan 2001]]' }] },
                { t: 'check', id: 'c1', q: 'A result of 1.9 ± 2.2 mm is statistically significant. What do you tell a patient?', a: 'The average brow rose a little, but results varied so much that some did not rise at all.' },
                { t: 'check', id: 'c2', q: 'A small study reports 25 mm of lift. What do you do before believing or quoting it?', a: 'Ask whether it is anatomically possible, look for unit or measurement error, check that the statistics agree with each other, and compare it with pooled data.' },
                { t: 'practice', refs: ['brow-lift:q46', 'brow-lift:q47'] },
            ],
            drill: [{ m: 'brow-lift', c: ['ev-durability'] }],
        },
        {
            id: 'ev-approach',
            n: '4.5',
            title: 'Claim: endoscopic is better than open, or the reverse',
            blocks: [
                {
                    t: 'cards', cols: 1,
                    items: [
                        {
                            h: 'Endoscopic against pretrichial (Garg 2026)',
                            blocks: [
                                { t: 'p', x: '**Numbers:** 50 against 22 patients. More early lift with endoscopic, 21% against 13%; no difference beyond 6 months, when 45 of 72 remained. [[src|Garg 2026]]' },
                                { t: 'p', x: '**Limits:** retrospective. Hairline and forehead length chose the operation, so the groups differed before surgery. The authors suggest choosing by those same features.' },
                            ],
                        },
                        {
                            h: 'Open has more complications? (Alabdulkarim 2026)',
                            blocks: [
                                { t: 'p', x: '**Claim:** a review of 15 studies favours endoscopic. [[src|Alabdulkarim 2026]]' },
                                { t: 'p', x: '**What is inside the group:** five "open" studies were internal browpexy through the lid, and one was a frontotemporal lift done either way. Its results report no pretrichial lift; the discussion only mentions them.' },
                                { t: 'p', x: '**So:** the headline does not transfer to a hairline lift. The abstract does not tell you this.' },
                            ],
                        },
                        {
                            h: 'Coronal or pretrichial against endoscopic (Dayan 2001)',
                            blocks: [
                                { t: 'p', x: '**Numbers:** 121 against 19 patients, blinded photograph review, no difference. [[src|Dayan 2001]]' },
                                { t: 'p', x: '**Limits:** with 19 in one arm, a real difference could easily be missed.' },
                            ],
                        },
                    ],
                },
                { t: 'call', k: 'pearl', label: 'What this guide teaches', blocks: [{ t: 'p', x: 'Late lift looks similar, so choose on **hairline, forehead and symmetry**. No evidence here justifies choosing on promised height.' }] },
                { t: 'check', id: 'c1', q: 'What is confounding by indication, in this literature?', a: 'The patient’s hairline, forehead and severity decided the approach, so differences in outcome may come from the patients rather than the operation.' },
                { t: 'check', id: 'c2', q: 'A review concludes that "open" lifts do worse. What do you open the full text to find?', a: 'Which operations were counted as open, and whether yours was among them.' },
                { t: 'practice', refs: ['brow-lift:q48', 'brow-lift:q49', 'brow-lift:q50'] },
            ],
            drill: [{ m: 'brow-lift', c: ['ev-approach'] }],
        },
    ],
};
(window.OKSAT_CHAPTERS = window.OKSAT_CHAPTERS || {})['brow-lift/evidence'] = window.__OKSAT_CHAPTER;
