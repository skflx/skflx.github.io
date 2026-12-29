(function () {
/* =================================================================
   Midface Fractures: Buttresses, Le Fort, Nasal, Zygomaticomaxillary
   Quiz · Facial Plastics & Recon Module
   ================================================================= */
/* Sources: the owner's resident-review decks (slide order and
   content): "Midface Trauma" (B. Scott), "Resident Review: Midface
   Fractures" (3/20/2017), "Mandible and Midface Trauma" (08-2022,
   ZMC section), "ZMC and Mandible Trauma" (09-2018), "All of Facial
   Trauma" (Facial Trauma Overview), and "PGY-2 Trauma Crash Course"
   (KLS Martin, nasal fracture slide). The decks point to the AO
   Foundation Surgery Reference (CMF); the owner will add AO content
   later. NOE and orbital fractures are in the separate
   orbit-noe-trauma module.
   Added from the AO text (Cienfuegos et al., Principles of Internal
   Fixation of the Craniomaxillofacial Skeleton, AO Foundation 2012, as
   supplied in the owner's mastery note): posterior buttress access,
   palatal fracture subtypes and the unrecognized-split pitfall, Le Fort
   I plating, the Zingg classification, and the rotation argument for
   multi-point fixation.
   No figures: the decks' images are unlabeled screenshots, CT
   studies, or manufacturer slides; none is used.
   Discrepancy policy: the highest-ranked source is keyed;
   disagreements and "added" (standard teaching not in the decks) or
   deck-only claims are named in the explanation under Discrepancy:
   or Caveat:. Nothing here is clinically verified; the owner sets
   that. */

const IMG = 'images/quiz/midface-fractures/';

const meta = {
    title: 'Midface\nFractures',
    subtitle:
        'Facial buttresses, Le Fort I to III, nasal bone fractures, the zygomaticomaxillary complex and arch, Gillies and Keen approaches, closed reduction and one- to four-point fixation, and three integrating cases.',
    kicker: 'Facial Plastics & Recon Module',
    id: 'midface-fractures',
    sources: [
        'Resident review decks (owner): Midface Trauma (Scott); Resident Review Midface Fractures 2017 (Moneta); Mandible and Midface Trauma 08-2022; ZMC and Mandible Trauma 09-2018; All of Facial Trauma; PGY-2 Trauma Crash Course (KLS Martin)',
        'AO Foundation Surgery Reference, craniomaxillofacial trauma (referenced by the decks; the owner will add content)',
        'Cienfuegos R, Figari M, Lim TC, Cornelius CP, Kunz C, Antonyshyn O, Shumrick KA, Chadwell JB. Principles of Internal Fixation of the Craniomaxillofacial Skeleton. AO Foundation; 2012 (owner mastery note: buttresses, palatal fractures, Zingg, fixation ladder)',
        'AO-text figures (palatal fracture incidence, plate counts, the Zingg wording) are single-source; unvetted',
        'Claims marked "added" (Keen approach, coronoid impingement, septal hematoma, Le Fort mobility testing) are standard teaching not stated in the decks; unvetted',
        'Figures: bone rendered from BodyParts3D, © The Database Center for Life Science, CC BY 4.0, modified',
    ],
};

const DOMAINS = {
    buttresses: { label: 'Buttresses & Occlusion',  color: '#7A5A3A', hex: 'rgba(122,90,58,0.13)' },
    lefort:     { label: 'Le Fort Fractures',       color: '#2C5454', hex: 'rgba(44,84,84,0.14)' },
    nasal:      { label: 'Nasal Bone Fractures',    color: '#6E4A6B', hex: 'rgba(110,74,107,0.14)' },
    zmc:        { label: 'Zygomaticomaxillary Complex', color: '#4E6B4A', hex: 'rgba(78,107,74,0.14)' },
    fixation:   { label: 'ZMC Reduction & Fixation', color: '#9A4B2E', hex: 'rgba(154,75,46,0.14)' },
    cases:      { label: 'Cases',                   color: '#8B4513', hex: 'rgba(139,69,19,0.14)' },
};

const CONCEPTS = {

    // buttresses & occlusion
    'vertical-buttresses':  { label: 'Vertical Buttresses',          domain: 'buttresses' },
    'horizontal-buttresses':{ label: 'Horizontal Buttresses',        domain: 'buttresses' },
    'angle-class':          { label: 'Angle Classification',         domain: 'buttresses' },
    'occlusion-terms':      { label: 'Overjet, Overbite, Crossbite', domain: 'buttresses' },
    'fracture-patterns':    { label: 'Fracture Pattern Vocabulary',  domain: 'buttresses' },
    'posterior-buttress':   { label: 'Posterior Buttress',           domain: 'buttresses' },

    // le fort
    'lefort-1':             { label: 'Le Fort I',                    domain: 'lefort' },
    'lefort-2':             { label: 'Le Fort II',                   domain: 'lefort' },
    'lefort-3':             { label: 'Le Fort III',                  domain: 'lefort' },
    'lefort-exam':          { label: 'Le Fort Examination',          domain: 'lefort' },
    'lefort-goals':         { label: 'Le Fort Goals & Approaches',   domain: 'lefort' },
    'order-of-operation':   { label: 'Order of Operation',           domain: 'lefort' },
    'palatal-fracture':     { label: 'Palatal Fractures',            domain: 'lefort' },
    'lefort-fixation':      { label: 'Le Fort Plating',              domain: 'lefort' },

    // nasal
    'nasal-epi':            { label: 'Nasal Fracture Basics',        domain: 'nasal' },
    'nasal-timing':         { label: 'Nasal Fracture Timing',        domain: 'nasal' },
    'nasal-repair':         { label: 'Closed vs Open Repair',        domain: 'nasal' },

    // zmc
    'zygoma-anatomy':       { label: 'Zygoma Articulations',         domain: 'zmc' },
    'zmc-lines':            { label: 'ZMC Fracture Lines',           domain: 'zmc' },
    'zmc-orbit':            { label: 'Sphenozygomatic Alignment',    domain: 'zmc' },
    'zingg':                { label: 'Zingg Classification',         domain: 'zmc' },
    'zygomatic-arch':       { label: 'Isolated Arch Fractures',      domain: 'zmc' },
    'gillies':              { label: 'Gillies Approach',             domain: 'zmc' },
    'keen':                 { label: 'Keen Approach',                domain: 'zmc' },

    // fixation
    'zmc-closed':           { label: 'ZMC Closed Reduction',         domain: 'fixation' },
    'point-fixation':       { label: '1- to 4-Point Fixation',       domain: 'fixation' },
    'zmc-rotation':         { label: 'Rotation & Verifying Reduction', domain: 'fixation' },
    'forced-duction':       { label: 'Forced Duction & Ophthalmology', domain: 'fixation' },
    'coronal':              { label: 'Coronal Approach Risks',       domain: 'fixation' },

    // cases
    'case-lefort':          { label: 'Case: Le Fort Pattern',        domain: 'cases' },
    'case-zmc':             { label: 'Case: ZMC Fracture',           domain: 'cases' },
    'case-arch':            { label: 'Case: Isolated Arch',          domain: 'cases' },
    'case-nasal':           { label: 'Case: Nasal Fracture',         domain: 'cases' },
    'case-palate':          { label: 'Case: Le Fort I with Palatal Split', domain: 'cases' },
};

const ITEMS = [

// ════════════════ BUTTRESSES & OCCLUSION ════════════════

{
    id: 'q1', type: 'recall', section: 'Buttresses & Occlusion',
    stem: 'Name the vertical buttresses of the midface and what each connects.',
    answer: `• Medial (nasomaxillary) — anterior maxillary alveolus to the frontal bone, paired
• Lateral (zygomaticomaxillary) — lateral maxillary alveolus to the zygomatic process of the temporal bone
• Posterior (pterygomaxillary) — maxilla to the sphenoid bone
• Also the ramus of the mandible (deck bracket)`,
    brief: 'Three vertical buttresses transmit chewing forces to the skull base; the mandibular ramus is a fourth in the deck.',
    detailed: 'These are the pillars that give vertical height to the midface and carry occlusal load upward. Restoring them restores facial height and projection. Pearl: Le Fort I sits below the buttress insertions, Le Fort II and III cross them, so higher Le Fort levels need more buttress repair. [[vet|In the figure, the buttress bands were placed by hand.]]',
    explanationImage: IMG + 'buttresses.webp',
    explanationImageAlt: 'Skull turned slightly to its left: blue bands mark the medial and lateral vertical buttresses, green bands the frontal bar, the rim and arch, and the alveolus (schematic)',
    concepts: ['vertical-buttresses'],
    skoto: ['Trauma/The facial skeleton absorbs impact forces through vertical and horizontal structural buttresses'],
},
{
    id: 'q2', type: 'recall', section: 'Buttresses & Occlusion',
    stem: 'Name the horizontal buttresses, and the one the 2022 deck calls most important for AP position of the malar eminence.',
    answer: `• Frontal bar — superior orbital rims and the frontal bone between them
• Zygomatic arch, zygomatic bone, and inferior orbital rim — the most important; defines the AP position of the malar eminence
• Arch of the hard palate and arch of the mandible (angle, body, symphysis)`,
    brief: 'Horizontal buttresses set width and AP projection; the zygomatic arch to inferior orbital rim set malar position.',
    detailed: 'Vertical buttresses restore height; horizontal buttresses restore width and projection. A fixated vertical buttress with a collapsed horizontal one gives a face that is tall but flat or wide. Pearl: this is why the arch matters in ZMC fractures (see below).',
    explanationImage: IMG + 'buttresses.webp',
    explanationImageAlt: 'Skull turned slightly to its left: blue bands mark the medial and lateral vertical buttresses, green bands the frontal bar, the rim and arch, and the alveolus (schematic)',
    concepts: ['horizontal-buttresses', 'zygomatic-arch'],
    skoto: [
        'Trauma/The facial skeleton absorbs impact forces through vertical and horizontal structural buttresses',
        'Trauma/Anatomical reduction of the zygomatic arch restores lateral facial width and anteroposterior malar projection in panfacial trauma',
    ],
},
{
    id: 'q3', type: 'mcq', section: 'Buttresses & Occlusion',
    stem: 'Which statement about arch size and occlusion is correct?',
    options: [
        { id: 'a', text: 'The maxillary arch is larger, so maxillary teeth normally overlap the mandibular teeth'  },
        { id: 'b', text: 'The arches are equal; overjet is zero in normal occlusion'  },
        { id: 'c', text: 'Angle class II is a prognathic mandible'  },
        { id: 'd', text: 'The mandibular arch is larger, so mandibular teeth overlap the maxillary teeth'  },
    ],
    correct: 'a',
    brief: 'The maxillary dentoalveolar arch is the larger one; the upper teeth overlap the lower.',
    detailed: 'Added: the deck poses the question without a printed answer. Angle class I places the mesiobuccal cusp of the maxillary first molar in the buccal groove of the mandibular first molar; class II is the mandible retruded (distal); class III is the mandible protruded (mesial). Overjet is the horizontal incisor distance, overbite the vertical overlap, crossbite a mandibular tooth buccal to its maxillary counterpart. Pearl: in a midface fracture you are restoring the patient’s premorbid bite, so ask what it was.',
    concepts: ['angle-class', 'occlusion-terms'],
},
{
    id: 'q4', type: 'mcq', section: 'Buttresses & Occlusion',
    stem: 'The ED consults you for a mandible fracture. According to the Facial Trauma Overview, how should you approach the rest of the patient?',
    options: [
        { id: 'a', text: 'Because CT is unreliable for facial trauma'  },
        { id: 'b', text: 'Because facial fractures are all treated identically'  },
        { id: 'c', text: 'Because a full head and neck exam is needed, with special attention to vision, occlusion, sensation, and airway obstruction'  },
        { id: 'd', text: 'Because cribriform fractures never need surgery'  },
    ],
    correct: 'c',
    brief: 'Do a full head and neck exam; prioritize vision, occlusion, sensation, and airway.',
    detailed: 'The overview lists the pattern vocabulary: midface (Le Fort 1 to 3, NOE 1 to 3, palatoalveolar, nasal, orbit floor, roof, medial and lateral walls, combined; ZMC combination or isolated arch), mandible (parasymphysis and symphysis, body, angle and ramus, condyle), and cranial vault and skull base (frontal sinus anterior table, posterior table, recess; temporal bone; sphenoid; cribriform). Pearl: describe each fracture as open or closed, displaced or not, comminuted or not, then classify.',
    concepts: ['fracture-patterns'],
},

{
    id: 'q33', type: 'mcq', section: 'Buttresses & Occlusion',
    stem: 'Why is the posterior (pterygomaxillary) buttress not plated directly in midface repair?',
    options: [
        { id: 'a', text: 'It is not load-bearing in the adult'  },
        { id: 'b', text: 'It is surgically inaccessible, so it is restored indirectly by reducing the anterior buttresses and setting the occlusion'  },
        { id: 'c', text: 'It heals reliably in every fracture pattern without any reduction'  },
        { id: 'd', text: 'It is exposed only through the coronal approach, which is reserved for Le Fort III'  },
    ],
    correct: 'b',
    brief: 'The posterior buttress cannot be exposed; its alignment follows from accurate anterior buttress reduction and occlusion.',
    detailed: 'The pterygomaxillary buttress runs from the maxillary tuberosity to the pterygoid plates, deep behind the maxilla. Fixing the medial and lateral buttresses with the teeth in the premorbid bite re-establishes AP position and the posterior height indirectly. Pearl: a posterior open bite after plating means the maxilla is still tipped or telescoped at the unseen posterior buttress, so recheck the anterior reduction rather than the bite alone. Source: AO text (single source for the wording "inaccessible, restored indirectly"); the decks list the buttress but do not discuss access.',
    concepts: ['vertical-buttresses', 'posterior-buttress'],
},

// ════════════════ LE FORT FRACTURES ════════════════

{
    id: 'q5', type: 'mcq', section: 'Le Fort Fractures',
    stem: 'A fracture extends from the pyriform aperture, along the lateral maxillary walls, and through the septum to the pterygoid plates, leaving a mobile tooth-bearing segment. Which is it, and what is its name?',
    options: [
        { id: 'a', text: 'Le Fort II, "pyramidal"'  },
        { id: 'b', text: 'Le Fort I, "floating palate"'  },
        { id: 'c', text: 'Le Fort III, "craniofacial dysjunction"'  },
        { id: 'd', text: 'Le Fort I, "pyramidal"'  },
    ],
    correct: 'b',
    brief: 'Le Fort I separates the teeth-bearing maxilla from the face: the floating palate.',
    detailed: 'The fracture runs horizontally above the tooth roots, through the pyriform aperture, lateral maxillary walls, septum, and the pterygoid plates. The segment is mobile, producing malocclusion. Pearl: a mobile tooth-bearing maxilla with an intact nasal bridge and orbit is Le Fort I until proven otherwise. [[vet|In the figure, the lines were placed by hand: the height of I, the course of II beside the infraorbital foramen, and the course of III across the orbit.]]',
    explanationImage: IMG + 'le-fort.webp',
    explanationImageAlt: 'Two skulls, front view on the left and turned view on the right, with the Le Fort I (solid blue), II (solid red) and III (dashed black) lines (schematic)',
    concepts: ['lefort-1'],
    skoto: ['FPRS/Le Fort I fractures separate the hard palate and require bilateral buttress plate fixation'],
},
{
    id: 'q6', type: 'recall', section: 'Le Fort Fractures',
    stem: 'List the structures a Le Fort II ("pyramidal") fracture passes through.',
    answer: `• Nasofrontal junction
• Medial orbital wall (nasoorbitoethmoid area)
• Infraorbital rim
• Face of the maxilla, often through the infraorbital foramen
• Pterygoid plates

Notes: involves the orbit; must check occlusion; significant bleeding; CSF leak risk`,
    brief: 'Pyramidal: nasofrontal junction, medial orbit, infraorbital rim, maxillary face, pterygoid plates; the zygoma stays attached to the skull.',
    detailed: 'The apex of the pyramid is at the nasofrontal junction, the base at the tooth-bearing maxilla, so the nose and central face move as one piece with the palate. Because the fracture passes the ethmoid region, a CSF leak is possible and bleeding can be brisk. Pearl: infraorbital foramen involvement explains the cheek and upper-lip numbness.',
    explanationImage: IMG + 'le-fort.webp',
    explanationImageAlt: 'Two skulls, front view on the left and turned view on the right, with the Le Fort I (solid blue), II (solid red) and III (dashed black) lines (schematic)',
    concepts: ['lefort-2'],
    skoto: ['FPRS/Le Fort II pyramidal and Le Fort III craniofacial disjunction fractures disrupt facial buttresses'],
},
{
    id: 'q7', type: 'recall', section: 'Le Fort Fractures',
    stem: 'List the seven structures crossed by a Le Fort III fracture.',
    answer: `• Nasofrontal junction
• Medial orbital wall
• Floor of the orbit
• Inferior orbital fissure
• Sphenozygomatic suture
• Frontozygomatic suture
• Zygomatic arch`,
    brief: 'Complete craniofacial dysjunction: the face separates from the skull base across the nasofrontal, orbital, and zygomatic lines.',
    detailed: 'The 2017 deck summarizes as nasofrontal, maxillofrontal, and zygomaticofrontal sutures plus the orbital walls. Pearl: Le Fort III is craniofacial dysjunction, so the zygoma moves with the face (unlike Le Fort II), and the lateral orbit through the greater wing is the key alignment to restore.',
    explanationImage: IMG + 'le-fort.webp',
    explanationImageAlt: 'Two skulls, front view on the left and turned view on the right, with the Le Fort I (solid blue), II (solid red) and III (dashed black) lines (schematic)',
    concepts: ['lefort-3'],
    skoto: ['FPRS/Le Fort II pyramidal and Le Fort III craniofacial disjunction fractures disrupt facial buttresses'],
},
{
    id: 'q8', type: 'mcq', section: 'Le Fort Fractures',
    stem: 'A trauma patient has a mobile maxilla with the nasal bridge and medial canthi moving together on palpation, and a CT showing fracture through the infraorbital rim and infraorbital foramen. Which pattern?',
    options: [
        { id: 'a', text: 'Le Fort III'  },
        { id: 'b', text: 'Isolated ZMC'  },
        { id: 'c', text: 'Le Fort I'  },
        { id: 'd', text: 'Le Fort II'  },
    ],
    correct: 'd',
    brief: 'Infraorbital rim and foramen with nasal bridge movement: Le Fort II.',
    detailed: 'Le Fort I does not reach the orbit; Le Fort III crosses the zygomaticofrontal suture and arch; Le Fort II crosses the infraorbital rim and foramen and the nasofrontal junction. Added: the exam maneuver is to grasp the anterior maxilla and rock it while palpating the nasofrontal junction and infraorbital rim. Pearl: real injuries are often mixed or asymmetric, with a different Le Fort level on each side.',
    concepts: ['lefort-exam', 'lefort-2'],
    skoto: ['FPRS/Le Fort II pyramidal and Le Fort III craniofacial disjunction fractures disrupt facial buttresses'],
},
{
    id: 'q9', type: 'mcq', section: 'Le Fort Fractures',
    stem: 'Which are the goals of Le Fort management in the 2022 and Midface decks?',
    options: [
        { id: 'a', text: 'Avoid all open reduction'  },
        { id: 'b', text: 'Maximize midface height, regardless of occlusion'  },
        { id: 'c', text: 'Achieve open bite for airway'  },
        { id: 'd', text: 'Restore preinjury occlusion and facial projection and width'  },
    ],
    correct: 'd',
    brief: 'Two goals: preinjury occlusion; facial projection and width.',
    detailed: 'Closed treatment is considered for minimal displacement, intact occlusion, and a compliant patient. Otherwise open treatment restores the buttresses. Pearl: the maxillomandibular occlusion is the reference you build the face around.',
    concepts: ['lefort-goals'],
    skoto: [
        'FPRS/Le Fort I fractures separate the hard palate and require bilateral buttress plate fixation',
        'FPRS/Le Fort II pyramidal and Le Fort III craniofacial disjunction fractures disrupt facial buttresses',
    ],
},
{
    id: 'q10', type: 'recall', section: 'Le Fort Fractures',
    stem: 'List the common surgical approaches for Le Fort fractures and what each exposes.',
    answer: `• Sublabial — medial and lateral buttresses
• Coronal — nasofrontal junction, frontal bones, zygomaticofrontal, zygomatic arch
• Transconjunctival — orbital floor and rim
• Upper lid blepharoplasty — frontozygomatic suture`,
    brief: 'Sublabial for buttresses, coronal for upper face and arch, transconjunctival for floor and rim, blepharoplasty incision for the frontozygomatic suture.',
    detailed: 'The sublabial approach is the workhorse for Le Fort I and the lower buttresses; the coronal approach is needed for Le Fort III and for frontal and nasofrontal exposure. Pearl: pick the incision for the fracture lines you must see to verify reduction.',
    concepts: ['lefort-goals'],
    skoto: [
        'FPRS/Le Fort I fractures separate the hard palate and require bilateral buttress plate fixation',
        'FPRS/Zygomaticomaxillary complex fractures disrupt four buttress articulations requiring multi-point reduction',
    ],
},
{
    id: 'q11', type: 'mcq', section: 'Le Fort Fractures',
    stem: 'What is the general order of operation for open treatment of a Le Fort fracture in the 2022 deck?',
    options: [
        { id: 'a', text: 'Plate fractures, then place IMF, then expose'  },
        { id: 'b', text: 'Place IMF screws or arch bars, expose all fractures, place into MMF, plate fractures, then repair soft tissue'  },
        { id: 'c', text: 'Expose, plate, then place MMF'  },
        { id: 'd', text: 'Soft-tissue repair first to control bleeding'  },
    ],
    correct: 'b',
    brief: 'IMF devices, expose everything, MMF, plate, soft tissue.',
    detailed: 'Exposing every fracture before fixation lets you see which pieces move and avoid fixing a segment in the wrong position. MMF sets the occlusion that all the plating references. Pearl: a missed fracture that stays mobile will pull the construct out of position.',
    concepts: ['order-of-operation'],
    skoto: [
        'FPRS/Le Fort I fractures separate the hard palate and require bilateral buttress plate fixation',
        'Trauma/Mandibulomaxillary fixation with arch bars or cortical screws establishes the central occlusal relationship',
    ],
},

{
    id: 'q34', type: 'recall', section: 'Le Fort Fractures',
    stem: 'Name the palatal fracture subtypes that accompany Le Fort fractures, and the pitfall of an unrecognized sagittal split.',
    answer: `• Sagittal (midline)
• Parasagittal (para-alveolar)
• Transverse

Pitfall: placing MMF on an unrecognized sagittal split telescopes or rotates the maxillary halves, fixing the patient in a crossbite with a distorted arch width`,
    brief: 'Palatal splits are sagittal, parasagittal, or transverse; an unrecognized sagittal split makes MMF register the wrong arch form.',
    detailed: 'MMF aligns each maxillary segment to the mandible, so if the maxilla is in two pieces, each half is pulled to a different place and the arch collapses or splays. Look for a midline palatal mucosal tear, a step or gap between the central incisors, and a split in the axial bone window. Pearl: the same lesion can be asymmetric, with a parasagittal split on one side only. Caveat: the AO text gives an incidence of 8 to 15% of Le Fort fractures and describes the unrecognized-split outcome as a widened intercanine distance; both are single-source, and a PubMed search found no indexed series to confirm them. The direction of the arch distortion varies with the displacement of the halves.',
    concepts: ['palatal-fracture'],
    skoto: ['Trauma/Sagittal palatal split fractures require transpalatal reduction prior to mandibulomaxillary fixation to prevent arch widening'],
},
{
    id: 'q35', type: 'mcq', section: 'Le Fort Fractures',
    stem: 'A Le Fort I has an unrecognized sagittal palatal split and the surgeon places MMF first, then plates the pyriform and zygomaticomaxillary buttresses. What is the expected result?',
    options: [
        { id: 'a', text: 'Normal occlusion, because MMF always reduces the palate'  },
        { id: 'b', text: 'An anterior open bite from posterior premature contact'  },
        { id: 'c', text: 'The halves are held telescoped or rotated, locking in a crossbite with an abnormal arch width'  },
        { id: 'd', text: 'Nonunion of the pterygoid plates only'  },
    ],
    correct: 'c',
    brief: 'MMF cannot reduce a palate that is in two pieces; the halves are fixed malpositioned.',
    detailed: 'The occlusion is the reference for every plate in the construct, so a malpositioned half becomes a permanent crossbite once the buttresses are plated to it. The remedy is to reduce and stabilize the palate first and then use MMF to register the maxilla to the mandible. Reconciling with q11: the AO text puts palatal fixation before MMF, the 2022 deck puts exposure of all fractures before MMF; the two agree if the palate is among the fractures you expose and fix before locking. Pearl: check the width of the reduced maxillary arch against the intact mandibular arch before locking.',
    concepts: ['palatal-fracture', 'order-of-operation'],
    skoto: ['Trauma/Sagittal palatal split fractures require transpalatal reduction prior to mandibulomaxillary fixation to prevent arch widening'],
},
{
    id: 'q36', type: 'mcq', section: 'Le Fort Fractures',
    stem: 'What is the standard open fixation of a Le Fort I once the palate and occlusion are set?',
    options: [
        { id: 'a', text: 'Coronal approach with plates at both zygomaticofrontal sutures and arches'  },
        { id: 'b', text: 'A single plate across the nasofrontal junction'  },
        { id: 'c', text: 'Closed treatment with MMF and no hardware'  },
        { id: 'd', text: 'Sublabial exposure with four miniplates: two at the pyriform aperture and two at the zygomaticomaxillary buttresses'  },
    ],
    correct: 'd',
    brief: 'Le Fort I is plated at the medial and lateral buttresses on both sides, typically with 1.5 to 2.0 mm L or curved plates.',
    detailed: 'These are the four buttress points that carry occlusal load upward. Le Fort II adds the infraorbital rims (transconjunctival or subciliary) and the nasofrontal junction (Lynch or subbrow); Le Fort III adds both zygomaticofrontal sutures, the zygomatic arches, and the nasofrontal junction through a coronal approach. Pearl: each higher Le Fort level reuses the lower plates and adds exposure at the new fracture lines. Source: AO text for the plate count and sizes; the decks name the approaches (q10) but not the plate count.',
    concepts: ['lefort-fixation', 'lefort-goals'],
    skoto: ['FPRS/Le Fort I fractures separate the hard palate and require bilateral buttress plate fixation'],
},

// ════════════════ NASAL BONE FRACTURES ════════════════

{
    id: 'q12', type: 'mcq', section: 'Nasal Bone Fractures',
    stem: 'Which statement about nasal bone fractures is correct?',
    options: [
        { id: 'a', text: 'They are the most common facial fracture; repair is for cosmesis or obstruction'  },
        { id: 'b', text: 'They are repaired only before 3 hours or after 5 to 10 days, never in between'  },
        { id: 'c', text: 'They have no functional consequence'  },
        { id: 'd', text: 'They are rare and always need ORIF'  },
    ],
    correct: 'a',
    brief: 'Most common facial fracture; indications for repair are cosmesis and obstruction (function).',
    detailed: 'Added for the exam: the KLS crash course also lists septal hematoma under the nose exam. A septal hematoma needs drainage because it can lead to septal necrosis and saddle deformity. Pearl: examine the septum on every nasal injury.',
    concepts: ['nasal-epi'],
    skoto: ['FPRS/Nasal bone fractures are reduced within seven to fourteen days using closed reduction under local or general anesthesia'],
},
{
    id: 'q13', type: 'mcq', section: 'Nasal Bone Fractures',
    stem: 'The decks give two windows for nasal fracture repair. Which pair?',
    options: [
        { id: 'a', text: 'Under 3 hours, or 6 weeks'  },
        { id: 'b', text: 'Under 24 hours, or 3 to 4 weeks'  },
        { id: 'c', text: 'Under 3 hours, or 5 to 10 days after trauma'  },
        { id: 'd', text: 'Only after 6 weeks'  },
    ],
    correct: 'c',
    brief: 'Within 3 hours (before swelling), or 5 to 10 days (after swelling settles).',
    detailed: 'In the first hours edema has not obscured the contour; between hours and days, swelling makes it difficult to judge the reduction; by 5 to 10 days edema has settled but bone has not yet healed. Options are closed or open repair. Caveat: windows of 7 to 14 days are also taught; the decks agree on 5 to 10. Pearl: waiting too long (beyond about 2 weeks in adults) makes a closed reduction unreliable.',
    concepts: ['nasal-timing'],
},
{
    id: 'q14', type: 'mcq', section: 'Nasal Bone Fractures',
    stem: 'A 22-year-old has a deviated nose after a punch 6 days ago. Swelling has settled and he reports obstruction. What is appropriate?',
    options: [
        { id: 'a', text: 'Closed reduction now, within the 5 to 10 day window'  },
        { id: 'b', text: 'Wait 6 weeks for the bone to heal first'  },
        { id: 'c', text: 'Immediate open reduction with coronal approach'  },
        { id: 'd', text: 'Antibiotics only'  },
    ],
    correct: 'a',
    brief: 'Day 6, edema settled, functional complaint: closed reduction is within the window.',
    detailed: 'Both cosmetic deformity and nasal obstruction are indications. Open treatment is reserved for fractures that cannot be reduced or held closed, a deviated septum, or complex injuries (septorhinoplasty). Pearl: tell the patient that a residual deformity may need later septorhinoplasty.',
    concepts: ['nasal-timing', 'nasal-repair'],
},

// ════════════════ ZYGOMATICOMAXILLARY COMPLEX ════════════════

{
    id: 'q15', type: 'recall', section: 'Zygomaticomaxillary Complex',
    stem: 'With which bones does the zygoma articulate, and from which structure does the arch form?',
    answer: `Frontal view:
• Maxilla (medially)
• Frontal bone (superiorly)
• Greater wing of the sphenoid (posteriorly, within the orbit)

Lateral view:
• Temporal process of the zygoma + zygomatic process of the temporal bone = zygomatic arch`,
    brief: 'Maxilla, frontal, sphenoid (greater wing), and temporal (arch).',
    detailed: 'The zygoma maintains facial width and cheek prominence and forms much of the lateral orbit. Zygomaticus major and minor and part of orbicularis oculi attach anteriorly; the masseter attaches below to the arch and produces the inferior displacing force on the zygoma. Pearl: that masseter pull is why a ZMC fracture often resettles after a closed reduction.',
    concepts: ['zygoma-anatomy'],
    skoto: ['FPRS/Zygomaticomaxillary complex fractures disrupt four buttress articulations requiring multi-point reduction'],
},
{
    id: 'q16', type: 'mcq', section: 'Zygomaticomaxillary Complex',
    stem: 'A CT shows a fracture of the lateral orbital wall at the sphenozygomatic suture. Why is this suture used to judge reduction?',
    options: [
        { id: 'a', text: 'It is the only suture the coronal approach reaches'  },
        { id: 'b', text: 'It bears the masseter pull'  },
        { id: 'c', text: 'Alignment of the zygoma with the greater wing of the sphenoid in the lateral orbit confirms anatomic reduction of the orbital walls'  },
        { id: 'd', text: 'It is the thickest bone in the complex'  },
    ],
    correct: 'c',
    brief: 'The sphenozygomatic alignment is the key reduction check, and all ZMC fractures involve the orbit.',
    detailed: 'Reduction must reproduce the original structure of the complex and the alignment of the orbital walls. Proper lateral wall reduction requires the greater wing of the sphenoid and the zygoma to be aligned. The arch, which is not a true arch and is relatively straight centrally, sets facial width and AP projection. Pearl: if the SZ suture lines up and the arch is out, you have width wrong; if the arch is right and the SZ is off, you have orbital volume wrong.',
    concepts: ['zmc-orbit'],
    skoto: [
        'Trauma/The sphenozygomatic suture along the lateral orbital wall serves as the primary key for three-dimensional ZMC reduction',
        'FPRS/Zygomaticomaxillary complex fractures disrupt four buttress articulations requiring multi-point reduction',
    ],
},
{
    id: 'q17', type: 'recall', section: 'Zygomaticomaxillary Complex',
    stem: 'Describe the four fracture lines of a ZMC fracture in the Facial Trauma Overview, and the three sutures usually named.',
    answer: `1. Inferior orbital fissure along the zygomaticosphenoid suture to the zygomaticofrontal suture
2. Inferior orbital fissure along the orbital plate of the maxilla, across the infraorbital rim and anterior maxillary face, to the zygomaticomaxillary suture or buttress
3. Inferior orbital fissure along the infratemporal maxilla, passing anteriorly under the zygomaticomaxillary buttress
4. Zygomatic arch fracture

Sutures: ZF, ZS, ZM`,
    brief: 'ZMC fractures involve ZF, ZS, and ZM separations plus the arch (the fourth point).',
    detailed: 'The older "tripod" label describes ZF, ZM (infraorbital rim and buttress), and ZS separations; "tetrapod" adds the arch. All ZMC fractures involve the orbit. Pearl: whether the arch is broken determines whether you need a fourth exposure. [[vet|In the figure, the fracture lines were placed by hand, including where the arch breaks.]]',
    explanationImage: IMG + 'zmc.webp',
    explanationImageAlt: 'Left zygoma tinted, with fracture lines in red and exposure points 1 buttress, 2 frontozygomatic suture, 3 infraorbital rim, 4 arch; alignment checked at the sphenozygomatic suture (schematic)',
    concepts: ['zmc-lines'],
    skoto: ['FPRS/Zygomaticomaxillary complex fractures disrupt four buttress articulations requiring multi-point reduction'],
},
{
    id: 'q18', type: 'mcq', section: 'Zygomaticomaxillary Complex',
    stem: 'A patient has pain, swelling, a palpable step-off over the arch and trismus, with no zygomaticofrontal or inferior orbital rim finding. What is the injury and why the trismus?',
    options: [
        { id: 'a', text: 'NOE fracture; telecanthus'  },
        { id: 'b', text: 'Isolated zygomatic arch fracture; the depressed arch can impinge on the coronoid process of the mandible (added)'  },
        { id: 'c', text: 'Le Fort I; maxillary mobility'  },
        { id: 'd', text: 'ZMC tripod; masseter spasm'  },
    ],
    correct: 'b',
    brief: 'Isolated arch: pain, contour change, trismus, and no rim or ZF findings.',
    detailed: 'The Facial Trauma Overview lists pain or swelling, a palpable step-off, and trismus. Surgical indications are malar asymmetry and trismus. Added: trismus is classically from medial displacement of the arch onto the coronoid or temporalis. Pearl: an arch fracture alone does not alter orbital volume, so look for enophthalmos only if other fractures coexist.',
    concepts: ['zygomatic-arch'],
    skoto: [
        'FPRS/Coronoidectomy relieves severe trismus caused by temporalis impingement under displaced zygomatic arch',
        'FPRS/Zygomaticomaxillary complex fractures disrupt four buttress articulations requiring multi-point reduction',
    ],
},
{
    id: 'q19', type: 'recall', section: 'Zygomaticomaxillary Complex',
    stem: 'Describe the steps of the Gillies approach for zygomatic arch elevation.',
    answer: `• 2 to 3 cm incision, about 2.5 cm anterosuperior to the helix, behind the temporal hairline
• Dissect through superficial temporal fascia down to the temporalis fascia
• Insert the elevator deep to the temporalis fascia and over the temporalis muscle
• Carry the plane down to the medial aspect of the zygomatic arch
• Place the elevator medial to the arch, lever laterally, and palpate the reduction with the free hand`,
    brief: 'Temporal incision, elevator deep to temporalis fascia, lever the arch outward while palpating.',
    detailed: 'The plane deep to the temporalis fascia and superficial to the muscle keeps the elevator under the arch and away from the temporal branch of the facial nerve, which runs in the superficial temporal fascia. Pearl: you feel and often hear the arch snap into position; if it does not hold, it needs fixation.',
    concepts: ['gillies', 'zygomatic-arch'],
    skoto: [
        'FPRS/Zygomaticomaxillary complex fractures disrupt four buttress articulations requiring multi-point reduction',
        'FPRS/Coronoidectomy relieves severe trismus caused by temporalis impingement under displaced zygomatic arch',
    ],
},
{
    id: 'q20', type: 'mcq', section: 'Zygomaticomaxillary Complex',
    stem: 'What is the Keen approach?',
    options: [
        { id: 'a', text: 'A temporal incision for arch elevation'  },
        { id: 'b', text: 'A transconjunctival approach to the orbital floor'  },
        { id: 'c', text: 'A coronal incision'  },
        { id: 'd', text: 'An intraoral (upper buccal sulcus) approach under the zygoma and cheek for elevating the zygomatic complex'  },
    ],
    correct: 'd',
    brief: 'Keen: intraoral elevation of the zygoma through the buccal sulcus; Gillies: temporal.',
    detailed: 'Added: the deck names the Keen and Gillies approaches without describing them. The Keen route passes through a buccal sulcus incision and under the zygoma; the Gillies route goes under the arch from the temporal region. Pearl: the Keen approach is preferred by some for the body of the zygoma, Gillies for the arch.',
    concepts: ['keen'],
    skoto: ['FPRS/Zygomaticomaxillary complex fractures disrupt four buttress articulations requiring multi-point reduction'],
},

{
    id: 'q37', type: 'recall', section: 'Zygomaticomaxillary Complex',
    stem: 'State the Zingg classification of zygomatic fractures.',
    answer: `• Type A — incomplete fracture of one component:
   A1 zygomatic arch alone, A2 lateral orbital rim, A3 infraorbital rim
• Type B — complete tetrapod fracture: all four articulations disjoined, without severe comminution
• Type C — complex, comminuted fracture with fragmentation of the malar body and orbital walls`,
    brief: 'A is an incomplete single-component fracture, B is the complete tetrapod fracture, C is comminuted.',
    detailed: 'Type A fractures leave the zygoma attached at the other three articulations, so they are often stable. Type B is the classic ZMC: the zygoma is one piece but free at the zygomaticofrontal suture, zygomaticomaxillary buttress, arch, and infraorbital rim and floor. Type C is the group that tends to need more than two-point fixation or orbital reconstruction. Pearl: the Zingg type predicts the fixation escalation in q22 to q24, but the final choice follows the reduction you can verify, not the label. Source: AO text; not in the decks.',
    concepts: ['zingg'],
},
{
    id: 'q38', type: 'mcq', section: 'Zygomaticomaxillary Complex',
    stem: 'CT shows the zygoma as a single intact fragment, separated at the zygomaticofrontal suture, the zygomaticomaxillary buttress, the arch, and the infraorbital rim and orbital floor. Which Zingg type?',
    options: [
        { id: 'a', text: 'Type A3'  },
        { id: 'b', text: 'Type C'  },
        { id: 'c', text: 'Type B'  },
        { id: 'd', text: 'Type A1'  },
    ],
    correct: 'c',
    brief: 'All four articulations disjoined without major comminution is the tetrapod, Zingg B.',
    detailed: 'A1 to A3 involve one component only (arch, lateral rim, infraorbital rim). Type C would show a comminuted malar body or orbital walls. Unlike Le Fort III, the fracture does not leave the zygoma attached to the facial skeleton while detaching the face from the skull; here the zygoma alone is displaced. Pearl: a tetrapod fracture rotates around its axis, so judging reduction at one suture can mislead (q39).',
    concepts: ['zingg', 'zmc-lines'],
},

// ════════════════ ZMC REDUCTION & FIXATION ════════════════

{
    id: 'q21', type: 'mcq', section: 'ZMC Reduction & Fixation',
    stem: 'Which is NOT a contraindication to closed reduction of a ZMC fracture?',
    options: [
        { id: 'a', text: 'A stable reduction cannot be achieved by closed technique'  },
        { id: 'b', text: 'Need for internal orbital reconstruction'  },
        { id: 'c', text: 'Displaced comminuted injury'  },
        { id: 'd', text: 'A displaced fracture amenable to a bone hook or Carroll-Girard screw'  },
    ],
    correct: 'd',
    brief: 'Bone hook or Carroll-Girard screw reduction is the indication; comminution, instability, and orbital reconstruction are contraindications.',
    detailed: 'The advantage is minimal invasiveness. Disadvantages: difficult assessment of reduction, redisplacement without hardware, and possible soft-tissue injury from poorly placed bone. Pearl: a fracture that does not hold after elevation has told you it needs fixation.',
    concepts: ['zmc-closed'],
},
{
    id: 'q22', type: 'mcq', section: 'ZMC Reduction & Fixation',
    stem: 'Which fixation scheme fits a displaced simple noncomminuted ZMC fracture with minimal separation of the zygomaticofrontal suture, where the bone snaps into place on reduction?',
    options: [
        { id: 'a', text: 'External pin fixation'  },
        { id: 'b', text: 'One-point fixation'  },
        { id: 'c', text: 'Closed reduction without fixation'  },
        { id: 'd', text: 'Four-point fixation with orbital reconstruction'  },
    ],
    correct: 'b',
    brief: 'One-point fixation: simple, minimally separated, stable once reduced; reduction is hard to assess at unseen sites.',
    detailed: 'Contraindications: displaced comminuted injury, stable reduction not achievable, and need for internal orbital reconstruction. Disadvantage: difficult assessment of reduction at the frontozygomatic, internal orbit, and arch. Pearl: the fewer points you expose, the more you depend on one point reading the whole bone correctly.',
    concepts: ['point-fixation'],
},
{
    id: 'q23', type: 'mcq', section: 'ZMC Reduction & Fixation',
    stem: 'Two-point fixation exposes the sphenozygomatic and frontozygomatic sutures and which other site?',
    options: [
        { id: 'a', text: 'The zygomaticomaxillary buttress (or alternatively the infraorbital rim)'  },
        { id: 'b', text: 'The zygomatic arch'  },
        { id: 'c', text: 'The orbital floor'  },
        { id: 'd', text: 'The coronoid process'  },
    ],
    correct: 'a',
    brief: 'Two-point: ZM buttress plus the frontozygomatic region; a second point may be the infraorbital rim.',
    detailed: 'Disadvantage: difficult assessment of the orbital floor, medial orbital wall, and arch. Pearl: the slide is internally loose (the sphenozygomatic suture is not seen from a frontozygomatic incision); take it as listing the sites you can verify.',
    concepts: ['point-fixation'],
    skoto: ['Trauma/The sphenozygomatic suture along the lateral orbital wall serves as the primary key for three-dimensional ZMC reduction'],
},
{
    id: 'q24', type: 'recall', section: 'ZMC Reduction & Fixation',
    stem: 'List the points of exposure in three-point, three-point with orbital reconstruction, and four-point fixation, and what limits each.',
    answer: `• Three-point — infraorbital rim, SZ and FZ sutures, ZM buttress. Limit: orbital floor, medial wall, and arch unseen; not for extended orbital reconstruction
• Three-point with orbital reconstruction — adds internal orbit. Limit: arch fractures hard to assess; contraindicated if arch reduction is needed
• Four-point with orbital reconstruction — adds the zygomatic arch via a coronal approach. Use for complex fractures, or with frontal sinus or NOE fractures or calvarial graft harvest`,
    brief: 'Each added point improves verification of reduction at the cost of exposure.',
    detailed: 'Four-point exposure restores facial projection and width but costs a visible scar, operative time, temporal hollowing, and risk to the temporal branch of the facial nerve. Pearl: choose the minimum exposure that lets you see the lines that determine alignment.',
    explanationImage: IMG + 'zmc.webp',
    explanationImageAlt: 'Left zygoma tinted, with fracture lines in red and exposure points 1 buttress, 2 frontozygomatic suture, 3 infraorbital rim, 4 arch; alignment checked at the sphenozygomatic suture (schematic)',
    concepts: ['point-fixation', 'coronal'],
},
{
    id: 'q25', type: 'mcq', section: 'ZMC Reduction & Fixation',
    stem: 'After reduction of a ZMC fracture, which test and which evaluation does the deck advise?',
    options: [
        { id: 'a', text: 'Brain MRI and visual evoked potentials'  },
        { id: 'b', text: 'Hertel exophthalmometry only before surgery'  },
        { id: 'c', text: 'Forced duction test to exclude entrapment; pre- and postoperative ophthalmologic examination'  },
        { id: 'd', text: 'Schirmer test and tonometry'  },
    ],
    correct: 'c',
    brief: 'Forced duction after reduction; consider ophthalmology before and after for any periorbital trauma.',
    detailed: 'Reduction of the zygoma can shift periorbital contents and entrap soft tissue, so a forced duction test confirms free motion afterwards. Pearl: document visual acuity and motility preoperatively; postoperative diplopia is otherwise indistinguishable from a preexisting injury.',
    concepts: ['forced-duction'],
},
{
    id: 'q26', type: 'mcq', section: 'ZMC Reduction & Fixation',
    stem: 'Which are the specific risks of the coronal approach used for the fourth point?',
    options: [
        { id: 'a', text: 'Visible scar, long operative time, temporal hollowing, and temporal branch facial nerve injury'  },
        { id: 'b', text: 'Hypoesthesia of the infraorbital nerve'  },
        { id: 'c', text: 'Ectropion and entropion'  },
        { id: 'd', text: 'Oroantral fistula'  },
    ],
    correct: 'a',
    brief: 'Coronal: scar, time, temporal hollowing, temporal branch injury.',
    detailed: 'Ectropion and entropion belong to the subciliary and transconjunctival approaches to the orbital floor. Pearl: resuspending the temporalis at closure limits hollowing.',
    concepts: ['coronal'],
},

{
    id: 'q39', type: 'mcq', section: 'ZMC Reduction & Fixation',
    stem: 'After a Zingg B fracture is plated at the zygomaticofrontal suture, the suture looks perfectly aligned, yet the malar eminence is flat and the orbital floor has a gap. What is the most likely explanation?',
    options: [
        { id: 'a', text: 'The zygomaticofrontal suture is a narrow linear hinge, so the zygoma can stay rotated or tipped posterolaterally despite an aligned plate'  },
        { id: 'b', text: 'The plate was too thin'  },
        { id: 'c', text: 'Zygomaticofrontal alignment alone always confirms three-dimensional reduction'  },
        { id: 'd', text: 'The arch must have been intact'  },
    ],
    correct: 'a',
    brief: 'One suture does not constrain rotation; confirm at the sphenozygomatic suture (greater wing of the sphenoid) and the zygomaticomaxillary buttress before final tightening.',
    detailed: 'The greater wing of the sphenoid on the lateral orbital wall is the most accurate landmark of rotational reduction (see q16). A single point is a pivot, so the bone can swing around it; a second point at the buttress or rim removes one rotational axis. Caveat: the AO text labels one-point as rarely stable and four-point as "mandatory" in comminuted or panfacial injuries, counting ZM, zygomaticofrontal, infraorbital rim, and arch; the decks count by exposure sites (q22 to q24), so a "two-point" in one source may be a "three-point" in another. "Mandatory" is an overstatement of what the evidence supports and is only a teaching rule. Pearl: the orbital floor gap is the cue to explore and reconstruct the floor.',
    explanationImage: IMG + 'zmc.webp',
    explanationImageAlt: 'Left zygoma tinted, with fracture lines in red and exposure points 1 buttress, 2 frontozygomatic suture, 3 infraorbital rim, 4 arch; alignment checked at the sphenozygomatic suture (schematic)',
    concepts: ['zmc-rotation', 'point-fixation', 'zmc-orbit'],
    skoto: [
        'Trauma/The sphenozygomatic suture along the lateral orbital wall serves as the primary key for three-dimensional ZMC reduction',
        'FPRS/Zygomaticomaxillary complex fractures disrupt four buttress articulations requiring multi-point reduction',
    ],
},

// ════════════════ CASES ════════════════

{
    id: 'q27', type: 'mcq', section: 'Cases',
    stem: 'A 30-year-old man falls from a motorcycle. On exam, the maxilla moves as a unit when you rock the upper incisors and the occlusion is open anteriorly. Palpation shows step-offs at the nasofrontal junction and both infraorbital rims, with bilateral infraorbital numbness, and CT shows fracture through the pterygoid plates. What pattern and which immediate concern in addition to the airway?',
    options: [
        { id: 'a', text: 'Le Fort I; no further concern'  },
        { id: 'b', text: 'Le Fort III; look for isolated arch trismus'  },
        { id: 'c', text: 'Le Fort II; check occlusion, expect significant bleeding, and look for CSF leak'  },
        { id: 'd', text: 'Isolated NOE fracture; telecanthus'  },
    ],
    correct: 'c',
    brief: 'Pyramidal (Le Fort II): nasofrontal, infraorbital rim and foramen, pterygoid plates; bleeding and CSF leak.',
    detailed: 'Mobile tooth-bearing maxilla with nasofrontal and infraorbital rim involvement and V2 numbness is Le Fort II. The decks note involvement of the orbit, the need to check occlusion, significant bleeding, and CSF leak risk. Pearl: always test for bilateral and different-level patterns.',
    concepts: ['case-lefort', 'lefort-2'],
    skoto: ['FPRS/Le Fort II pyramidal and Le Fort III craniofacial disjunction fractures disrupt facial buttresses'],
},
{
    id: 'q28', type: 'mcq', section: 'Cases',
    stem: '(Same patient.) After airway and hemorrhage control, what is the plan and sequence?',
    options: [
        { id: 'a', text: 'Closed treatment with 6 weeks of IMF only'  },
        { id: 'b', text: 'Place IMF screws or arch bars, expose via sublabial and orbital rim approaches, place into MMF, plate the buttresses and rims, then soft-tissue repair'  },
        { id: 'c', text: 'Coronal-only approach with no IMF'  },
        { id: 'd', text: 'Plate first, then place MMF so the plates set the bite'  },
    ],
    correct: 'b',
    brief: 'IMF, expose all, MMF, plate buttresses and rims, soft tissue.',
    detailed: 'Goals are preinjury occlusion and restored facial projection and width. Sublabial exposure reaches the medial and lateral buttresses; transconjunctival or lower lid exposure reaches the orbital floor and rim; the coronal approach is added if the nasofrontal junction needs exposure. Pearl: if a CSF leak is present, a neurosurgical and ophthalmology evaluation joins the plan.',
    concepts: ['case-lefort', 'order-of-operation', 'lefort-goals'],
    skoto: ['FPRS/Le Fort II pyramidal and Le Fort III craniofacial disjunction fractures disrupt facial buttresses'],
},
{
    id: 'q29', type: 'mcq', section: 'Cases',
    stem: 'A 25-year-old was punched on the right cheek. He has flattening of the malar eminence, infraorbital numbness, a palpable step at the inferior orbital rim, and a CT showing fractures at the zygomaticofrontal suture, infraorbital rim, zygomaticomaxillary buttress, and sphenozygomatic suture, with an intact arch and a small floor fracture. What is the diagnosis, and which fixation scheme fits?',
    options: [
        { id: 'a', text: 'NOE type II; transnasal wiring'  },
        { id: 'b', text: 'Isolated arch fracture; Gillies elevation'  },
        { id: 'c', text: 'Le Fort III; coronal approach and four-point fixation'  },
        { id: 'd', text: 'ZMC (tripod) fracture; three-point exposure with orbital floor reconstruction'  },
    ],
    correct: 'd',
    brief: 'ZMC with an intact arch and floor involvement: three-point with orbital reconstruction.',
    detailed: 'Three-point exposure reaches the infraorbital rim, SZ and FZ sutures, and ZM buttress; the floor is explored from the infraorbital approach. Four-point is for complex fractures needing the arch (which is intact) or a coronal approach for associated frontal sinus or NOE fractures. Pearl: all ZMC fractures involve the orbit, so a forced duction test belongs at the end of the case.',
    concepts: ['case-zmc', 'point-fixation'],
    skoto: ['FPRS/Zygomaticomaxillary complex fractures disrupt four buttress articulations requiring multi-point reduction'],
},
{
    id: 'q30', type: 'mcq', section: 'Cases',
    stem: '(Same patient.) At the end of the case the right eye does not elevate on forced duction. What does this mean and what do you do?',
    options: [
        { id: 'a', text: 'Normal; reassure'  },
        { id: 'b', text: 'Optic neuropathy; steroids'  },
        { id: 'c', text: 'Facial nerve palsy; observation'  },
        { id: 'd', text: 'Soft-tissue entrapment: re-explore the floor and free the tissue before leaving'  },
    ],
    correct: 'd',
    brief: 'A positive forced duction after reduction is entrapment until proven otherwise.',
    detailed: 'Reduction can displace periorbital soft tissue into the floor defect. The deck specifies a forced duction test after reduction to make sure the patient does not have entrapment. Pearl: if you cannot free it, the floor reconstruction needs revision.',
    concepts: ['case-zmc', 'forced-duction'],
    skoto: ['FPRS/Orbital floor blowout fractures with muscle entrapment or significant enophthalmos mandate reconstruction'],
},
{
    id: 'q31', type: 'mcq', section: 'Cases',
    stem: 'A 19-year-old has a depressed left cheek contour and cannot open her mouth fully after an elbow to the face. There is no step at the zygomaticofrontal suture or inferior orbital rim. Which treatment?',
    options: [
        { id: 'a', text: 'Le Fort I osteotomy'  },
        { id: 'b', text: 'Gillies temporal approach: elevate the arch from deep to the temporalis fascia'  },
        { id: 'c', text: 'Nonoperative management only'  },
        { id: 'd', text: 'Four-point fixation with coronal approach'  },
    ],
    correct: 'b',
    brief: 'Isolated arch fracture with trismus or asymmetry: Gillies elevation.',
    detailed: 'The surgical indications for an arch fracture are malar asymmetry and trismus. The Gillies approach lifts the arch through a small temporal incision with the elevator deep to the temporalis fascia. Pearl: confirm that the reduction is stable; an unstable comminuted arch needs open exposure.',
    concepts: ['case-arch', 'gillies', 'zygomatic-arch'],
    skoto: [
        'FPRS/Coronoidectomy relieves severe trismus caused by temporalis impingement under displaced zygomatic arch',
        'FPRS/Zygomaticomaxillary complex fractures disrupt four buttress articulations requiring multi-point reduction',
    ],
},
{
    id: 'q32', type: 'mcq', section: 'Cases',
    stem: 'A 27-year-old has a deviated nose after a basketball injury 4 hours ago. Swelling is mild. A septal hematoma is not seen. What is the best timing, and what must you check?',
    options: [
        { id: 'a', text: 'Reduce within 3 hours, or wait until 5 to 10 days; check the septum for hematoma'  },
        { id: 'b', text: 'Immediate coronal approach'  },
        { id: 'c', text: 'Wait 6 weeks'  },
        { id: 'd', text: 'Never reduce'  },
    ],
    correct: 'a',
    brief: 'Within 3 hours, or after 5 to 10 days; always examine the septum.',
    detailed: 'At 4 hours he is just past the first window, so the second window applies. The septum should be examined for hematoma, which needs drainage. Pearl: counsel that cosmesis or obstruction decide whether to intervene.',
    concepts: ['case-nasal', 'nasal-timing', 'nasal-epi'],
},
{
    id: 'q40', type: 'mcq', section: 'Cases',
    stem: 'A 28-year-old is brought in after a motor vehicle collision. The maxilla rocks as a unit when you grasp the upper incisors; the nasal bridge and infraorbital rims are stable and the medial canthi do not move. There is a midline palatal mucosal tear and a step between the hemi-arches, and the left side closes in crossbite. CT shows a horizontal fracture through the pyriform aperture, zygomaticomaxillary buttresses, and pterygomaxillary junction, with a midline sagittal split of the hard palate. What is the injury?',
    options: [
        { id: 'a', text: 'Le Fort I with a sagittal palatal fracture'  },
        { id: 'b', text: 'Le Fort II'  },
        { id: 'c', text: 'Le Fort III'  },
        { id: 'd', text: 'Isolated alveolar process fracture'  },
    ],
    correct: 'a',
    brief: 'A mobile tooth-bearing maxilla with a stable nasal bridge and orbit is Le Fort I; the palatal tear and step signal a sagittal split.',
    detailed: 'Le Fort II would move the nasofrontal junction and infraorbital rims; Le Fort III would move the medial canthi and zygomas. The palatal step and the crossbite are the clues that the maxilla is in two segments. Pearl: ask for the axial bone window when the exam finds an arch step.',
    concepts: ['case-palate', 'lefort-1', 'palatal-fracture'],
    skoto: [
        'FPRS/Le Fort I fractures separate the hard palate and require bilateral buttress plate fixation',
        'Trauma/Sagittal palatal split fractures require transpalatal reduction prior to mandibulomaxillary fixation to prevent arch widening',
    ],
},
{
    id: 'q41', type: 'mcq', section: 'Cases',
    stem: '(Same patient: Le Fort I with a sagittal palatal split.) After airway and hemorrhage control, what is the sequence?',
    options: [
        { id: 'a', text: 'MMF first, plate the pyriform and zygomaticomaxillary buttresses, and leave the palate to heal'  },
        { id: 'b', text: 'Coronal approach with plating at both zygomaticofrontal sutures, then MMF'  },
        { id: 'c', text: 'Closed treatment with MMF for six weeks'  },
        { id: 'd', text: 'Reduce and stabilize the palate (splint or plate across the anterior alveolar ridge), then MMF, then plate the pyriform and zygomaticomaxillary buttresses sublabially'  },
    ],
    correct: 'd',
    brief: 'Restore arch form first, set the occlusion, then plate the four buttress points.',
    detailed: 'MMF before palatal fixation locks the halves in the wrong position (q35), and closed treatment cannot control a two-piece maxilla. The coronal approach is for Le Fort III. After fixation, confirm the occlusion in the premorbid bite, check the intercanine and intermolar widths against the mandibular arch, and recheck the anterior buttress reduction to infer the posterior one (q33). Pearl: expose all fractures before locking, as in q11.',
    concepts: ['case-palate', 'lefort-fixation', 'order-of-operation'],
    skoto: [
        'Trauma/Sagittal palatal split fractures require transpalatal reduction prior to mandibulomaxillary fixation to prevent arch widening',
        'FPRS/Le Fort I fractures separate the hard palate and require bilateral buttress plate fixation',
    ],
},
];

window.__MCQ_MODULE = { meta, DOMAINS, CONCEPTS, ITEMS };
const __mod = { meta, DOMAINS, CONCEPTS, ITEMS };
window.__MCQ_MODULE = __mod;
(window.QUIZ_MODULES = window.QUIZ_MODULES || {})['midface-fractures'] = __mod;
})();
