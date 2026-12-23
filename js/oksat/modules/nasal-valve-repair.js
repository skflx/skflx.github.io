(function () {
/* =================================================================
   Septoplasty, Nasal Valve Repair & Turbinate Reduction
   OKSAT · Facial Plastics & Recon Module
   ================================================================= */
/* Companion question module of the Interactive learning guide `nasal-valve-repair`.
   Concept keys match the guide's section ids, so every drill row resolves one
   to one. Source disagreements: plans/2026-12-23-operative-guides-source-conflicts.md.

   Draft: the owner verifies. */

const IMG = 'images/oksat/nasal-valve-repair/';
const ABS = ' (abstract read, not the full paper)';

const meta = {
    title: 'Septoplasty &\nNasal Valve Repair',
    subtitle:
        'Rapid-fire questions for the operation: find the site that fails, match the graft, choose the cartilage, protect the strut, and know the backup. Each concept matches a section of the Interactive learning guide.',
    kicker: 'Self-Assessment · Facial Plastics & Recon Module',
    id: 'nasal-valve-repair',
    sources: [
        // full text read
        'Ji KSY, Krane NA. Surgical treatment of dynamic nasal collapse. Facial Plast Surg 2022;38:339–346. doi:10.1055/a-1825-2610 [Ji 2022]',
        'Samra S, Steitz JT, Hajnas N, Toriumi DM. Surgical management of nasal valve collapse. Otolaryngol Clin North Am 2018;51:929–944. doi:10.1016/j.otc.2018.05.009 [Samra 2018]',
        'Gunter JP, Landecker A, Cochran CS. Frequently used grafts in rhinoplasty: nomenclature and analysis. Plast Reconstr Surg 2006;118:14e–29e. doi:10.1097/01.prs.0000221222.15451.fc (text read; figures not checked) [Gunter 2006]',
        'Lupa MD, Antunes MB, Becker SS, Becker DG. Septoplasty. In: Atlas of Endoscopic Sinus and Skull Base Surgery, 2nd ed. Elsevier, 2019, Ch. 1 [Lupa 2019]',
        'Liyanage D, Vayalapra S, Murdeshwar H, et al. Autologous vs irradiated homologous costal cartilage grafts for dorsal augmentation rhinoplasty: a systematic review and meta-analysis. Aesthet Surg J Open Forum 2025;7:ojae122. doi:10.1093/asjof/ojae122 [Liyanage 2025]',
        // abstract only
        'Vila PM, Jeanpierre LM, Rizzi CJ, et al. Autologous vs homologous costal cartilage grafts in dorsal augmentation rhinoplasty. JAMA Otolaryngol Head Neck Surg 2020;146:347–354. doi:10.1001/jamaoto.2019.4787' + ABS + ' [Vila 2020]',
        'Kowalski HR, von Sneidern M, Wang RS, et al. Complications of nasal tip stabilizing grafts with autologous versus irradiated homologous costal cartilage. Facial Plast Surg Aesthet Med 2024;26:775–781. doi:10.1089/fpsam.2023.0337' + ABS + ' [Kowalski 2024]',
        'Luan CW, Chen MY, Yan AZ, et al. Complications associated with irradiated homologous costal cartilage use in rhinoplasty. J Plast Reconstr Aesthet Surg 2022;75:2359–2367. doi:10.1016/j.bjps.2022.02.026' + ABS + ' [Luan 2022]',
        'Schlosser RJ, Park SS. Surgery for the dysfunctional nasal valve. Arch Facial Plast Surg 1999;1:105–110. doi:10.1001/archfaci.1.2.105' + ABS + ' [Schlosser 1999]',
        'van Egmond MMHT, Rovers MM, Hannink G, et al. Septoplasty versus non-surgical management for nasal obstruction in adults with a deviated septum. Lancet 2019;394:314–321. doi:10.1016/S0140-6736(19)30354-X' + ABS + ' [van Egmond 2019]',
        'Samarei R, Mabarian S. Septoplasty with or without inferior turbinoplasty: a randomised trial. Eur Ann Otorhinolaryngol Head Neck Dis 2020;137:277–283. doi:10.1016/j.anorl.2020.01.024' + ABS + ' [Samarei 2020]',
        'Harju T, Numminen J. Factors predictive of outcome in inferior turbinate surgery. Ear Nose Throat J 2022;101:443–448. doi:10.1177/0145561320966066' + ABS + ' [Harju 2022]',
        'Menapace DC, Carlson KD, Dragomir-Daescu D, et al. Finite element analysis of the septal cartilage L-strut. Facial Plast Surg Aesthet Med 2021;23:90–97. doi:10.1089/fpsam.2019.0012' + ABS + ' [Menapace 2021]',
        'Mau T, Mau ST, Kim DW. Cadaveric and engineering analysis of the septal L-strut. Laryngoscope 2007;117:1902–1906. doi:10.1097/MLG.0b013e3181255ec4' + ABS + ' [Mau 2007]',
        'Spataro EA, Saltychev M, Kandathil CK, et al. Outcomes of extracorporeal septoplasty and its modifications. JAMA Facial Plast Surg 2019;21:542–550. doi:10.1001/jamafacial.2019.1020' + ABS + ' [Spataro 2019]',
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
    'find-site':     { label: 'Find the Site',              domain: 'why' },
    'match-graft':   { label: 'Match the Graft',            domain: 'why' },
    'cartilage':     { label: 'Septum, Ear or Rib',         domain: 'why' },

    'septum':        { label: 'Septum & L-strut',           domain: 'steps' },
    'harvest':       { label: 'Ear & Rib Harvest',          domain: 'steps' },
    'place-grafts':  { label: 'Placing Grafts',             domain: 'steps' },
    'turbinate':     { label: 'Turbinate Reduction',        domain: 'steps' },

    'bailout':       { label: 'Trouble in the Room',        domain: 'backup' },
    'aftercare':     { label: 'Trouble Afterwards',         domain: 'backup' },
    'defend':        { label: 'The Evidence',               domain: 'backup' },

    'case-revision': { label: 'Case: Blocked Again',        domain: 'synthesis' },
};

const ITEMS = [
    // ------------------------------------------------------------ Why operate
    {
        id: 'q1', type: 'recall', section: 'Why Operate',
        stem: 'How do you separate internal from external valve collapse at the bedside?',
        answer: 'Watch quiet, then deep inspiration.\nThen support one structure at a time with a curette or wire loop:\n**Upper lateral cartilage** helps: internal valve.\n**Lateral crus** helps: external valve.',
        brief: 'Support one cartilage at a time. The one that restores airflow names the valve.',
        detailed: 'Pulling the cheek (classic Cottle) opens both valves, so it is nonspecific [Samra 2018].\n\nApplication: test after decongestion, so mucosal swelling does not mislead you.\n\nPearl: the finger that fixes the nose is standing where the graft should go.',
        concepts: ['find-site'],
    },
    {
        id: 'q2', type: 'mcq', section: 'Why Operate',
        stem: 'Which three structures bound the internal nasal valve?',
        options: [
            { id: 'a', text: 'Septum, lateral crus, nasal sill' },
            { id: 'b', text: 'Columella, alar rim, caudal septum' },
            { id: 'c', text: 'Nasal bone, perpendicular plate, middle turbinate' },
            { id: 'd', text: 'Septum, upper lateral cartilage, inferior turbinate' },
        ],
        correct: 'd',
        brief: 'Septum medially, upper lateral cartilage laterally, inferior turbinate head below.',
        detailed: 'The normal angle is 10 to 15 degrees, about 1.3 cm inside the nostril [Ji 2022].\n\nThat is why this operation has three parts: a bent septum, a weak cartilage and a large turbinate each narrow the same space.\n\nPearl: three borders, three operations.',
        explanationImage: IMG + 'middle-vault.svg',
        explanationImageAlt: 'Three cross-sections of the middle vault: normal, narrow, and widened by spreader grafts (schematic)',
        concepts: ['find-site'],
    },
    {
        id: 'q3', type: 'mcq', section: 'Why Operate',
        stem: 'The lateral crus is concave and points steeply toward the medial canthus. The rim collapses on inspiration. Which repair addresses the cause?',
        options: [
            { id: 'a', text: 'Spreader grafts between septum and upper lateral cartilages' },
            { id: 'b', text: 'Lateral crural strut grafts with repositioning of the crura' },
            { id: 'c', text: 'Butterfly graft across the caudal upper lateral cartilages' },
            { id: 'd', text: 'Columellar strut between the two medial crura' },
        ],
        correct: 'b',
        brief: 'Cephalic malposition leaves the rim empty. Strengthen the crus and move it.',
        detailed: 'Cephalic malposition is an angle under 30 degrees from the midline [Ji 2022]. The strut flattens and stiffens the crus; repositioning puts cartilage back behind the rim [Samra 2018].\n\nSpreaders and butterfly grafts treat the internal valve.\n\nPearl: a strut in the wrong place is a strong crus that still misses the rim.',
        concepts: ['match-graft'],
    },
    {
        id: 'q4', type: 'recall', section: 'Why Operate',
        stem: 'Give the problem each graft solves: spreader, alar batten, lateral crural strut, alar rim, butterfly.',
        answer: '**Spreader:** narrow internal valve angle.\n**Alar batten:** weak side wall, usually beyond the lateral crus.\n**Lateral crural strut:** weak, concave or malpositioned crus.\n**Alar rim:** mild to moderate rim collapse or notching.\n**Butterfly:** dynamic internal valve collapse, mostly in revision.',
        brief: 'Angle, wall, crus, rim, upper lateral cartilages.',
        detailed: 'Positions follow the names [Gunter 2006]; indications are from [Ji 2022] and [Samra 2018].\n\nApplication: draw the nose, then draw each graft from memory.\n\nPearl: say the **problem** first and the graft name second.',
        explanationImage: IMG + 'nose-labels.svg',
        explanationImageAlt: 'Labels for the nasal cartilages on front and side views (schematic)',
        concepts: ['match-graft'],
    },
    {
        id: 'q5', type: 'mcq', section: 'Why Operate',
        stem: 'Where is an alar batten graft placed?',
        options: [
            { id: 'a', text: 'Between the vestibular skin and the lateral crus' },
            { id: 'b', text: 'Between the dorsal septum and upper lateral cartilage' },
            { id: 'c', text: 'At the point of worst collapse, resting on the pyriform edge' },
            { id: 'd', text: 'Along the nostril margin, just above the rim skin' },
        ],
        correct: 'c',
        brief: 'It goes where the wall caves in, with its lateral end supported by bone.',
        detailed: 'A batten need not follow normal cartilage: it sits at the site of maximal collapse, from the pyriform aperture toward the midline [Gunter 2006].\n\nThe other choices describe a lateral crural strut, a spreader and a rim graft.\n\nPearl: no bony footing, no support.',
        explanationImage: IMG + 'g-batten.svg',
        explanationImageAlt: 'Alar batten graft drawn at the lateral wall, reaching the pyriform edge (schematic)',
        concepts: ['match-graft'],
    },
    {
        id: 'q6', type: 'mcq', section: 'Why Operate',
        stem: 'The septum has no usable cartilage. A long, straight graft must carry load at the caudal septum. Which donor suits it best?',
        options: [
            { id: 'a', text: 'Rib cartilage' },
            { id: 'b', text: 'Conchal cartilage' },
            { id: 'c', text: 'Tragal cartilage' },
            { id: 'd', text: 'Temporalis fascia' },
        ],
        correct: 'a',
        brief: 'Straight and loaded means rib once the septum is gone.',
        detailed: 'Septum is preferred for structural grafts, with rib when it is depleted or more strength is needed [Gunter 2006]. Ear is curved and flexible, so it suits battens, butterfly and rim grafts [Study doc].\n\nPearl: **ear bends, rib holds**.',
        concepts: ['cartilage'],
    },
    {
        id: 'q7', type: 'recall', section: 'Why Operate',
        stem: 'You are asked: "Own rib or cadaver rib?" Give the trade-off and the state of the evidence.',
        answer: '**Own rib:** strong, no graft cost; adds a chest scar, time and pleural risk.\n**Cadaver rib:** no chest wound, shorter case; resorption and cost are the concerns.\n**Evidence:** no clear difference for dorsal onlays; more resorption with cadaver rib in tip support grafts. Nearly all studies are single-arm.',
        brief: 'Similar pooled complications for dorsal onlays, more resorption at the loaded tip, weak comparisons throughout.',
        detailed: 'Dorsal onlay: no difference across 28 studies [Vila 2020] or 36 studies [Liyanage 2025]. Tip support: resorption 2.4% against 0.49% [Kowalski 2024].\n\nCaveat: raw resorption in Liyanage was 13.8% against 0.9%, driven mostly by one series that counted partial resorption.\n\nPearl: name the **graft position** before you quote a resorption rate.',
        concepts: ['cartilage', 'defend'],
    },
    // ------------------------------------------------------------ Critical steps
    {
        id: 'q8', type: 'recall', section: 'Critical Steps',
        stem: 'Draw the L-strut. What must be true of its width, its corner and its upper attachment?',
        answer: '**Width:** aim for 15 mm dorsally and caudally; never under 10 mm.\n**Corner:** curved, not square.\n**Attachment:** intact at the keystone, where septum meets bone.',
        brief: 'Wide, curved at the corner, attached at the keystone.',
        detailed: 'The width figures conflict: at least 15 mm in one atlas [Lupa 2019], at least 10 mm in the study outline [Study doc]. A curved corner cut peak stress by 44% in a computer model [Menapace 2021], and cadaver struts broke at the bony junction [Mau 2007].\n\nPearl: a wide strut with a square corner can still crack.',
        explanationImage: IMG + 'septum-strut.svg',
        explanationImageAlt: 'L-shaped dorsal and caudal strut with a curved inner corner (schematic)',
        concepts: ['septum'],
    },
    {
        id: 'q9', type: 'mcq', section: 'Critical Steps',
        stem: 'How is a deviated perpendicular plate removed safely?',
        options: [
            { id: 'a', text: 'Grasped high and twisted until it comes free' },
            { id: 'b', text: 'Fractured upward with a broad flat elevator' },
            { id: 'c', text: 'Pulled forward together with the quadrangular cartilage' },
            { id: 'd', text: 'Cut with a double-action rongeur, without twisting' },
        ],
        correct: 'd',
        brief: 'Cut it. Twisting passes the force to the cribriform plate.',
        detailed: 'Rough handling of the perpendicular plate can cause a spinal fluid leak [Lupa 2019].\n\nPearl: the plate hangs from the skull base, so treat it like a lever attached to the roof.',
        concepts: ['septum', 'bailout'],
    },
    {
        id: 'q10', type: 'recall', section: 'Critical Steps',
        stem: 'The caudal septum sits off the midline. Give the steps of a swinging-door repair and the fallback.',
        answer: '1. Free the caudal septum from the maxillary crest.\n2. Trim the excess inferior strip.\n3. Swing it to the midline.\n4. Suture it to the nasal spine.\n**Fallback:** extracorporeal septoplasty through an open approach if the strut itself is badly bent.',
        brief: 'Free, trim, swing, fix. If the strut is unusable, rebuild it outside the nose.',
        detailed: 'Figure-of-eight 3-0 polyglactin [Lupa 2019] or 4-0 polydioxanone [Samra 2018] to the spine.\n\nPearl: most drift comes from a septum that is still too tall. Trim before you tie.',
        concepts: ['septum'],
    },
    {
        id: 'q11', type: 'mcq', section: 'Critical Steps',
        stem: 'Rib cartilage is carved from one side only. What happens?',
        options: [
            { id: 'a', text: 'It bends toward the untouched side' },
            { id: 'b', text: 'It bends toward the carved side' },
            { id: 'c', text: 'It stays straight but shortens' },
            { id: 'd', text: 'It stays straight but softens' },
        ],
        correct: 'a',
        brief: 'Tension left on the uncut surface pulls the graft toward it.',
        detailed: 'Carve from the center, take equal amounts from opposite faces, and let the piece rest in saline before final shaping [Study doc].\n\nCaveat: cadaver rib warps too, at about the same pooled rate [Liyanage 2025].\n\nPearl: **balanced cuts, then wait**.',
        concepts: ['harvest'],
    },
    {
        id: 'q12', type: 'recall', section: 'Critical Steps',
        stem: 'After rib harvest, how do you check for a pleural tear, and how do you close a small one?',
        answer: '**Check:** fill the wound with saline and hold a positive-pressure breath. Bubbles are positive.\n**Close:** pass a red rubber catheter through the tear, place a purse-string around it, apply suction with the lung held inflated, and tie as the catheter comes out.\n**Lung injury or large tear:** chest tube.',
        brief: 'Saline, sustained breath, bubbles. Catheter and purse-string if the lung is intact.',
        detailed: 'This sequence is from the study outline and is not confirmed by a paper read here [Study doc].\n\nPearl: tell anesthesia before you start the test, because the breath is theirs to give.',
        concepts: ['harvest', 'bailout'],
    },
    {
        id: 'q13', type: 'mcq', section: 'Critical Steps',
        stem: 'Why should the lateral end of a lateral crural strut graft lie superficial to the pyriform rim?',
        options: [
            { id: 'a', text: 'To hide the end of the graft beneath the alar groove' },
            { id: 'b', text: 'To keep it from shifting into the airway' },
            { id: 'c', text: 'To protect the lateral nasal artery branch' },
            { id: 'd', text: 'To increase projection of the nasal tip' },
        ],
        correct: 'b',
        brief: 'Bone behind the graft stops it from sliding medially.',
        detailed: 'The pocket is also made below the alar groove. A lower pocket lowers the rim [Gunter 2006].\n\nPearl: check the strut from **inside** the nose before you close.',
        concepts: ['place-grafts'],
    },
    {
        id: 'q14', type: 'mcq', section: 'Critical Steps',
        stem: 'In cadaver heads, which repair significantly enlarged the internal valve?',
        options: [
            { id: 'a', text: 'Spreader grafts alone' },
            { id: 'b', text: 'Flaring sutures alone' },
            { id: 'c', text: 'Spreaders with flaring sutures' },
            { id: 'd', text: 'Outfracture of both turbinates' },
        ],
        correct: 'c',
        brief: 'Only the combination reached significance: 18.7% larger.',
        detailed: 'Spreaders gave 5.4% and flaring sutures 9.1%, neither significant [Schlosser 1999].\n\nCaveat: six heads, no muscle tone and no airflow. "Not significant" in six heads is not "no effect".\n\nPearl: the spreader makes the space and the suture holds it open.',
        concepts: ['place-grafts', 'defend'],
    },
    {
        id: 'q15', type: 'recall', section: 'Critical Steps',
        stem: 'What do you reduce in inferior turbinate surgery, what do you keep, and why?',
        answer: '**Reduce:** submucosal tissue, with or without bone; then outfracture.\n**Keep:** the mucosa.\n**Why:** stripping it risks crusting, bleeding, atrophic rhinitis and empty nose syndrome.',
        brief: 'Take the bulk, keep the lining.',
        detailed: 'No technique has consensus, but conservative, mucosa-sparing reduction is favored [Samra 2018].\n\nPearl: you can come back for more turbinate. You cannot put it back.',
        concepts: ['turbinate'],
    },
    {
        id: 'q16', type: 'mcq', section: 'Critical Steps',
        stem: 'A patient has a septal deviation to the left and a large right inferior turbinate. What did a randomized trial find when turbinate reduction was added to septoplasty?',
        options: [
            { id: 'a', text: 'Worse symptoms from the first visit onward' },
            { id: 'b', text: 'No difference in symptoms at any visit' },
            { id: 'c', text: 'Better symptoms at first, then no difference later on' },
            { id: 'd', text: 'Better symptoms at later visits, up to four years' },
        ],
        correct: 'd',
        brief: 'Combined surgery scored better at every visit except the first.',
        detailed: 'Septoplasty alone began to slip between 24 and 48 months [Samarei 2020], in 137 patients.\n\nCaveat: the outcome was subjective, and the abstract does not describe blinding.\n\nPearl: straighten the septum and the opposite turbinate becomes the new narrowing.',
        concepts: ['turbinate', 'defend'],
    },
    // ------------------------------------------------------------ Backup plan
    {
        id: 'q17', type: 'mcq', section: 'Backup Plan',
        stem: 'Both septal flaps tear at the same level. What is the best next step?',
        options: [
            { id: 'a', text: 'Leave both open so that the pocket drains freely' },
            { id: 'b', text: 'Repair at least one side and lay cartilage between' },
            { id: 'c', text: 'Remove more cartilage so that the edges relax' },
            { id: 'd', text: 'Pack both sides tightly and leave the tears alone' },
        ],
        correct: 'b',
        brief: 'Facing tears heal into a perforation unless something separates them.',
        detailed: 'Perforation risk rises when tears face each other [Lupa 2019]. Closing one side and interposing cartilage breaks the match [Study doc].\n\nPearl: when the first flap tears, protect the second as if it were the only one.',
        explanationImage: IMG + 'septum-danger.svg',
        explanationImageAlt: 'Danger points on the septum: perpendicular plate, keystone, facing tears and nasal spine (schematic)',
        concepts: ['bailout'],
    },
    {
        id: 'q18', type: 'recall', section: 'Backup Plan',
        stem: 'You run out of cartilage. Name three valve repairs that need none, and what each one treats.',
        answer: '**Spreader flap:** internal valve angle.\n**Flaring suture:** internal valve angle.\n**Lateral crural turn-in flap:** weak or concave lateral crus.',
        brief: 'Fold, pull, or turn in what is already there.',
        detailed: 'A turn-in flap needs a crus at least 12 mm tall and should leave at least 8 mm caudally [Ji 2022]. A spreader flap needs an upper lateral cartilage tall enough to fold.\n\nPearl: spend scarce cartilage on **support first**.',
        concepts: ['bailout', 'match-graft'],
    },
    {
        id: 'q19', type: 'mcq', section: 'Backup Plan',
        stem: 'Two days after septoplasty the nose is blocked on both sides, painful, and the septum bulges and is soft. What now?',
        options: [
            { id: 'a', text: 'Drain it today' },
            { id: 'b', text: 'Start oral antibiotics' },
            { id: 'c', text: 'Order a sinus CT' },
            { id: 'd', text: 'Review it in a week' },
        ],
        correct: 'a',
        brief: 'This is a septal hematoma until proven otherwise.',
        detailed: 'Blood between cartilage and perichondrium starves the cartilage and can become infected. The late result is a saddle deformity [Study doc].\n\nPearl: swelling is firm and on the turbinate; a hematoma is **soft and on the septum**.',
        concepts: ['aftercare'],
    },
    {
        id: 'q20', type: 'recall', section: 'Backup Plan',
        stem: 'Fever, rash and low blood pressure with nasal splints in place. Diagnosis and first three actions?',
        answer: '**Toxic shock syndrome** until proven otherwise.\n1. Remove splints and packing.\n2. Resuscitate.\n3. Culture and treat *Staphylococcus aureus*.',
        brief: 'Take the foreign body out first.',
        detailed: 'Rare after nasal surgery with splints or packing [Study doc]. One atlas advises staphylococcal cover while they are in place [Lupa 2019]; that is expert advice, not trial evidence.\n\nPearl: tell patients to report a **rash**, not only fever.',
        concepts: ['aftercare'],
    },
    {
        id: 'q21', type: 'mcq', section: 'Backup Plan',
        stem: 'What did the 2019 Dutch septoplasty trial compare?',
        options: [
            { id: 'a', text: 'Septoplasty with spreaders against septoplasty alone' },
            { id: 'b', text: 'Open against endoscopic septoplasty' },
            { id: 'c', text: 'Septoplasty against non-surgical care' },
            { id: 'd', text: 'Turbinate reduction against a steroid spray' },
        ],
        correct: 'c',
        brief: 'Surgery, with or without turbinate reduction, against no surgery.',
        detailed: 'At 12 months the health score was 72.2 against 63.9, a difference of 8.3 (95% CI 4.5 to 12.1) [van Egmond 2019].\n\nCaveat: it was open-label with a self-reported outcome, and it did not test valve grafts.\n\nPearl: quote it for the septum, never for the valve.',
        concepts: ['defend'],
    },
    {
        id: 'q22', type: 'recall', section: 'Backup Plan',
        stem: 'A review reports a pooled 60-point symptom improvement after extracorporeal septoplasty with an I² of 96%. How do you use that number?',
        answer: 'Say that patients improved, but do not quote 60 points as an expected result.\nThe studies differ too much for one average to describe them, and the pooled figure is a before-and-after change, with no control group.',
        brief: 'Direction yes, size no.',
        detailed: 'Five studies were pooled, and fewer than half of the 31 included studies were rated as good methodology [Spataro 2019].\n\nPearl: I² above 75% means ask **why** the studies differ before you use the average.',
        concepts: ['defend'],
    },
    // ------------------------------------------------------------ Case
    {
        id: 'q23', type: 'mcq', section: 'Synthesis Case',
        stem: 'Constructed case. A 45-year-old is blocked again two years after septoplasty. Holding up the right upper lateral cartilage helps a little. Holding up the right lateral crus helps a lot. The septum feels soft and empty. What is the main target?',
        options: [
            { id: 'a', text: 'The right internal valve' },
            { id: 'b', text: 'The right external valve' },
            { id: 'c', text: 'The right inferior turbinate' },
            { id: 'd', text: 'The remaining posterior septum' },
        ],
        correct: 'b',
        brief: 'The larger gain came from supporting the lateral crus.',
        detailed: 'Both sites contribute, but the test ranks them [Samra 2018]. Plan the external valve first and add an internal valve repair if the angle is narrow.\n\nPearl: two weak sites are common, so record **which one helped more**.',
        concepts: ['case-revision', 'find-site'],
    },
    {
        id: 'q24', type: 'recall', section: 'Synthesis Case',
        stem: 'Same patient. The right lateral crus is concave and well placed. State your graft, its cartilage source and your backup, in one sentence each.',
        answer: '**Graft:** lateral crural strut graft, deep to the crus and out to the pyriform rim.\n**Source:** rib, own or cadaver, because the septum is empty and the graft is straight and loaded.\n**Backup:** turn-in flap if the crus is tall enough, or a conchal graft if rib is declined, accepting that it is weaker.',
        brief: 'Strut, rib, then turn-in flap or ear.',
        detailed: 'Sources conflict on ear for this graft: Ji lists it as an option [Ji 2022]; Samra calls it generally too weak [Samra 2018].\n\nPearl: a plan has three parts: **graft, source, backup**.',
        concepts: ['case-revision', 'cartilage', 'match-graft'],
    },
    {
        id: 'q25', type: 'mcq', section: 'Synthesis Case',
        stem: 'Same patient. As you raise the flaps through scar, the remaining dorsal strut cracks near the keystone. What takes priority?',
        options: [
            { id: 'a', text: 'Finishing the lateral crural strut graft' },
            { id: 'b', text: 'Removing the cracked piece of cartilage' },
            { id: 'c', text: 'Rebuilding dorsal septal support' },
            { id: 'd', text: 'Reducing the inferior turbinates' },
        ],
        correct: 'c',
        brief: 'Support comes before the valve. An unsupported dorsum will saddle.',
        detailed: 'Open the nose if it is not open already, and splint across the crack with extended spreader grafts or rib [Study doc]. Severe loss needs a new strut built outside the nose [Lupa 2019].\n\nPearl: when support fails, **the plan changes order**: support, valve, then the rest.',
        concepts: ['case-revision', 'bailout'],
    },
];

const __mod = { meta, DOMAINS, CONCEPTS, ITEMS };
window.__MCQ_MODULE = __mod;
(window.OKSAT_MODULES = window.OKSAT_MODULES || {})['nasal-valve-repair'] = __mod;
})();
