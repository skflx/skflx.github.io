(function () {
/* =================================================================
   Scalp Reconstruction After Melanoma Excision
   OKSAT · Facial Plastics & Recon Module
   ================================================================= */
/* Companion question module of the Interactive learning guide `scalp-reconstruction`.
   Concept keys match the guide's section ids, so every drill row resolves one
   to one. Source disagreements: plans/2026-12-23-operative-guides-source-conflicts.md.

   Draft: the owner verifies. */

const IMG = 'images/oksat/scalp-reconstruction/';
const ABS = ' (abstract read, not the full paper)';

const meta = {
    title: 'Scalp Melanoma\nReconstruction',
    subtitle:
        'Rapid-fire questions for the operation: margin and nodes, close or wait, flap size and pedicle, scoring, bare bone, and the backup. Each concept matches a section of the Interactive learning guide.',
    kicker: 'Self-Assessment · Facial Plastics & Recon Module',
    id: 'scalp-reconstruction',
    sources: [
        // full text or relevant sections read
        'Hoffmann JF. Reconstruction of the scalp. In: Baker SR, ed. Local Flaps in Facial Reconstruction, 3rd ed. Elsevier, 2014, Ch. 24 (text read; figures not checked) [Baker]',
        'Desai SC, Sand JP, Sharon JD, et al. Scalp reconstruction: an algorithmic approach and systematic review. JAMA Facial Plast Surg 2015;17:56–66. doi:10.1001/jamafacial.2014.889 (one algorithm figure not checked) [Desai 2015]',
        'Amaral T, Ottaviano M, Arance A, et al. Cutaneous melanoma: ESMO clinical practice guideline. Ann Oncol 2025;36:10–30. doi:10.1016/j.annonc.2024.11.006 (surgical sections read) [ESMO 2025]',
        'Leilabadi SN, Chen A, Tsai S, et al. Update and review on the surgical management of primary cutaneous melanoma. Healthcare 2014;2:234–249. doi:10.3390/healthcare2020234 [Leilabadi 2014]',
        'Kwon SY, Miller SJ. Mohs surgery for melanoma in situ. Dermatol Clin 2011;29:175–183. doi:10.1016/j.det.2011.01.001 [Kwon 2011]',
        'Dim-Jamora KC, Perone JB. Management of cutaneous tumors with Mohs micrographic surgery. Semin Plast Surg 2008;22:247–256. doi:10.1055/s-0028-1095884 [Dim-Jamora 2008]',
        // abstract only
        'Wong SL, Faries MB, Kennedy EB, et al. Sentinel lymph node biopsy and management of regional lymph nodes in melanoma: ASCO–SSO guideline update. J Clin Oncol 2018;36:399–413. doi:10.1200/JCO.2017.75.7724' + ABS + ' [ASCO 2018]',
        'Hayes AJ, Maynard L, Coombes G, et al. Wide versus narrow excision margins for high-risk primary cutaneous melanomas. Lancet Oncol 2016;17:184–192. doi:10.1016/S1470-2045(15)00482-9' + ABS + ' [Hayes 2016]',
        'Moncrieff MD, Gyorki D, Saw R, et al. 1 versus 2-cm excision margins for pT2–pT4 primary cutaneous melanoma (MelMarT). Ann Surg Oncol 2018;25:2541–2549. doi:10.1245/s10434-018-6470-1' + ABS + ' [Moncrieff 2018]',
        'Faries MB, Thompson JF, Cochran AJ, et al. Completion dissection or observation for sentinel-node metastasis in melanoma. N Engl J Med 2017;376:2211–2222. doi:10.1056/NEJMoa1613210' + ABS + ' [MSLT-II 2017]',
        'Felton S, Taylor RS, Srivastava D. Excision margins for melanoma in situ on the head and neck. Dermatol Surg 2016;42:327–334. doi:10.1097/DSS.0000000000000648' + ABS + ' [Felton 2016]',
        'Sparks DS, Read T, Lonne M, et al. Primary cutaneous melanoma of the scalp: patterns of recurrence. J Surg Oncol 2017;115:449–454. doi:10.1002/jso.24535' + ABS + ' [Sparks 2017]',
        'Cappello ZJ, Augenstein AC, Potts KL, et al. Sentinel lymph node status in patients with melanoma of the scalp. Laryngoscope 2013;123:1411–1415. doi:10.1002/lary.23793' + ABS + ' [Cappello 2013]',
        'Carmichael H, King BBT, Friedman C, et al. Occipital and posterior auricular sentinel lymph nodes in scalp melanoma. J Surg Oncol 2019;120:1470–1475. doi:10.1002/jso.25715' + ABS + ' [Carmichael 2019]',
        'David AP, Miller MQ, Park SS, et al. Early vs delayed graft reconstruction of Mohs micrographic surgery defects. JAMA Facial Plast Surg 2019;21:89–94. doi:10.1001/jamafacial.2018.1204' + ABS + ' [David 2019]',
        // not primary sources
        'Operating-room study outline, machine-drafted for the site owner, 2026 (unpublished; not a primary source, and not checked against a paper here) [Study doc]',
        'Inferred by this guide from the anatomy it cites; no source read here states it [Reasoning]',
    ],
};

const DOMAINS = {
    why:       { label: 'Why Operate',        color: '#7A5A3A', hex: 'rgba(122,90,58,0.14)' },
    steps:     { label: 'Critical Steps',     color: '#2F6E6A', hex: 'rgba(47,110,106,0.14)' },
    backup:    { label: 'Backup Plan',        color: '#A0635E', hex: 'rgba(160,99,94,0.14)' },
    synthesis: { label: 'Synthesis Case',     color: '#7A3F4F', hex: 'rgba(122,63,79,0.14)' },
};

const CONCEPTS = {
    'melanoma':     { label: 'Margin, Depth, Nodes',       domain: 'why' },
    'wait':         { label: 'Close Now or Wait',          domain: 'why' },
    'choose':       { label: 'Match the Closure',          domain: 'why' },

    'planes':       { label: 'Planes & Vessels',           domain: 'steps' },
    'design':       { label: 'Flap Design',                domain: 'steps' },
    'raise':        { label: 'Raise, Score, Close',        domain: 'steps' },
    'bone':         { label: 'Grafts & Bare Bone',         domain: 'steps' },

    'bailout':      { label: 'Trouble in the Room',        domain: 'backup' },
    'aftercare':    { label: 'Trouble Afterwards',         domain: 'backup' },
    'defend':       { label: 'The Evidence',               domain: 'backup' },

    'case-vertex':  { label: 'Case: Vertex Defect',        domain: 'synthesis' },
};

const ITEMS = [
    // ------------------------------------------------------------ Why operate
    {
        id: 'q1', type: 'recall', section: 'Why Operate',
        stem: 'Give the clinical excision margin for melanoma in situ, up to 1 mm, over 1 to 2 mm, and over 2 mm.',
        answer: '**In situ:** 0.5 cm.\n**Up to 1 mm:** 1 cm.\n**Over 1 to 2 mm:** 1 cm (ESMO) or 1 to 2 cm (American scheme).\n**Over 2 mm:** 2 cm.',
        brief: 'Half, one, one or two, two.',
        detailed: 'ESMO gives 1 cm up to 2 mm [ESMO 2025]. The 1 to 2 cm band comes from the American scheme as quoted in 2014 [Leilabadi 2014]; check the current version.\n\nCaveat: margins on the face and scalp are often narrowed for function. That is a joint decision, not a rule.\n\nPearl: margin is measured **clinically**, in centimeters, before the specimen shrinks.',
        concepts: ['melanoma'],
    },
    {
        id: 'q2', type: 'mcq', section: 'Why Operate',
        stem: 'A scalp melanoma is 0.7 mm thick and not ulcerated. What do both guidelines say about sentinel node biopsy?',
        options: [
            { id: 'a', text: 'Recommended for every patient' },
            { id: 'b', text: 'Recommended only if the scalp is involved' },
            { id: 'c', text: 'Not routinely recommended' },
            { id: 'd', text: 'Replaced by elective neck dissection' },
        ],
        correct: 'c',
        brief: 'Under 0.8 mm without ulceration is T1a: not routine.',
        detailed: 'T1a: not routine. T1b: discuss. Over 1.0 mm: recommended [ESMO 2025]. The 2018 guideline agrees but words T4 as "may be recommended" [ASCO 2018].\n\nPearl: ulceration moves a thin tumor from "no" to "discuss".',
        concepts: ['melanoma'],
    },
    {
        id: 'q3', type: 'recall', section: 'Why Operate',
        stem: 'Which node groups can a scalp melanoma drain to, and what does that mean for draping?',
        answer: '**Parotid, posterior auricular, occipital, and cervical** (level II often).\nDrape the face, ear, occiput and neck, and map before the excision.',
        brief: 'Front, behind the ear, back, and neck. Prepare all of them.',
        detailed: 'Level II was the most common site (48%), and 26% of patients had a node behind the ear or at the occiput [Carmichael 2019].\n\nPearl: the node you did not drape for is the one that lights up.',
        explanationImage: IMG + 'head-nodes.svg',
        explanationImageAlt: 'Labels for parotid, posterior auricular, occipital and cervical nodes (schematic)',
        concepts: ['melanoma'],
    },
    {
        id: 'q4', type: 'mcq', section: 'Why Operate',
        stem: 'Margins are pending on a scalp melanoma. Which closure makes a positive margin hardest to re-excise?',
        options: [
            { id: 'a', text: 'Large rotation flap' },
            { id: 'b', text: 'Split-thickness skin graft' },
            { id: 'c', text: 'Dermal regeneration template' },
            { id: 'd', text: 'Primary linear closure' },
        ],
        correct: 'a',
        brief: 'A flap moves the edge and hides the bed.',
        detailed: 'Recurrence beneath flaps may be hard to detect, so multiple flaps wait for confidently clear margins [Baker].\n\nPearl: before clearance, use only what you can **lift off or follow**.',
        concepts: ['wait'],
    },
    {
        id: 'q5', type: 'recall', section: 'Why Operate',
        stem: 'Someone says: "Just send a frozen section." Give two reasons for caution in melanoma.',
        answer: '1. Freezing distorts melanocytes, so they are hard to tell from normal ones.\n2. Routine vertical sections sample under 1% of the edge.\nPermanent sections remain the reference standard.',
        brief: 'Poor cells, tiny sample.',
        detailed: 'Sampling [Dim-Jamora 2008]. Reported sensitivity and specificity ranged from 100% and 90% in one study to 59% and 81% in another [Kwon 2011].\n\nCaveat: these data are from melanoma in situ.\n\nPearl: a negative frozen section answers only for the slice that was cut.',
        concepts: ['wait', 'defend'],
    },
    {
        id: 'q6', type: 'mcq', section: 'Why Operate',
        stem: 'Which scalp defect is most suited to primary closure?',
        options: [
            { id: 'a', text: '5 cm at the vertex' },
            { id: 'b', text: '2.5 cm at the temple' },
            { id: 'c', text: '4 cm in a radiated field' },
            { id: 'd', text: '6 cm with bare bone' },
        ],
        correct: 'b',
        brief: 'Small, and in loose scalp.',
        detailed: 'Up to about 3 cm may close primarily with wide subgaleal undermining [Baker].\n\nCaveat: the other common algorithm uses area, with its first cut at 9 cm² [Desai 2015].\n\nPearl: site can overrule size in either direction.',
        concepts: ['choose'],
    },
    {
        id: 'q7', type: 'recall', section: 'Why Operate',
        stem: 'What four facts push a scalp defect toward a free flap?',
        answer: '1. Very large size.\n2. Radiation, past or planned.\n3. Bare bone or exposed dura with no local cover.\n4. Local pedicles already cut by earlier scars.',
        brief: 'Big, radiated, bare, or already operated.',
        detailed: 'Free flaps tolerate postoperative radiation [Baker], and the 2015 algorithm sends radiated medium and large defects to free tissue [Desai 2015]. Latissimus with a skin graft is the most used; anterolateral thigh is the main alternative.\n\nPearl: a free flap planned first is easier than one planned after a local flap has died.',
        concepts: ['choose'],
    },
    // ------------------------------------------------------------ Critical steps
    {
        id: 'q8', type: 'mcq', section: 'Critical Steps',
        stem: 'In which layer is a scalp flap normally raised?',
        options: [
            { id: 'a', text: 'Between skin and galea' },
            { id: 'b', text: 'Between pericranium and bone' },
            { id: 'c', text: 'Within the temporalis muscle' },
            { id: 'd', text: 'Between galea and pericranium' },
        ],
        correct: 'd',
        brief: 'The loose areolar layer: nearly bloodless, and it leaves a graftable bed.',
        detailed: 'The vessels travel with the flap, at or just above the galea [Baker] [Desai 2015].\n\nPearl: what you leave behind matters as much as what you lift. Pericranium is your backup.',
        explanationImage: IMG + 'layers-plane.svg',
        explanationImageAlt: 'Flap plane in the loose areolar layer beneath the galea and vessels (schematic)',
        concepts: ['planes'],
    },
    {
        id: 'q9', type: 'recall', section: 'Critical Steps',
        stem: 'Name the five arteries of the scalp from front to back, and say which carotid each comes from.',
        answer: '**Supratrochlear, supraorbital:** internal carotid, through the ophthalmic.\n**Superficial temporal, posterior auricular, occipital:** external carotid.',
        brief: 'Two in front from the internal, three behind from the external.',
        detailed: 'Few vessels cross the midline, so a flap that must cross it may need a delay [Baker].\n\nPearl: choose the artery first, then draw the flap around it.',
        explanationImage: IMG + 'head-arteries.svg',
        explanationImageAlt: 'Scalp arteries on a side view of the head (schematic)',
        concepts: ['planes'],
    },
    {
        id: 'q10', type: 'mcq', section: 'Critical Steps',
        stem: 'A scalp defect is 5 cm wide. How long should the border of a single rotation flap be?',
        options: [
            { id: 'a', text: '5 to 8 cm' },
            { id: 'b', text: '10 to 15 cm' },
            { id: 'c', text: '20 to 30 cm' },
            { id: 'd', text: '40 to 50 cm' },
        ],
        correct: 'c',
        brief: 'Four to six times the width.',
        detailed: 'Both sources give 4 to 6 times [Baker] [Desai 2015].\n\nCaveat: this is experience, not measurement.\n\nPearl: if the flap looks embarrassingly large on the skin, it is about right.',
        concepts: ['design'],
    },
    {
        id: 'q11', type: 'recall', section: 'Critical Steps',
        stem: 'Draw rotation, O-to-Z, pinwheel and three-flap repairs. When do you choose each?',
        answer: '**Rotation:** most defects with room for one long arc.\n**O-to-Z:** vertex; two opposing flaps share tension.\n**Pinwheel:** central defects; three flaps turn the same way.\n**Three-flap (Orticochea):** large defects, up to about 9 × 12 cm.',
        brief: 'One, two, three, then the whole scalp.',
        detailed: 'More flaps mean less tension on each, and more scars [Baker].\n\nPearl: every extra flap needs its **own** pedicle.',
        explanationImage: IMG + 'flaps-cuts.svg',
        explanationImageAlt: 'Incisions for rotation, O-to-Z, pinwheel and three-flap repairs (schematic)',
        concepts: ['design'],
    },
    {
        id: 'q12', type: 'mcq', section: 'Critical Steps',
        stem: 'How should galeal releasing cuts be made?',
        options: [
            { id: 'a', text: 'From below, across the pull, galea only' },
            { id: 'b', text: 'From below, along the pull, into the fat' },
            { id: 'c', text: 'From above, across the pull, skin only' },
            { id: 'd', text: 'From above, along the pull, down to bone' },
        ],
        correct: 'a',
        brief: 'Underside, across the tension, and stop at the vessels.',
        detailed: 'The vessels lie immediately superficial to the galea [Baker]. Spacing is given as 15 to 20 mm [Desai 2015] or about 1 cm [Study doc]; nothing read here compares them.\n\nPearl: score until it **gives**, not until you have made a set number.',
        explanationImage: IMG + 'layers-scoring.svg',
        explanationImageAlt: 'Scoring cuts from the deep side through galea only (schematic)',
        concepts: ['raise'],
    },
    {
        id: 'q13', type: 'recall', section: 'Critical Steps',
        stem: 'The flap is short of the far edge. List your moves in order, from safest to riskiest.',
        answer: '1. Undermine the surrounding scalp more widely.\n2. Score the galea.\n3. Stretch and wait (cycles of traction).\n4. Raise a second flap, or graft the gap.\n5. Back-cut, last, with the artery identified.',
        brief: 'Widen, score, stretch, add, and only then back-cut.',
        detailed: 'Back-cuts and excising a standing cone both narrow the pedicle [Baker].\n\nPearl: every move before the back-cut is reversible.',
        concepts: ['raise', 'bailout'],
    },
    {
        id: 'q14', type: 'mcq', section: 'Critical Steps',
        stem: 'A bald patient has a vertex defect with healthy pericranium and a high risk of local recurrence. No radiation is planned. Which first closure fits best?',
        options: [
            { id: 'a', text: 'Three-flap repair of the whole scalp' },
            { id: 'b', text: 'Split-thickness skin graft' },
            { id: 'c', text: 'Tissue expansion' },
            { id: 'd', text: 'Latissimus dorsi free flap' },
        ],
        correct: 'b',
        brief: 'It takes on pericranium, shows recurrence early, and burns no flap.',
        detailed: 'The bald vertex is one of the best sites for a graft, and grafting first is favored when recurrence is likely [Baker].\n\nPearl: a graft is not a lesser operation here. It is **surveillance**.',
        concepts: ['bone', 'choose'],
    },
    {
        id: 'q15', type: 'recall', section: 'Critical Steps',
        stem: 'The pericranium is gone. Give four ways to cover the bone.',
        answer: '1. Rotate scalp over it and graft the donor site.\n2. Pericranial or temporoparietal fascia flap, then a graft.\n3. Burr the outer table to bleeding diploe, or place a dermal template, then graft later.\n4. Free flap.',
        brief: 'Flap, fascia, burr or template, free flap.',
        detailed: 'Sources differ on burring: Baker sees some benefit [Baker]; Desai also reports authors who find poor healing and an unacceptable risk [Desai 2015].\n\nPearl: bone needs blood from **outside** or from its own diploe. Choose one.',
        concepts: ['bone'],
    },
    // ------------------------------------------------------------ Backup plan
    {
        id: 'q16', type: 'mcq', section: 'Backup Plan',
        stem: 'The rotated flap covers the bone, but its donor site will not close. Pericranium there is intact. Best move?',
        options: [
            { id: 'a', text: 'Pull the flap back to share the gap' },
            { id: 'b', text: 'Close it tight with retention sutures' },
            { id: 'c', text: 'Back-cut until both wounds meet' },
            { id: 'd', text: 'Skin graft the donor site' },
        ],
        correct: 'd',
        brief: 'The important area is covered. The donor bed takes a graft.',
        detailed: 'A graft or secondary intention is standard for the secondary defect [Baker].\n\nPearl: move the problem to where it is **easy to solve**.',
        concepts: ['bailout'],
    },
    {
        id: 'q17', type: 'recall', section: 'Backup Plan',
        stem: 'The flap tip turns white as you tie the last sutures. What do you do?',
        answer: '1. Release the tension: remove the tight sutures.\n2. Look for a kink or pressure at the base.\n3. Undermine or score more, then reset.\n4. If it stays pale, leave a gap and graft it.',
        brief: 'Take the tension off before anything else.',
        detailed: 'This order follows from the anatomy of a random tip on an axial base; no trial tests it [Reasoning].\n\nPearl: a gap heals. A dead tip leaves a bigger gap.',
        concepts: ['bailout'],
    },
    {
        id: 'q18', type: 'mcq', section: 'Backup Plan',
        stem: 'Six hours after a large scalp flap, the flap is tense, painful and lifted. First action?',
        options: [
            { id: 'a', text: 'Apply a tighter dressing' },
            { id: 'b', text: 'Aspirate it in clinic later' },
            { id: 'c', text: 'Evacuate the hematoma now' },
            { id: 'd', text: 'Start a broad antibiotic' },
        ],
        correct: 'c',
        brief: 'A clot separates the flap from its bed and raises its tension.',
        detailed: 'Wide subgaleal undermining leaves a large potential space, and scoring slightly raises hematoma risk [Desai 2015].\n\nPearl: pain and tension come before color change.',
        concepts: ['aftercare'],
    },
    {
        id: 'q19', type: 'recall', section: 'Backup Plan',
        stem: 'Final pathology shows a positive peripheral margin. How does your next step differ after a skin graft and after a rotation flap?',
        answer: '**After a graft:** the original edge is still there. Re-excise it, then reconstruct.\n**After a rotation flap:** the edge has moved. Review orientation, photographs and pathology with the oncologic team; re-excision may have to include the flap.',
        brief: 'The graft keeps the map. The flap scrambles it.',
        detailed: 'This is the practical reason to delay flaps until margins are final [Baker] [Desai 2015].\n\nPearl: photograph and mark the edge before you move **anything**.',
        concepts: ['aftercare', 'wait'],
    },
    {
        id: 'q20', type: 'mcq', section: 'Backup Plan',
        stem: 'A series reports worse disease-free survival after subgaleal than supragaleal excision of scalp melanoma. What is the main threat to that conclusion?',
        options: [
            { id: 'a', text: 'Too many patients were randomized' },
            { id: 'b', text: 'Deeper tumors were cut deeper' },
            { id: 'c', text: 'Survival was measured too often' },
            { id: 'd', text: 'All excisions used the same plane' },
        ],
        correct: 'b',
        brief: 'Confounding by indication.',
        detailed: 'The finding held on multivariable analysis (P = .032) in 107 retrospective patients [Sparks 2017]. Adjustment cannot remove what was not recorded.\n\nPearl: when surgeons choose the exposure, ask **why** they chose it.',
        concepts: ['defend'],
    },
    {
        id: 'q21', type: 'recall', section: 'Backup Plan',
        stem: 'A sentinel node is positive. What did the randomized trial of completion dissection show, and what is the cost of observing?',
        answer: '**Melanoma-specific survival:** no difference (86% in both arms at 3 years).\n**Dissection:** better regional control (92% against 77%), more lymphedema (24% against 6%).\nObservation needs regular nodal ultrasound.',
        brief: 'Same survival, better local control, more swelling.',
        detailed: '1934 patients in the main analysis [MSLT-II 2017].\n\nCaveat: the abstract gives no separate result for the scalp, where drainage is less predictable.\n\nPearl: observation is a **program**, not an absence of treatment.',
        concepts: ['defend', 'melanoma'],
    },
    // ------------------------------------------------------------ Case
    {
        id: 'q22', type: 'mcq', section: 'Synthesis Case',
        stem: 'Constructed case. A 68-year-old has a 2.6 mm melanoma at the vertex, no enlarged nodes and no earlier radiation. Which plan fits the guidelines?',
        options: [
            { id: 'a', text: '1 cm margin, then nodes only if swollen' },
            { id: 'b', text: '3 cm margin with elective neck dissection' },
            { id: 'c', text: '0.5 cm margin with frozen sections' },
            { id: 'd', text: '2 cm margin with sentinel node biopsy' },
        ],
        correct: 'd',
        brief: 'Over 2 mm: 2 cm. Over 1 mm: map the node.',
        detailed: 'Do both in the same operation when possible [ESMO 2025].\n\nPearl: a 2 cm margin round a 1 cm lesion makes a **5 cm** defect. Do the sum before you consent.',
        concepts: ['case-vertex', 'melanoma'],
    },
    {
        id: 'q23', type: 'recall', section: 'Synthesis Case',
        stem: 'Same patient. The defect is 5 cm at the vertex, pericranium is intact and margins are pending. State your plan for today, your plan for later, and why.',
        answer: '**Today:** split-thickness skin graft, dermal template or dressing on the pericranium.\n**Later:** if margins are clear and the patient wants hair-bearing cover, two or three rotation flaps, or expansion.\n**Why:** a flap now would hide and move an edge that may need re-excision.',
        brief: 'Removable cover now, flap when the margin is final.',
        detailed: 'If radiation is likely, say so now: a skin graft breaks down under it, so plan vascularized cover [Baker].\n\nPearl: give the plan as **today, later, because**.',
        concepts: ['case-vertex', 'wait', 'choose'],
    },
    {
        id: 'q24', type: 'mcq', section: 'Synthesis Case',
        stem: 'Same patient. The deep margin is close, so pericranium is removed as well. Bone is exposed over 5 cm. What changes?',
        options: [
            { id: 'a', text: 'A skin graft placed on bone is no longer reliable' },
            { id: 'b', text: 'Primary closure becomes the most reliable option' },
            { id: 'c', text: 'A vacuum dressing should be started immediately' },
            { id: 'd', text: 'Nothing changes, since cortical bone accepts grafts' },
        ],
        correct: 'a',
        brief: 'The graft has lost its bed.',
        detailed: 'Move to vascularized tissue, or burr or template and stage it [Desai 2015]. A vacuum dressing is contraindicated while tumor may remain [Desai 2015].\n\nPearl: ask the ablative surgeon one question: **"Did the pericranium stay?"**',
        concepts: ['case-vertex', 'bone', 'bailout'],
    },
];

const __mod = { meta, DOMAINS, CONCEPTS, ITEMS };
window.__MCQ_MODULE = __mod;
(window.OKSAT_MODULES = window.OKSAT_MODULES || {})['scalp-reconstruction'] = __mod;
})();
