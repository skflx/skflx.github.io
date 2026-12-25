/* =============================================================
   Why operate
   Quiz · Interactive learning · spa-ligation · chapter 1
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'why',
    title: 'Why operate',
    kicker: '1 · Why operate',
    review: 'draft',
    lede: 'Three questions before you book the room: where is it bleeding, is ligation the right tool, and how many vessels will you have to find?',
    src: 'Man 2019 · McClurg 2014 · Kosugi 2018 · Tunkel 2020',
    tldr: [
        '"Posterior" often means only that nobody saw the source. Look before you decongest.',
        'The S-point is high on the septum, fed by the anterior ethmoid artery. Ligating the sphenopalatine artery misses it.',
        'Ligation is for bleeding that packing or cautery did not control.',
        'Embolization is an alternative with one extra risk: material that goes the wrong way.',
        'Plan for several branches. A single trunk at the foramen is not a single target in the nose.',
    ],
    sections: [
        {
            id: 'find-bleeder',
            n: '1.1',
            title: 'Find the bleeder first',
            ref: [
                'Sinus/Posterior epistaxis from sphenopalatine artery arborization requires endoscopic ligation or embolization',
                'Sinus/Kiesselbach plexus anterior epistaxis is managed with cautery and anterior nasal packing',
            ],
            blocks: [
                { t: 'p', x: '**Predict first.** On the blank septum, point to three places a nose bleeds from. Name the artery behind each. Then switch on the answers.' },
                {
                    t: 'layers',
                    id: 'septum-map',
                    alt: 'Left side of the nasal septum, nostril on the left and sphenoid on the right. Switches add the sphenopalatine supply, the ethmoid supply, the common bleeding sites and labels.',
                    base: 'images/quiz/spa-ligation/septum-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'sites', label: 'Bleeding sites', src: 'images/quiz/spa-ligation/septum-sites.svg' },
                        { id: 'spa', label: 'Sphenopalatine supply', src: 'images/quiz/spa-ligation/septum-spa.svg' },
                        { id: 'ethmoid', label: 'Ethmoid supply', src: 'images/quiz/spa-ligation/septum-ethmoid.svg' },
                        { id: 'labels', label: 'Labels', src: 'images/quiz/spa-ligation/septum-labels.svg' },
                    ],
                    cap: 'Schematic. Red comes from the external carotid artery, blue from the internal carotid.',
                },
                { t: 'h', x: 'The S-point: the one that fools you' },
                { t: 'p', x: 'It is a small arterial stalk on the **upper septum**, level with the front attachment (axilla) of the middle turbinate and just behind the septal body. It is a branch of the **anterior ethmoid artery**. It pulses toward the side wall and the blood runs back, so it looks posterior. [[src|Kosugi 2018]]' },
                { t: 'p', x: 'In nine patients, cautery of that one point stopped the bleeding, with none back at a mean of 10 months. One of them had already had the sphenopalatine **and** anterior ethmoid arteries cauterized on that side, and had bled again. [[src|Kosugi 2018]] It can sometimes be treated under local anesthetic. [[src|Vovolinis 2025]]' },
                { t: 'h', x: 'How to look' },
                { t: 'ul', items: [
                    '**Before decongestant.** Shrinking the nose can hide the stalk. [[src|Kosugi 2018]]',
                    '**At a normal blood pressure.** A low pressure hides it too. [[src|Kosugi 2018]]',
                    '**In a fixed order**, both sides, including high on the septum. A bulky septal body may need pressing aside. [[src|Kosugi 2018]] [[src|Loures 2020]]',
                    '**If you find it, cauterize it.** [[src|Kosugi 2018]]',
                ] },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Which vessel is it usually?** Older teaching says the sphenopalatine artery. When 53 noses were examined in a fixed order, a site was found in about 70%, and the S-point was the commonest single one. [[src|Loures 2020]] A later series of 113 patients blamed the sphenopalatine artery in 54% and the anterior ethmoid in 24%. [[src|Vovolinis 2025]]' },
                        { t: 'p', x: '**What this guide teaches:** both groups were hospital patients with severe bleeds, and one was counted looking back through charts. Neither number is your pretest probability. Look high and look back, every time.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why can an S-point bleed look like a posterior bleed?', a: 'It sits high on the septum and the blood runs backward, so you see blood at the back and no source in front.' },
                { t: 'check', id: 'c2', q: 'Which two things in a routine set-up can hide it?', a: 'Decongestant and a low blood pressure. Look before both.' },
                { t: 'practice', refs: ['spa-ligation:q1', 'spa-ligation:q2'] },
            ],
            drill: [{ m: 'spa-ligation', c: ['find-bleeder'] }],
        },
        {
            id: 'who-operates',
            n: '1.2',
            title: 'Ligate, embolize or neither',
            ref: [
                'Sinus/Hereditary hemorrhagic telangiectasia manifests with mucosal AVMs and recurrent epistaxis',
                'Sinus/Posterior epistaxis from sphenopalatine artery arborization requires endoscopic ligation or embolization',
            ],
            blocks: [
                { t: 'p', x: 'The usual reason is **bleeding despite front and back packing, or soon after the pack comes out**. [[src|Man 2019]] The guideline asks you to assess any patient whose bleeding is not controlled by packing or cautery for **either** ligation or embolization. It does not rank them. [[src|Tunkel 2020]]' },
                {
                    t: 'table', wide: true,
                    head: ['', 'Ligation', 'Embolization'],
                    rows: [
                        ['Works by', 'Sealing the vessel at the foramen, under direct view', 'Blocking the internal maxillary branches from inside'],
                        ['Success in reviews', '73 to 100% [[src|Swords 2017]]', '75 to 92% [[src|Swords 2017]]'],
                        ['Head to head, not randomized', '75% at one year [[src|de Bonnecaze 2018]]', '75% at one year [[src|de Bonnecaze 2018]]'],
                        ['Special risk', 'General anesthetic; numb palate; dry eye', 'Stroke in 1.1 to 1.5% [[src|Swords 2017]], and blindness in case reports [[src|Zhou 2026]]'],
                        ['Cannot reach', 'The ethmoid arteries, unless you add a second approach', 'The ethmoid arteries, at all: they come off the ophthalmic artery [[src|McClurg 2014]]'],
                        ['Think twice if', 'Too unwell for an anesthetic', 'Severe carotid disease, or the external carotid or maxillary artery is already tied [[src|McClurg 2014]]'],
                    ],
                },
                { t: 'h', x: 'Patients who need a different plan' },
                { t: 'ul', items: [
                    '**Young male, one blocked side.** Image first. An angiofibroma lives at this foramen. [[src|McClurg 2014]]',
                    '**Numb cheek, double vision or a mass.** Work up for a tumor before you operate. [[src|Man 2019]]',
                    '**Trauma or recent surgery, then sudden heavy bleeding when the pack moves.** Think pseudoaneurysm: angiography and embolization. [[src|McClurg 2014]]',
                    '**Hereditary hemorrhagic telangiectasia.** The abnormal vessels are everywhere, so tying one feeder is unlikely to last. [[src|Man 2019]] It has its own guideline. [[src|Faughnan 2020]]',
                ] },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Anticoagulated patients.** The atlas says this operation is not meant for them, and prefers limited cautery with resorbable packing. [[src|Man 2019]] In one series 16 of 28 patients took blood thinners, with no link to failure, but the series is far too small to rule one out. [[src|Pop 2023]] In 292 patients, anticoagulation tripled the odds of bleeding on (odds ratio 3.2). [[src|Alani 2026]]' },
                        { t: 'p', x: '**What this guide teaches:** local measures and resorbable packing first, and before reversal unless life is at risk. [[src|Tunkel 2020]] If that fails, a blood thinner does not forbid surgery. It raises the chance of a second bleed, so say so in the consent.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why is the anterior ethmoid artery never embolized?', a: 'It comes from the ophthalmic artery. Material sent there can block the retina.' },
                { t: 'check', id: 'c2', q: 'The radiologist offers embolization tonight, and you can operate in the morning. What single patient factor would push you most toward the operating room?', a: 'Severe carotid disease: it raises the risk of the catheter route. The reverse factor is a patient who cannot have a general anesthetic.' },
                { t: 'practice', refs: ['spa-ligation:q3', 'spa-ligation:q4', 'spa-ligation:q5', 'spa-ligation:q6'] },
            ],
            drill: [{ m: 'spa-ligation', c: ['who-operates'] }],
        },
        {
            id: 'anatomy',
            n: '1.3',
            title: 'One artery, many branches',
            ref: [
                'Sinus/The crista ethmoidalis guides endoscopic sphenopalatine artery ligation',
                'Sinus/The 24-12-6 rule governs anterior and posterior ethmoidal artery surgical localization',
            ],
            blocks: [
                { t: 'p', x: '**Say the path aloud:** external carotid, internal maxillary, through the pterygopalatine fossa, out of the **sphenopalatine foramen**, into the nose behind the middle turbinate.' },
                {
                    t: 'layers',
                    id: 'wall-map',
                    alt: 'Right lateral nasal wall seen from the midline, nostril on the left. Switches add the arteries, the foramen with its crest, and labels.',
                    base: 'images/quiz/spa-ligation/wall-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'foramen', label: 'Foramen and crest', src: 'images/quiz/spa-ligation/wall-foramen.svg' },
                        { id: 'arteries', label: 'Arteries', src: 'images/quiz/spa-ligation/wall-arteries.svg' },
                        { id: 'labels', label: 'Labels', src: 'images/quiz/spa-ligation/wall-labels.svg' },
                    ],
                    cap: 'Schematic. The foramen is drawn larger than life.',
                },
                { t: 'h', x: 'The crest points to the hole' },
                { t: 'p', x: 'The **crista ethmoidalis** is a small ridge on the palatine bone. In 22 cadaver sides it was always there, and in 21 the foramen was directly behind it. [[src|Bolger 1999]] In 122 sides the crest was present in every one, and in front of the foramen in 98%. [[src|Pádua 2008]]' },
                { t: 'h', x: 'Two families of branches' },
                { t: 'kv', rows: [
                    ['Lateral nasal', 'Runs forward and down to the turbinates and side wall.'],
                    ['Posterior septal', 'Runs up and back, over the face of the sphenoid **below its ostium**, then forward along the septum. [[src|Man 2019]]'],
                ] },
                { t: 'p', x: 'Count them from memory: medial to the crest, **97% of sides had two or more branches, 67% three or more, 35% four or more**, and one had ten. [[src|Simmen 2006]]' },
                { t: 'h', x: 'A second door' },
                { t: 'p', x: 'An accessory foramen was found in about 10% of 122 sides [[src|Pádua 2008]] and in 3 of 16 sides in a smaller study, always in the middle meatus. In that study the main foramen reached below the crest in 12 of the 16. [[src|Alherabi 2014]] So the dissection has to continue **below** the crest.' },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**How often is it a single trunk?** 67% of sides [[src|Pádua 2008]], 61% [[src|Gras-Cabrerizo 2014]], or never, with a cluster above and a cluster below the crest [[src|Eördögh 2018]].' },
                        { t: 'p', x: '**What this guide teaches:** they counted at different places. One trunk *in* the foramen is several vessels a few millimeters later. Operate as if there are always more.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'You feel a small ridge at the back of the middle turbinate. Which way do you dissect to reach the foramen?', a: 'Backward. The foramen is just behind the crest.' },
                { t: 'check', id: 'c2', q: 'Where does the posterior septal artery cross, and why does a sinus surgeon care?', a: 'Across the front of the sphenoid, below its ostium. Opening the sphenoid downward can cut it.' },
                { t: 'practice', refs: ['spa-ligation:q7', 'spa-ligation:q8', 'spa-ligation:q9'] },
            ],
            drill: [{ m: 'spa-ligation', c: ['anatomy'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['spa-ligation/why'] = window.__QUIZ_CHAPTER;
