(function () {
/* =================================================================
   Facial Feminization: Forehead & Chin
   Quiz · Facial Plastics & Recon Module
   ================================================================= */
/* Companion question module of the Interactive learning guide `facial-feminization`.
   Concept keys match the guide's section ids, so every drill row resolves one
   to one. Source disagreements: plans/2026-12-29-facial-feminization-source-conflicts.md.

   Draft: the owner verifies. */

const IMG = 'images/quiz/facial-feminization/';
const ABS = ' (abstract read, not the full paper)';

const meta = {
    title: 'Facial Feminization\nForehead & Chin',
    subtitle:
        'Questions for two bone operations: choosing burr or setback, the frontal sinus and supraorbital nerve, chin narrowing and height, the mental nerve canal, and the backup plan. Each concept matches a section of the Interactive learning guide.',
    kicker: 'Facial Plastics & Recon Module',
    id: 'facial-feminization',
    sources: [
        // full text read
        'Capitán L, Capitán-Cañadas F, Simon D. Facial gender confirmation surgery. In: Atlas of Operative Techniques in Gender Affirmation Surgery. Elsevier, 2023, Ch. 4, pp. 49–. doi:10.1016/B978-0-323-98377-8.00012-9 [Capitán 2023]',
        'Di Maggio M, Scarafoni EE. Facial features remodeling and affirming surgery (FFRS). In: Atlas of Operative Techniques in Gender Affirmation Surgery. Elsevier, 2023, Ch. 12, pp. 183–. doi:10.1016/B978-0-323-98377-8.00014-2 [Di Maggio 2023]',
        'Dang BN, Hu AC, Bertrand AA, et al. Evaluation and treatment of facial feminization surgery: part I. Arch Plast Surg 2021;48:503–510. doi:10.5999/aps.2021.00199 [Dang 2021]',
        'Louis M, Travieso R, Oles N, et al. Narrative review of facial gender surgery: frontal sinus and upper third of the face. Ann Transl Med 2021;9:606. doi:10.21037/atm-20-6432 [Louis 2021]',
        'Moghadam S, Shariati K, Huang KX, et al. The type I+ forehead in facial feminization surgery. Aesthetic Plast Surg 2024;48:4778–4783. doi:10.1007/s00266-024-04341-2 [Moghadam 2024]',
        'Pokrowiecki R, Šufliarsky B, Jagielak M. Feminization surgery of the upper face. Medicina (Kaunas) 2024;60(1):120. doi:10.3390/medicina60010120 [Pokrowiecki forehead]',
        'Pokrowiecki R, Šufliarsky B, Jagielak M. Esthetic surgery of the chin in cis- and transgender patients. Medicina (Kaunas) 2024;60(1):139. doi:10.3390/medicina60010139 [Pokrowiecki chin]',
        'Hu KG, Ihnat J, Parikh N, et al. Finesse in gender affirming frontal contouring with corrugator resection. Aesthet Surg J Open Forum 2024;6:ojae108. doi:10.1093/asjof/ojae108 [Hu 2024]',
        'Guyuron B. MOC-PSSM CME article: genioplasty. Plast Reconstr Surg 2008;121(4) [Guyuron 2008]',
        'Sati S, Havlik RJ. An evidence-based approach to genioplasty. Plast Reconstr Surg 2011;127:898 [Sati 2011]',
        'Zide BM, Pfeifer TM, Longaker MT. Chin surgery: I. Augmentation. Plast Reconstr Surg 1999;104:1843–1853 [Zide 1999]',
        'Garritano FG, Quatela VC. Surgical anatomy of the upper face and forehead. Facial Plast Surg 2018;34:109–113 [Garritano 2018]',
        'Stuzin JM, Wagstrom L, Kawamoto HK, et al. Anatomy of the frontal branch of the facial nerve. Plast Reconstr Surg 1989;83:265–271. doi:10.1097/00006534-198902000-00011 [Stuzin 1989]',
        'Principles of Internal Fixation of the Craniomaxillofacial Skeleton. AO Foundation, 2012, Ch. 4 (frontal sinus section read) [AO ch. 4]',
        // abstract only
        'Brody-Camp S, Shehan J, Kariveda R, et al. Appropriate use of preoperative imaging in feminization cranioplasty. Craniomaxillofac Trauma Reconstr 2024;17:115–118. doi:10.1177/19433875231175703' + ABS + ' [Brody-Camp 2024]',
        'Rochlin DH, Chaya BF, Rodriguez Colon R, et al. Secondary surgery in facial feminization. Ann Plast Surg 2022;89:652–655. doi:10.1097/SAP.0000000000003308' + ABS + ' [Rochlin 2022]',
        'Lee A, Piraquive J, Spiegel JH. Frontal bone cranioplasty for facial feminization: can fewer screws fixate bone and avoid nonunion? Facial Plast Surg Aesthet Med 2022;24:S33–S37. doi:10.1089/fpsam.2022.0018' + ABS + ' [Lee 2022]',
        'Pokrowiecki R, et al. Frontal sinus morphology and surgical implications in forehead feminization. Dent Med Probl 2026. doi:10.17219/dmp/213853' + ABS + ' [Pokrowiecki 2026]',
        'Ousterhout DK. Sliding genioplasty, avoiding mental nerve injuries. J Craniofac Surg 1996;7:297–298. doi:10.1097/00001665-199607000-00009' + ABS + ' [Ousterhout 1996]',
        'Hwang K, Lee WJ, Song YB, et al. Vulnerability of the inferior alveolar nerve and mental nerve during genioplasty. J Craniofac Surg 2005;16:10–14. doi:10.1097/00001665-200501000-00004' + ABS + ' [Hwang 2005]',
        'Lin HH, Denadai R, Sato N, et al. Avoiding inferior alveolar nerve injury during osseous genioplasty. Plast Reconstr Surg 2020;146:847–858. doi:10.1097/PRS.0000000000007160' + ABS + ' [Lin 2020]',
        'Fodor R, Kalandar A, Rampazzo A, et al. Determining chin dimensions for feminizing genioplasty. J Craniofac Surg 2025;36:414–419. doi:10.1097/SCS.0000000000010618' + ABS + ' [Fodor 2025]',
        'Bao E, Rothberg S, Orsino E, et al. Reductive genioplasty for facial feminization surgery. J Craniofac Surg 2026;37:526–528. doi:10.1097/SCS.0000000000012141' + ABS + ' [Bao 2026]',
        // not a source
        'Inferred by this guide from the anatomy it cites; no source read here states it [Reasoning]',
    ],
};

const DOMAINS = {
    forehead:  { label: 'Forehead & Brow', color: '#7A5A3A', hex: 'rgba(122,90,58,0.14)' },
    chin:      { label: 'Chin',            color: '#2F6E6A', hex: 'rgba(47,110,106,0.14)' },
    synthesis: { label: 'Synthesis Case',  color: '#7A3F4F', hex: 'rgba(122,63,79,0.14)' },
};

const CONCEPTS = {
    'fh-plan':       { label: 'Forehead: Choose the Type',  domain: 'forehead' },
    'fh-risk':       { label: 'Forehead: Anatomy at Risk',  domain: 'forehead' },
    'fh-steps':      { label: 'Forehead: Critical Steps',   domain: 'forehead' },
    'fh-backup':     { label: 'Forehead: Backup Plan',      domain: 'forehead' },

    'ch-plan':       { label: 'Chin: Choose the Change',    domain: 'chin' },
    'ch-risk':       { label: 'Chin: Anatomy at Risk',      domain: 'chin' },
    'ch-steps':      { label: 'Chin: Critical Steps',       domain: 'chin' },
    'ch-backup':     { label: 'Chin: Backup Plan',          domain: 'chin' },

    'case-revision': { label: 'Case: Revision Request',     domain: 'synthesis' },
};

const ITEMS = [
    // ------------------------------------------------------------ Forehead
    {
        id: 'q1', type: 'mcq', section: 'Forehead & Brow',
        stem: 'CT shows a prominent brow ridge. The anterior table is 1.5 mm thick and the frontal sinus is 12 mm deep. Which operation fits?',
        options: [
            { id: 'a', text: 'Burr the ridge until it is flat' },
            { id: 'b', text: 'Fill the forehead above the ridge' },
            { id: 'c', text: 'Osteotomy and setback of the anterior table' },
            { id: 'd', text: 'Burr through the front wall, then graft the openings' },
        ],
        correct: 'c',
        brief: 'Thin wall and deep sinus: type III.',
        detailed: 'A 1.5 mm wall cannot be burred flat without opening the sinus, and a 12 mm sinus has room for a setback of 4 to 5 mm. In the type I+ paper, setback patients had a median sinus depth of 9.8 mm [Moghadam 2024].\n\nPearl: wall thickness limits burring. Sinus depth limits setback.',
        explanationImage: IMG + 'forehead-section.webp',
        explanationImageAlt: 'Side sections: before, set back with air kept, and set too far with the tables touching (schematic)',
        concepts: ['fh-plan'],
    },
    {
        id: 'q2', type: 'recall', section: 'Forehead & Brow',
        stem: 'What is a type I+ forehead operation, and when is it chosen over a setback?',
        answer: '**What:** burr the ridge, accept small full-thickness openings into the sinus, and cover them with split skull graft.\n**When:** the front wall is mostly thick, and a setback would leave the sinus under 5 mm deep.',
        brief: 'Burr through on purpose, then graft, because the sinus is too shallow to set back.',
        detailed: 'Eight of 123 patients had it, with no complication in those eight [Moghadam 2024]. Eight patients are too few to estimate a complication rate.\n\nPearl: the 5 mm limit is one team’s working rule. They say the safe depth is not known.',
        concepts: ['fh-plan'],
    },
    {
        id: 'q3', type: 'mcq', section: 'Forehead & Brow',
        stem: 'A surgeon reports 422 forehead feminizations without a preoperative CT and no CSF leak. What does this show?',
        options: [
            { id: 'a', text: 'CT has no role in planning this operation' },
            { id: 'b', text: 'A leak is uncommon in that surgeon’s hands' },
            { id: 'c', text: 'CT increases the risk of a leak' },
            { id: 'd', text: 'Setback is safer than burring alone' },
        ],
        correct: 'b',
        brief: 'One experienced surgeon, no comparison group.',
        detailed: 'Zero events in 422 still allows a true rate up to about 0.9% [Reasoning]. The authors themselves image patients with earlier trauma or surgery, sinus disease or a congenital abnormality [Brody-Camp 2024]. The study did not test whether CT improves the choice of operation.\n\nPearl: a series without a comparison group cannot show that a test is unnecessary for other surgeons.',
        concepts: ['fh-plan'],
    },
    {
        id: 'q4', type: 'mcq', section: 'Forehead & Brow',
        stem: 'You reach the orbital rim and find the supraorbital nerve leaving through a complete bony ring. What is the next step?',
        options: [
            { id: 'a', text: 'Cut the bone around the ring to free the nerve' },
            { id: 'b', text: 'Pull the nerve forward out of the ring by its trunk' },
            { id: 'c', text: 'Stop the dissection above the ring' },
            { id: 'd', text: 'Divide the nerve and cauterize the end' },
        ],
        correct: 'a',
        brief: 'Foramen: osteotomies around it. Notch: lift it out.',
        detailed: 'The nerve then comes forward with the flap [Louis 2021]. The two sides of one patient can differ [Garritano 2018].\n\nPearl: look on the CT for a notch or a foramen on each side before the operation.',
        concepts: ['fh-risk', 'fh-steps'],
    },
    {
        id: 'q5', type: 'recall', section: 'Forehead & Brow',
        stem: 'Which structures are at risk during a forehead setback? Name four, and one way to protect each.',
        answer: '**Supraorbital nerve:** find it at the rim and free it before bone work.\n**Frontal branch:** stay on the deep temporal fascia at the temple.\n**Dura:** cut inside the mapped sinus edge.\n**Sinus drainage path:** stay off the sinus floor.\n**Orbital contents** also count: retractor between periorbita and burr.',
        brief: 'Two nerves, dura, the drainage path, and the orbit.',
        detailed: 'The frontal branch travels in or just under the temporoparietal fascia [Stuzin 1989]. A cut that is too high can go through the posterior table and dura [Dang 2021].\n\nPearl: link each structure to the step that threatens it.',
        explanationImage: IMG + 'forehead-risk.webp',
        explanationImageAlt: 'Front view of the brow with the sinus edge, the osteotomy inside it, and the two sensory nerves (schematic)',
        concepts: ['fh-risk'],
    },
    {
        id: 'q6', type: 'mcq', section: 'Forehead & Brow',
        stem: 'Where should the osteotomy of the anterior table lie?',
        options: [
            { id: 'a', text: 'Just outside the edge of the sinus' },
            { id: 'b', text: 'Along the coronal suture' },
            { id: 'c', text: 'Exactly on the orbital rim' },
            { id: 'd', text: 'Just inside the edge of the sinus' },
        ],
        correct: 'd',
        brief: 'Inside the edge, there is air behind the saw.',
        detailed: 'Outside the edge the two tables join, and the saw can reach dura. The edge can be mapped with a cutting guide from the CT [Louis 2021] or a light passed through the nose [Pokrowiecki forehead]. In cadavers, guides reduced intracranial entry from 12% to 0 [Louis 2021].\n\nPearl: that guide result comes from a cadaver experiment, not from patients.',
        explanationImage: IMG + 'forehead-step-1.webp',
        explanationImageAlt: 'Osteotomy line on the brow, inside the sinus edge (schematic)',
        concepts: ['fh-risk', 'fh-steps'],
    },
    {
        id: 'q7', type: 'mcq', section: 'Forehead & Brow',
        stem: 'The anterior table is set back and flush, but the orbits still look heavy from the front. Which step is missing?',
        options: [
            { id: 'a', text: 'A second, deeper setback' },
            { id: 'b', text: 'Reduction of the upper outer orbital rim' },
            { id: 'c', text: 'Removal of all the frontal sinus mucosa' },
            { id: 'd', text: 'Mesh over the whole forehead' },
        ],
        correct: 'b',
        brief: 'The lateral rim needs its own reduction.',
        detailed: 'The upper outer rim is reduced as part of the same operation [Louis 2021]. Two teams find burring alone too little there and cut the bone [Pokrowiecki forehead] [Di Maggio 2023].\n\nPearl: a setback changes the profile. The rim changes the front view.',
        concepts: ['fh-steps'],
    },
    {
        id: 'q8', type: 'recall', section: 'Forehead & Brow',
        stem: 'State the bone steps of a type III forehead, from the exposed brow to fixation.',
        answer: '1. Free the supraorbital nerves.\n2. Map the sinus edge.\n3. Cut inside it and lift off the anterior table.\n4. Leave the posterior table and the sinus floor alone.\n5. Burr the remaining ridge and the upper outer rims.\n6. Reshape the plate, set it back, and check for air behind it.\n7. Fix with miniplates.',
        brief: 'Nerve, map, cut, lift, burr, set back, fix.',
        detailed: 'Fixation varies: four-hole plates with mesh for thin bone [Louis 2021], two small plates without mesh [Pokrowiecki forehead], or no plates, with the bone wedged into the sinus [Di Maggio 2023].\n\nPearl: check the depth of the sinus before the last screw, while it is still easy to change.',
        explanationImage: IMG + 'forehead-step-3.webp',
        explanationImageAlt: 'The ridge burred, the plate flush, and two miniplates across the upper edge (schematic)',
        concepts: ['fh-steps'],
    },
    {
        id: 'q9', type: 'mcq', section: 'Forehead & Brow',
        stem: 'In 483 patients, two plates with four screws in total held the anterior table with no loose bone at a median of 241 days. What is the main limit of this evidence?',
        options: [
            { id: 'a', text: 'Too few patients were included to describe the pattern used' },
            { id: 'b', text: 'Plates cannot be used on the frontal bone' },
            { id: 'c', text: 'Short follow-up, judged by examination only' },
            { id: 'd', text: 'Mesh was used in every patient' },
        ],
        correct: 'c',
        brief: 'Short follow-up, clinical examination only.',
        detailed: 'The interquartile range of follow-up began at 8 days, so many patients were barely followed [Lee 2022]. The forehead carries little load, which makes the finding plausible.\n\nPearl: ask how long and how carefully they looked before you accept "no complications".',
        concepts: ['fh-steps'],
    },
    {
        id: 'q10', type: 'mcq', section: 'Forehead & Brow',
        stem: 'Two years after a type III setback a patient has a frontal mucocele. The drainage path is open. What is the likely cause?',
        options: [
            { id: 'a', text: 'The two tables fused after too deep a setback' },
            { id: 'b', text: 'The supraorbital nerve was stretched by the flap' },
            { id: 'c', text: 'The titanium plates corroded' },
            { id: 'd', text: 'The lateral rim was burred too far' },
        ],
        correct: 'a',
        brief: 'Contact between the tables traps mucosa above it.',
        detailed: 'One such patient was treated by moving the bone forward again [Moghadam 2024]. Mucoceles can stay hidden for years [Dang 2021], so short series will miss them.\n\nPearl: an open drainage path does not help mucosa trapped above a point of fusion.',
        explanationImage: IMG + 'forehead-section.webp',
        explanationImageAlt: 'Side sections: before, set back with air kept, and set too far with the tables touching (schematic)',
        concepts: ['fh-backup'],
    },
    {
        id: 'q11', type: 'recall', section: 'Forehead & Brow',
        stem: 'You see clear fluid during the osteotomy. What do you do, in order?',
        answer: '1. Stop the saw.\n2. Remove enough bone to see the whole hole.\n3. Call neurosurgery.\n4. Repair the dura and confirm it is watertight.\n5. Cover with vascularized pericranium.\n6. Then decide about the sinus.',
        brief: 'Stop, expose, call, repair, cover.',
        detailed: 'This sequence is reasoning, not a published protocol for this operation [Reasoning]. In trauma, CSF in the sinus is a reason to inspect and repair the dura, and a badly broken posterior wall is treated by cranialization [AO ch. 4].\n\nPearl: raise the pericranial flap early and keep it moist, so it is there if you need it.',
        concepts: ['fh-backup'],
    },
    {
        id: 'q23', type: 'recall', section: 'Forehead & Brow',
        stem: 'Two atlas chapters handle the frontal sinus mucosa and fixation differently. State both methods, the goal they share, and what is missing from the evidence.',
        answer: '**Keep it:** preserve undamaged mucosa, check the drainage openings, and fix the plate with screws or miniplates.\n**Remove it:** strip the mucosa, burr the walls, leave the drainage path open, and wedge the plate in with bone chips.\n**Shared goal:** an open drainage path and stable bone.\n**Missing:** patient numbers, follow-up time, and a comparison.',
        brief: 'Keep mucosa and plate, or strip mucosa and wedge.',
        detailed: 'Keep [Capitán 2023]. Remove [Di Maggio 2023]: that team changed after infections and mucoceles and reports none since. A before-and-after report without numbers cannot show which part of the change helped.\n\nPearl: learn both. Your attending’s choice decides which one you do.',
        concepts: ['fh-steps', 'fh-backup'],
    },
    // ------------------------------------------------------------ Chin
    {
        id: 'q12', type: 'mcq', section: 'Chin',
        stem: 'A patient’s chin is too tall but its width is acceptable. Which bone operation fits?',
        options: [
            { id: 'a', text: 'Remove a vertical bone block from the midline' },
            { id: 'b', text: 'Slide the lower piece to one side' },
            { id: 'c', text: 'Place an implant under the periosteum' },
            { id: 'd', text: 'Remove bone between horizontal cuts' },
        ],
        correct: 'd',
        brief: 'Height needs a horizontal slice removed.',
        detailed: 'Excess height is reduced between two horizontal osteotomies, and an implant cannot do it [Guyuron 2008]. Removing the lower border is the other option [Capitán 2023]. A skull study suggested that height reduction may matter more often than width [Fodor 2025].\n\nPearl: name the dimension first, then choose the cut.',
        concepts: ['ch-plan'],
    },
    {
        id: 'q13', type: 'mcq', section: 'Chin',
        stem: 'A colleague plans to shave the front of the chin through the mouth without moving or resuspending soft tissue. What is the main concern?',
        options: [
            { id: 'a', text: 'Malocclusion' },
            { id: 'b', text: 'Sagging of the chin pad' },
            { id: 'c', text: 'Loss of tongue movement' },
            { id: 'd', text: 'Fracture of the condyle' },
        ],
        correct: 'b',
        brief: 'Less bone, same soft tissue.',
        detailed: 'Zide shows soft-tissue ptosis and an unsupported chin pad after intraoral bone reduction [Zide 1999]. These are illustrated cases, not a measured rate.\n\nPearl: before removing bone, say what will hold the soft tissue afterwards.',
        concepts: ['ch-plan', 'ch-backup'],
    },
    {
        id: 'q14', type: 'mcq', section: 'Chin',
        stem: 'Why can a horizontal chin cut placed 5 mm below the mental foramen still injure the nerve?',
        options: [
            { id: 'a', text: 'The canal can dip lower than the foramen' },
            { id: 'b', text: 'The mental nerve crosses the midline of the chin at that level' },
            { id: 'c', text: 'The lingual nerve lies on the outer cortex' },
            { id: 'd', text: 'The nerve leaves through the lower border' },
        ],
        correct: 'a',
        brief: 'The canal’s lowest point is below the hole you can see.',
        detailed: 'In 634 sides on cone-beam CT, a 5 to 6 mm margin left 9.9% at risk, 7.06 mm left 2.5% and 8.01 mm left 0.5% [Lin 2020]. The average dip was 4.5 mm in an older dissection [Hwang 2005].\n\nPearl: trace the canal on this patient’s CT and clear its lowest point.',
        explanationImage: IMG + 'chin-risk.webp',
        explanationImageAlt: 'Mandible with the canal dipping below the foramen and the horizontal cut below it (schematic)',
        concepts: ['ch-risk'],
    },
    {
        id: 'q15', type: 'recall', section: 'Chin',
        stem: 'Sources give 4.5, 5, 6 and 7 to 8 mm as the clearance below the mental foramen. What does each number rest on, and what do you do?',
        answer: '**4.5 mm:** the average dip in dissections.\n**5 mm:** a technique review and one team’s cutting guides.\n**6 mm:** one surgeon’s before-and-after series, 3 permanent injuries in 50, then 0 in 50.\n**7 to 8 mm:** CT modelling, 2.5% and 0.5% of sides at risk.\n**Do:** trace the canal on CT. Without a tracing, at least 6 mm, more if the chin is tall enough.',
        brief: 'An average, an opinion, a case series, and a CT model.',
        detailed: 'Sources: [Hwang 2005], [Guyuron 2008], [Capitán 2023], [Ousterhout 1996], [Lin 2020]. Three against zero in 50 each could be chance, and other parts of the technique may have changed between the two groups.\n\nPearl: they do not all measure from the same point. Ousterhout measures from the lower border of the canal at the foramen.',
        concepts: ['ch-risk'],
    },
    {
        id: 'q16', type: 'recall', section: 'Chin',
        stem: 'State the steps of a narrowing genioplasty after the mental nerves are exposed.',
        answer: '1. Mark the midline on bone.\n2. Horizontal cut below the canal and the canine root.\n3. Two vertical cuts, and take out the central block.\n4. Keep soft tissue on the side pieces.\n5. Bring them together and fix them, at least 2 screws in each.\n6. Burr the step at each side.\n7. Repair mentalis, then mucosa.',
        brief: 'Mark, cut, block out, join, fix, burr, repair muscle.',
        detailed: 'Osteotomy level, screws and mentalis repair [Guyuron 2008]. T-shaped cut, block removal and burring the step [Pokrowiecki chin].\n\nPearl: the midline mark is the only reference left once the chin is free.',
        explanationImage: IMG + 'chin-step-3.webp',
        explanationImageAlt: 'The side pieces joined in the midline with two miniplates and a step at each side (schematic)',
        concepts: ['ch-steps'],
    },
    {
        id: 'q17', type: 'mcq', section: 'Chin',
        stem: 'During a T-osteotomy, why are the two side pieces left attached to soft tissue?',
        options: [
            { id: 'a', text: 'To keep the lip numb after surgery' },
            { id: 'b', text: 'To make the osteotomy narrower' },
            { id: 'c', text: 'To keep their blood supply and limit resorption' },
            { id: 'd', text: 'To avoid the need for plates and screws later' },
        ],
        correct: 'c',
        brief: 'Stripped bone can resorb.',
        detailed: 'Complete detachment risks resorption, and stripping muscle from the lower border risks a sagging chin [Pokrowiecki chin].\n\nPearl: expose only the bone you will cut and plate.',
        explanationImage: IMG + 'chin-step-2.webp',
        explanationImageAlt: 'The central block taken out between the two side pieces (schematic)',
        concepts: ['ch-steps', 'ch-risk'],
    },
    {
        id: 'q18', type: 'mcq', section: 'Chin',
        stem: 'A month after genioplasty the lower teeth show at rest and the chin pad hangs low. What most likely failed?',
        options: [
            { id: 'a', text: 'The mental nerve repair' },
            { id: 'b', text: 'The horizontal osteotomy' },
            { id: 'c', text: 'The midline plate' },
            { id: 'd', text: 'The mentalis repair' },
        ],
        correct: 'd',
        brief: 'Mentalis holds up the lower lip and chin pad.',
        detailed: 'Repair by suturing the muscle origin through holes drilled in the alveolar bone has been described in three cases [Sati 2011].\n\nPearl: prevent it by repairing the muscle at the level where you divided it [Guyuron 2008].',
        concepts: ['ch-backup'],
    },
    {
        id: 'q19', type: 'mcq', section: 'Chin',
        stem: 'A series compares 136 plated three-piece genioplasties with 42 in-place side reductions. Abscess: 10 against 0. How should you read the abscess result?',
        options: [
            { id: 'a', text: 'Plates cause abscess' },
            { id: 'b', text: 'The difference could be chance' },
            { id: 'c', text: 'In-place reduction has no infection risk' },
            { id: 'd', text: 'The groups were made equal by randomization' },
        ],
        correct: 'b',
        brief: 'P is about 0.12 on Fisher’s exact test.',
        detailed: 'The counts are published [Bao 2026] and the test is ours [Reasoning]. Zero in 42 allows a true rate up to about 8%. Revision, 17 against 0, did differ (P = 0.008), but patients were chosen for each operation, so the groups may not match.\n\nPearl: check whether the smaller group is large enough to have shown the event.',
        concepts: ['ch-backup'],
    },
    {
        id: 'q24', type: 'mcq', section: 'Chin',
        stem: 'You shorten a chin by removing the lower border of the symphysis. What extra step lowers the risk of a sagging chin?',
        options: [
            { id: 'a', text: 'Reattach the mylohyoid muscle to bone' },
            { id: 'b', text: 'Divide both digastric muscles further back' },
            { id: 'c', text: 'Plate the lower border back in place' },
            { id: 'd', text: 'Strip the remaining periosteum' },
        ],
        correct: 'a',
        brief: 'The muscles lost their attachment. Give them a new one.',
        detailed: 'Bone anchoring sutures resuspend the tissue under the chin [Capitán 2023]. Another team avoids removing the lower border when it can, because of a palpable sharp edge and muscle detachment [Di Maggio 2023].\n\nPearl: this is in addition to the mentalis repair, not instead of it.',
        concepts: ['ch-steps', 'ch-plan'],
    },
    // ------------------------------------------------------------ Case
    {
        id: 'q20', type: 'mcq', section: 'Synthesis Case',
        stem: 'Constructed case. A 34-year-old woman had her brow ridge burred elsewhere a year ago and is unhappy that it is still prominent. She also finds her chin too tall. What comes first?',
        options: [
            { id: 'a', text: 'Book more burring of the ridge' },
            { id: 'b', text: 'Inject filler above the ridge' },
            { id: 'c', text: 'Get a CT and the old operation note' },
            { id: 'd', text: 'Remove a central chin block' },
        ],
        correct: 'c',
        brief: 'Measure what is left of the front wall.',
        detailed: 'Undercorrection is the main reason for revision [Rochlin 2022]. One team’s revision patients had been burred when they needed a setback, leaving a thin wall [Pokrowiecki forehead].\n\nPearl: assume the wall is thin until the CT shows otherwise.',
        concepts: ['case-revision', 'fh-plan'],
    },
    {
        id: 'q21', type: 'recall', section: 'Synthesis Case',
        stem: 'Same patient. The anterior table is 1 mm thick, the sinus is 11 mm deep and drains normally. The chin is tall, not wide. The nerve canal dips 6 mm below the foramen. State your plan for each site.',
        answer: '**Forehead:** type III setback with rim reduction, plates, and mesh or skull graft ready because the wall is thin.\n**Chin:** two horizontal cuts and removal of the slice between them. The upper cut must clear the lowest point of the canal, so more than 6 mm below the foramen.\n**Consent:** numbness, CSF leak, mucocele years later, hair loss, further revision.',
        brief: 'Setback above. Height reduction below, clear of a low canal.',
        detailed: 'Thin bone may need mesh [Louis 2021]. Excess chin height is removed between two horizontal cuts [Guyuron 2008].\n\nPearl: a 6 mm rule would put the saw at the canal in this patient. The CT decides.',
        concepts: ['case-revision', 'fh-steps', 'ch-risk'],
    },
    {
        id: 'q22', type: 'mcq', section: 'Synthesis Case',
        stem: 'Same patient, in the operating room. The thin anterior table breaks into three pieces as you lift it. What do you do?',
        options: [
            { id: 'a', text: 'Rebuild the pieces with plates or mesh' },
            { id: 'b', text: 'Discard them and close skin over the open sinus' },
            { id: 'c', text: 'Remove the posterior table' },
            { id: 'd', text: 'Pack the drainage path with bone' },
        ],
        correct: 'a',
        brief: 'Keep every piece and rebuild the wall.',
        detailed: 'Mesh is used where the bone is thin [Louis 2021]. A break limited to the front wall does not block drainage, so the sinus does not need obliteration if it is clear [AO ch. 4].\n\nPearl: have skull graft and mesh in the plan before you start on a wall that was already burred.',
        concepts: ['case-revision', 'fh-backup'],
    },
];

const __mod = { meta, DOMAINS, CONCEPTS, ITEMS };
window.__MCQ_MODULE = __mod;
(window.QUIZ_MODULES = window.QUIZ_MODULES || {})['facial-feminization'] = __mod;
})();
