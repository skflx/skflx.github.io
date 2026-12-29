/* =============================================================
   Neck: thyroid cartilage and submental fat (Dr. Yang)
   Quiz · Interactive learning · facial-feminization · chapter 5
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'neck',
    title: 'Neck: thyroid cartilage and submental fat (Dr. Yang)',
    kicker: '5 · Neck',
    review: 'draft',
    lede: 'Reduce the laryngeal prominence without detaching the vocal folds, and thin the fat under the chin without leaving its plane.',
    src: 'Yang · Adams 1999 · Meiteles 1992 · Nuyen 2023',
    tldr: [
        'The vocal folds attach to the inside of the thyroid cartilage in the midline, about halfway down.',
        'Find that level before you cut. The lowest cut stays at least 4 mm above it.',
        'Stay outside the inner perichondrium. Behind it are the pre-epiglottic fat and the airway.',
        'Submental liposuction stays superficial to platysma. The marginal mandibular branch is deep to it.',
    ],
    sections: [
        {
            id: 'nk-anatomy',
            n: '5.1',
            title: 'What sits behind the prominence',
            ref: ['Laryngology/Broyles\' ligament anchors the vocal ligament to thyroid cartilage'],
            blocks: [
                { t: 'p', x: 'Before you look: how far below the thyroid notch do the vocal folds attach?' },
                {
                    t: 'layers',
                    id: 'nk-larynx',
                    alt: 'Two schematic views of the larynx. Left, from the front: the thyroid cartilage below the hyoid, with a small diamond mark in the midline about halfway down and the oblique lines on each side. Right, a midline side section: the vocal ligament attaches behind the diamond mark, and the thyroepiglottic ligament just above it. Overlays show the cartilage to remove, the commissure level and a limit 4 mm above it.',
                    base: 'images/quiz/facial-feminization/larynx-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'cut', label: 'Cartilage to remove', src: 'images/quiz/facial-feminization/larynx-cut.svg' },
                        { id: 'limit', label: 'Commissure and limit', src: 'images/quiz/facial-feminization/larynx-limit.svg' },
                        { id: 'labels', label: 'Labels', src: 'images/quiz/facial-feminization/larynx-labels.svg' },
                    ],
                    cap: 'Point to the commissure and your lowest cut, then switch on the answers. Schematic. [[vet|The gap between the thyroepiglottic ligament and the vocal ligament is drawn by hand.]]',
                },
                { t: 'neighbors', id: 'nk-ac-nb', g: 'ant-commissure', label: 'Fill in what lies around the anterior commissure' },
                {
                    t: 'table',
                    head: ['Structure', 'Where it is', 'If you injure it'],
                    rows: [
                        ['**Anterior commissure**', 'Behind a small diamond-shaped mark in the midline. A pin through the mark entered at the commissure, just above or level with the true folds, in 24 of 24 cadavers. [[src|Adams 1999]]', 'The folds detach and go slack: hoarse, lower voice [[src|Nuyen 2023]]'],
                        ['**Thyroepiglottic ligament**', 'Holds the stalk of the epiglottis. It attaches above the commissure, so one team keeps the cut above both ligaments. [[src|Istranov 2026]] [[vet|No source read here gives the distance between them, so it is not known whether a 4 mm margin always clears this one.]]', 'The epiglottis loses its support [[src|Reasoning]]'],
                        ['**Pre-epiglottic fat**', 'Behind the thyrohyoid membrane and the notch', 'Bleeding, and you are one layer from the airway [[src|Reasoning]]'],
                        ['**Superior laryngeal nerve and artery**', 'Pierce the thyrohyoid membrane on each side. At risk along the upper border. [[src|Istranov 2026]]', 'Loss of sensation above the folds [[src|Reasoning]]'],
                        ['**Thyrohyoid muscles**', 'Attach to the oblique line', 'Dr. Yang sweeps them sideways and leaves them attached. [[src|Yang]]'],
                        ['**Anterior jugular veins**', 'In the superficial fascia over the strap muscles', 'Bleeding'],
                    ],
                },
                { t: 'p', x: '**A second way to find the level:** in 18 cadavers, a midline cut at the junction of the upper and middle thirds stayed above the commissure. [[src|Meiteles 1992]] So the folds sit lower than one third of the way down, which fits the mark at about halfway.' },
                { t: 'p', x: '[[vet|There is no inner perichondrium where the vocal ligament attaches, so nothing protects the attachment if you cut through the cartilage there.]] This is from the Wiki note linked below, not from a paper read for this guide.' },
                { t: 'check', id: 'c1', q: 'What does the diamond-shaped mark on the front of the thyroid cartilage show you?', a: 'The level of the anterior commissure, where the vocal folds attach on the inside.' },
                { t: 'check', id: 'c2', q: 'From top to bottom in the midline, what attaches to the inside of the thyroid cartilage?', a: 'The thyroepiglottic ligament, then the vocal ligaments at the anterior commissure.' },
                { t: 'practice', refs: ['facial-feminization:q36', 'facial-feminization:q37'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['nk-anatomy'] }],
        },
        {
            id: 'nk-shave',
            n: '5.2',
            title: 'Laryngochondroplasty',
            blocks: [
                { t: 'p', x: 'Also called chondrolaryngoplasty or tracheal shave. The trachea is not touched.' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Flex the neck and mark** a 3 cm incision in a crease under the chin. Infiltrate. [[src|Yang]] [[vet|Her note calls this the “mental crease”. That name usually means the fold between lip and chin, so confirm the site.]]' },
                        { n: '2', x: '**Divide platysma** and raise short flaps under it, down to the cricoid. [[src|Yang]]' },
                        { n: '3', x: '**Open the superficial layer of the deep cervical fascia** and part the sternohyoids from hyoid to cricoid. [[src|Yang]] At risk: anterior jugular veins.' },
                        { n: '4', x: '**Clear the front of the thyroid cartilage** and its notch. Raise the outer perichondrium in the midline. Stay in front of the oblique lines. [[src|Yang]] At risk: thyrohyoid attachments.' },
                        { n: '5', x: '**Find the diamond mark. Measure 4 mm up. That is the lowest cut.** Carry the line up and out to about 1.5 cm from the midline on each side. [[src|Yang]] At risk: anterior commissure.' },
                        { n: '6', x: '**Free the inner surface** from the top edge, about 5 mm down, and keep the inner perichondrium whole. [[src|Yang]] At risk: airway, thyrohyoid membrane.' },
                        { n: '7', x: '**Remove the upper border and the midline ridge** with a 15 blade. Leave the soft tissue behind it alone. [[src|Yang]]' },
                        { n: '8', x: '**Lay the skin down and look.** Then thin the outer surface of the ridge with a rasp and a 15 blade for 1 to 3 mm below the cut, to smooth the step. Do not cut lower. [[src|Yang]]' },
                        { n: '9', x: '**Fill the wound with saline and give a Valsalva.** Bubbles mean the airway is open. [[src|Yang]]' },
                        { n: '10', x: '**Close:** perichondrium, then strap muscles with 3-0 Vicryl, open at the bottom so blood can drain. Platysma, then a removable 6-0 Prolene in the skin. [[src|Yang]]' },
                    ],
                },
                {
                    t: 'call', k: 'hook', label: 'Surgeons differ: landmark alone, or a needle and a scope?',
                    blocks: [
                        { t: 'p', x: 'Dr. Yang uses the diamond mark. [[src|Yang]] Another way is to pass a needle through the cartilage and watch from inside with a flexible scope. The cadaver study checked the mark in this way. [[src|Adams 1999]]' },
                        { t: 'p', x: '**Shared goal:** know the level of the folds before the first cut. If you cannot find the mark, or the cartilage is calcified or was cut before, use the needle. [[src|Reasoning]]' },
                    ],
                },
                {
                    t: 'table',
                    head: ['If this happens', 'First move'],
                    rows: [
                        ['**Bubbles on Valsalva**', '[[vet|Find and repair the hole, leave a drain, and do not close the neck airtight.]] [[src|Reasoning]]'],
                        ['**Swelling and a tight neck that evening**', '[[vet|Treat as a hematoma that threatens the airway: open the wound at the bedside, then go back to the operating room.]] [[src|Reasoning]]'],
                        ['**Hoarse, lower voice that does not recover**', 'Suspect a detached commissure. Refer for stroboscopy. It has been repaired by open resuspension. [[src|Nuyen 2023]]'],
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'How often does the voice change?',
                    blocks: [{ t: 'p', x: 'In one report, 27 of 94 patients with an earlier shave (29%) had lasting voice problems. [[src|Nuyen 2023]] That is not the risk for your patient: these patients had the shave elsewhere and then came to a voice clinic, so people with problems are over-represented. In a series of 30 patients, 23% had a weak voice that recovered within 3 weeks, but nobody measured voice or looked at the folds. [[src|Istranov 2026]] Warn every patient, and quote no exact figure.' }],
                },
                { t: 'check', id: 'c1', q: 'The ridge still shows after the planned cut. What do you do, and what do you not do?', a: 'Thin the outer surface with a rasp. Do not move the cut lower toward the commissure.' },
                { t: 'check', id: 'c2', q: 'Why is the lower end of the strap closure left open?', a: 'Blood can escape under the skin instead of building up around the larynx.' },
                { t: 'practice', refs: ['facial-feminization:q38', 'facial-feminization:q39'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['nk-shave'] }],
        },
        {
            id: 'nk-lipo',
            n: '5.3',
            title: 'Submental liposuction',
            blocks: [
                { t: 'p', x: 'The layers under the chin, from outside in: skin, **fat (you work here)**, platysma, then the deeper fat and the marginal mandibular branch.' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Mark** the jaw border and the junction of chin and neck. Infiltrate 60 mL of tumescent fluid. [[src|Yang]]' },
                        { n: '2', x: '**Make three small cuts:** one under the chin and one below each ear. [[src|Yang]]' },
                        { n: '3', x: '**Find the fat under the skin** with iris scissors before the cannula goes in. [[src|Yang]] At risk: starting in the wrong plane.' },
                        { n: '4', x: '**Make the tunnels first, without suction.** Then suction in a fan from all three cuts, so the passes cross. [[src|Yang]]' },
                        { n: '5', x: '**Stay superficial to platysma.** [[src|Yang]] Keep the cannula opening away from the skin, and leave an even layer of fat on it. [[src|Reasoning]] At risk: marginal branch if deep, dents if too shallow.' },
                        { n: '6', x: '**Close** with 6-0 plain gut. [[src|Yang]]' },
                    ],
                },
                { t: 'p', x: '**Where to slow down:** over the jaw border in front of the facial artery. There the nerve is within the platysma and SMAS layer, so it is closer to the surface than it is behind the artery. [[src|Vrapciu 2026]]' },
                { t: 'check', id: 'c1', q: 'One side of the lower lip does not pull down the day after liposuction. Which nerve, and which plane was entered?', a: 'The marginal mandibular branch. The cannula went into or deep to platysma.' },
                { t: 'check', id: 'c2', q: 'Why use three openings instead of one?', a: 'Passes that cross from different directions leave a smoother surface than passes that all run the same way.' },
                { t: 'practice', refs: ['facial-feminization:q40'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['nk-lipo'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['facial-feminization/neck'] = window.__QUIZ_CHAPTER;
