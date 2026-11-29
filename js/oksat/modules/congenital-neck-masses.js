// ─────────────────────────────────────────────────────────────────────
// MODULE · Congenital Neck Masses
// Self-Assessment · Pediatric Otolaryngology
// Sources: Quintanilla-Dieck & Penn (Clin Perinatol 2018; Q), Cummings
// Pediatric Otolaryngology 2021 Ch 23-26 (P23-P26), KJ Lee 11e Ch 35/47/54
// (KJ), Cummings Review of Otolaryngology 2017 Ch 6/12 (CR6, CR12),
// PubMed primary/guideline checks (PM-9386676, PM-30584062), owner vault
// notes (V-*, unvetted), and Pediatric OR Day Study Guide (ORD, moved
// Level II set in Step B).
// Figures: third-party textbook figures in images/oksat/congenital-neck-masses/
// used for education (owner decides; see ATTRIBUTION.md), plus four
// original SVG schematics.
// Discrepancy policy: highest-ranked source is keyed; conflicts and
// vault-only operative details are noted under Discrepancy: or Caveat:.
// Schema: { meta, DOMAINS, CONCEPTS, ITEMS }
// ─────────────────────────────────────────────────────────────────────

const meta = {
  id: 'congenital-neck-masses',
  draft: true,
  title: 'Congenital\nNeck Masses',
  subtitle:
    'Pharyngeal arch embryology, midline and lateral pediatric neck masses, branchial cleft and pouch anomalies, vascular and lymphatic malformations, inflammatory and nodal workup, and four integrating clinical cases.',
  kicker: 'Self-Assessment · Pediatric Otolaryngology',
  sources: [
    'Quintanilla-Dieck L, Penn EB. Congenital neck masses. Clin Perinatol 2018;45:769-785 [Q]',
    'Cummings Pediatric Otolaryngology (2021), Ch. 23 (Congenital and Inflammatory Neck Masses), Ch. 24 (Salivary), Ch. 25 (Vascular Anomalies), Ch. 26 (Neoplasms) [P23, P24, P25, P26]',
    'KJ Lee, Essential Otolaryngology 11e, Ch. 35, 47, 54 [KJ]',
    'Cummings Review of Otolaryngology (2017), Ch. 6 and Ch. 12 [CR6, CR12]',
    'Orlow SJ, Isakoff MS, Blei F. Increased risk of symptomatic hemangiomas of the airway in association with cutaneous hemangiomas in a "beard" distribution. J Pediatr 1997;131:643-646 (PMID 9386676) [PM-9386676]',
    'Krowchuk DP et al. Clinical Practice Guideline for the Management of Infantile Hemangiomas. Pediatrics 2019;143(1):e20183475 (PMID 30584062) [PM-30584062]',
    'Owner sk.oto vault notes (Branchial cleft cysts, Thyroglossal duct cysts, TGDC Q&A, Sistrunk, NTM, SMG excision; unvetted) [V-*]',
    'Pediatric Otolaryngology OR Day Study Guide (Level II neck node excision set, moved from ta-tubes) [ORD]',
  ],
};

const DOMAINS = {
  approach:  { label: 'Embryology & Approach', color: '#8B6F47', hex: 'rgba(139,111,71,0.13)' },
  midline:   { label: 'Midline Masses',        color: '#2C5454', hex: 'rgba(44,84,84,0.14)' },
  branchial: { label: 'Branchial Anomalies',   color: '#4E6B4A', hex: 'rgba(78,107,74,0.14)' },
  vascular:  { label: 'Vascular & Lymphatic',  color: '#6E4A6B', hex: 'rgba(110,74,107,0.14)' },
  other:     { label: 'Other Masses & Nodes',  color: '#7C7A3A', hex: 'rgba(124,122,58,0.14)' },
  cases:     { label: 'Synthesis Cases',       color: '#8B4513', hex: 'rgba(139,69,19,0.14)' },
};

const CONCEPTS = {
  // approach
  'arch-derivatives':               { label: 'Arch & Pouch Derivatives',    domain: 'approach' },
  'midline-vs-lateral':             { label: 'Midline vs Lateral Approach', domain: 'approach' },
  'imaging-choice':                 { label: 'Imaging & Biopsy Selection',  domain: 'approach' },
  'prenatal-exit':                  { label: 'Prenatal Diagnosis & EXIT',   domain: 'approach' },
  // midline
  'tgdc-dx':                        { label: 'Thyroglossal Duct Cyst',      domain: 'midline' },
  'ectopic-thyroid':                { label: 'Ectopic Thyroid',             domain: 'midline' },
  'sistrunk':                       { label: 'Sistrunk Procedure',          domain: 'midline' },
  'dermoid-teratoma':               { label: 'Dermoid & Teratoma',          domain: 'midline' },
  // branchial
  'branchial-overview':             { label: 'Branchial Overview & BOR',    domain: 'branchial' },
  'first-cleft':                    { label: 'First Branchial Cleft',       domain: 'branchial' },
  'second-cleft':                   { label: 'Second Branchial Cleft',      domain: 'branchial' },
  'third-fourth-pouch':             { label: 'Third & Fourth Pouch',        domain: 'branchial' },
  // vascular
  'lymphatic-malformation':         { label: 'Lymphatic Malformation',      domain: 'vascular' },
  'lm-treatment':                   { label: 'LM Treatment & Sirolimus',    domain: 'vascular' },
  'venous-malformation':            { label: 'Venous Malformation',         domain: 'vascular' },
  'infantile-hemangioma':           { label: 'Infantile Hemangioma',        domain: 'vascular' },
  // other
  'thymic-bronchogenic-ranula':     { label: 'Thymic, Bronchogenic & Ranula', domain: 'other' },
  'fibromatosis-colli':             { label: 'Fibromatosis Colli',          domain: 'other' },
  'ntm-lymphadenitis':              { label: 'NTM & Infectious Nodes',      domain: 'other' },
  'level-ii-anatomy':               { label: 'Level II Nodal Anatomy',      domain: 'other' },
  'node-workup':                    { label: 'Node Workup',                 domain: 'other' },
  'node-excision':                  { label: 'Node Excision & Safety',      domain: 'other' },
  // cases
  'case-recurrent-left-neck-abscess': { label: 'Case: Left Thyroid Abscess',  domain: 'cases' },
  'case-midline-mass-thyroid':        { label: 'Case: Midline Mass & Thyroid', domain: 'cases' },
  'case-prenatal-neck-mass':          { label: 'Case: Prenatal Neck Mass',    domain: 'cases' },
  'case-violaceous-node':             { label: 'Case: Violaceous Node',       domain: 'cases' },
};

const ITEMS = [

  // ════════════════ EMBRYOLOGY & APPROACH ════════════════

  {
    id: 'q1',
    section: 'Embryology & Approach',
    type: 'mcq',
    stem: 'A child presents with a lateral neck draining tract arising from the branchial apparatus. Which embryologic rule predicts the anatomical course of any branchial tract relative to pharyngeal arch derivatives?',
    options: [
      { id: 'a', text: 'Superficial to derivatives of its own arch and deep to derivatives of the next arch' },
      { id: 'b', text: 'Deep to derivatives of both its own arch and the next arch' },
      { id: 'c', text: 'Deep to derivatives of its own arch and superficial to derivatives of the next arch' },
      { id: 'd', text: 'Superficial to derivatives of both its own arch and the next arch' },
    ],
    correct: 'c',
    brief: 'A branchial cyst, sinus, or fistula courses deep to derivatives of its own pharyngeal arch and superficial to derivatives of the subsequent arch.',
    detailed:
      'Pharyngeal arches appear at 4 to 5 weeks of gestation; external branchial clefts are lined by ectoderm and internal pharyngeal pouches by endoderm [P23 Ch 23, KJ Ch 47]. Only the first pharyngeal cleft normally persists in adults, forming the external auditory canal and outer layer of the tympanic membrane, while the fifth arch degenerates [P23 Ch 23, KJ Ch 47]. Applying the tract rule in the lateral neck predicts every branchial pathway: a second-arch tract runs deep to second-arch muscles (platysma, stylohyoid, posterior digastric) and superficial to third-arch structures (internal carotid artery and CN IX) [KJ Ch 47].\nPearl: Deep to its own arch, superficial to the next — this single rule predicts every branchial tract path in the lateral neck.',
    explanationImage: 'images/oksat/congenital-neck-masses/branchial-tracts.svg',
    explanationImageAlt:
      'Schematic left lateral view of the neck with anterior to the left, illustrating four color-coded branchial tracts (first cleft through parotid to EAC; second cleft between ECA and ICA over CN IX and XII to tonsillar fossa; third pouch posterior to ICA over CN XII and under CN IX above SLN to piriform sinus; fourth pouch below SLN with dotted theoretical aortic arch loop) and the printed rule that a tract runs deep to its own arch and superficial to the next.',
    concepts: ['arch-derivatives'],
    skoto: ['Pediatrics/Each branchial arch packages one nerve, one artery, one cartilage bar, and one muscle group'],
  },
  {
    id: 'q2',
    section: 'Embryology & Approach',
    type: 'mcq',
    stem: 'Which set of structures derives from the second pharyngeal arch (Reichert cartilage) rather than the third pharyngeal arch?',
    options: [
      { id: 'a', text: 'CN VII, lesser cornu and superior hyoid body, styloid process, stylohyoid ligament, and stapes suprastructure' },
      { id: 'b', text: 'CN IX, greater cornu and inferior hyoid body, stylopharyngeus muscle, and internal carotid artery' },
      { id: 'c', text: 'CN V3, mandible, head of the malleus, body and short process of the incus, and muscles of mastication' },
      { id: 'd', text: 'Superior laryngeal nerve, thyroid and cuneiform cartilages, cricothyroid muscle, and aortic arch' },
    ],
    correct: 'a',
    brief: 'The second arch (Reichert cartilage, CN VII) forms the superior hyoid body, lesser cornu, styloid process, stylohyoid ligament, manubrium, incus long process, and stapes suprastructure.',
    detailed:
      'The hyoid bone and ossicles each assemble across adjacent arches [P23 Ch 23, KJ Ch 47]. Arch 1 (Meckel cartilage, CN V2/V3) forms the mandible, muscles of mastication, malleus head, incus body and short process, and tensor tympani tendon. Arch 2 (Reichert cartilage, CN VII) forms the manubrium of the malleus, long process of the incus, stapes suprastructure (the footplate is otic capsule), stapedius tendon, styloid process, stylohyoid ligament, lesser cornu, and superior hyoid body. Arch 3 (CN IX) forms the greater cornu, inferior hyoid body, stylopharyngeus muscle, and internal and common carotid arteries [P23 Ch 23, KJ Ch 47]. Option d lists fourth-arch derivatives [P23 Ch 23].\nPearl: Arch 2 = CN VII + superior hyoid/lesser cornu + styloid; Arch 3 = CN IX + inferior hyoid/greater cornu + stylopharyngeus + ICA/CCA; stapes footplate is otic capsule.',
    concepts: ['arch-derivatives'],
    skoto: ['Pediatrics/Each branchial arch packages one nerve, one artery, one cartilage bar, and one muscle group'],
  },
  {
    id: 'q3',
    section: 'Embryology & Approach',
    type: 'recall',
    stem: 'List the adult derivatives of pharyngeal pouches 1 through 4, and state the fate of the 5th pharyngeal arch.',
    answer:
      '• Pouch 1: tubotympanic recess (middle ear, eustachian tube, inner layer of the tympanic membrane)\n• Pouch 2: epithelial lining of the tonsillar fossa and palatine tonsil\n• Pouch 3: inferior parathyroid glands (superior portion) and thymus (inferior portion)\n• Pouch 4: superior parathyroid glands; neural crest cells in the ultimobranchial body form calcitonin-secreting parafollicular C cells\n• Arch 5: degenerates during embryogenesis',
    brief: 'Pouch 1 forms the middle ear/eustachian tube, pouch 2 the tonsillar fossa, pouch 3 the inferior parathyroids and thymus, pouch 4 the superior parathyroids and C-cell ultimobranchial body, and arch 5 degenerates.',
    detailed:
      'Pharyngeal pouches are endodermal foregut outpouchings [P23 Ch 23]. Pouch 3 migrates further inferiorly with the thymus, carrying the inferior parathyroids past the superior parathyroids of pouch 4 [P23 Ch 23]. For the lower arches: arch 4 forms the thyroid and cuneiform cartilages, cricothyroid and pharyngeal constrictor muscles (superior laryngeal nerve), and the aortic arch or right subclavian artery, while arch 6 forms the cricoid, arytenoid, and corniculate cartilages, intrinsic laryngeal muscles (recurrent laryngeal nerve), ductus arteriosus, and pulmonary artery roots [P23 Ch 23, KJ Ch 47].\nPearl: Pouch 3 descends further with the thymus (inferior parathyroids) past Pouch 4 (superior parathyroids); Arch 4 = SLN/thyroid cartilage and Arch 6 = RLN/cricoid.',
    explanationImage: 'images/oksat/congenital-neck-masses/arches-pouches-floor.png',
    explanationImageAlt:
      'Coronal embryologic line drawing of the developing pharyngeal floor showing four paired pharyngeal arches lined externally by blue ectodermal epithelium and internally by pink endodermal epithelium, with red artery, yellow nerve, and gray cartilage cross-sections inside each arch and the midline laryngeal opening inferiorly; labels on the right margin are partially clipped.',
    concepts: ['arch-derivatives'],
    skoto: [
      'Pediatrics/Each branchial arch packages one nerve, one artery, one cartilage bar, and one muscle group',
      'Head_and_Neck/Superior and inferior parathyroid glands maintain constant anatomical relationships to the RLN and ITA',
    ],
  },
  {
    id: 'q4',
    section: 'Embryology & Approach',
    type: 'mcq',
    stem: 'In a child with a congenital neck mass, which pairing correctly matches neck location with its differential diagnosis?',
    options: [
      { id: 'a', text: 'Midline: branchial anomalies and lymphatic malformations; Lateral: TGDC, dermoid, and cervical cleft' },
      { id: 'b', text: 'Midline: TGDC, ranula, and thyroid nodules; Lateral: dermoid, cervical cleft, and teratoma' },
      { id: 'c', text: 'Midline: branchial anomalies, dermoid, and thyroid nodules; Lateral: TGDC, cleft, and teratoma' },
      { id: 'd', text: 'Midline: TGDC, dermoid/epidermoid, cleft, teratoma; Lateral: branchial, lymphatic/vascular, thyroid' },
    ],
    correct: 'd',
    brief: 'Midline masses point to TGDC, dermoid/epidermoid, cervical cleft, or teratoma; lateral masses point to branchial anomalies, lymphatic/vascular malformations, or thyroid nodules.',
    detailed:
      'Congenital head and neck masses are present at birth by definition, though many are diagnosed later in childhood; only 5% of all pediatric neoplasms occur in the head and neck [Q p1]. Location immediately narrows the differential: midline lesions include thyroglossal duct cysts (two-thirds diagnosed before age 30, over 50% clinically apparent before age 10), dermoid or epidermoid cysts, cervical clefts, and teratomas [Q p1, Q p4]. Lateral lesions favor branchial cleft anomalies (second arch accounts for 90% to 95% of cervical branchial cysts), lymphatic or vascular malformations, and thyroid nodules [Q p1, Q p5].\nCaveat: Q p4 ranks TGDC as the most common congenital pediatric neck mass overall (followed by branchial, then dermoid), whereas P23 Ch 23 lists branchial cleft cysts, TGDCs, and dermoid cysts as the most common without ranking them; this item is keyed to Q.\nPearl: Midline narrows to TGDC, dermoid, cervical cleft, and teratoma (TGDC first overall); lateral narrows to branchial (second arch 90-95%), lymphatic/vascular, and thyroid lesions.',
    explanationImage: 'images/oksat/congenital-neck-masses/neck-mass-map.svg',
    explanationImageAlt:
      'Schematic front and left lateral neck outlines with numbered markers 1 through 13 mapping midline lesions (dermoid, TGDC, midline cervical cleft, teratoma) and lateral lesions (third/fourth pouch sinus, preauricular pit, first and second branchial clefts, plunging ranula, NTM node, fibromatosis colli, posterior triangle lymphatic malformation, thymic cyst) alongside a right-hand key.',
    concepts: ['midline-vs-lateral'],
    skoto: [
      'Pediatrics/Thyroglossal duct cyst tract tracks from the foramen cecum through the hyoid bone to the anterior neck',
      'Pediatrics/Second branchial cleft anomalies represent the most common branchial anomaly situated anterior to the sternocleidomastoid',
    ],
  },
  {
    id: 'q5',
    section: 'Embryology & Approach',
    type: 'recall',
    stem: 'Define the difference between a branchial cyst, a branchial sinus, and a branchial fistula by surface communication.',
    answer:
      '• Cyst: no communication with a body surface (0 openings)\n• Sinus: communicates with one body surface — either skin or pharynx (1 opening)\n• Fistula: communicates with two body surfaces — both skin and pharynx (2 openings)',
    brief: 'Count the surface openings: a cyst has none, a sinus opens to one surface (skin or pharynx), and a fistula connects both skin and pharynx.',
    detailed:
      'Precise terminology guides preoperative planning and counseling for congenital branchial anomalies [P23 Ch 23]. A cyst is an epithelial-lined closed cavity with no external or internal opening; a sinus is a blind-ending tract opening to either the skin or the pharyngeal mucosa; a fistula is a complete tract connecting both surfaces. Identifying an internal pharyngeal opening (such as the tonsillar fossa or piriform sinus) determines whether endoscopic inspection or stepladder dissection is needed [P23 Ch 23].\nPearl: Count the openings — 0 is a cyst, 1 is a sinus, and 2 is a fistula.',
    concepts: ['midline-vs-lateral'],
    skoto: ['Pediatrics/Second branchial cleft anomalies represent the most common branchial anomaly situated anterior to the sternocleidomastoid'],
  },
  {
    id: 'q6',
    section: 'Embryology & Approach',
    type: 'mcq',
    stem: 'A healthy 4-year-old presents for initial evaluation of an uncomplicated pediatric neck mass. Which imaging and laboratory approach is preferred first-line?',
    options: [
      { id: 'a', text: 'Neck ultrasound with sedation plus a routine comprehensive laboratory panel' },
      { id: 'b', text: 'Neck ultrasound (with Doppler as needed) without routine comprehensive laboratory panels' },
      { id: 'c', text: 'Contrast-enhanced neck CT first-line because ultrasound cannot evaluate vascular flow' },
      { id: 'd', text: 'Noncontrast neck MRI without sedation plus a routine comprehensive laboratory panel' },
    ],
    correct: 'b',
    brief: 'Ultrasound is the preferred initial study for most pediatric neck masses because it is low cost, radiation-free, needs no sedation, and uses Doppler for vascular flow; skip routine comprehensive lab panels.',
    detailed:
      'Ultrasonography and MRI are preferred over CT in children to avoid ionizing radiation [Q p2]. Ultrasound is the best initial modality for most superficial pediatric neck masses because it is inexpensive, avoids radiation, requires no sedation, and uses Doppler spectral waveforms to distinguish vascular anomalies [P23 Ch 23, Q p3]. However, ultrasound is inadequate for masses involving the pharynx, deep neck or parapharyngeal spaces, or bony and calcified structures [P23 Ch 23]. Routine comprehensive laboratory panels are not recommended because they rarely contribute to diagnosis in isolation [P23 Ch 23].\nPearl: Start with ultrasound (cheap, no radiation, no sedation, Doppler-capable), escalate to cross-sectional imaging for deep/pharyngeal/bony questions, and skip shotgun lab panels.',
    concepts: ['imaging-choice'],
    skoto: [],
  },
  {
    id: 'q7',
    section: 'Embryology & Approach',
    type: 'mcq',
    stem: 'A 10-year-old has a deep parapharyngeal neck mass with lymphoma on the differential. Which combination correctly pairs cross-sectional imaging tradeoffs with the required biopsy approach?',
    options: [
      { id: 'a', text: 'MRI for soft-tissue/vascular detail; CT for bone or abscess; fresh unfixed core/open biopsy for lymphoma' },
      { id: 'b', text: 'CT for soft-tissue/vascular detail; MRI for bone or abscess; formalin-fixed FNA biopsy for lymphoma' },
      { id: 'c', text: 'MRI for bony erosion and urgent abscesses; CT for soft tissue; formalin-fixed FNA biopsy for lymphoma' },
      { id: 'd', text: 'Both MRI and CT for ionizing radiation screening; formalin-fixed FNA before any cross-sectional imaging' },
    ],
    correct: 'a',
    brief: 'MRI excels at soft-tissue and vascular detail without radiation, CT excels at rapid bone/calcification/abscess imaging, and suspected lymphoma requires fresh unfixed core or excisional biopsy rather than FNA.',
    detailed:
      'When a mass exceeds ultrasound limits, MRI provides superior soft-tissue, architectural, and vascular detail without ionizing radiation, though younger children often require sedation [P23 Ch 23, Q p2]. CT provides rapid cross-sectional imaging optimal for bony erosion, calcified lesions, and deep neck abscesses, at the cost of ionizing radiation [P23 Ch 23]. For tissue diagnosis, FNA is useful for thyroid nodules and noncalcified solid masses but is inadequate for lymphoma because architecture is lost; core needle biopsy (multiple passes checked for viable tissue) or operative biopsy is required, and tissue must be sent fresh and unfixed so the pathologist can divide it across diagnostic assays [P23 Ch 23, P26 Ch 26].\nPearl: MRI = soft tissue and vascular detail (radiation-free, may need sedation); CT = fast bone, calcification, or abscess; suspected lymphoma = fresh unfixed core or excisional biopsy, never FNA alone.',
    concepts: ['imaging-choice', 'node-workup'],
    skoto: [
      'Head_and_Neck/Suspected cervical lymphoma requires excisional or core biopsy because cytology cannot assess architecture',
      'Pediatrics/Pediatric head and neck lymphomas present as painless cervical lymphadenopathy staged by Ann Arbor and St Jude systems',
    ],
  },
  {
    id: 'q8',
    section: 'Embryology & Approach',
    type: 'mcq',
    stem: 'Prenatal ultrasound reveals a giant fetal neck mass with polyhydramnios. Which mechanism, next imaging study, and delivery strategy apply?',
    options: [
      { id: 'a', text: 'Renal obstruction causes polyhydramnios; fetal CT guides delivery; EXIT clamps cord early to cut bleeding' },
      { id: 'b', text: 'Esophageal compression causes oligohydramnios; repeat US suffices; EXIT matches standard cesarean risk' },
      { id: 'c', text: 'Swallowing compression causes polyhydramnios; fetal MRI guides delivery; EXIT keeps placental support' },
      { id: 'd', text: 'Swallowing compression causes polyhydramnios; fetal MRI guides delivery; EXIT delivers baby before airway' },
    ],
    correct: 'c',
    brief: 'Giant fetal neck masses compress the tracheoesophageal complex (impairing swallowing and causing polyhydramnios); fetal MRI guides EXIT delivery on placental bypass, which carries higher maternal blood loss and wound risk.',
    detailed:
      'Large fetal neck masses compressing the tracheoesophageal complex impair fetal swallowing, leading to polyhydramnios, airway obstruction, and preterm labor [Q p2]. After initial detection on prenatal ultrasound, fetal MRI delineates specific anatomic relationships for delivery planning [Q p2]. The EXIT procedure buys time at delivery for airway management and neonatal resuscitation while the infant remains on placental oxygen support, at the cost of higher maternal blood loss and increased postoperative wound complications compared with standard cesarean delivery [Q p2]. In a retrospective series of 31 giant prenatally diagnosed neck masses, EXIT was performed successfully in 58% (18 of 31), mostly for lymphatic malformations and teratomas [Q p2].\nPearl: Giant fetal neck mass + polyhydramnios (impaired swallowing) -> fetal MRI -> EXIT on placental bypass (weigh higher maternal blood loss and wound risk); think lymphatic malformation and teratoma.',
    concepts: ['prenatal-exit'],
    skoto: ['Pediatrics/Lymphatic malformations are slow-flow vascular anomalies classified into macrocystic and microcystic lesions'],
  },

  // ════════════════ MIDLINE MASSES ════════════════

  {
    id: 'q9',
    section: 'Midline Masses',
    type: 'mcq',
    stem: 'A 7-year-old presents with a painless midline anterior neck mass near the hyoid that elevates on both swallowing and tongue protrusion. Which embryologic path explains this physical exam sign?',
    options: [
      { id: 'a', text: 'Descent from the second pharyngeal pouch along the anterior sternocleidomastoid border', skoto: 'Pediatrics/Second branchial cleft anomalies represent the most common branchial anomaly situated anterior to the sternocleidomastoid' },
      { id: 'b', text: 'Persistence of a piriform sinus tract tethering the mass to the cricoid cartilage', skoto: 'Pediatrics/Third and fourth branchial pouch anomalies present as recurrent left thyroid bed abscesses and piriform sinus fistulas' },
      { id: 'c', text: 'Persistence of the thymopharyngeal duct descending along the carotid sheath' },
      { id: 'd', text: 'Residual epithelium along the thyroid descent tract from the foramen cecum tethered to the hyoid bone' },
    ],
    correct: 'd',
    brief: 'Elevation with tongue protrusion is pathognomonic for a thyroglossal duct cyst because the residual tract tethers the cyst to the foramen cecum via the hyoid bone.',
    detailed:
      'Failure of the thyroglossal duct to obliterate leaves epithelial rests along the thyroid descent path from the foramen cecum at the tongue base, around or through the hyoid bone, down to the thyroid isthmus (where the distal remnant forms the pyramidal lobe) [Q p4, P23 Ch 23, V-Thyroglossal duct cyst - QA]. Most thyroglossal duct cysts (66%) sit adjacent to the hyoid bone and are best seen with neck extension [Q p4]. Because the tract is tethered to the tongue base, the cyst elevates with both swallowing and tongue protrusion, whereas thyroid nodules elevate only with swallowing [Q p4, V-Thyroglossal duct cyst - QA].\nCaveat: Sources differ on the exact gestational week of thyroid origin (Q p2 states week 3, P23 Ch 23 states week 5, and KJ states weeks 3-4); never test a single week — focus on origin at the foramen cecum and path relative to the hyoid.\nPearl: Midline mass rising on tongue protrusion = tethered to the foramen cecum via the hyoid (66% adjacent to hyoid; pyramidal lobe is the distal remnant); thyroid nodules rise only on swallowing.',
    explanationImage: 'images/oksat/congenital-neck-masses/tongue-development.png',
    explanationImageAlt:
      'Two-panel embryologic line drawing (A and B) of tongue development from the pharyngeal arches, showing the lateral lingual swellings, tuberculum impar, copula (hypobranchial eminence), epiglottal swelling, laryngeal orifice, terminal sulcus, and the midline foramen cecum at the junction of the body and root of the tongue.',
    concepts: ['tgdc-dx'],
    skoto: ['Pediatrics/Thyroglossal duct cyst tract tracks from the foramen cecum through the hyoid bone to the anterior neck'],
  },
  {
    id: 'q10',
    section: 'Midline Masses',
    type: 'mcq',
    stem: 'What is the best preoperative imaging study for a child with a suspected midline thyroglossal duct cyst, and when are routine preoperative thyroid function tests or nuclear scans needed?',
    options: [
      { id: 'a', text: 'Neck ultrasound for cyst, hyoid, and normal thyroid; skip routine TFTs or nuclear scans if thyroid is normal' },
      { id: 'b', text: 'Contrast neck CT for cyst and hyoid; routine Tc-99m scan and TSH remain mandatory even with a normal thyroid' },
      { id: 'c', text: 'Neck MRI first-line for cyst walls; uncomplicated cysts have thick walls while infected cysts are anechoic' },
      { id: 'd', text: 'Neck ultrasound for cyst and hyoid; routine TFTs and radioiodine uptake remain required for every child' },
    ],
    correct: 'a',
    brief: 'Preoperative neck ultrasound characterizes the cyst, its hyoid relationship, and the presence of a normal orthotopic thyroid, making routine TFTs or nuclear scans unnecessary once a normal gland is confirmed.',
    detailed:
      'Ultrasonography is the best imaging modality for pediatric thyroglossal duct cysts because it delineates the cyst, its relationship to the hyoid bone, and an orthotopic thyroid gland so the patient\'s sole functioning thyroid tissue is not inadvertently removed [Q p4, CR6 p.125, KJ Ch 47]. Uncomplicated TGDCs have thin walls with anechoic or heterogeneous internal septations and possible solid components, whereas infected cysts show thick walls and may be hypoechoic if hemorrhage is present [Q p4]. Preoperative TFTs or nuclear medicine scans are no longer routinely obtained once ultrasound confirms a normal thyroid gland [P23 Ch 23].\nPearl: One preoperative neck ultrasound answers all three questions — cyst character, hyoid proximity, and an orthotopic thyroid — sparing routine TFTs and nuclear scans.',
    explanationImage: 'images/oksat/congenital-neck-masses/tgdc-ultrasound.jpg',
    explanationImageAlt:
      'Grayscale neck ultrasound showing a well-defined anechoic cystic mass with a thin internal septation indicated by a short white arrow and an adjacent deeper echogenic interface indicated by a longer white arrow.',
    concepts: ['tgdc-dx', 'imaging-choice'],
    skoto: ['Pediatrics/Thyroglossal duct cyst tract tracks from the foramen cecum through the hyoid bone to the anterior neck'],
  },
  {
    id: 'q11',
    section: 'Midline Masses',
    type: 'mcq',
    stem: 'After resection of a midline thyroglossal duct cyst in a child with a normal-appearing orthotopic thyroid on ultrasound, pathology unexpectedly shows papillary thyroid carcinoma. What is the incidence of malignancy in TGDCs and the recommended management of the thyroid gland?',
    options: [
      { id: 'a', text: 'Occurs in 15-20% of TGDCs; requires immediate total thyroidectomy and radioiodine ablation in children' },
      { id: 'b', text: 'Never occurs in pediatric patients under 18 years; routine surgical pathology review is unnecessary' },
      { id: 'c', text: 'Occurs in <1% of TGDCs (6.6% thyroid microcarcinoma risk); manage with lifelong thyroid monitoring' },
      { id: 'd', text: 'Occurs in 5% of TGDCs (50% occult thyroid cancer risk); requires prophylactic central neck dissection' },
    ],
    correct: 'c',
    brief: 'Malignancy arises in fewer than 1% of TGDCs (indolent, reported down to age 6) and carries a 6.6% risk of occult thyroid microcarcinoma, managed with lifelong thyroid monitoring rather than routine thyroidectomy.',
    detailed:
      'Differentiated thyroid carcinoma within a thyroglossal duct cyst is rare (fewer than 1% of cases) and indolent; it is more common in adults but has been reported in children as young as 6 years old [Q p4, P23 Ch 23]. Identifying differentiated thyroid carcinoma in a TGDC carries a 6.6% risk of microcarcinoma in the normal-appearing thyroid gland, which warrants lifelong thyroid monitoring rather than routine total thyroidectomy [P23 Ch 23]. On cross-sectional imaging, a midline cystic mass within the base of the tongue is pathognomonic for a thyroglossal duct cyst [CR12 p.278].\nPearl: TGDC carcinoma is rare (<1%), indolent, and carries a 6.6% occult thyroid microcarcinoma risk — follow the normal-appearing thyroid lifelong rather than performing routine thyroidectomy.',
    explanationImage: 'images/oksat/congenital-neck-masses/thyroid-descent.png',
    explanationImageAlt:
      'Sagittal line drawing of a child profile showing the tongue, foramen cecum, thyroglossal duct descending past the hyoid bone and thyroid cartilage to the pink thyroid gland, with dashed circles marking lingual thyroid and two accessory thyroid sites along the tract.',
    concepts: ['tgdc-dx'],
    skoto: [
      'Pediatrics/Thyroglossal duct cyst tract tracks from the foramen cecum through the hyoid bone to the anterior neck',
      'Head_and_Neck/Papillary thyroid carcinoma spreads via cervical lymphatics to central and lateral neck compartments',
    ],
  },
  {
    id: 'q12',
    section: 'Midline Masses',
    type: 'recall',
    stem: 'For ectopic thyroid tissue, state the female-to-male ratio, incidence, proportion representing the patient\'s only functional thyroid tissue, and the imaging study that confirms whether it is the sole functioning gland.',
    answer:
      '• Female-to-male ratio: 4:1 predominance\n• Incidence: 1:3,000 to 1:10,000 individuals\n• Sole functional thyroid tissue: approximately 75% of cases\n• Confirmatory study: technetium-99m (Tc-99m) sodium thyroid scan',
    brief: 'Ectopic thyroid shows a 4:1 female predominance (1:3,000 to 1:10,000), is the only functional thyroid in ~75% of cases, and is mapped with a Tc-99m sodium thyroid scan.',
    detailed:
      'Confirming a normal orthotopic thyroid gland before excising any suspected thyroglossal duct cyst is mandatory because removing a midline mass that contains the patient\'s sole functioning thyroid tissue causes permanent hypothyroidism [Q p4, V-Thyroglossal duct cyst - QA]. When ultrasound fails to identify a normal orthotopic gland, surgical excision is contraindicated and a Tc-99m sodium thyroid scan determines whether the ectopic mass is the only functioning thyroid tissue [Q p10, V-Sistrunk procedure].\nPearl: Three out of four ectopic thyroids are the patient\'s only thyroid — never excise a midline neck mass until ultrasound confirms an orthotopic gland (or Tc-99m maps function).',
    explanationImage: 'images/oksat/congenital-neck-masses/thyroid-descent.png',
    explanationImageAlt:
      'Sagittal line drawing of a child profile showing the tongue, foramen cecum, thyroglossal duct descending past the hyoid bone and thyroid cartilage to the pink thyroid gland, with dashed circles marking lingual thyroid and two accessory thyroid sites along the tract.',
    concepts: ['ectopic-thyroid'],
    skoto: ['Pediatrics/Thyroglossal duct cyst tract tracks from the foramen cecum through the hyoid bone to the anterior neck'],
  },
  {
    id: 'q13',
    section: 'Midline Masses',
    type: 'mcq',
    stem: 'A 10-year-old girl has a midline ectopic thyroid confirmed on Tc-99m scan to be her only functioning thyroid tissue; she is asymptomatic and euthyroid. Which management plan is appropriate?',
    options: [
      { id: 'a', text: 'Immediate Sistrunk excision followed by lifelong levothyroxine to prevent malignant change', skoto: 'Pediatrics/Sistrunk procedure resects the thyroglossal duct cyst with the central body of the hyoid bone and foramen cecum core' },
      { id: 'b', text: 'Surveillance if asymptomatic; hormone suppression if needed; avoid radioiodine in children' },
      { id: 'c', text: 'Radioactive iodine ablation first-line to shrink the mass while avoiding a cervical scar' },
      { id: 'd', text: 'Simple cystectomy sparing the hyoid bone, with radioiodine ablation for residual tissue' },
    ],
    correct: 'b',
    brief: 'Asymptomatic, euthyroid ectopic thyroid requires surveillance only; thyroid hormone replacement may slowly shrink symptomatic tissue, and both excision of sole thyroid tissue and pediatric radioiodine ablation are avoided.',
    detailed:
      'Surgical excision of a suspected thyroglossal duct cyst is contraindicated when ectopic thyroid tissue within the mass represents the patient\'s only thyroid tissue [V-Sistrunk procedure]. Asymptomatic, euthyroid patients require no treatment beyond surveillance [Q p10]. If mild symptoms arise, thyroid hormone replacement may slowly shrink the mass by suppressing TSH, whereas radioiodine ablation is avoided in children [Q p10].\nPearl: Asymptomatic euthyroid ectopic thyroid = watch; mildly symptomatic = thyroid hormone replacement to suppress and shrink; never excise sole thyroid tissue and avoid radioiodine in children.',
    concepts: ['ectopic-thyroid'],
    skoto: ['Pediatrics/Thyroglossal duct cyst tract tracks from the foramen cecum through the hyoid bone to the anterior neck'],
  },
  {
    id: 'q14',
    section: 'Midline Masses',
    type: 'mcq',
    stem: 'Why does the Sistrunk procedure remove the central hyoid bone en bloc with the thyroglossal duct cyst and a tongue-base core, and by what order of magnitude does this reduce recurrence compared with simple excision?',
    options: [
      { id: 'a', text: 'The duct passes through the hyoid body in ~25% of cases; en bloc central hyoid resection cuts recurrence from ~40-50% down to ~5% (modified Sistrunk omits foramen cecum pharyngotomy)' },
      { id: 'b', text: 'The duct always runs strictly anterior to the hyoid; hyoid resection lowers recurrence from ~10% to ~5% (modified Sistrunk omits hyoid resection)' },
      { id: 'c', text: 'Hyoid resection removes the ectopic thyroid isthmus; it lowers recurrence from ~80% to ~20% (modified Sistrunk removes the entire hyoid including greater cornua)' },
      { id: 'd', text: 'Simple excision and Sistrunk have similar ~5% recurrence unless the cyst was infected; modified Sistrunk adds ipsilateral hemithyroidectomy' },
    ],
    correct: 'a',
    brief: 'Because the thyroglossal duct passes through the hyoid body in ~25% of cases, en bloc Sistrunk resection cuts recurrence by an order of magnitude from ~40-50% (simple excision) to ~5%.',
    detailed:
      'The Sistrunk procedure (1920) removes the cyst, any associated tract, the central one-third to one-half of the hyoid bone body, and a core of suprahyoid tissue extending to the base of the tongue [Q p4, V-Sistrunk procedure]. Because the duct traverses the hyoid body in approximately 25% of cases, omitting hyoid resection leaves microscopic tract behind and drives high recurrence [Q p4, V-Thyroglossal duct cyst - QA]. The modified Sistrunk procedure omits entering the pharynx at the foramen cecum [P23 Ch 23]. Prior infected, draining sinuses also increase postoperative recurrence risk [Q p4].\nDiscrepancy: Reported recurrence rates vary slightly across sources — P23 Ch 23 cites 46% for simple excision vs 5.8% for modified Sistrunk, CR6 p.126 cites ~40% vs ~5%, and V-Sistrunk procedure cites 20-50% vs 2-5%; key the order of magnitude (~40-50% vs ~5%), not a single decimal.\nPearl: Taking the central hyoid (one-third to one-half of the body) plus a tongue-base core cuts recurrence tenfold (~40-50% to ~5%); modified Sistrunk skips foramen cecum pharyngotomy.',
    explanationImage: 'images/oksat/congenital-neck-masses/tgdc-sistrunk.svg',
    explanationImageAlt:
      'Two-panel midsagittal schematic of the tongue, hyoid, larynx, and thyroid: left panel traces the thyroglossal duct from the foramen cecum looping around the hyoid to the pyramidal lobe with possible cyst sites and lingual thyroid; right panel contrasts simple excision (leaving the hyoid loop, ~40-50% recurrence) with Sistrunk en bloc resection (~5% recurrence) and includes a superior hyoid view showing osteotomies medial to the lesser cornua.',
    concepts: ['sistrunk'],
    skoto: [
      'Pediatrics/Sistrunk procedure resects the thyroglossal duct cyst with the central body of the hyoid bone and foramen cecum core',
      'Pediatrics/Thyroglossal duct cyst tract tracks from the foramen cecum through the hyoid bone to the anterior neck',
    ],
  },
  {
    id: 'q15',
    section: 'Midline Masses',
    type: 'mcq',
    stem: 'During hyoid osteotomies and suprahyoid tongue-base dissection in a Sistrunk procedure, which bony landmark defines the lateral safe boundary to protect the hypoglossal nerve?',
    options: [
      { id: 'a', text: 'Medial to the greater cornua of the hyoid bone' },
      { id: 'b', text: 'Lateral to the lesser cornua of the hyoid bone' },
      { id: 'c', text: 'Medial to the styloid process' },
      { id: 'd', text: 'Medial to the lesser cornua of the hyoid bone' },
    ],
    correct: 'd',
    brief: 'Keeping hyoid bone cuts and suprahyoid dissection medial to the lesser cornua keeps the surgeon in the safe zone away from the hypoglossal nerves.',
    detailed:
      'During a Sistrunk procedure, the hypoglossal nerve (CN XII) and lingual artery lie lateral to the midline resection corridor. Keeping hyoid osteotomies and suprahyoid dissection strictly medial to the lesser cornua protects CN XII [V-thyroglossal duct cysts]. Encountering bleeding from the ranine veins superior and lateral to the hyoid warns the surgeon of proximity to CN XII [V-thyroglossal duct cysts]. Because CN XII runs superficial to the hyoglossus muscle while the lingual artery runs deep to it, lateral drift encounters CN XII before the lingual artery [V-Thyroglossal duct cyst - QA].\nCaveat: drawn from the owner\'s operative notes; textbooks give no figure.\nPearl: Medial to the lesser cornua = safe zone; ranine vein bleeding = CN XII warning bell; CN XII sits superficial to hyoglossus while the lingual artery hides deep to it.',
    explanationImage: 'images/oksat/congenital-neck-masses/sistrunk-incision.jpg',
    explanationImageAlt:
      'Intraoperative photograph of a draped anterior neck showing a midline skin punctum surrounded by a drawn horizontal elliptical skin incision line for a Sistrunk procedure.',
    concepts: ['sistrunk'],
    skoto: ['Pediatrics/Sistrunk procedure resects the thyroglossal duct cyst with the central body of the hyoid bone and foramen cecum core'],
  },
  {
    id: 'q16',
    section: 'Midline Masses',
    type: 'recall',
    stem: 'State four technical continuity steps of a Sistrunk procedure that prevent leaving microscopic thyroglossal tract behind.',
    answer:
      '• Keep the cyst, tract, and hyoid bone in continuity — do not dissect the superior aspect of the cyst off the hyoid\n• Leave a cuff of muscle attached to the central 1.0-1.5 cm of the hyoid bone where the tract passes\n• Resect the central one-third to one-half of the hyoid body (keeping cuts medial to the lesser cornua)\n• Excise a core of suprahyoid tissue extending to the base of the tongue',
    brief: 'Maintain en bloc continuity of the cyst, a 1.0-1.5 cm central hyoid muscle cuff, the central one-third to one-half of the hyoid body, and a suprahyoid tongue-base core.',
    detailed:
      'Peeling the superior cyst wall off the hyoid or skeletonizing the central hyoid bare risks transecting microscopic ductal branches that pass through or around the bone [V-thyroglossal duct cysts, V-Sistrunk procedure]. Patients with prior infected, draining thyroglossal duct sinuses already carry an increased risk of postoperative recurrence, making meticulous en bloc continuity even more important [Q p4].\nCaveat: drawn from the owner\'s operative notes; textbooks give no figure.\nPearl: Never peel the cyst off the hyoid — leave a 1.0-1.5 cm central muscle cuff and carry cyst, central hyoid, and tongue-base core out as one block.',
    explanationImage: 'images/oksat/congenital-neck-masses/tgdc-sistrunk.svg',
    explanationImageAlt:
      'Two-panel midsagittal schematic of the tongue, hyoid, larynx, and thyroid: left panel traces the thyroglossal duct from the foramen cecum looping around the hyoid to the pyramidal lobe with possible cyst sites and lingual thyroid; right panel contrasts simple excision (leaving the hyoid loop, ~40-50% recurrence) with Sistrunk en bloc resection (~5% recurrence) and includes a superior hyoid view showing osteotomies medial to the lesser cornua.',
    concepts: ['sistrunk'],
    skoto: ['Pediatrics/Sistrunk procedure resects the thyroglossal duct cyst with the central body of the hyoid bone and foramen cecum core'],
  },
  {
    id: 'q17',
    section: 'Midline Masses',
    type: 'mcq',
    stem: 'A 4-year-old has a midline parahyoid mass yielding sebaceous material rather than thin fluid, with a smooth yellow capsule intraoperatively. How does a dermoid cyst differ from an epidermoid cyst and from a TGDC in surgical management?',
    options: [
      { id: 'a', text: 'Dermoids contain all three germ layers; treat with a formal Sistrunk procedure and hyoid resection', skoto: 'Pediatrics/Sistrunk procedure resects the thyroglossal duct cyst with the central body of the hyoid bone and foramen cecum core' },
      { id: 'b', text: 'Epidermoids have hair and sebaceous glands while dermoids are ectoderm only; marsupialize the wall' },
      { id: 'c', text: 'Dermoids are ectoderm/mesoderm while epidermoids are ectoderm only; treat with intact cystectomy' },
      { id: 'd', text: 'Dermoids are endoderm/mesoderm while epidermoids are ectoderm only; treat with incision and drainage' },
    ],
    correct: 'c',
    brief: 'Dermoid cysts contain ectoderm and mesoderm (hair follicles, sebaceous glands) whereas epidermoids are ectoderm only; treat with intact simple cystectomy (plus any attached periosteum), not a Sistrunk procedure.',
    detailed:
      'Dermoid cysts occur in 3 per 10,000 pediatric patients (40% noted at birth, 70% diagnosed by age 5; 7% in the head and neck, most commonly the outer third of the eyebrow) [Q p6]. In the neck they most often arise in the parahyoid region (mimicking a TGDC) or the suprasternal area [Q p6]. Needle aspiration can distinguish them because dermoids contain sebaceous material whereas TGDCs are fluid-filled [CR6 p.125]. Unlike TGDCs, midline cervical dermoids are treated with simple cystectomy rather than a Sistrunk procedure, excising the cyst intact without rupturing the wall or spilling contents and removing any attached periosteum to prevent recurrence [Q p7, KJ Ch 47].\nPearl: Parahyoid or suprasternal midline sebaceous cyst = dermoid (ectoderm + mesoderm) — shell it out intact with attached periosteum, no hyoid cut needed.',
    explanationImage: 'images/oksat/congenital-neck-masses/dermoid-specimen.jpg',
    explanationImageAlt:
      'Excised surgical specimen photograph showing a small, intact, smooth-walled yellowish-tan round cyst resting on a strip of white gauze over a blue surgical drape.',
    concepts: ['dermoid-teratoma'],
    skoto: [],
  },
  {
    id: 'q18',
    section: 'Midline Masses',
    type: 'mcq',
    stem: 'A 2-year-old presents with a firm midline nasal dorsal swelling and a pinpoint punctum between the glabella and nasal tip. What embryologic failure causes this lesion and what preoperative step is mandatory?',
    options: [
      { id: 'a', text: 'Failed neuropore closure (nasal dermoid); preoperative imaging is mandatory to rule out intracranial extension' },
      { id: 'b', text: 'Incomplete fusion of the hillocks of His; perform office needle biopsy before imaging' },
      { id: 'c', text: 'Failure of the thyroglossal duct to obliterate; neck ultrasound alone suffices', skoto: 'Pediatrics/Thyroglossal duct cyst tract tracks from the foramen cecum through the hyoid bone to the anterior neck' },
      { id: 'd', text: 'First pharyngeal cleft duplication; proceed directly to local excision without imaging', skoto: 'Pediatrics/First branchial cleft anomalies present as periauricular cysts or sinus tracts parallel to the external auditory canal' },
    ],
    correct: 'a',
    brief: 'Nasal dermoids result from failed neuropore closure and require preoperative imaging to rule out intracranial extension before any biopsy or excision.',
    detailed:
      'Nasal dermoids are the most common midline head and neck dermoid (12.6% of head and neck dermal cysts), arising from failed neuropore closure and presenting as a dorsal swelling anywhere from the glabella to the nasal tip, often with a sinus punctum [Q p7]. Preoperative imaging is mandatory to exclude intracranial extension before surgical intervention [Q p7]. Elsewhere in the head and neck, multiple well-circumscribed T1-hyperintense fat globules within a floor-of-mouth cystic mass on MRI are pathognomonic for a dermoid cyst [CR12 p.277].\nPearl: Never cut or biopsy a midline nasal dorsal swelling or punctum until imaging rules out intracranial extension (failed neuropore closure); on floor-of-mouth MRI, T1-bright fat globules seal the dermoid diagnosis.',
    explanationImage: 'images/oksat/congenital-neck-masses/dermoid-intraop.jpg',
    explanationImageAlt:
      'Intraoperative photograph of a midline anterior neck incision held open by retractors, exposing a smooth, round, encapsulated midline cystic mass beneath the skin.',
    concepts: ['dermoid-teratoma', 'imaging-choice'],
    skoto: [
      'Pediatrics/Congenital midline nasal masses must be imaged before any biopsy to exclude intracranial connection',
      'Pediatrics/Congenital nasal dermoid sinus cysts require preoperative MRI and CT to detect intracranial extension through the foramen cecum or bifid crista galli',
    ],
  },
  {
    id: 'q19',
    section: 'Midline Masses',
    type: 'mcq',
    stem: 'A neonate presents with a large anterior neck mass showing internal calcifications on imaging, while another newborn has a mass attached by a stalk to the palate. Which diagnosis and radiologic hallmark match this presentation?',
    options: [
      { id: 'a', text: 'Dermoid cyst (ectoderm and mesoderm); plunging ranula; fluid-fluid levels without calcification', skoto: 'Head_and_Neck/Plunging ranula is a sublingual mucus extravasation pseudocyst herniating around the mylohyoid free edge' },
      { id: 'b', text: 'Cervical thymic cyst (endoderm only); gas bubbles along the thyroid lobe' },
      { id: 'c', text: 'Venous malformation (all three germ layers); cervical cleft; low-flow tubular channels with phleboliths', skoto: 'Pediatrics/Venous malformations are slow-flow vascular anomalies characterized by bluish compressible swelling, dependent engorgement, and pathognomonic phleboliths' },
      { id: 'd', text: 'Teratoma (all three embryonic germ layers); palatal stalk lesion is an epignathus; internal calcifications suggest teratoma' },
    ],
    correct: 'd',
    brief: 'Teratomas contain all three germ layers (ectoderm, mesoderm, endoderm), classically show internal calcifications on imaging, and when attached by a stalk to the palate are termed an epignathus.',
    detailed:
      'Teratomas contain all three embryonic germ layers; head and neck teratomas account for 2% to 5% of all germ cell neoplasms (1 in 40,000 births; 2% to 9% of all teratomas), with cervical teratomas being the most common site [Q p10, P26 Ch 26]. An epignathus is a teratoma attached to the palate via a stalk and is the most common craniofacial teratoma in newborns [Q p10]. Calcifications on radiologic imaging suggest a teratoma, fetal MRI establishes proximity to critical structures for EXIT planning, and neonatal airway neck masses warrant CT of the head, neck, and thorax [Q p10, CR6 p.131].\nPearl: Three germ layers + internal calcifications = teratoma (cervical most common in head and neck; palatal stalk = epignathus).',
    explanationImage: 'images/oksat/congenital-neck-masses/neck-mass-map.svg',
    explanationImageAlt:
      'Schematic front and left lateral neck outlines with numbered markers 1 through 13 mapping midline lesions (dermoid, TGDC, midline cervical cleft, teratoma) and lateral lesions alongside a right-hand key.',
    concepts: ['dermoid-teratoma'],
    skoto: [],
  },
  {
    id: 'q20',
    section: 'Midline Masses',
    type: 'mcq',
    stem: 'After complete resection of a neonatal cervical teratoma, pathology shows immature neuroectodermal elements. How does histologic maturity affect prognosis in pediatric head and neck teratomas, and which serum markers monitor for recurrence?',
    options: [
      { id: 'a', text: 'Immature histology proves high-grade malignancy requiring chemotherapy regardless of margin; monitor with calcitonin and thyroglobulin' },
      { id: 'b', text: 'Mature teratomas are benign but immature lesions carry a 50% malignancy rate; monitor with amylase and D-dimer' },
      { id: 'c', text: 'Both mature and immature head and neck teratomas are considered benign and maturity does not correlate with prognosis; monitor with AFP and beta-hCG' },
      { id: 'd', text: 'Yolk sac foci invariably cause fatal metastasis even after complete resection; no serum markers exist for surveillance' },
    ],
    correct: 'c',
    brief: 'In pediatric head and neck teratomas, both mature and immature lesions are considered benign and maturity does not correlate with prognosis; monitor for recurrence with serum AFP and beta-hCG.',
    detailed:
      'In head and neck teratomas, both mature and immature lesions are considered benign, and the degree of histologic maturity does not correlate with prognosis [P26 Ch 26]. Even when malignant foci such as a yolk sac tumor are identified, prognosis is not necessarily worsened if complete surgical resection is achieved [P26 Ch 26]. Cervical teratomas carry a surgical mortality risk up to 15% and a 5% malignancy risk with increasing age at resection, and patients are monitored for recurrence with serum alpha-fetoprotein (AFP) and beta-hCG [Q p10, P26 Ch 26].\nPearl: In pediatric head and neck teratomas, completeness of resection matters — not histologic maturity — and surveillance tracks AFP and beta-hCG.',
    explanationImage: 'images/oksat/congenital-neck-masses/teratoma-histology.jpg',
    explanationImageAlt:
      'Three-panel H&E histopathology micrograph (A, B, C) of a teratoma showing mixed tissue types: panel A with cystic spaces, glandular structures (arrowhead), and cartilage (arrow); panel B with densely packed blue immature neuroectodermal cells forming a rosette (white arrow); panel C with adipose tissue (asterisk) adjacent to respiratory-type epithelium (black arrow).',
    concepts: ['dermoid-teratoma'],
    skoto: [],
  },

  // ════════════════ BRANCHIAL ANOMALIES ════════════════

  {
    id: 'q21',
    section: 'Branchial Anomalies',
    type: 'mcq',
    stem: 'A 5-year-old presents with bilateral pinpoint pits along the anterior sternocleidomastoid border in the lateral neck. Which branchial arch frequency distribution and clinical screening apply?',
    options: [
      { id: 'a', text: 'Second arch 90-95%, first arch ~8%, third/fourth <2%; screen for branchio-oto-renal (BOR) syndrome with an audiogram and renal evaluation' },
      { id: 'b', text: 'First arch 90-95%, second arch ~8%, third/fourth <2%; screen for PHACE syndrome with brain MRI and echocardiogram' },
      { id: 'c', text: 'Second arch 50%, third/fourth 40%, first 10%; screen with a Tc-99m thyroid scan only' },
      { id: 'd', text: 'Second arch 90-95%, third/fourth ~8%, first <2%; bilateral pits are cosmetic variants needing no screening' },
    ],
    correct: 'a',
    brief: 'Second branchial arch anomalies represent 90-95% of cervical branchial cysts (first ~8%, third/fourth <2%); bilateral pits or family history warrant screening for BOR syndrome (audiogram and renal evaluation).',
    detailed:
      'Lateral congenital neck masses favor branchial cleft anomalies, lymphatic or vascular malformations, and thyroid nodules [Q p1]. Among branchial anomalies, second arch lesions are by far the most common (90% to 95%), followed by first branchial cleft anomalies (~8%), while third and fourth arch anomalies comprise less than 2% [Q p5, Q p6]. Bilateral second branchial cleft pits should prompt screening for branchio-oto-renal (BOR) syndrome, which presents with branchial cleft anomalies, preauricular pits, hearing loss (conductive, sensorineural, or mixed), and renal malformations; an audiogram is recommended when there is a family history of branchial anomalies [Q p6, KJ Ch 47].\nCaveat: Q ranks TGDC most common overall and second arch most common branchial/lateral, whereas P23 lists branchial, TGDC, and dermoid without ranking.\nPearl: Second arch dominates lateral branchial anomalies (90-95% vs ~8% first vs <2% third/fourth); bilateral pits or family history = check ears (audiogram) and kidneys for BOR syndrome.',
    explanationImage: 'images/oksat/congenital-neck-masses/pouch-derivatives-cervical-sinus.png',
    explanationImageAlt:
      'Two-panel embryologic line drawing (A and B) showing the first through fourth pharyngeal arches, clefts, and pouches, with downward overgrowth of the second arch forming the cervical sinus and differentiation of pouch derivatives (eustachian tube, palatine tonsil, inferior parathyroid, thymus, superior parathyroid, ultimobranchial body).',
    concepts: ['branchial-overview'],
    skoto: [
      'Pediatrics/Second branchial cleft anomalies represent the most common branchial anomaly situated anterior to the sternocleidomastoid',
      'Pediatrics/Branchio-oto-renal syndrome pairs branchial fistulas, preauricular pits, structural renal dysplasia, and mixed hearing loss',
    ],
  },
  {
    id: 'q22',
    section: 'Branchial Anomalies',
    type: 'mcq',
    stem: 'A 7-year-old with a lateral neck cyst along the anterior sternocleidomastoid develops acute erythema, swelling, and dysphagia during an upper respiratory infection. How should definitive surgical excision be timed?',
    options: [
      { id: 'a', text: 'Perform urgent en bloc excision during acute infection to avoid scarring and keep recurrence under 1%' },
      { id: 'b', text: 'Treat with oral antibiotics alone and never excise because infected branchial cysts resolve on their own' },
      { id: 'c', text: 'Defer excision until inflammation resolves; prior infection or surgery keeps recurrence around 3%' },
      { id: 'd', text: 'Treat acutely (antibiotics +/- I&D), defer excision until calm; prior infection raises recurrence to 20%' },
    ],
    correct: 'd',
    brief: 'Treat acutely infected branchial cysts with antibiotics (and I&D if needed) and defer definitive excision until inflammation resolves; prior infection or surgery raises recurrence from ~3% up to 20%.',
    detailed:
      'Acute superinfection of a second branchial cleft cyst during an upper respiratory infection can cause respiratory compromise, torticollis, or dysphagia [Q p6]. Acute infections are managed with antibiotics and incision and drainage if needed, with definitive surgical excision deferred until inflammation resolves [P23 Ch 23]. Baseline recurrence after branchial cleft cyst excision is approximately 3%, rising up to 20% after prior surgery or infection [V-Branchial cleft cysts].\nCaveat: drawn from the owner\'s operative notes; textbooks give no figure.\nPearl: Cool down an acutely infected branchial cyst first (antibiotics plus I&D if needed) before definitive excision, and counsel families that prior infection or surgery pushes recurrence from ~3% up to 20%.',
    explanationImage: 'images/oksat/congenital-neck-masses/neck-mass-map.svg',
    explanationImageAlt:
      'Schematic front and left lateral neck outlines with numbered markers 1 through 13 mapping midline lesions and lateral lesions (including second branchial cleft along the anterior border of the sternocleidomastoid) alongside a right-hand key.',
    concepts: ['branchial-overview', 'second-cleft'],
    skoto: ['Pediatrics/Second branchial cleft anomalies represent the most common branchial anomaly situated anterior to the sternocleidomastoid'],
  },
  {
    id: 'q23',
    section: 'Branchial Anomalies',
    type: 'mcq',
    stem: 'A child presents with a small pit near the ear. Which anatomic landmark and embryologic origin distinguish a common preauricular pit from a true first branchial cleft anomaly?',
    options: [
      { id: 'a', text: 'Preauricular pits sit below the tragus from first-cleft duplication, whereas true first cleft anomalies sit above the helix from the hillocks of His' },
      { id: 'b', text: 'Both arise from incomplete fusion of the hillocks of His and differ only by whether cartilage is present on histology' },
      { id: 'c', text: 'Preauricular pits sit anterior to the EAC and superior to the tragus from incomplete fusion of the hillocks of His, whereas true first branchial cleft anomalies occur below the tragus' },
      { id: 'd', text: 'Preauricular pits lie along the lower anterior SCM border, whereas true first cleft anomalies lie at the hyoid midline' },
    ],
    correct: 'c',
    brief: 'Preauricular pits lie anterior to the EAC and superior to the tragus (incomplete fusion of the hillocks of His), whereas true first branchial cleft anomalies occur below the tragus.',
    detailed:
      'Distinguishing a common preauricular pit from a true first branchial cleft anomaly (~8% of cervical branchial anomalies) changes the operation completely [Q p5, P23 Ch 23]. Preauricular cysts and sinuses arise from incomplete fusion of the hillocks of His and sit anterior to the external auditory canal and superior to the tragus, whereas true first branchial cleft anomalies occur below the tragus and course through facial nerve territory toward the EAC [P23 Ch 23].\nPearl: Above the tragus = hillocks of His (preauricular pit); below the tragus = true first branchial cleft anomaly (facial nerve territory).',
    explanationImage: 'images/oksat/congenital-neck-masses/branchial-tracts.svg',
    explanationImageAlt:
      'Schematic left lateral view of the neck illustrating the four branchial tracts, with the first branchial cleft tract (purple) ascending from below the angle of the mandible through the parotid gland to the external auditory canal.',
    concepts: ['first-cleft'],
    skoto: ['Pediatrics/First branchial cleft anomalies present as periauricular cysts or sinus tracts parallel to the external auditory canal'],
  },
  {
    id: 'q24',
    section: 'Branchial Anomalies',
    type: 'mcq',
    stem: 'A 5-year-old has a Work Type II first branchial cleft sinus opening in the upper lateral neck above the hyoid and traversing the parotid gland. Which surgical approach is required?',
    options: [
      { id: 'a', text: 'Simple local skin-ellipse excision without nerve identification because Work Type II tracts are always medial to CN VII' },
      { id: 'b', text: 'Parotidectomy incision (often with superficial parotidectomy) to identify and preserve CN VII because the tract relationship to the facial nerve is variable' },
      { id: 'c', text: 'Transcanal tympanoplasty alone because all first branchial tracts run strictly lateral to CN VII into the EAC' },
      { id: 'd', text: 'Stepladder cervical incisions tracking between the internal and external carotid arteries to the tonsillar fossa', skoto: 'Pediatrics/Second branchial cleft anomalies represent the most common branchial anomaly situated anterior to the sternocleidomastoid' },
    ],
    correct: 'b',
    brief: 'Excise first branchial cleft anomalies through a parotidectomy approach (often with superficial parotidectomy for Type II) to identify and preserve CN VII because the tract course relative to the nerve is variable.',
    detailed:
      'Work Type II first branchial cleft anomalies involve both ectoderm and mesoderm (skin adnexae and cartilage), open in the anterior neck above the hyoid, and traverse the parotid gland [Q p5]. Because the tract\'s position relative to the facial nerve cannot be assumed preoperatively, excision requires a parotidectomy incision (often superficial parotidectomy) to identify and preserve CN VII [P23 Ch 23].\nDiscrepancy: Q p5 states Type I lesions are lateral and Type II cysts are medial to CN VII, whereas KJ Ch 47 reports Type II passes superficial (57%), deep (30%), or between (13%) facial nerve branches, and CR6 p.123 states either type may be medial or lateral; keyed to the variable relationship requiring CN VII identification.\nPearl: Never assume a first branchial tract sits safely on one side of CN VII — identify the facial nerve through a parotidectomy approach every time.',
    explanationImage: 'images/oksat/congenital-neck-masses/first-cleft-work-ii.jpg',
    explanationImageAlt:
      'Three-panel clinical and operative photograph (A, B, C) of a Work Type II first branchial cleft anomaly: panel A shows an erythematous draining sinus opening below the left ear and mandible; panel B shows an otoscopic view of an external auditory canal web/band; panel C shows an intraoperative parotidectomy dissection with a black arrow pointing to a branch of the facial nerve crossing over the deeper tract.',
    concepts: ['first-cleft'],
    skoto: [
      'Pediatrics/First branchial cleft Work Type I and Type II anomalies require superficial parotidectomy with facial nerve dissection',
      'Pediatrics/First branchial cleft anomalies present as periauricular cysts or sinus tracts parallel to the external auditory canal',
    ],
  },
  {
    id: 'q25',
    section: 'Branchial Anomalies',
    type: 'recall',
    stem: 'Contrast Work Type I and Work Type II first branchial cleft anomalies by germ layers, typical location/course, facial nerve relationship, and surgical approach.',
    answer:
      '• Work Type I: ectoderm only; duplication of the EAC opening preauricularly or postauricularly; may pass beneath the tympanic annulus to attach to the umbo of the malleus; typically lateral to CN VII (though CR6 notes it may run medial or lateral)\n• Work Type II: ectoderm and mesoderm (skin adnexae and cartilage); anterior neck superior to the hyoid traversing the parotid gland; variable course relative to CN VII (KJ: 57% superficial, 30% deep, 13% between branches)\n• Surgical approach: parotidectomy incision (often superficial parotidectomy for Type II) to identify and preserve CN VII',
    brief: 'Work Type I is an ectodermal EAC duplicate (can reach the umbo); Type II contains ectoderm and mesoderm (cartilage) traversing the parotid; both require facial-nerve-safe parotidectomy exposure.',
    detailed:
      'Work Type I anomalies are purely ectodermal duplications of the external auditory canal, whereas Work Type II anomalies contain both ectoderm and mesoderm (skin adnexae and cartilage) and pass through the parotid gland [Q p5, KJ Ch 47]. Because either type can cross CN VII unpredictably, formal facial nerve identification via a parotidectomy incision is the standard safeguard [P23 Ch 23].\nDiscrepancy: Q p5 describes Type I as lateral and Type II as medial to CN VII, whereas KJ Ch 47 reports Type II as 57% superficial, 30% deep, and 13% between branches, and CR6 p.123 notes either type may be medial or lateral; keyed as variable.\nPearl: Type I = ectodermal EAC duplicate (can reach the umbo); Type II = ecto + mesoderm (cartilage) through the parotid; both get facial-nerve-safe parotidectomy exposure.',
    explanationImage: 'images/oksat/congenital-neck-masses/branchial-tracts.svg',
    explanationImageAlt:
      'Schematic left lateral view of the neck illustrating the four branchial tracts, with the first branchial cleft tract ascending from below the angle of the mandible through the parotid gland to the external auditory canal.',
    concepts: ['first-cleft'],
    skoto: [
      'Pediatrics/First branchial cleft Work Type I and Type II anomalies require superficial parotidectomy with facial nerve dissection',
      'Pediatrics/First branchial cleft anomalies present as periauricular cysts or sinus tracts parallel to the external auditory canal',
    ],
  },
  {
    id: 'q26',
    section: 'Branchial Anomalies',
    type: 'mcq',
    stem: 'A child has a complete second branchial cleft fistula opening along the mid-lower anterior border of the sternocleidomastoid muscle. Which anatomical course does the tract follow to its internal pharyngeal opening?',
    options: [
      { id: 'a', text: 'Deep to platysma, stylohyoid, and posterior digastric; between the ICA and ECA; superficial to CN IX and CN XII; ending in the palatine tonsillar fossa' },
      { id: 'b', text: 'Posterior to the ICA; over CN XII and under CN IX; through the thyrohyoid membrane into the piriform sinus', skoto: 'Pediatrics/Third and fourth branchial pouch anomalies present as recurrent left thyroid bed abscesses and piriform sinus fistulas' },
      { id: 'c', text: 'Deep to the common carotid; looping around the aortic arch or right subclavian artery; inferior to the superior laryngeal nerve to the piriform apex', skoto: 'Pediatrics/Third and fourth branchial pouch anomalies present as recurrent left thyroid bed abscesses and piriform sinus fistulas' },
      { id: 'd', text: 'Superficial to stylohyoid and posterior digastric; deep to CN IX and CN XII; anterior to the ECA into the eustachian tube' },
    ],
    correct: 'a',
    brief: 'A second branchial cleft tract runs deep to platysma, stylohyoid, and posterior digastric, passes between the ICA and ECA, courses superficial to CN IX and CN XII, and ends in the palatine tonsillar fossa.',
    detailed:
      'Second branchial cleft tracts obey the governing arch rule: they run deep to second-arch derivatives (platysma, stylohyoid, posterior belly of digastric) and superficial to third-arch derivatives (internal carotid artery and CN IX, as well as CN XII), splitting the carotid bifurcation between the ICA and ECA to enter the palatine tonsillar fossa (second pouch) [P23 Ch 23, KJ Ch 54, V-Branchial cleft cysts]. Option b describes the third branchial cleft course, and option c describes the theoretical fourth branchial fistula course [P23 Ch 23].\nPearl: Second cleft obeys the arch rule — deep to second-arch muscles, superficial to third-arch ICA and CN IX (plus CN XII), splitting the carotid bifurcation to the tonsillar fossa.',
    explanationImage: 'images/oksat/congenital-neck-masses/branchial-tracts.svg',
    explanationImageAlt:
      'Schematic left lateral view of the neck showing the blue second branchial cleft tract running from the anterior border of the sternocleidomastoid deep to the posterior digastric, passing between the external and internal carotid arteries, superficial to CN IX and CN XII, and terminating in the tonsillar fossa.',
    concepts: ['second-cleft', 'arch-derivatives'],
    skoto: [
      'Pediatrics/Second branchial cleft anomalies represent the most common branchial anomaly situated anterior to the sternocleidomastoid',
      'Pediatrics/Each branchial arch packages one nerve, one artery, one cartilage bar, and one muscle group',
    ],
  },
  {
    id: 'q27',
    section: 'Branchial Anomalies',
    type: 'mcq',
    stem: 'Contrast CT of a child\'s lateral neck shows a unilocular cyst displacing the submandibular gland anteriorly and the sternocleidomastoid muscle posteriorly, with a medial beak ("teat sign"). What is the diagnosis and what surgical incision counseling is needed for a long tract?',
    options: [
      { id: 'a', text: 'First branchial cleft cyst; parotidectomy incision with superficial parotidectomy', skoto: 'Pediatrics/First branchial cleft Work Type I and Type II anomalies require superficial parotidectomy with facial nerve dissection' },
      { id: 'b', text: 'Third branchial pouch cyst; direct laryngoscopy with piriform sinus cauterization', skoto: 'Pediatrics/Third and fourth branchial pouch anomalies present as recurrent left thyroid bed abscesses and piriform sinus fistulas' },
      { id: 'c', text: 'Plunging ranula; intraoral evacuation and ipsilateral sublingual gland excision', skoto: 'Head_and_Neck/Plunging ranula is a sublingual mucus extravasation pseudocyst herniating around the mylohyoid free edge' },
      { id: 'd', text: 'Second branchial cleft anomaly; counsel on the potential need for multiple stair-step (stepladder) incisions' },
    ],
    correct: 'd',
    brief: 'A unilocular lateral cyst pushing the submandibular gland anteriorly and SCM posteriorly with a medial "teat sign" is a second branchial cleft cyst; counsel families on potential stepladder incisions for long fistula tracts.',
    detailed:
      'On CT, a second branchial cleft cyst classically appears as a unilocular cystic mass displacing the submandibular gland anteriorly and the sternocleidomastoid muscle posteriorly [KJ Ch 54]. A sinus tract along the medial border of the cyst can produce a characteristic "teat sign" pointing toward the carotid bifurcation [CR12 p.279]. When excising long second branchial fistula tracts, surgeons should counsel patients and families preoperatively regarding the potential need for multiple stair-step (stepladder) cervical incisions to follow the tract safely to the tonsillar fossa [P23 Ch 23].\nPearl: Unilocular lateral cyst pushing SMG forward and SCM back with a medial "teat sign" = second branchial cleft cyst; warn parents about stepladder incisions for long tracts.',
    explanationImage: 'images/oksat/congenital-neck-masses/branchial-tracts.svg',
    explanationImageAlt:
      'Schematic left lateral view of the neck showing the second branchial cleft tract tracking from the anterior border of the sternocleidomastoid between the external and internal carotid arteries to the tonsillar fossa.',
    concepts: ['second-cleft', 'imaging-choice'],
    skoto: ['Pediatrics/Second branchial cleft anomalies represent the most common branchial anomaly situated anterior to the sternocleidomastoid'],
  },
  {
    id: 'q28',
    section: 'Branchial Anomalies',
    type: 'recall',
    stem: 'Contrast the anatomical courses of 2nd, 3rd, and 4th branchial anomalies with respect to the carotid vessels, CN IX and CN XII, the laryngeal nerves, and the internal pharyngeal opening.',
    answer:
      '• 2nd cleft: deep to platysma, stylohyoid, and posterior digastric; between ICA and ECA; superficial (over) CN IX and CN XII; ends in the palatine tonsillar fossa\n• 3rd cleft: lateral to CCA and posterior to ICA; over CN XII and under CN IX (between IX and XII); superior to the superior laryngeal nerve through the thyrohyoid membrane; ends in the piriform sinus\n• 4th cleft (theoretical): deep to CCA, looping around the left aortic arch or right subclavian artery; lateral to CN XII; inferior to the superior laryngeal nerve and superficial to the recurrent laryngeal nerve; ends in the piriform sinus apex',
    brief: 'Each arch steps down one level: 2nd splits ICA/ECA over IX and XII to the tonsillar fossa; 3rd runs behind ICA between IX and XII above SLN to the piriform sinus; 4th loops the aortic arch/subclavian below SLN and over RLN to the piriform apex.',
    detailed:
      'All three tracts follow the pharyngeal arch rule (deep to own arch, superficial to next arch) [P23 Ch 23, KJ Ch 54, V-Branchial cleft cysts]. Second-arch tracts split the carotid bifurcation to the second-pouch tonsillar fossa; third-arch tracts pass posterior to the third-arch ICA, under CN IX and over CN XII, above the fourth-arch SLN into the piriform sinus; fourth-arch tracts theoretically loop under the fourth-arch aortic arch (left) or right subclavian artery, pass below the SLN and superficial to the sixth-arch RLN, and enter the piriform sinus apex [P23 Ch 23, V-Branchial cleft cysts].\nPearl: Watch the carotid and nerve crossings step down by one arch each time — 2nd splits ICA/ECA over IX+XII to tonsil; 3rd goes behind ICA between IX/XII above SLN to piriform; 4th loops arch/subclavian below SLN over RLN to piriform apex.',
    explanationImage: 'images/oksat/congenital-neck-masses/branchial-tracts.svg',
    explanationImageAlt:
      'Schematic left lateral view of the neck contrasting the courses of the second (blue), third (teal), and fourth (orange, with dotted theoretical aortic arch loop) branchial tracts relative to the carotid arteries, CN IX, CN XII, superior laryngeal nerve, thyrohyoid membrane, tonsillar fossa, and piriform sinus.',
    concepts: ['second-cleft', 'third-fourth-pouch', 'arch-derivatives'],
    skoto: [
      'Pediatrics/Second branchial cleft anomalies represent the most common branchial anomaly situated anterior to the sternocleidomastoid',
      'Pediatrics/Third and fourth branchial pouch anomalies present as recurrent left thyroid bed abscesses and piriform sinus fistulas',
      'Pediatrics/Each branchial arch packages one nerve, one artery, one cartilage bar, and one muscle group',
    ],
  },
  {
    id: 'q29',
    section: 'Branchial Anomalies',
    type: 'mcq',
    stem: 'A child presents with recurrent episodes of left-sided acute suppurative thyroiditis, and neck CT demonstrates gas bubbles along a tract abutting the left thyroid lobe. What is the diagnosis and the essential diagnostic step before definitive treatment?',
    options: [
      { id: 'a', text: 'Infected thyroglossal duct cyst; obtain a Tc-99m thyroid scan to confirm ectopic thyroid tissue', skoto: 'Pediatrics/Thyroglossal duct cyst tract tracks from the foramen cecum through the hyoid bone to the anterior neck' },
      { id: 'b', text: 'Second branchial cleft fistula; perform ipsilateral tonsillectomy to locate a tonsillar tract', skoto: 'Pediatrics/Second branchial cleft anomalies represent the most common branchial anomaly situated anterior to the sternocleidomastoid' },
      { id: 'c', text: 'Third or fourth branchial pouch anomaly; perform direct laryngoscopy to confirm piriform opening' },
      { id: 'd', text: 'Cervical thymic cyst; perform fine-needle aspiration for amylase to confirm third-pouch origin' },
    ],
    correct: 'c',
    brief: 'Recurrent left-sided acute suppurative thyroiditis with gas bubbles along the tract is diagnostic of a third or fourth branchial pouch (piriform fossa) anomaly; direct laryngoscopy is essential to confirm the piriform opening.',
    detailed:
      'Third and fourth branchial anomalies are uncommon (<2% of branchial anomalies), occur most commonly on the left side, and classically present in children as recurrent acute suppurative thyroiditis [Q p6, P23 Ch 23]. Gas bubbles along the tract on imaging are diagnostic of a piriform fossa anomaly, and direct laryngoscopy is essential prior to definitive surgery to confirm the internal opening in the piriform sinus [KJ Ch 47].\nPearl: Recurrent left-sided suppurative thyroiditis plus gas bubbles along the tract = piriform sinus (3rd/4th pouch) anomaly — always confirm the internal opening on direct laryngoscopy.',
    explanationImage: 'images/oksat/congenital-neck-masses/branchial-tracts.svg',
    explanationImageAlt:
      'Schematic left lateral view of the neck showing the third (teal) and fourth (orange) branchial pouch tracts communicating with the piriform sinus and descending adjacent to the left thyroid lobe.',
    concepts: ['third-fourth-pouch'],
    skoto: ['Pediatrics/Third and fourth branchial pouch anomalies present as recurrent left thyroid bed abscesses and piriform sinus fistulas'],
  },
  {
    id: 'q30',
    section: 'Branchial Anomalies',
    type: 'mcq',
    stem: 'After acute infection resolves in a child with a confirmed left piriform sinus opening from a third or fourth branchial pouch anomaly, what is the preferred first-line definitive procedure?',
    options: [
      { id: 'a', text: 'Direct laryngoscopy with endoscopic cauterization of the piriform sinus opening, reserving open excision with partial/hemithyroidectomy for failure' },
      { id: 'b', text: 'Primary open total thyroidectomy with bilateral central neck dissection at first presentation' },
      { id: 'c', text: 'Serial percutaneous incision and drainage because piriform sinus tracts close spontaneously after puberty' },
      { id: 'd', text: 'Stepladder cervical excision to the palatine tonsillar fossa with ipsilateral tonsillectomy', skoto: 'Pediatrics/Second branchial cleft anomalies represent the most common branchial anomaly situated anterior to the sternocleidomastoid' },
    ],
    correct: 'a',
    brief: 'Endoscopic cauterization of the piriform sinus opening is preferred first-line, reserving open neck excision with partial or hemithyroidectomy for recurrent or persistent disease.',
    detailed:
      'Once acute thyroiditis or abscess inflammation has resolved, management begins with direct laryngoscopy to identify and endoscopically cauterize the internal piriform sinus opening [P23 Ch 23, CR6 p.123]. Open cervical excision — which required partial or hemithyroidectomy in 15% of patients in one systematic review — is reserved for treatment failure or recurrence [P23 Ch 23].\nDiscrepancy: CR6 p.123, Q Best Practices, and P23 Ch 23 advocate endoscopic cauterization first-line with open resection/partial thyroidectomy for failure (keyed), whereas Q p6 main text states that fourth-arch anomalies require ipsilateral hemithyroidectomy for complete excision.\nPearl: Endoscopy to find and cauterize the piriform sinus opening comes first; reserve open excision with partial or hemithyroidectomy for persistent or recurrent disease.',
    explanationImage: 'images/oksat/congenital-neck-masses/branchial-tracts.svg',
    explanationImageAlt:
      'Schematic left lateral view of the neck showing the third and fourth branchial pouch tracts opening into the piriform sinus and descending beside the thyroid lobe.',
    concepts: ['third-fourth-pouch'],
    skoto: ['Pediatrics/Third and fourth branchial pouch anomalies present as recurrent left thyroid bed abscesses and piriform sinus fistulas'],
  },

  // ════════════════ VASCULAR ANOMALIES ════════════════
  {
    id: 'q31',
    section: 'Vascular Anomalies',
    type: 'mcq',
    stem: 'A 2-year-old has a soft lateral and posterior neck mass present since birth that swells abruptly during viral upper respiratory infections; MRI shows a multiloculated T2-hyperintense lesion with fluid-fluid levels and no feeding or draining vessels. Which cyst diameter separates macrocystic from microcystic subtypes of this lesion?',
    options: [
      { id: 'a', text: '0.5 cm' },
      { id: 'b', text: '1 cm' },
      { id: 'c', text: '5 cm' },
      { id: 'd', text: '2 cm' },
    ],
    correct: 'd',
    brief: 'Lymphatic malformations are classified as macrocystic (>2 cm), microcystic (<2 cm), or mixed; both forms enlarge acutely with viral or bacterial upper respiratory infections.',
    detailed:
      'Under ISSVA classification, lymphatic malformations are vascular malformations present at birth that grow proportionately with the child, unlike vascular tumors such as infantile hemangiomas (P25). Vascular anomalies occur in up to 4.5% of children, and 75% of lymphatic malformations involve the head and neck (Q p12-p13). Cyst size at the 2 cm threshold defines macrocystic (>2 cm), microcystic (<2 cm), or mixed morphology and directly drives treatment selection (Q p13).\nOn MRI, lymphatic malformations show nonenhancing muscle signal on T1-weighted images and high signal on T2-weighted images without feeding or draining vessels, characteristically containing fluid-fluid levels (P25, CR12 p.281). Both macrocystic and microcystic forms can acutely enlarge with upper respiratory viral or bacterial infections, a classic clinical clue in the lateral or posterior neck (Q p13).\nPearl: Lateral or posterior congenital neck mass with URI flares and T2-bright MRI fluid-fluid levels without feeding vessels is a lymphatic malformation (75% head and neck; 2 cm separates macrocystic from microcystic).',
    explanationImage: 'images/oksat/congenital-neck-masses/neck-mass-map.svg',
    explanationImageAlt:
      'Front and left lateral schematic neck outlines with numbered congenital mass locations, showing site 12 as a macrocystic lymphatic malformation in the posterior triangle and a key listing each site with its discriminating sign and next step',
    concepts: ['lymphatic-malformation', 'imaging-choice'],
    skoto: ['Pediatrics/Lymphatic malformations are slow-flow vascular anomalies classified into macrocystic and microcystic lesions'],
  },
  {
    id: 'q32',
    section: 'Vascular Anomalies',
    type: 'recall',
    stem: 'List the five stages of the de Serres staging system for head and neck lymphatic malformations, and contrast the prognosis of low-stage infrahyoid versus high-stage suprahyoid disease.',
    answer: `• Stage 1: unilateral infrahyoid
• Stage 2: unilateral suprahyoid
• Stage 3: unilateral suprahyoid and infrahyoid
• Stage 4: bilateral suprahyoid
• Stage 5: bilateral suprahyoid and infrahyoid
• Prognosis: low-stage macrocystic lesions respond well to sclerotherapy or surgery, whereas high-stage suprahyoid lesions are difficult to treat and frequently cause macroglossia`,
    brief: 'The de Serres system stages head and neck lymphatic malformations from Stage 1 (unilateral infrahyoid) to Stage 5 (bilateral suprahyoid and infrahyoid), predicting treatment difficulty and macroglossia risk.',
    detailed:
      'The de Serres staging system stratifies head and neck lymphatic malformations by laterality and relation to the hyoid bone: Stage 1 unilateral infrahyoid, Stage 2 unilateral suprahyoid, Stage 3 unilateral suprahyoid and infrahyoid, Stage 4 bilateral suprahyoid, and Stage 5 bilateral suprahyoid and infrahyoid (P25).\nLow-stage macrocystic lesions respond well to sclerotherapy or surgical excision, whereas high-stage suprahyoid lesions infiltrate the floor of mouth and tongue, are difficult to treat with any modality, and frequently cause macroglossia (P25).\nPearl: de Serres climbs from unilateral infrahyoid (1) to bilateral suprahyoid and infrahyoid (5); crossing above the hyoid and across the midline drives macroglossia and treatment difficulty.',
    explanationImage: 'images/oksat/congenital-neck-masses/lm-depth-stage.svg',
    explanationImageAlt:
      'Schematic in two panels. Left: a macrocystic lymphatic malformation (a few large cysts under the skin, with a fluid level) beside a microcystic one (many small cysts infiltrating the mucosa), each with its treatment listed. Right: five neck outlines shading de Serres stages 1 to 5 by side and by level above or below the hyoid, with an arrow noting that higher stages are harder to treat.',
    concepts: ['lymphatic-malformation'],
    skoto: ['Pediatrics/Lymphatic malformations are slow-flow vascular anomalies classified into macrocystic and microcystic lesions'],
  },
  {
    id: 'q33',
    section: 'Vascular Anomalies',
    type: 'mcq',
    stem: 'Which surgical strategy helps reduce the risk of permanent macroglossia in a child with a bilateral suprahyoid (de Serres Stage 4 or 5) lymphatic malformation?',
    options: [
      { id: 'a', text: 'Single-stage bilateral excision in early infancy' },
      { id: 'b', text: 'Delaying surgery and performing staged unilateral excision' },
      { id: 'c', text: 'Immediate bilateral partial glossectomy at diagnosis' },
      { id: 'd', text: 'Observation alone because bilateral suprahyoid lesions resolve spontaneously' },
    ],
    correct: 'b',
    brief: 'For bilateral suprahyoid lymphatic malformations, delaying surgery and performing staged unilateral excision reduces the risk of permanent macroglossia.',
    detailed:
      'High-stage bilateral suprahyoid lymphatic malformations involve the tongue base and floor of mouth and frequently cause macroglossia (P25). Operating on both sides simultaneously risks bilateral lymphatic and neurovascular disruption that worsens tongue swelling.\nDelaying surgery and performing staged unilateral excision helps reduce the risk of permanent macroglossia (P25). By contrast, spontaneous resolution occurs only in nonseptated, infrahyoid macrocystic lymphatic malformations in the posterior neck—not in bilateral suprahyoid disease (P25).\nPearl: Observe an asymptomatic nonseptated posterior infrahyoid macrocyst (it can resolve spontaneously), but stage bilateral suprahyoid resections one side at a time to protect the tongue.',
    concepts: ['lymphatic-malformation', 'lm-treatment'],
    skoto: ['Pediatrics/Lymphatic malformations are slow-flow vascular anomalies classified into macrocystic and microcystic lesions'],
  },
  {
    id: 'q34',
    section: 'Vascular Anomalies',
    type: 'mcq',
    stem: 'A 3-year-old has a symptomatic unilateral infrahyoid macrocystic (>2 cm) lymphatic malformation. Which sclerosant agent has been used specifically for its theoretically lower toxicity and scarring risks?',
    options: [
      { id: 'a', text: 'OK-432 (Picibanil)' },
      { id: 'b', text: 'Oral propranolol', skoto: 'Pediatrics/Oral propranolol is the first-line pharmacotherapy for proliferating infantile hemangiomas' },
      { id: 'c', text: 'Nd:YAG laser', skoto: 'Pediatrics/Venous malformations are slow-flow vascular anomalies characterized by bluish compressible swelling, dependent engorgement, and pathognomonic phleboliths' },
      { id: 'd', text: 'Radioactive iodine' },
    ],
    correct: 'a',
    brief: 'Macrocystic lymphatic malformations respond well to sclerotherapy with agents including doxycycline, bleomycin, ethanol, sodium tetradecyl sulfate, and OK-432 (Picibanil), which carries theoretically lower toxicity and scarring risks.',
    detailed:
      'Low-stage macrocystic (>2 cm) lymphatic malformations respond well to sclerotherapy or surgery (P25). Established sclerosing agents include doxycycline, bleomycin, ethanol, sodium tetradecyl sulfate, and OK-432 (Picibanil) (Q p13). OK-432 has been used specifically because of theoretically lower toxicity and scarring risks (P25).\nMicrocystic (<2 cm) lymphatic malformations, by contrast, are commonly associated with mucosal disease, making complete surgical resection difficult (Q p13). Propranolol treats infantile hemangiomas (P25), Nd:YAG laser treats mucosal venous malformations (Q p12), and radioiodine is avoided in pediatric thyroid disease (Q p10).\nPearl: Macrocystic (>2 cm) lymphatic malformations respond well to sclerotherapy (doxycycline, bleomycin, ethanol, STS, OK-432); microcystic (<2 cm) lesions infiltrate mucosa and resist complete resection.',
    explanationImage: 'images/oksat/congenital-neck-masses/lm-depth-stage.svg',
    explanationImageAlt:
      'Schematic in two panels. Left: a macrocystic lymphatic malformation (a few large cysts under the skin, with a fluid level) beside a microcystic one (many small cysts infiltrating the mucosa), each with its treatment listed. Right: five neck outlines shading de Serres stages 1 to 5 by side and by level above or below the hyoid, with an arrow noting that higher stages are harder to treat.',
    concepts: ['lm-treatment'],
    skoto: [
      'Pediatrics/Bleomycin and OK-432 picibanil sclerotherapy provide targeted ablation of macrocystic lymphatic malformations',
      'Pediatrics/Lymphatic malformations are slow-flow vascular anomalies classified into macrocystic and microcystic lesions',
    ],
  },
  {
    id: 'q35',
    section: 'Vascular Anomalies',
    type: 'mcq',
    stem: 'A child has an extensive suprahyoid microcystic lymphatic malformation with oral mucosal involvement and recurrent inflammatory flares not amenable to complete resection. Which systemic therapy is a viable option, and what major toxicity rate requires monitoring?',
    options: [
      { id: 'a', text: 'Oral propranolol; 27% rate of permanent hypothyroidism', skoto: 'Pediatrics/Oral propranolol is the first-line pharmacotherapy for proliferating infantile hemangiomas' },
      { id: 'b', text: 'Sirolimus (mTOR inhibitor); 27% rate of blood and bone marrow toxicity' },
      { id: 'c', text: 'High-dose corticosteroids; 27% rate of localized intravascular coagulation' },
      { id: 'd', text: 'Single-drug macrolide therapy; 27% rate of drug resistance' },
    ],
    correct: 'b',
    brief: 'Sirolimus (an mTOR inhibitor) is a viable systemic option for suprahyoid microcystic lymphatic malformations with mucosal involvement and recurrent inflammation, carrying a 27% rate of blood and bone marrow toxicity.',
    detailed:
      'Microcystic lymphatic malformations commonly involve mucosa, making complete surgical excision difficult and sclerotherapy less effective (Q p13). Targeting the PI3K/AKT/mTOR pathway addresses the underlying endothelial proliferation and lymphatic fluid leakage.\nSirolimus (an mTOR inhibitor) is a viable systemic therapy for suprahyoid microcystic lymphatic malformations with mucosal involvement and recurrent inflammation (P25). Clinicians must monitor blood counts because sirolimus carries a 27% rate of blood and bone marrow toxicity (P25). Propranolol treats infantile hemangiomas (P25), and localized intravascular coagulation is a complication of large venous malformations (P25).\nPearl: Extensive suprahyoid mucosal microcystic lymphatic malformation warrants sirolimus (mTOR inhibitor), with routine CBC monitoring for its 27% blood and bone marrow toxicity rate.',
    concepts: ['lm-treatment'],
    skoto: ['Pediatrics/Lymphatic malformations are slow-flow vascular anomalies classified into macrocystic and microcystic lesions'],
  },
  {
    id: 'q36',
    section: 'Vascular Anomalies',
    type: 'mcq',
    stem: 'A child presents with the compressible bluish lateral neck and auricular mass shown, present since birth, which expands with dependent head positioning or Valsalva and contains firm, tender nodules (phleboliths). Which coagulation disorder and laboratory pattern should be suspected in large lesions?',
    image: 'images/oksat/congenital-neck-masses/venous-malformation.jpg',
    imageAlt:
      'Two clinical photographs labeled A and B: A shows a localized cluster of dark bluish-purple subcutaneous nodules on the lateral neck; B shows diffuse bluish-purple discoloration and swelling involving the helix, lobule, and adjacent upper lateral neck',
    options: [
      { id: 'a', text: 'Disseminated intravascular coagulation with normal D-dimers and elevated platelets' },
      { id: 'b', text: 'Von Willebrand disease with isolated prolonged bleeding time', skoto: 'Pediatrics/Congenital bleeding disorders in otolaryngology encompass hemophilia A, hemophilia B, and von Willebrand disease subtypes' },
      { id: 'c', text: 'Localized intravascular coagulation with low D-dimers and elevated fibrinogen' },
      { id: 'd', text: 'Localized intravascular coagulation with elevated D-dimers and low fibrinogen' },
    ],
    correct: 'd',
    brief: 'Large venous malformations with phleboliths can trigger localized intravascular coagulation (LIC), detected by elevated D-dimers and low fibrinogen.',
    detailed:
      'Venous malformations are the third most common head and neck vascular anomaly, present at birth as compressible blue or purple masses that expand with dependent positioning or the Valsalva maneuver (Q p12). Stagnant low-flow blood inside ectatic venous channels promotes microthrombosis and calcification into firm, painful phleboliths.\nOn imaging, phleboliths appear as calcifications on CT alongside T1-isointense, T2-hyperintense MRI signal and low-flow tubular channels on ultrasound (Q p12). In large venous malformations with phleboliths, ongoing intralesional thrombosis consumes fibrinogen and generates fibrin degradation products, so localized intravascular coagulation (LIC) should be suspected and screened with D-dimers (elevated) and fibrinogen (low) (P25).\nPearl: Compressible blue mass with Valsalva or dependent expansion plus firm painful phleboliths is a venous malformation; in large lesions, check D-dimer (high) and fibrinogen (low) for LIC.',
    concepts: ['venous-malformation'],
    skoto: ['Pediatrics/Venous malformations are slow-flow vascular anomalies characterized by bluish compressible swelling, dependent engorgement, and pathognomonic phleboliths'],
  },
  {
    id: 'q37',
    section: 'Vascular Anomalies',
    type: 'mcq',
    stem: 'Which treatment strategy is recommended for symptomatic head and neck venous malformations, including mucosal lesions?',
    options: [
      { id: 'a', text: 'Oral propranolol monotherapy for 12 months', skoto: 'Pediatrics/Oral propranolol is the first-line pharmacotherapy for proliferating infantile hemangiomas' },
      { id: 'b', text: 'Single-session CO2 laser ablation alone for deep cervical disease' },
      { id: 'c', text: 'Multimodal alcohol-based sclerotherapy (up to 4 sessions), surgery, and Nd:YAG laser for mucosal lesions' },
      { id: 'd', text: 'Observation alone until age 5 because venous malformations involute spontaneously' },
    ],
    correct: 'c',
    brief: 'Symptomatic venous malformations are managed multimodally with sclerotherapy (often alcohol-based over up to 4 sessions), surgery, and Nd:YAG laser for mucosal involvement.',
    detailed:
      'Because venous malformations are true vascular malformations rather than vascular tumors, they are present at birth, grow proportionately with the child, and do not involute spontaneously (P25, Q p12). Oral propranolol is ineffective for venous malformations and is reserved for infantile hemangiomas (P25).\nManagement is multimodal, combining sclerotherapy (often alcohol-based agents over up to 4 sessions) to shrink the venous channels, surgical resection where anatomically favorable, and Nd:YAG laser therapy for mucosal lesions (Q p12).\nPearl: Venous malformations do not involute; plan multimodal care with alcohol-based sclerotherapy (up to 4 sessions), surgery, and Nd:YAG laser for mucosal surfaces.',
    explanationImage: 'images/oksat/congenital-neck-masses/venous-malformation.jpg',
    explanationImageAlt:
      'Two clinical photographs labeled A and B: A shows a localized cluster of dark bluish-purple subcutaneous nodules on the lateral neck; B shows diffuse bluish-purple discoloration and swelling involving the helix, lobule, and adjacent upper lateral neck',
    concepts: ['venous-malformation'],
    skoto: ['Pediatrics/Venous malformations are slow-flow vascular anomalies characterized by bluish compressible swelling, dependent engorgement, and pathognomonic phleboliths'],
  },
  {
    id: 'q38',
    section: 'Vascular Anomalies',
    type: 'recall',
    stem: 'Contrast infantile hemangiomas (IH) with congenital hemangiomas (RICH and NICH) by presence at birth, GLUT-1 staining, early IH growth and involution milestones, and response to medical therapy.',
    answer: `• Presence at birth: IHs are absent at birth (4% to 10% of infants, up to 30% if <1000 g; 60% head and neck), whereas RICHs and NICHs are high-flow tumors already present at birth
• GLUT-1 staining: positive in 97% of IHs; negative in RICHs and NICHs despite similar histology
• Early IH milestones: cutaneous footprint established by 4 months (later growth in thickness), 80% of potential size reached by 5 months, involution begins around 12 months
• Therapy: IHs respond to first-line oral propranolol; medical therapy is ineffective for congenital hemangiomas (RICH observed; NICH treated with laser or surgical excision)`,
    brief: 'Infantile hemangiomas appear after birth, stain GLUT-1 positive (97%), reach 80% of size by 5 months, and respond to propranolol; congenital hemangiomas (RICH/NICH) are present at birth, GLUT-1 negative, and unresponsive to medical therapy.',
    detailed:
      'Infantile hemangiomas are the most common vascular anomaly (4% to 10% of infants; up to 30% of infants <1000 g; 60% head and neck), with risk factors including white race, low birth weight, prematurity, multiple gestations, placental abnormalities, and maternal amniocentesis or chorionic villus sampling (Q p11). They are absent at birth, establish their cutaneous footprint by 4 months (subsequent growth is in thickness), reach 80% of potential size by 5 months, proliferate until 9 to 10 months, and begin involuting around 12 months (Q p11, P25). GLUT-1 is positive in 97% of IHs, and oral propranolol (2 mg/kg/day) is first-line medical therapy (Q p11, P25).\nRapidly involuting (RICH) and noninvoluting (NICH) congenital hemangiomas are high-flow tumors fully present at birth that are histologically similar to IH but negative for GLUT-1; medical therapy is ineffective (RICH is observed, whereas NICH may require laser or surgical excision) (P25).\nDiscrepancy: Percent-by-year involution rates differ across sources (Q p11 cites 30% by 3 years and 50% by 5 years; KJ cites 10% per year; CR6 p.124 cites 3 to 5 years); key the robust milestones (80% size by 5 months, involution beginning around 12 months) rather than a single percent-by-year figure.\nPearl: Present at birth and GLUT-1 negative means congenital hemangioma (do not prescribe propranolol for RICH or NICH); absent at birth and GLUT-1 positive means infantile hemangioma.',
    concepts: ['infantile-hemangioma'],
    skoto: [
      'Pediatrics/Infantile hemangiomas exhibit rapid neonatal proliferation followed by slow involution driven by GLUT-1 positivity',
      'Pediatrics/Oral propranolol is the first-line pharmacotherapy for proliferating infantile hemangiomas',
    ],
  },
  {
    id: 'q39',
    section: 'Vascular Anomalies',
    type: 'mcq',
    stem: 'A 3-month-old infant with an infantile hemangioma in a "beard" distribution develops biphasic stridor; bronchoscopy reveals the left posterolateral subglottic mass shown. What is the first-line systemic therapy and key airway precaution during evaluation and treatment?',
    image: 'images/oksat/congenital-neck-masses/subglottic-hemangioma-endoscopy.jpg',
    imageAlt:
      'Endoscopic view of the infant larynx and subglottis showing a smooth, deep red submucosal mass bulging into the left posterolateral subglottic airway below the vocal folds',
    options: [
      { id: 'a', text: 'Oral propranolol (2 mg/kg/day); avoid intubation before visualizing the subglottis and avoid CO2/KTP laser for circumferential lesions' },
      { id: 'b', text: 'Oral sirolimus; intubate before bronchoscopy to secure the airway and treat circumferential lesions with CO2 laser' },
      { id: 'c', text: 'Observation until involution at 12 months; intubate before bronchoscopy to protect the airway' },
      { id: 'd', text: 'Doxycycline sclerotherapy; biopsy the subglottic lesion before visualization and ablate circumferentially with KTP laser' },
    ],
    correct: 'a',
    brief: 'Beard-distribution infantile hemangioma warrants airway evaluation before intubation (which can compress and obscure the lesion), first-line oral propranolol (2 mg/kg/day), and avoiding CO2/KTP laser in circumferential disease.',
    detailed:
      'Infantile hemangiomas in a "beard" distribution require airway evaluation for subglottic hemangioma, which classically presents with biphasic stridor in the left posterolateral subglottis (CR6 p.124). During bronchoscopy, intubation prior to visualization must be avoided because the endotracheal tube can compress and obscure the lesion (KJ Ch 47).\nOral propranolol (FDA-approved in 2008, typically dosed at 2 mg/kg/day divided TID; AAP 2019 guideline cites 2 to 3 mg/kg/day for at least 6 months and often to 12 months) is the first-line systemic therapy, though up to 50% of patients still require a procedure eventually (P25, PM-30584062). Endoscopic CO2 or KTP laser ablation should be avoided in circumferential subglottic hemangiomas because of the high risk of subglottic stenosis (KJ Ch 35).\nDiscrepancy: Reported rates of subglottic involvement in beard-distribution IH differ between Q p11 (up to 20%) and KJ Ch 47 (60%); the primary series by Orlow et al. (J Pediatr 1997;131:643-6, PM-9386676) found 10 of 16 (63%) beard-distribution patients had symptomatic airway involvement, matching KJ. Regardless of the exact percentage, beard distribution mandates airway evaluation.\nPearl: Beard-distribution IH means look in the airway before intubating (expect left posterolateral subglottis), start propranolol, and never circumferentially laser the subglottis.',
    explanationImage: 'images/oksat/congenital-neck-masses/subglottic-hemangioma.jpg',
    explanationImageAlt:
      'Two endoscopic subglottic views labeled A and B: A shows a rounded reddish-pink submucosal mass narrowing the subglottic lumen before treatment; B shows a widely patent subglottic airway with marked regression of the mass after propranolol therapy',
    concepts: ['infantile-hemangioma'],
    skoto: [
      'Pediatrics/Beard distribution infantile hemangiomas are associated with symptomatic subglottic hemangiomas requiring oral propranolol',
      'Pediatrics/Subglottic hemangiomas present as biphasic stridor in infants and respond to systemic oral propranolol',
      'Pediatrics/Oral propranolol is the first-line pharmacotherapy for proliferating infantile hemangiomas',
    ],
  },
  {
    id: 'q40',
    section: 'Vascular Anomalies',
    type: 'mcq',
    stem: 'What minimum number of cutaneous infantile hemangiomas triggers abdominal (liver) ultrasound screening for visceral involvement?',
    options: [
      { id: 'a', text: 'Two or more cutaneous lesions' },
      { id: 'b', text: 'Three or more cutaneous lesions' },
      { id: 'c', text: 'Five or more cutaneous lesions' },
      { id: 'd', text: 'Ten or more cutaneous lesions' },
    ],
    correct: 'c',
    brief: 'Five or more cutaneous infantile hemangiomas trigger abdominal (liver) ultrasound to screen for visceral hemangiomatosis.',
    detailed:
      'Multifocal cutaneous infantile hemangiomas are associated with visceral (most commonly hepatic) hemangiomas. Per Quintanilla-Dieck and Penn (Q p11) and the AAP 2019 Clinical Practice Guideline (Krowchuk et al., Pediatrics 2019, PM-30584062), five or more cutaneous infantile hemangiomas trigger abdominal (liver) ultrasound screening.\nSeparately, segmental facial infantile hemangiomas larger than 5 cm require evaluation for PHACE syndrome (posterior fossa anomalies, hemangiomas, arterial anomalies, cardiac/aortic coarctation, eye anomalies, and sternal clefting) via head imaging, ophthalmology, and cardiac evaluation (P25).\nDiscrepancy: KJ Ch 54 recommends suspecting visceral involvement at three or more cutaneous lesions, whereas Q p11 and the AAP 2019 guideline set the threshold at five or more; keyed to Q and AAP 2019.\nPearl: Five or more cutaneous infantile hemangiomas trigger abdominal (liver) ultrasound; a segmental facial IH larger than 5 cm triggers a PHACE workup (head MRI/MRA, ophthalmology, cardiology).',
    concepts: ['infantile-hemangioma'],
    skoto: ['Pediatrics/Infantile hemangiomas exhibit rapid neonatal proliferation followed by slow involution driven by GLUT-1 positivity'],
  },

  // ════════════════ OTHER MASSES & NODES ════════════════
  {
    id: 'q41',
    section: 'Other Masses & Nodes',
    type: 'mcq',
    stem: 'A 7-year-old presents with a lateral neck cyst tracking from the angle of the mandible toward the thoracic inlet immediately adjacent to the carotid sheath. What is the embryologic origin and required treatment of this lesion?',
    options: [
      { id: 'a', text: 'Second branchial pouch cyst; treated with doxycycline sclerotherapy', skoto: 'Pediatrics/Second branchial cleft anomalies represent the most common branchial anomaly situated anterior to the sternocleidomastoid' },
      { id: 'b', text: 'Fourth branchial pouch sinus; treated with endoscopic piriform cauterization', skoto: 'Pediatrics/Third and fourth branchial pouch anomalies present as recurrent left thyroid bed abscesses and piriform sinus fistulas' },
      { id: 'c', text: 'Anomalous foregut bronchogenic cyst; treated with observation alone' },
      { id: 'd', text: 'Third branchial pouch thymic cyst along the thymopharyngeal duct; treated with complete surgical excision' },
    ],
    correct: 'd',
    brief: 'Cervical thymic cysts arise from the third branchial pouch along the thymopharyngeal duct (angle of mandible to thoracic inlet, adjacent to the carotid sheath) and require complete surgical excision.',
    detailed:
      'The thymus derives from the inferior portion of the third pharyngeal pouch and descends along the thymopharyngeal duct from the angle of the mandible to the thoracic inlet, running adjacent to the carotid sheath (P23, Q p9). Failure of this duct to obliterate produces a cervical thymic cyst; two-thirds present in the first decade of life, and complete surgical excision is required (Q p9).\nBy contrast, cervical bronchogenic cysts arise from anomalous foregut development, occur near the suprasternal notch or lower neck with possible mediastinal extension, and can present with dyspnea, dysphagia, or abscess (Q p9).\nPearl: Angle of mandible to thoracic inlet along the carotid sheath is a third-pouch thymic cyst (complete excision); suprasternal notch or lower neck with mediastinal reach is a foregut bronchogenic cyst.',
    explanationImage: 'images/oksat/congenital-neck-masses/pouch-migration.png',
    explanationImageAlt:
      'Color-coded embryologic sequence from mid-6th week to 6 weeks, 7 weeks, and final position showing the migration of parathyroid III (red), parathyroid IV (blue), ultimobranchial body (orange), thymus (purple), and thyroid (black) along the pharynx and trachea into the lower neck and mediastinum',
    concepts: ['thymic-bronchogenic-ranula'],
    skoto: ['Pediatrics/Each branchial arch packages one nerve, one artery, one cartilage bar, and one muscle group'],
  },
  {
    id: 'q42',
    section: 'Other Masses & Nodes',
    type: 'recall',
    stem: 'Distinguish a simple ranula from a plunging ranula by muscle boundary, state the MRI and FNA fluid findings, and outline definitive surgical management.',
    answer: `• Anatomy: mucus-filled pseudocysts arising most often from the sublingual glands; a simple ranula stays in the floor of mouth, whereas a plunging ranula extends through the mylohyoid muscle into the neck
• Diagnosis: MRI is T1-hypointense and T2-hyperintense with peripheral wall enhancement; FNA confirms diagnosis by demonstrating amylase in the aspirated fluid
• Definitive treatment: intraoral evacuation combined with ipsilateral sublingual gland excision (marsupialization has high recurrence); complete excision of the pseudocyst wall is unnecessary
• Large or recurrent plunging ranulas: add a cervical incision to confirm diagnosis, place a neck drain, and apply a pressure dressing`,
    brief: 'A plunging ranula extends through the mylohyoid muscle from the sublingual gland; definitive treatment is intraoral evacuation plus ipsilateral sublingual gland excision rather than resecting the entire pseudocyst wall.',
    detailed:
      'Ranulas are mucus-filled floor-of-mouth pseudocysts arising most commonly from the sublingual glands (P24). A simple ranula remains confined to the floor of mouth, whereas a plunging ranula herniates through the mylohyoid muscle into the submandibular space and neck (P24). On MRI, ranulas are T1-hypointense and T2-hyperintense with peripheral wall enhancement, and FNA confirms the diagnosis by demonstrating amylase in the aspirated fluid (CR12 p.274).\nBecause a ranula is a pseudocyst fed by the sublingual gland, marsupialization carries high recurrence; definitive treatment is intraoral evacuation plus ipsilateral sublingual gland excision, and complete excision of the pseudocyst wall is unnecessary (P24). For large or recurrent plunging ranulas, a cervical incision is warranted to confirm diagnosis, place a neck drain, and apply a pressure dressing (P24).\nPearl: A plunging ranula is a pseudocyst fed by the sublingual gland—remove the gland (not the entire neck wall), confirm with FNA amylase if uncertain, and add a cervical drain for large or recurrent cases.',
    explanationImage: 'images/oksat/congenital-neck-masses/neck-mass-map.svg',
    explanationImageAlt:
      'Front and left lateral schematic neck outlines with numbered congenital mass locations, showing site 9 as a plunging ranula in the submandibular space and a key listing each site with its discriminating sign and next step',
    concepts: ['thymic-bronchogenic-ranula'],
    skoto: ['Head_and_Neck/Plunging ranula is a sublingual mucus extravasation pseudocyst herniating around the mylohyoid free edge'],
  },
  {
    id: 'q43',
    section: 'Other Masses & Nodes',
    type: 'mcq',
    stem: 'An infant presents with torticollis and a firm, nontender lateral neck mass confined within the midportion of the sternocleidomastoid muscle. What is the first-line treatment that resolves more than 90% of cases?',
    options: [
      { id: 'a', text: 'Urgent surgical excision of the involved sternocleidomastoid segment' },
      { id: 'b', text: 'Urgent physiotherapy and a home stretching program' },
      { id: 'c', text: 'Immediate open excisional biopsy before imaging' },
      { id: 'd', text: 'Multidrug antimycobacterial therapy for 6 to 12 months', skoto: 'Head_and_Neck/Nontuberculous mycobacterial lymphadenitis presents as a violaceous cervicofacial mass treated with complete surgical excision' },
    ],
    correct: 'b',
    brief: 'Fibromatosis colli (congenital muscular torticollis) presents as a firm mass in the midportion of the SCM and resolves in >90% of cases with urgent physiotherapy and home stretching.',
    detailed:
      'Fibromatosis colli (congenital muscular torticollis) is a benign fibrous proliferation confined within the midportion of the sternocleidomastoid muscle rather than anterior to it (KJ Ch 47). As with most pediatric neck masses, ultrasound is the preferred initial imaging modality because it is low cost, avoids ionizing radiation, and requires no sedation (P23).\nBecause more than 90% of cases resolve with urgent physiotherapy and a home stretching program, surgical excision or open biopsy is avoided (KJ Ch 47).\nPearl: Firm mid-SCM mass with torticollis in an infant is fibromatosis colli—confirm with ultrasound and start urgent physiotherapy and home stretching (>90% resolution without surgery).',
    explanationImage: 'images/oksat/congenital-neck-masses/neck-mass-map.svg',
    explanationImageAlt:
      'Front and left lateral schematic neck outlines with numbered congenital mass locations, showing site 11 as fibromatosis colli within the sternocleidomastoid muscle and a key listing each site with its discriminating sign and next step',
    concepts: ['fibromatosis-colli', 'imaging-choice'],
    skoto: ['Pediatrics/Fibromatosis coli presents as a benign neonatal sternocleidomastoid mass causing congenital muscular torticollis'],
  },
  {
    id: 'q44',
    section: 'Other Masses & Nodes',
    type: 'mcq',
    stem: 'A 3-year-old presents with a 5-week, minimally tender level II lateral neck mass, violaceous overlying skin, and minimal surrounding inflammation on ultrasound. Which causative organism is most likely?',
    options: [
      { id: 'a', text: 'Bartonella henselae (cat scratch disease)' },
      { id: 'b', text: 'Mycobacterium avium complex (nontuberculous mycobacteria)' },
      { id: 'c', text: 'Staphylococcus aureus' },
      { id: 'd', text: 'Acute viral upper respiratory pathogen' },
    ],
    correct: 'b',
    brief: 'Nontuberculous mycobacterial (NTM) cervical lymphadenitis is most commonly caused by Mycobacterium avium complex, favors level II nodes, and classically causes violaceous skin with minimal tenderness.',
    detailed:
      'Palpable cervical lymph nodes are present in 55% of children at well-child visits (normally up to 2 cm in toddlers and school-age children, rarely >1 cm in infants <1 year), and acute viral lymphadenopathy (<4 weeks) regresses by 4 to 6 weeks (P23). Acute bacterial lymphadenitis (such as S. aureus) is tender with marked surrounding inflammation; small suppurative abscesses (<2.2 cm) in stable children may trial IV antibiotics before I&D at 48 hours if unimproved (P23).\nNontuberculous mycobacterial (NTM) lymphadenitis—most frequently Mycobacterium avium complex (MAC)—presents indolently in level II nodes with minimally tender enlargement, violaceous overlying skin, and minimal surrounding ultrasound inflammation (P23, V-NTM Lymphadenitis). Cat scratch disease (Bartonella henselae) is the most common cause of chronic pediatric cervical lymphadenopathy overall, diagnosed by Bartonella antibody titers, and is self-limited (azithromycin hastens resolution) without violaceous skin necrosis (P23).\nPearl: Indolent level II node with violaceous skin and quiet surrounding tissue on ultrasound is NTM (MAC #1); cat scratch disease is the most common chronic pediatric adenopathy overall, diagnosed by titers, and resolves without surgery.',
    concepts: ['ntm-lymphadenitis'],
    skoto: ['Head_and_Neck/Nontuberculous mycobacterial lymphadenitis presents as a violaceous cervicofacial mass treated with complete surgical excision'],
  },
  {
    id: 'q45',
    section: 'Other Masses & Nodes',
    type: 'recall',
    stem: 'For localized pediatric NTM cervical lymphadenitis, state why a negative PPD does not exclude the diagnosis, the curative treatment of choice (and why I&D is avoided), and the antibiotic rules if medical therapy is used.',
    answer: `• PPD skin test: positive in only about 50% of patients (typically 5 to 15 mm induration), so a negative PPD cannot rule out NTM
• Primary treatment: complete surgical excision of all involved nodes is curative with a high cure rate; avoid incision and drainage because it risks a chronically draining fistula
• Medical therapy: if surgery is not chosen, use an infectious disease-directed multidrug regimen for at least 6 to 12 months; never use single-drug therapy, which promotes resistance`,
    brief: 'PPD is only ~50% sensitive in NTM; complete surgical excision is curative (avoid I&D due to chronic fistula risk), and medical therapy requires an ID-directed multidrug regimen for 6 to 12 months.',
    detailed:
      'In pediatric NTM cervical lymphadenitis, the PPD skin test is positive in only about 50% of patients (often 5 to 15 mm induration), so a negative result never excludes NTM (P23). Complete surgical excision of all involved nodes is the curative treatment of choice with a high cure rate, whereas incision and drainage must be avoided because it risks a chronically draining cutaneous fistula (KJ Ch 47, V-NTM Lymphadenitis).\nWhen medical therapy is used instead of excision, single-drug antibiotic therapy promotes resistance; an infectious disease specialist should direct a multidrug regimen for at least 6 to 12 months (P23, V-NTM Lymphadenitis).\nPearl: Never trust a negative PPD (~50% sensitivity) and never I&D an NTM node (fistula)—excise completely, or commit to 6 to 12 months of multidrug therapy.',
    concepts: ['ntm-lymphadenitis'],
    skoto: ['Head_and_Neck/Nontuberculous mycobacterial lymphadenitis presents as a violaceous cervicofacial mass treated with complete surgical excision'],
  },
  {
    id: 'q46',
    section: 'Other Masses & Nodes',
    type: 'mcq',
    stem: 'Cervical Level II is subdivided into IIa and IIb by which structure, and which nerve is the principal one at risk?',
    options: [
      { id: 'a', text: 'Divided by the internal jugular vein; the vagus nerve (CN X) is the principal nerve at risk' },
      { id: 'b', text: 'Divided by the omohyoid muscle; the hypoglossal nerve (CN XII) is the principal nerve at risk' },
      { id: 'c', text: 'Divided by the spinal accessory nerve (CN XI); CN XI itself is the principal nerve at risk' },
      { id: 'd', text: 'Divided by the carotid bifurcation; the facial nerve (CN VII) is the principal nerve at risk' },
    ],
    correct: 'c',
    brief: 'The spinal accessory nerve separates IIa (anterior) from IIb (posterior); CN XI is the key structure to identify and protect, with IIb dissection riskier.',
    detailed: 'Level II (upper jugular) runs from skull base to the hyoid, bounded laterally by the SCM and medially toward the carotid/hyoglossus, with the posterior belly of digastric superiorly. The spinal accessory nerve (CN XI) divides IIa (anteromedial to the nerve) from IIb (posterolateral, behind the nerve) — IIb sits in the nerve\'s descending path and is higher-risk. Other structures in/near the field: internal jugular vein (lateral, drains the chain, with the facial vein entering superiorly), vagus within the carotid sheath, common/internal carotid medially, and hypoglossal (CN XII) crossing anterior to the ICA. Identify CN XI early before nodal dissection.',
    explanationImage: 'images/oksat/congenital-neck-masses/neck-levels.png',
    explanationImageAlt:
      'Lateral neck line drawing with cervical lymph node levels labeled IA, IB, IIA, IIB, III, IV, VA, VB, VI, and VII relative to the mandible, sternocleidomastoid, digastric, omohyoid, and clavicle, with a dashed line separating IIA and IIB',
    concepts: ['level-ii-anatomy'],
    skoto: [
      'Head_and_Neck/Level II lymph nodes are anatomically divided into IIA and IIB by the spinal accessory nerve',
      'Head_and_Neck/The spinal accessory nerve is identified at the Erb point and anterior border of the SCM',
    ],
  },
  {
    id: 'q47',
    section: 'Other Masses & Nodes',
    type: 'mcq',
    stem: 'Injury to the spinal accessory nerve during Level IIb dissection produces:',
    options: [
      { id: 'a', text: 'Trapezius palsy: shoulder droop, weak abduction past 90°, and lateral scapular winging' },
      { id: 'b', text: 'Hypoglossal palsy: ipsilateral tongue deviation, dysarthria, and tongue hemiatrophy' },
      { id: 'c', text: 'Vagal palsy: hoarseness, weak cough, breathy dysphonia, and liquid aspiration' },
      { id: 'd', text: 'Sympathetic palsy: ipsilateral miosis, upper eyelid ptosis, and facial anhidrosis' },
    ],
    correct: 'a',
    brief: 'CN XI denervates trapezius; injury causes shoulder drop, weak abduction past 90°, and lateral scapular winging, not tongue or voice changes.',
    detailed: 'The spinal accessory nerve supplies the trapezius (and SCM); injury gives shoulder droop, pain, weakness abducting the arm above 90°, and lateral winging of the scapula. Protect it by exposing the posterior SCM border and identifying the nerve (emerging near the junction of the upper and middle third) before nodal dissection, then using blunt instruments to separate the node, ligating small feeders individually rather than avulsing the node. If a node is densely adherent to CN XI, partial excision is safer than risking permanent palsy — and should be documented. Tongue deviation = CN XII, hoarseness = CN X/vagus, the Horner triad = sympathetic chain.',
    concepts: ['level-ii-anatomy', 'node-excision'],
    skoto: [
      'Head_and_Neck/Level II lymph nodes are anatomically divided into IIA and IIB by the spinal accessory nerve',
      'Head_and_Neck/The spinal accessory nerve is identified at the Erb point and anterior border of the SCM',
    ],
  },
  {
    id: 'q48',
    section: 'Other Masses & Nodes',
    type: 'mcq',
    stem: 'Why is Horner syndrome an unlikely complication of a Level II node excision?',
    options: [
      { id: 'a', text: 'The cervical sympathetic chain lies outside the neck entirely, remaining strictly within the upper thorax' },
      { id: 'b', text: 'Horner syndrome results exclusively from spinal accessory nerve traction rather than sympathetic chain injury' },
      { id: 'c', text: 'Horner syndrome develops only after bilateral cervical nodal dissection, never after unilateral node excision' },
      { id: 'd', text: 'The sympathetic chain lies deep along the lower carotid sheath; injury implies dissection strayed past IIa–IIb' },
    ],
    correct: 'd',
    brief: 'Staying within Level IIa–IIb keeps you away from the deep cervical sympathetic chain; a post-op Horner suggests deeper/lower dissection than indicated.',
    detailed: 'Horner syndrome (ipsilateral miosis, ptosis, anhidrosis) follows injury to the cervical sympathetic chain, which runs deep along the carotid sheath, lower in the neck than the Level II nodal field. A correctly bounded Level IIa–IIb excision should not reach it, so a new Horner sign post-op is a warning that dissection extended too deep or too low (toward the carotid sheath/lower levels), with concern for deeper injury. Knowing the boundaries of the indicated dissection — here a single-node excision, not a modified radical neck dissection — is itself the safeguard.',
    concepts: ['level-ii-anatomy', 'node-excision'],
    skoto: [
      'Head_and_Neck/Level II lymph nodes are anatomically divided into IIA and IIB by the spinal accessory nerve',
      'Head_and_Neck/The carotid sheath is composed of all three layers of deep cervical fascia and forms a vertical neurovascular conduit',
    ],
  },
  {
    id: 'q49',
    section: 'Other Masses & Nodes',
    type: 'mcq',
    stem: 'A young child has chronic, calcified cervical nodes. Which infectious cause is most characteristic?',
    options: [
      { id: 'a', text: 'Acute Group A streptococcal lymphadenitis with tender, non-calcified nodal swelling' },
      { id: 'b', text: 'Nontuberculous (atypical) mycobacteria, with tuberculosis also classically calcifying' },
      { id: 'c', text: 'Epstein–Barr virus mononucleosis causing diffuse, reactive, non-calcified adenopathy', skoto: 'Pediatrics/Infectious mononucleosis with severe tonsillar hypertrophy requires systemic corticosteroids and avoidance of amoxicillin to prevent rash' },
      { id: 'd', text: 'Acute Staphylococcus aureus lymphadenitis with rapid suppuration and no calcification' },
    ],
    correct: 'b',
    brief: 'Chronic, calcified, often painless nodes in young children suggest nontuberculous mycobacteria (or TB); acute suppurative causes are staph/strep.',
    detailed: 'Calcification implies a chronic or healed granulomatous process. In children under ~5, nontuberculous mycobacteria (MAC, M. marinum) are the classic indolent cause — often a violaceous, minimally tender node that can fistulize; TB nodes characteristically calcify as well. Acute, tender, suppurative adenitis points to S. aureus or Group A strep, and EBV/CMV give reactive, non-calcified adenopathy. Other granulomatous/fungal causes (sarcoid, coccidioidomycosis, histoplasmosis) and treated lymphoma round out the calcified-node differential.',
    concepts: ['node-workup', 'ntm-lymphadenitis'],
    skoto: ['Head_and_Neck/Nontuberculous mycobacterial lymphadenitis presents as a violaceous cervicofacial mass treated with complete surgical excision'],
  },
  {
    id: 'q50',
    section: 'Other Masses & Nodes',
    type: 'mcq',
    stem: 'For a 16-year-old with a recurrent 1–1.5 cm calcified Level II node, which feature is reassuring, and what is the role of fine-needle aspiration (FNA)?',
    options: [
      { id: 'a', text: 'Rapid growth favors a benign node; FNA is mandatory before any excisional biopsy is planned' },
      { id: 'b', text: 'Matted, fixed nodes favor a benign cause; FNA replaces excisional biopsy as definitive care' },
      { id: 'c', text: 'Calcification, small size, and mobility favor benign disease; FNA is low-yield, so excise' },
      { id: 'd', text: 'Constitutional symptoms favor benign adenitis; observation alone suffices without tissue' },
    ],
    correct: 'c',
    brief: 'Calcified, small, mobile, recurrent nodes read as benign; FNA adds little for presumed benign recurrent adenitis, so excision provides both diagnosis and cure.',
    detailed: 'Reassuring features are calcification, size in the 1–1.5 cm range, mobility, and a recurrent rather than progressive course. Red flags (absent here) are rapid enlargement, matted/fixed nodes, constitutional symptoms (fever, weight loss, night sweats), multi-level involvement, and very young age with a firm painless node. FNA is most useful when malignancy suspicion is meaningful and would change management; for presumed benign recurrent adenitis it is low-yield and may miss the target, so proceeding to excisional biopsy gives definitive pathology and removes the recurrent focus in one step.',
    concepts: ['node-workup'],
    skoto: ['Head_and_Neck/Suspected cervical lymphoma requires excisional or core biopsy because cytology cannot assess architecture'],
  },
  {
    id: 'q51',
    section: 'Other Masses & Nodes',
    type: 'mcq',
    stem: 'If brisk bleeding is encountered from the internal jugular vein during node excision, the correct principle is:',
    options: [
      { id: 'a', text: 'Attempt immediate primary venous repair single-handed without first applying direct pressure' },
      { id: 'b', text: 'Ligate the common carotid artery proximally to dry the field before identifying the tear' },
      { id: 'c', text: 'Apply blind monopolar electrocautery deep in the bleeding wound to seal the venous wall' },
      { id: 'd', text: 'Apply pressure first; unilateral IJV ligation is safe, while carotid injury needs vascular backup' },
    ],
    correct: 'd',
    brief: 'Control with pressure; unilateral IJV ligation is tolerated via collateral drainage, but carotid injury is a call-for-help/maintain-pressure emergency, not a solo repair.',
    detailed: 'For IJV bleeding: direct pressure, identify the source, then control tributaries (e.g., facial vein) or, if the vein is transected, ligate proximally and distally — unilateral IJV ligation is tolerated through the contralateral IJV, external jugular, and vertebral collaterals (bilateral ligation, by contrast, risks raised ICP/cerebral edema). Prefer bipolar near nerves/vessels over monopolar. A main carotid injury is beyond a junior solo repair: keep your hand on it (maintain pressure), call anesthesia and vascular surgery immediately, and buy time.',
    concepts: ['node-excision'],
    skoto: ['Head_and_Neck/The carotid sheath is composed of all three layers of deep cervical fascia and forms a vertical neurovascular conduit'],
  },
  {
    id: 'q52',
    section: 'Other Masses & Nodes',
    type: 'mcq',
    stem: 'Routine post-operative surveillance after a Level II node excision centers on:',
    options: [
      { id: 'a', text: 'Immediate post-operative neck MRI for all patients, followed by routine imaging at 3 months' },
      { id: 'b', text: 'Serial neuro checks, wound/hematoma exams, and pathology; most nerve deficits resolve by 3 months' },
      { id: 'c', text: 'Lifelong annual contrast neck CT regardless of final pathology, without routine neurologic exams' },
      { id: 'd', text: 'Discharge with no scheduled follow-up once the patient leaves recovery with an intact voice' },
    ],
    correct: 'b',
    brief: 'Watch for bleeding/hematoma and nerve injury (CN XI, XII, X), confirm pathology, and reassess at 1–2 weeks and ~3 months; persistent deficits at 3 months suggest permanent injury.',
    detailed: 'Surveillance is clinical: assess shoulder elevation/abduction (CN XI), tongue protrusion (CN XII), voice and swallow (CN X), and the wound for hematoma — a neck hematoma can threaten the airway. Remove a drain at 24–48 h if placed, recheck the neuro exam at 1–2 weeks (delayed deficits from edema/hematoma), and review pathology to confirm the etiology. Most nerve injuries from edema/traction recover within 3 months; deficits persisting at 3 months suggest a permanent lesion. Routine imaging is reserved for suspected complication or recurrence.',
    concepts: ['node-excision'],
    skoto: ['Head_and_Neck/Postoperative neck hematoma after thyroidectomy or neck dissection requires emergent bedside wound opening for airway decompression'],
  },

  // ════════════════ SYNTHESIS CASES ════════════════
  {
    id: 'q53',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: 'A 6-year-old presents with a third episode of a left lower anterior neck abscess abutting the left thyroid lobe after two prior incisions and drainages; contrast CT shows gas bubbles inside the left thyroid bed. What do the left thyroid-bed location and intralesional gas signify?',
    options: [
      { id: 'a', text: 'An infected thyroglossal duct cyst that fistulized to the skin', skoto: 'Pediatrics/Thyroglossal duct cyst tract tracks from the foramen cecum through the hyoid bone to the anterior neck' },
      { id: 'b', text: 'A superinfected macrocystic lymphatic malformation', skoto: 'Pediatrics/Lymphatic malformations are slow-flow vascular anomalies classified into macrocystic and microcystic lesions' },
      { id: 'c', text: 'Nontuberculous mycobacterial lymphadenitis with secondary anaerobes', skoto: 'Head_and_Neck/Nontuberculous mycobacterial lymphadenitis presents as a violaceous cervicofacial mass treated with complete surgical excision' },
      { id: 'd', text: 'A third or fourth branchial pouch (piriform fossa) sinus tract' },
    ],
    correct: 'd',
    brief: 'Recurrent left-sided acute suppurative thyroiditis with gas bubbles along the tract on imaging is diagnostic of a third or fourth branchial pouch (piriform fossa) anomaly.',
    detailed:
      'Third and fourth branchial anomalies are uncommon (<2% of branchial anomalies), occur predominantly on the left side, and classically present in children as recurrent acute suppurative thyroiditis or left lower neck abscesses (Q p6, P23).\nGas bubbles along the tract on CT are diagnostic of a piriform fossa anomaly because they confirm communication with the pharynx (KJ Ch 47). Thyroglossal duct cysts sit in the midline near the hyoid (Q p4), lymphatic malformations show fluid-fluid levels on MRI without thyroid-bed air (P25), and NTM presents as an indolent violaceous level II or submandibular node (P23).\nPearl: Left-sided recurrent suppurative thyroiditis plus air in the thyroid bed is a third or fourth branchial pouch piriform sinus tract until proven otherwise.',
    explanationImage: 'images/oksat/congenital-neck-masses/branchial-tracts.svg',
    explanationImageAlt:
      'Left lateral neck schematic showing first, second, third, and fourth branchial cleft and pouch tracts relative to the sternocleidomastoid, carotid arteries, cranial nerves IX, X, XII, superior laryngeal nerve, piriform sinus, and thyroid lobe',
    concepts: ['case-recurrent-left-neck-abscess', 'third-fourth-pouch'],
    skoto: ['Pediatrics/Third and fourth branchial pouch anomalies present as recurrent left thyroid bed abscesses and piriform sinus fistulas'],
  },
  {
    id: 'q54',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient: 6-year-old with recurrent left thyroid-bed abscesses and gas along the left thyroid lobe on CT.) Which anatomic tract explains this presentation rather than a standard anterior-SCM branchial cleft excision?',
    options: [
      { id: 'a', text: 'Left third or fourth branchial pouch sinus opening into the piriform sinus' },
      { id: 'b', text: 'Second branchial cleft fistula tracking along the anterior SCM to the palatine tonsillar fossa', skoto: 'Pediatrics/Second branchial cleft anomalies represent the most common branchial anomaly situated anterior to the sternocleidomastoid' },
      { id: 'c', text: 'First branchial cleft Work Type II sinus tracking through the parotid to the external auditory canal', skoto: 'Pediatrics/First branchial cleft Work Type I and Type II anomalies require superficial parotidectomy with facial nerve dissection' },
      { id: 'd', text: 'Cervical thymic cyst tracking along the carotid sheath from the mandible to the thoracic inlet' },
    ],
    correct: 'a',
    brief: 'Left thyroiditis with thyroid-bed air points to a third or fourth pouch piriform sinus tract; defaulting to a second branchial cleft excision along the anterior SCM misses the piriform opening.',
    detailed:
      'Although second branchial arch anomalies account for 90% to 95% of cervical branchial cysts (Q p5), a second branchial cleft tract begins at the anterior border of the SCM, passes between the internal and external carotid arteries over CN IX and XII, and ends in the palatine tonsillar fossa—not the thyroid bed or piriform sinus (P23). Performing a standard anterior-SCM second-cleft excision here is the naive error that leaves the piriform tract behind.\nFirst branchial cleft anomalies lie above the hyoid near the parotid and EAC (Q p5, P23), and cervical thymic cysts track along the carotid sheath without a piriform air communication (Q p9).\nPearl: Do not default to a second branchial cleft excision just because second-arch anomalies are 90% to 95% of branchial cysts—left thyroiditis plus air points to the piriform sinus, not the tonsillar fossa.',
    explanationImage: 'images/oksat/congenital-neck-masses/branchial-tracts.svg',
    explanationImageAlt:
      'Left lateral neck schematic showing first, second, third, and fourth branchial cleft and pouch tracts relative to the sternocleidomastoid, carotid arteries, cranial nerves IX, X, XII, superior laryngeal nerve, piriform sinus, and thyroid lobe',
    concepts: ['case-recurrent-left-neck-abscess', 'third-fourth-pouch', 'second-cleft'],
    skoto: [
      'Pediatrics/Third and fourth branchial pouch anomalies present as recurrent left thyroid bed abscesses and piriform sinus fistulas',
      'Pediatrics/Second branchial cleft anomalies represent the most common branchial anomaly situated anterior to the sternocleidomastoid',
    ],
  },
  {
    id: 'q55',
    section: 'Synthesis Cases',
    type: 'recall',
    stem: '(Same patient: 6-year-old with a left thyroid-bed abscess and air from a third or fourth branchial pouch anomaly, now cooled down with antibiotics.) State the mandatory diagnostic step to confirm the internal opening, the preferred first-line definitive procedure, and the surgical salvage option for recurrence.',
    answer: `• Confirm internal opening: direct laryngoscopy to identify the opening in the left piriform sinus
• First-line definitive treatment: endoscopic cauterization of the piriform sinus opening
• Salvage for failure or recurrence: open neck excision with partial or hemithyroidectomy (required in 15% of patients in one systematic review)`,
    brief: 'Direct laryngoscopy confirms the piriform sinus opening, endoscopic cauterization is first-line definitive treatment, and open excision with partial or hemithyroidectomy is reserved for recurrence.',
    detailed:
      'Direct laryngoscopy is essential prior to surgery to confirm the internal opening in the piriform sinus (KJ Ch 47). Endoscopic cauterization of the piriform sinus opening is the preferred first-line definitive procedure, avoiding the morbidity of open neck dissection in most children (P23, CR6 p.123). Open excision with partial or hemithyroidectomy is reserved for failure or recurrence and was required in 15% of patients in one systematic review (P23).\nDiscrepancy: CR6 p.123, Q Best Practices, and P23 advocate endoscopic cauterization of the piriform sinus as first-line treatment (keyed here), whereas Q p6 main text states that fourth-arch anomalies require ipsilateral hemithyroidectomy for complete excision.\nPearl: Direct laryngoscopy plus endoscopic piriform cauterization first; reserve open excision with partial or hemithyroidectomy for failure.',
    explanationImage: 'images/oksat/congenital-neck-masses/branchial-tracts.svg',
    explanationImageAlt:
      'Left lateral neck schematic showing first, second, third, and fourth branchial cleft and pouch tracts relative to the sternocleidomastoid, carotid arteries, cranial nerves IX, X, XII, superior laryngeal nerve, piriform sinus, and thyroid lobe',
    concepts: ['case-recurrent-left-neck-abscess', 'third-fourth-pouch'],
    skoto: ['Pediatrics/Third and fourth branchial pouch anomalies present as recurrent left thyroid bed abscesses and piriform sinus fistulas'],
  },
  {
    id: 'q56',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: 'A 5-year-old presents with a painless midline infrahyoid neck mass that elevates with swallowing and tongue protrusion. What is the single best initial imaging study before surgery?',
    options: [
      { id: 'a', text: 'Contrast neck CT to evaluate carotid displacement and tract depth' },
      { id: 'b', text: 'Technetium-99m thyroid scan before any anatomic neck imaging' },
      { id: 'c', text: 'Neck ultrasound for cyst, hyoid relationship, and normal thyroid' },
      { id: 'd', text: 'Noncontrast neck MRI under general anesthesia for tissue detail' },
    ],
    correct: 'c',
    brief: 'Neck ultrasound is the best initial imaging study for a suspected pediatric thyroglossal duct cyst, delineating the cyst, hyoid relationship, and normal orthotopic thyroid gland.',
    detailed:
      'Ultrasonography is the preferred initial imaging modality for pediatric neck masses because it is low cost, avoids ionizing radiation, and requires no sedation (P23). For a suspected thyroglossal duct cyst, ultrasound specifically establishes three preoperative essentials: cyst character (thin walls and septations vs thick infected walls), relationship to the hyoid bone, and presence of a normal orthotopic thyroid gland (Q p4).\nRoutine preoperative thyroid function tests or nuclear medicine scans are no longer needed once ultrasound confirms a normal thyroid gland (P23). CT carries unnecessary radiation (Q p2), and MRI often requires sedation in young children (P23).\nPearl: Every suspected pediatric thyroglossal duct cyst starts with neck ultrasound—confirm cyst character, hyoid proximity, and a normal thyroid in its normal bed.',
    explanationImage: 'images/oksat/congenital-neck-masses/tgdc-ultrasound.jpg',
    explanationImageAlt:
      'Grayscale neck ultrasound showing a well-circumscribed anechoic midline cystic lesion with a thin internal linear septation indicated by a short white arrow and a deeper echogenic wall border indicated by a longer white arrow',
    concepts: ['case-midline-mass-thyroid', 'tgdc-dx', 'imaging-choice'],
    skoto: ['Pediatrics/Thyroglossal duct cyst tract tracks from the foramen cecum through the hyoid bone to the anterior neck'],
  },
  {
    id: 'q57',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient: 5-year-old with a midline infrahyoid mass rising on tongue protrusion.) Preoperative ultrasound shows a solid midline mass and no thyroid gland in the normal orthotopic bed. What is the appropriate next step in management?',
    options: [
      { id: 'a', text: 'Proceed with Sistrunk excision and start lifelong levothyroxine', skoto: 'Pediatrics/Sistrunk procedure resects the thyroglossal duct cyst with the central body of the hyoid bone and foramen cecum core' },
      { id: 'b', text: 'Withhold excision, obtain a Tc-99m sodium thyroid scan, and observe if asymptomatic and euthyroid' },
      { id: 'c', text: 'Administer radioactive iodine ablation to shrink the ectopic tissue' },
      { id: 'd', text: 'Perform simple cystectomy sparing the hyoid so thyroid tissue regenerates' },
    ],
    correct: 'b',
    brief: 'When no orthotopic thyroid is seen on ultrasound, withhold excision (ectopic thyroid is the sole thyroid in ~75% of cases), confirm function with a Tc-99m scan, and observe if asymptomatic and euthyroid.',
    detailed:
      'Ectopic thyroid tissue shows a 4:1 female-to-male predominance, occurs in 1:3,000 to 1:10,000 individuals, and represents the only functional thyroid tissue in approximately 75% of cases (Q p9). Excising a midline mass that contains the patient\'s sole functioning thyroid tissue causes permanent hypothyroidism and is therefore contraindicated (Q p4, V-Thyroglossal duct cyst - QA, V-Sistrunk procedure).\nA technetium-99m sodium thyroid scan determines whether the ectopic mass is the sole functioning thyroid tissue (Q p10). Asymptomatic, euthyroid patients require no treatment beyond surveillance; thyroid hormone replacement may slowly shrink a symptomatic mass, and radioiodine ablation is avoided in children (Q p10).\nPearl: Empty thyroid bed on ultrasound means stop the knife—obtain a Tc-99m scan, observe if euthyroid and asymptomatic, and avoid radioiodine in children.',
    explanationImage: 'images/oksat/congenital-neck-masses/thyroid-descent.png',
    explanationImageAlt:
      'Midsagittal line drawing of a child\'s head and neck showing the path of the thyroglossal duct from the tongue and foramen cecum past the hyoid bone and thyroid cartilage to the thyroid gland, with dashed circles marking lingual thyroid and two accessory thyroid sites',
    concepts: ['case-midline-mass-thyroid', 'ectopic-thyroid'],
    skoto: ['Pediatrics/Thyroglossal duct cyst tract tracks from the foramen cecum through the hyoid bone to the anterior neck'],
  },
  {
    id: 'q58',
    section: 'Synthesis Cases',
    type: 'recall',
    stem: 'Suppose instead that the 5-year-old\'s ultrasound confirmed a normal orthotopic thyroid gland and an uncomplicated midline thyroglossal duct cyst adjacent to the hyoid. Name the definitive operation, what is resected en bloc, the recurrence reduction from taking the central hyoid, and the bony landmark protecting CN XII.',
    answer: `• Operation: modified Sistrunk procedure (omitting foramen cecum pharyngotomy)
• En bloc specimen: cyst, associated tract, central one-third to one-half of the hyoid bone body (with a 1.0 to 1.5 cm central muscle cuff), and a suprahyoid core of tongue-base tissue
• Why take the central hyoid: the duct passes through the hyoid body in ~25% of cases; hyoid resection lowers recurrence by an order of magnitude from ~40–50% (simple excision) to ~5%
• Nerve protection: keep hyoid bone cuts and dissection medial to the lesser cornua to protect the hypoglossal nerves (CN XII)`,
    brief: 'A modified Sistrunk procedure removes the cyst, tract, central hyoid body, and tongue-base core en bloc medial to the lesser cornua, cutting recurrence from ~40–50% to ~5%.',
    detailed:
      'Because the thyroglossal duct passes through the hyoid body in approximately 25% of cases, leaving hyoid remnants is a primary cause of recurrence (V-Thyroglossal duct cyst - QA). The Sistrunk procedure (1920) removes the cyst, tract, central one-third to one-half of the hyoid bone body (with a 1.0 to 1.5 cm central muscle cuff), and a core of tissue to the tongue base in continuity; the modified Sistrunk omits foramen cecum pharyngotomy (Q p4, P23, V-Sistrunk procedure, V-thyroglossal duct cysts). Keeping hyoid cuts and dissection medial to the lesser cornua stays in the safe zone away from CN XII (V-thyroglossal duct cysts).\nDiscrepancy: Exact recurrence figures vary by series (P23 cites 46% vs 5.8%; CR6 p.126 cites ~40% vs ~5%; V-Sistrunk procedure cites 20–50% vs 2–5%); key the order-of-magnitude drop (~40–50% down to ~5%).\nPearl: Normal orthotopic thyroid confirmed means modified Sistrunk en bloc medial to the lesser cornua, cutting recurrence tenfold from ~40–50% to ~5%.',
    explanationImage: 'images/oksat/congenital-neck-masses/tgdc-sistrunk.svg',
    explanationImageAlt:
      'Two-panel midsagittal schematic of the tongue, hyoid bone, larynx, and thyroid: panel 1 shows the thyroglossal duct descent path from foramen cecum around the hyoid to the pyramidal lobe and cyst sites; panel 2 contrasts simple excision (leaving the hyoid loop) with the Sistrunk en bloc resection and shows a superior hyoid view with cuts medial to the lesser cornua',
    concepts: ['case-midline-mass-thyroid', 'sistrunk'],
    skoto: [
      'Pediatrics/Sistrunk procedure resects the thyroglossal duct cyst with the central body of the hyoid bone and foramen cecum core',
      'Pediatrics/Thyroglossal duct cyst tract tracks from the foramen cecum through the hyoid bone to the anterior neck',
    ],
  },
  {
    id: 'q59',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: 'At 28 weeks gestation, prenatal ultrasound identifies a large multiloculated cystic lateral fetal neck mass with polyhydramnios. Which next imaging study guides delivery planning, and what finding would favor a cervical teratoma over a lymphatic malformation?',
    options: [
      { id: 'a', text: 'Fetal CT; fluid-fluid levels favor teratoma', skoto: 'Pediatrics/Lymphatic malformations are slow-flow vascular anomalies classified into macrocystic and microcystic lesions' },
      { id: 'b', text: 'Repeat ultrasound at 38 weeks; T1 fat globules favor teratoma' },
      { id: 'c', text: 'Fetal percutaneous biopsy; gas bubbles along the thyroid lobe favor teratoma', skoto: 'Pediatrics/Third and fourth branchial pouch anomalies present as recurrent left thyroid bed abscesses and piriform sinus fistulas' },
      { id: 'd', text: 'Fetal MRI; internal calcifications favor teratoma' },
    ],
    correct: 'd',
    brief: 'After prenatal ultrasound identifies a large fetal neck mass with polyhydramnios, fetal MRI delineates airway anatomy for delivery planning; internal calcifications suggest a teratoma rather than a lymphatic malformation.',
    detailed:
      'Large fetal neck masses compressing the tracheoesophageal complex impair fetal swallowing, causing polyhydramnios, airway obstruction, and preterm labor (Q p2). Fetal head and neck masses are initially diagnosed with prenatal ultrasound, followed by fetal MRI to delineate specific anatomic findings and proximity to critical structures for delivery planning (Q p2, Q p10).\nInternal calcifications on imaging suggest a teratoma (Q p10), whereas lymphatic malformations show T2-hyperintense cystic spaces with fluid-fluid levels and no feeding or draining vessels (P25). Fetal CT adds ionizing radiation, and gas bubbles along the thyroid lobe indicate a piriform fossa sinus (KJ Ch 47).\nPearl: Giant fetal neck mass with polyhydramnios (impaired swallowing) calls for fetal MRI; internal calcifications point to teratoma, whereas fluid-fluid levels without feeding vessels point to a lymphatic malformation.',
    concepts: ['case-prenatal-neck-mass', 'prenatal-exit', 'lymphatic-malformation'],
    skoto: ['Pediatrics/Lymphatic malformations are slow-flow vascular anomalies classified into macrocystic and microcystic lesions'],
  },
  {
    id: 'q60',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same fetus: 28-week gestation with a giant multiloculated lateral neck mass and polyhydramnios.) Fetal MRI confirms marked tracheal compression. Which delivery strategy is indicated, and what maternal risks must be counseled?',
    options: [
      { id: 'a', text: 'EXIT procedure maintaining placental oxygen support; higher maternal blood loss and postoperative wound complications than standard cesarean' },
      { id: 'b', text: 'Standard vaginal delivery with immediate bedside tracheotomy after cord clamping; lower maternal blood loss than cesarean' },
      { id: 'c', text: 'Scheduled standard cesarean with immediate cord clamping; identical maternal blood loss to routine cesarean' },
      { id: 'd', text: 'EXIT procedure; maternal risks are identical to vaginal delivery and it is used almost exclusively for infantile hemangiomas', skoto: 'Pediatrics/Infantile hemangiomas exhibit rapid neonatal proliferation followed by slow involution driven by GLUT-1 positivity' },
    ],
    correct: 'a',
    brief: 'An EXIT procedure provides time for airway management on placental oxygen support, at the cost of higher maternal blood loss and postoperative wound complications compared with standard cesarean delivery.',
    detailed:
      'When fetal MRI shows airway compression from a giant fetal neck mass, the ex utero intrapartum treatment (EXIT) procedure provides time at delivery for airway management and neonatal resuscitation while the infant remains on placental oxygen support (Q p2). In a retrospective series of 31 giant prenatally diagnosed neck masses, EXIT was performed successfully in 58% (18 of 31), mostly for lymphatic malformations and teratomas (Q p2).\nCounseling must address maternal morbidity: EXIT carries higher maternal blood loss and increased postoperative wound complications compared with standard cesarean delivery (Q p2).\nPearl: Tracheal compression on fetal MRI warrants EXIT planning—placental bypass buys time for airway control, at the cost of higher maternal blood loss and wound complications.',
    concepts: ['case-prenatal-neck-mass', 'prenatal-exit'],
    skoto: ['Pediatrics/Lymphatic malformations are slow-flow vascular anomalies classified into macrocystic and microcystic lesions'],
  },
  {
    id: 'q61',
    section: 'Synthesis Cases',
    type: 'recall',
    stem: '(Same infant, delivered safely via EXIT; postnatal MRI confirms a lymphatic malformation.) Contrast postnatal management for (1) unilateral infrahyoid macrocystic (>2 cm) LM, (2) extensive suprahyoid microcystic (<2 cm) LM with mucosal involvement, and (3) a nonseptated posterior infrahyoid macrocyst.',
    answer: `• Unilateral infrahyoid macrocystic (>2 cm): responds well to sclerotherapy (doxycycline, bleomycin, ethanol, sodium tetradecyl sulfate, or OK-432/Picibanil) or surgery
• Extensive suprahyoid microcystic (<2 cm) with mucosal involvement: sirolimus (mTOR inhibitor; 27% blood/bone marrow toxicity rate); delay surgery and stage unilaterally rather than single-stage bilateral excision to reduce permanent macroglossia
• Nonseptated posterior infrahyoid macrocyst: can resolve spontaneously without treatment`,
    brief: 'Match postnatal LM therapy to cyst size and site: sclerotherapy or surgery for infrahyoid macrocysts, sirolimus (and staged unilateral surgery) for suprahyoid mucosal microcysts, and observation for nonseptated posterior infrahyoid macrocysts.',
    detailed:
      'Low-stage unilateral infrahyoid macrocystic (>2 cm) lymphatic malformations respond well to sclerotherapy (doxycycline, bleomycin, ethanol, sodium tetradecyl sulfate, or OK-432) or surgical excision (P25, Q p13). Extensive suprahyoid microcystic (<2 cm) lesions with mucosal involvement and recurrent inflammation are difficult to resect completely; sirolimus (an mTOR inhibitor, 27% blood/bone marrow toxicity) is a viable systemic option, and any bilateral suprahyoid surgery should be delayed and staged unilaterally to reduce permanent macroglossia (P25, Q p13).\nFinally, nonseptated, infrahyoid macrocystic lymphatic malformations in the posterior neck can resolve spontaneously without treatment (P25).\nPearl: Macrocystic (>2 cm) gets sclerotherapy, mucosal microcystic (<2 cm) gets sirolimus (watch CBC for 27% marrow toxicity), and unseptated posterior infrahyoid macrocysts may resolve on their own.',
    explanationImage: 'images/oksat/congenital-neck-masses/lm-depth-stage.svg',
    explanationImageAlt:
      'Schematic in two panels. Left: a macrocystic lymphatic malformation (a few large cysts under the skin, with a fluid level) beside a microcystic one (many small cysts infiltrating the mucosa), each with its treatment listed. Right: five neck outlines shading de Serres stages 1 to 5 by side and by level above or below the hyoid, with an arrow noting that higher stages are harder to treat.',
    concepts: ['case-prenatal-neck-mass', 'lm-treatment', 'lymphatic-malformation'],
    skoto: [
      'Pediatrics/Lymphatic malformations are slow-flow vascular anomalies classified into macrocystic and microcystic lesions',
      'Pediatrics/Bleomycin and OK-432 picibanil sclerotherapy provide targeted ablation of macrocystic lymphatic malformations',
    ],
  },
  {
    id: 'q62',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: 'A 2-year-old presents with a 6-week painless submandibular mass, thin violaceous overlying skin, no fever, and a normal chest film. What is the most likely organism class, and how should a negative PPD skin test be interpreted?',
    options: [
      { id: 'a', text: 'Staphylococcus aureus; a negative PPD rules out mycobacterial disease' },
      { id: 'b', text: 'Bartonella henselae; PPD is >95% sensitive for NTM so a negative test confirms cat scratch' },
      { id: 'c', text: 'Nontuberculous mycobacteria (most commonly MAC); a negative PPD does not rule out NTM' },
      { id: 'd', text: 'Acute viral lymphadenitis; violaceous skin signals imminent viral regression' },
    ],
    correct: 'c',
    brief: 'A 6-week painless node with thin violaceous skin in a toddler is classic for nontuberculous mycobacteria (most commonly MAC), and a negative PPD does not exclude it (~50% sensitivity).',
    detailed:
      'Nontuberculous mycobacterial (NTM) cervical lymphadenitis is most commonly caused by Mycobacterium avium complex (MAC) and presents indolently with minimally tender nodes, violaceous overlying skin, and minimal surrounding ultrasound inflammation (P23, V-NTM Lymphadenitis). Unlike acute tender bacterial lymphadenitis (S. aureus) or self-limited viral adenitis that regresses by 4 to 6 weeks, NTM persists and thins the overlying skin (P23, V-NTM Lymphadenitis).\nBecause the PPD skin test is positive in only about 50% of NTM patients (typically 5 to 15 mm induration), a negative PPD cannot rule out NTM (P23).\nPearl: Toddler with a 6-week painless submandibular node and thin violaceous skin is NTM (MAC #1); a negative PPD reflects ~50% sensitivity and never rules it out.',
    concepts: ['case-violaceous-node', 'ntm-lymphadenitis'],
    skoto: ['Head_and_Neck/Nontuberculous mycobacterial lymphadenitis presents as a violaceous cervicofacial mass treated with complete surgical excision'],
  },
  {
    id: 'q63',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient: 2-year-old with a localized, 6-week painless violaceous submandibular NTM node.) What is the definitive treatment of choice when excision is anatomically safe?',
    options: [
      { id: 'a', text: 'Bedside incision and drainage followed by 10 days of single-agent clarithromycin' },
      { id: 'b', text: 'Complete surgical excision of all involved nodes' },
      { id: 'c', text: 'IV antibiotics for 48 hours followed by needle aspiration alone' },
      { id: 'd', text: 'A 5-day course of azithromycin monotherapy' },
    ],
    correct: 'b',
    brief: 'Complete surgical excision of all involved nodes is the curative treatment of choice for localized pediatric NTM lymphadenitis; avoid incision and drainage because it risks a chronically draining fistula.',
    detailed:
      'For localized pediatric NTM cervical lymphadenitis, complete surgical excision of all involved nodes is the primary curative treatment of choice and offers a high cure rate (KJ Ch 47, V-NTM Lymphadenitis). Incision and drainage must be avoided because it risks creating a chronically draining cutaneous fistula (KJ Ch 47).\nIf medical therapy is chosen instead of surgery, single-drug antibiotic therapy promotes resistance, so an infectious disease-directed multidrug regimen is required for at least 6 to 12 months (P23, V-NTM Lymphadenitis). Short-course azithromycin monotherapy applies to cat scratch disease, not NTM (P23).\nPearl: For localized NTM nodes, excise completely—I&D creates a chronic fistula, and single-drug antibiotics breed resistance.',
    concepts: ['case-violaceous-node', 'ntm-lymphadenitis'],
    skoto: ['Head_and_Neck/Nontuberculous mycobacterial lymphadenitis presents as a violaceous cervicofacial mass treated with complete surgical excision'],
  },
  {
    id: 'q64',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient: 2-year-old with a violaceous submandibular NTM node.) At exploration, the node is densely adherent to overlying skin and sits immediately adjacent to the marginal mandibular branch of CN VII, making complete excision unsafe. What is the best alternative management?',
    options: [
      { id: 'a', text: 'Simple incision and drainage alone' },
      { id: 'b', text: 'Serial curettage' },
      { id: 'c', text: 'Observation without follow-up' },
      { id: 'd', text: 'Single-drug macrolide monotherapy' },
    ],
    correct: 'b',
    brief: 'When complete excision of an NTM node is unsafe due to dense skin adherence or proximity to the marginal mandibular branch of CN VII, serial curettage is an effective alternative.',
    detailed:
      'Complete surgical excision is the first-line curative treatment for localized NTM lymphadenitis, but submandibular (Level IB) nodes can lie close to the marginal mandibular branch of the facial nerve (CN VII), which supplies the lower-lip depressors (V-SMG excision - QA). When complete excision is not possible without risking nerve injury, serial curettage is another effective treatment (P23).\nSimple incision and drainage should be avoided because it leads to a chronically draining wound or fistula (P23, KJ Ch 47), and single-drug antibiotic therapy promotes resistance (P23).\nPearl: When an NTM node is too close to the marginal mandibular branch of CN VII for safe complete excision, choose serial curettage—never simple I&D or single-drug antibiotics.',
    concepts: ['case-violaceous-node', 'ntm-lymphadenitis'],
    skoto: [
      'Head_and_Neck/Nontuberculous mycobacterial lymphadenitis presents as a violaceous cervicofacial mass treated with complete surgical excision',
      'Head_and_Neck/Submandibular gland excision requires preservation of the marginal mandibular, lingual, and hypoglossal nerves',
    ],
  },
];

window.__MCQ_MODULE = { meta, DOMAINS, CONCEPTS, ITEMS };
