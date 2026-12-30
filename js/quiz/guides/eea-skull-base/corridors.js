/* =============================================================
   Extended corridors
   Quiz · Interactive learning · eea-skull-base · chapter 4
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'corridors',
    title: 'Extended corridors',
    kicker: '4 · Extended corridors',
    review: 'draft',
    lede: 'Each of these starts with the same open sphenoid. What changes is the bone you add, the landmark that limits you, and the size of the leak.',
    src: 'Atlas ch. 25, 27, 29, 30 · Mohyeldin 2020 · Geltzeiler 2020 · Illing 2014',
    tldr: [
        'Planum and tuberculum: drill from back to front, stop laterally at the medial opticocarotid recesses and optic canals.',
        'Pterygoid: maxillary sinus, sphenopalatine artery, fossa fat, two nerves, then the recess.',
        'Clivus: keep between the vertical carotids. Open the dura low and in the midline.',
        'Cribriform: orbit to orbit, with both ethmoid arteries sealed first.',
        'All but a contained pterygoid repair should be planned as a high-flow leak.',
    ],
    sections: [
        {
            id: 'planum',
            n: '4.1',
            title: 'Up and forward: tuberculum and planum',
            ref: [
                'Sinus/Transplanum and transtuberculum EEA corridors expose suprasellar craniopharyngiomas',
                'Sinus/Endoscopic transplanum and transtuberculum approaches expose suprasellar lesions by decompressing the optic chiasm and preserving the superior hypophyseal arteries',
            ],
            blocks: [
                { t: 'p', x: '**Add to the sphenoid opening:** both ethmoid cavities cleared, the back of the septum out, and a middle turbinate or maxillary opening if instruments still collide. [[src|Atlas ch. 29]]' },
                {
                    t: 'layers',
                    id: 'planum-window',
                    alt: 'Back wall of the sphenoid with the bone windows, carotid arteries, optic nerves and labels as switches.',
                    base: 'images/quiz/eea-skull-base/wall-blank.webp',
                    mode: 'toggle',
                    layers: [
                        { id: 'carotid', label: 'Carotid behind', src: 'images/quiz/eea-skull-base/wall-carotid.svg' },
                        { id: 'nerves', label: 'Nerves behind', src: 'images/quiz/eea-skull-base/wall-nerves.svg' },
                        { id: 'windows', label: 'Bone windows', src: 'images/quiz/eea-skull-base/wall-windows.svg' },
                        { id: 'labels', label: 'Labels', src: 'images/quiz/eea-skull-base/wall-labels.svg' },
                    ],
                    cap: 'Schematic, surgeon’s view. The upper window narrows toward the tuberculum, where the optic canals converge.',
                },
                {
                    t: 'sequence',
                    id: 's1',
                    q: 'Put the bone and dura work in order.',
                    items: [
                        'Drill in the midline at the back, with irrigation',
                        'Work outward over both optic nerves',
                        'Join the two sides in front, just ahead of the tumor',
                        'Lift the thinned bone off the dura',
                        'Stop the bleeding, then open the dura',
                    ],
                },
                { t: 'ul', items: [
                    '**Why back to front:** blood runs away from the place you are drilling. [[src|Atlas ch. 29]]',
                    '**Why all bone first:** once the dura is open you want no drill near it. [[src|Atlas ch. 29]] For a meningioma, removing the thick bone also cuts off much of its blood supply. [[src|Atlas ch. 29]]',
                    '**Why a little ahead of the tumor:** you see normal brain before you see tumor, so the plane is easier to find. [[src|Atlas ch. 29]]',
                    '**Irrigate constantly over the optic canals.** Drill heat can injure the nerve. [[src|Reasoning]]',
                ] },
                { t: 'h', x: 'What must survive' },
                { t: 'p', x: 'The stalk, the optic nerves and chiasm, and the **superior hypophyseal arteries**. [[src|Atlas ch. 29]] If tumor passes above the chiasm, a small branch of the anterior communicating artery, the **subcallosal artery**, is at risk too. [[src|Mohyeldin 2020]]' },
                { t: 'p', x: '**Expect a high-flow leak.** One team’s closure after a 3 cm tuberculum meningioma: dural substitute inside, fascia lata, nasoseptal flap, and a lumbar drain for three days. [[src|Mohyeldin 2020]]' },
                { t: 'check', id: 'c1', q: 'What limits you laterally at the tuberculum, and what limits you further forward on the planum?', a: 'At the tuberculum, the medial opticocarotid recesses and optic canals. Further forward, the orbits.' },
                { t: 'check', id: 'c2', q: 'Which small arteries under the chiasm must be kept, and where do they come from?', a: 'The superior hypophyseal arteries, from the internal carotid arteries.' },
                { t: 'practice', refs: ['eea-skull-base:q36', 'eea-skull-base:q37'] },
            ],
            drill: [{ m: 'eea-skull-base', c: ['planum'] }],
        },
        {
            id: 'transpterygoid',
            n: '4.2',
            title: 'Sideways: through the pterygoid base',
            ref: [
                'Sinus/Transpterygoid EEA exposes juvenile nasopharyngeal angiofibromas and lateral sphenoid defects',
                'Sinus/Endoscopic transpterygoid repair of lateral sphenoid recess encephaloceles accesses Sternberg\'s canal by drilling the pterygoid base lateral to the vidian nerve',
                'Sinus/Sternberg\'s canal in the lateral sphenoid recess acts as a conduit for spontaneous CSF leaks',
                'Sinus/Spontaneous CSF leaks are strongly associated with idiopathic intracranial hypertension and elevated BMI',
            ],
            blocks: [
                { t: 'p', x: '**Why the ordinary opening is not enough:** instruments through the sphenoid opening point straight back. A defect lateral to V2 is around a corner. Removing the bone in front of the recess straightens the line. [[src|Reasoning]]' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Flap first** if you plan one, stored in the nasopharynx. [[src|Atlas ch. 27]]' },
                        { n: '2', x: '**Open the sinuses on that side:** uncinate, wide maxillary opening, front and back ethmoid cells, sphenoid to the skull base, floor and orbital apex. [[src|Atlas ch. 27]]' },
                        { n: '3', x: '**Lift and save the lining** of the back wall of the maxillary sinus. It covers the fossa again at the end. [[src|Atlas ch. 27]]' },
                        { n: '4', x: '**Punch from the sphenopalatine foramen** and take the back wall of the maxillary sinus away. You now see the sphenopalatine artery and the ganglion. [[src|Atlas ch. 27]]' },
                        { n: '5', x: '**Open the periosteum** and shrink the fat with bipolar. Clip the maxillary artery or its branches if they are in the way. [[src|Atlas ch. 27]] [[src|Atlas ch. 24]]' },
                        { n: '6', x: '**Find V2 at the foramen rotundum and the vidian nerve at its canal** before entering the recess. [[src|Atlas ch. 27]]' },
                        { n: '7', x: '**Enter the recess between them.** Thin bone over air looks blue. Crack it with a curette, or drill it, then widen up and outward. [[src|Atlas ch. 27]]' },
                        { n: '8', x: '**Repair:** shrink the encephalocele to the level of the bone, strip the lining around it, then graft in layers. [[src|Atlas ch. 27]]' },
                    ],
                    cap: 'For a leak or encephalocele in the lateral recess. The tissue bridge that carries the vidian and infraorbital nerves is left whole.',
                },
                {
                    t: 'layers',
                    id: 'pterygoid-window',
                    alt: 'Right pterygoid base from in front with the bone to drill, the nerves and labels as switches.',
                    base: 'images/quiz/eea-skull-base/pterygoid-blank.webp',
                    mode: 'toggle',
                    layers: [
                        { id: 'nerves', label: 'Nerves', src: 'images/quiz/eea-skull-base/pterygoid-nerves.svg' },
                        { id: 'window', label: 'Bone to drill', src: 'images/quiz/eea-skull-base/pterygoid-window.svg' },
                        { id: 'labels', label: 'Labels', src: 'images/quiz/eea-skull-base/pterygoid-labels.svg' },
                    ],
                    cap: 'Schematic, right side from in front, lateral to the left. Bone: BodyParts3D, © The Database Center for Life Science, CC BY 4.0, modified.',
                },
                { t: 'ul', items: [
                    '**Tell the patient:** numb cheek or palate (V2), and a dry eye (vidian nerve). [[src|Atlas ch. 27]]',
                    '**Can the nerves be saved in a wide approach?** In four cadavers (eight sides), the vidian and palatine nerves were kept while the petrous carotid was exposed. [[src|Geltzeiler 2020]] This shows it is possible in cadavers. It does not show how often it works with a tumor present.',
                ] },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Why do lateral recess leaks happen?** The older account blames **Sternberg’s canal**, a developmental gap medial to V2. The atlas calls its role doubtful: in one series 24 of 25 leaks were **lateral** to the foramen rotundum, though a series of 5 found an open canal in all. [[src|Atlas ch. 27]] In 59 patients with spontaneous leaks here, 95% of those measured had raised pressure. [[src|Illing 2014]]' },
                        { t: 'p', x: '**What this guide teaches:** treat a spontaneous leak as a **pressure problem** until shown otherwise. Closing the hole without treating the pressure invites another leak. The Wiki note still describes the older account.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Which two nerves do you find before you enter the lateral recess, and where do you enter?', a: 'V2 at the foramen rotundum and the vidian nerve at its canal. Enter the bone between them.' },
                { t: 'check', id: 'c2', q: 'The repair is watertight. What else must be addressed in a spontaneous leak?', a: 'Raised intracranial pressure: measure it and arrange treatment.' },
                { t: 'practice', refs: ['eea-skull-base:q38', 'eea-skull-base:q39'] },
            ],
            drill: [{ m: 'eea-skull-base', c: ['transpterygoid'] }],
        },
        {
            id: 'clival',
            n: '4.3',
            title: 'Down and back: the clivus',
            ref: ['Sinus/Transclival EEA provides midline access to clival chordomas and chondrosarcomas'],
            blocks: [
                { t: 'p', x: '**Add to the sphenoid opening:** take the sphenoid floor down until it is flush with the clivus. For the lower clivus, open the lining and muscle of the back of the nasopharynx. [[src|Atlas ch. 30]]' },
                {
                    t: 'table', wide: true,
                    head: ['Level', 'Side limits', 'Behind the dura'],
                    rows: [
                        ['Upper, behind the sella and clival recess', 'Paraclival carotids', 'Basilar artery, nerve VI, pons [[src|Atlas ch. 30]]'],
                        ['Lower, behind the nasopharynx', '**Eustachian tubes.** The carotids run just behind and lateral to them [[src|Atlas ch. 30]]', 'Vertebral arteries and lower brainstem [[src|Reasoning]]'],
                    ],
                },
                { t: 'ul', items: [
                    '**Find both vertical carotids first,** by eye, navigation and Doppler. They are the walls of the corridor. [[src|Atlas ch. 30]]',
                    '**Expect venous bleeding** from the clivus itself and from the plexus between the two layers of dura. Use paste, pledgets and patience. [[src|Atlas ch. 30]]',
                    '**Open the dura low and in the midline.** The basilar artery and nerve VI are more at risk higher and to the side. [[src|Atlas ch. 30]]',
                ] },
                { t: 'p', x: '**Why nerve VI is the one to worry about:** it leaves the brainstem, pierces the clival dura, and runs up between its two layers to Dorello’s canal and the cavernous sinus. [[src|Atlas ch. 30]] It lies in the wall you are drilling toward.' },
                { t: 'p', x: '**Risk:** at one center, transclival and transpterygoid operations had more carotid injuries than others, though the numbers were too small to be sure. Five of seven injuries were in the **paraclival** part. [[src|Gardner 2013]]' },
                { t: 'p', x: '**Closure:** several layers and a flap. The atlas reports leaks after surgery from 0 to 33% for chordomas. [[src|Atlas ch. 30]] Fat behind the flap fills the deep space and helps keep the brainstem from sagging into it. [[src|Kraimer 2024]]' },
                {
                    t: 'call', k: 'pearl', label: 'A second use for the clival recess',
                    blocks: [{ t: 'p', x: 'An OHSU group describes reaching the **sella from below**, through the clival recess, when the gland, the stalk or a bulging carotid blocks the front. How much drilling it needs depends on how much air the clivus has. It is a description with measurements and one case, not an outcome study. [[src|Yaghi 2023]]' }],
                },
                { t: 'check', id: 'c1', q: 'Where do you start the clival dural opening, and which two structures does that protect?', a: 'Low and in the midline. It protects the basilar artery and nerve VI.' },
                { t: 'check', id: 'c2', q: 'What marks the side limit at the level of the nasopharynx?', a: 'The Eustachian tubes. The parapharyngeal carotids lie behind and lateral to them.' },
                { t: 'practice', refs: ['eea-skull-base:q40', 'eea-skull-base:q41'] },
            ],
            drill: [{ m: 'eea-skull-base', c: ['clival'] }],
        },
        {
            id: 'cribriform',
            n: '4.4',
            title: 'Forward: the cribriform plate, in brief',
            ref: ['Sinus/Transcribriform EEA provides access to olfactory groove meningiomas and esthesioneuroblastomas'],
            blocks: [
                { t: 'p', x: 'This is a cancer operation or a large meningioma more often than a pituitary one. The atlas order: [[src|Atlas ch. 25]]' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: 'Reduce the tumor to its attachment.' },
                        { n: '2', x: 'Clear all ethmoid and sphenoid cells, join both frontal sinuses through the septum (modified Lothrop), and remove the middle turbinates.' },
                        { n: '3', x: 'Seal the **anterior and posterior ethmoid arteries**.' },
                        { n: '4', x: 'Send margins.' },
                        { n: '5', x: 'Drill the skull base **orbit to orbit**, about 1 cm in front of and behind the attachment.' },
                        { n: '6', x: 'Take the dura, with the olfactory bulbs if the tumor requires it.' },
                        { n: '7', x: 'Repair in layers, usually with a nasoseptal flap from a side free of tumor.' },
                    ],
                },
                { t: 'p', x: '**Why the ethmoid arteries come first:** they are branches of the ophthalmic artery. Cut unsealed, one can pull back into the orbit and bleed behind the eye. [[src|Reasoning]]' },
                { t: 'p', x: '**The flap may not reach.** A nasoseptal flap may fall short in front of the crista galli. If the septum is involved, or the defect is far forward, plan a **pericranial flap**. [[src|Kraimer 2024]]' },
                { t: 'check', id: 'c1', q: 'Smell is lost after this operation. What do you tell the patient beforehand?', a: 'If the whole cribriform plate is removed, expect permanent loss of smell. Also expect months of crusting.' },
                { t: 'check', id: 'c2', q: 'Which arteries are sealed before the cribriform plate is drilled, and what happens if one is cut unsealed?', a: 'The anterior and posterior ethmoid arteries. A cut end can pull back into the orbit and bleed behind the eye.' },
                { t: 'practice', refs: ['eea-skull-base:q42'] },
            ],
            drill: [{ m: 'eea-skull-base', c: ['cribriform'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['eea-skull-base/corridors'] = window.__QUIZ_CHAPTER;
