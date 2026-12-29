/* =============================================================
   Forehead and brow
   Quiz · Interactive learning · facial-feminization · chapter 1
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'forehead',
    title: 'Forehead and brow',
    kicker: '1 · Forehead',
    review: 'draft',
    lede: 'The brow ridge is usually the front wall of an air space. Read the CT to choose between burring and setback, then protect the nerve, the dura and the sinus.',
    src: 'Capitán 2023 · Di Maggio 2023 · Louis 2021 · Moghadam 2024',
    tldr: [
        'Choose the operation from anterior table thickness and sinus depth on CT.',
        'Type III, osteotomy and setback, is the commonest operation: about 75% to 94% of cases in the series read here.',
        'Free the supraorbital nerve first: lift it from a notch, or cut bone around a foramen.',
        'Cut inside the sinus edge, and leave the posterior table alone.',
        'Burr the outer orbital rim as well. A setback alone can leave the correction incomplete.',
        'Stop the setback while there is still air behind the bone.',
    ],
    sections: [
        {
            id: 'fh-plan',
            n: '1.1',
            title: 'Why operate, and which type',
            ref: ['FPRS/Facial horizontal fifths and vertical thirds define baseline aesthetic analysis and proportions'],
            blocks: [
                { t: 'p', x: 'The usual differences: a male forehead has a fuller ridge above the orbits and a sharper angle where forehead meets nose. The usual female brow peaks near the lateral limbus, above the rim. [[src|Dang 2021]] These are averages, not targets. The patient’s goal sets the plan. Two atlas chapters advise about 12 months of hormone therapy before surgery, because it changes fat, skin and hair. [[src|Capitán 2023]] [[src|Di Maggio 2023]]' },
                {
                    t: 'table',
                    head: ['Type', 'What the CT shows', 'Operation'],
                    rows: [
                        ['**I**', 'Thick bone in front of the sinus, or no sinus', 'Burr only [[src|Dang 2021]]'],
                        ['**II**', 'Mild to moderate ridge, thin front wall, hollow above it', 'Burr with care, or fill the hollow [[src|Dang 2021]]'],
                        ['**III**', 'Prominent ridge over a sinus', 'Osteotomy and setback of the anterior table [[src|Dang 2021]]'],
                        ['**IV**', 'Small, receding forehead', 'Augment [[src|Dang 2021]]'],
                        ['**I+**', 'Thick front wall over a shallow sinus: a setback would leave under 5 mm', 'Burr through in small areas, then cover them with split skull graft [[src|Moghadam 2024]]'],
                    ],
                },
                { t: 'p', x: 'Undercorrection is the main reason for revision. [[src|Rochlin 2022]] One team traced it to patients who had only burring when they needed a setback. [[src|Pokrowiecki forehead]] Another team recommends osteotomy and setback for every forehead. [[src|Capitán 2023]]' },
                {
                    t: 'call', k: 'trap', label: 'Source conflict: is a CT always needed?',
                    blocks: [
                        { t: 'p', x: 'One surgeon operated on 422 patients without imaging and had no CSF leak. The authors still image patients with earlier trauma or surgery, sinus disease or a congenital abnormality. [[src|Brody-Camp 2024]] Others plan every osteotomy on CT. [[src|Louis 2021]] [[src|Capitán 2023]] [[src|Di Maggio 2023]]' },
                        { t: 'p', x: 'No leak in 422 is still compatible with a true rate of up to about 0.9%, and only for a surgeon with that experience. [[src|Reasoning]]' },
                        { t: 'p', x: '**What this guide teaches:** get the CT. The type depends on wall thickness and sinus depth, and you cannot feel either.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Which two CT measurements choose between burring and setback?', a: 'Thickness of the anterior table, and depth of the frontal sinus behind it.' },
                { t: 'check', id: 'c2', q: 'The front wall is thick and the sinus is 6 mm deep. Why is a standard setback a poor choice?', a: 'It would leave the sinus under 5 mm deep, so the two tables could end up in contact. Burr instead and graft any small openings (type I+).' },
                { t: 'practice', refs: ['facial-feminization:q1', 'facial-feminization:q2'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['fh-plan'] }],
        },
        {
            id: 'fh-risk',
            n: '1.2',
            title: 'Anatomy at risk',
            blocks: [
                { t: 'p', x: 'Before you look: where does the sinus end, where do the two nerves leave the orbit, and where is there no sinus to enter?' },
                {
                    t: 'figure',
                    src: 'images/quiz/facial-feminization/forehead-risk.webp',
                    alt: 'Front view of the brow. A dashed line marks the frontal sinus edge and a solid line just inside it marks the osteotomy. The supraorbital nerves leave the orbit lateral to the sinus and the supratrochlear nerves cross its lower corners. The lateral rim lies beyond the sinus.',
                    label: 'The cut stays inside the sinus edge',
                    cap: 'Schematic on a real skull model. [[vet|The sinus outline is drawn by hand]] and its size varies: it can reach past the supraorbital nerve. Bone: BodyParts3D, © The Database Center for Life Science, CC BY 4.0, modified.',
                },
                {
                    t: 'table',
                    head: ['Structure', 'How it is injured', 'How to protect it'],
                    rows: [
                        ['**Supraorbital nerve**', 'Pulled or cut as the flap comes down', 'Find it at the rim. It may leave by a notch or a true foramen, and the sides can differ. [[src|Garritano 2018]]'],
                        ['**Frontal branch of the facial nerve**', 'Dissection too shallow at the temple', 'It lies in or just under the temporoparietal fascia. Stay on the deep temporal fascia. [[src|Stuzin 1989]] See the brow lift guide.'],
                        ['**Dura**', 'Osteotomy too high, beyond the sinus [[src|Dang 2021]]', 'Map the sinus edge, then cut inside it.'],
                        ['**Sinus drainage path**', 'Work deep in the sinus floor', 'Leave the floor alone. Preserve mucosa and an open duct. [[src|Pokrowiecki forehead]]'],
                        ['**Orbital contents**', 'Burr slips over the rim', 'Lift the periorbita and hold a retractor between it and the burr. [[src|Reasoning]]'],
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why can the outer rim be burred more freely than the ridge near the midline?', a: 'The lateral rim is usually solid bone without sinus behind it. Near the midline the front wall may be only a few millimeters thick.' },
                { t: 'check', id: 'c2', q: 'The supraorbital nerve leaves through a hole, not a notch. What changes?', a: 'It cannot be lifted out. Cut the bone around the foramen so the nerve comes forward with the flap.' },
                { t: 'practice', refs: ['facial-feminization:q4', 'facial-feminization:q5'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['fh-risk'] }],
        },
        {
            id: 'fh-steps',
            n: '1.3',
            title: 'The critical steps (type III)',
            ref: ['FPRS/Coronal and pretrichial open browlifts address severe brow ptosis with high versus low hairlines'],
            blocks: [
                { t: 'p', x: '**Say the steps from skin to closure before you read on.** For each one, name what can be injured.' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Incise.** At the hairline if it will be lowered, coronal if not. [[src|Louis 2021]] At risk: hair follicles.' },
                        { n: '2', x: '**Raise the flap** under the galea to the nasofrontal junction and orbital rims. Raise a separate flap of pericranium. [[src|Louis 2021]] At risk: frontal branch at the temple.' },
                        { n: '3', x: '**Free the supraorbital nerve.** Notch: lift it out. Foramen: osteotomies around it. [[src|Louis 2021]]' },
                        { n: '4', x: '**Map the sinus** with a cutting guide from the CT [[src|Louis 2021]] or a light passed through the nose. [[src|Pokrowiecki forehead]] Mark the cut inside that edge.' },
                        { n: '5', x: '**Lift off the anterior table.** Do not touch the posterior table. Check that both drainage openings are clear. [[src|Capitán 2023]] At risk: dura.' },
                        { n: '6', x: '**Reduce the remaining ridge and the upper outer orbital rim,** with a burr [[src|Louis 2021]] or by cutting the rim with a saw. [[src|Di Maggio 2023]] At risk: orbital contents.' },
                        { n: '7', x: '**Reshape the bone plate, set it back and fix it.** Check that air remains behind it. At risk: sinus depth.' },
                        { n: '8', x: '**Corrugator, if planned.** Resect it from the underside of the flap with the supraorbital branches in view. Taking too much gives a surprised look. [[src|Hu 2024]]' },
                        { n: '9', x: '**Set the brow and hairline, then close.** See the brow lift guide.' },
                    ],
                },
                {
                    t: 'layers',
                    id: 'fh-setback',
                    alt: 'Three views of the same brow. 1: the osteotomy marked inside the sinus edge. 2: the anterior table lifted off, showing the open sinus and the intact posterior table. 3: the ridge burred, the plate set back flush, and two miniplates across the upper edge.',
                    base: 'images/quiz/facial-feminization/forehead-step-1.webp',
                    mode: 'step',
                    layers: [
                        { id: 'cut', label: '1. Cut', src: 'images/quiz/facial-feminization/forehead-step-1.webp' },
                        { id: 'lift', label: '2. Lift off', src: 'images/quiz/facial-feminization/forehead-step-2.webp' },
                        { id: 'fix', label: '3. Set back and fix', src: 'images/quiz/facial-feminization/forehead-step-3.webp' },
                    ],
                    cap: 'Steps 4 to 7. Schematic on a real skull model with the ridge enlarged. [[vet|The bone cuts were placed by hand.]] Nerves are left out. Bone: BodyParts3D, © The Database Center for Life Science, CC BY 4.0, modified.',
                },
                { t: 'p', x: 'Now the same operation in section. How far back is too far?' },
                {
                    t: 'figure',
                    src: 'images/quiz/facial-feminization/forehead-section.webp',
                    alt: 'Three side sections through the frontal sinus, front to the left. Before: air between a bulging anterior table and the posterior table. Set back: the anterior table is behind the old contour with air still behind it. Set too far: the anterior table meets the posterior table.',
                    label: 'Keep air between the tables',
                    cap: 'Schematic. Front is to the left. The mean reduction in type III was 4.2 mm in one series [[src|Moghadam 2024]] and 4.9 mm across all types in another. [[src|Pokrowiecki 2026]] Bone: BodyParts3D, © The Database Center for Life Science, CC BY 4.0, modified.',
                },
                {
                    t: 'call', k: 'hook', label: 'Surgeons differ: sinus mucosa and fixation',
                    blocks: [
                        { t: 'ul', items: [
                            '**Keep the mucosa.** Preserve what is undamaged, then fix the plate with 1.2 mm screws or miniplates [[src|Capitán 2023]]',
                            '**Remove the mucosa.** Strip it, burr the sinus walls, leave the drainage path open, and wedge the plate into the sinus with bone chips and no plates. The authors changed to this after infections and mucoceles with their earlier method, and report none since. They give no patient number or follow-up time. [[src|Di Maggio 2023]]',
                            'Four-hole miniplates, with mesh where bone is thin [[src|Louis 2021]]',
                            'Two small miniplates and no mesh [[src|Pokrowiecki forehead]]',
                            'Two plates with one screw on each side of the cut was the commonest pattern in 483 patients. No loose bone was found, but median follow-up was 241 days. [[src|Lee 2022]]',
                        ] },
                        { t: 'p', x: '**Shared goals:** an open drainage path, air behind the bone, and a plate that does not move when you press it. The figure shows two miniplates as one example.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'What do you check before you put in the last screw?', a: 'That the bone is stable, that the contour is flush, and that there is still air between the plate and the posterior table.' },
                { t: 'check', id: 'c2', q: 'The ridge near the midline is flat but the orbits still look heavy. Which step was missed?', a: 'Reduction of the upper outer orbital rim.' },
                { t: 'practice', refs: ['facial-feminization:q7', 'facial-feminization:q8'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['fh-steps'] }],
        },
        {
            id: 'fh-backup',
            n: '1.4',
            title: 'If it goes wrong',
            ref: ['Trauma/Nasofrontal outflow tract injury with persistent obstruction mandates meticulous frontal sinus obliteration with autologous fat'],
            blocks: [
                {
                    t: 'table',
                    head: ['What happens', 'First move'],
                    rows: [
                        ['**Burr opens the sinus** during a planned type I', 'Small opening: cover it with split skull graft, as in type I+ [[src|Moghadam 2024]], or titanium mesh. [[src|Capitán 2023]] Still too prominent: convert to type III. [[src|Reasoning]]'],
                        ['**Anterior table breaks**', 'Keep every piece. Rebuild with plates, or mesh where the bone is thin. [[src|Louis 2021]]'],
                        ['**Clear fluid or dura in view**', '[[vet|Stop. Expose the full hole, call neurosurgery and repair the dura before closing.]] [[src|Reasoning]] The pericranial flap raised in step 2 is available for cover.'],
                        ['**Drainage path is injured**', 'Do not just close over it. In trauma, a blocked path is treated by obliterating the sinus. If the posterior wall is badly broken, the sinus is cranialized. [[src|AO ch. 4]]'],
                        ['**Supraorbital nerve is cut**', 'Repair it. [[src|Reasoning]] One team cuts and repairs it on purpose when a very high foramen would need too much bone work. [[src|Louis 2021]]'],
                    ],
                },
                { t: 'h', x: 'Weeks to years later' },
                { t: 'ul', items: [
                    '**Bone plate moves:** nonunion. It can be revised. [[src|Louis 2021]]',
                    '**Pressure, swelling or eye displacement, even years later:** CT for a mucocele. [[src|Reasoning]] It can stay hidden for years. [[src|Dang 2021]] In one patient the two tables had fused above an open drainage path, and moving the bone forward again treated it. [[src|Moghadam 2024]]',
                    '**Hair loss along the incision:** shock loss can follow in about 10% of scalp advancements. [[src|Pokrowiecki forehead]] Look again before planning grafts.',
                    '**Still too prominent:** undercorrection. Repeat the CT before burring a wall that is already thin.',
                ] },
                { t: 'check', id: 'c1', q: 'A mucocele forms although the drainage path is open. How?', a: 'The anterior and posterior tables fused higher up after too deep a setback, and trapped mucosa above that point.' },
                { t: 'check', id: 'c2', q: 'You are burring a type I ridge and see a pea-sized opening into the sinus. What are your two options?', a: 'Finish the contour and cover the opening with split skull graft, or convert to an osteotomy and setback if the ridge is still too prominent.' },
                { t: 'practice', refs: ['facial-feminization:q10', 'facial-feminization:q11'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['fh-backup'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['facial-feminization/forehead'] = window.__QUIZ_CHAPTER;
