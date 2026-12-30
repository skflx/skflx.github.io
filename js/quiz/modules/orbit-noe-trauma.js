(function () {
/* =================================================================
   Orbital & Naso-Orbito-Ethmoid Trauma
   Quiz · Facial Plastics & Recon Module
   ================================================================= */
/* Sources: the owner's resident-review decks: "Orbit Trauma"
   (A. Baker, 2020-08-24), "Orbital and Temporal Bone Trauma"
   (V. Pandrangi; orbit half), "All of Facial Trauma" (Facial Trauma
   Overview; NOE and orbital floor slides), "Resident Review:
   Midface Fractures" (2017; NOE management slide). The orbit decks
   point to the AO Foundation Surgery Reference (CMF); the owner will
   add AO content later. The apex-syndrome slides cite Badakere A,
   Patil-Chhablani P. Orbital apex syndrome: a review. Eye Brain 2019
   (doi 10.2147/EB.S180190).
   Added from the AO text (Cienfuegos et al., Principles of Internal
   Fixation of the Craniomaxillofacial Skeleton, AO Foundation 2012, as
   supplied in the owner's mastery note): the floor and inferomedial
   strut, the volume-enophthalmos relation, retrobulbar hematoma
   features, the trapdoor 24-hour rule, and the canthopexy vector.
   Checked in PubMed: Kolk 2007 (0.93 mm per cm3) and Gerbino 2010.
   No figures: the decks' images are unlabeled CT or surgical
   photographs; none is used.
   Discrepancy policy: the highest-ranked source is keyed;
   disagreements and "added" (standard teaching not in the decks) or
   deck-only claims are named in the explanation under Discrepancy:
   or Caveat:. Nothing here is clinically verified; the owner sets
   that. */

const IMG = 'images/quiz/orbit-noe-trauma/';

const meta = {
    title: 'Orbital & NOE\nTrauma',
    subtitle:
        'Orbital anatomy and the trauma examination, blowout fractures and the indications and timing of repair, lid approaches and their risks, naso-orbito-ethmoid fractures and the canthal tendon, the orbital apex, superior orbital fissure and cavernous sinus syndromes, and three integrating cases.',
    kicker: 'Facial Plastics & Recon Module',
    id: 'orbit-noe-trauma',
    sources: [
        'Resident review decks (owner): Orbit Trauma 2020 (Baker); Orbital and Temporal Bone Trauma (Pandrangi); All of Facial Trauma; Resident Review Midface Fractures 2017 (Moneta)',
        'Badakere A, Patil-Chhablani P. Orbital apex syndrome: a review. Eye Brain 2019;11:63-72 (doi 10.2147/EB.S180190), as cited in the Baker deck',
        'AO Foundation Surgery Reference, craniomaxillofacial trauma (referenced by the decks; the owner will add content)',
        'Cienfuegos R, et al. Principles of Internal Fixation of the Craniomaxillofacial Skeleton. AO Foundation; 2012 (owner mastery note)',
        'Kolk A, et al. Secondary post-traumatic enophthalmos: high-resolution MRI compared with multislice CT in postoperative orbital volume measurement. J Oral Maxillofac Surg 2007;65:1926-34 (doi 10.1016/j.joms.2006.06.269)',
        'Gerbino G, et al. Surgical management of orbital trapdoor fracture in a pediatric population. J Oral Maxillofac Surg 2010;68:1310-6 (doi 10.1016/j.joms.2009.12.037)',
        'Claims marked "added" (canthotomy, the bimanual canthal test, steroid response in Tolosa-Hunt) are standard teaching not stated in the decks; unvetted',
        'Kunz C. Orbital fractures. In: Principles of Internal Fixation of the Craniomaxillofacial Skeleton. AO Foundation, 2012, Ch. 3.4 [AO 2012]',
        'Gooris PJJ, Muller BS, Dubois L, et al. Finding the Ledge: Sagittal Analysis of Bony Landmarks of the Orbit. J Oral Maxillofac Surg 2017;75:2613-2627 (PMID 28822724, doi 10.1016/j.joms.2017.07.156; abstract read) [Gooris 2017]',
        'Kim JH, Lee IG, Lee JS, et al. Restoration of the inferomedial orbital strut using a standardized three-dimensional printing implant. J Anat 2020;236:923-930 (PMID 31852015, doi 10.1111/joa.13136; abstract read) [Kim 2020]',
        'Blessing NW, Rong AJ, Tse BC, et al. Orbital Bony Reconstruction With Presized and Precontoured Porous Polyethylene-Titanium Implants. Ophthalmic Plast Reconstr Surg 2021;37:284-289 (PMID 32976336, doi 10.1097/IOP.0000000000001829) [Blessing 2021]',
        'Hwang K. Surgical anatomy of the lower eyelid relating to lower blepharoplasty. Anat Cell Biol 2010;43:15-24 (PMID 21190001, doi 10.5115/acb.2010.43.1.15) [Hwang 2010]',
        'Coban I, Derin O, Sirinturk S, et al. Anatomical Basis for the Lower Eyelid Rejuvenation. Aesthetic Plast Surg 2023;47:1059-1066 (PMID 36877228, doi 10.1007/s00266-023-03297-z; abstract read) [Coban 2023]',
        'Yang F, Shan T, Li C, et al. The Origin and Course of the Blood Supply to the Lower Eyelid Orbital Fat: Anatomical Study and Clinical Significance. Aesthetic Plast Surg 2024;48:2042-2049 (PMID 38528126, doi 10.1007/s00266-024-03991-6; abstract read) [Yang 2024]',
        'Hwang K, Kim JH, Kang YH. Orbital hematoma caused by bleeding from orbital branch of the infraorbital artery after reconstruction of an orbital fracture. J Craniofac Surg 2014;25:375-6 (PMID 24531252, doi 10.1097/SCS.0000000000000637; abstract read) [Hwang 2014]',
        'Uemura T, Chuman T, Fujii T, et al. Retroseptal Transconjunctival Approach for Blowout Fracture of the Orbital Floor: An Ideal Choice in East-Asian Patients. Plast Reconstr Surg Glob Open 2016;4:e725 (PMID 27579249, doi 10.1097/GOX.0000000000000683) [Uemura 2016]',
        'Giraddi GB, Syed MK. Preseptal transconjunctival vs. subciliary approach in treatment of infraorbital rim and floor fractures. Ann Maxillofac Surg 2012;2:136-40 (PMID 23482434, doi 10.4103/2231-0746.101338) [Giraddi 2012]',
        'Scolozzi P. A combined transcaruncular transconjunctival approach to orbital medial wall fractures. Surgical technique. Rev Stomatol Chir Maxillofac 2010;111:302-7 (PMID 21111433, doi 10.1016/j.stomax.2010.10.010; abstract read) [Scolozzi 2010]',
        'Avashia YJ, Sastry A, Fan KL, et al. Materials used for reconstruction after orbital floor fracture. J Craniofac Surg 2012;23:1991-7 (PMID 23154365, doi 10.1097/SCS.0b013e31825aada1; abstract read) [Avashia 2012]',
        'Lentskevich MA, Nguyen A, Choudhary A, et al. What Computed Tomography Findings Are Predictive of Posttraumatic Enophthalmos in Orbital Fractures? Plast Reconstr Surg 2025;155:402e-413e (PMID 38967643, doi 10.1097/PRS.0000000000011609; abstract read) [Lentskevich 2025]',
        'Damgaard OE, Larsen CG, Felding UA, et al. Surgical Timing of the Orbital "Blowout" Fracture: A Systematic Review and Meta-analysis. Otolaryngol Head Neck Surg 2016;155:387-90 (PMID 27165680, doi 10.1177/0194599816647943; abstract read) [Damgaard 2016]',
        'Latona A, Saad N, Hogden M, et al. Prehospital canthotomy: A sight-saving procedure in case series. Emerg Med Australas 2022;34:428-433 (PMID 35429127, doi 10.1111/1742-6723.13968) [Latona 2022]',
        'Haubner F, Jägle H, Nunes DP, et al. Orbital compartment: effects of emergent canthotomy and cantholysis. Eur Arch Otorhinolaryngol 2015;272:479-83 (PMID 25115315, doi 10.1007/s00405-014-3238-5; abstract read) [Haubner 2015]',
        'Weightman J, Latham K, Bowyer MW, et al. Lateral Canthotomy/Cantholysis Performance Gap Analysis and Training Recommendations for Expeditionary Physicians. Mil Med 2024;189:966-972 (PMID 36461685, doi 10.1093/milmed/usac381; abstract read) [Weightman 2024]',
        'Inferred by this guide from the anatomy it cites; no source read here states it [Reasoning]',
        'Figures: bone rendered from BodyParts3D, © The Database Center for Life Science, CC BY 4.0, modified',
    ],
};

const DOMAINS = {
    anatomy:   { label: 'Orbital Anatomy & Examination', color: '#7A5A3A', hex: 'rgba(122,90,58,0.13)' },
    fractures: { label: 'Orbital Fractures',             color: '#2C5454', hex: 'rgba(44,84,84,0.14)' },
    repair:    { label: 'Timing, Approaches & Repair',   color: '#4E6B4A', hex: 'rgba(78,107,74,0.14)' },
    noe:       { label: 'Naso-Orbito-Ethmoid Fractures', color: '#6E4A6B', hex: 'rgba(110,74,107,0.14)' },
    syndromes: { label: 'Apex & Fissure Syndromes',      color: '#9A4B2E', hex: 'rgba(154,75,46,0.14)' },
    cases:     { label: 'Cases',                         color: '#8B4513', hex: 'rgba(139,69,19,0.14)' },
};

const CONCEPTS = {

    // anatomy & examination
    'orbital-bones':        { label: 'Orbital Skeleton',             domain: 'anatomy' },
    'orbital-floor-anatomy':{ label: 'Floor, Strut & Medial Wall',   domain: 'anatomy' },
    'floor-ledge':          { label: 'Posterior Ledge',              domain: 'anatomy' },
    'floor-vessels':        { label: 'Infraorbital Nerve & Orbital Branch', domain: 'anatomy' },
    'fat-pads':             { label: 'Lower Lid Fat Pads & Inferior Oblique', domain: 'anatomy' },
    'foramina-distances':   { label: 'Ethmoidal Arteries & Optic Nerve', domain: 'anatomy' },
    'canthal-tendons':      { label: 'Canthal Tendons',              domain: 'anatomy' },
    'lid-layers':           { label: 'Eyelid Layers',                domain: 'anatomy' },
    'orbital-exam':         { label: 'Orbital Examination',          domain: 'anatomy' },

    // orbital fractures
    'blowout':              { label: 'Blowout Fractures',            domain: 'fractures' },
    'entrapment':           { label: 'Entrapment & Oculocardiac Reflex', domain: 'fractures' },
    'enophthalmos':         { label: 'Enophthalmos & Hypoglobus',    domain: 'fractures' },
    'roof-fractures':       { label: 'Roof Fractures',               domain: 'fractures' },
    'surgical-indications': { label: 'Indications for Surgery',      domain: 'fractures' },

    // timing, approaches & repair
    'timing':               { label: 'Timing of Repair',             domain: 'repair' },
    'trapdoor':             { label: 'Pediatric Trapdoor Fracture',  domain: 'repair' },
    'retrobulbar-hematoma': { label: 'Retrobulbar Hematoma',         domain: 'repair' },
    'orbital-emergencies':  { label: 'Orbital Emergencies',          domain: 'repair' },
    'lid-approaches':       { label: 'Subciliary vs Transconjunctival', domain: 'repair' },
    'lid-planes':           { label: 'Preseptal & Retroseptal Planes', domain: 'repair' },
    'floor-steps':          { label: 'Floor Repair: Critical Steps', domain: 'repair' },
    'canthotomy':           { label: 'Canthotomy & Cantholysis',     domain: 'repair' },
    'materials':            { label: 'Implant Materials',            domain: 'repair' },
    'repair-complications': { label: 'Repair Complications',         domain: 'repair' },

    // NOE
    'noe-anatomy':          { label: 'NOE Region & Presentation',    domain: 'noe' },
    'telecanthus':          { label: 'Telecanthus & Canthal Tests',  domain: 'noe' },
    'noe-types':            { label: 'Markowitz NOE Types',          domain: 'noe' },
    'noe-repair':           { label: 'NOE Repair by Type',           domain: 'noe' },
    'canthopexy':           { label: 'Transnasal Canthopexy Vector', domain: 'noe' },
    'noe-approaches':       { label: 'NOE Approaches',               domain: 'noe' },
    'noe-complications':    { label: 'CSF Leak & Lacrimal Injury',   domain: 'noe' },

    // syndromes
    'apex-syndrome':        { label: 'Orbital Apex Syndrome',        domain: 'syndromes' },
    'sof-syndrome':         { label: 'Superior Orbital Fissure Syndrome', domain: 'syndromes' },
    'cavernous-sinus':      { label: 'Cavernous Sinus Syndrome',     domain: 'syndromes' },
    'tolosa-hunt':          { label: 'Tolosa-Hunt Syndrome',         domain: 'syndromes' },

    // cases
    'case-blowout':         { label: 'Case: Pediatric White-Eyed Blowout', domain: 'cases' },
    'case-noe':             { label: 'Case: Telecanthus & NOE',      domain: 'cases' },
    'case-apex':            { label: 'Case: Visual Loss After Trauma', domain: 'cases' },
    'case-floor':           { label: 'Case: Adult Floor Blowout',    domain: 'cases' },
};

const ITEMS = [

// ════════════════ ORBITAL ANATOMY & EXAMINATION ════════════════

{
    id: 'q1', type: 'recall', section: 'Orbital Anatomy & Examination',
    stem: 'Name the seven bones that form the orbital skeleton.',
    answer: `• Frontal
• Lacrimal
• Ethmoid
• Maxillary
• Palatine
• Zygomatic
• Sphenoid`,
    brief: 'Seven bones: frontal, lacrimal, ethmoid, maxillary, palatine, zygomatic, sphenoid.',
    detailed: 'The medial wall is the thinnest area (lamina papyracea of the ethmoid, lacrimal), the floor is the maxilla (thin over the infraorbital canal), the roof the frontal bone with the lesser wing of the sphenoid, and the lateral wall the zygoma and greater wing of the sphenoid. Pearl: the thin floor and medial wall are why blowouts occur there; the lateral wall and roof are thicker.',
    explanationImage: IMG + 'orbital-bones.webp',
    explanationImageAlt: 'Right orbit from in front and to the side, the seven bones each tinted: frontal above, zygomatic and sphenoid laterally, maxilla below, lacrimal and ethmoid medially, small palatine far back on the floor (schematic)',
    concepts: ['orbital-bones'],
},
{
    id: 'q2', type: 'mcq', section: 'Orbital Anatomy & Examination',
    stem: 'Measured from the anterior lacrimal crest, how far are the anterior ethmoidal artery, posterior ethmoidal artery, and optic nerve?',
    options: [
        { id: 'a', text: '12 mm, 24 mm, 36 mm' },
        { id: 'b', text: '24 mm, 36 mm, 42 mm' },
        { id: 'c', text: '24 mm, 42 mm, 48 mm' },
        { id: 'd', text: '36 mm, 42 mm, 48 mm' },
    ],
    correct: 'b',
    brief: 'AEA 24 mm, PEA 36 mm, optic nerve 42 mm: 24, then +12, then +6.',
    detailed: 'The mnemonic is 24, +12, +6. These distances set how far you can safely dissect along the medial wall; the posterior ethmoidal artery and optic nerve are only 6 mm apart. Pearl: stay anterior to the PEA when working on the medial wall without a navigation system, and respect the 6 mm that remains. [[vet|The figure marks true distances on one skull. There, 24 mm falls within 1 mm of the anterior ethmoidal nerve, but 36 mm falls about 5 mm behind the posterior one.]]',
    explanationImage: IMG + 'medial-wall.webp',
    explanationImageAlt: 'Left medial orbital wall seen from the side, front of the face to the left. From the anterior lacrimal crest straight back: anterior ethmoidal artery 24 mm, posterior ethmoidal artery 36 mm, optic nerve 42 mm (schematic)',
    concepts: ['foramina-distances'],
    skoto: ['Sinus/The 24-12-6 rule governs anterior and posterior ethmoidal artery surgical localization'],
},
{
    id: 'q3', type: 'mcq', section: 'Orbital Anatomy & Examination',
    stem: 'The lateral canthal tendon inserts on Whitnall tubercle. Which description of the medial canthal tendon is correct?',
    options: [
        { id: 'a', text: 'Anterior attachment to the frontal process of the maxilla (anterior lacrimal crest); posterior attachment to the lacrimal bone (posterior lacrimal crest)'  },
        { id: 'b', text: 'Attachment to the zygomatic bone at Whitnall tubercle'  },
        { id: 'c', text: 'Attachment to the nasal bones at the radix'  },
        { id: 'd', text: 'A single attachment to the lacrimal bone only'  },
    ],
    correct: 'a',
    brief: 'The medial canthal tendon is anchored to the anterior and posterior lacrimal crests; the lateral tendon to Whitnall tubercle.',
    detailed: 'The tendon embraces the lacrimal sac, so avulsion of the tendon puts the lacrimal system at risk too. This is why NOE fractures are assessed by what the tendon is still attached to. Pearl: the NOE classification is built on this attachment, not on bone-fragment count.',
    concepts: ['canthal-tendons', 'noe-anatomy'],
},
{
    id: 'q4', type: 'recall', section: 'Orbital Anatomy & Examination',
    stem: 'List the layers of the upper and lower eyelid from skin to conjunctiva.',
    answer: `Upper: skin, orbicularis oculi, septum, levator, conjunctiva
Lower: skin, orbicularis oculi, septum, retractors, conjunctiva`,
    brief: 'The septum is the middle layer; the levator (upper) or retractors (lower) lie behind it.',
    detailed: 'A preseptal approach stays anterior to the septum; a postseptal approach crosses it into the orbital fat. Pearl: the layers explain the approach-specific complications (below).',
    concepts: ['lid-layers', 'lid-approaches'],
},
{
    id: 'q5', type: 'recall', section: 'Orbital Anatomy & Examination',
    stem: 'List the components of the orbital trauma examination.',
    answer: `• Afferent system — visual acuity, visual fields, pupillary reactivity
• Vertical or horizontal dystopia
• Axial displacement — proptosis, pulsating exophthalmos, enophthalmos
• Eyelids — ptosis (marginal reflex distance), canthal position (telecanthus)
• Lacrimal system
• Motility disturbance; forced duction
• Sensory cranial nerves (V2)
• Ophthalmology evaluation`,
    brief: 'Afferent system first, then globe position, lids, lacrimal system, motility with forced duction, and sensation.',
    detailed: 'Ophthalmology evaluation belongs in the standard work-up (pre- and postoperatively). A pulsating exophthalmos suggests a carotid-cavernous fistula. Pearl: any decrease in visual acuity, a pupillary defect, or a rising IOP changes the urgency of the whole case.',
    concepts: ['orbital-exam'],
},

{
    id: 'q31', type: 'mcq', section: 'Orbital Anatomy & Examination',
    stem: 'Which statement about the orbital floor and its junction with the medial wall is correct?',
    options: [
        { id: 'a', text: 'The floor is thickest posteromedial to the infraorbital canal, which is why blowouts spare it'  },
        { id: 'b', text: 'The lamina papyracea is the thick transition zone that supports implants'  },
        { id: 'c', text: 'The floor is thinnest medial to the infraorbital canal, and an implant rests at the back on the posterior ledge, part of the palatine bone'  },
        { id: 'd', text: 'The infraorbital canal marks the thinnest part of the lateral floor'  },
    ],
    correct: 'c',
    brief: 'The thin floor medial to the canal fractures first. [[vet|The posterior ledge (palatine bone) supports the back of an implant; the inferomedial strut supports its medial edge.]]',
    detailed: 'The floor is formed by the orbital plate of the maxilla and is about 0.5 mm thick medial to the infraorbital groove, the typical blowout site, whereas the canal itself is reinforced. The lamina papyracea (ethmoid) is the thin medial wall. Two supports are easy to confuse. [[vet|The inferomedial strut is the bone where the floor meets the medial wall, and it runs front to back]] [Kim 2020]. [[vet|The posterior ledge is the orbital process of the palatine bone at the back of the floor]] [Blessing 2021], about 33 mm behind the rim [Gooris 2017]. [[vet|The back of a floor implant rests on the ledge.]] Pearl: an implant that stops short of the ledge or passes under it leaves the back of the orbit too large, a common cause of remaining enophthalmos.',
    concepts: ['orbital-floor-anatomy', 'orbital-bones'],
},

{
    id: 'q38', type: 'mcq', section: 'Orbital Anatomy & Examination',
    stem: 'During a floor repair you look for the posterior ledge. Which bone forms it, and about how far behind the infraorbital rim is it?',
    options: [
        { id: 'a', text: 'The zygoma, about 15 mm'  },
        { id: 'b', text: 'The palatine bone, about 33 mm'  },
        { id: 'c', text: 'The ethmoid, about 24 mm'  },
        { id: 'd', text: 'The sphenoid, about 45 mm'  },
    ],
    correct: 'b',
    brief: 'The posterior ledge is the orbital process of the palatine bone, on average about 33 mm behind the rim.',
    detailed: 'On 100 CT scans the distance from the rim to the ledge averaged 33.8 mm in men and 32.7 mm in women [Gooris 2017]. It is an average, so use it to judge depth and then find the ledge itself. The 24 mm distance belongs to the anterior ethmoidal artery on the medial wall (q2).\n\nPearl: the ledge lies at the back of the floor. The inferomedial strut runs along its medial edge.',
    concepts: ['floor-ledge', 'orbital-floor-anatomy'],
},

{
    id: 'q39', type: 'mcq', section: 'Orbital Anatomy & Examination',
    stem: 'You lift fat off the floor beside the infraorbital groove and see brisk bleeding. Which vessel is most likely?',
    options: [
        { id: 'a', text: 'Anterior ethmoidal artery at the frontoethmoid suture'  },
        { id: 'b', text: 'Angular artery beside the nasal root'  },
        { id: 'c', text: 'Zygomaticofacial artery'  },
        { id: 'd', text: 'Orbital branch of the infraorbital artery'  },
    ],
    correct: 'd',
    brief: 'The orbital branch of the infraorbital artery passes from the groove into the fat above the floor.',
    detailed: 'It supplies the inferior oblique, the inferior rectus and nearby fat [Yang 2024], so it is crossed when tissue is lifted off the floor. In one case it bled into the orbit 15 hours after surgery and needed an emergency return to the operating room [Hwang 2014]. That is a single case and gives no rate. The anterior ethmoidal artery is on the medial wall.\n\nPearl: look along the infraorbital groove for bleeding before you place the implant.',
    concepts: ['floor-vessels'],
},

{
    id: 'q40', type: 'recall', section: 'Orbital Anatomy & Examination',
    stem: 'Name the three lower eyelid fat pads and the structure between each pair.',
    answer: `• Medial and central pads: separated by the inferior oblique muscle
• Central and lateral pads: separated by the arcuate expansion, a band from the lower lateral rim to the medial canthal tendon`,
    brief: 'The inferior oblique separates medial from central. The arcuate expansion separates central from lateral.',
    detailed: 'Anatomy from a dissection-based review [Hwang 2010]. Three clear pads are the textbook pattern, but only 36% of 50 cadavers had it [Coban 2023]. The inferior oblique starts on the front medial floor, just lateral to the lacrimal sac.\n\nPearl: use the muscle to find your position. The number of pads varies.',
    concepts: ['fat-pads'],
},

// ════════════════ ORBITAL FRACTURES ════════════════

{
    id: 'q6', type: 'mcq', section: 'Orbital Fractures',
    stem: 'A "blowout" fracture is defined as a fracture of the floor with what feature?',
    options: [
        { id: 'a', text: 'Isolated lamina papyracea fracture only'  },
        { id: 'b', text: 'Involvement of the inferior orbital rim'  },
        { id: 'c', text: 'No involvement of the orbital rim'  },
        { id: 'd', text: 'Involvement of the zygomaticofrontal suture'  },
    ],
    correct: 'c',
    brief: 'Blowout = floor fracture without rim involvement.',
    detailed: 'Fractures can involve the floor, roof, or a single wall (rare), but the deck states the most common orbital fracture is the floor in association with other walls, often with zygoma or Le Fort fractures. A fracture that includes the rim is a different mechanism. Pearl: look for intraorbital air on CT.',
    concepts: ['blowout'],
    skoto: ['FPRS/Orbital floor blowout fractures with muscle entrapment or significant enophthalmos mandate reconstruction'],
},
{
    id: 'q7', type: 'mcq', section: 'Orbital Fractures',
    stem: 'A floor fracture increases orbital volume. According to the Facial Trauma Overview, what is the expected clinical consequence?',
    options: [
        { id: 'a', text: 'Proptosis'  },
        { id: 'b', text: 'Enophthalmos (the deck states "not hypoglobus")'  },
        { id: 'c', text: 'Ptosis only'  },
        { id: 'd', text: 'Telecanthus'  },
    ],
    correct: 'b',
    brief: 'Increased orbital volume produces enophthalmos.',
    detailed: 'Discrepancy: the Overview says enophthalmos "(not hypoglobus)", but the Baker and Pandrangi decks list hypoglobus among the early findings and indications for urgent and non-urgent repair, and clinically a large floor defect can cause both. Treat the Overview’s parenthesis as a simplification. Pearl: look at the soft-tissue windows of the CT for muscle position as well as bone.',
    concepts: ['enophthalmos'],
    skoto: ['FPRS/Orbital floor blowout fractures with muscle entrapment or significant enophthalmos mandate reconstruction'],
},
{
    id: 'q8', type: 'recall', section: 'Orbital Fractures',
    stem: 'List the indications for surgery in orbital fractures from the Baker deck.',
    answer: `• Entrapment
• Oculocardiac reflex
• Immediate enophthalmos
• Fracture of 50% of the floor or medial wall, or 2 cm (risk of late enophthalmos)
• Inferior rectus height-to-width ratio greater than 1 on imaging
• Roof "blow-in" fractures — exophthalmos, superior rectus entrapment, levator dysfunction (with oculoplastics)`,
    brief: 'Entrapment, oculocardiac reflex, immediate enophthalmos, large defects (about 50% or 2 cm), a rounded inferior rectus, and blow-in roof fractures.',
    detailed: 'The inferior rectus ratio reflects muscle herniation: a muscle that has changed from flat to round on coronal CT is displaced into the defect. Pearl: small defects without entrapment, with good motility and no early enophthalmos, can be observed.',
    concepts: ['surgical-indications'],
},
{
    id: 'q9', type: 'mcq', section: 'Orbital Fractures',
    stem: 'A patient with an orbital floor fracture develops bradycardia, nausea, and syncope on attempted upgaze. What is this, and what is the implication?',
    options: [
        { id: 'a', text: 'Cavernous sinus syndrome; MRI'  },
        { id: 'b', text: 'Retrobulbar hematoma; canthotomy'  },
        { id: 'c', text: 'Vasovagal reaction; no action'  },
        { id: 'd', text: 'Oculocardiac reflex from entrapped muscle; if nonresolving it is an emergency indication for repair'  },
    ],
    correct: 'd',
    brief: 'Oculocardiac reflex with entrapment: bradycardia, heart block, nausea or vomiting, syncope; nonresolving means emergent repair.',
    detailed: 'Traction on the extraocular muscle causes a trigeminal-to-vagal reflex. It is most characteristic of children with trapdoor fractures. Pearl: unexplained nausea and vomiting after periorbital trauma in a child should prompt an orbital CT, even if the globe looks normal.',
    concepts: ['entrapment', 'orbital-emergencies'],
    skoto: [
        'FPRS/Pediatric white-eyed blowout fractures cause muscle entrapment requiring emergent surgical release',
        'FPRS/Orbital floor blowout fractures with muscle entrapment or significant enophthalmos mandate reconstruction',
    ],
},
{
    id: 'q10', type: 'mcq', section: 'Orbital Fractures',
    stem: 'A roof "blow-in" fracture has pushed bone into the orbit. Which findings are typical?',
    options: [
        { id: 'a', text: 'Trismus'  },
        { id: 'b', text: 'Enophthalmos and inferior rectus entrapment'  },
        { id: 'c', text: 'Telecanthus and epiphora'  },
        { id: 'd', text: 'Exophthalmos, superior rectus entrapment, and levator dysfunction'  },
    ],
    correct: 'd',
    brief: 'Roof blow-in reduces orbital volume: exophthalmos, superior rectus entrapment, levator dysfunction.',
    detailed: 'Management involves oculoplastics and often neurosurgery because of the frontal bone and anterior cranial fossa. Pearl: volume decreases here, so the globe goes forward, the opposite of a floor blowout.',
    concepts: ['roof-fractures'],
},

{
    id: 'q32', type: 'mcq', section: 'Orbital Fractures',
    stem: 'A CT volumetric comparison shows a 3 mL increase in orbital volume after a floor and medial wall fracture. About how much enophthalmos is expected?',
    options: [
        { id: 'a', text: 'Under 1 mm'  },
        { id: 'b', text: 'About 2.5 to 3 mm, above the 2 mm surgical threshold'  },
        { id: 'c', text: 'About 8 to 10 mm'  },
        { id: 'd', text: 'None; volume changes alter only the vertical globe position'  },
    ],
    correct: 'b',
    brief: 'Each 1 mL of added orbital volume gives roughly 0.8 to 1.0 mm of enophthalmos.',
    detailed: 'Three milliliters at 0.8 to 1.0 mm per mL predicts about 2.4 to 3 mm, so it crosses the early enophthalmos > 2 mm indication. Caveat: the per-mL value is an empiric average; Kolk et al. (J Oral Maxillofac Surg 2007, doi 10.1016/j.joms.2006.06.269) measured 0.93 mm per cm³ in 36 postoperative enophthalmic orbits, a selected group with failed or incomplete reconstruction, so the slope may not transfer to the acute injury, and it varies with where the volume is added (the posteromedial bulge counts more). Edema masks enophthalmos early. Pearl: volume increase is what you correct with the implant, not the bone defect size alone.',
    concepts: ['enophthalmos', 'surgical-indications'],
    skoto: ['FPRS/Orbital floor blowout fractures with muscle entrapment or significant enophthalmos mandate reconstruction'],
},

{
    id: 'q47', type: 'mcq', section: 'Orbital Fractures',
    stem: 'A report describes a round floor defect 2 cm in diameter. A paper gives a surgical threshold of 2 cm². What is the area of this defect?',
    options: [
        { id: 'a', text: 'About 1.0 cm²'  },
        { id: 'b', text: 'About 2.0 cm²'  },
        { id: 'c', text: 'About 4.0 cm²'  },
        { id: 'd', text: 'About 3.1 cm²'  },
    ],
    correct: 'd',
    brief: 'A circle 2 cm across has a radius of 1 cm and an area of about 3.1 cm².',
    detailed: 'Thresholds are published as a share of the floor, an area, a diameter or a volume, and they are not interchangeable. In pooled data 3.12 cm² predicted 2 mm of enophthalmos, with single-study values from 1.50 to 3.38 cm² [Lentskevich 2025]. About 50% of the floor is the common clinical cutoff, and practices differ.\n\nPearl: ask which measure a threshold uses before you apply it.',
    concepts: ['surgical-indications', 'enophthalmos'],
},

// ════════════════ TIMING, APPROACHES & REPAIR ════════════════

{
    id: 'q11', type: 'recall', section: 'Timing, Approaches & Repair',
    stem: 'Sort orbital fracture repair into emergent, urgent, and non-urgent indications.',
    answer: `Emergent:
• Partial or complete visual loss from direct or indirect optic nerve trauma
• Severely raised intraocular pressure
• Acute space-occupying lesion (retrobulbar hematoma, emphysema)
• Severe shift of orbital contents
• Entrapment of eye muscle, especially pediatric
• Severe nasal or oral bleeding
• Nonresolving oculocardiac reflex with entrapment

Urgent:
• Early enophthalmos or hypoglobus
• "White-eyed" floor fracture with entrapment (minimal soft-tissue trauma, children)

Non-urgent:
• Symptomatic diplopia, enophthalmos, hypoglobus`,
    brief: 'Threats to vision or reflexes are emergent; early globe malposition and white-eyed entrapment are urgent; the rest can wait for swelling to resolve.',
    detailed: 'The Baker deck lists only the nonresolving oculocardiac reflex under emergent; the Pandrangi deck lists the full AO-derived emergent set, which is keyed here. Pearl: the white-eyed blowout looks deceptively benign (no chemosis or ecchymosis) yet carries ischemic risk to the entrapped muscle.',
    concepts: ['timing', 'orbital-emergencies'],
},
{
    id: 'q12', type: 'mcq', section: 'Timing, Approaches & Repair',
    stem: 'Retrobulbar hematoma with severe pain, proptosis, and a decreasing visual acuity: what immediate action is standard?',
    options: [
        { id: 'a', text: 'Wait for CT, then discuss repair'  },
        { id: 'b', text: 'Immediate lateral canthotomy and cantholysis (added), with ophthalmology'  },
        { id: 'c', text: 'Elective orbital floor repair at 2 weeks'  },
        { id: 'd', text: 'Observation with ice'  },
    ],
    correct: 'b',
    brief: 'An acute compartment syndrome of the orbit is a clinical diagnosis and an emergency.',
    detailed: 'Added: the decks list acute space-occupying lesions (retrobulbar hematoma, emphysema) and increased IOP as emergent indications but do not describe the procedure. The treatment for an acute orbital compartment syndrome is decompression: lateral canthotomy and inferior cantholysis. Pearl: do not delay for imaging when vision is declining.',
    concepts: ['orbital-emergencies'],
    skoto: [
        'FPRS/Acute retrobulbar hematoma in facial trauma requires immediate bedside lateral canthotomy',
        'Sinus/Retrobulbar hematoma requires emergent bedside lateral canthotomy and cantholysis',
    ],
},
{
    id: 'q13', type: 'mcq', section: 'Timing, Approaches & Repair',
    stem: 'Which pair correctly names the characteristic risk of each approach to the orbital floor?',
    options: [
        { id: 'a', text: 'Subciliary (cutaneous): ectropion; transconjunctival: entropion'  },
        { id: 'b', text: 'Both: ectropion'  },
        { id: 'c', text: 'Both: entropion'  },
        { id: 'd', text: 'Subciliary (cutaneous): entropion; transconjunctival: ectropion'  },
    ],
    correct: 'a',
    brief: 'Cutaneous approaches risk ectropion; transconjunctival approaches risk entropion.',
    detailed: 'The subciliary approach divides skin and orbicularis, so scarring of the anterior lamella pulls the lid down. The transconjunctival approach (preseptal or postseptal) leaves the skin intact but can scar the posterior lamella, rolling the lid in. Pearl: a lateral canthotomy extension increases exposure at the cost of lid-position risk.',
    concepts: ['lid-approaches'],
},
{
    id: 'q14', type: 'recall', section: 'Timing, Approaches & Repair',
    stem: 'List the materials used for orbital reconstruction and the complications of orbital floor repair in the Baker deck.',
    answer: `Materials: cartilage, bone, Teflon, PDS, titanium

Complications:
• Ectropion, entropion
• Diplopia, malposition
• V2 deficit
• Hematoma, blindness`,
    brief: 'Autologous (cartilage, bone) or alloplastic (PDS, titanium, Teflon) implants; the dreaded complications are diplopia, hematoma, and blindness.',
    detailed: 'Intraoperative CT, where available, is listed as a pearl: it confirms implant position. Pearl: the posterior ledge of the floor, the orbital apex proximity, and the infraorbital nerve at the canal are the points of risk.',
    concepts: ['materials', 'repair-complications'],
},

{
    id: 'q33', type: 'recall', section: 'Timing, Approaches & Repair',
    stem: 'List the features of a retrobulbar hematoma and the sequence of treatment.',
    answer: `• Progressive proptosis, intense orbital pain, chemosis
• Ophthalmoplegia, mydriasis, decreasing visual acuity
• Intraocular pressure above about 40 mmHg

Treatment:
• Lateral canthotomy and inferior cantholysis at the bedside; do not delay for imaging
• If IOP stays elevated, emergent surgical orbital decompression`,
    brief: 'A tense, painful proptotic orbit with falling vision is an orbital compartment syndrome: decompress at the bedside first.',
    detailed: 'Bleeding into the closed orbit raises pressure above the perfusion pressure of the optic nerve and retina, and vision can be lost irreversibly if it is not relieved promptly. Pearl: cantholysis is complete only when the lower lid falls free from the orbital rim; recheck vision and pressure afterwards. Caveat: the 40 mmHg threshold is from the AO text alone; the diagnosis is clinical, so do not wait for a measurement when vision is falling.',
    concepts: ['retrobulbar-hematoma', 'orbital-emergencies'],
    skoto: [
        'FPRS/Acute retrobulbar hematoma in facial trauma requires immediate bedside lateral canthotomy',
        'Sinus/Retrobulbar hematoma requires emergent bedside lateral canthotomy and cantholysis',
    ],
},
{
    id: 'q34', type: 'mcq', section: 'Timing, Approaches & Repair',
    stem: 'When should a pediatric trapdoor fracture with a trapped inferior rectus be released?',
    options: [
        { id: 'a', text: 'After 2 weeks, when swelling has settled'  },
        { id: 'b', text: 'At 7 to 10 days, as for an adult blowout'  },
        { id: 'c', text: 'Only if diplopia persists at 6 weeks'  },
        { id: 'd', text: 'Within 24 hours, as a surgical emergency'  },
    ],
    correct: 'd',
    brief: 'A trapped muscle is ischemic: release within 24 hours to limit permanent restrictive diplopia.',
    detailed: 'Elastic pediatric bone springs open and snaps shut on the herniated muscle and periorbita, so the eye is white and quiet but the upgaze is lost, with nausea, vomiting, and possible bradycardia from the oculocardiac reflex. Gerbino et al. (J Oral Maxillofac Surg 2010, doi 10.1016/j.joms.2009.12.037) found residual diplopia in 1 of 12 repaired within 24 hours, 3 of 8 at 24 to 96 hours, and 4 of 4 after 96 hours. Caveat: this is a 24-patient retrospective series without a comparison group, and later presentation may also mark more severe entrapment, so the dose-response is suggestive, not causal. Discrepancy: q11 follows the Pandrangi deck and classes white-eyed entrapment as urgent; the AO text and this series call it an emergency within 24 hours. Treat any nonresolving oculocardiac reflex as emergent in either scheme.',
    concepts: ['trapdoor', 'timing', 'entrapment'],
    skoto: ['FPRS/Pediatric white-eyed blowout fractures cause muscle entrapment requiring emergent surgical release'],
},

{
    id: 'q41', type: 'mcq', section: 'Timing, Approaches & Repair',
    stem: 'In a preseptal transconjunctival approach, what do you cross after cutting conjunctiva just below the tarsal plate, and where do you then travel?',
    options: [
        { id: 'a', text: 'Orbital fat, then along the front of the inferior rectus'  },
        { id: 'b', text: 'Tarsal plate, then between skin and orbicularis'  },
        { id: 'c', text: 'The fused retractors and septum, then between orbicularis and septum'  },
        { id: 'd', text: 'Periorbita, then along the floor'  },
    ],
    correct: 'c',
    brief: 'Cross the fused layer of retractors and septum, then go down between orbicularis and the septum to the rim.',
    detailed: 'Just below the tarsal plate the lower lid retractors and the septum are usually one layer [Hwang 2010]. Once through it you are in front of the septum, and the fat stays behind it. Some lids have no clear fusion, so confirm the plane by the absence of fat.\n\nPearl: yellow fat in the field means you have gone through the septum.',
    concepts: ['lid-planes', 'lid-layers'],
},

{
    id: 'q42', type: 'mcq', section: 'Timing, Approaches & Repair',
    stem: 'What is the main practical difference when a surgeon chooses the retroseptal plane?',
    options: [
        { id: 'a', text: 'The dissection is direct, but fat has to be held back throughout'  },
        { id: 'b', text: 'The skin has to be cut 2 mm below the lashes'  },
        { id: 'c', text: 'The septum is divided at the rim and then sewn shut'  },
        { id: 'd', text: 'The infraorbital nerve is exposed before the rim'  },
    ],
    correct: 'a',
    brief: 'Retroseptal goes straight through fat to the rim, so the fat falls into the field and has to be retracted.',
    detailed: 'The septum is left uncut in front. One surgeon described this route in 12 patients with no ectropion or entropion [Uemura 2016]. Twelve patients without an event still allow a true rate of up to about 22% [Reasoning]. The skin incision 2 mm below the lashes belongs to the subciliary route [Giraddi 2012].\n\nPearl: comparisons of preseptal and retroseptal routes disagree about which has fewer lid problems.',
    concepts: ['lid-planes', 'lid-approaches'],
},

{
    id: 'q43', type: 'mcq', section: 'Timing, Approaches & Repair',
    stem: 'You extend a floor exposure onto the medial wall through a transcaruncular incision. Which structure lies between the two exposures?',
    options: [
        { id: 'a', text: 'Superior oblique tendon'  },
        { id: 'b', text: 'Lateral canthal tendon'  },
        { id: 'c', text: 'Levator aponeurosis'  },
        { id: 'd', text: 'Origin of the inferior oblique'  },
    ],
    correct: 'd',
    brief: 'The inferior oblique starts on the front medial floor, between the floor and the medial wall exposures.',
    detailed: 'Surgeons handle it differently. One team keeps it attached and rotates the implant into place around it [Blessing 2021]. Another technique cuts it at the rim to join the two exposures [Scolozzi 2010]. No comparison of the two was found.\n\nPearl: cut the periosteum behind the posterior lacrimal crest, because the lacrimal sac lies in front of it.',
    concepts: ['fat-pads', 'lid-approaches'],
},

{
    id: 'q44', type: 'mcq', section: 'Timing, Approaches & Repair',
    stem: 'The floor defect runs far back and you see only fat. What is the best way to find the posterior ledge?',
    options: [
        { id: 'a', text: 'Push a malleable retractor straight back until it stops'  },
        { id: 'b', text: 'Follow the back wall of the maxillary sinus upward until it becomes a shelf'  },
        { id: 'c', text: 'Follow the medial wall back to the posterior ethmoidal artery'  },
        { id: 'd', text: 'Pull the inferior rectus down and look above it'  },
    ],
    correct: 'b',
    brief: 'Put a fine elevator on the back wall of the sinus and slide it up until it meets a shelf.',
    detailed: 'This is the maneuver in the AO text [AO 2012]. The shelf lies under the fat, and the inferior rectus is just inside the lowest fat above it. Pushing back without a bony guide puts the orbital apex at risk. In severe defects the ledge itself can be missing [Blessing 2021].\n\nPearl: find solid bone behind the hole before you choose an implant.',
    explanationImage: 'images/quiz/orbital-floor/op-5.svg',
    explanationImageAlt: 'Side view of the right orbit: an elevator in the maxillary sinus follows its back wall upward to the posterior ledge while a malleable retractor holds the orbital tissue up (schematic)',
    concepts: ['floor-steps', 'floor-ledge'],
},

{
    id: 'q45', type: 'recall', section: 'Timing, Approaches & Repair',
    stem: 'When during a floor repair do you test forced duction, and what does each test tell you?',
    answer: `• Before the incision: the baseline. Compare with the other eye
• After the tissue is free: shows whether anything is still trapped
• After the implant is seated: shows whether the implant has caught tissue`,
    brief: 'Three times: before the incision, after release, and after the implant is in.',
    detailed: 'AO asks for a final test before closing [AO 2012], and one reconstructive team tests at the start and after the implant [Blessing 2021]. The middle test is a practical addition [Reasoning]. Tell anesthesia before each test, because traction can slow the heart. The test is done in the operating room.\n\nPearl: a test that was free and is now tight means that the implant comes out.',
    concepts: ['floor-steps', 'entrapment'],
},

{
    id: 'q46', type: 'mcq', section: 'Timing, Approaches & Repair',
    stem: 'A large floor defect has no usable bone at the back. Which implant plan fits best?',
    options: [
        { id: 'a', text: 'A thin flexible resorbable sheet laid over the gap'  },
        { id: 'b', text: 'Fat graft packed into the sinus'  },
        { id: 'c', text: 'A rigid, shaped plate fixed at the rim side'  },
        { id: 'd', text: 'No implant, because nothing can support it'  },
    ],
    correct: 'c',
    brief: 'With no support at the back, the implant has to carry the load from the front: rigid, shaped and fixed.',
    detailed: 'AO reserves rigidly fixed, angulated grafts or preformed plates for defects without posterior support, and names thin flexible sheets across large defects as the main error [AO 2012]. No single material is proven best: 48 studies and 3,475 repairs were not enough to prefer one [Avashia 2012].\n\nPearl: choose by support first, then by material.',
    concepts: ['materials', 'floor-steps'],
},

{
    id: 'q48', type: 'mcq', section: 'Timing, Approaches & Repair',
    stem: 'A patient has an orbital hematoma with falling vision. You complete a lateral canthotomy, and the lower lid is still tight against the eye. What next?',
    options: [
        { id: 'a', text: 'Cut the inferior crus of the lateral canthal tendon'  },
        { id: 'b', text: 'Send the patient for CT before you do more'  },
        { id: 'c', text: 'Cut the medial canthal tendon'  },
        { id: 'd', text: 'Wait 30 minutes and check the vision again'  },
    ],
    correct: 'a',
    brief: 'Canthotomy opens the corner. Cutting the inferior crus releases the lid and lets the orbit expand.',
    detailed: 'In 8 cadaver orbits, canthotomy gave only partial relief, and inferior cantholysis brought the pressure under 20 mmHg in 7 [Haubner 2015]. If the orbit is still tight after that, cut the superior crus [Latona 2022]. Retina and optic nerve tolerate about 90 to 120 minutes without flow, so CT waits.\n\nPearl: the lower lid should come freely away from the eye. If it does not, the crus is not fully cut.',
    concepts: ['canthotomy', 'retrobulbar-hematoma'],
},

{
    id: 'q49', type: 'recall', section: 'Timing, Approaches & Repair',
    stem: 'List the steps of a bedside lateral canthotomy and inferior cantholysis, including the one contraindication.',
    answer: `• Look for a ruptured globe. If you suspect one, stop and call ophthalmology
• Inject 1% lidocaine with epinephrine at the lateral canthus, needle away from the eye
• Crush the fold with a straight hemostat from canthus to rim
• Cut through the full thickness to the bony rim (canthotomy)
• Pull the lower lid away, feel the tight band, and cut the inferior crus
• Check that the lid is free, then check vision, pupil and tension
• If it is still tight, cut the superior crus`,
    brief: 'Rule out a ruptured globe, inject, crush, cut to the rim, cut the inferior crus, check, and add the superior crus if needed.',
    detailed: 'Steps and contraindication [Latona 2022]; the crush step [Weightman 2024]. Signs of a ruptured globe are a misshapen pupil, blood in the front chamber, a soft or sunken eye, or exposed dark tissue. The diagnosis of the hematoma is clinical, and imaging follows the release.\n\nPearl: say the seven steps aloud before you need them. There is little time to look them up.',
    concepts: ['canthotomy', 'orbital-emergencies'],
},

{
    id: 'q51', type: 'mcq', section: 'Timing, Approaches & Repair',
    stem: 'A pooled analysis found more lasting double vision when blowout fractures were repaired after 14 days (odds ratio 3.3). What most limits the conclusion that delay caused it?',
    options: [
        { id: 'a', text: 'The result was not statistically significant for double vision'  },
        { id: 'b', text: 'Patients were not randomized, and later patients may have differed at the start'  },
        { id: 'c', text: 'Double vision cannot be measured or graded, so the outcome has no meaning'  },
        { id: 'd', text: 'Enophthalmos was also more common after 14 days'  },
    ],
    correct: 'b',
    brief: 'The studies were observational. Patients operated on late may have been worse or different from the start.',
    detailed: 'The analysis pooled 5 studies and 442 patients. Double vision differed (P = 0.027) and enophthalmos did not [Damgaard 2016]. This is confounding by indication: a common reason for a late operation is double vision that has not improved. It still supports planning repair within about 2 weeks when surgery is indicated.\n\nPearl: a trapped muscle has its own deadline of 24 hours.',
    concepts: ['timing'],
},

{
    id: 'q52', type: 'mcq', section: 'Timing, Approaches & Repair',
    stem: 'Forced duction was free before you placed the implant and is restricted after it. What do you do?',
    options: [
        { id: 'a', text: 'Accept it, because swelling explains the change'  },
        { id: 'b', text: 'Add a screw to hold the implant still'  },
        { id: 'c', text: 'Close, and repeat the test in clinic in 1 week'  },
        { id: 'd', text: 'Remove the implant, free the caught tissue, and place it again'  },
    ],
    correct: 'd',
    brief: 'A new restriction means that tissue is caught or a muscle is pressed. Take the implant out and look.',
    detailed: 'AO makes forced duction the last check before closing [AO 2012]. Look at the back edge and along the infraorbital nerve, where fat or muscle slips under an implant most easily [Reasoning]. Then repeat the test. Swelling builds up over hours and does not explain a change over a few minutes [Reasoning].\n\nPearl: do not close with a restriction that was not there before the implant.',
    concepts: ['floor-steps', 'repair-complications'],
},

// ════════════════ NASO-ORBITO-ETHMOID FRACTURES ════════════════

{
    id: 'q15', type: 'mcq', section: 'Naso-Orbito-Ethmoid Fractures',
    stem: 'Which structures constitute the naso-orbito-ethmoid (NOE) region, and what clinical findings suggest NOE injury?',
    options: [
        { id: 'a', text: 'Frontal sinus and parietal bone; Battle sign'  },
        { id: 'b', text: 'Maxilla, zygoma, and mandible; trismus'  },
        { id: 'c', text: 'Nose, orbit, ethmoids, frontal sinus base, and the floor of the anterior cranial base; CSF rhinorrhea and telecanthus'  },
        { id: 'd', text: 'Nasal bone and septum only; epistaxis'  },
    ],
    correct: 'c',
    brief: 'NOE = nose, orbit, ethmoids, frontal sinus, anterior skull base, with the medial canthal tendon insertion.',
    detailed: 'Findings: CSF rhinorrhea, telecanthus, a flattened nasal dorsum, and an avulsed canthal tendon. Pearl: because the cribriform and fovea are close, NOE fractures carry a CSF leak risk.',
    concepts: ['noe-anatomy', 'noe-complications'],
},
{
    id: 'q16', type: 'mcq', section: 'Naso-Orbito-Ethmoid Fractures',
    stem: 'The normal intercanthal distance (ICD) is about 30 to 35 mm. What other measurements does the deck relate it to?',
    options: [
        { id: 'a', text: 'Half the interpupillary distance (about 60 mm), and the width of the alar base'  },
        { id: 'b', text: 'Equal to the interpupillary distance'  },
        { id: 'c', text: 'Twice the alar base'  },
        { id: 'd', text: 'One third of the bizygomatic width'  },
    ],
    correct: 'a',
    brief: 'ICD 30 to 35 mm, about half the IPD (about 60 mm), roughly equal to the alar base width.',
    detailed: 'A true ICD above this range (telecanthus) after trauma means the medial canthal tendon has been displaced or avulsed. Do not confuse telecanthus with hypertelorism (wide interorbital bony distance) or with an increased interpupillary distance. Pearl: the ICD is often normal in the first hours because edema masks it, so compare with pre-injury photographs.',
    concepts: ['telecanthus'],
},
{
    id: 'q17', type: 'mcq', section: 'Naso-Orbito-Ethmoid Fractures',
    stem: 'How is medial canthal tendon avulsion tested at the bedside?',
    options: [
        { id: 'a', text: 'Schirmer test'  },
        { id: 'b', text: 'Swinging flashlight test'  },
        { id: 'c', text: 'Pinch test: place a hemostat on the tendon intranasally and palpate for motion of the canthus with traction'  },
        { id: 'd', text: 'Forced duction test'  },
    ],
    correct: 'c',
    brief: 'Pinch (bimanual) test: intranasal instrument at the tendon insertion while palpating the canthus; free motion means a free bone fragment or avulsed tendon.',
    detailed: 'The deck names the "pinch test" and "hemostat at MCT intranasally." Added: with the tendon attached to a bone fragment, the canthus moves with the fragment; in avulsion, traction moves the lid without bone. Pearl: examination under anesthesia is more reliable than in the awake, swollen patient.',
    concepts: ['telecanthus'],
    skoto: [
        'FPRS/Naso-orbito-ethmoid NOE fractures staged by Markowitz and Manson require medial canthal tendon fixation',
        'Trauma/Type III nasoorbitoethmoidal fractures require transnasal canthopexy directed posterior and superior to the lacrimal crest',
    ],
},
{
    id: 'q18', type: 'recall', section: 'Naso-Orbito-Ethmoid Fractures',
    stem: 'State the Markowitz NOE types and what distinguishes them.',
    answer: `• Type I — single large central fragment bearing the medial canthal tendon
• Type II — comminuted central fragment, but the tendon remains attached to a fragment large enough to fixate
• Type III — severe comminution with the tendon detached from bone

Notes: type II often has nasolacrimal duct injury; types II and III are hard to separate on CT; 3D reconstruction helps`,
    brief: 'The type depends on the medial canthal tendon: attached to one large piece (I), to a fragment (II), or avulsed (III).',
    detailed: 'Type I often involves the nasal bone and frontal sinus and carries a CSF leak risk. Pearl: because the plan depends on what the tendon is attached to, the exam and intraoperative findings can change the type you assigned from CT. [[vet|In the figure, the bone fragments and the tendon are drawn by hand.]]',
    explanationImage: IMG + 'noe-types.webp',
    explanationImageAlt: 'Three front views of the nose and right medial orbit, left to right: type I, one large fragment holding the canthal tendon; type II, comminuted, tendon on a fixable piece; type III, severe comminution, tendon free of the bone with a gap (schematic)',
    concepts: ['noe-types'],
    skoto: [
        'FPRS/Naso-orbito-ethmoid NOE fractures staged by Markowitz and Manson require medial canthal tendon fixation',
        'Trauma/Type III nasoorbitoethmoidal fractures require transnasal canthopexy directed posterior and superior to the lacrimal crest',
    ],
},
{
    id: 'q19', type: 'mcq', section: 'Naso-Orbito-Ethmoid Fractures',
    stem: 'Match the repair to the type: which technique is described for a type II NOE fracture?',
    options: [
        { id: 'a', text: 'Closed treatment with nasal packing'  },
        { id: 'b', text: 'Transnasal wiring through a hole drilled posterior and superior to the lacrimal fossa, with plating of comminuted bone'  },
        { id: 'c', text: 'Miniplate fixation of the single fragment'  },
        { id: 'd', text: 'Identify the tendon and perform transnasal suspension'  },
    ],
    correct: 'b',
    brief: 'Type I: miniplates; type II: transnasal wiring of the fragment with plating; type III: identify the tendon and suspend it transnasally.',
    detailed: 'The 2017 deck gives the supporting adjuncts: plating for poor support of the nasal dorsum, bone graft if comminuted, and wiring for telecanthus. The hole is drilled posterior and superior to the lacrimal fossa so the vector pulls the canthus back and up. Pearl: overcorrect slightly, because the canthus drifts laterally.',
    explanationImage: IMG + 'noe-types.webp',
    explanationImageAlt: 'Three front views of the nose and right medial orbit, left to right: type I, one large fragment holding the canthal tendon; type II, comminuted, tendon on a fixable piece; type III, severe comminution, tendon free of the bone with a gap (schematic)',
    concepts: ['noe-repair'],
    skoto: [
        'Trauma/Type III nasoorbitoethmoidal fractures require transnasal canthopexy directed posterior and superior to the lacrimal crest',
        'FPRS/Naso-orbito-ethmoid NOE fractures staged by Markowitz and Manson require medial canthal tendon fixation',
    ],
},
{
    id: 'q20', type: 'mcq', section: 'Naso-Orbito-Ethmoid Fractures',
    stem: 'Which exposure options does the Baker deck list for NOE repair?',
    options: [
        { id: 'a', text: 'Only transnasal endoscopic'  },
        { id: 'b', text: 'Only the Keen approach'  },
        { id: 'c', text: 'Only submental'  },
        { id: 'd', text: 'Existing laceration, direct incisions, coronal, orbital, and sublabial approaches'  },
    ],
    correct: 'd',
    brief: 'Laceration, direct incisions, coronal, orbital, sublabial.',
    detailed: 'The coronal approach is used for wide exposure of the nasofrontal region and for calvarial bone graft harvest. Pearl: use an existing laceration when it already exposes the injury.',
    concepts: ['noe-approaches'],
},

{
    id: 'q35', type: 'mcq', section: 'Naso-Orbito-Ethmoid Fractures',
    stem: 'In a type III NOE fracture, where must the transnasal canthopexy wire or suture be anchored, and what happens if the vector is placed anteriorly?',
    options: [
        { id: 'a', text: 'Anterior and inferior to the anterior lacrimal crest; the eyelid tightens against the globe'  },
        { id: 'b', text: 'Straight across at the level of the anterior lacrimal crest; no consequence'  },
        { id: 'c', text: 'Posterior and superior to the posterior lacrimal crest; an anterior vector rounds the canthus, recreates telecanthus, and loses lid-to-globe apposition'  },
        { id: 'd', text: 'At the contralateral lateral orbital tubercle; the intercanthal distance is unaffected'  },
    ],
    correct: 'c',
    brief: 'Pull the tendon posteriorly and superiorly, behind the posterior lacrimal crest, to restore the natural canthal angle.',
    detailed: 'The medial canthal tendon normally wraps around the lacrimal sac fossa and keeps the lid against the globe, so the restoring vector is back and up. A wire passed through the contralateral nasal bone or an equivalent anchor, set under tension, pulls the tendons toward each other, which is why overcorrection is deliberate (see q19). Caveat: the AO text lists lateral eyelid laxity and epiphora from lacrimal pump failure as consequences of an anterior vector; the rounded canthus and telecanthus are well supported, the laxity and pump failure are single-source. It also gives a target intercanthal distance of 30 to 32 mm and equates the normal with the palpebral fissure width; the module’s 30 to 35 mm (q16) is keyed.',
    concepts: ['canthopexy', 'noe-repair', 'telecanthus'],
    skoto: ['Trauma/Type III nasoorbitoethmoidal fractures require transnasal canthopexy directed posterior and superior to the lacrimal crest'],
},

// ════════════════ APEX & FISSURE SYNDROMES ════════════════

{
    id: 'q21', type: 'recall', section: 'Apex & Fissure Syndromes',
    stem: 'List the structures affected in orbital apex syndrome.',
    answer: `• Optic nerve (CN II)
• Oculomotor nerve (CN III)
• Trochlear nerve (CN IV)
• Abducens nerve (CN VI)
• Ophthalmic division of the trigeminal nerve (V1)`,
    brief: 'Orbital apex syndrome is the superior orbital fissure syndrome plus the optic nerve.',
    detailed: 'Visual loss distinguishes it from the fissure syndrome. Causes include trauma, neoplasm, infection (mucormycosis, aspergillosis), and inflammation. Pearl: visual loss plus ophthalmoplegia after trauma is an apex or traumatic optic neuropathy until proven otherwise.',
    concepts: ['apex-syndrome'],
    skoto: [
        'FPRS/Orbital apex syndrome and superior orbital fissure syndrome manifest with ophthalmoplegia and vision loss',
        'Otology/Cranial nerve polyneuropathies of the skull base are localized by specific anatomical foramen involvement',
    ],
},
{
    id: 'q22', type: 'mcq', section: 'Apex & Fissure Syndromes',
    stem: 'Rochon-Duvigneaud syndrome is another name for which entity, and how does it differ from orbital apex syndrome?',
    options: [
        { id: 'a', text: 'Tolosa-Hunt syndrome: adds headache'  },
        { id: 'b', text: 'Orbital apex syndrome: identical'  },
        { id: 'c', text: 'Cavernous sinus syndrome: adds Horner and V2'  },
        { id: 'd', text: 'Superior orbital fissure syndrome: CN III, IV, VI, and V1 without optic nerve involvement'  },
    ],
    correct: 'd',
    brief: 'Rochon-Duvigneaud = superior orbital fissure syndrome; vision is spared.',
    detailed: 'The deck equates the two names. The structures passing through the fissure are III, IV, V1, and VI (plus the ophthalmic veins), so the optic canal, which carries CN II, is the discriminator. Pearl: this is why a fracture at the lateral wall near the greater wing can produce ophthalmoplegia and forehead numbness with normal vision.',
    concepts: ['sof-syndrome'],
    skoto: ['Otology/Cranial nerve polyneuropathies of the skull base are localized by specific anatomical foramen involvement'],
},
{
    id: 'q23', type: 'mcq', section: 'Apex & Fissure Syndromes',
    stem: 'Which finding places the lesion in the cavernous sinus rather than at the orbital apex?',
    options: [
        { id: 'a', text: 'Proptosis alone'  },
        { id: 'b', text: 'Involvement of the maxillary division (V2) and sympathetic fibers, with the optic nerve spared'  },
        { id: 'c', text: 'Optic nerve loss'  },
        { id: 'd', text: 'Isolated CN VI palsy'  },
    ],
    correct: 'b',
    brief: 'Cavernous sinus syndrome: the apex pattern without CN II but with V2 and sympathetic involvement.',
    detailed: 'The Baker deck frames it as orbital apex syndrome without CN II but with sympathetic fibers and the maxillary division of V. V2 runs in the lateral wall of the cavernous sinus but not through the superior orbital fissure. Pearl: V2 numbness is the clinical clue that the lesion has left the orbit.',
    concepts: ['cavernous-sinus'],
    skoto: ['Otology/Cranial nerve polyneuropathies of the skull base are localized by specific anatomical foramen involvement'],
},
{
    id: 'q24', type: 'recall', section: 'Apex & Fissure Syndromes',
    stem: 'State the features of Tolosa-Hunt syndrome from the deck.',
    answer: `• Unilateral headache
• Granulomatous inflammation of the cavernous sinus, superior orbital fissure, or orbit on MRI or biopsy
• Palsy of one or more of CN III, IV, VI on the same side
• Palsies follow the headache within 2 weeks or appear with it; headache localized around the eye on the same side
• Not better explained by another headache cause
• About 1 in 1,000,000 per year; mean age about 41; about 5% bilateral`,
    brief: 'A painful ophthalmoplegia from granulomatous inflammation, a diagnosis of exclusion.',
    detailed: 'Added: it classically responds to corticosteroids within days, which is both therapeutic and a supportive criterion. Pearl: do not apply the label before excluding neoplasm, infection, vascular and traumatic causes.',
    concepts: ['tolosa-hunt'],
},

// ════════════════ CASES ════════════════

{
    id: 'q25', type: 'mcq', section: 'Cases',
    stem: 'A 9-year-old was struck by a baseball. The eye looks white and quiet with minimal swelling. He cannot look up, vomits twice, and his heart rate is 48. CT shows a small trapdoor floor fracture with the inferior rectus herniated. What is this and how urgent is it?',
    options: [
        { id: 'a', text: 'A white-eyed blowout with entrapment and oculocardiac reflex: emergent repair if not resolving'  },
        { id: 'b', text: 'A concussion; observe'  },
        { id: 'c', text: 'Orbital apex syndrome; steroids'  },
        { id: 'd', text: 'A retrobulbar hematoma; canthotomy'  },
    ],
    correct: 'a',
    brief: 'White-eyed blowout with entrapment and oculocardiac reflex: emergent.',
    detailed: 'Minimal soft-tissue trauma with muscle entrapment in a child is classically deceptive. Bradycardia, vomiting, and syncope are the oculocardiac reflex; a nonresolving reflex is an emergent indication. Pearl: do not attribute the vomiting to a concussion until the orbit is excluded.',
    concepts: ['case-blowout', 'entrapment', 'timing'],
    skoto: [
        'FPRS/Pediatric white-eyed blowout fractures cause muscle entrapment requiring emergent surgical release',
        'FPRS/Orbital floor blowout fractures with muscle entrapment or significant enophthalmos mandate reconstruction',
    ],
},
{
    id: 'q26', type: 'mcq', section: 'Cases',
    stem: '(Same patient.) Which approach and risk apply if you choose a transconjunctival route to the floor?',
    options: [
        { id: 'a', text: 'Coronal; risk of hollowing'  },
        { id: 'b', text: 'Sublabial; risk of entropion'  },
        { id: 'c', text: 'Transconjunctival, preseptal or postseptal; risk of entropion, with no skin scar'  },
        { id: 'd', text: 'Subciliary; risk of entropion'  },
    ],
    correct: 'c',
    brief: 'Transconjunctival avoids a skin scar; its characteristic risk is entropion.',
    detailed: 'Cutaneous (subciliary) approaches risk ectropion. In a child, an absorbable or thin implant, or release of the entrapped muscle without a large implant, is used (materials in the deck: cartilage, bone, PDS, titanium). Pearl: confirm free forced duction at the end.',
    concepts: ['case-blowout', 'lid-approaches'],
},
{
    id: 'q27', type: 'mcq', section: 'Cases',
    stem: 'A 35-year-old was struck in the nasal root by a steering wheel. He has a flattened nasal dorsum, clear rhinorrhea, and an intercanthal distance of 44 mm, with a normal interpupillary distance. What is abnormal and what does it suggest?',
    options: [
        { id: 'a', text: 'Telecanthus (ICD above 30 to 35 mm): medial canthal tendon displacement or avulsion, with CSF leak risk' },
        { id: 'b', text: 'Hypertelorism: congenital' },
        { id: 'c', text: 'Normal findings' },
        { id: 'd', text: 'Enophthalmos from a floor fracture' },
    ],
    correct: 'a',
    brief: 'An ICD of 44 mm is telecanthus; with rhinorrhea and a flat dorsum it indicates NOE injury.',
    detailed: 'Normal ICD is 30 to 35 mm, about half the IPD (about 60 mm) and about the alar base width. Clear rhinorrhea raises concern for CSF leak. Pearl: test the tendon (pinch test) and obtain 3D CT reconstructions.',
    concepts: ['case-noe', 'telecanthus', 'noe-anatomy'],
},
{
    id: 'q28', type: 'mcq', section: 'Cases',
    stem: '(Same patient.) CT shows comminution of the central fragment and the tendon not attached to any identifiable bone at surgery. What type and what repair?',
    options: [
        { id: 'a', text: 'Type III; identify the tendon and perform transnasal canthal suspension, with bone graft and dorsal support as needed'  },
        { id: 'b', text: 'Closed reduction with packing'  },
        { id: 'c', text: 'Type I; miniplate the fragment'  },
        { id: 'd', text: 'Type II; transnasal wiring of the fragment'  },
    ],
    correct: 'a',
    brief: 'Detached tendon on comminuted bone: type III, canthopexy by transnasal suspension.',
    detailed: 'The coronal approach gives wide exposure. Type II and III are hard to tell apart on CT, which is why the intraoperative finding decides. Plate or graft the dorsum if support is poor; manage the CSF leak with the neurosurgical team. Pearl: the wire must pass posterior and superior to the lacrimal fossa to restore the vector.',
    concepts: ['case-noe', 'noe-types', 'noe-repair'],
    skoto: [
        'Trauma/Type III nasoorbitoethmoidal fractures require transnasal canthopexy directed posterior and superior to the lacrimal crest',
        'FPRS/Naso-orbito-ethmoid NOE fractures staged by Markowitz and Manson require medial canthal tendon fixation',
    ],
},
{
    id: 'q29', type: 'mcq', section: 'Cases',
    stem: 'A 40-year-old falls from a ladder and strikes the lateral brow. He has no light perception in the right eye, a fixed dilated pupil, ptosis, and no eye movement; forehead numbness is present. Which diagnosis and urgency?',
    options: [
        { id: 'a', text: 'Cavernous sinus syndrome: elective MRI'  },
        { id: 'b', text: 'Isolated CN III palsy; observation'  },
        { id: 'c', text: 'Orbital apex syndrome with traumatic optic neuropathy: emergent evaluation by ophthalmology and imaging, with decompression decisions'  },
        { id: 'd', text: 'White-eyed blowout; urgent in 1 week'  },
    ],
    correct: 'c',
    brief: 'Visual loss plus ophthalmoplegia and V1 numbness is apex syndrome; vision loss makes it emergent.',
    detailed: 'CN II, III, IV, VI, and V1 are involved. The Baker deck lists visual loss from direct or indirect optic nerve trauma among the emergent indications. Pearl: a normal CT does not exclude traumatic optic neuropathy; document the afferent defect before any treatment.',
    concepts: ['case-apex', 'apex-syndrome', 'orbital-emergencies'],
    skoto: ['FPRS/Orbital apex syndrome and superior orbital fissure syndrome manifest with ophthalmoplegia and vision loss'],
},
{
    id: 'q30', type: 'mcq', section: 'Cases',
    stem: '(Same patient, hypothetical variant.) Vision is normal but he has ophthalmoplegia, ptosis, and forehead numbness. What changes?',
    options: [
        { id: 'a', text: 'Tolosa-Hunt syndrome by definition'  },
        { id: 'b', text: 'This is a superior orbital fissure (Rochon-Duvigneaud) pattern: III, IV, VI, and V1 without CN II'  },
        { id: 'c', text: 'Cavernous sinus syndrome because of forehead numbness'  },
        { id: 'd', text: 'Orbital apex syndrome unchanged'  },
    ],
    correct: 'b',
    brief: 'Same nerves minus the optic nerve: superior orbital fissure syndrome.',
    detailed: 'Cavernous sinus involvement would add V2 numbness or sympathetic signs. Tolosa-Hunt needs a painful granulomatous process and exclusion of trauma. Pearl: the optic nerve status separates apex from fissure syndromes at the bedside.',
    concepts: ['case-apex', 'sof-syndrome'],
    skoto: [
        'Otology/Cranial nerve polyneuropathies of the skull base are localized by specific anatomical foramen involvement',
        'FPRS/Orbital apex syndrome and superior orbital fissure syndrome manifest with ophthalmoplegia and vision loss',
    ],
},
{
    id: 'q36', type: 'mcq', section: 'Cases',
    stem: 'A 45-year-old was struck in the right orbit 10 days ago. Swelling has settled. Hertel exophthalmometry shows 3 mm of enophthalmos compared with the left, and he has diplopia on down-gaze. CT shows a posteromedial floor and medial wall defect of about 2.5 cm² with the inferior rectus sitting within it but moving normally on forced duction. What is the best interpretation?',
    options: [
        { id: 'a', text: 'Observe: diplopia on down-gaze alone is not an indication'  },
        { id: 'b', text: 'Emergent release, as for a trapdoor fracture'  },
        { id: 'c', text: 'Urgent lateral canthotomy for retrobulbar hematoma'  },
        { id: 'd', text: 'Reconstruction is indicated: a defect of 2 cm² or more, enophthalmos above 2 mm, and about 3 to 4 mL of expansion to correct'  },
    ],
    correct: 'd',
    brief: 'A large posteromedial defect with early enophthalmos above 2 mm predicts more, and the volume must be restored.',
    detailed: 'Three millimeters at 0.8 to 1.0 mm per mL implies roughly 3 to 3.75 mL of added volume (q32). A defect over 50% of the floor or 2 cm², persistent diplopia in down-gaze, and enophthalmos above 2 mm each independently support repair (q8). Forced duction that moves freely argues against entrapment, so this is non-urgent repair rather than a release. Pearl: the timing is days to two weeks, after edema resolves enough to measure enophthalmos honestly.',
    concepts: ['case-floor', 'enophthalmos', 'surgical-indications'],
    skoto: ['FPRS/Orbital floor blowout fractures with muscle entrapment or significant enophthalmos mandate reconstruction'],
},
{
    id: 'q37', type: 'mcq', section: 'Cases',
    stem: '(Same patient.) At surgery through a transconjunctival approach, which implant placement and risk apply?',
    options: [
        { id: 'a', text: 'Seat the implant on the posterior ledge and cover the medial defect; risk of entropion'  },
        { id: 'b', text: 'Place the implant only along the anterior floor; risk of ectropion'  },
        { id: 'c', text: 'Leave the medial wall unrepaired; the floor implant restores the volume'  },
        { id: 'd', text: 'Insert a thick block into the maxillary sinus to support the globe'  },
    ],
    correct: 'a',
    brief: '[[vet|Rest the back of the implant on the posterior ledge, and rebuild the medial wall too]], so the volume is restored; the transconjunctival risk is entropion.',
    detailed: '[[vet|An implant that stops short of the posterior ledge leaves the volume at the back uncorrected, so enophthalmos persists. The ledge (palatine bone) is not the inferomedial strut, which is the edge between floor and medial wall.]] The same defect that includes the medial wall needs medial wall coverage, because the volume expansion comes from both. Subciliary approaches risk ectropion instead (q13). Pearl: intraoperative imaging or a forced duction test after placement confirms position and free motion (Baker deck).',
    concepts: ['case-floor', 'orbital-floor-anatomy', 'lid-approaches'],
},

{
    id: 'q50', type: 'mcq', section: 'Cases',
    stem: 'Six weeks after floor repair a patient still has 3 mm of enophthalmos. Sagittal CT shows the back of the implant below the palatine ledge, touching the back wall of the sinus. What explains the result?',
    options: [
        { id: 'a', text: 'The implant is too far medial and presses on the medial rectus'  },
        { id: 'b', text: 'The implant is in place and the orbital fat has died'  },
        { id: 'c', text: 'The implant passes under the ledge, so the orbit is still too large'  },
        { id: 'd', text: 'The infraorbital nerve is caught under the implant'  },
    ],
    correct: 'c',
    brief: 'The implant was never on the ledge. It slopes into the sinus, so the volume was not restored.',
    detailed: 'The floor normally rises toward the back, and the implant has to rise with it and rest on the ledge [Blessing 2021]. An implant that stops short of the ledge gives the same clinical result. Loss of fat can add to enophthalmos, but here the position explains it.\n\nPearl: read the postoperative sagittal CT for one point first: is the back edge on the ledge?',
    explanationImage: 'images/quiz/orbital-floor/implant-low.svg',
    explanationImageAlt: 'Side view of the right orbit: the implant slopes down into the maxillary sinus below the posterior ledge and touches the back wall of the sinus (schematic)',
    concepts: ['case-floor', 'repair-complications', 'floor-ledge'],
},
];

window.__MCQ_MODULE = { meta, DOMAINS, CONCEPTS, ITEMS };
const __mod = { meta, DOMAINS, CONCEPTS, ITEMS };
window.__MCQ_MODULE = __mod;
(window.QUIZ_MODULES = window.QUIZ_MODULES || {})['orbit-noe-trauma'] = __mod;
})();
