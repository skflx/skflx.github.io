/* =============================================================
   Backup plan
   Quiz · Interactive learning · eea-skull-base · chapter 5
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'backup',
    title: 'Backup plan',
    kicker: '5 · Backup plan',
    review: 'draft',
    lede: 'Four problems: a leak that is bigger than planned, a carotid that bleeds, a patient who worsens on the ward, and a nose that needs cleaning in clinic.',
    src: 'Atlas ch. 28 to 31 · Kraimer 2024 · Zwagerman 2019 · Padhye 2014 · Perez-Vega 2021',
    tldr: [
        'Match the repair to the leak: free graft for small and slow, a flap with its own blood supply for large or fast.',
        'Carotid bleed: call it, clear the view, muscle on the hole, keep the brain perfused, go to angiography.',
        'Clear drip, falling vision, high urine output and low sodium each have a first test.',
        'Sodium falls about a week after surgery, usually when the patient is at home.',
    ],
    sections: [
        {
            id: 'grade',
            n: '5.1',
            title: 'Grade the leak, choose the repair',
            ref: [
                'Sinus/Multi-layer skull base reconstruction combines underlay, inlay, and overlay barriers',
                'Sinus/Vascularized nasoseptal and regional pedicled flaps provide robust skull base reconstruction for high-flow CSF leaks and large dural defects',
                'Sinus/Lumbar drain placement and ICP management lower the risk of postoperative CSF fistula recurrence',
                'Sinus/The endoscopic pericranial flap transposed through the nasion repairs large anterior skull base defects',
                'Sinus/Temporoparietal fascia free and pedicled flaps provide vascularized tissue when nasoseptal flaps fail',
            ],
            blocks: [
                {
                    t: 'table',
                    head: ['Grade', 'What you see [[src|Esposito 2007]]', 'Leaks in that series'],
                    rows: [
                        ['0', 'No leak, even with Valsalva', '43%'],
                        ['1', 'Small weep, no obvious hole in the diaphragm', '32.5%'],
                        ['2', 'Moderate leak', '15%'],
                        ['3', 'Large hole in diaphragm or dura', '8.7%'],
                    ],
                },
                { t: 'p', x: 'Their repairs failed in 2.5% overall and **12% of grade 3**. [[src|Esposito 2007]] That series used fat and collagen, before the nasoseptal flap became routine. Use it for the grading, not for the choice of repair.' },
                {
                    t: 'chooser',
                    id: 'repair-chooser',
                    title: 'Repair chooser',
                    src: 'Atlas ch. 29, 31 · Kraimer 2024',
                    axes: [
                        { k: 'site', label: 'Site', opts: [{ v: 'sella', x: 'Sella' }, { v: 'planum', x: 'Tuberculum or planum' }, { v: 'clivus', x: 'Clivus' }, { v: 'crib', x: 'Cribriform' }, { v: 'recess', x: 'Lateral recess' }] },
                        { k: 'leak', label: 'Leak', opts: [{ v: 'none', x: 'None' }, { v: 'low', x: 'Small, slow' }, { v: 'high', x: 'Cistern open or over 1 cm²' }] },
                        { k: 'flap', label: 'Septal flap', opts: [{ v: 'yes', x: 'Available' }, { v: 'no', x: 'Not available' }] },
                    ],
                    rows: [
                        { when: { leak: ['none'] }, h: 'Cover, do not build', items: [
                            'Dissolvable packing alone [[src|Atlas ch. 28]], or a dural substitute with or without a free mucosal graft. [[src|Atlas ch. 29]]',
                            'Lay the rescue flap back on the septum. [[src|Study doc]]',
                        ] },
                        { when: { leak: ['low'], site: ['sella', 'planum', 'crib', 'clivus'] }, h: 'Inside layer plus free mucosal graft', items: [
                            'Free grafts suit holes under 1 cm with a slow leak and no planned radiotherapy. [[src|Atlas ch. 31]]',
                            'Complete the rescue flap instead if the hole is larger, the edge is poor, or radiotherapy is planned. [[src|Reasoning]]',
                        ] },
                        { when: { site: ['recess'], leak: ['low', 'high'] }, h: 'Layered repair inside the recess', items: [
                            'Dural substitute inside, thin bone if it fits, then a free graft or flap. If there is no room for layers, strip the lining and pack the recess with dural substitute. [[src|Atlas ch. 27]]',
                            'Check intracranial pressure. [[src|Illing 2014]]',
                        ] },
                        { when: { site: ['sella', 'planum'], leak: ['high'], flap: ['yes'] }, h: 'Several layers under a nasoseptal flap', items: [
                            'Dural substitute inside the dura, fat if there is a deep space, then the flap flat on bare bone. [[src|Atlas ch. 29]] [[src|Atlas ch. 31]]',
                            'One flap covers two neighboring areas, such as sella and clivus, but not three. [[src|Atlas ch. 31]]',
                        ] },
                        { when: { site: ['clivus'], leak: ['high'], flap: ['yes'] }, h: 'Layers, fat, nasoseptal flap', items: [
                            'Fat fills the clival space and supports the pons. [[src|Kraimer 2024]]',
                            'The lowest edge is where it tends to fail. Put good flap there. [[src|Atlas ch. 31]]',
                        ] },
                        { when: { site: ['crib'], leak: ['high'], flap: ['yes'] }, h: 'Layers and a long nasoseptal flap', items: [
                            'Check the reach in front of the crista galli before you rely on it. If it is short, use a pericranial flap. [[src|Kraimer 2024]]',
                        ] },
                        { when: { site: ['crib', 'planum'], leak: ['high'], flap: ['no'] }, h: 'Pericranial flap', items: [
                            'Brought in through a small opening at the top of the nose. It is large and can reach past the sella. [[src|Kraimer 2024]]',
                        ] },
                        { when: { site: ['sella', 'clivus'], leak: ['high'], flap: ['no'] }, h: 'Another flap with its own blood supply', items: [
                            'Temporoparietal fascia or pericranium for large defects. An inferior or middle turbinate flap is small, so measure it first. [[src|Atlas ch. 31]]',
                            'If no flap is possible: fascia tucked inside the bone edge and held by a stiff graft. [[src|Atlas ch. 30]]',
                        ] },
                        { when: { leak: ['high'], site: ['sella', 'planum', 'clivus', 'crib'] }, extra: true, h: 'Discuss a lumbar drain', items: [
                            'In the randomized trial, leaks fell from 21% to 8% with a drain. [[src|Zwagerman 2019]]',
                        ] },
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Lumbar drain after surgery?** The atlas says routine use is not supported. [[src|Atlas ch. 31]] A randomized trial of 170 patients found leaks in **8.2% with a drain and 21.2% without** (P = 0.017). [[src|Zwagerman 2019]] Both are dated 2019, so the atlas was probably written before the trial appeared.' },
                        { t: 'p', x: '**Read the trial narrowly.** Every patient had a dural hole larger than 1 cm² and a nasoseptal flap, so it does not apply to an ordinary adenoma. It enrolled 170 of a planned 186, with interim checks every 50 patients, and the interval is wide (odds ratio 3.0, 95% CI 1.2 to 7.6). The abstract also gives its expected leak rates as 5% without a drain and 16% with one, which looks reversed. Read the full paper before you quote it. [[src|Zwagerman 2019]]' },
                        { t: 'p', x: '**What this guide teaches:** not for routine sellar surgery. Discuss it for a large, high-flow defect, or when pressure is raised.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Which patients does the lumbar drain trial apply to?', a: 'High-flow defects larger than 1 cm² closed with a nasoseptal flap. Not a routine adenoma.' },
                { t: 'check', id: 'c2', q: 'The defect runs from planum over the sella to the clivus. Is one nasoseptal flap enough?', a: 'Sella and planum count as one area in the atlas, so sella/planum plus clivus is two, which one flap can cover. Adding the cribriform plate would make three, which it cannot.' },
                { t: 'practice', refs: ['eea-skull-base:q43', 'eea-skull-base:q44'] },
            ],
            drill: [{ m: 'eea-skull-base', c: ['grade'] }],
        },
        {
            id: 'bleed',
            n: '5.2',
            title: 'The carotid bleeds',
            ref: [
                'Sinus/Intraoperative ICA injury requires two-surgeon suction and crushed muscle patch hemostasis',
                'Sinus/Endovascular parent vessel balloon occlusion and covered stenting manage pseudoaneurysms after ICA injury',
            ],
            blocks: [
                { t: 'p', x: '**Say it out loud and give jobs.** “Carotid injury.” One person on the view, one on the hole, anesthesia on pressure and blood, one call to interventional radiology.' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Keep the view.** Bring the scope down the side with less blood and use the back edge of the septum as a shield. [[src|Padhye 2014]]' },
                        { n: '2', x: '**Two large suctions,** 10 to 12 French. One follows the jet, one clears the field. [[src|Padhye 2014]] [[src|Sharma 2022]]' },
                        { n: '3', x: '**Move the flap** into the nasopharynx so it is not lost or in the way. [[src|Padhye 2014]]' },
                        { n: '4', x: '**Muscle on the hole.** Harvest a piece about 2 × 1.5 × 1 cm, crush it, and hold it on the hole for up to 12 minutes. [[src|Padhye 2014]]' },
                        { n: '5', x: '**Pack to stop the bleeding, not to fill the space.** Tight packing can close the artery. [[src|Padhye 2014]]' },
                        { n: '6', x: '**Straight to angiography,** even if it is dry. [[src|Padhye 2014]]' },
                    ],
                    cap: 'Muscle patch evidence comes mainly from sheep, and from small human series.',
                },
                { t: 'p', x: '**Do not** tie the carotid in the neck: blood still arrives from above. Do not rely on bipolar. [[src|Padhye 2014]]' },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Lower the pressure?** The atlas lists controlled hypotension among temporary measures. [[src|Atlas ch. 30]] Two reviews of carotid injury advise normal pressure and replacing blood, because the brain now depends on flow through the other vessels. [[src|Padhye 2014]] [[src|Sharma 2022]]' },
                        { t: 'p', x: '**What this guide teaches:** normal pressure. There is no trial.' },
                    ],
                },
                { t: 'h', x: 'Afterwards' },
                { t: 'p', x: '**A false aneurysm can form later,** in up to 60% by one review. Repeat angiography at about 1 week, 6 weeks, 3 months and 1 year. [[src|Padhye 2014]] A heavy nosebleed weeks later is an arterial injury until imaged.' },
                { t: 'p', x: '**How often does it happen?** 7 of 2,015 (0.3%) at one very busy center. [[src|Gardner 2013]] A review gives 1.1% for pituitary surgery and 5 to 9% for extended operations. [[src|Padhye 2014]] The gap reflects case mix, experience and reporting. Neither number is yours.' },
                { t: 'check', id: 'c1', q: 'The hole is dry under muscle. Why go to angiography now?', a: 'To look for a false aneurysm, a narrowed or closed artery, and to treat it before it bleeds again or causes a stroke.' },
                { t: 'check', id: 'c2', q: 'Why not simply tie off the carotid in the neck?', a: 'Blood still reaches the hole from the circle of Willis above, and you lose the route for endovascular treatment.' },
                { t: 'practice', refs: ['eea-skull-base:q45', 'eea-skull-base:q46'] },
            ],
            drill: [{ m: 'eea-skull-base', c: ['bleed'] }],
        },
        {
            id: 'after',
            n: '5.3',
            title: 'Trouble on the ward and at home',
            ref: [
                'Sinus/Postoperative diabetes insipidus and SIADH require strict fluid balance and desmopressin titration',
                'Sinus/Beta-2 transferrin and high-resolution CT localize sinonasal CSF fistulas',
            ],
            blocks: [
                {
                    t: 'table', wide: true,
                    head: ['Problem', 'Think', 'First step'],
                    rows: [
                        ['Clear, salty or positional drip', 'CSF leak', 'Look with a scope, test fluid for β₂-transferrin, tell neurosurgery tonight. Large or early: back to the OR [[src|Reasoning]]'],
                        ['Vision worse than before', 'Bleeding or packing pressing on the chiasm', 'Emergency scan and a call to neurosurgery. Do not wait for morning [[src|Reasoning]]'],
                        ['Severe headache, drowsy, new air on CT', 'Tension pneumocephalus', 'Stop any lumbar drain, call neurosurgery [[src|Reasoning]]'],
                        ['Fever, stiff neck', 'Meningitis, often with a hidden leak', 'Treat at once and look for the leak [[src|Reasoning]]'],
                        ['Passing more than 250 to 300 mL of urine an hour for 2 hours', 'Diabetes insipidus: too little ADH', 'Sodium, urine specific gravity (under 1.005 fits), endocrinology [[src|sk.oto]]'],
                        ['Nausea, headache, confusion **about a week later**', '**Low sodium** from too much ADH (SIADH)', 'Sodium today'],
                        ['Weak, low pressure, vomiting', 'Low cortisol', 'Cortisol, then steroid without waiting for the result if unwell [[src|Reasoning]]'],
                    ],
                },
                { t: 'h', x: 'The sodium trap' },
                { t: 'p', x: 'Delayed low sodium affected 15% of more than 300 patients, most often on **day 7**, and caused over half of the readmissions. [[src|Patel 2019]] By then the patient is home and the headache is blamed on the nose.' },
                { t: 'p', x: '**Fluid restriction:** 1 to 2.5 L a day after discharge was linked to about one third of the risk of low sodium (risk ratio 0.34). [[src|Perez-Vega 2021]] This pools five studies with different limits and durations, so the size of the effect is uncertain. Never restrict a patient who has diabetes insipidus.' },
                { t: 'h', x: 'Orders that protect the repair' },
                { t: 'ul', items: [
                    '**Nothing through the nose:** no nasogastric tube, no nasal airway, no nasal positive pressure. [[src|Atlas ch. 29]]',
                    '**At waking:** keep mask ventilation short, because it can push air into the head. [[src|Atlas ch. 29]]',
                    '**At home:** no nose blowing. Sneeze with the mouth open. No straining. [[src|Atlas ch. 29]] [[src|Atlas ch. 31]]',
                    '**Cortisol** on the first morning if no steroid was given during surgery. [[src|Atlas ch. 29]]',
                ] },
                { t: 'check', id: 'c1', q: 'A patient phones on day 7 after adenoma surgery with nausea and headache. Which test, and why today?', a: 'Serum sodium. Delayed low sodium peaks around day 7 and can lead to seizures if missed.' },
                { t: 'check', id: 'c2', q: 'What separates diabetes insipidus from SIADH in timing and in urine?', a: 'Diabetes insipidus is usually early, with large volumes of dilute urine and a rising sodium. SIADH is usually about a week later, with water held back and a falling sodium.' },
                { t: 'practice', refs: ['eea-skull-base:q47', 'eea-skull-base:q48'] },
            ],
            drill: [{ m: 'eea-skull-base', c: ['after'] }],
        },
        {
            id: 'clinic',
            n: '5.4',
            title: 'The first clinic visit',
            ref: ['Sinus/The Hadad-Bassagasteguy nasoseptal flap is pedicled on the posterior septal artery'],
            blocks: [
                { t: 'p', x: '**One OHSU routine, from the owner’s notes:** [[src|Study doc]]' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Splints out** first.' },
                        { n: '2', x: '**Spray to numb,** and take the history while it works: clear drip, vision, thirst, headache, smell.' },
                        { n: '3', x: '**Scope and suction both sides,** even if the surgery was mostly on one side.' },
                        { n: '4', x: '**Forceps only if needed.** If the patient has been rinsing, suction alone may be enough.' },
                    ],
                },
                { t: 'p', x: '**Look, do not dig.** Clean the nose and the septum. Leave material stuck to the repair alone unless your attending asks for it. A pale or dark flap, or fluid that pulses, needs a second look now. [[src|Reasoning]]' },
                {
                    t: 'call', k: 'hook', label: 'Surgeons differ',
                    blocks: [{ t: 'p', x: '**When to start rinsing?** After 2 to 3 weeks, because a rinse can hide a leak. [[src|Atlas ch. 29]] Sprays for 7 days, then a squeeze bottle. [[src|Atlas ch. 31]] Once concern about a leak has passed. [[src|Atlas ch. 28]] All are trading crusts against the ability to recognize a leak. Ask what your attending tells patients.' }],
                },
                { t: 'check', id: 'c2', q: 'Which three findings at the first visit need a call today, not a return visit?', a: 'Fluid that pulses or drips clear, a pale or dark flap, and vision that has worsened.' },
                { t: 'check', id: 'c1', q: 'The operation was mostly on the right. Why suction the left?', a: 'Both sides were opened and both held packing. Expect blood, crusts and packing on the left as well.' },
                { t: 'practice', refs: ['eea-skull-base:q49'] },
            ],
            drill: [{ m: 'eea-skull-base', c: ['clinic', 'case-leak', 'case-recess', 'case-lost', 'case-sodium'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['eea-skull-base/backup'] = window.__QUIZ_CHAPTER;
