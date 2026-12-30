/* =============================================================
   Transsphenoidal steps
   Quiz · Interactive learning · eea-skull-base · chapter 3
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'steps',
    title: 'The transsphenoidal operation',
    kicker: '3 · Transsphenoidal steps',
    review: 'draft',
    lede: 'Six stages. Each has one structure you can damage and one thing to show the neurosurgeon before moving on.',
    src: 'Atlas ch. 28, 29, 31 · Rivera-Serrano 2011 · Zhang 2020 · owner’s OR notes',
    tldr: [
        'Set-up: head up, pressure at most 20% below baseline, both sides decongested.',
        'Flap first. Rescue cut: from the top of the natural opening forward, below the strip for smell.',
        'One wide sphenoid cavity, drilled down until a straight suction reaches just below the sellar floor.',
        'Bone off from carotid to carotid, tuberculum to floor. Doppler, then dura.',
        'Tumor: low first, then the sides, top last.',
        'Look for a leak before choosing the closure.',
    ],
    sections: [
        {
            id: 'setup',
            n: '3.1',
            title: 'Set-up',
            ref: ['Sinus/Transsellar EEA provides direct access to pituitary adenomas and Rathke cleft cysts'],
            blocks: [
                {
                    t: 'table',
                    head: ['Do', 'Why'],
                    rows: [
                        ['Two teams agree on corridor, flap and repair before the patient is asleep', 'The first septal cut depends on it [[src|Atlas ch. 28]]'],
                        ['Navigation registered and checked against a bony point; head fixed if the case needs it', 'Error near the carotid is measured in millimeters [[src|Atlas ch. 29]]'],
                        ['Head of the bed up; blood pressure at most 20% below baseline', 'Less venous bleeding without starving the optic nerve and brain [[src|Atlas ch. 28]]'],
                        ['Topical 1:1000 epinephrine or oxymetazoline on pledgets, both sides', 'Space, and less ooze [[src|Atlas ch. 29]]'],
                        ['Inject 1% lidocaine with 1:100,000 epinephrine under the lining of the septum on both sides, and in the superior turbinates', 'Dry, lifted planes for the flap [[src|Atlas ch. 29]]'],
                        ['Have three repairs ready from the start: **free mucosal graft, nasoseptal flap, fascia lata**. This is one OHSU team’s set-up [[src|Study doc]]', 'You learn the size of the leak only after the tumor is out. Fascia lata comes from the thigh, so prepare the leg, and the abdomen if you may need fat [[src|Atlas ch. 25]]'],
                        ['On the table: Doppler, two large suctions, angled scopes, long bipolar, clot-forming paste', 'You want these within reach if the carotid or a venous sinus bleeds [[src|Reasoning]]'],
                    ],
                },
                { t: 'p', x: '**Ease the turbinates outward**, inferior then middle. If there is not enough room, trim a middle turbinate that contains air. [[src|Atlas ch. 29]]' },
                { t: 'p', x: '**At OHSU the middle turbinate is usually removed for exposure, and its lining becomes the free mucosal graft.** Keep the specimen on the field. [[src|Study doc]] The atlas takes free grafts from the inferior turbinate, the nasal floor or removed septum. [[src|Atlas ch. 31]]' },
                {
                    t: 'call', k: 'trap', label: 'Concentrated epinephrine near an open skull base',
                    blocks: [{ t: 'p', x: 'Limit topical epinephrine when a leak is active or the skull base is open. [[src|Atlas ch. 27]] Keep the topical and injectable solutions in clearly different containers. 1:1000 is never injected. [[src|Reasoning]]' }],
                },
                { t: 'check', id: 'c1', q: 'Which two things must be agreed before the first septal cut?', a: 'The corridor, and the repair you expect to need. Together they decide whether you make a rescue cut, a full flap, and on which side.' },
                { t: 'check', id: 'c2', q: 'Why raise the head and lower the pressure only a little?', a: 'Both reduce venous bleeding. Lowering the pressure further could starve the brain and an optic nerve that is already compressed.' },
                { t: 'check', id: 'c3', q: 'Name the three repairs to have ready, and what each one needs you to protect or prepare.', a: '**Free mucosal graft:** the removed middle turbinate, so do not discard it. **Nasoseptal flap:** its artery, which crosses the front of the sphenoid below the opening. **Fascia lata:** a prepared thigh.' },
                { t: 'practice', refs: ['eea-skull-base:q21'] },
            ],
            drill: [{ m: 'eea-skull-base', c: ['setup'] }],
        },
        {
            id: 'flap',
            n: '3.2',
            title: 'Protect or raise the septal flap',
            ref: [
                'Sinus/The Hadad-Bassagasteguy nasoseptal flap is pedicled on the posterior septal artery',
                'Sinus/Preserving the superior septal mucosal strip prevents post-NSF anosmia',
            ],
            blocks: [
                { t: 'p', x: '**Draw it first.** On the blank septum, draw the rescue cut. Then extend it to the full flap. Then switch on the answers one at a time.' },
                {
                    t: 'layers',
                    id: 'septum-flaps',
                    alt: 'Nasal septum from the side. Switches add the artery, the strip for smell, the rescue cut, the full nasoseptal flap, the posterior septectomy and labels.',
                    base: 'images/quiz/eea-skull-base/septum-blank.webp',
                    mode: 'toggle',
                    layers: [
                        { id: 'septectomy', label: 'Septectomy', src: 'images/quiz/eea-skull-base/septum-septectomy.svg' },
                        { id: 'strip', label: 'Strip for smell', src: 'images/quiz/eea-skull-base/septum-strip.svg' },
                        { id: 'artery', label: 'Artery', src: 'images/quiz/eea-skull-base/septum-artery.svg' },
                        { id: 'full', label: 'Full flap', src: 'images/quiz/eea-skull-base/septum-full.svg' },
                        { id: 'rescue', label: 'Rescue cut', src: 'images/quiz/eea-skull-base/septum-rescue.svg' },
                        { id: 'labels', label: 'Labels', src: 'images/quiz/eea-skull-base/septum-labels.svg' },
                    ],
                    cap: 'Schematic, nostril to the left. [[vet|Hand-placed cuts: check the levels and the length of the rescue cut.]]',
                },
                {
                    t: 'cards', cols: 2,
                    items: [
                        { h: 'Rescue flap', blocks: [
                            { t: 'ul', items: [
                                'Makes only the **back part of the upper cut**. [[src|Rivera-Serrano 2011]]',
                                'Push the lining and its artery **down off the face of the sphenoid**.',
                                'Now you can open the sphenoid downward and work through both nostrils.',
                                'If it leaks, add the other three cuts. If not, lay it back.',
                            ] },
                        ] },
                        { h: 'Full flap', blocks: [
                            { t: 'ul', items: [
                                '**Upper cut:** from the top of the natural opening forward, about level with the middle of the middle turbinate. [[src|Atlas ch. 29]]',
                                '**Back cut:** along the arch of the choana, then down the vomer to the hard palate. [[src|Atlas ch. 29]]',
                                '**Lower cut:** where septum meets floor, or out across the floor for a wider flap. [[src|Atlas ch. 29]]',
                                '**Front cut:** joins them. Place it as far forward as the defect requires. [[src|Atlas ch. 29]]',
                            ] },
                        ] },
                    ],
                },
                { t: 'h', x: 'Three ways to spoil it' },
                { t: 'ul', items: [
                    '**Cutting too high at the back.** Leave **1 to 2 cm** of lining at the top of the septum for smell. In front of the middle turbinate you may go higher. [[src|Atlas ch. 29]]',
                    '**Tearing it at the front spine.** The fibers cross there. Free them from the floor of the nose, sweeping up. [[src|Atlas ch. 29]]',
                    '**Letting the drill catch the stalk.** Store the flap in the nasopharynx, or in the maxillary sinus when you will work on the clivus. [[src|Atlas ch. 29]] [[src|Atlas ch. 30]]',
                ] },
                { t: 'p', x: '**Protect the other side too.** Take a small window of lining next to the opposite sphenoid opening, with its lower edge no lower than the opening. The artery on that side stays whole and remains a spare. [[src|Atlas ch. 29]]' },
                {
                    t: 'call', k: 'mech', label: 'What the rescue flap evidence shows, and does not',
                    blocks: [{ t: 'p', x: 'In 113 adenomas, 23 of 27 leaks were covered by completing the rescue flap, with one leak after surgery. But 17 patients (15%) lost some or all smell, and **there was no comparison group**. [[src|Zhang 2020]] It shows the technique works. It does not show that it protects smell better than a full flap.' }],
                },
                { t: 'check', id: 'c1', q: 'Describe the rescue cut in one sentence: where it starts, where it runs, and what moves.', a: 'From the top of the natural sphenoid opening forward along the septum, below the strip left for smell, and the lining with its artery is pushed down off the sphenoid face.' },
                { t: 'check', id: 'c2', q: 'What are the four cuts of a full flap?', a: 'Upper, back (arch of the choana and vomer), lower (floor), and front.' },
                { t: 'practice', refs: ['eea-skull-base:q22', 'eea-skull-base:q23', 'eea-skull-base:q24'] },
            ],
            drill: [{ m: 'eea-skull-base', c: ['flap'] }],
        },
        {
            id: 'open-sphenoid',
            n: '3.3',
            title: 'Open the sphenoid into one cavity',
            ref: [
                'Sinus/Transseptal sphenoidotomy provides wide bilateral midline access to the sphenoid rostrum',
                'Sinus/Intersphenoid sinus septations frequently insert directly onto the internal carotid canal',
            ],
            blocks: [
                {
                    t: 'sequence',
                    id: 's1',
                    q: 'Put the exposure in order.',
                    items: [
                        'Find both natural openings, trimming the lower superior turbinate if needed',
                        'Enlarge each opening upward and outward',
                        'Move the septal lining and its artery down off the sphenoid face',
                        'Cut the bony septum free at the top, then remove its back part',
                        'Take down the keel and front face of the sphenoid, low enough for a straight suction',
                        'Remove the septum inside the sinus with a through-cutting punch or a diamond drill',
                    ],
                },
                { t: 'p', x: 'Aim for **one wide box** open to both nostrils, so two surgeons can work with four instruments.' },
                {
                    t: 'table', wide: true,
                    head: ['Step', 'Do', 'Avoid'],
                    rows: [
                        ['Enlarge the opening', 'Punch 1 to 2 mm at a time, up and out [[src|Atlas ch. 28]]', 'Going down before the lining is moved: that is the flap artery'],
                        ['Posterior septectomy', 'About 2 cm, forward to the front of the middle turbinates at most [[src|Atlas ch. 16]] [[src|Atlas ch. 28]]', 'Taking more: it adds crusting. Always leave at least 1 × 1 cm of cartilage in front and below, or the nose collapses [[src|Atlas ch. 29]]'],
                        ['Free the septum', 'Cut along the top **before** you remove it', 'Rocking it: the force passes to the skull base and can cause a leak [[src|Atlas ch. 29]]'],
                        ['Front face and keel', 'Drill until a straight suction reaches **just below the sellar floor** [[src|Atlas ch. 28]]', 'Leaving a ledge at the bottom: it blocks every instrument for the rest of the case [[src|Atlas ch. 29]]'],
                        ['Septum inside the sinus', 'Through-cutting punch or diamond drill', 'Twisting: it can crack the carotid canal [[src|Atlas ch. 29]]'],
                    ],
                },
                { t: 'p', x: '**Stop and name what you see** before touching the sella: planum, tuberculum, sella, clival recess, both optic bulges, both carotid bulges. Check each against navigation. [[src|Atlas ch. 29]]' },
                {
                    t: 'call', k: 'hook', label: 'Surgeons differ',
                    blocks: [{ t: 'p', x: '**How much superior turbinate?** The lower third to half is a common amount. [[src|Atlas ch. 29]] The clival chapter says removal is usually not needed, because the turbinate carries smell lining. [[src|Atlas ch. 30]] The goal is the same: see the true opening with the least smell lining lost.' }],
                },
                { t: 'check', id: 'c1', q: 'Which two forceful movements can injure the skull base or carotid during exposure?', a: 'Rocking the bony septum before it is freed at the top (leak), and twisting the septum inside the sphenoid (carotid).' },
                { t: 'check', id: 'c2', q: 'How do you know the front face is low enough?', a: 'A straight suction reaches just below the floor of the sella.' },
                { t: 'practice', refs: ['eea-skull-base:q25', 'eea-skull-base:q26', 'eea-skull-base:q27'] },
            ],
            drill: [{ m: 'eea-skull-base', c: ['open-sphenoid'] }],
        },
        {
            id: 'sella-open',
            n: '3.4',
            title: 'Sellar bone and dura',
            ref: ['Sinus/Transsellar EEA provides direct access to pituitary adenomas and Rathke cleft cysts'],
            blocks: [
                { t: 'p', x: '**The window has four edges:** cavernous carotid on each side, tuberculum above, sellar floor below. [[src|Atlas ch. 29]] A window that is too small hides tumor. [[src|Atlas ch. 29]]' },
                { t: 'ul', items: [
                    '**Large tumor:** the bone is thin and may have gaps. Feel for one, then use a Kerrison punch. [[src|Atlas ch. 29]]',
                    '**Small tumor:** the bone is thick. Start with a drill or a fine osteotome. [[src|Atlas ch. 29]]',
                    '**Take bone only.** Keep the dura whole until all bone is off and the field is dry. [[src|Atlas ch. 29]]',
                ] },
                { t: 'h', x: 'Before the dura is cut' },
                { t: 'steps', items: [
                    { n: '1', x: 'Listen for **both** carotids with the Doppler. [[src|Atlas ch. 29]]' },
                    { n: '2', x: 'Stop the bleeding. Expect more from the intercavernous sinuses with a small tumor. [[src|Atlas ch. 29]]' },
                    { n: '3', x: 'Say the midline out loud, and check it on navigation. [[src|Reasoning]]' },
                    { n: '4', x: 'Cut in the midline first, then outward toward the corners. [[src|Reasoning]]' },
                ] },
                {
                    t: 'call', k: 'hook', label: 'Surgeons differ',
                    blocks: [{ t: 'p', x: '**Shape of the dural cut:** a cross, a flap based on the upper edge, [[src|Atlas ch. 29]] or a bipolar outline cut with a small blade. [[src|Atlas ch. 28]] All aim for a wide view that stays inside the carotids and below the upper intercavernous sinus.' }],
                },
                { t: 'check', id: 'c1', q: 'Name the four edges of the sellar window.', a: 'The two cavernous carotids, the tuberculum above, and the sellar floor below.' },
                { t: 'check', id: 'c2', q: 'What do you do between the last piece of bone and the first dural cut?', a: 'Doppler both carotids, stop the bleeding, confirm the midline.' },
                { t: 'practice', refs: ['eea-skull-base:q28', 'eea-skull-base:q29', 'eea-skull-base:q30'] },
            ],
            drill: [{ m: 'eea-skull-base', c: ['sella-open'] }],
        },
        {
            id: 'tumor',
            n: '3.5',
            title: 'Tumor out: low, sides, top',
            ref: ['Sinus/Transsellar EEA provides direct access to pituitary adenomas and Rathke cleft cysts'],
            blocks: [
                { t: 'p', x: '**Predict first.** Why would a surgeon leave the easiest, most central part near the top until last?' },
                { t: 'steps', items: [
                    { n: '1', x: '**Low,** back to the dorsum sellae.' },
                    { n: '2', x: '**Sides,** along the inner wall of each cavernous sinus, and into the gutter between that wall and the diaphragm.' },
                    { n: '3', x: '**Top,** last.' },
                ], cap: 'Order from the atlas. [[src|Atlas ch. 29]]' },
                { t: 'p', x: '**Why:** once the tumor is out from under it, the diaphragm drops into the sella. If it drops early, it hides the tumor at the sides. [[src|Atlas ch. 29]] It is also now in the path of your instruments, so it is easier to tear. [[src|Reasoning]]' },
                { t: 'ul', items: [
                    'Work around the outside of the tumor capsule with blunt instruments where you can, rather than scooping from the middle. [[src|Atlas ch. 29]]',
                    'Clot-forming paste is useful, but it hides the plane of the capsule. Use it after the plane is developed. [[src|Atlas ch. 29]]',
                    'Look into the corners with an angled scope before you call it complete. [[src|Atlas ch. 28]]',
                ] },
                { t: 'h', x: 'Your job while the neurosurgeon dissects' },
                { t: 'p', x: 'Keep the view centered and the lens clean. Call out clear fluid as soon as it appears, because the first drops tell you where the hole is. Keep the flap moist and out of the path of the instruments. [[src|Reasoning]]' },
                { t: 'check', id: 'c1', q: 'Why is the top of the tumor taken last?', a: 'Removing it lets the diaphragm fall into the sella. That hides tumor at the sides and exposes the diaphragm to tearing.' },
                { t: 'check', id: 'c2', q: 'Which landmark tells you that the low part of the dissection has gone far enough back?', a: 'The dorsum sellae.' },
                { t: 'practice', refs: ['eea-skull-base:q31', 'eea-skull-base:q32'] },
            ],
            drill: [{ m: 'eea-skull-base', c: ['tumor'] }],
        },
        {
            id: 'close',
            n: '3.6',
            title: 'Look for the leak, then close',
            ref: [
                'Sinus/Multi-layer skull base reconstruction combines underlay, inlay, and overlay barriers',
                'Sinus/CSF leak defect preparation requires circumferential bone de-mucosalization',
            ],
            blocks: [
                { t: 'p', x: '**Test first.** Ask anesthesia for a Valsalva and watch the diaphragm. [[src|Atlas ch. 29]] What you see decides the closure. Section 5.1 has the full chooser.' },
                {
                    t: 'table', wide: true,
                    head: ['What you see', 'Closure'],
                    rows: [
                        ['**No leak**', 'Ways in use: dissolvable packing alone [[src|Atlas ch. 28]]; a sheet of dural substitute, with or without a free mucosal graft over it [[src|Atlas ch. 29]]'],
                        ['**Small, slow leak**', 'Dural substitute inside, free mucosal graft or flap outside [[src|Atlas ch. 31]] [[src|Kraimer 2024]]'],
                        ['**Large hole or open cistern**', 'Several layers: dural substitute or fascia lata, sometimes fat, then the nasoseptal flap [[src|Atlas ch. 29]] [[src|Atlas ch. 30]] [[src|Atlas ch. 31]]. Fascia lata works best with a flap over it, not in place of one [[src|Atlas ch. 31]]'],
                    ],
                },
                { t: 'h', x: 'Rules for any graft or flap' },
                { t: 'ul', items: [
                    '**Strip the lining from the bone edge** all the way round. The graft heals to bare bone, and buried lining can form a mucocele. [[src|Atlas ch. 31]]',
                    '**The mucosal side faces the nose.** Mark it with ink. [[src|Atlas ch. 27]]',
                    '**No gap, no fold.** The flap must touch the wall everywhere, with some spare for shrinkage. [[src|Atlas ch. 29]]',
                    '**Put the flap’s center where a leak is most likely,** often the lowest edge. Fill the margins with free graft. [[src|Atlas ch. 31]]',
                    '**Packing supports the repair. It does not seal it.** Overfilling a balloon can push the graft out of place. [[src|Atlas ch. 31]]',
                ] },
                { t: 'h', x: 'One OHSU closure, from the owner’s OR notes' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Lay the free mucosal graft,** taken from the middle turbinate, over the opening.' },
                        { n: '2', x: '**Cover it in order:** Surgicel, Gelfoam, Surgicel.' },
                        { n: '3', x: '**Fill the space with sealant** (Adherus).' },
                        { n: '4', x: '**NasoPore:** place it low in the nasopharynx, then guide it up along the rescue flap so the flap lies back on the septum. Repeat on the other side.' },
                        { n: '5', x: '**PosiSep:** place it low in the same way, then wedge it up against the stump of the middle turbinate or its front attachment. Its job is to press on bleeding points.' },
                        { n: '6', x: '**Irrigate, suction,** and empty the stomach with a tube through the **mouth**.' },
                    ],
                    cap: 'For a case with no full flap. If a nasoseptal flap was used, NasoPore holds its stalk down instead. [[src|Study doc]]',
                },
                { t: 'p', x: '**Words matter when you help close:** the *rescue flap* goes back on the septum. The *nasoseptal flap* goes on the defect. They are not the same thing. [[src|Study doc]]' },
                {
                    t: 'call', k: 'mech', label: 'Does a graft help when nothing leaked?',
                    blocks: [{ t: 'p', x: 'In one center, leaks after surgery fell from 7.4% with no reconstruction to 0.8% with a free mucosal graft. [[src|Scagnelli 2019]] That is **2 of 27 against 1 of 122**, a retrospective series, not randomized. The abstract reports P < 0.05, but Fisher’s exact test on those counts gives P = 0.08. [[src|Reasoning]] A graft is quick and low risk, but this study does not prove that it prevents leaks.' }],
                },
                { t: 'check', id: 'c1', q: 'Why strip the lining from the bone around the hole?', a: 'So the graft sticks to bare bone, and so no lining is buried, which could grow into a mucocele.' },
                { t: 'check', id: 'c2', q: 'Someone hands you NasoPore “for the rescue flap”. Where does the flap go?', a: 'Back onto the septum, on each side. It does not go on the sella.' },
                { t: 'practice', refs: ['eea-skull-base:q33', 'eea-skull-base:q34', 'eea-skull-base:q35'] },
            ],
            drill: [{ m: 'eea-skull-base', c: ['close'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['eea-skull-base/steps'] = window.__QUIZ_CHAPTER;
