/* =============================================================
   Endoscopic sphenopalatine artery ligation
   Quiz · Interactive learning · spa-ligation · chapter 0
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'start',
    review: 'draft',
    title: 'Endoscopic sphenopalatine artery ligation',
    kicker: 'Start here',
    lede: 'The nose is still bleeding from the back. This guide prepares one operation: be sure the sphenopalatine artery is the right target, find it behind its crest, seal every branch, and know what to do when it bleeds again.',
    intro: [
        { t: 'h', x: 'Know these cold' },
        { t: 'ul', items: [
            'Look for the bleeding point **before** you shrink the nose. A vessel high on the septum can look like a posterior bleed.',
            'Landmark: the **crista ethmoidalis**. The foramen is just behind it.',
            'One clip is not the operation. **Expect two or more branches**, and sometimes a second foramen.',
            'Name the **posterior septal artery** out loud before you close. It is the branch that runs up and back, across the face of the sphenoid.',
            'The anterior ethmoid artery comes from the ophthalmic artery. It is **never embolized**, and it is a common reason for bleeding after a good ligation.',
            'Tell the patient before surgery: the palate can feel numb, the eye can feel dry, and about one in eight bleeds again.',
        ] },
        { t: 'h', x: 'Five minutes before the case' },
        {
            t: 'table',
            head: ['If you find', 'Then plan'],
            rows: [
                ['A bleeding point you can see', 'Cauterize that point. You may not need the artery.'],
                ['Posterior bleeding through a pack, or as soon as it comes out', 'Sphenopalatine ligation. This is the standard case.'],
                ['No bleeding point, or bleeding from high in the nose', 'Consent for the anterior ethmoid artery as well, through an external incision.'],
                ['Anticoagulant, and a steady ooze', 'Local control and resorbable packing first. Settle the drug plan with the team that prescribed it.'],
                ['Teenage boy with one blocked side', 'Stop. Image for an angiofibroma before anyone touches it.'],
                ['Recent facial trauma or sinus surgery, sudden heavy bleeds', 'Think pseudoaneurysm. Angiography first.'],
                ['Red spots on the lips or tongue, family history', 'Think hereditary hemorrhagic telangiectasia. Ligation is unlikely to last.'],
                ['Too unwell for a general anesthetic', 'Call interventional radiology, and ask about carotid disease before you do.'],
            ],
        },
        { t: 'p', x: 'Say the plan in one breath: **the side, the vessel, how I will seal it, and which artery is next if it bleeds again.**' },
        { t: 'h', x: 'How to use it' },
        {
            t: 'steps',
            items: [
                { n: '1', x: '**Why operate** (find the bleeder, choose ligation or not, know the branches)' },
                { n: '2', x: '**The critical steps** (field, flap, crest, seal)' },
                { n: '3', x: '**If it goes wrong** (in the room, afterwards, and in discussion)' },
            ],
            cap: 'Then the question module: rapid-fire recall and one case.',
        },
        { t: 'h', x: 'Sources' },
        {
            t: 'cards',
            cols: 1,
            items: [
                {
                    h: 'Technique chapters, 2019',
                    blocks: [{ t: 'p', x: '**Man** 2019 on the sphenopalatine artery and **Naidoo** 2019 on the ethmoid arteries, from the same endoscopic atlas. Text read in full; figures not checked.' }],
                },
                {
                    h: 'Papers read in full, 2014 to 2024',
                    blocks: [{ t: 'p', x: '**McClurg** 2014 (review), **Kosugi** 2018 (the S-point), **Pop** 2023 (cautery series) and **Dispenza** 2024 (scoping review).' }],
                },
                {
                    h: 'Guideline, trials, series and cadaver studies, 1999 to 2026',
                    blocks: [{ t: 'p', x: 'Read as **abstracts only**, and each chip says so. That includes the 2020 nosebleed guideline and the 2026 posterior septal artery paper.' }],
                },
            ],
        },
        {
            t: 'call', k: 'trap', label: 'Currency check',
            blocks: [
                { t: 'p', x: 'Checked 2026-12. The sources disagree on clip or cautery, on removing the crest, on opening the maxillary sinus, on anticoagulated patients and on adding the anterior ethmoid artery. Each conflict is marked where it matters. Draft: medical content not yet verified by the owner.' },
            ],
        },
        {
            t: 'call', k: 'hook', label: 'What this guide leaves out',
            blocks: [
                { t: 'p', x: 'First aid, how to pack a nose, anticoagulant reversal doses, and long-term care of hereditary hemorrhagic telangiectasia. No attending’s preferences are recorded: ask yours about clip or cautery, the antrostomy, packing at the end, and when to do both sides.' },
            ],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['spa-ligation/start'] = window.__QUIZ_CHAPTER;
