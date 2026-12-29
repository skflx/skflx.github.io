/* =============================================================
   If it goes wrong
   Quiz · Interactive learning · nasal-valve-repair · chapter 3
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'backup',
    title: 'If it goes wrong',
    kicker: '3 · Backup plan',
    review: 'draft',
    lede: 'Decide the fallback for each step before you start it. Most trouble here is lost support, lost mucosa or lost cartilage.',
    src: 'Lupa 2019 · Ji 2022 · Samra 2018 · Ishii 2017 · trials as cited',
    tldr: [
        'One tear drains the pocket. Two facing tears make a hole.',
        'If the strut fails, stop resecting and rebuild support first.',
        'Out of cartilage: spreader flap, turn-in flap and flaring suture need no graft.',
        'A blocked, painful, swollen septum after surgery is a hematoma until opened.',
        'The best trial supports septoplasty. Valve grafts rest on series and cadaver work.',
    ],
    sections: [
        {
            id: 'bailout',
            n: '3.1',
            title: 'In the room',
            ref: ['Sinus/Multi-layer underlay and overlay CSF leak closure employs a bath-plug technique with autologous fat and fascia lata to resist intracranial pressure pulsations'],
            blocks: [
                { t: 'p', x: 'Cover the right column and answer each row aloud.' },
                {
                    t: 'table',
                    head: ['You see', 'Do this'],
                    rows: [
                        ['A tear in one flap', 'Protect the other side and carry on. With **no** tear, some surgeons cut a small drain hole low in one flap. [[src|Lupa 2019]]'],
                        ['Tears facing each other', 'Suture at least one side and lay cartilage between them. [[src|Study doc]]'],
                        ['The strut cracks, or the keystone shifts', 'Stop resecting. Open the nose. Splint with extended spreader grafts or rib; the last step is a new strut built outside the nose. [[src|Lupa 2019]] [[src|Study doc]]'],
                        ['Clear fluid near the perpendicular plate', 'Assume a spinal fluid leak. Stop pulling, look with an endoscope, graft and seal. [[src|Study doc]]'],
                        ['Bubbles in the rib bed, lung intact', 'Catheter through the tear, purse-string around it, suction with the lung held inflated, tie as it comes out. [[src|Study doc]]'],
                        ['Bubbles with a lung injury or large tear', 'Chest tube. [[src|Study doc]]'],
                        ['Vision change after injection', 'Stop. Ophthalmology now. Prevention: aspirate, inject slowly, low pressure. [[src|Study doc]]'],
                    ],
                },
                { t: 'h', x: 'Not enough cartilage' },
                { t: 'p', x: 'Spend it in this order: **support, then the valve that fails, then everything else.** Then use the repairs that need no graft: [[src|Reasoning]]' },
                { t: 'ul', items: [
                    '**Spreader flap:** fold the top edge of the upper lateral cartilage inward',
                    '**Flaring suture:** pull both upper lateral cartilages outward',
                    '**Turn-in flap:** fold the top of the lateral crus under itself. Needs a crus at least 12 mm tall, leaving at least 8 mm [[src|Ji 2022]]',
                ] },
                { t: 'check', id: 'c1', q: 'You have a small tear on the left only. Is that a complication or a convenience?', a: 'Mostly a convenience: it lets the pocket drain. It becomes a problem only if the right flap tears opposite it.' },
                { t: 'check', id: 'c2', q: 'Name three valve repairs that use no graft.', a: 'Spreader flaps, a flaring suture, and a lateral crural turn-in flap.' },
                { t: 'practice', refs: ['nasal-valve-repair:q17', 'nasal-valve-repair:q18'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['bailout'] }],
        },
        {
            id: 'aftercare',
            n: '3.2',
            title: 'Afterwards',
            blocks: [
                { t: 'p', x: 'Two calls from home cannot wait until morning: **a painful, blocked, swollen septum** and **fever with a rash**.' },
                {
                    t: 'table', wide: true,
                    head: ['Problem', 'Clue', 'Action'],
                    rows: [
                        ['Septal hematoma', 'Both sides blocked, soft bulge, pain', 'Open and drain the same day, then quilt or splint. Left alone it can take the cartilage and leave a saddle. [[src|Study doc]]'],
                        ['Toxic shock', 'Fever, rash, low blood pressure with splints or packing in', 'Remove them, resuscitate, treat *Staphylococcus aureus*. [[src|Lupa 2019]] [[src|Study doc]]'],
                        ['Pneumothorax after rib', 'Breathless, low saturation', 'Chest film. Small and stable: oxygen and repeat film. Large or symptomatic: chest tube. Tension: needle first. [[src|Study doc]]'],
                        ['Still blocked at follow-up', 'Repeat the curette test', 'Wrong site, wrong graft, or mucosa. Re-diagnose before you re-operate.'],
                        ['Bent, moving or thin graft', 'New asymmetry months later', 'Warping, displacement or resorption. Observe if the airway holds.'],
                    ],
                },
                { t: 'p', x: 'Splints usually come out at 2 to 7 days. [[src|Lupa 2019]] The American rhinoplasty guideline advises against **routine packing** when the operation is finished. [[src|Ishii 2017]] Suturing the flaps together through and through closes the space instead.' },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Antibiotics after surgery?** Lupa 2019 covers *Staphylococcus aureus* for as long as splints are in. The guideline says not to prescribe routinely beyond 24 hours, with exceptions that include revision surgery, extensive grafts, implants and packing. [[src|Lupa 2019]] [[src|Ishii 2017]]' },
                        { t: 'p', x: '**What this guide teaches:** no more than 24 hours by default, [[src|Ishii 2017]] and a stated reason if you go longer. Ask what your attending does.' },
                    ],
                },
                { t: 'p', x: 'Record how satisfied the patient is with breathing **and** with appearance, at 12 months or later. [[src|Ishii 2017]] Swelling changes both before then, so an early score can mislead in either direction. [[src|Reasoning]]' },
                { t: 'check', id: 'c1', q: 'Why is a septal hematoma an emergency when it is only a collection of blood?', a: 'It lifts the perichondrium off the cartilage and cuts off its nutrition. The cartilage can die or become infected, and the dorsum collapses.' },
                { t: 'check', id: 'c2', q: 'At three months the patient is still blocked on the repaired side. First step?', a: 'Repeat the examination with curette support and decongestant to find the site. Do not assume the graft failed.' },
                { t: 'practice', refs: ['nasal-valve-repair:q19', 'nasal-valve-repair:q20'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['aftercare'] }],
        },
        {
            id: 'defend',
            n: '3.3',
            title: 'Defend the plan',
            blocks: [
                { t: 'p', x: 'For each claim, know the study and its weak point.' },
                {
                    t: 'table', wide: true,
                    head: ['Claim', 'Best support', 'Weak point'],
                    rows: [
                        ['Septoplasty beats waiting', 'Trial of 203 adults: health score 72 against 64 at 12 months [[src|van Egmond 2019]]', 'Not blinded, and the score is self-reported. It tested septoplasty, not valve grafts'],
                        ['Add the turbinate', 'Trial of 137 patients [[src|Samarei 2020]]', 'Subjective outcome; one center'],
                        ['Spreader plus flaring suture', '19% wider in cadavers [[src|Schlosser 1999]]', 'Six heads, static measurement'],
                        ['A spreader graft improves breathing', '17 pooled studies: NOSE score down about 27 points with a graft or flap [[src|Buba 2022]]', 'Down 20 points with neither; difference not significant; I² 99%; mostly uncontrolled'],
                        ['Side-wall repair improves breathing', '44 patients: NOSE score 69 to 25 at 12 months [[src|Vaezeafshar 2018]]', 'The comparison group had cosmetic surgery, not a different valve repair. The surgeon graded the wall, unblinded'],
                        ['Curve the strut corner', 'Computer model [[src|Menapace 2021]]', 'No patients'],
                        ['Rebuild a severe strut outside the nose', 'Pooled series [[src|Spataro 2019]]', 'Extreme heterogeneity (I² 96%)'],
                        ['Cadaver rib is as good as own rib', 'Pooled dorsal series [[src|Vila 2020]] [[src|Liyanage 2025]]', 'Single-arm data; different answer for tip support [[src|Kowalski 2024]]'],
                    ],
                },
                { t: 'call', k: 'pearl', label: 'If you are asked "what is the evidence?"', blocks: [{ t: 'p', x: 'Septoplasty has a randomized trial. Valve grafting has anatomy, cadaver work and case series. Say so before someone else does.' }] },
                { t: 'check', id: 'c1', q: 'Why can the 2019 septoplasty trial not be quoted in support of a batten graft?', a: 'It compared septoplasty, with or without turbinate surgery, against no surgery. It did not test valve grafts.' },
                { t: 'check', id: 'c2', q: 'What does an I² of 96% tell you about a pooled result?', a: 'Nearly all the variation comes from real differences between the studies, not chance. The single pooled number describes none of them well.' },
                { t: 'practice', refs: ['nasal-valve-repair:q21', 'nasal-valve-repair:q22'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['defend', 'case-revision'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['nasal-valve-repair/backup'] = window.__QUIZ_CHAPTER;
