/* =============================================================
   Plan the shape
   Quiz · Interactive learning · nasal-valve-repair · chapter 4
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'shape',
    title: 'Plan the shape',
    kicker: '4 · Plan the shape',
    review: 'draft',
    lede: 'Changing how a nose looks starts with two questions: should this patient have the operation, and which structure creates the look they dislike? The structure is often not the one they point to.',
    src: 'Ishii 2017 · Hamilton 2018 · Toriumi 2021 · Davis 2017 · Johnson 1995 · Ghavami 2008',
    tldr: [
        'Ask why the patient wants surgery and what they expect, and write it down.',
        'Body dysmorphic disorder is a contraindication to elective rhinoplasty. A questionnaire screens for it; an interview diagnoses it.',
        'A hump can be a low radix or a low tip. A large nose can be a small chin.',
        'Lowering the bridge makes it look wider from the front.',
        'Decide where the tip will sit before you decide how much hump to remove.',
    ],
    sections: [
        {
            id: 'goals',
            n: '4.1',
            title: 'Should this patient have this operation?',
            blocks: [
                { t: 'p', x: 'Before you read on: name the finding in the **history** that should stop a cosmetic rhinoplasty, however good the anatomy.' },
                { t: 'p', x: 'It is body dysmorphic disorder: preoccupation with a slight or absent flaw, with distress or loss of function. The American rhinoplasty guideline calls it a contraindication to elective rhinoplasty and puts it at about 13% of people who seek facial cosmetic surgery. [[src|Ishii 2017]]' },
                {
                    t: 'table', wide: true,
                    head: ['Ask or check', 'Why', 'What you do with the answer'],
                    rows: [
                        ['What bothers you, and what will be different afterwards?', 'Goals that surgery cannot reach predict disappointment', 'Tell the patient which goals are realistic. Record both. [[src|Ishii 2017]]'],
                        ['Body dysmorphic disorder', 'Surgery does not treat it', 'A positive questionnaire leads to a diagnostic interview, not straight to refusal. [[src|Ishii 2017]]'],
                        ['Breathing now', 'Reducing a nose can narrow an airway that is already weak', 'Examine the septum, both valves and the turbinates even if the request is cosmetic. [[src|Ishii 2017]]'],
                        ['Sleep apnea and nasal mask use', 'The mask may be unsafe after bone cuts', 'Plan the alternative before the date is set. [[src|Ishii 2017]]'],
                        ['Bleeding disorder; decongestant spray or intranasal drug use', 'Bleeding, poor healing, perforation', 'Treat or stop first. [[src|Ishii 2017]]'],
                        ['Skin thickness', 'It limits what the cartilage work can show', 'Say so before surgery. See 4.2.'],
                    ],
                },
                { t: 'p', x: 'Consent for function and for appearance separately. One operation can succeed at one and fail at the other, and the guideline asks you to record satisfaction with **both**, at 12 months or later. [[src|Ishii 2017]]' },
                {
                    t: 'call', k: 'mech', label: 'How strong is this advice?',
                    blocks: [{ t: 'p', x: 'Most of the guideline rests on observational studies and expert consensus, not trials. The revision rate it quotes, about 2%, comes from a registry that surgeons report to voluntarily and that loses patients who go elsewhere, so the true rate is probably higher. [[src|Ishii 2017]] [[src|Reasoning]]' }],
                },
                { t: 'check', id: 'c1', q: 'A body dysmorphic disorder questionnaire comes back positive. Is that the diagnosis?', a: 'No. It is a screen. The diagnosis needs a clinical interview, and elective surgery waits for it.' },
                { t: 'check', id: 'c2', q: 'Why measure satisfaction with breathing in a patient who asked only for a smaller hump?', a: 'Removing a hump detaches the upper lateral cartilages and can narrow the internal valve. A new blockage is a complication of the cosmetic operation, and you only find it if you ask.' },
                { t: 'practice', refs: ['nasal-valve-repair:q28', 'nasal-valve-repair:q29'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['goals'] }],
        },
        {
            id: 'read-nose',
            n: '4.2',
            title: 'Find the structure behind the look',
            ref: ['FPRS/Goode\'s ratio and nasolabial angles define standard aesthetic nasal tip proportions'],
            blocks: [
                { t: 'p', x: 'Each part of the nose is judged against its neighbors, so a normal part looks wrong beside an abnormal one. Cover the middle column and answer.' },
                {
                    t: 'table', wide: true,
                    head: ['It looks like', 'It may really be', 'So the plan may be'],
                    rows: [
                        ['A hump', 'A **low radix**, an **underprojected tip**, or both (pseudohump)', 'Raise the radix, project the tip, and reduce little or nothing. [[src|Toriumi 2021]]'],
                        ['A nose that sticks out too far', 'A **low radix**, which widens the angle between bridge and face, or a **weak chin**', 'Radix graft; discuss the chin before the nose. [[src|Hamilton 2018]] [[src|Ghavami 2008]]'],
                        ['Fullness above the tip (pollybeak)', 'A **tip that has dropped back**, not a bridge that is too high', 'Restore projection before you remove more dorsum. [[src|Hamilton 2018]]'],
                        ['A bulbous tip', '**Lateral crura that run too steeply**, leaving the rim without cartilage', 'Move the crura. Trimming them would weaken the rim further. [[src|Toriumi 2020]]'],
                        ['A hanging columella', '**Retracted alar rims**', 'Measure rim and columella separately (6.4). [[src|Gunter 1996]]'],
                        ['A tall narrow nose with a blunt lip angle and a short-looking lip', '**Overgrown septal cartilage** that pushes a normal tip forward (tension nose)', 'Lower the septum before you touch the tip cartilages. [[src|Johnson 1995]]'],
                        ['A crooked nose', '**An asymmetric face**', 'Line the nose up with the midpoint between the eyes, not with the lower face, and show the patient beforehand. [[src|Davis 2017]]'],
                    ],
                },
                { t: 'h', x: 'What the skin hides' },
                { t: 'p', x: 'Skin is thick at the radix, thinnest over the rhinion and thick again at the supratip and tip. [[src|Lam 2002]] A straight profile therefore needs a **slightly convex** skeleton. If you make the bone and cartilage straight, the bridge will look scooped once swelling settles. [[src|Hamilton 2018]]' },
                {
                    t: 'cards', cols: 2,
                    items: [
                        { h: 'Thick skin', blocks: [{ t: 'ul', items: ['Does not shrink down over a smaller frame', 'Empty space underneath fills with scar and can form a soft-tissue pollybeak', 'Plan a **stronger, better projected** frame rather than a smaller one [[src|Lam 2002]] [[src|Toriumi 2021]]'] }] },
                        { h: 'Thin skin', blocks: [{ t: 'ul', items: ['Drapes well and shows good definition', 'Shows every edge, step and graft', 'Smooth and bevel everything; camouflage the dorsum [[src|Lam 2002]] [[src|Reasoning]]'] }] },
                    ],
                },
                { t: 'h', x: 'The front view changes too' },
                { t: 'p', x: 'The bridge is a roof. Take the peak off and the flat part underneath is wider, so **lowering the dorsum widens it from the front**, and raising it narrows it. [[src|Davis 2017]] Reference points: the bridge is about half the distance between the inner corners of the eyes, and a bony base that extends past the inner corners is wide. [[src|Davis 2017]] These are one surgeon’s aesthetic norms, not limits of health. Ask what the patient wants. [[src|Reasoning]]' },
                { t: 'check', id: 'c1', q: 'A patient with thick skin wants a dorsal hump removed. Radix low, tip underprojected. Why may a rasp make things worse?', a: 'The hump is largely an illusion made by the low points at each end. Lowering the middle gives a small, wide, shapeless nose under skin that will not shrink. Raising the radix and projecting the tip straightens the profile instead.' },
                { t: 'check', id: 'c2', q: 'Why should the skeleton stay slightly convex over the rhinion?', a: 'The skin is thinnest there. A straight frame under skin that is thin in the middle and thick at both ends looks concave.' },
                { t: 'check', id: 'c3', q: 'You lower the dorsum. What happens to its width from the front, and what will you probably need to do?', a: 'It looks wider, because the cut exposes a broader part of the roof. Narrow it with bone cuts and rebuild the middle vault.' },
                { t: 'practice', refs: ['nasal-valve-repair:q30', 'nasal-valve-repair:q31', 'facial-analysis:q7'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['read-nose'] }, { m: 'facial-analysis', c: ['skin-thickness', 'radix', 'chin-nose-balance'] }],
        },
        {
            id: 'order',
            n: '4.3',
            title: 'Put the steps in order',
            ref: ['FPRS/The Anderson tripod theory governs nasal tip projection, rotation, and support dynamics'],
            blocks: [
                { t: 'p', x: 'Order matters because each step changes how much of the next you need. Before you look, write down the order you would use for a primary nose with a hump, a bent septum and a wide tip.' },
                {
                    t: 'sequence',
                    id: 's1',
                    q: 'Put the open septorhinoplasty in order.',
                    items: [
                        'Open the nose and free the upper lateral cartilages from the septum',
                        'Lower the hump, or set the new dorsal height',
                        'Harvest septal cartilage behind a measured L-strut',
                        'Cut and move the nasal bones',
                        'Rebuild the middle vault',
                        'Fix the base of the tip in the midline',
                        'Shape the domes and lateral crura',
                        'Support the alar rims, close and splint',
                    ],
                },
                { t: 'p', x: 'This is one workable order, assembled from the papers below. [[src|Reasoning]] Surgeons vary it, but the reasons for these three links are worth knowing:' },
                {
                    t: 'table', wide: true,
                    head: ['Do this', 'Before this', 'Because'],
                    rows: [
                        ['Lower the hump', 'Harvest the septum', 'A strut that measured 15 mm before the hump came off can be 10 mm afterwards. Measure from the **new** dorsal edge. [[src|Reasoning]]'],
                        ['Set the dorsum', 'Shape the tip', 'The usual order in the lateral crural steal and overlay series. [[src|Foda 1999]]'],
                        ['Stabilize the base of the tip', 'Suture the domes', 'Dome sutures on an unsupported base shape a tip that then drops. [[src|Toriumi 2020]] [[src|Reasoning]]'],
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'The exception: the tension nose',
                    blocks: [
                        { t: 'p', x: 'When an overgrown septum pushes the tip forward, bring the tip back **first**. A nose looks higher along the bridge once the tip is lower, so a dorsum judged too early is left too high. Johnson and Godin release and lower the caudal and dorsal septum, let the tip fall back 5 to 6 mm, regain 2 to 3 mm with a strut and tip graft, and only then judge the dorsum. They leave at least 15 mm of dorsal and caudal strut. [[src|Johnson 1995]]' },
                        { t: 'p', x: 'Do not start by shortening the lower lateral cartilages. In this nose they are often normal, and the septum is what is too large. [[src|Johnson 1995]]' },
                    ],
                },
                { t: 'h', x: 'What each step costs the tip' },
                { t: 'p', x: 'The open approach itself, a full transfixion incision, a cephalic trim, lowering the caudal septum, lowering the dorsum and narrowing the alar base all weaken tip support. [[src|Ghavami 2008]] Count how many of them your plan uses. The more there are, the firmer the base you must rebuild in chapter 6.' },
                { t: 'check', id: 'c1', q: 'Why measure the L-strut after hump reduction rather than before?', a: 'Lowering the dorsum removes the top of the dorsal limb. A strut marked before the reduction ends up narrower than you intended.' },
                { t: 'check', id: 'c2', q: 'In a tension nose, why is the final dorsal height judged after the tip has been brought back?', a: 'The bridge looks higher when the tip is lower. Judged too early, too much dorsum is left behind.' },
                { t: 'practice', refs: ['nasal-valve-repair:q32', 'nasal-valve-repair:q33'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['order'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['nasal-valve-repair/shape'] = window.__QUIZ_CHAPTER;
