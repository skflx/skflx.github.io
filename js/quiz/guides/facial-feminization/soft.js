/* =============================================================
   Nose, lip and fat (Dr. Yang)
   Quiz · Interactive learning · facial-feminization · chapter 6
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'soft',
    title: 'Nose, lip and fat (Dr. Yang)',
    kicker: '6 · Nose, lip and fat',
    review: 'draft',
    lede: 'Three smaller operations that are often added. The nose section gives Dr. Yang’s order and the decisions in it. The nasal valve and rhinoplasty guide teaches each step.',
    src: 'Yang · Baker ch. 19 · Moellhoff 2023 · Salibian 2019',
    tldr: [
        'Nose: cut the bony septum high before you pull anything out low, and keep a 15 mm L-strut.',
        'Lip lift: remove skin and fat down to orbicularis, not the muscle. The deep suture holds the lift.',
        'Fat: small blunt cannula, on bone, small amounts while moving. An embolus can blind the patient.',
    ],
    sections: [
        {
            id: 'sf-nose',
            n: '6.1',
            title: 'Septorhinoplasty: order and decisions',
            blocks: [
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Open** with an inverted-V columellar cut and marginal incisions. Raise the skin to the nasal bones. [[src|Yang]]' },
                        { n: '2', x: '**Separate the medial crura** to reach the caudal septum. Raise mucoperichondrial flaps on both sides. Avoid holes that face each other. [[src|Yang]] At risk: septal perforation.' },
                        { n: '3', x: '**Free the upper lateral cartilages** from the septum, then lower the hump: rasp first, then an osteotome if more must come off. [[src|Yang]] Check the profile with the skin laid back each time.' },
                        { n: '4', x: '**Close the open roof** with lateral osteotomies. [[src|Yang]]' },
                        { n: '5', x: '**Harvest the septum and leave a 15 mm L-strut.** [[src|Yang]] Measure after the hump is down, because lowering it narrows the strut. [[src|Reasoning]]' },
                        { n: '6', x: '**Bony septum: make the high cut first,** then remove the deviated bone below it. [[src|Yang]] At risk: cribriform plate and a CSF leak.' },
                        { n: '7', x: '**Turbinates:** fracture in, then out. [[src|Yang]]' },
                        { n: '8', x: '**Rebuild:** two long spreader grafts and a caudal septal extension graft, 5-0 PDS. [[src|Yang]]' },
                        { n: '9', x: '**Set the tip** on the extension graft with a tongue-in-groove, then place the dome sutures. [[src|Yang]]' },
                        { n: '10', x: '**Close:** quilting suture, columella, splints, tape. [[src|Yang]]' },
                    ],
                },
                {
                    t: 'table',
                    head: ['What you find', 'What Dr. Yang’s note does'],
                    rows: [
                        ['A bony spur low on the maxillary crest that does not block the airway', 'Leave it. It supports the septum.'],
                        ['One side is more blocked', 'Put the extension graft on the other side.'],
                        ['Step between bone and cartilage on the dorsum', 'Smooth it with a small piece of pericranium.'],
                        ['Columella still hangs after the tongue-in-groove', 'Trim about 2 mm of caudal septum, only if 15 mm of strut remains, and repeat the suture. [[src|Yang]]'],
                        ['Not enough fullness below the tip', 'Shield graft, covered with pericranium.'],
                    ],
                },
                { t: 'p', x: 'The rest of the table is also from her note. [[src|Yang]] Pericranium is available because the forehead is already open. Take it before the pericranial flap is sewn back. [[src|Reasoning]]' },
                {
                    t: 'call', k: 'mech', label: 'Why the high bony cut comes first',
                    blocks: [{ t: 'p', x: 'The perpendicular plate continues up to the cribriform plate. If you twist the lower part while the upper part is still attached, the force can break the skull base. Once it is cut above, the lower piece moves alone. [[src|Reasoning]]' }],
                },
                { t: 'check', id: 'c1', q: 'You want to pull out a deviated perpendicular plate. What do you do first, and what does it protect?', a: 'Cut the bone above it with a double-action cutter. It protects the cribriform plate, so it prevents a CSF leak.' },
                { t: 'check', id: 'c2', q: 'The columella still hangs. What do you measure before you trim the caudal septum?', a: 'The caudal strut. At least 15 mm must remain after the trim.' },
                { t: 'practice', refs: ['facial-feminization:q41', 'nasal-valve-repair:q9', 'nasal-valve-repair:q33'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['sf-nose'] }, { m: 'nasal-valve-repair', c: ['order', 'septum', 'hump', 'bones', 'tip-base'] }],
        },
        {
            id: 'sf-lip',
            n: '6.2',
            title: 'Lip lift',
            blocks: [
                { t: 'p', x: '**Why:** the skin between nose and lip is taller in male faces. Removing a strip under the nose shortens it and shows more vermilion. [[src|Salibian 2019]]' },
                { t: 'p', x: '**Check first:** height of the skin, height of the vermilion, width of the nasal base, and how much of the upper teeth shows. [[src|Salibian 2019]] The lift adds tooth show, so be careful if a lot already shows. [[src|Reasoning]]' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Mark with calipers** a bullhorn shape that follows the base of the nose. Measure the skin height before and after. [[src|Yang]]' },
                        { n: '2', x: '**Remove skin and fat down to orbicularis.** Do not cut the muscle. Leave the dense tissue along the nasal sill. [[src|Yang]] At risk: lip movement, and a distorted sill.' },
                        { n: '3', x: '**Undermine the lower edge** by about 2.5 mm. [[src|Yang]]' },
                        { n: '4', x: '**Place deep 4-0 Monocryl** that anchors the lip to the tissue at the nasal base. [[src|Yang]] This takes the tension. At risk: a wide scar if the skin takes it.' },
                        { n: '5', x: '**Close the skin** with 5-0 nylon, interrupted at the nasal base. [[src|Yang]]' },
                    ],
                },
                { t: 'p', x: '**Where the arteries are:** the superior labial artery runs behind orbicularis, near the vermilion border, and rises slightly toward the midline. It sends branches up to the septum and the ala. [[src|Baker ch. 19]] So the main artery is deep to and below this excision, and what bleeds at the nasal base is its branches. [[src|Reasoning]]' },
                {
                    t: 'call', k: 'hook', label: 'If the nose is opened in the same operation',
                    blocks: [{ t: 'p', x: '[[vet|The columellar cut and the lip-lift cut sit close together, and the skin between them loses blood supply from both sides. Ask Dr. Yang whether she combines or stages them. Her template lists both, but does not say.]]' }],
                },
                { t: 'check', id: 'c1', q: 'What is the deepest layer you remove in a lip lift, and what do you see at the bottom of the wound?', a: 'Subcutaneous fat. Intact orbicularis oris is at the bottom.' },
                { t: 'check', id: 'c2', q: 'Which measurement, besides skin height, warns you not to lift much?', a: 'Upper tooth show at rest. The lift increases it.' },
                { t: 'practice', refs: ['facial-feminization:q42'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['sf-lip'] }, { m: 'lip-reconstruction', c: ['labial-artery', 'lip-layers'] }],
        },
        {
            id: 'sf-fat',
            n: '6.3',
            title: 'Fat grafting',
            ref: ['FPRS/Autologous fat grafting restores volume loss across facial aesthetic fat compartments'],
            blocks: [
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Harvest** from the lower abdomen or flank after tumescent infiltration. Clean the fat on Telfa and load 1 mL syringes. [[src|Yang]]' },
                        { n: '2', x: '**Enter the cheek** through a stab in the nasolabial fold and one in the lateral cheek. Enter the lips just medial to the commissure. [[src|Yang]]' },
                        { n: '3', x: '**Use the smallest blunt cannula, on the periosteum** in the cheek. Keep a finger on the orbital rim to protect the septum. Stay out of the tear trough. [[src|Yang]] At risk: orbit, visible lumps under thin lid skin.' },
                        { n: '4', x: '**Inject small amounts while the cannula is moving,** with low pressure. [[src|Reasoning]] At risk: artery.' },
                        { n: '5', x: '**Close the abdomen.** Leave the stabs in the face open. [[src|Yang]]' },
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'Fat embolism to the eye',
                    blocks: [
                        { t: 'p', x: 'Pressure can push fat backward along a facial artery into the ophthalmic artery, and then forward into the eye or brain. [[src|Reasoning]] A review found 61 reported cases. All 26 with an isolated ophthalmic artery block lost vision for good, and 6 patients died. The glabella was among the commonest sites, and the mean total volume was 21.5 mL. [[src|Moellhoff 2023]]' },
                        { t: 'p', x: 'These are reported cases, so they show how bad it is, not how often it happens. The review found no evidence-based treatment. Prevention is what you control.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Name three things about the injection that lower the risk of an embolus.', a: 'A blunt cannula, a very small amount per pass with the cannula moving, and low pressure.' },
                { t: 'check', id: 'c2', q: 'Why keep a finger on the orbital rim while grafting the cheek?', a: 'You feel the cannula tip before it crosses the rim and goes through the orbital septum.' },
                { t: 'practice', refs: ['facial-feminization:q43'] },
            ],
            drill: [{ m: 'facial-feminization', c: ['sf-fat'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['facial-feminization/soft'] = window.__QUIZ_CHAPTER;
