/* =============================================================
   Why and when to operate
   Quiz · Interactive learning · orbital-floor · chapter 2
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'decide',
    title: 'Why and when to operate',
    kicker: '2 · Decide',
    review: 'draft',
    lede: 'Most floor fractures do not need surgery. Operate to free trapped tissue, to restore the volume of the orbit, or both. First rule out an injury that threatens the eye.',
    src: 'AO 2012 · Cummings Pediatric Ch. 7 · Lentskevich 2025 · Perez 2025',
    tldr: [
        'Eye first: vision, pupils, eyeball, then movement and position.',
        'Two reasons to repair: trapped tissue, or an orbit that has become too large.',
        'About half of the floor is the common size threshold. The shape of the inferior rectus on CT adds to the decision.',
        'Area and diameter are different numbers. A round hole 2 cm across is about 3 cm².',
        'A trapped muscle in a child: within 24 hours. A reflex that does not resolve: now.',
        'For the rest, about 2 weeks is the usual target. The evidence is weak.',
    ],
    sections: [
        {
            id: 'de-exam',
            n: '2.1',
            title: 'Examine the eye, then read the CT',
            blocks: [
                { t: 'ol', items: [
                    '**Vision and pupils.** Record acuity in each eye and look for a relative afferent pupillary defect.',
                    '**Eyeball.** A misshapen pupil, blood in the front chamber, a soft eye or exposed dark tissue suggests a rupture. Shield it, do not press on it, and call ophthalmology. [[src|Latona 2022]]',
                    '**Pressure.** A tense, bulging, painful orbit with falling vision is treated before imaging. See chapter 5.',
                    '**Movement.** Test all directions. Ask where double vision appears. Note bradycardia, nausea or faintness on upgaze.',
                    '**Position.** Look for a sunken eye (**enophthalmos**) and a low eye (**hypoglobus**). Swelling can hide both early on.',
                    '**Sensation.** Test the cheek and upper lip, and record numbness before surgery.',
                ] },
                { t: 'p', x: 'In awake patients we do not do forced duction at the bedside. It belongs in the operating room. [[src|Owner]] Some teaching lists it as part of the exam.' },
                { t: 'p', x: 'Then look at coronal and sagittal CT. Compare these three patterns with the normal side.' },
                {
                    t: 'layers',
                    id: 'de-coronal',
                    alt: 'Three coronal sections of the right orbit behind the eyeball. Normal: flat inferior rectus above an intact floor. Open blowout: fat hangs into the sinus and the muscle is round. Trapdoor: a narrow crack with muscle caught in it.',
                    base: 'images/quiz/orbital-floor/coronal-base.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'tissue', label: 'Displaced or trapped tissue', src: 'images/quiz/orbital-floor/coronal-tissue.svg' },
                        { id: 'names', label: 'Names', src: 'images/quiz/orbital-floor/coronal-names.svg' },
                    ],
                    cap: 'Right orbit, lateral side on the left. [[vet|Schematic. The fractures, sinuses and thin floor are drawn by hand.]] Muscle and nerve positions traced from BodyParts3D, © The Database Center for Life Science, CC BY 4.0, modified.',
                },
                { t: 'ol', items: [
                    '**How much floor is missing?** Estimate the share of the floor and measure the area.',
                    '**Is there bone at the back?** Look for the posterior ledge on sagittal images. Defects are often larger than they look on CT. [[src|AO 2012]]',
                    '**Is the medial wall broken too?**',
                    '**What does the inferior rectus look like?** Round, low, or running into the crack.',
                ] },
                { t: 'check', id: 'c1', q: 'A trapdoor fracture can look small on CT. What should you look for?', a: 'The inferior rectus. It may run into the crack, or be missing from its normal place above the floor.' },
                { t: 'check', id: 'c2', q: 'Why record cheek numbness before surgery?', a: 'The fracture often injures the infraorbital nerve. Without a record you cannot tell old numbness from a surgical injury.' },
                { t: 'practice', refs: ['orbit-noe-trauma:q5', 'orbit-noe-trauma:q6'] },
            ],
            drill: [{ m: 'orbit-noe-trauma', c: ['orbital-exam', 'blowout'] }],
        },
        {
            id: 'de-who',
            n: '2.2',
            title: 'Who needs repair',
            ref: ['FPRS/Orbital floor blowout fractures with muscle entrapment or significant enophthalmos mandate reconstruction'],
            blocks: [
                { t: 'p', x: 'Broken walls make the orbit larger, so the same tissue sits further back. Each extra 1 mL adds roughly 0.8 to 1 mm of enophthalmos. More than 2 mm is the usual level treated as significant. [[src|P7]]' },
                {
                    t: 'table',
                    head: ['Reason', 'What it looks like'],
                    rows: [
                        ['**Trapped muscle or tissue**', 'Restricted movement, double vision, pain or an oculocardiac reflex, with a matching CT'],
                        ['**Eye already sunken or low**', 'Enophthalmos over 2 mm [[src|P7]], or a clear difference in height'],
                        ['**Defect likely to cause it later**', 'About half of the floor or more, floor and medial wall together, or loss of support at the back'],
                        ['**Double vision that does not improve**', 'Still present in straight or down gaze after swelling settles, with tissue in the fracture'],
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'Source conflict: how large is too large?',
                    blocks: [
                        { t: 'p', x: '**What this guide teaches:** start with about **50% of the floor**, then look at the inferior rectus and the patient. Practices differ. [[src|Owner]]' },
                        { t: 'table', head: ['Size', 'Source'], rows: [
                            ['About 50% of the floor', 'Resident review deck and the usual cutoff in surveys. For more than 50% without symptoms, 57.6% of surgeons would operate within 2 weeks and 28.5% would observe [[src|Perez 2025]]'],
                            ['More than 1 cm², or 50%', 'Textbook figure for children [[src|P7]]'],
                            ['More than 50%, given as more than 1.5 to 2.0 cm²', 'The Wiki note on floor fractures [[src|sk.oto]]'],
                            ['2 cm² or more', 'CT scoring study, 106 patients [[src|Frohwitter 2018]]'],
                            ['3.12 cm², or 3.33 cm³ of displaced volume', 'Predicts 2 mm of enophthalmos in pooled data. Single studies gave 1.50 to 3.38 cm² [[src|Lentskevich 2025]]'],
                        ] },
                        { t: 'p', x: 'Do not swap area and diameter. A round hole **2 cm across** has an area of about **3.1 cm²**. [[src|Reasoning]]' },
                        { t: 'p', x: 'The survey had 389 replies, a 7.7% response rate, so it may not represent all surgeons. [[src|Perez 2025]]' },
                    ],
                },
                {
                    t: 'call', k: 'hook', label: 'One attending’s practice: look at the inferior rectus',
                    blocks: [
                        { t: 'p', x: 'If the inferior rectus looks abnormal on CT, with or without symptoms, repair is worth considering. If it looks normal, this attending generally does not repair. [[src|Owner]]' },
                        { t: 'p', x: 'There is some published support. A muscle as tall as it is wide, or taller, was linked to later enophthalmos. [[src|Matic 2007]] The evidence is thin: only 18 of 78 patients came back, and 2 had enophthalmos.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'CT shows 30% of the floor missing, a normal inferior rectus, and no symptoms at 10 days. What do you advise?', a: 'Observe. It is under the size threshold, the muscle looks normal and nothing is trapped. Check again for double vision and enophthalmos.' },
                { t: 'check', id: 'c2', q: 'A report says the defect is 2 cm. What do you need to ask?', a: 'Whether it means 2 cm across or 2 cm². A round 2 cm hole is about 3.1 cm².' },
                { t: 'practice', refs: ['orbit-noe-trauma:q8', 'orbit-noe-trauma:q47', 'orbit-noe-trauma:q32'] },
            ],
            drill: [{ m: 'orbit-noe-trauma', c: ['surgical-indications', 'enophthalmos'] }],
        },
        {
            id: 'de-when',
            n: '2.3',
            title: 'How soon',
            blocks: [
                {
                    t: 'table',
                    head: ['When', 'Who'],
                    rows: [
                        ['**At once**', 'Orbital hematoma with falling vision: release the pressure at the bedside first. Oculocardiac reflex that does not resolve: operate now'],
                        ['**Within 24 hours**', 'Trapped muscle, most often a child or teenager [[src|Takamura 2026]]'],
                        ['**Within about 2 weeks**', 'Large defect, early enophthalmos, or double vision with tissue in the fracture'],
                        ['**Watch**', 'Small defect, normal muscle shape, symptoms absent or improving'],
                    ],
                },
                { t: 'p', x: 'A short wait lets swelling settle, so enophthalmos and movement can be judged properly. A long wait lets tissue scar to the broken edges.' },
                {
                    t: 'call', k: 'trap', label: 'How strong is the 2-week rule?',
                    blocks: [
                        { t: 'p', x: 'Weak. In a pooled analysis of 5 studies and 442 patients, surgery after 14 days had higher odds of lasting double vision (odds ratio 3.3). Enophthalmos did not differ. [[src|Damgaard 2016]] A later pooled analysis favored surgery before 2 weeks for both, with a very wide range of uncertainty and low-quality evidence. [[src|Jazayeri 2020]]' },
                        { t: 'p', x: 'Patients were not assigned to a time. Late patients may have been referred late because they were already doing badly. Another review concluded that the evidence supports immediate repair for its clear indications, and is not enough to set a best time for the rest. [[src|Dubois 2015]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why can waiting a few days help an adult with an open blowout?', a: 'Swelling settles, so you can see whether the eye is truly sunken and whether double vision is improving.' },
                { t: 'check', id: 'c2', q: 'Patients operated on after 14 days had more double vision. Give one explanation other than the delay.', a: 'Confounding by indication: patients may have had late surgery because their double vision was not improving.' },
                { t: 'practice', refs: ['orbit-noe-trauma:q11', 'orbit-noe-trauma:q51'] },
            ],
            drill: [{ m: 'orbit-noe-trauma', c: ['timing', 'orbital-emergencies'] }],
        },
        {
            id: 'de-child',
            n: '2.4',
            title: 'The child with a trapdoor fracture',
            ref: ['FPRS/Pediatric white-eyed blowout fractures cause muscle entrapment requiring emergent surgical release'],
            blocks: [
                { t: 'p', x: 'Young bone bends. It opens, tissue slips through, and it springs back. The crack is often a line beside the infraorbital canal. Trapdoors make up 27% to 93% of floor fractures in children, depending on the series. [[src|P7]]' },
                { t: 'p', x: 'The eye can look normal, with little bruising. This is the **white-eyed blowout**. The child may be sent home with a diagnosis of concussion, because the vomiting and drowsiness look the same.' },
                { t: 'ul', items: [
                    '**Look for:** limited upgaze, pain on looking up, nausea, vomiting, a slow pulse. An oculocardiac reflex suggests that muscle is trapped. [[src|P7]]',
                    '**The reflex can appear later.** Repeat the exam. [[src|Yoo 2021]]',
                    '**Read the CT for the muscle,** because the bone may look almost intact.',
                ] },
                {
                    t: 'table',
                    head: ['Time to release', 'Lasting double vision (Gerbino 2010, 24 children)'],
                    rows: [
                        ['Under 24 hours', '1 of 12 [[src|Gerbino 2010]]'],
                        ['24 to 96 hours', '3 of 8'],
                        ['Over 96 hours', '4 of 4'],
                    ],
                },
                { t: 'p', x: 'This is a small retrospective series. [[src|Gerbino 2010]] A later cohort combined with 10 studies, 101 patients in all, also found better movement after release within 24 hours. [[src|Takamura 2026]] Neither study assigned patients to a time.' },
                { t: 'p', x: 'Release is the main goal. A narrow crack that closes well may need no implant or only a thin sheet. [[vet|This is common teaching. No source read here gives a rule for it.]] [[src|Reasoning]]' },
                { t: 'check', id: 'c1', q: 'A 9-year-old vomits after a ball strikes the eye. There is no bruise. What do you check before calling it a concussion?', a: 'Eye movement, above all upgaze, and the pulse. Then look for the inferior rectus on coronal CT.' },
                { t: 'check', id: 'c2', q: 'What makes this an immediate operation, and not a same-day one?', a: 'An oculocardiac reflex that does not resolve.' },
                { t: 'practice', refs: ['orbit-noe-trauma:q34', 'orbit-noe-trauma:q25'] },
            ],
            drill: [{ m: 'orbit-noe-trauma', c: ['trapdoor', 'entrapment', 'case-blowout'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['orbital-floor/decide'] = window.__QUIZ_CHAPTER;
