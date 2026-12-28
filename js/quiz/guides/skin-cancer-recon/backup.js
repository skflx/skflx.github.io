/* =============================================================
   If it goes wrong
   Quiz · Interactive learning · skin-cancer-recon · chapter 4
   Guide data (docs/authoring-quiz-guide.md). Draft: the owner verifies.
   ============================================================= */

window.__QUIZ_CHAPTER = {
    id: 'backup',
    title: 'If it goes wrong',
    kicker: '4 · Backup plan',
    review: 'draft',
    lede: 'A dusky flap, a swollen flap, a pulled lid, or a pathology report nobody wanted. Know the first move for each, and know how strong the evidence is for the plan you chose.',
    src: 'Baker ch. 13, 18, 20 · Menick 2014 · Kwon 2011',
    tldr: [
        'Dusky flap on the table: undo, take out tight sutures, check for a kink or clot. Tension is the first suspect.',
        'Infection under a nasal flap at 5 to 7 days threatens the cartilage. Unless it is minor and settles fast, lift the flap and clean it out.',
        'Positive margin after a flap: tell the tumor surgeon, keep the map, and do not plan revision until the edge is clear.',
        'Secondary procedures after a forehead flap are common. Tell the patient before the first one.',
        'Most papers here are single-surgeon, retrospective series. They show what is possible, not which repair is best.',
    ],
    sections: [
        {
            id: 'trouble',
            n: '4.1',
            title: 'Flap, rim and lid trouble',
            blocks: [
                {
                    t: 'table',
                    head: ['What you see', 'Likely cause', 'First move'],
                    rows: [
                        ['**Pale or dusky flap tip on the table**', 'Tension, kinked pedicle, over-thinning', 'Release sutures. Undo the turn and set it again. Return the flap to its bed if color does not come back. [[src|Reasoning]]'],
                        ['**Swelling under a forehead flap**', 'Hematoma, the most common complication in Baker’s experience', 'Evacuate it and scrape out the clot. It may only be found at division. [[src|Baker ch. 13]]'],
                        ['**Redness and pus at 5 to 7 days**', 'Infection reaching the cartilage', 'Unless very minor and settling fast on antibiotics: lift the flap, remove cartilage that has not healed in, replace it 6 to 8 weeks later. [[src|Menick 2014]]'],
                        ['**Dark skin edge at 2 to 7 days**', 'Partial necrosis', 'Wait for it to declare itself. Keep it moist and clean. Do not cut early. [[src|Reasoning]]'],
                        ['**Rim riding up over months**', 'Too little cartilage or lining, scar contraction [[src|Baker ch. 18]]', 'Release the scar and add cartilage, or use a composite ear graft for a small rim gap. [[src|Chen 2018]]'],
                        ['**Bulging flap**', 'Trap-door scar, or fat left behind', 'Wait, then thin and contour it at about 3 months. [[src|Baker ch. 18]]'],
                        ['**Lid pulled down**', 'Vertical tension, no fixation', 'On the table: undo and fix higher. Later: treat early, before the scar is fixed. [[src|Baker ch. 20]]'],
                        ['**Brow does not rise**', 'Temporal branch injury, or local anesthetic', 'Wait for the anesthetic to wear off, then compare with the note made before surgery. [[src|Reasoning]]'],
                    ],
                },
                {
                    t: 'figure',
                    src: 'images/quiz/skin-cancer-recon/fig-hang.svg',
                    alt: 'Front view of the midface with fixation points marked on the inferior orbital rim and beside the nose.',
                    label: 'Before you blame the flap, check these points',
                    cap: 'Schematic. A lid that sits low on the table usually means one of these sutures is missing or loose. [[src|Reasoning]]',
                },
                { t: 'h', x: 'Composite graft for a small rim gap' },
                { t: 'p', x: 'A composite graft is skin and cartilage taken together from the ear. For the ala, Chen finds it best at 1 cm or less, and cites failure in more than half of full-thickness defects over 1.5 cm. [[src|Chen 2018]] Baker describes it for the columella: up to 1.5 cm, in nonsmokers only, chilled for 3 days. [[src|Baker ch. 18]]' },
                { t: 'h', x: 'Smoking and blood thinners' },
                { t: 'ul', items: [
                    'Woodard: complications in 6 of 19 smokers against 4 of 189 nonsmokers after small nasal repairs. [[src|Woodard 2011]]',
                    'Paddack: 5 of 6 failed forehead or nasolabial flaps were in smokers, but with only 6 failures the difference was not significant. [[src|Paddack 2012]]',
                    'Weathers continues anticoagulants for nasal repair, but does not raise a forehead flap in a patient taking clopidogrel. [[src|Weathers 2013]] Agree this with whoever prescribed the drug. [[src|Reasoning]]',
                ] },
                { t: 'check', id: 'c1', q: 'The end of a forehead flap turns white as you place the last sutures. What do you do, in order?', a: 'Remove the last sutures, look for tension and a twisted pedicle, and wait for color. If it does not return, set the flap again with less thinning or less reach, or return it to the forehead.' },
                { t: 'check', id: 'c2', q: 'Day 6 after a forehead flap with ear cartilage: warm, red, draining. Why are antibiotics alone usually not enough?', a: 'Cartilage that has not yet healed in has no blood supply, and infection can spread through the whole framework. Unless it is very minor and settles fast, lift the flap and remove that cartilage.' },
                { t: 'practice', refs: ['skin-cancer-recon:q34', 'skin-cancer-recon:q35'] },
            ],
            drill: [{ m: 'skin-cancer-recon', c: ['trouble'] }],
        },
        {
            id: 'positive',
            n: '4.2',
            title: 'The margin comes back positive',
            ref: ['Head_and_Neck/Cutaneous head and neck melanoma is staged by Breslow depth and sentinel lymph node biopsy'],
            blocks: [
                { t: 'p', x: 'This is the event the whole first chapter tries to prevent. If a repair has been done, four steps keep it from getting worse. No paper read here gives a protocol. [[src|Reasoning]]' },
                {
                    t: 'steps',
                    items: [
                        { n: '1', x: '**Read the report with the tumor surgeon.** In situ or invasive? Side or deep edge? Which numbered segment?' },
                        { n: '2', x: '**Find that edge.** Use the map, the photographs and the operative note, which should say where each wound edge was moved.' },
                        { n: '3', x: '**Re-excise with the flap in mind.** Open the nearest suture line first. Expect to lose part of the flap if the edge lies under it.' },
                        { n: '4', x: '**Cover simply this time.** Graft or dressing until permanent sections are clear.' },
                    ],
                    cap: 'Reasoning, for discussion with your team.',
                },
                { t: 'call', k: 'pearl', label: 'Make step 2 possible', blocks: [{ t: 'p', x: 'Photograph the open defect with a ruler and with 12 o’clock marked, before any flap is cut. Write in the note which way each edge moved. [[src|Reasoning]]' }] },
                { t: 'h', x: 'If the report is upgraded to invasive' },
                { t: 'p', x: 'In the studies Kwon reviewed, 21% of in situ biopsies on average proved invasive once the whole lesion was examined. [[src|Kwon 2011]] The central specimen therefore always goes for permanent sections. [[src|Kwon 2011]] A new depth can change the margin and raise the question of sentinel node biopsy; the scalp guide, section 1.1, has the table.' },
                { t: 'h', x: 'Watching the site' },
                { t: 'p', x: 'Baker’s reason for simple repair in high-risk melanoma is surveillance: a graft or a direct scar hides less than a thick flap. [[src|Baker ch. 20]] A flap can be done later, once recurrence has become unlikely.' },
                { t: 'check', id: 'c1', q: 'What two things, recorded before the flap is cut, make a positive margin easier to find later?', a: 'A photograph of the defect with orientation marked, and the numbered margin map. The note should also say which way each edge was moved.' },
                { t: 'check', id: 'c2', q: 'A lesion biopsied as melanoma in situ comes back invasive after full excision. What two decisions reopen?', a: 'The margin width and whether to offer sentinel lymph node biopsy.' },
                { t: 'practice', refs: ['skin-cancer-recon:q2', 'skin-cancer-recon:q36'] },
            ],
            drill: [{ m: 'skin-cancer-recon', c: ['positive'] }],
        },
        {
            id: 'evidence',
            n: '4.3',
            title: 'How strong is the evidence?',
            blocks: [
                { t: 'p', x: 'Read this before a discussion in the room. For each number, ask who was counted, what was compared, and how many events there were.' },
                {
                    t: 'table', wide: true,
                    head: ['Study', 'What it found', 'Why to be careful'],
                    rows: [
                        ['**Baker’s Michigan series**', '147 patients with forehead flaps, 1993 to 1999: 79 (54%) had a secondary procedure. [[src|Baker ch. 13]]', 'Counts choices by surgeon and patient, not failures.'],
                        ['**Paddack 2012**', '107 flaps (82 forehead, 25 nasolabial): 6 failed, 5.6%. [[src|Paddack 2012]]', 'Six events cannot show or exclude an effect of smoking.'],
                        ['**Gourishetti 2021**', '1,438 forehead flaps in a national database: 5.2% had a complication within 30 days. [[src|Gourishetti 2021]]', 'The database does not record flap necrosis, the outcome you care about most.'],
                        ['**David 2019**', '320 grafts: 33.4% had a complication, 3.1% were lost completely. [[src|David 2019]]', 'Retrospective. Mostly partial, superficial loss. Wound care varied.'],
                        ['**Woodard 2011**', '213 small nasal defects: nasal obstruction in 1.4% overall. [[src|Woodard 2011]]', 'The benefit of cartilage rests on comparison with an older series.'],
                        ['**Singh 2003**', '245 repairs, of which 31% broke the unit rule. 85% of those patients were rated excellent. [[src|Singh 2003]]', 'Rated by the surgeon and patient, not blinded, no comparison group.'],
                        ['**Jacono 2014**', '88 cheek flaps: edge necrosis in nonsmokers 23% subcutaneous, 0% deep plane. [[src|Jacono 2014]]', 'Deep flaps came later in one surgeon’s career. Tiny areas were counted.'],
                    ],
                },
                { t: 'h', x: 'Where the sources disagree on size' },
                {
                    t: 'table',
                    head: ['Repair', 'Baker', 'Others'],
                    rows: [
                        ['Skin graft', 'Thin zones, 5 mm or more from the rim [[src|Baker ch. 18]]', 'Under 2 cm [[src|Weathers 2013]]; on the ala, 1 cm or less [[src|Chen 2018]]'],
                        ['Healing by itself, nose', 'Avoid on the ala, even at 1 cm [[src|Baker ch. 18]]', 'Under 5 mm, in a hollow [[src|Dibelius 2017]]'],
                        ['Forehead or cheek flap needed', 'Over 2 cm wide [[src|Baker ch. 13]]', 'Over 1.5 cm, or when cartilage or lining is needed [[src|Menick 2014]]'],
                        ['Composite ear graft', '1.5 cm or less, on the columella [[src|Baker ch. 18]]', '1 cm or less [[src|Dibelius 2017]] [[src|Chen 2018]]'],
                    ],
                },
                { t: 'call', k: 'pearl', label: 'A fair summary', blocks: [{ t: 'p', x: 'The anatomy and the steps are well described. Which of two reasonable repairs gives the better nose or cheek has hardly been tested. That leaves room for the surgeon’s experience, and for the patient’s wishes about the number of operations.' }] },
                { t: 'check', id: 'c1', q: 'A resident says "smoking does not matter, Paddack showed no difference." How do you answer?', a: 'There were 6 failures, and 5 were in smokers. The study was too small to find a difference. No proof of effect is not proof of no effect.' },
                { t: 'check', id: 'c2', q: 'Why can the national database not tell you the risk of losing a forehead flap?', a: 'It does not record flap necrosis, and it stops at 30 days.' },
                { t: 'practice', refs: ['skin-cancer-recon:q37', 'skin-cancer-recon:q38'] },
            ],
            drill: [{ m: 'skin-cancer-recon', c: ['evidence'] }],
        },
    ],
};
(window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || {})['skin-cancer-recon/backup'] = window.__QUIZ_CHAPTER;
