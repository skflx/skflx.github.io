/* =============================================================
   Backup plan
   Quiz · Interactive learning · orbital-floor · chapter 5
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'backup',
    title: 'Backup plan',
    kicker: '5 · Backup plan',
    review: 'draft',
    lede: 'One complication cannot wait for a phone call: pressure from bleeding in the orbit. Learn that procedure first. Then learn what to do when a step in the operation does not go as planned.',
    src: 'Latona 2022 · Haubner 2015 · Oester 2012 · Blessing 2021',
    tldr: [
        'Orbital hematoma with falling vision is a clinical diagnosis. Treat before CT.',
        'Canthotomy opens the corner. Cutting the inferior crus is what releases the lid.',
        'Aim to finish within 90 to 120 minutes of the onset.',
        'Suspected ruptured globe: do not do it. Call ophthalmology.',
        'No ledge: use a rigid plate fixed in front and check it with a scan.',
        'Enophthalmos after repair: suspect an implant that is too short or passes under the ledge.',
    ],
    sections: [
        {
            id: 'bu-hematoma',
            n: '5.1',
            title: 'Orbital hematoma: release it at the bedside',
            ref: ['FPRS/Acute retrobulbar hematoma in facial trauma requires immediate bedside lateral canthotomy', 'Sinus/Retrobulbar hematoma requires emergent bedside lateral canthotomy and cantholysis'],
            blocks: [
                { t: 'p', x: 'Blood behind the eye raises the pressure in a closed space and cuts off flow to the optic nerve and retina. Damage begins after about 90 to 120 minutes. [[src|Latona 2022]]' },
                { t: 'p', x: '**Suspect it** with severe pain, a bulging eye that is hard to push back, tight lids, falling vision, a sluggish pupil or an afferent pupillary defect, and an eye that barely moves.' },
                {
                    t: 'layers',
                    id: 'bu-canthus',
                    alt: 'Right lateral canthus from in front with skin and orbicularis removed. Cut 1 runs horizontally from the canthus to the lateral orbital rim. Cut 2 crosses the inferior crus of the lateral canthal tendon.',
                    base: 'images/quiz/orbital-floor/canthus-deep.webp',
                    mode: 'toggle',
                    on: ['cut1', 'cut2'],
                    layers: [
                        { id: 'skin', label: 'Skin', src: 'images/quiz/orbital-floor/canthus-skin.webp' },
                        { id: 'cut1', label: '1. Canthotomy', src: 'images/quiz/orbital-floor/canthus-cut1.svg' },
                        { id: 'cut2', label: '2. Inferior cantholysis', src: 'images/quiz/orbital-floor/canthus-cut2.svg' },
                        { id: 'names', label: 'Names', src: 'images/quiz/orbital-floor/canthus-names.svg' },
                    ],
                    cap: 'Right side from in front. [[vet|Lids, tarsal plates, tendon and both cuts are placed by hand and are schematic.]] Bone and eyeball: BodyParts3D, © The Database Center for Life Science, CC BY 4.0, modified.',
                },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Say it aloud and send for help,** but do not wait for it. Ask someone to record the time. Remove any dressing.' },
                        { n: '2', x: '**Look for a ruptured globe.** Misshapen pupil, blood in the front chamber, a soft or sunken eye, or exposed dark tissue: stop and call ophthalmology. It is the one contraindication. [[src|Latona 2022]]' },
                        { n: '3', x: '**Inject** 1% lidocaine with epinephrine at the lateral canthus, with the needle pointing away from the eye. [[src|Latona 2022]]' },
                        { n: '4', x: '**Crush the fold** with a straight hemostat from the canthus to the rim. [[src|Weightman 2024]] A few seconds is enough. It marks the line and reduces bleeding.' },
                        { n: '5', x: '**Canthotomy.** Cut through the full thickness along the crushed line to the bony rim. [[src|Latona 2022]]' },
                        { n: '6', x: '**Inferior cantholysis.** Pull the lower lid away from the eye. Feel the tight band between lid and rim with the closed scissors, and cut it. [[vet|Point the scissors down and back toward the rim, away from the eye.]] [[src|Reasoning]]' },
                        { n: '7', x: '**Check the release.** The lower lid should come freely away from the eye. If it does not, the crus is not fully cut.' },
                        { n: '8', x: '**Check vision, pupil and tension again.** If the orbit is still tight, cut the superior crus as well. [[src|Latona 2022]] [[vet|Stay close to the rim: the lacrimal gland and levator lie above.]] [[src|Reasoning]]' },
                        { n: '9', x: '**Then** CT if it helps, and back to the operating room to find the bleeding, drain the clot and [[vet|remove or replace the implant]]. [[src|Reasoning]] The canthus can be repaired days later.' },
                    ],
                },
                {
                    t: 'call', k: 'mech', label: 'How much each step helps',
                    blocks: [
                        { t: 'p', x: 'In 8 cadaver orbits, canthotomy alone gave partial relief. Inferior cantholysis brought eye pressure under 20 mmHg in 7. The superior crus was needed in 2. [[src|Haubner 2015]]' },
                        { t: 'p', x: '**Source conflict: does opening the septum help?** In a cadaver model, canthotomy with cantholysis lowered pressure by 56 mmHg, opening the septum by 52, and both by about 75. [[src|Oester 2012]] In the 8 orbits above, opening the septum added nothing. [[src|Haubner 2015]] Neither study was in living patients. Do the tendon first.' },
                    ],
                },
                { t: 'p', x: 'Medicines that lower eye pressure can be given at the same time. They do not replace the release.' },
                { t: 'check', id: 'c1', q: 'You have cut to the lateral rim and the lid is still tight against the eye. What next?', a: 'Cut the inferior crus of the lateral canthal tendon. Feel for the remaining tight band and cut it until the lid is free.' },
                { t: 'check', id: 'c2', q: 'Radiology can scan in 10 minutes. Vision is now light perception only. Do you go?', a: 'No. The diagnosis is clinical. Release first, then scan.' },
                { t: 'practice', refs: ['orbit-noe-trauma:q48', 'orbit-noe-trauma:q49', 'orbit-noe-trauma:q33'] },
            ],
            drill: [{ m: 'orbit-noe-trauma', c: ['canthotomy', 'retrobulbar-hematoma'] }],
        },
        {
            id: 'bu-during',
            n: '5.2',
            title: 'Problems during the operation',
            blocks: [
                {
                    t: 'table',
                    head: ['What happens', 'First move'],
                    rows: [
                        ['**Heart rate falls when you pull**', 'Stop and release the tissue. Tell anesthesia. [[vet|Wait for the rate to recover, ask for an anticholinergic if it repeats, then use shorter, gentler traction.]] [[src|Reasoning]] In a trapdoor, freeing the muscle is the cure.'],
                        ['**Fat fills the field**', 'You are through the septum or periosteum. Go back to bone at the rim and follow it. Use a wider malleable retractor.'],
                        ['**You cannot find the ledge**', 'Use the back wall of the sinus as a guide. If the ledge is gone, use a rigid plate fixed in front and match its slope to the other side. [[src|Blessing 2021]] Scan before leaving the room if you can. [[src|Reasoning]]'],
                        ['**Bleeding from the floor**', 'Look along the infraorbital groove for the orbital branch. Pack, then use bipolar cautery on the vessel you see.'],
                        ['**Bleeding from the medial wall**', 'Likely an ethmoidal artery. Control it on the orbital side with bipolar cautery. Remember the optic nerve is only about 6 mm behind the posterior artery.'],
                        ['**Pupil dilates**', 'Release all retractors and take out the implant. Check whether local anesthetic or epinephrine explains it. Look for bleeding. [[src|Reasoning]]'],
                        ['**Forced duction is tight with the implant in**', 'Take it out. Look for caught tissue at the back edge and along the nerve. Place it again and repeat the test.'],
                        ['**Infraorbital nerve is cut**', '[[vet|Bring the ends together without tension if you can see both, and record it.]] [[src|Reasoning]]'],
                        ['**Inferior oblique has come off**', '[[vet|Lay it back at its origin and close the periosteum over it. Tell the patient about possible double vision.]] [[src|Reasoning]]'],
                    ],
                },
                { t: 'check', id: 'c1', q: 'The pulse falls to 38 while you pull on the inferior rectus. What is the first move?', a: 'Let go. Then tell anesthesia and wait for the rate to recover before you continue.' },
                { t: 'check', id: 'c2', q: 'The pupil on the operated side is now large and fixed. Name two things to check at once.', a: 'Pressure on the optic nerve from a retractor, implant or bleeding, and a drug effect from the injection. Release the pressure while you check.' },
                { t: 'practice', refs: ['orbit-noe-trauma:q9'] },
            ],
            drill: [{ m: 'orbit-noe-trauma', c: ['entrapment', 'floor-ledge', 'floor-vessels'] }],
        },
        {
            id: 'bu-after',
            n: '5.3',
            title: 'Problems afterward',
            blocks: [
                { t: 'p', x: 'Compare the implant on the sagittal CT with the ledge. Predict what the patient will have in each picture.' },
                {
                    t: 'layers',
                    id: 'bu-position',
                    alt: 'Three side views of the right orbit after repair. Correct: the implant rises behind the eyeball and rests on the posterior ledge. Too short: it stops before the ledge and tissue falls behind it. Angled into the sinus: it passes under the ledge and touches the back wall of the sinus.',
                    base: 'images/quiz/orbital-floor/implant-good.svg',
                    mode: 'step',
                    layers: [
                        { id: 'good', label: 'Correct', src: 'images/quiz/orbital-floor/implant-good.svg' },
                        { id: 'short', label: 'Too short', src: 'images/quiz/orbital-floor/implant-short.svg' },
                        { id: 'low', label: 'Angled into the sinus', src: 'images/quiz/orbital-floor/implant-low.svg' },
                    ],
                    cap: '[[vet|Schematic. Implant positions and displaced tissue are drawn by hand.]] Eyeball, muscles, rim and ledge traced from BodyParts3D, © The Database Center for Life Science, CC BY 4.0, modified.',
                },
                {
                    t: 'table',
                    head: ['Problem', 'Likely cause', 'First move'],
                    rows: [
                        ['**Enophthalmos remains**', 'Implant too short, flat, or under the ledge. Medial wall not repaired', 'CT, and compare with the other side. Early revision is easier than late'],
                        ['**Double vision, eye moved well before surgery**', 'Tissue or muscle caught by the implant', 'CT now. Return to the operating room if tissue is caught'],
                        ['**Double vision that was there before**', 'Bruised muscle or nerve, swelling', 'Follow it with orthoptic measurements. It often improves over weeks to months'],
                        ['**Lid turns out or sits low**', 'Scar in the septum or skin', 'Massage and lubrication, then surgery if it lasts [[src|Reasoning]]'],
                        ['**Lid turns in**', 'Scar in the conjunctiva and retractors', 'Protect the cornea from the lashes. Release the scar if it lasts [[src|Reasoning]]'],
                        ['**Numb cheek**', 'Fracture or stretch of the infraorbital nerve', 'Compare with the record from before surgery. Most stretch injuries improve'],
                        ['**Infected or exposed implant**', 'Sinus disease, a loose implant', 'Antibiotics, look for sinus obstruction, and often remove the implant [[src|Reasoning]]'],
                    ],
                },
                { t: 'p', x: 'How often does it need revision? A paper on badly placed implants cites 6.5% overall and 14% of complex cases, from an earlier series of 232 repairs. [[src|Hussein 2026]]' },
                { t: 'check', id: 'c1', q: 'The sagittal CT shows the back of the implant below the ledge, touching the back wall of the sinus. What will the patient have?', a: 'Enophthalmos that remains, often with a low eye, because the volume was not restored.' },
                { t: 'check', id: 'c2', q: 'Eye movement was full before surgery and is restricted the next day. Do you wait for swelling to settle?', a: 'No. Get a CT now, because muscle may be caught under the implant.' },
                { t: 'practice', refs: ['orbit-noe-trauma:q50', 'orbit-noe-trauma:q36'] },
            ],
            drill: [{ m: 'orbit-noe-trauma', c: ['repair-complications', 'enophthalmos', 'case-floor'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['orbital-floor/backup'] = window.__QUIZ_CHAPTER;
