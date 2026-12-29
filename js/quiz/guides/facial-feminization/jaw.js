/* =============================================================
   Jaw angle and chin (Dr. Yang)
   Quiz · Interactive learning · facial-feminization · chapter 4
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'jaw',
    title: 'Jaw angle and chin (Dr. Yang)',
    kicker: '4 · Jaw angle and chin',
    review: 'draft',
    lede: 'Reduce the jaw angle through the mouth, then shape the chin. Chapter 2 covers how to choose the chin operation. This chapter adds the angle, the muscles behind the chin, and Dr. Yang’s steps.',
    src: 'Yang · AO ch. 2, 7 · Vrapciu 2026 · Hwang 2004',
    tldr: [
        'At the angle: masseter outside, medial pterygoid inside, the nerve canal above, the marginal mandibular branch below.',
        'Stay under the periosteum. The facial artery and the marginal branch are outside it.',
        'Behind the chin, from top to bottom: genioglossus, geniohyoid, mylohyoid, anterior digastric.',
        'If you remove the lower border, sew the muscles you detached back to bone.',
    ],
    sections: [
        {
            id: 'jw-anatomy',
            n: '4.1',
            title: 'What surrounds the angle and the chin',
            ref: ['FPRS/The marginal mandibular nerve courses deep to platysma over the facial vessels'],
            blocks: [
                { t: 'p', x: 'Before you look: what lies outside, inside, above and below the jaw angle?' },
                {
                    t: 'figure',
                    src: 'images/quiz/facial-feminization/jaw-angle.webp',
                    alt: 'Side view of the left mandible. The masseter covers the ramus and angle. The nerve canal runs down and forward to the mental foramen. The facial artery crosses the lower border at the front edge of the masseter. The marginal mandibular branch dips below the border behind the artery and lies above it in front. A curved line marks the bone removed at the angle.',
                    label: 'The angle from outside',
                    cap: 'Schematic on a real mandible model. [[vet|The nerves, artery, masseter outline and cut are drawn by hand.]] Bone: BodyParts3D, © The Database Center for Life Science, CC BY 4.0, modified.',
                },
                { t: 'neighbors', id: 'jw-angle-nb', g: 'gonial-angle', label: 'Fill in what lies around the jaw angle' },
                {
                    t: 'table',
                    head: ['Structure', 'Where it is', 'How it is injured'],
                    rows: [
                        ['**Marginal mandibular branch**', 'Deep to platysma, usually superficial to the facial vessels. Behind the artery it can drop below the border. In front of the artery it is almost always above it. [[src|Vrapciu 2026]]', 'Leaving the subperiosteal plane, a slipped saw, or liposuction deep to platysma [[src|Reasoning]]'],
                        ['**Facial artery**', 'Crosses the border at the front edge of the masseter. Its premasseteric branch starts about 11 mm above the border. [[src|Vrapciu 2026]]', 'A saw or rasp that runs past the bone [[src|Reasoning]]'],
                        ['**Inferior alveolar nerve**', 'In the canal. At the angle, its floor was 21.6 ± 4.1 mm above the lower border in 7 cadavers. [[src|Hwang 2004]]', 'Angle cut too high'],
                        ['**Mental nerve**', 'Leaves the foramen in the premolar region [[src|AO ch. 2]]', 'Cutting or pulling the mucosa between the two incisions'],
                        ['**Long buccal nerve**', 'Crosses the front of the ramus above the angle [[src|AO ch. 2]]', 'Back end of the mouth incision carried too high'],
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'How often is the marginal branch below the border?',
                    blocks: [
                        { t: 'p', x: 'Reported in 19% to 39% of sides behind the facial artery. [[src|Vrapciu 2026]] A meta-analysis of 1861 sides found at least one branch below the border in 39% (95% CI 30 to 50). [[src|Marcuzzo 2020]] Neck extension lowers it further. [[src|Vrapciu 2026]] Do not rely on a fixed 2 cm distance.' },
                    ],
                },
                { t: 'h', x: 'Behind the chin' },
                {
                    t: 'layers',
                    id: 'jw-muscles',
                    alt: 'Side section through the chin, front to the left. Mentalis is in front of the bone. Behind it, from top to bottom: genioglossus, geniohyoid, mylohyoid and the anterior digastric, which attaches to the lower border. An overlay marks the lower border removed.',
                    base: 'images/quiz/facial-feminization/chin-muscles-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'cut', label: 'Lower border removed', src: 'images/quiz/facial-feminization/chin-muscles-cut.svg' },
                        { id: 'labels', label: 'Labels', src: 'images/quiz/facial-feminization/chin-muscles-labels.svg' },
                    ],
                    cap: 'Name the muscles first, then switch on the labels. Schematic, just beside the midline. [[vet|Muscle shapes and attachments are drawn by hand.]]',
                },
                { t: 'neighbors', id: 'jw-genio-nb', g: 'geniohyoid', label: 'Fill in what lies around the geniohyoid' },
                { t: 'p', x: 'The genioglossus attaches to the upper part of the genial tubercle and the geniohyoid to the lower part, in all 18 cadavers of one study. [[src|Punjabi 2024]] The mylohyoid attaches along its ridge on the inner surface. [[src|AO ch. 2]] The anterior digastric is lowest, so a lower-border cut detaches it first. [[src|Reasoning]]' },
                { t: 'check', id: 'c1', q: 'Behind the facial artery, which layer keeps you safe from the marginal mandibular branch during an angle reduction through the mouth?', a: 'The periosteum. The nerve lies outside it, deep to platysma.' },
                { t: 'check', id: 'c2', q: 'You remove the lower border of the chin. Which muscle loses its attachment first, and which ones follow if the cut is higher?', a: 'The anterior digastric first. A higher cut can also detach the mylohyoid and geniohyoid.' },
                { t: 'practice', refs: ['facial-feminization:q31', 'facial-feminization:q32'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['jw-anatomy'] }],
        },
        {
            id: 'jw-angle',
            n: '4.2',
            title: 'The jaw angle',
            blocks: [
                { t: 'p', x: 'Two different problems. If the angle **flares outward**, thin its outer surface. If the angle is **too low or too square**, remove the corner. [[src|Yang]]' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Infiltrate,** then cut the mucosa in the gingivobuccal sulcus on each side with a 15 blade. [[src|Yang]] Leave enough tissue on the gum side to sew to. [[src|Reasoning]] At risk: long buccal and mental nerves.' },
                        { n: '2', x: '**Go under the periosteum** to the angle with a no. 9 elevator. Release the masseter from the angle with cautery. [[src|Yang]] At risk: facial artery and marginal branch, if you leave the bone.' },
                        { n: '3', x: '**Join this pocket to the chin pocket** along the lower border. [[src|Yang]] Pass below the mental nerve. [[src|Reasoning]]' },
                        { n: '4', x: '**Thin the flare** with a piezo rasp. [[src|Yang]]' },
                        { n: '5', x: '**Cut off the corner** with an angled piezo saw. Smooth the back edge with a reciprocating rasp. [[src|Yang]] At risk: the nerve canal above the cut.' },
                        { n: '6', x: '**Stop the bleeding** with Floseal. Repeat on the other side and compare the two. [[src|Yang]]' },
                        { n: '7', x: '**Close** muscle and mucosa with 3-0 Vicryl. [[src|Yang]]' },
                    ],
                },
                { t: 'p', x: '**How high can the cut go?** One cadaver study advised no more than 17.5 mm above the border, measured on a line from the angle to the point where the front of the ramus meets the tooth-bearing ridge. [[src|Hwang 2004]] It used 7 cadavers, and the canal varied by about 4 mm. Trace this patient’s canal on CT instead of using that number alone.' },
                { t: 'p', x: '**Complications:** 5.9% in 528 patients who had the angle cut and the outer bone thinned through the mouth. No massive bleeding, permanent facial nerve injury or fracture below the condyle. The rate varied from 3.5% to 11.1% between surgeons. [[src|Chen 2018]] The review was retrospective, and the cases it lists (hematoma, swelling, infection, sagging) add up to only about 2%, so the 5.9% is not fully explained.' },
                {
                    t: 'call', k: 'trap', label: 'Fast bleeding at the angle',
                    blocks: [{ t: 'p', x: '[[vet|Pack it and press from outside first. Do not cauterize blindly: the marginal branch crosses the facial vessels here.]] If packing fails, the vessel may need control through the neck. [[src|Reasoning]]' }],
                },
                { t: 'check', id: 'c1', q: 'A patient has a wide lower face, but the angle is not low on the side view. Rasp or cut?', a: 'Rasp the outer surface. Removing the corner changes the side view and does little for width.' },
                { t: 'check', id: 'c2', q: 'Which two tissues do you have to clear from the angle before you cut it?', a: 'Periosteum and the masseter attachment.' },
                { t: 'practice', refs: ['facial-feminization:q33', 'facial-feminization:q34'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['jw-angle'] }],
        },
        {
            id: 'jw-chin',
            n: '4.3',
            title: 'The chin: four versions',
            blocks: [
                { t: 'p', x: 'Dr. Yang has four versions. Choose with chapter 2, section 2.1.' },
                {
                    t: 'table', wide: true,
                    head: ['Version (all from Dr. Yang’s note)', 'What is done', 'Fixation', 'Muscles'],
                    rows: [
                        ['**Three-piece, with guides**', 'Printed guides held by 6 mm screws. Cut with the piezo, remove the middle piece, slide the sides to the midline. [[src|Yang]]', 'Plate the upper holes first, then pull the pieces into the predrilled lower holes', 'Mylohyoid with 4-0 Maxon'],
                        ['**Side ostectomy, freehand**', 'Mark and remove bone on both sides. Smooth with a reciprocating rasp. [[src|Yang]]', 'None', 'Release what is attached to the removed bone'],
                        ['**Lower-border ostectomy, with guides**', 'Guides with four 6 mm screws. Cut, then rasp. [[src|Yang]]', 'None', 'Two 3-0 Maxon through drill holes for the **anterior digastric and geniohyoid**. Four 4-0 Maxon for the **mylohyoid**.'],
                        ['**Under the chin**', '3.5 cm skin incision, down to periosteum. Expose the border to about the first premolar. Reduce width with a 4 mm burr, then rasp. [[src|Yang]]', 'None', 'Release the mylohyoid cautiously. Maxon through drill holes.'],
                    ],
                },
                { t: 'h', x: 'Steps shared by the versions done through the mouth' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Cut the mucosa** from incisor to incisor and leave a cuff on the gum side. Divide the mentalis and leave a cuff on the bone. [[src|Yang]]' },
                        { n: '2', x: '**Expose the lower chin and jaw border** to the middle of the body. [[src|Yang]] AO keeps the periosteum attached at the front lower border, to hold the soft-tissue shape. [[src|AO ch. 7]]' },
                        { n: '3', x: '**Dissect the mental nerve at its foramen.** Leave a bridge of mucosa over it, between the chin and side incisions. [[src|Yang]]' },
                        { n: '4', x: '**Do the bone work** from the table above.' },
                        { n: '5', x: '**Sew the detached muscles to bone,** then the mentalis with 3-0 Vicryl, then the gum with running 4-0 Vicryl. [[src|Yang]]' },
                    ],
                },
                {
                    t: 'call', k: 'hook', label: 'Surgeons differ: keep the lower border attached, or release and resuspend?',
                    blocks: [
                        { t: 'p', x: 'AO keeps the front lower attachment. [[src|AO ch. 7]] Dr. Yang releases muscle where bone is removed and sews it back through drill holes. [[src|Yang]] AO describes moving the chin, not removing its lower border, so both can be right. [[src|Reasoning]]' },
                        { t: 'p', x: '**Shared goal:** the soft tissue under the chin ends up attached to bone.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why does the lower-border version need more muscle sutures than the freehand side version?', a: 'It removes the bone in the middle, where the digastric and geniohyoid attach. The side version leaves the middle in place.' },
                { t: 'check', id: 'c2', q: 'Why plate the upper holes first in the three-piece version?', a: 'The mandible above does not move. Once the plate is fixed to it, the predrilled lower holes show where each piece belongs.' },
                { t: 'practice', refs: ['facial-feminization:q35'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['jw-chin', 'ch-plan', 'ch-steps'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['facial-feminization/jaw'] = window.__QUIZ_CHAPTER;
