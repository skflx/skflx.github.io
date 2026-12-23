(function () {
/* =================================================================
   Cheek Reconstruction After Parotidectomy
   OKSAT · Facial Plastics & Recon Module
   ================================================================= */
/* Companion question module of the Interactive learning guide `cheek-reconstruction`.
   Concept keys match the guide's section ids, so every drill row resolves one
   to one. Source disagreements: plans/2026-12-23-operative-guides-source-conflicts.md.
   Parotidectomy itself lives in `salivary-tumors`; nothing is repeated here.

   Draft: the owner verifies. */

const IMG = 'images/oksat/cheek-reconstruction/';
const ABS = ' (abstract read, not the full paper)';

const meta = {
    title: 'Cheek Reconstruction\nAfter Parotidectomy',
    subtitle:
        'Rapid-fire questions for the operation: read the defect, pick the flap and plane, protect the nerve and eyelid, fill the hollow, and know the backup. Each concept matches a section of the Interactive learning guide.',
    kicker: 'Self-Assessment · Facial Plastics & Recon Module',
    id: 'cheek-reconstruction',
    sources: [
        // full text read
        'Bhrany AD, Bradley DT, Murakami CS. Reconstruction of the cheek. In: Baker SR, ed. Local Flaps in Facial Reconstruction, 3rd ed. Elsevier, 2014, Ch. 20 (text read; figures not checked) [Baker]',
        'Al Shetawi AH, Quimby A, Fernandes R. The cervicofacial flap in cheek reconstruction: a guide for flap design. J Oral Maxillofac Surg 2017;75:2708.e1–2708.e6. doi:10.1016/j.joms.2017.08.006 [Al Shetawi 2017]',
        'Jacono AA, Rousso JJ, Lavin TJ. Comparing rates of distal edge necrosis in deep-plane vs subcutaneous cervicofacial rotation-advancement flaps for facial cutaneous Mohs defects. JAMA Facial Plast Surg 2014;16:31–35. doi:10.1001/jamafacial.2013.20 [Jacono 2014]',
        'Manana W, Fagan J. Cervicofacial flaps. Open Access Atlas of Otolaryngology, Head & Neck Operative Surgery (undated, CC BY-NC 3.0). med.libretexts.org/@go/page/15455 [Manana]',
        'Pankratz J, Baer J, Mayer C, et al. Depth transitions of the frontal branch of the facial nerve: implications in SMAS rhytidectomy. JPRAS Open 2020;26:101–108. doi:10.1016/j.jpra.2019.11.009 [Pankratz 2020]',
        // abstract only
        'Tan ST, MacKinnon CA. Deep plane cervicofacial flap: a useful and versatile technique in head and neck surgery. Head Neck 2006;28:46–55. doi:10.1002/hed.20317' + ABS + ' [Tan 2006]',
        'Nq Huynh M, Rokui S, McRae MC. An outcome comparison of superficial versus deep plane dissection of cervicofacial flaps. J Plast Reconstr Aesthet Surg 2021;74:730–739. doi:10.1016/j.bjps.2020.11.049' + ABS + ' [Huynh 2021]',
        'Austen WG, Parrett BM, Taghinia A, et al. The subcutaneous cervicofacial flap revisited. Ann Plast Surg 2009;62:149–153. doi:10.1097/SAP.0b013e31819354f5' + ABS + ' [Austen 2009]',
        'Ch’ng S, Ashford BG, Gao K, et al. Reconstruction of post-radical parotidectomy defects. Plast Reconstr Surg 2012;129:275e–287e. doi:10.1097/PRS.0b013e318213a11a' + ABS + ' [Ch’ng 2012]',
        'De Virgilio A, Costantino A, Russo E, et al. Different surgical strategies in the prevention of Frey syndrome: a systematic review and meta-analysis. Laryngoscope 2021;131:1761–1768. doi:10.1002/lary.29414' + ABS + ' [De Virgilio 2021]',
        'Zeng XT, Tang XJ, Wang XJ, et al. AlloDerm implants for prevention of Frey syndrome after parotidectomy. Mol Med Rep 2012;5:974–980. doi:10.3892/mmr.2012.762' + ABS + ' [Zeng 2012]',
        'Linn YL, Khoo MSQ, Sultana R, et al. Allogenic acellular dermal matrix and rates of Frey syndrome post parotidectomy. Oral Surg Oral Med Oral Pathol Oral Radiol 2022;134:49–56. doi:10.1016/j.oooo.2021.12.123' + ABS + ' [Linn 2022]',
        'Stuzin JM, Wagstrom L, Kawamoto HK, et al. Anatomy of the frontal branch of the facial nerve. Plast Reconstr Surg 1989;83:265–271. doi:10.1097/00006534-198902000-00011' + ABS + ' [Stuzin 1989]',
        'Mehel DM, Demirel E, Koç R, et al. Intraoperative relationship between the retromandibular vein and the marginal mandibular branch of the facial nerve. Surg Radiol Anat 2026;48. doi:10.1007/s00276-026-03931-w' + ABS + ' [Mehel 2026]',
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
    'defect':      { label: 'Read the Defect',            domain: 'why' },
    'flap':        { label: 'Choose the Flap',            domain: 'why' },
    'plane':       { label: 'Choose the Plane',           domain: 'why' },

    'incision':    { label: 'Plan the Incision',          domain: 'steps' },
    'elevate':     { label: 'Raise It Over the Nerve',    domain: 'steps' },
    'lid':         { label: 'Hold the Eyelid Up',         domain: 'steps' },
    'contour':     { label: 'Contour & Frey Barrier',     domain: 'steps' },

    'nerve':       { label: 'Nerve Cut or Taken',         domain: 'backup' },
    'trouble':     { label: 'Flap, Lid, Leak',            domain: 'backup' },
    'defend':      { label: 'The Evidence',               domain: 'backup' },

    'case-cheek':  { label: 'Case: Skin, Gland, Lid',     domain: 'synthesis' },
};

const ITEMS = [
    // ------------------------------------------------------------ Why operate
    {
        id: 'q1', type: 'recall', section: 'Why Operate',
        stem: 'You are handed a cheek defect after parotidectomy with skin loss. What six facts do you state before naming a flap?',
        answer: '1. Unit and size.\n2. Depth: skin, SMAS, gland, mouth.\n3. Distance from the lower eyelid.\n4. Facial nerve: function before, continuity now.\n5. Radiation, smoking, diabetes.\n6. Neck dissection and existing incisions.',
        brief: 'Where, how deep, how near the lid, the nerve, the host, the neck.',
        detailed: 'Smokers, diabetics and radiated patients should get the most reliable flap rather than the neatest one [Baker].\n\nPearl: describe the **hole** well and the flap often names itself.',
        concepts: ['defect'],
    },
    {
        id: 'q2', type: 'mcq', section: 'Why Operate',
        stem: 'Which cheek unit has the most tightly fixed skin?',
        options: [
            { id: 'a', text: 'Medial' },
            { id: 'b', text: 'Buccal' },
            { id: 'c', text: 'Zygomatic' },
            { id: 'd', text: 'Lateral' },
        ],
        correct: 'c',
        brief: 'Firm attachments hold it to the malar bone.',
        detailed: 'Medial and buccal skin is thick and mobile, lateral skin moderately fixed [Baker].\n\nPearl: the fixed zone must be **released** before a flap will slide past it.',
        explanationImage: IMG + 'cheek-units.svg',
        explanationImageAlt: 'Labels for the four cheek units and how freely each moves (schematic)',
        concepts: ['defect'],
    },
    {
        id: 'q3', type: 'mcq', section: 'Why Operate',
        stem: 'A 5 cm lateral cheek skin defect overlies a superficial parotidectomy bed. There was no radiation and the neck skin is loose. Which flap is the usual first choice?',
        options: [
            { id: 'a', text: 'Cervicofacial flap' },
            { id: 'b', text: 'Paramedian forehead flap' },
            { id: 'c', text: 'Radial forearm free flap' },
            { id: 'd', text: 'Latissimus dorsi free flap' },
        ],
        correct: 'a',
        brief: 'Same skin, same incision, no distant donor site.',
        detailed: 'For lateral defects over 3 cm the chapter calls it probably the most useful flap [Baker].\n\nPearl: it repairs skin only. Volume needs a **second** plan.',
        concepts: ['flap'],
    },
    {
        id: 'q4', type: 'recall', section: 'Why Operate',
        stem: 'When do you leave the cervicofacial flap and go to a free flap?',
        answer: '1. Donor skin already radiated.\n2. Through-and-through defect.\n3. Deep volume loss, as after radical parotidectomy.\n4. Pedicle or neck skin already cut by other incisions.',
        brief: 'Radiated, through, deep, or already cut.',
        detailed: 'Earlier radiation and through-and-through defects are listed as contraindications [Manana]. The two can be combined: thigh flap for volume, cervicofacial flap for matching skin [Ch’ng 2012].\n\nPearl: "free flap **or** cervicofacial flap" is often the wrong question. It may be both.',
        concepts: ['flap'],
    },
    {
        id: 'q5', type: 'mcq', section: 'Why Operate',
        stem: 'After superficial parotidectomy, what makes a deep plane (beneath the SMAS) flap riskier than usual?',
        options: [
            { id: 'a', text: 'The facial artery has been tied at its origin' },
            { id: 'b', text: 'The temporal fat pad has slipped downward' },
            { id: 'c', text: 'The masseter has been detached from bone' },
            { id: 'd', text: 'The facial nerve is no longer covered by gland' },
        ],
        correct: 'd',
        brief: 'The branches now form the floor of the pocket.',
        detailed: 'One zone-based series raised its flaps superficial to the SMAS over the parotid and beneath platysma in the neck [Al Shetawi 2017].\n\nPearl: the gland was the nerve’s blanket. Ask who took it off.',
        explanationImage: IMG + 'planes-deep.svg',
        explanationImageAlt: 'Deep plane before and after superficial parotidectomy (schematic)',
        concepts: ['plane'],
    },
    {
        id: 'q6', type: 'recall', section: 'Why Operate',
        stem: 'You are asked: "Superficial or deep plane?" Give your answer, the main study against it, and that study’s weakness.',
        answer: '**Answer:** superficial to the SMAS over the parotid bed, beneath platysma in the neck. Consider deep for a smoker or a radiated cheek, with the nerve in view.\n**Against:** Jacono found 0% edge necrosis deep against 35% subcutaneous.\n**Weakness:** one surgeon, deep flaps mostly later, and no parotidectomy patients.',
        brief: 'Superficial over the bed, unless the skin needs the extra blood supply.',
        detailed: 'Series [Al Shetawi 2017] [Jacono 2014]. A pooled review found no difference, with only 44 deep flaps [Huynh 2021]. Tan used the deep plane with 11 parotidectomies and had one marginal necrosis in 18 flaps [Tan 2006].\n\nPearl: both answers can be right. The wrong answer is one without a **reason**.',
        concepts: ['plane', 'defend'],
    },
    // ------------------------------------------------------------ Critical steps
    {
        id: 'q7', type: 'recall', section: 'Critical Steps',
        stem: 'Trace the incision of a cervicofacial flap for a cheek defect in front of the lateral canthus.',
        answer: 'Upper outer corner of the defect → up and over, **above the lateral canthus** → sideburn → preauricular crease → around the lobule → neck crease, or postauricular hairline.',
        brief: 'Up, over, down, around, along.',
        detailed: 'This is the zone A design [Al Shetawi 2017]. A neck crease moves more; a hairline limb hides better [Baker].\n\nPearl: draw it so the parotid and neck surgeons can use the **same** line.',
        explanationImage: IMG + 'cheek-incision.svg',
        explanationImageAlt: 'Cervicofacial flap incision with two alternative lower limbs (schematic)',
        concepts: ['incision'],
    },
    {
        id: 'q8', type: 'mcq', section: 'Critical Steps',
        stem: 'Why does the incision run above the level of the lateral canthus?',
        options: [
            { id: 'a', text: 'To avoid the infraorbital nerve' },
            { id: 'b', text: 'To pull the lid up, not down' },
            { id: 'c', text: 'To include the angular artery' },
            { id: 'd', text: 'To reach the temporal hairline' },
        ],
        correct: 'b',
        brief: 'A high arc gives an upward vector at the eyelid.',
        detailed: 'Any inferior vector raises the risk of lower lid retraction [Baker].\n\nPearl: the ectropion is decided by the **pen**, before the knife.',
        concepts: ['incision', 'lid'],
    },
    {
        id: 'q9', type: 'mcq', section: 'Critical Steps',
        stem: 'You raise the flap over the zygomatic arch. Which plane best protects the temporal branch?',
        options: [
            { id: 'a', text: 'Directly beneath the SMAS' },
            { id: 'b', text: 'On the periosteum of the arch' },
            { id: 'c', text: 'In the subcutaneous fat' },
            { id: 'd', text: 'Beneath zygomaticus major' },
        ],
        correct: 'c',
        brief: 'Stay above the SMAS until you are past the arch.',
        detailed: 'It crosses about a fingerbreadth behind the lateral orbital rim [Baker]. Studies differ on its exact depth: superficial at the arch [Stuzin 1989], or entering the SMAS only about 10 mm above it [Pankratz 2020].\n\nPearl: you do not need to settle that debate to stay in **fat**.',
        explanationImage: IMG + 'cheek-nerve.svg',
        explanationImageAlt: 'Facial nerve branches on the side of the face (schematic)',
        concepts: ['elevate'],
    },
    {
        id: 'q10', type: 'recall', section: 'Critical Steps',
        stem: 'In the deep plane you meet zygomaticus major. Which side do you stay on, and why is it easy to get wrong?',
        answer: 'Stay **superficial** to it. Its nerve supply enters the deep surface.\nIt is easy to get wrong because the SMAS invests the muscle, so the path of least resistance runs beneath it.',
        brief: 'On top. The easy plane is the wrong one.',
        detailed: 'Find the muscle at its origin on the zygoma and follow it down [Baker].\n\nPearl: when a plane suddenly becomes easy, check that you have not changed planes.',
        concepts: ['elevate', 'plane'],
    },
    {
        id: 'q11', type: 'mcq', section: 'Critical Steps',
        stem: 'What should carry the weight of a cheek flap that reaches the lower eyelid?',
        options: [
            { id: 'a', text: 'Orbicularis muscle at the lid margin' },
            { id: 'b', text: 'Skin sutures along the lash line' },
            { id: 'c', text: 'A drain secured beneath the flap' },
            { id: 'd', text: 'Periosteum of the orbital rim' },
        ],
        correct: 'd',
        brief: 'Hang it from bone so the lid carries nothing.',
        detailed: 'Anchor to the inferior orbital rim and nasofacial sulcus with long-lasting absorbable suture [Baker]. The lateral rim and zygoma are used as well.\n\nPearl: test it. With the anchors tied, the skin edge should lie at the lid **without a stitch**.',
        explanationImage: IMG + 'cheek-suspension.svg',
        explanationImageAlt: 'Deep anchor points for a cheek flap (schematic)',
        concepts: ['lid'],
    },
    {
        id: 'q12', type: 'recall', section: 'Critical Steps',
        stem: 'List five steps that prevent ectropion, from clinic to dressing.',
        answer: '1. Test lid laxity before surgery.\n2. Incise above the lateral canthus.\n3. Anchor to orbital rim periosteum.\n4. Keep the pull up and sideways.\n5. Add canthopexy for a lax lid, and a Frost suture for the first days.',
        brief: 'Test, high, anchor, vector, support.',
        detailed: 'Lash-line incisions suit only firm young lids; canthopexy helps older ones [Baker]. Frost suture [Manana].\n\nPearl: facial weakness makes **every** lid a lax lid.',
        concepts: ['lid'],
    },
    {
        id: 'q13', type: 'recall', section: 'Critical Steps',
        stem: 'Compare fat, dermal matrix and a sternocleidomastoid flap for the parotid hollow: volume, Frey protection, main risk.',
        answer: '**Fat:** good volume; strong barrier; partly resorbs.\n**Dermal matrix:** little volume; strong barrier; cost and seroma.\n**Sternocleidomastoid:** moderate volume; weaker barrier; neck hollow and spinal accessory nerve risk.',
        brief: 'Fat fills, matrix blocks, muscle does a bit of both.',
        detailed: 'Odds ratios against no barrier: fat 0.11, matrix 0.09, muscle 0.38 [De Virgilio 2021]. Practical risks are from the study outline [Study doc].\n\nCaveat: the intervals overlap, so the order is uncertain.\n\nPearl: choose for the **hollow** first. Any of them beats nothing for Frey.',
        concepts: ['contour'],
    },
    {
        id: 'q14', type: 'mcq', section: 'Critical Steps',
        stem: 'A network meta-analysis gives fascia an odds ratio of 0.07 (0.004 to 0.57) and dermal matrix 0.09 (0.02 to 0.35) for Frey syndrome, each against no barrier. What is the fair conclusion?',
        options: [
            { id: 'a', text: 'Both help, and neither is shown to be better' },
            { id: 'b', text: 'Fascia is proven better than dermal matrix' },
            { id: 'c', text: 'Neither helps, because the intervals overlap' },
            { id: 'd', text: 'Dermal matrix works in fewer than one in ten' },
        ],
        correct: 'a',
        brief: 'Both intervals exclude 1. They overlap each other almost entirely.',
        detailed: 'Overlap with **each other** says the ranking is unsure. Overlap with **1** would say the effect is unsure [De Virgilio 2021].\n\nPearl: in a network, trust "against nothing" more than "first place".',
        concepts: ['contour', 'defend'],
    },
    // ------------------------------------------------------------ Backup plan
    {
        id: 'q15', type: 'mcq', section: 'Backup Plan',
        stem: 'A buccal branch must be sacrificed with the tumor. A 3 cm gap remains, and the great auricular nerve runs beside the tumor. Best plan today?',
        options: [
            { id: 'a', text: 'Great auricular nerve graft' },
            { id: 'b', text: 'Sural nerve graft' },
            { id: 'c', text: 'Repair under tension' },
            { id: 'd', text: 'Observation for a year' },
        ],
        correct: 'b',
        brief: 'Graft now, with a nerve from outside the cancer field.',
        detailed: 'The great auricular nerve is convenient but not if it is in the oncologic field [Study doc]. After radical parotidectomy, the nerve to vastus lateralis can come with a thigh flap [Ch’ng 2012].\n\nPearl: tag both nerve ends **when they are cut**, not when you are ready to graft.',
        concepts: ['nerve'],
    },
    {
        id: 'q16', type: 'recall', section: 'Backup Plan',
        stem: 'The upper division has been taken and grafted. What do you do for the eye, tonight and in this operation?',
        answer: '**Tonight:** lubricant by day, ointment and tape or a chamber at night.\n**This operation, if paralysis is certain:** upper lid weight and lateral canthal support.\n**Then:** ophthalmology review.',
        brief: 'Moisture and cover now. Weight and canthus while you are there.',
        detailed: 'One radical parotidectomy group combined nerve grafting with a lid weight and lateral canthopexy as its standard [Ch’ng 2012].\n\nPearl: the graft is for next year. The eye is for **tonight**.',
        concepts: ['nerve', 'lid'],
    },
    {
        id: 'q17', type: 'mcq', section: 'Backup Plan',
        stem: 'In recovery the cheek becomes tight, painful and swollen, and the drain is empty. What next?',
        options: [
            { id: 'a', text: 'Strip the drain and recheck tomorrow' },
            { id: 'b', text: 'Apply a firm wrap around the head' },
            { id: 'c', text: 'Open the wound and evacuate the clot' },
            { id: 'd', text: 'Request an ultrasound for the morning' },
        ],
        correct: 'c',
        brief: 'An empty drain with a tense cheek is a blocked drain.',
        detailed: 'Hematoma under a cervicofacial flap needs immediate evacuation [Manana]. Pressure threatens the random tip and the uncovered nerve.\n\nPearl: a compressive wrap treats the **observer**, not the clot.',
        concepts: ['trouble'],
    },
    {
        id: 'q18', type: 'recall', section: 'Backup Plan',
        stem: 'The flap is pale at its tip and will not quite reach. Give your moves in order, and one thing not to do.',
        answer: '1. Release sutures; check the base for a kink.\n2. Undermine further into the neck, or extend onto the chest.\n3. Re-anchor to the orbital rim.\n4. Graft or leave a small gap elsewhere.\n**Do not** excise the standing cone: it narrows the base.',
        brief: 'Release, extend, re-anchor, graft. Leave the cone.',
        detailed: 'In a tenuous flap the cone is left and removed 2 to 3 weeks later or more [Baker]. Extension onto the chest stops 2 cm from the sternal edge [Manana].\n\nPearl: put the gap where it matters least, never at the **eyelid**.',
        concepts: ['trouble'],
    },
    {
        id: 'q19', type: 'mcq', section: 'Backup Plan',
        stem: 'A pooled review compared 284 superficial with 44 deep plane cervicofacial flaps and found no difference in complications. What is the best reading?',
        options: [
            { id: 'a', text: 'The two planes are proven to be equivalent' },
            { id: 'b', text: 'The deep plane is unsafe in most patients' },
            { id: 'c', text: 'The superficial plane should be abandoned' },
            { id: 'd', text: 'A real difference could have been missed' },
        ],
        correct: 'd',
        brief: 'Forty-four flaps and rare events give little power.',
        detailed: 'Necrosis was about 3% and ectropion 2% overall [Huynh 2021].\n\nPearl: "no difference found" and "no difference" are separated by the **sample size**.',
        concepts: ['defend'],
    },
    {
        id: 'q20', type: 'recall', section: 'Backup Plan',
        stem: 'One series reports 35% edge necrosis and another 9% with the same subcutaneous flap. Give three reasons the numbers can differ without either being wrong.',
        answer: '1. **Definition:** one counted areas from 0.25 cm², including skin-only loss.\n2. **Patients:** more smokers or larger defects.\n3. **Surgeon and period:** early flaps against later ones.',
        brief: 'What was counted, in whom, and when.',
        detailed: 'Jacono counted small areas of epidermal loss [Jacono 2014]. Austen reported minor necrosis in 3 of 32 [Austen 2009].\n\nPearl: before you compare two rates, compare the two **definitions**.',
        concepts: ['defend', 'trouble'],
    },
    // ------------------------------------------------------------ Case
    {
        id: 'q21', type: 'recall', section: 'Synthesis Case',
        stem: 'Constructed case. A 72-year-old smoker has a skin cancer in the parotid region. After resection: 6 cm skin defect reaching 1 cm below the lateral lid, superficial parotidectomy, selective neck dissection, nerve intact. Give your plan in five parts.',
        answer: '1. **Skin:** cervicofacial flap, incision above the canthus and joined to the neck incision.\n2. **Plane:** superficial to the SMAS over the bed, or deep with the branches in view because of the smoking; beneath platysma in the neck.\n3. **Lid:** anchor to orbital rim; canthopexy, since lids are lax at this age.\n4. **Volume and barrier:** fat or dermal matrix, once margins allow.\n5. **Backup:** graft a gap, free flap if the skin fails.',
        brief: 'Skin, plane, lid, volume, backup.',
        detailed: 'The plane is the honest uncertainty: smoking argues for deep [Jacono 2014], the uncovered nerve argues against it [Al Shetawi 2017].\n\nPearl: say **both** arguments, then commit.',
        concepts: ['case-cheek', 'flap', 'plane'],
    },
    {
        id: 'q22', type: 'mcq', section: 'Synthesis Case',
        stem: 'Same patient. After you tie the skin sutures, the lateral lower lid sits 2 mm lower than on the other side. What should you do?',
        options: [
            { id: 'a', text: 'Accept it, since swelling will lift the lid' },
            { id: 'b', text: 'Undo it and re-anchor the flap higher' },
            { id: 'c', text: 'Remove a strip of skin below the lashes' },
            { id: 'd', text: 'Plan massage starting at two weeks' },
        ],
        correct: 'b',
        brief: 'If it pulls on the table, it will pull more as it scars.',
        detailed: 'Periosteal anchoring is the main defense against lid retraction [Baker]. Removing lid skin makes the shortage worse.\n\nPearl: sit the head up and look at **both** lids before you finish.',
        concepts: ['case-cheek', 'lid'],
    },
    {
        id: 'q23', type: 'mcq', section: 'Synthesis Case',
        stem: 'Same patient. At four months the cheek sweats and flushes at meals, and symptoms are bothersome. Which treatment has the best fit?',
        options: [
            { id: 'a', text: 'Intradermal botulinum toxin' },
            { id: 'b', text: 'Completion parotidectomy' },
            { id: 'c', text: 'Division of the facial nerve' },
            { id: 'd', text: 'Oral antibiotics for two weeks' },
        ],
        correct: 'a',
        brief: 'Frey syndrome: block the misdirected cholinergic signal.',
        detailed: 'Map the area first with a starch-iodine test [Study doc]. The effect wears off and can be repeated.\n\nPearl: the barrier you place in the first operation is easier than the injections you give after it.',
        concepts: ['case-cheek', 'contour'],
    },
];

const __mod = { meta, DOMAINS, CONCEPTS, ITEMS };
window.__MCQ_MODULE = __mod;
(window.OKSAT_MODULES = window.OKSAT_MODULES || {})['cheek-reconstruction'] = __mod;
})();
