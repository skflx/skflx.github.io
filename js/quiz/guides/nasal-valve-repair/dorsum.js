/* =============================================================
   The dorsum
   Quiz · Interactive learning · nasal-valve-repair · chapter 5
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'dorsum',
    title: 'The dorsum',
    kicker: '5 · The dorsum',
    review: 'draft',
    lede: 'A hump can be cut off and the roof rebuilt, or the whole bridge can be lowered in one piece. Either way the septum and upper lateral cartilages must end up supported, or the airway narrows and the bridge collapses.',
    src: 'Davis 2017 · Kim 2016 · Hamilton 2018 · Patel 2020 · Toriumi 2021 · Ferreira 2023',
    tldr: [
        'The upper lateral cartilages and septum are **one** cartilage arch. Cutting a hump off destroys it, so rebuild it.',
        'Preservation lowers the arch intact. Its own problems are a returning hump, a step at the radix and force on the skull base.',
        'Bones can move inward only if there is a gap at the top or bone is removed there.',
        'Leave the triangle of bone above the head of the inferior turbinate.',
        'Fullness above the tip has several causes. Find the cause before you cut again.',
    ],
    sections: [
        {
            id: 'hump',
            n: '5.1',
            title: 'Take a hump down and rebuild the roof',
            ref: ['FPRS/Spreader grafts restore internal nasal valve patency and prevent inverted-V deformity'],
            blocks: [
                { t: 'p', x: '**Draw it first.** Sketch a cross-section of the middle vault before and after a hump is cut off. What was holding the upper lateral cartilages apart?' },
                {
                    t: 'figure',
                    src: 'images/quiz/nasal-valve-repair/vault-hump.svg',
                    alt: 'Three cross-sections of the middle vault. Before: the top of the septum flares like a letter T and holds the upper lateral cartilages apart. Hump removed: the flare is gone and the cartilages fall inward. Rebuilt: the top edges of the upper lateral cartilages are folded in beside the septum.',
                    label: 'Before, after, rebuilt',
                    cap: 'Schematic. The third panel shows spreader flaps.',
                },
                { t: 'p', x: 'The septum and upper lateral cartilages are not three separate pieces. In cadavers they formed a single arch, and excising a hump removed its top for good. [[src|Daniel 1988]] The top of the septum flares like a T, and the arms of the T hold the side walls apart. Remove it, and the upper lateral cartilages fall inward and backward. The internal valve narrows, and the lower edge of the nasal bones shows through the skin as an **inverted V**. [[src|Davis 2017]] [[src|Kim 2016]]' },
                { t: 'h', x: 'Component reduction' },
                { t: 'ol', items: [
                    'Free the upper lateral cartilages from the septum and keep the lining underneath intact.',
                    'Lower the **septum alone**. Leave the upper lateral cartilages at full height for now. [[src|Davis 2017]]',
                    'Lower the bony cap with a sharp osteotome or a rasp, in small steps. Bone and cartilage are separate problems, and a low or high radix is a third. [[src|Daniel 1988]]',
                    'Check the profile by touch as well as by eye. Local anesthetic and swelling hide the true contour, most of all at the radix. [[src|Hamilton 2018]]',
                    'Rebuild: fold the spare height of the upper lateral cartilages inward as spreader flaps, or place spreader grafts. [[src|Davis 2017]]',
                ] },
                {
                    t: 'table', wide: true,
                    head: ['Rebuild with', 'When', 'Limits'],
                    rows: [
                        ['**Spreader flaps**', 'A hump was removed, so there is spare height, and the cartilage is firm', 'Too weak or too short to fold. No hump means no spare height [[src|Davis 2017]]'],
                        ['**Spreader grafts**', 'Short nasal bones, weak cartilage, a deviated septum, or no spare height', 'Uses septal cartilage. Set them 1 to 2 mm below the edge of the septum, or the bridge looks wide [[src|Toriumi 2021]]'],
                    ],
                },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Rebuild every time?** Davis 2017 rebuilds the middle vault in nearly every hump reduction, and Kim 2016 lists the noses at highest risk. A pooled review found no significant difference in NOSE scores between spreader grafts, flaps and neither. [[src|Davis 2017]] [[src|Kim 2016]] [[src|Buba 2022]]' },
                        { t: 'p', x: '**What this guide teaches:** rebuild by default. The review could not test the risk these authors describe: its groups were not randomized, its studies disagreed widely (I² 99%), and a symptom score does not measure an inverted V. [[src|Buba 2022]] [[src|Reasoning]]' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why does removing 3 mm of cartilaginous hump threaten breathing, when nothing inside the airway was touched?', a: 'It removes the top of the arch that holds the upper lateral cartilages apart. They fall toward the septum and narrow the internal valve.' },
                { t: 'check', id: 'c2', q: 'Why lower the septum before you trim the upper lateral cartilages?', a: 'The height left on the upper lateral cartilages is the material for spreader flaps. Trim everything level and you have thrown away the repair.' },
                { t: 'check', id: 'c3', q: 'Your patient needs a middle vault repair but has no hump. Flap or graft?', a: 'Graft. Without a reduction the upper lateral cartilages have no spare height to fold in.' },
                { t: 'practice', refs: ['nasal-valve-repair:q34', 'nasal-valve-repair:q35'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['hump'] }, { m: 'facial-analysis', c: ['keystone-scroll', 'rhinion'] }],
        },
        {
            id: 'preserve',
            n: '5.2',
            title: 'Or lower the bridge in one piece',
            blocks: [
                { t: 'p', x: '**Dorsal preservation** leaves the arch whole. You remove a strip of septum underneath, free the bony pyramid from the face, and let the whole bridge drop into the space. There is no open roof and no middle vault to rebuild. [[src|Patel 2020]]' },
                { t: 'p', x: 'Predict before you switch on the answers: where could that strip of septum come from?' },
                {
                    t: 'layers',
                    id: 'strip-map',
                    alt: 'Side view of the septum with three switches, each showing where a strip is removed in one type of dorsal preservation: directly under the dorsum, a few millimeters lower, or along the floor and the bony junction.',
                    base: 'images/quiz/nasal-valve-repair/septum-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'high', label: 'High strip', src: 'images/quiz/nasal-valve-repair/strip-high.svg' },
                        { id: 'modified', label: 'Modified high strip', src: 'images/quiz/nasal-valve-repair/strip-modified.svg' },
                        { id: 'low', label: 'Low strip', src: 'images/quiz/nasal-valve-repair/strip-low.svg' },
                    ],
                    cap: 'Schematic. The strips are drawn wider than they are cut.',
                },
                {
                    t: 'table', wide: true,
                    head: ['Strip', 'What stays', 'What to know'],
                    rows: [
                        ['High, directly under the dorsum', 'Everything below, for harvest', 'Little cartilage is left under the bridge to suture to [[src|Patel 2020]] [[src|Reasoning]]'],
                        ['Modified, a few millimeters lower', '3 to 5 mm under the bridge and a caudal strut of 10 to 15 mm', 'Can be combined with replacing a bent caudal septum [[src|Patel 2020]] [[src|Patel 2021]]'],
                        ['Low, along the floor and bony junction', 'The septum moves as one plate (Cottle)', 'Straightens some deviations at the same time [[src|Patel 2020]]'],
                    ],
                },
                { t: 'h', x: 'What happens to the bones' },
                {
                    t: 'kv',
                    rows: [
                        ['Push-down', 'Cut the bones free and push the pyramid down **inside** the maxilla. For smaller humps. [[src|Patel 2020]]'],
                        ['Let-down', 'Also remove a wedge of bone from the side of the maxilla, so that the pyramid **rests on** the edge. Advised when the hump is over 4 mm. [[src|Patel 2020]]'],
                    ],
                },
                { t: 'p', x: 'The difference matters for breathing. In cadavers, push-down narrowed the internal valve angle from 11.4° to 9.3° and reduced its area; let-down did not change either significantly, nor did conventional reduction with spreader flaps. In 22 patients scores did not get worse, which is too few to exclude harm. [[src|Patel 2021]]' },
                { t: 'h', x: 'What goes wrong' },
                { t: 'ul', items: [
                    '**The hump comes back**: 3.4% of 320, 12% of 520, and 15% (partial) of 120 patients in three series. [[src|Patel 2020]] The series used different techniques and definitions, so do not average them.',
                    '**A step at the radix**, when too much is removed under it. Cut the transverse bone line obliquely and remove small amounts. [[src|Toriumi 2021]]',
                    '**Spinal fluid leak**, when force on the bony septum reaches the skull base. [[src|Toriumi 2021]]',
                    '**A saddle or a shifted pyramid**, when the septum is not fixed after it drops. [[src|Toriumi 2021]]',
                ] },
                {
                    t: 'call', k: 'trap', label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: '**Who is a candidate?** Toriumi 2021 and Patel 2020 choose primary noses with a normal radix, a small hump made mostly of cartilage, and a straight, narrow bridge. They advise conventional reduction for a wide bridge, a mostly bony or S-shaped hump, a low radix or a severe deviation. Ferreira 2023 sees no contraindication as long as the upper lateral cartilages are intact, although he asks that a low radix, S-shaped bones and similar features be corrected as well. He counts the crooked nose as a **strength**, because the pyramid can be tilted to the midline. [[src|Toriumi 2021]] [[src|Patel 2020]] [[src|Ferreira 2023]]' },
                        { t: 'p', x: '**What this guide teaches:** the narrower list, for someone learning the operation. Ferreira developed one of the techniques reviewed. No trial compares preservation with modern component reduction.' },
                    ],
                },
                { t: 'check', id: 'c1', q: 'Why does dorsal preservation not need spreader grafts to prevent an inverted V?', a: 'The upper lateral cartilages are never separated from the septum, so the arch stays intact.' },
                { t: 'check', id: 'c2', q: 'A 6 mm hump is suitable for preservation. Push-down or let-down, and why?', a: 'Let-down. A large drop pushed inside the maxilla takes up airway. Removing a wedge of bone lets the pyramid come down without going in.' },
                { t: 'check', id: 'c3', q: 'You are told that preservation has a 3% recurrence rate. What do you ask?', a: 'Which technique, how recurrence was defined, how long patients were followed and who judged it. Other series report 12 to 15%.' },
                { t: 'practice', refs: ['nasal-valve-repair:q36', 'nasal-valve-repair:q37'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['preserve'] }],
        },
        {
            id: 'bones',
            n: '5.3',
            title: 'Move the bones: open, wide or crooked',
            ref: ['FPRS/Medial, intermediate, and lateral osteotomies close open roof deformities after hump resection'],
            blocks: [
                { t: 'p', x: '**Draw it first.** On the blank pyramid, mark where a lateral bone cut starts, how it runs, and the bone you must not cut. Then switch on the answers.' },
                {
                    t: 'layers',
                    id: 'bone-map',
                    alt: 'Front view of the nasal bones, the maxilla, the pyriform opening and the inferior turbinates. Switches add a high-low-high lateral cut, a low-to-low cut with transverse and medial cuts, the triangle of bone to preserve, and labels.',
                    base: 'images/quiz/nasal-valve-repair/bones-blank.svg',
                    mode: 'toggle',
                    layers: [
                        { id: 'hlh', label: 'High-low-high', src: 'images/quiz/nasal-valve-repair/bones-hlh.svg' },
                        { id: 'lowlow', label: 'Low to low', src: 'images/quiz/nasal-valve-repair/bones-lowlow.svg' },
                        { id: 'webster', label: 'Leave this bone', src: 'images/quiz/nasal-valve-repair/bones-webster.svg' },
                        { id: 'labels', label: 'Labels', src: 'images/quiz/nasal-valve-repair/bones-labels.svg' },
                    ],
                    cap: 'Schematic. "High" means close to the bridge; "low" means close to the cheek.',
                },
                {
                    t: 'table', wide: true,
                    head: ['Problem', 'Cut', 'Why'],
                    rows: [
                        ['Open roof after a hump', 'Lateral cuts, high-low-high', 'The gap is already there, so the bones can move in and close it [[src|Hamilton 2018]] [[src|Davis 2017]]'],
                        ['Wide bones, **no** hump', 'Medial **and** lateral cuts', 'There is no gap at the top. Without one the bones have nowhere to go [[src|Davis 2017]]'],
                        ['Wide plateau, little hump', 'Take a strip of bone and cartilage from each side of the midline, keep the septal height, then lateral cuts', 'Makes the gap without lowering the profile [[src|Fanous 2005]]'],
                        ['Wide right up to the root', 'Low to low, joined by a transverse cut to medial cuts', 'Frees the whole wall instead of bending it at the root [[src|Davis 2017]]'],
                        ['Bulging side wall', 'Shave it, or an intermediate cut', 'Make an intermediate cut **before** the lateral one, while the bone is still stable [[src|Davis 2017]]'],
                    ],
                },
                { t: 'h', x: 'The bone to leave' },
                { t: 'p', x: 'Start the lateral cut above the head of the inferior turbinate and leave the small triangle of bone at the pyriform edge (Webster’s triangle). If it moves inward, it carries the turbinate and side wall with it and narrows the airway. [[src|Davis 2017]]' },
                { t: 'h', x: 'Short nasal bones' },
                { t: 'p', x: 'Feel how far down the bones reach before you plan any cut. Short bones hold up less of the middle vault, so moving them makes an inverted V more likely. [[src|Lam 2002]] Plan the middle vault repair at the same time.' },
                { t: 'h', x: 'The crooked bony pyramid' },
                { t: 'ul', items: [
                    'Correct the bones **before** you judge the septum, because the septum may move with them. [[src|Kim 2006]]',
                    'Move the walls in sequence. First move the collapsed wall **outward**, because it blocks everything else; then the septum; then the opposite wall inward. Surgeons call this page-turning. [[src|Davis 2017]]',
                    'If the bones will not come across, look for a deviated bony septum in the middle that blocks them. [[src|Davis 2017]]',
                    'Blunt force at the root can fracture the skull base. [[src|Davis 2017]]',
                ] },
                { t: 'p', x: 'The evidence for these choices is thin. The paramedian strip technique rests on 16 patients [[src|Fanous 2005]] and the rest mostly on experienced surgeons’ advice.' },
                { t: 'check', id: 'c1', q: 'A patient has a wide bony base and a perfect profile. You make lateral cuts and the bones do not move in. What did you leave out?', a: 'A gap at the top. Without a hump reduction the roof is closed, so medial cuts or paramedian strips are needed first.' },
                { t: 'check', id: 'c2', q: 'Why must an intermediate cut come before the lateral cut?', a: 'After the lateral cut the wall is loose. Cutting a loose plate of bone can shatter it.' },
                { t: 'check', id: 'c3', q: 'Which bone do you preserve at the pyriform edge, and what happens if you do not?', a: 'Webster’s triangle, above the head of the inferior turbinate. Moved inward, it narrows the airway.' },
                { t: 'practice', refs: ['nasal-valve-repair:q38', 'nasal-valve-repair:q39'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['bones'] }],
        },
        {
            id: 'rescue-dorsum',
            n: '5.4',
            title: 'Build it up, or fix what went wrong',
            ref: [
                'FPRS/Saddle nose deformity requires multi-tier dorsal and caudal structural reconstruction',
                'FPRS/Pollybeak deformities arise from cartilaginous over-projection or supratip soft tissue fibrosis',
            ],
            blocks: [
                { t: 'h', x: 'Fullness above the tip (pollybeak)' },
                { t: 'p', x: 'A pollybeak is a supratip that stands higher than the tip. Press on the tip, then feel the supratip. The cause decides the repair, and the wrong repair makes it worse.' },
                {
                    t: 'table', wide: true,
                    head: ['Cause', 'Clue', 'Repair'],
                    rows: [
                        ['Septum or cartilage left too high', 'Firm supratip, normal tip', 'Lower the cartilage [[src|Hamilton 2018]]'],
                        ['The tip lost support and dropped back', 'Tip gives way when pressed', 'Rebuild projection. Do **not** lower the dorsum [[src|Hamilton 2018]]'],
                        ['Scar under thick skin', 'Soft fullness that changes with time', 'Prevent it: stitch the skin down to the cartilage at the first operation. Later options are taping and steroid injection [[src|Hamilton 2018]]'],
                        ['Lateral crura lying too high', 'Fullness on both sides of the supratip', 'Reposition the crura [[src|Hamilton 2018]]'],
                    ],
                },
                { t: 'h', x: 'A sunken bridge (saddle)' },
                { t: 'p', x: 'Before you plan a graft, exclude **active disease or drug use** that is still destroying the septum: granulomatosis with polyangiitis and cocaine. [[src|Kim 2006]] Then ask whether the septum still carries load. Press on the middle vault. If it springs back, an onlay is enough. If it sinks, an onlay will sink with it, and you must rebuild the L-strut first. [[src|Kim 2006]] [[src|Hamilton 2018]]' },
                {
                    t: 'table', wide: true,
                    head: ['Height needed', 'Material', 'Note'],
                    rows: [
                        ['1 to 2 mm', 'Soft tissue, such as fascia', 'Smooths as well as fills [[src|Davis 2017]]'],
                        ['3 to 6 mm', 'Diced cartilage wrapped in fascia', 'Molds to the bed and does not warp, but carries no load [[src|Davis 2017]] [[src|Reasoning]]'],
                        ['More than 7 mm', 'One solid piece of rib', 'Carve evenly around the core and wait before shaping [[src|Davis 2017]] [[src|Hamilton 2018]]'],
                    ],
                },
                { t: 'p', x: 'The cutoffs vary: Kim 2006 moves to rib once the deficit passes 3 to 4 mm. [[src|Kim 2006]] Use the numbers to plan consent for the donor site, not as rules. Avoid crushing cartilage beyond a minimal degree, because heavily crushed cartilage resorbs. [[src|Hamilton 2018]]' },
                { t: 'h', x: 'Three other failures' },
                {
                    t: 'kv',
                    rows: [
                        ['Inverted V', 'The upper lateral cartilages fell in. Re-attach them over spreader grafts. [[src|Hamilton 2018]]'],
                        ['Open roof', 'The bones never closed. Lateral cuts, or spreader grafts carried up between the bones. [[src|Hamilton 2018]]'],
                        ['Dorsal filler complication', 'Filler is not a risk-free alternative to revision: granuloma, skin necrosis and blindness are reported. [[src|Hamilton 2018]]'],
                    ],
                },
                { t: 'p', x: 'Timing: after several operations, one senior surgeon waits until the nose has fully healed, which may take 18 to 24 months. [[src|Davis 2017]]' },
                { t: 'check', id: 'c1', q: 'A year after rhinoplasty the supratip is full and the tip collapses under light pressure. Why not shave the supratip?', a: 'The tip has dropped, and the dorsum may be at the right height. Shaving it lowers the whole nose. Rebuild tip support and projection first.' },
                { t: 'check', id: 'c2', q: 'What simple test tells you whether a saddle can be treated with an onlay alone?', a: 'Press on the middle vault. If it springs back, the septum still carries load. If it sinks, rebuild the strut before you add an onlay.' },
                { t: 'practice', refs: ['nasal-valve-repair:q40', 'nasal-valve-repair:q41'] },
            ],
            drill: [{ m: 'nasal-valve-repair', c: ['rescue-dorsum'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['nasal-valve-repair/dorsum'] = window.__QUIZ_CHAPTER;
