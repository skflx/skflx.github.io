/* =============================================================
   If it goes wrong
   OKSAT · Interactive learning · cheek-reconstruction · chapter 3
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'backup',
    title: 'If it goes wrong',
    kicker: '3 · Backup plan',
    review: 'draft',
    lede: 'Protect the eye, save the nerve, relieve the flap. In that order, because that is the order in which harm becomes permanent.',
    src: 'Ch’ng 2012 · Manana · Baker · series as cited',
    tldr: [
        'A cut branch is repaired in the same operation.',
        'A face that cannot close the eye needs eye care tonight, whatever the nerve plan.',
        'A tight, painful, swelling cheek is a hematoma: open it.',
        'Early lid pull: massage, tape, support. Fixed ectropion: release and graft or resuspend.',
        'No series here compares planes in patients with parotidectomy.',
    ],
    sections: [
        {
            id: 'nerve',
            n: '3.1',
            title: 'The nerve is cut or taken',
            ref: [
                'Head_and_Neck/Immediate facial nerve grafting with the great auricular or sural nerve restores facial reanimation',
                'FPRS/Upper eyelid platinum weights and lateral tarsal strips protect the cornea in flaccid facial paralysis',
                'FPRS/Static fascia lata slings suspend the modiolus and nasal valve in non-innervation candidates',
            ],
            blocks: [
                { t: 'p', x: 'Before you read on: a buccal branch is divided by accident and the ends lie together without tension. What now?' },
                { t: 'p', x: 'Suture it now, end to end, under magnification. Every other option is worse.' },
                {
                    t: 'table',
                    head: ['Situation', 'Do this'],
                    rows: [
                        ['Ends meet without tension', 'Direct repair'],
                        ['Gap', 'Interposition graft: great auricular if outside the cancer field, otherwise sural [[src|Study doc]]'],
                        ['Several distal branches', 'Branching graft. The nerve to vastus lateralis comes with an anterolateral thigh flap [[src|Ch’ng 2012]]'],
                        ['No proximal stump', 'Nerve transfer later, plus static support now'],
                        ['Not a graft candidate', 'Fascia lata sling to the corner of the mouth [[src|Study doc]]'],
                    ],
                },
                { t: 'h', x: 'The eye comes first' },
                { t: 'p', x: 'A nerve graft takes many months to work, and the cornea can be damaged within days. So lubricate and tape from tonight. Add an upper lid weight and lower lid support in the same operation when paralysis is certain, as one group did routinely. [[src|Ch’ng 2012]]' },
                { t: 'check', id: 'c1', q: 'Which nerve graft lies in the field, and when must you not use it?', a: 'The great auricular nerve. Not when it is near the tumor or involved by it; take the sural nerve instead.' },
                { t: 'check', id: 'c2', q: 'You have grafted the nerve well. Why does the eye still need protection?', a: 'Reinnervation takes months. Until then the lid does not close and the cornea dries.' },
                { t: 'practice', refs: ['cheek-reconstruction:q15', 'cheek-reconstruction:q16'] },
            ],
            drill: [{ m: 'cheek-reconstruction', c: ['nerve'] }, { m: 'salivary-tumors', c: ['nerve-management'] }],
        },
        {
            id: 'trouble',
            n: '3.2',
            title: 'The flap, the lid, the leak',
            blocks: [
                { t: 'p', x: 'Cover the right column and answer each row aloud.' },
                {
                    t: 'table',
                    head: ['You see', 'Do this'],
                    rows: [
                        ['Flap will not reach', 'Extend into the neck or chest. Back-cut at the base only with supply in view. Then graft the rest [[src|Baker]] [[src|Manana]]'],
                        ['Lid drawn down at closure', 'Take the sutures out. Re-anchor higher. Never accept it and hope [[src|Reasoning]]'],
                        ['Pale or dusky tip', 'Release tension, keep the standing cone, trim nothing. Excise the cone 2 to 3 weeks later [[src|Baker]]'],
                        ['Swollen, tight, painful cheek', 'Hematoma: open and evacuate at once [[src|Manana]]'],
                        ['Dry black edge', 'Wait for it to separate. Most is superficial'],
                        ['Clear fluid, more at meals', 'Salivary fistula or sialocele: aspirate, press, repeat. Botulinum toxin if it persists [[src|Reasoning]]'],
                        ['Early lid pull after healing', 'Massage, taping, lubrication. Fixed ectropion: release, resuspend, graft'],
                        ['Sweating with meals, months later', 'Frey syndrome: starch-iodine test, then botulinum toxin [[src|Study doc]]'],
                    ],
                },
                { t: 'h', x: 'How often?' },
                { t: 'p', x: 'Pooled across 328 flaps: necrosis 3%, ectropion 2%. [[src|Huynh 2021]] Single series run higher: 9% minor necrosis [[src|Austen 2009]], and 35% in the subcutaneous arm of Jacono, which counted tiny areas. [[src|Jacono 2014]] The gap is mostly **definition**, so ask how necrosis was counted.' },
                { t: 'p', x: 'Leave the drain until output is under 50 mL in 24 hours. [[src|Manana]] Keep its tip off the exposed nerve.' },
                { t: 'check', id: 'c1', q: 'Why is a hematoma more dangerous here than after a plain facelift-type flap?', a: 'The flap has a random tip that depends on its bed, and the exposed nerve lies in the same pocket. Pressure threatens both.' },
                { t: 'check', id: 'c2', q: 'At closure the lower lid margin drops 2 mm. What do you do?', a: 'Undo it. Re-anchor the flap higher on the orbital rim, take all vertical tension off the lid, and add canthal support if the lid is lax.' },
                { t: 'practice', refs: ['cheek-reconstruction:q17', 'cheek-reconstruction:q18'] },
            ],
            drill: [{ m: 'cheek-reconstruction', c: ['trouble'] }, { m: 'salivary-tumors', c: ['complications'] }],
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
                        ['Deep plane loses less skin', '0 of 19 against 24 of 69 [[src|Jacono 2014]]', 'One surgeon, deep flaps later in time, no parotidectomy'],
                        ['Planes are equal', 'Pooled 284 against 44 flaps [[src|Huynh 2021]]', 'Only 44 deep flaps: absence of proof, not proof of absence'],
                        ['Deep plane works after parotidectomy', '18 flaps, 11 with parotidectomy [[src|Tan 2006]]', 'Small, no comparison group'],
                        ['Stay above the SMAS over the parotid', '28 flaps, 2 wound problems [[src|Al Shetawi 2017]]', 'Mean follow-up under 5 months; no nerve or parotidectomy results'],
                        ['A barrier prevents Frey', 'Network of 3830 patients [[src|De Virgilio 2021]]', 'Wide intervals; ranking unreliable'],
                    ],
                },
                { t: 'call', k: 'trap', label: 'A citation to check', blocks: [{ t: 'p', x: 'The open-access atlas cites Jacono for its figures on smokers, but they do not match the paper. In the paper, 12 of 16 smokers in the subcutaneous group had necrosis, against 0 of 2 in the deep group (P = .09). [[src|Jacono 2014]] Quote the paper, and say that two smokers prove nothing.' }] },
                { t: 'check', id: 'c1', q: 'A pooled review finds no difference between planes. What limits that conclusion?', a: 'Only 44 deep-plane flaps against 284, low event rates and mostly retrospective series. It could miss a real difference.' },
                { t: 'check', id: 'c2', q: 'Which series is closest to a cheek defect with parotidectomy, and what can it not tell you?', a: 'Tan 2006. It shows that the deep plane is feasible with parotidectomy, but it has no subcutaneous group, so it cannot show that the deep plane is better.' },
                { t: 'practice', refs: ['cheek-reconstruction:q19', 'cheek-reconstruction:q20'] },
            ],
            drill: [{ m: 'cheek-reconstruction', c: ['defend', 'case-cheek'] }],
        },
    ],
};
(window.OKSAT_CHAPTERS = window.OKSAT_CHAPTERS || {})['cheek-reconstruction/backup'] = window.__OKSAT_CHAPTER;
