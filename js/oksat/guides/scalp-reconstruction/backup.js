/* =============================================================
   If it goes wrong
   OKSAT · Interactive learning · scalp-reconstruction · chapter 3
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'backup',
    title: 'If it goes wrong',
    kicker: '3 · Backup plan',
    review: 'draft',
    lede: 'The wound that will not close is common and safe. The wound closed under too much tension is neither.',
    src: 'Baker · Desai 2015 · series as cited',
    tldr: [
        'Not closing is a plan: graft the donor site or let it granulate.',
        'Never burn the pericranium to gain a few millimeters.',
        'A positive margin after a graft is an inconvenience. After a rotated flap it is a problem.',
        'Hematoma, tip loss and exposed bone are the three things to look for.',
        'Little of the evidence comes from scalp melanoma itself.',
    ],
    sections: [
        {
            id: 'bailout',
            n: '3.1',
            title: 'In the room',
            blocks: [
                { t: 'p', x: 'Cover the right column and answer each row aloud.' },
                {
                    t: 'table',
                    head: ['You see', 'Do this'],
                    rows: [
                        ['The flap covers the defect but the donor site gapes', 'Accept it. Graft the donor site on its pericranium, or let it granulate. [[src|Baker]]'],
                        ['Primary closure will not meet', 'Undermine wider, score, stretch: three cycles of 3 minutes. Then convert to a flap or graft. [[src|Baker]]'],
                        ['The tip is white', 'Release the tension first. Check for a kinked base, then take out sutures. Do not send it home pale. [[src|Reasoning]]'],
                        ['The back-cut has hit the artery', 'Stop cutting. Set the flap back, let it declare, cover the defect with a graft. [[src|Reasoning]]'],
                        ['Pericranium was taken with the tumor', 'Change the plan from graft to flap. If no flap is possible, burr or template and stage it. [[src|Desai 2015]]'],
                        ['The defect is bigger than consented', 'Cover, wake the patient, return with a plan. A temporary cover burns no bridge. [[src|Reasoning]]'],
                        ['Dura or a spinal fluid leak', 'Neurosurgery, watertight repair, vascularized cover. [[src|Reasoning]]'],
                    ],
                },
                { t: 'call', k: 'pearl', label: 'Order of retreat', blocks: [{ t: 'p', x: 'Undermine → score → stretch → second flap → graft the gap → cover and come back.' }] },
                { t: 'check', id: 'c1', q: 'The flap reaches the defect but leaves a raw donor site over intact pericranium. Is that a failure?', a: 'No. The important area is covered. Graft the donor site or let it heal by secondary intention.' },
                { t: 'check', id: 'c2', q: 'You planned a skin graft, but the pericranium came off with the tumor. What changes?', a: 'The graft has no bed. Use vascularized tissue, or burr or place a template and graft later.' },
                { t: 'practice', refs: ['scalp-reconstruction:q16', 'scalp-reconstruction:q17'] },
            ],
            drill: [{ m: 'scalp-reconstruction', c: ['bailout'] }],
        },
        {
            id: 'aftercare',
            n: '3.2',
            title: 'Afterwards',
            blocks: [
                {
                    t: 'table', wide: true,
                    head: ['Problem', 'Clue', 'Action'],
                    rows: [
                        ['Hematoma', 'Tense flap, pain, early', 'Evacuate now. It lifts the flap and starves it'],
                        ['Tip necrosis', 'Dusky, then dry and black', 'Wait for a line to form. If pericranium is alive beneath, it can granulate'],
                        ['Exposed bone', 'Pale, dry, no granulation', 'Keep moist; plan vascularized cover'],
                        ['Wide or bald scar', 'Months later', 'Excise late; expansion is an option once the wound is stable'],
                        ['Positive margin', 'Pathology report', 'Re-excise **before** any flap. If a flap is already in, plan with the oncologic team'],
                    ],
                },
                { t: 'p', x: 'Expansion needs a healed, non-radiated bed: fill from about 2 weeks, for about 2 months. [[src|Baker]] [[src|Desai 2015]]' },
                { t: 'h', x: 'Keep watching the scar' },
                { t: 'p', x: 'Scalp melanoma returns often. In 107 patients, 36% recurred, 16% locally, over a median of 30 months. [[src|Sparks 2017]] In 109 trial patients with scalp melanoma, 21% had a positive sentinel node, and node status predicted survival. [[src|Cappello 2013]] A thin graft makes a new nodule easy to see; a thick flap hides it.' },
                { t: 'check', id: 'c1', q: 'Why is a hematoma worse under a scalp flap than under a face flap?', a: 'The scalp is stiff and sits on bone, so the clot pushes the flap up, raises its tension and separates it from its bed.' },
                { t: 'check', id: 'c2', q: 'A 1 cm tip is black at day 7 and the base is healthy. Do you debride today?', a: 'No, unless it is infected. Let it demarcate, keep it clean, and see whether pericranium beneath it granulates.' },
                { t: 'practice', refs: ['scalp-reconstruction:q18', 'scalp-reconstruction:q19'] },
            ],
            drill: [{ m: 'scalp-reconstruction', c: ['aftercare'] }],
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
                        ['1 cm is too narrow above 2 mm', '900 patients, 1 against 3 cm: more melanoma deaths with 1 cm, hazard ratio 1.24 [[src|Hayes 2016]]', 'Trunk and limbs only. Overall survival did not differ significantly. It did not test 2 cm'],
                        ['Observe after a positive node', '1934 patients: 3-year melanoma survival 86% in both arms [[src|MSLT-II 2017]]', 'Regional control was better with dissection (92% against 77%)'],
                        ['Biopsy the node in scalp melanoma', 'Node status predicted survival in 109 patients [[src|Cappello 2013]]', 'Prediction is not benefit'],
                        ['Stay above the galea', '107 patients, worse outcome below it [[src|Sparks 2017]]', 'Retrospective. Deep tumors get deep excisions'],
                        ['Clear the margin before a flap', 'Expert advice [[src|Baker]]; 5 mm cleared 65% of melanoma in situ [[src|Felton 2016]]', 'In situ disease; no trial of timing on the scalp'],
                        ['4 to 6 times the width', 'Textbook and review agree [[src|Baker]] [[src|Desai 2015]]', 'Experience, not measurement'],
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why can the 1 against 3 cm trial not settle the margin on a scalp?', a: 'It enrolled trunk and limb melanomas only, and it did not include a 2 cm arm.' },
                { t: 'check', id: 'c2', q: 'What is the likeliest confounder in the "subgaleal is worse" finding?', a: 'Tumor depth and extent. Surgeons go deeper for worse tumors, so the plane may mark the disease, not cause the outcome.' },
                { t: 'practice', refs: ['scalp-reconstruction:q20', 'scalp-reconstruction:q21'] },
            ],
            drill: [{ m: 'scalp-reconstruction', c: ['defend', 'case-vertex'] }],
        },
    ],
};
(window.OKSAT_CHAPTERS = window.OKSAT_CHAPTERS || {})['scalp-reconstruction/backup'] = window.__OKSAT_CHAPTER;
