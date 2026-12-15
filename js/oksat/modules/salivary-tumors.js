(function () {
// ─────────────────────────────────────────────────────────────────────
// MODULE · Salivary Gland Tumors and Malignancy
// Self-Assessment · Head & Neck Oncology
// Companion module to the guide js/oksat/guides/salivary-tumors/.
// Brief: plans/quiz/2026-12-21-salivary-tumors.md. Every fact is a row of
// plans/quiz/claims/salivary-tumors.md; tags in [brackets] name its source.
// Faculty source: Andersen's chapters in Cohen & Clayman, Atlas of Head &
// Neck Surgery (2011) Ch 24, 25, 27 [AND24/25/27], updated by the owner
// [OWN]. Conflicts are keyed per the brief §2 and noted under Discrepancy:.
// Figures: purpose-drawn schematic SVGs in images/oksat/salivary-tumors/, plus
// histology, diagram and MRI images reproduced from Alisa Phillips' resident
// review deck (December 2026) with the owner's permission [RRP]; their original
// sources are not credited in the deck. The deck's clinical photo is not used.
// Draft: nothing here is clinically vetted.
// Schema: { meta, DOMAINS, CONCEPTS, ITEMS }
// ─────────────────────────────────────────────────────────────────────

const meta = {
  id: 'salivary-tumors',
  draft: true,
  title: 'Salivary Gland\nTumors and Malignancy',
  subtitle:
    'Working up a salivary mass, the benign and malignant tumors that get tested, staging, Andersen\'s parotidectomy, parapharyngeal and submandibular surgery, facial nerve and neck decisions, adjuvant therapy, complications, and four synthesis cases.',
  kicker: 'Self-Assessment · Head & Neck Oncology',
  sources: [
    'Andersen PE. Superficial Parotidectomy (Ch 24), Submandibular Gland Excision (Ch 25), Parapharyngeal Space Tumor (Ch 27). In: Cohen JI, Clayman GL, eds. Atlas of Head & Neck Surgery. Saunders; 2011 [AND24, AND25, AND27]',
    'Owner update on Dr. Andersen\'s current practice (facial nerve monitoring), 2026-12-14 [OWN]',
    'Salivary Gland Disease & Surgery, OHSU resident review deck (Colcord, 2024) [RR]',
    'Cummings Review of Otolaryngology (2017), Ch 5, pp. 99-102 [CR5]',
    'Cummings Pediatric Otolaryngology (2021), Ch 24, Salivary Gland Disease in Children [P24]',
    'Geiger JL et al. Management of salivary gland malignancy: ASCO guideline. J Clin Oncol 2021;39:1909-41 [A21]',
    'AJCC Cancer Staging Manual, 8th ed., major salivary glands [AJCC8]',
    'Skalova A et al. Update from the 5th ed. of the WHO classification: salivary glands. Head Neck Pathol 2022;16:40-53 [WHO22]',
    'Milan System for Reporting Salivary Gland Cytopathology, 2nd ed. (2023) [MIL2]',
    'Albergotti WG et al. Extracapsular dissection for benign parotid tumors: meta-analysis. Laryngoscope 2012;122:1954-60 [ALB12]',
    'Salzano G et al. Extracapsular dissection vs superficial parotidectomy for pleomorphic adenoma: meta-analysis. Med Sci 2025;13:104 [ECD]',
    'Armstrong JG et al. Elective treatment of the neck in major salivary gland cancer. Cancer 1992;69:615-9 [ARM92]',
    'Boon E et al. 177 salivary duct carcinoma patients. Int J Cancer 2018;143:758-66 [BOON18]',
    'Update on salivary gland surgery (review), PMC13518466 [UPD]',
    'Phillips A. Salivary glands, OHSU resident review (Jeopardy deck), December 2026; cites Cummings, Spiro, and series from the Cleveland Clinic and Ruohoalho et al. Histology, diagram and MRI figures reproduced from the deck [RRP]',
    'Owner sk.oto note: Salivary gland neoplasms (benign and malignant tables; unvetted) [SGN]',
    'Owner sk.oto note: Parotid pathology prep for Clayburgh, Q&A (unvetted) [CLAY]',
  ],
};

const DOMAINS = {
  approach:   { label: 'Approach to a Salivary Mass',     color: '#8B6F47', hex: 'rgba(139,111,71,0.13)' },
  benign:     { label: 'Benign Tumors',                   color: '#4E6B4A', hex: 'rgba(78,107,74,0.14)' },
  malignant:  { label: 'Malignant Tumors',                color: '#8C2F22', hex: 'rgba(140,47,34,0.12)' },
  operation:  { label: 'The Operation',                   color: '#2C5454', hex: 'rgba(44,84,84,0.14)' },
  aftercare:  { label: 'Nerve, Neck, RT & Complications', color: '#3F5A7A', hex: 'rgba(63,90,122,0.14)' },
  cases:      { label: 'Synthesis Cases',                 color: '#6E4A6B', hex: 'rgba(110,74,107,0.14)' },
};

const CONCEPTS = {
  // approach
  'anatomy-physiology':  { label: 'Secretomotor Wiring',          domain: 'approach' },
  'epidemiology':        { label: 'Gland Size & Rule of 80s',     domain: 'approach' },
  'red-flags':           { label: 'Malignancy Red Flags',         domain: 'approach' },
  'fna-imaging':         { label: 'FNA, Milan & Imaging',         domain: 'approach' },
  'pps':                 { label: 'Parapharyngeal Space',         domain: 'approach' },
  'pediatric':           { label: 'Salivary Masses in Children',  domain: 'approach' },
  // benign
  'pleomorphic-adenoma': { label: 'Pleomorphic Adenoma',          domain: 'benign' },
  'warthin':             { label: 'Warthin Tumor',                domain: 'benign' },
  'other-benign':        { label: 'Monomorphic Adenomas & Cysts', domain: 'benign' },
  // malignant
  'mec':                 { label: 'Mucoepidermoid Carcinoma',     domain: 'malignant' },
  'acc':                 { label: 'Adenoid Cystic Carcinoma',     domain: 'malignant' },
  'low-grade-others':    { label: 'Acinic, Polymorphous, Secretory', domain: 'malignant' },
  'high-grade':          { label: 'Duct Carcinoma & Ca ex PA',    domain: 'malignant' },
  'secondary':           { label: 'Metastatic SCC & Lymphoma',    domain: 'malignant' },
  'staging-prognosis':   { label: 'Staging & Prognosis',          domain: 'malignant' },
  // operation
  'setup':               { label: 'Setup, Monitoring, Incision',  domain: 'operation' },
  'safe-zones':          { label: 'Fast and Safe Zones',          domain: 'operation' },
  'trunk-id':            { label: 'Finding the Trunk',            domain: 'operation' },
  'extent':              { label: 'Extent of Parotidectomy',      domain: 'operation' },
  'pps-surgery':         { label: 'Parapharyngeal Surgery',       domain: 'operation' },
  'submandibular-minor': { label: 'Submandibular Excision',       domain: 'operation' },
  // aftercare
  'nerve-management':    { label: 'Keep or Take the Nerve',       domain: 'aftercare' },
  'neck-adjuvant':       { label: 'Neck & Adjuvant Therapy',      domain: 'aftercare' },
  'complications':       { label: 'Frey, First Bite, Weakness',   domain: 'aftercare' },
  'recurrent-pa':        { label: 'Recurrent Pleomorphic Adenoma', domain: 'aftercare' },
  // cases
  'case-tail-mass':      { label: 'Case: Smoker\'s Tail Mass',    domain: 'cases' },
  'case-pa-recurrence':  { label: 'Case: Nodules in the Scar',    domain: 'cases' },
  'case-paretic':        { label: 'Case: Mass With a Weak Lip',   domain: 'cases' },
  'case-pps':            { label: 'Case: Tonsil Bulge',           domain: 'cases' },
};

const IMG_TRUNK = 'images/oksat/salivary-tumors/trunk-map.svg';
const ALT_TRUNK = 'Lateral schematic of the right parotid region: tragal pointer, tympanomastoid suture, mastoid tip, posterior belly of digastric and the facial nerve trunk, with fast-and-safe strips and the slow zone at the trunk.';
const IMG_PPS = 'images/oksat/salivary-tumors/pps-compartments.svg';
const ALT_PPS = 'Axial schematic of the parapharyngeal space: prestyloid tumor pushing the internal carotid posteriorly, poststyloid tumor pushing it anteriorly, and a deep lobe dumbbell through the stylomandibular tunnel.';
const IMG_EXTENT = 'images/oksat/salivary-tumors/parotidectomy-extent.svg';
const ALT_EXTENT = 'Five small diagrams of parotid resection extent from extracapsular dissection through partial superficial, superficial, total and radical parotidectomy, relative to the facial nerve plane.';

const SK = {
  petrosal: 'Otology/The greater and lesser petrosal nerves function as parasympathetic couriers connecting middle ear nerves to the lacrimal and parotid glands',
  pa: 'Head_and_Neck/Pleomorphic adenoma requires superficial parotidectomy with a cuff of normal tissue to prevent pseudopod recurrence',
  warthin: 'Head_and_Neck/Warthin tumor presents as a cystic parotid neoplasm associated with smoking and bilateral occurrence',
  mec: 'Head_and_Neck/Mucoepidermoid carcinoma is graded by AFIP Brandwein criteria and driven by CRTC1-MAML2 translocation',
  acc: 'Head_and_Neck/Adenoid cystic carcinoma exhibits prominent perineural invasion and late distant hematogenous metastasis',
  acinic: 'Head_and_Neck/Acinic cell carcinoma presents as an indolent low-grade parotid neoplasm with serous acinar differentiation',
  clear: 'Head_and_Neck/Salivary clear cell neoplasms comprise a challenging diagnostic spectrum characterized by distinct immunohistochemical profiles and recurrent gene fusions',
  cexpa: 'Head_and_Neck/Carcinoma ex pleomorphic adenoma arises from longstanding benign mixed tumors and is stratified by capsular invasion into noninvasive, minimally invasive, and widely invasive subtypes',
  sdc: 'Head_and_Neck/Salivary duct carcinoma is an aggressive high-grade malignancy expressing androgen receptors and HER2',
  frey: 'Head_and_Neck/Frey syndrome results from aberrant auriculotemporal reinnervation of sweat glands after parotidectomy',
  freyTx: 'Head_and_Neck/Intradermal botulinum toxin and topical aluminum chloride treat symptomatic Frey syndrome',
  sp: 'Head_and_Neck/Superficial parotidectomy dissects the facial nerve branches to resect the lateral salivary lobe',
  total: 'Head_and_Neck/Total parotidectomy with facial nerve sacrifice is indicated for direct malignant nerve invasion',
  trunk: 'Head_and_Neck/The facial nerve main trunk is localized using the tragal pointer, tympanomastoid suture, and digastric ridge',
  graft: 'Head_and_Neck/Immediate facial nerve grafting with the great auricular or sural nerve restores facial reanimation',
  smg: 'Head_and_Neck/Submandibular gland excision requires preservation of the marginal mandibular, lingual, and hypoglossal nerves',
  ppsPyramid: 'Head_and_Neck/The parapharyngeal space is an inverted pyramid connecting peritonsillar, masticator, parotid, and retropharyngeal spaces',
  ppsVectors: 'Head_and_Neck/Parapharyngeal space fat and styloid process displacement vectors localize deep neck masses and differentiate parotid, neurogenic, and mucosal lesions',
  cscc: 'Head_and_Neck/High-risk cutaneous squamous cell carcinoma drains first to parotid and perifacial nodal basins',
  sjogren: 'Head_and_Neck/Sjogren syndrome causes autoimmune sicca with parotid enlargement and markedly elevated MALT lymphoma risk',
  hiv: 'Head_and_Neck/Head and neck manifestations of HIV encompass Kaposi sarcoma, benign lymphoepithelial cysts of the parotid, and opportunistic infections',
  hemangioma: 'Pediatrics/Infantile hemangiomas exhibit rapid neonatal proliferation followed by slow involution driven by GLUT-1 positivity',
};

const ITEMS = [

  // ════════════════ APPROACH TO A SALIVARY MASS ════════════════

  {
    id: 'q1',
    section: 'Approach to a Salivary Mass',
    type: 'recall',
    stem: 'Trace the parasympathetic secretomotor pathway to the parotid gland, from the brainstem to the gland.',
    answer:
      '• Inferior salivatory nucleus\n• Glossopharyngeal nerve (CN IX)\n• Tympanic (Jacobson) nerve across the promontory, then the lesser petrosal nerve\n• Otic ganglion (synapse)\n• Auriculotemporal nerve (V3) to the parotid',
    brief: 'Inferior salivatory nucleus, CN IX, Jacobson nerve, lesser petrosal nerve, otic ganglion, auriculotemporal nerve.',
    detailed:
      'Parasympathetic fibers drive high-volume watery saliva; sympathetic fibers give a low-volume, protein-rich secretion [RR]. The parotid\'s parasympathetics leave the inferior salivatory nucleus with CN IX, cross the middle ear as the tympanic (Jacobson) nerve, become the lesser petrosal nerve, synapse in the otic ganglion, and reach the gland with the auriculotemporal nerve [RR].\nPearl: Frey syndrome is these same fibers regrowing into sweat glands, which is why tympanic neurectomy is one of its treatments [RR].',
    explanationImage: 'images/oksat/salivary-tumors/parotid-secretomotor.webp',
    explanationImageAlt: 'Line diagram of the parotid secretomotor path: CN IX gives the tympanic nerve and lesser petrosal nerve to the otic ganglion, which sends fibers with V3 (auriculotemporal) to the parotid gland.',
    concepts: ['anatomy-physiology'],
    skoto: [SK.petrosal],
  },
  {
    id: 'q2',
    section: 'Approach to a Salivary Mass',
    type: 'mcq',
    stem: 'Which pathway carries parasympathetic secretomotor fibers to the submandibular gland?',
    options: [
      { id: 'a', text: 'Superior salivatory nucleus, chorda tympani, lingual nerve, submandibular ganglion' },
      { id: 'b', text: 'Inferior salivatory nucleus, lesser petrosal nerve, otic ganglion, auriculotemporal nerve' },
      { id: 'c', text: 'Superior salivatory nucleus, greater petrosal nerve, pterygopalatine ganglion, zygomatic nerve' },
      { id: 'd', text: 'Inferior salivatory nucleus, glossopharyngeal nerve, hypoglossal nerve' },
    ],
    correct: 'a',
    brief: 'Superior salivatory nucleus, chorda tympani (CN VII), lingual nerve, submandibular ganglion.',
    detailed:
      'The submandibular and sublingual glands receive parasympathetics from the superior salivatory nucleus via the chorda tympani, which rides the lingual nerve to the submandibular ganglion [RR]. Option b is the parotid pathway [RR]. The submandibular glands make most resting saliva (about 70%), the parotids about 25% [RR].\nPearl: In submandibular gland excision the ganglion is the strand you divide to let the lingual nerve rise out of the field [AND25].',
    concepts: ['anatomy-physiology'],
    skoto: [SK.smg],
  },
  {
    id: 'q3',
    section: 'Approach to a Salivary Mass',
    type: 'mcq',
    stem: 'A salivary neoplasm of equal size could arise in any of these sites. In which is it most likely to be malignant?',
    options: [
      { id: 'a', text: 'Superficial lobe of the parotid' },
      { id: 'b', text: 'Minor salivary gland of the hard palate' },
      { id: 'c', text: 'Deep lobe of the parotid' },
      { id: 'd', text: 'Submandibular gland' },
    ],
    correct: 'b',
    brief: 'The smaller the gland, the more likely its tumor is malignant; minor gland tumors are mostly malignant.',
    detailed:
      'As gland size decreases, the proportion of malignant tumors increases [RR]. The parotid holds about 70% of salivary tumors, about 75% of them benign; the submandibular gland about 22%, about 57% benign; minor glands about 8%, mostly malignant [CR5]. Salivary tumors are 3 to 10% of head and neck neoplasms [RR].\nCaveat: the minor-gland percentage in CR5 is misprinted, so the direction is tested, not the number.\nPearl: Parotid, submandibular, minor: each step down in size is a step up in malignancy.',
    concepts: ['epidemiology'],
  },
  {
    id: 'q4',
    section: 'Approach to a Salivary Mass',
    type: 'mcq',
    stem: 'Which statement about the "rule of 80s" for parotid tumors is false?',
    options: [
      { id: 'a', text: '80% of parotid tumors are benign' },
      { id: 'b', text: '80% of benign parotid tumors are pleomorphic adenomas' },
      { id: 'c', text: '80% of parotid pleomorphic adenomas lie in the deep lobe' },
      { id: 'd', text: '80% of untreated pleomorphic adenomas remain benign' },
    ],
    correct: 'c',
    brief: '80% of parotid pleomorphic adenomas lie in the superficial lobe, not the deep lobe.',
    detailed:
      'The rule of 80s: 80% of parotid tumors are benign; 80% of those are pleomorphic adenomas; 80% of pleomorphic adenomas are in the parotid; 80% of parotid pleomorphic adenomas are in the superficial lobe; 80% of untreated pleomorphic adenomas stay benign [RR].\nPearl: The superficial lobe (lateral to the nerve) is where most tumors live, which is why superficial parotidectomy is the workhorse operation.',
    concepts: ['epidemiology', 'pleomorphic-adenoma'],
    skoto: [SK.pa],
  },
  {
    id: 'q5',
    section: 'Approach to a Salivary Mass',
    type: 'mcq',
    stem: 'A 58-year-old has a 2-cm parotid mass. Which finding most strongly suggests malignancy?',
    options: [
      { id: 'a', text: 'Slow growth over three years' },
      { id: 'b', text: 'Painless presentation' },
      { id: 'c', text: 'Mobility on palpation' },
      { id: 'd', text: 'Ipsilateral facial nerve weakness' },
    ],
    correct: 'd',
    brief: 'Facial nerve weakness is a red flag; painlessness does not argue against cancer.',
    detailed:
      'Most malignant salivary tumors present only as a painless mass, so absence of pain is not reassuring [CR5]. Red flags are pain, facial nerve weakness, fixation to skin or deep tissue, and cervical nodes; for submandibular tumors add tongue weakness or numbness [CR5].\nPearl: Painless does not mean benign; a weak face next to a parotid mass means cancer is likely.',
    concepts: ['red-flags'],
  },
  {
    id: 'q6',
    section: 'Approach to a Salivary Mass',
    type: 'mcq',
    stem: 'A patient with a parotid mass also has hoarseness, palatal asymmetry, and ipsilateral ptosis. Where has the tumor extended?',
    options: [
      { id: 'a', text: 'Deep lobe into the parapharyngeal space' },
      { id: 'b', text: 'Masseter and buccal space' },
      { id: 'c', text: 'External auditory canal' },
      { id: 'd', text: 'Overlying skin of the cheek' },
    ],
    correct: 'a',
    brief: 'Lower cranial nerve and sympathetic deficits mean deep lobe or parapharyngeal extension.',
    detailed:
      'Deep lobe or parapharyngeal involvement can cause reduced gag and aspiration (IX, X), palatal asymmetry, hoarseness and dysphagia (X), shoulder weakness (XI), tongue atrophy (XII), and ptosis from the sympathetic chain [CR5].\nPearl: Examine the oropharynx and cranial nerves IX to XII in every parotid mass; the deep lobe hides behind the mandible.',
    concepts: ['red-flags', 'pps'],
    skoto: [SK.ppsPyramid],
  },
  {
    id: 'q7',
    section: 'Approach to a Salivary Mass',
    type: 'mcq',
    stem: 'In which patient is fine-needle aspiration of a parotid mass most likely to change management?',
    options: [
      { id: 'a', text: 'A fit 45-year-old with a 2-cm mobile superficial mass already booked for parotidectomy' },
      { id: 'b', text: 'A 70-year-old with a parotid mass and diffuse adenopathy suggesting lymphoma' },
      { id: 'c', text: 'Any patient, because FNA is required before every parotidectomy' },
      { id: 'd', text: 'A patient whose MRI shows a small, clearly benign-appearing lesion' },
    ],
    correct: 'b',
    brief: 'FNA earns its place when the result could avoid surgery: lymphoma, inflammation, metastasis, or a high-risk patient.',
    detailed:
      'Batsakis: FNA is most useful when a neoplasm is unlikely (children), when sialadenitis or systemic disease is likely, when metastasis is suspected, or when surgery is high-risk; otherwise it can be deferred [RR]. FNA spares surgery for lymphoma and inflammatory masses and helps counseling and planning; there is no evidence of needle-track seeding [CR5]. When cancer is suspected, ASCO recommends FNA or core biopsy, with core if FNA is inadequate [A21].\nPearl: FNA informs; it rarely decides whether a mobile parotid mass comes out.',
    concepts: ['fna-imaging'],
  },
  {
    id: 'q8',
    section: 'Approach to a Salivary Mass',
    type: 'mcq',
    stem: 'Salivary FNA is better at calling benign than malignant tumors. Which pair is a classic cytologic look-alike?',
    options: [
      { id: 'a', text: 'Warthin tumor and salivary duct carcinoma' },
      { id: 'b', text: 'Pleomorphic adenoma and lymphoma' },
      { id: 'c', text: 'Basal cell adenoma and adenoid cystic carcinoma' },
      { id: 'd', text: 'Lipoma and acinic cell carcinoma' },
    ],
    correct: 'c',
    brief: 'Basal cell adenoma vs adenoid cystic carcinoma; also duct obstruction vs MEC and oncocytic lesions vs acinic cell carcinoma.',
    detailed:
      'Cytologic look-alike pairs include basal cell adenoma vs adenoid cystic carcinoma, duct obstruction vs mucoepidermoid carcinoma, and oncocytic lesions vs acinic cell carcinoma [CR5]. Salivary FNA is about 73% sensitive and 91% specific for benign vs malignant, but only about 48% accurate for the exact type [RR].\nPearl: A basaloid FNA leaves adenoid cystic carcinoma on the table; plan the operation accordingly.',
    concepts: ['fna-imaging'],
  },
  {
    id: 'q9',
    section: 'Approach to a Salivary Mass',
    type: 'mcq',
    stem: 'A parotid FNA is reported under the Milan system as "salivary gland neoplasm of uncertain malignant potential" (SUMP). About what risk of malignancy does that category carry?',
    options: [
      { id: 'a', text: 'Under 3%' },
      { id: 'b', text: 'About 15%' },
      { id: 'c', text: 'About 35%' },
      { id: 'd', text: 'Over 98%' },
    ],
    correct: 'c',
    brief: 'About 35%: it is a neoplasm, and one in three proves malignant, so it is resected.',
    detailed:
      'Milan 2nd edition risks of malignancy: non-diagnostic 15%, non-neoplastic 11%, atypia of undetermined significance 30%, benign neoplasm under 3%, SUMP 35%, suspicious for malignancy 83%, malignant over 98% [MIL2]. ASCO asks for a risk-stratified (Milan) report [A21].\nPearl: Benign neoplasm is the only category with a risk near zero; SUMP is a neoplasm that still needs the operation.',
    concepts: ['fna-imaging'],
  },
  {
    id: 'q10',
    section: 'Approach to a Salivary Mass',
    type: 'mcq',
    stem: 'A 66-year-old smoker has bilateral parotid masses that are bright on T2 MRI and do not enhance. What is the most likely diagnosis?',
    options: [
      { id: 'a', text: 'Pleomorphic adenoma' },
      { id: 'b', text: 'Mucoepidermoid carcinoma' },
      { id: 'c', text: 'Acinic cell carcinoma' },
      { id: 'd', text: 'Warthin tumor' },
    ],
    correct: 'd',
    brief: 'Bilateral, high T2 and non-enhancing in a smoker: Warthin tumor.',
    detailed:
      'MRI patterns: bilateral high-T2 non-enhancing lesions favor Warthin; a unilateral high-T2 enhancing lesion favors pleomorphic adenoma; intermediate to low T2 favors malignancy [CR5]. Warthin tumor is linked to smoking, multifocal in up to 20%, and bilateral in about 10% [RRP] [OWN]. MRI is the modality of choice for a palpable lesion or suspected neoplasm; CT suits inflammatory disease [RR].\nPearl: Bright T2 is benign-leaning; dark T2 is the worry.',
    concepts: ['fna-imaging', 'warthin'],
    skoto: [SK.warthin],
  },
  {
    id: 'q11',
    explanationImage: IMG_PPS,
    explanationImageAlt: ALT_PPS,
    section: 'Approach to a Salivary Mass',
    type: 'mcq',
    stem: 'MRI of a parapharyngeal space mass shows the internal carotid artery displaced posteriorly. Which lesion is most likely?',
    options: [
      { id: 'a', text: 'Deep lobe pleomorphic adenoma' },
      { id: 'b', text: 'Carotid body paraganglioma' },
      { id: 'c', text: 'Vagal schwannoma' },
      { id: 'd', text: 'Vagal paraganglioma' },
    ],
    correct: 'a',
    brief: 'A prestyloid tumor pushes the carotid back; most are salivary, usually deep lobe pleomorphic adenoma.',
    detailed:
      'Prestyloid tumors push the internal carotid posteriorly and are mostly benign salivary tumors; poststyloid tumors push it anteriorly and are mostly paragangliomas and nerve sheath tumors [AND27]. Among poststyloid lesions, schwannomas enhance and paragangliomas show flow voids (salt and pepper) [CR5]. MRI is preferred; FNA is often inconclusive and not mandatory [AND27].\nPearl: Carotid pushed back, think salivary; carotid pushed forward, think nerve or paraganglion.',
    concepts: ['pps'],
    skoto: [SK.ppsVectors],
  },
  {
    id: 'q12',
    explanationImage: IMG_PPS,
    explanationImageAlt: ALT_PPS,
    section: 'Approach to a Salivary Mass',
    type: 'mcq',
    stem: 'A deep lobe parotid tumor extends into the parapharyngeal space with a dumbbell shape. Which structure forms the waist of the dumbbell?',
    options: [
      { id: 'a', text: 'Sphenomandibular ligament' },
      { id: 'b', text: 'Stylomandibular ligament' },
      { id: 'c', text: 'Pterygomandibular raphe' },
      { id: 'd', text: 'Stylopharyngeus muscle' },
    ],
    correct: 'b',
    brief: 'The tumor squeezes through the stylomandibular tunnel, between the mandible and the stylomandibular ligament.',
    detailed:
      'Deep lobe tumors enter the parapharyngeal space through the stylomandibular tunnel, bounded by the mandible and the stylomandibular ligament, which gives the dumbbell shape [RR]. In surgery, dividing that ligament (styloid tip to the inner angle of the mandible) is the maneuver that lets the mandible swing forward [AND27].\nPearl: The ligament that makes the waist on MRI is the ligament you cut in the OR.',
    concepts: ['pps'],
    skoto: [SK.ppsPyramid],
  },
  {
    id: 'q13',
    section: 'Approach to a Salivary Mass',
    type: 'mcq',
    stem: 'A 10-year-old has a firm, solid parotid mass, and FNA shows carcinoma. Which malignancy is most likely?',
    options: [
      { id: 'a', text: 'Adenoid cystic carcinoma' },
      { id: 'b', text: 'Salivary duct carcinoma' },
      { id: 'c', text: 'Mucoepidermoid carcinoma' },
      { id: 'd', text: 'Carcinoma ex pleomorphic adenoma' },
    ],
    correct: 'c',
    brief: 'Mucoepidermoid carcinoma is the most common salivary malignancy in children as in adults; acinic cell carcinoma is second in children.',
    detailed:
      'Mucoepidermoid carcinoma is the most common salivary malignancy in adults and children, with acinic cell carcinoma second in children [CR5]. A solid salivary mass in a child is more likely to be malignant than the same mass in an adult [P24]. Cummings Pediatric puts MEC at more than 50% of pediatric salivary malignancies, with adenoid cystic and acinic cell carcinoma making up most of the rest [P24].\nPearl: In a child, a solid salivary mass earns more suspicion, not less.',
    concepts: ['pediatric', 'mec'],
    skoto: [SK.mec],
  },
  {
    id: 'q14',
    section: 'Approach to a Salivary Mass',
    type: 'recall',
    stem: 'In children, name the most common tumor of the parotid region in infancy and the most common benign epithelial salivary tumor.',
    answer:
      '• Infancy: hemangioma\n• Benign epithelial: pleomorphic adenoma',
    brief: 'Hemangioma in the infant parotid region; pleomorphic adenoma among epithelial tumors.',
    detailed:
      'Hemangioma is the most common benign tumor of the parotid region in infants and children, and pleomorphic adenoma the most common benign epithelial tumor [P24]. WHO 2022 removed non-salivary-specific entities such as hemangioma from the salivary tumor chapter [WHO22]. About 80% of salivary hemangiomas arise in the parotid [P24].\nPearl: In an infant, think vascular before epithelial.',
    concepts: ['pediatric'],
    skoto: [SK.hemangioma],
  },

  // ════════════════ BENIGN TUMORS ════════════════

  {
    id: 'q15',
    section: 'Benign Tumors',
    type: 'mcq',
    stem: 'Why does enucleation of a pleomorphic adenoma recur more often than a formal resection with a cuff of normal tissue?',
    options: [
      { id: 'a', text: 'The tumor is multicentric from the start in most patients' },
      { id: 'b', text: 'Preoperative FNA seeds the needle track' },
      { id: 'c', text: 'Enucleation triggers malignant transformation' },
      { id: 'd', text: 'Pseudopodia and satellite nodules extend beyond the capsule' },
    ],
    correct: 'd',
    brief: 'About a quarter of pleomorphic adenomas have pseudopodia or satellite nodules beyond the capsule, left behind by enucleation.',
    detailed:
      'About one quarter of pleomorphic adenomas show satellite nodules or pseudopodia beyond the capsule [RR]. Recurrent pleomorphic adenoma comes from capsular tear or spillage, pseudopods, and multifocality [RR]. There is no evidence of FNA needle-track seeding [CR5].\nPearl: The capsule is incomplete, so the tumor never comes out by shelling it.',
    explanationImage: 'images/oksat/salivary-tumors/pleomorphic-adenoma-histology.webp',
    explanationImageAlt: 'H&E of pleomorphic adenoma: pale blue chondromyxoid stroma beside epithelial ducts and myoepithelial cells, with a thin fibrous capsule.',
    concepts: ['pleomorphic-adenoma'],
    skoto: [SK.pa],
  },
  {
    id: 'q16',
    explanationImage: IMG_EXTENT,
    explanationImageAlt: ALT_EXTENT,
    section: 'Benign Tumors',
    type: 'mcq',
    stem: 'A 42-year-old has a 2-cm mobile pleomorphic adenoma in the superficial parotid tail. Which operation is NOT acceptable?',
    options: [
      { id: 'a', text: 'Enucleation' },
      { id: 'b', text: 'Superficial parotidectomy' },
      { id: 'c', text: 'Partial superficial parotidectomy' },
      { id: 'd', text: 'Extracapsular dissection' },
    ],
    correct: 'a',
    brief: 'Superficial, partial superficial, and extracapsular dissection are all accepted for a small mobile superficial tumor; enucleation is not.',
    detailed:
      'Extracapsular dissection vs superficial parotidectomy (9 studies, 1,882 patients): recurrence did not differ, transient facial paresis 8.0% vs 20.4%, Frey syndrome 4.5% vs 26.1% [ALB12]. A 2025 meta-analysis agrees and suits extracapsular dissection to mobile superficial pleomorphic adenomas up to 3 cm [ECD]. Extracapsular dissection needs a margin of about 4 to 5 mm; partial superficial parotidectomy is the option when it is unsuitable [UPD].\nDiscrepancy: CR5 and the vault note teach superficial parotidectomy; the series favoring extracapsular dissection carry selection bias (smaller, superficial tumors). Keyed: all three operations are accepted.\nPearl: Shrinking the operation is fine; dropping the cuff is not.',
    concepts: ['pleomorphic-adenoma', 'extent'],
    skoto: [SK.pa, SK.sp],
  },
  {
    id: 'q17',
    section: 'Benign Tumors',
    type: 'mcq',
    stem: 'An 89-year-old with a slowly enlarging pleomorphic adenoma of the superficial lobe asks whether she needs surgery. What is the best counsel?',
    options: [
      { id: 'a', text: 'Urgent parotidectomy, because malignant transformation is imminent' },
      { id: 'b', text: 'Observation is a reasonable choice at her age' },
      { id: 'c', text: 'Primary radiotherapy instead of surgery' },
      { id: 'd', text: 'Enucleation under local anesthesia as a compromise' },
    ],
    correct: 'b',
    brief: 'A decision model favors observation only at advanced age: from about 88.5 years for superficial lobe tumors.',
    detailed:
      'In a quality-adjusted life-year model, observation and parotidectomy were similar from about age 70, and observation was favored only from about 88.5 years (superficial lobe) or about 83.4 years (deep lobe) [RR]. Transformation risk rises with time, about 1.5% at 5 years and about 10% at 15 years [RR].\nPearl: Younger patient, longer horizon, more reason to operate.',
    concepts: ['pleomorphic-adenoma'],
    skoto: [SK.pa],
  },
  {
    id: 'q18',
    section: 'Benign Tumors',
    type: 'recall',
    stem: 'How does the risk that an untreated pleomorphic adenoma becomes malignant change with time, and what is the resulting tumor called?',
    answer:
      '• Risk rises with duration: about 1.5% at 5 years, about 10% at 15 years\n• The result is carcinoma ex pleomorphic adenoma',
    brief: 'Rises with time (about 1.5% at 5 years, 10% at 15 years); carcinoma ex pleomorphic adenoma.',
    detailed:
      'The malignant transformation risk of pleomorphic adenoma rises with time: about 1.5% at 5 years and about 10% at 15 years [RR] (9.5% when observed beyond 15 years [RRP]). Carcinoma ex pleomorphic adenoma is the most common malignant mixed tumor and presents as rapid growth of a long-standing mass [RR].\nPearl: The longer it sits, the more it costs to wait.',
    concepts: ['pleomorphic-adenoma', 'high-grade'],
    skoto: [SK.cexpa],
  },
  {
    id: 'q19',
    section: 'Benign Tumors',
    type: 'mcq',
    stem: 'A 70-year-old heavy smoker has a soft mass in the parotid tail. Which salivary tumor is most strongly associated with smoking?',
    options: [
      { id: 'a', text: 'Pleomorphic adenoma' },
      { id: 'b', text: 'Mucoepidermoid carcinoma' },
      { id: 'c', text: 'Warthin tumor' },
      { id: 'd', text: 'Acinic cell carcinoma' },
    ],
    correct: 'c',
    brief: 'Warthin tumor (papillary cystadenoma lymphomatosum): tail of the parotid, smokers, often multifocal.',
    detailed:
      'Warthin tumor (papillary cystadenoma lymphomatosum) occurs almost only in the parotid, usually the tail; it is the second most common benign salivary tumor, linked to smoking, multifocal in up to 20%, and bilateral in about 10% [RRP] [OWN].\nPearl: Old smoker, tail of the parotid, soft or cystic: Warthin.',
    explanationImage: 'images/oksat/salivary-tumors/warthin-histology.webp',
    explanationImageAlt: 'Low-power H&E: papillary fronds of pink epithelium lining cystic spaces, each frond with a dense blue lymphoid core.',
    concepts: ['warthin'],
    skoto: [SK.warthin],
  },
  {
    id: 'q20',
    section: 'Benign Tumors',
    type: 'mcq',
    stem: 'Which parotid tumor takes up Tc-99m pertechnetate, and why?',
    options: [
      { id: 'a', text: 'Pleomorphic adenoma, because of its chondromyxoid stroma' },
      { id: 'b', text: 'Acinic cell carcinoma, because of serous acinar cells' },
      { id: 'c', text: 'Mucoepidermoid carcinoma, because of its mucous cells' },
      { id: 'd', text: 'Warthin tumor, because its oncocytes are packed with mitochondria' },
    ],
    correct: 'd',
    brief: 'Warthin tumor is hot on pertechnetate (and FDG) because of its mitochondria-rich oncocytes.',
    detailed:
      'Warthin tumor takes up Tc-99m pertechnetate and FDG because its oncocytes are rich in mitochondria; histology shows a double layer of oncocytes, papillae, lymphoid stroma, and cysts [RR]. It can be observed if asymptomatic, or excised [RR].\nPearl: A hot nodule on pertechnetate is Warthin; FDG avidity in a parotid nodule does not by itself mean cancer.',
    concepts: ['warthin'],
    skoto: [SK.warthin],
  },
  {
    id: 'q21',
    section: 'Benign Tumors',
    type: 'mcq',
    stem: 'A 65-year-old has a slowly growing submucosal nodule of the upper lip. Which benign salivary tumor is most likely?',
    options: [
      { id: 'a', text: 'Canalicular adenoma' },
      { id: 'b', text: 'Basal cell adenoma' },
      { id: 'c', text: 'Oncocytoma' },
      { id: 'd', text: 'Warthin tumor' },
    ],
    correct: 'a',
    brief: 'Canalicular adenoma: a monomorphic adenoma of the upper lip minor glands, often multifocal.',
    detailed:
      'Monomorphic adenomas have one cell type: basal cell adenoma (mimics solid adenoid cystic carcinoma), canalicular adenoma (upper lip minor glands, often multifocal), oncocytoma, and myoepithelioma [RR]. Warthin tumor is almost only parotid [RR].\nPearl: Upper lip nodule in an older adult: canalicular adenoma.',
    concepts: ['other-benign'],
  },
  {
    id: 'q22',
    section: 'Benign Tumors',
    type: 'mcq',
    stem: 'A 34-year-old with HIV has bilateral, painless, cystic enlargement of both parotid glands. What is the most likely cause?',
    options: [
      { id: 'a', text: 'Bilateral Warthin tumors' },
      { id: 'b', text: 'Benign lymphoepithelial cysts' },
      { id: 'c', text: 'Bilateral pleomorphic adenomas' },
      { id: 'd', text: 'Bilateral acinic cell carcinoma' },
    ],
    correct: 'b',
    brief: 'Benign lymphoepithelial cysts cause bilateral cystic parotid enlargement in HIV.',
    detailed:
      'HIV causes bilateral cystic parotid enlargement from benign lymphoepithelial cysts [CLAY] [RRP].\nPearl: Young adult, bilateral cystic parotids: test for HIV before planning surgery.',
    explanationImage: 'images/oksat/salivary-tumors/lymphoepithelial-cyst-histology.webp',
    explanationImageAlt: 'H&E of a benign lymphoepithelial cyst: a cyst (C) lined by epithelium (E) and surrounded by dense lymphoid tissue (L).',
    concepts: ['other-benign'],
    skoto: [SK.hiv],
  },

  // ════════════════ MALIGNANT TUMORS ════════════════

  {
    id: 'q23',
    section: 'Malignant Tumors',
    type: 'mcq',
    stem: 'Which histologic feature makes a mucoepidermoid carcinoma high grade?',
    options: [
      { id: 'a', text: 'Predominantly cystic architecture with abundant mucous cells' },
      { id: 'b', text: 'Origin in the parotid rather than a minor gland' },
      { id: 'c', text: 'Solid sheets of squamoid (epidermoid) cells with few cysts' },
      { id: 'd', text: 'Presence of intermediate cells' },
    ],
    correct: 'c',
    brief: 'High grade: squamoid, solid, few cysts. Low grade: mucous cells, cystic.',
    detailed:
      'Mucoepidermoid carcinoma, the most common salivary malignancy and usually parotid, contains mucous, intermediate, and squamoid (epidermoid) cells [RR]. Grade predicts behavior: low grade is mucous-rich and cystic; high grade is squamoid, solid, with few cysts [RR]. Treatment is surgery, with radiotherapy for high grade, positive margins, or nodes [RR].\nPearl: Cysts and mucin are reassuring; solid squamoid sheets are not.',
    explanationImage: 'images/oksat/salivary-tumors/mec-histology.webp',
    explanationImageAlt: 'Two H&E panels of mucoepidermoid carcinoma: mucin-filled cystic spaces with mucous, intermediate and epidermoid cells, and a more solid area.',
    concepts: ['mec'],
    skoto: [SK.mec],
  },
  {
    id: 'q24',
    section: 'Malignant Tumors',
    type: 'mcq',
    stem: 'Which gene fusion is characteristic of mucoepidermoid carcinoma?',
    options: [
      { id: 'a', text: 'MYB-NFIB' },
      { id: 'b', text: 'ETV6-NTRK3' },
      { id: 'c', text: 'EWSR1-ATF1' },
      { id: 'd', text: 'CRTC1-MAML2' },
    ],
    correct: 'd',
    brief: 'CRTC1-MAML2, t(11;19) (older name MECT1-MAML2).',
    detailed:
      'Mucoepidermoid carcinoma carries CRTC1-MAML2, t(11;19), formerly called MECT1 [CR5] [WHO22]. MYB-NFIB t(6;9) marks adenoid cystic carcinoma [CR5]; ETV6-NTRK3 marks secretory carcinoma [WHO22].\nPearl: Match the three: MEC with MAML2, ACC with MYB, secretory with NTRK.',
    concepts: ['mec'],
    skoto: [SK.mec],
  },
  {
    id: 'q25',
    section: 'Malignant Tumors',
    type: 'mcq',
    stem: 'A palatal ulcer is biopsied and the report raises mucoepidermoid carcinoma. Which benign lesion is the classic mimic?',
    options: [
      { id: 'a', text: 'Necrotizing sialometaplasia' },
      { id: 'b', text: 'Canalicular adenoma' },
      { id: 'c', text: 'Torus palatinus' },
      { id: 'd', text: 'Mucocele' },
    ],
    correct: 'a',
    brief: 'Necrotizing sialometaplasia of the palate mimics mucoepidermoid carcinoma.',
    detailed:
      'Mucoepidermoid carcinoma mimics on cytology and biopsy include necrotizing sialometaplasia of the palate and adenosquamous carcinoma [CR5]. On FNA, duct obstruction can also be mistaken for MEC [CR5].\nPearl: Before a palatectomy for MEC on a small biopsy, make sure the pathologist has considered necrotizing sialometaplasia.',
    concepts: ['mec'],
  },
  {
    id: 'q26',
    section: 'Malignant Tumors',
    type: 'mcq',
    stem: 'A 55-year-old has a hard palate mass with cheek numbness and aching in the maxillary division. Which tumor is most likely?',
    options: [
      { id: 'a', text: 'Pleomorphic adenoma' },
      { id: 'b', text: 'Adenoid cystic carcinoma' },
      { id: 'c', text: 'Canalicular adenoma' },
      { id: 'd', text: 'Warthin tumor' },
    ],
    correct: 'b',
    brief: 'Adenoid cystic carcinoma: minor glands of the palate and perineural invasion in about 70 to 75%.',
    detailed:
      'Adenoid cystic carcinoma is about 10% of salivary malignancies; it is most common in minor glands (palate), then submandibular and sublingual, and is the most common sinonasal salivary cancer [RR]. Perineural invasion is seen in about 70 to 75% [RR] [CR5].\nPearl: Palate mass plus V2 symptoms means perineural spread until imaged; ASCO advises MRI with diffusion when perineural or skull base spread is a concern [A21].',
    concepts: ['acc'],
    skoto: [SK.acc],
  },
  {
    id: 'q27',
    section: 'Malignant Tumors',
    type: 'mcq',
    stem: 'Which histologic pattern of adenoid cystic carcinoma carries the worst prognosis?',
    options: [
      { id: 'a', text: 'Tubular' },
      { id: 'b', text: 'Cribriform ("Swiss cheese")' },
      { id: 'c', text: 'Solid, over 30% of the tumor' },
      { id: 'd', text: 'Mixed tubular and cribriform' },
    ],
    correct: 'c',
    brief: 'Solid pattern is worst; over 30% solid makes the tumor grade III.',
    detailed:
      'Adenoid cystic carcinoma patterns run from tubular (best) through cribriform ("Swiss cheese") to solid (worst); a tumor more than 30% solid is grade III [RR] [RRP]. Perineural invasion is seen in about 70 to 75%, and metastases are usually distant (lung) rather than nodal [RRP]. High-grade (solid) adenoid cystic carcinoma belongs to the high-grade group with more locoregional failure [CR5].\nPearl: Tubular, cribriform, solid: best to worst, in that order.',
    explanationImage: 'images/oksat/salivary-tumors/acc-patterns.webp',
    explanationImageAlt: 'Three H&E panels of adenoid cystic carcinoma: A tubular, B cribriform ("Swiss cheese"), C solid sheets.',
    concepts: ['acc'],
    skoto: [SK.acc],
  },
  {
    id: 'q28',
    section: 'Malignant Tumors',
    type: 'mcq',
    stem: 'Ten years after resection and radiotherapy for adenoid cystic carcinoma, what is the characteristic pattern of failure?',
    options: [
      { id: 'a', text: 'Early bulky cervical nodal metastases' },
      { id: 'b', text: 'Brain metastases within the first year' },
      { id: 'c', text: 'Transformation to lymphoma' },
      { id: 'd', text: 'Late distant metastases, most often to the lung' },
    ],
    correct: 'd',
    brief: 'Slow growth, uncommon nodes, and late lung metastases.',
    detailed:
      'Adenoid cystic carcinoma grows slowly, rarely involves nodes (except submandibular primaries), and produces late distant metastases, typically in the lung [RR] [CR5]. It carries MYB-NFIB t(6;9) [CR5].\nPearl: Slow and late: short follow-up flatters adenoid cystic carcinoma.',
    concepts: ['acc'],
    skoto: [SK.acc],
  },
  {
    id: 'q29',
    section: 'Malignant Tumors',
    type: 'mcq',
    stem: 'A low-grade carcinoma arises at the junction of the hard and soft palate and is the second most common minor gland carcinoma. Which tumor is it?',
    options: [
      { id: 'a', text: 'Polymorphous adenocarcinoma' },
      { id: 'b', text: 'Salivary duct carcinoma' },
      { id: 'c', text: 'Acinic cell carcinoma' },
      { id: 'd', text: 'Carcinoma ex pleomorphic adenoma' },
    ],
    correct: 'a',
    brief: 'Polymorphous adenocarcinoma (formerly polymorphous low-grade adenocarcinoma).',
    detailed:
      'Polymorphous adenocarcinoma (formerly polymorphous low-grade adenocarcinoma) arises in minor glands at the hard and soft palate junction, is the second most common minor gland and oral cavity salivary carcinoma, is low grade, and can spread along nerves [RR] [CR5] [WHO22]. Histology shows a concentric whorled \"eye of the storm\" (targetoid) pattern, and it is about twice as common in women [RRP].\nPearl: Palate, low grade, perineural spread possible, and not adenoid cystic: polymorphous adenocarcinoma.',
    explanationImage: 'images/oksat/salivary-tumors/pac-histology.webp',
    explanationImageAlt: 'H&E of polymorphous adenocarcinoma: uniform cells in cords and tubules streaming in a concentric whorl around a nerve (N).',
    concepts: ['low-grade-others'],
  },
  {
    id: 'q30',
    section: 'Malignant Tumors',
    type: 'mcq',
    stem: 'A recurrent, unresectable parotid carcinoma harbors an ETV6-NTRK3 fusion. Which tumor is it, and what systemic option does the fusion open?',
    options: [
      { id: 'a', text: 'Adenoid cystic carcinoma; lenvatinib' },
      { id: 'b', text: 'Secretory carcinoma; an NTRK inhibitor' },
      { id: 'c', text: 'Salivary duct carcinoma; androgen deprivation' },
      { id: 'd', text: 'Mucoepidermoid carcinoma; a checkpoint inhibitor' },
    ],
    correct: 'b',
    brief: 'ETV6-NTRK3 defines secretory carcinoma, which is NTRK-targetable.',
    detailed:
      'Secretory carcinoma carries ETV6-NTRK3 and is NTRK-targetable [WHO22]. For recurrent or metastatic disease ASCO lists lenvatinib or sorafenib for adenoid cystic carcinoma; androgen receptor, HER2, and NTRK targets for other types; no checkpoint inhibitors unless tumor mutational burden is high or the tumor is microsatellite unstable; and testing for NTRK in secretory carcinoma [A21].\nPearl: Every recurrent salivary cancer gets its targets tested before it gets chemotherapy.',
    concepts: ['low-grade-others'],
    skoto: [SK.clear],
  },
  {
    id: 'q31',
    section: 'Malignant Tumors',
    type: 'recall',
    stem: 'Describe acinic cell carcinoma: usual site, grade, laterality, and recurrence pattern.',
    answer:
      '• Parotid in about 90%\n• Mostly low grade\n• Occasionally bilateral\n• Local recurrence more likely than regional (nodal) spread\n• Second most common salivary malignancy in children',
    brief: 'Parotid, mostly low grade, occasionally bilateral; recurs locally more than regionally.',
    detailed:
      'Acinic cell carcinoma arises in the parotid in about 90%, is occasionally bilateral, is mostly low grade, and recurs locally more often than regionally [RR] [CR5]. It is the second most common salivary malignancy in children [CR5]. On FNA it can be confused with oncocytic lesions [CR5].\nPearl: Acinic cell carcinoma is the low-grade parotid cancer that comes back locally, not in the neck.',
    concepts: ['low-grade-others'],
    skoto: [SK.acinic],
  },
  {
    id: 'q32',
    section: 'Malignant Tumors',
    type: 'mcq',
    stem: 'A 70-year-old man has a rapidly enlarging hard parotid mass with neck nodes. Histology resembles breast ductal carcinoma. Which marker profile is expected?',
    options: [
      { id: 'a', text: 'Estrogen and progesterone receptor positive' },
      { id: 'b', text: 'MYB-NFIB fusion with strong MYB staining' },
      { id: 'c', text: 'Androgen receptor positive, HER2 in a third' },
      { id: 'd', text: 'CRTC1-MAML2 fusion in the mucous cells' },
    ],
    correct: 'c',
    brief: 'Salivary duct carcinoma: androgen receptor positive (about 96%), HER2 positive (about 29%), ER and PR negative.',
    detailed:
      'Salivary duct carcinoma is high grade by definition, resembles breast ductal carcinoma, affects elderly men, and is androgen receptor positive with a HER2-positive subset; ER and PR are negative; nodes come early and distant metastases are common [CR5] [RR]. In 177 patients, androgen receptor was positive in about 96% and HER2 in about 29%, about 68% were node-positive at diagnosis, and the number of positive nodes predicted survival [BOON18].\nPearl: Elderly man, fast parotid mass, nodes: salivary duct carcinoma; test androgen receptor and HER2.',
    explanationImage: 'images/oksat/salivary-tumors/sdc-histology.webp',
    explanationImageAlt: 'H&E of salivary duct carcinoma: large ducts filled with pleomorphic tumor cells and central comedo necrosis, resembling breast ductal carcinoma.',
    concepts: ['high-grade'],
    skoto: [SK.sdc],
  },
  {
    id: 'q33',
    section: 'Malignant Tumors',
    type: 'mcq',
    stem: 'A 62-year-old has had a painless parotid lump for 20 years. Over the last 3 months it has grown quickly and become firm. What is the most likely diagnosis?',
    options: [
      { id: 'a', text: 'Warthin tumor' },
      { id: 'b', text: 'Metastasizing pleomorphic adenoma' },
      { id: 'c', text: 'Acinic cell carcinoma' },
      { id: 'd', text: 'Carcinoma ex pleomorphic adenoma' },
    ],
    correct: 'd',
    brief: 'Rapid growth of a long-standing mass is carcinoma ex pleomorphic adenoma.',
    detailed:
      'Carcinoma ex pleomorphic adenoma is the most common malignant mixed tumor and presents as rapid growth of a long-standing mass; treatment is surgery plus postoperative radiotherapy, and survival is poor [RR]. A metastasizing pleomorphic adenoma has benign histology yet metastasizes [RR].\nPearl: Old lump, new behavior: carcinoma ex pleomorphic adenoma.',
    concepts: ['high-grade'],
    skoto: [SK.cexpa],
  },
  {
    id: 'q34',
    section: 'Malignant Tumors',
    type: 'mcq',
    stem: 'Eight months after excision of a 3-cm cutaneous squamous cell carcinoma of the ear, a firm parotid mass appears. Biopsy shows squamous cell carcinoma. What is it, and how is it treated?',
    options: [
      { id: 'a', text: 'Metastatic skin SCC: parotidectomy, neck, radiotherapy' },
      { id: 'b', text: 'Primary parotid SCC: superficial parotidectomy alone' },
      { id: 'c', text: 'High-grade mucoepidermoid carcinoma: enucleation only' },
      { id: 'd', text: 'Reactive intraparotid node: observe and re-image soon' },
    ],
    correct: 'a',
    brief: 'Squamous carcinoma in the parotid is usually metastatic skin cancer, typically within a year of the index lesion.',
    detailed:
      'Squamous cell carcinoma in the parotid is usually metastatic cutaneous SCC, typically within a year of the index lesion; risk factors are size over 2 cm, thickness over 4 mm, recurrence, perineural invasion, and a preauricular or ear site [RR]. It is treated with parotidectomy, neck dissection, and postoperative radiotherapy [RR].\nPearl: Before calling a parotid SCC primary, examine the scalp, ear, and face, and ask about prior skin cancers.',
    concepts: ['secondary'],
    skoto: [SK.cscc],
  },
  {
    id: 'q35',
    section: 'Malignant Tumors',
    type: 'mcq',
    stem: 'A 50-year-old woman with SS-A and SS-B antibodies has persistent unilateral parotid enlargement. Which malignancy is she at increased risk for?',
    options: [
      { id: 'a', text: 'Hodgkin lymphoma' },
      { id: 'b', text: 'MALT lymphoma' },
      { id: 'c', text: 'Chronic lymphocytic leukemia' },
      { id: 'd', text: 'Mucoepidermoid carcinoma' },
    ],
    correct: 'b',
    brief: 'Sjogren syndrome raises the risk of MALT lymphoma, the most common extranodal parotid lymphoma.',
    detailed:
      'Sjogren patients are at higher risk of parotid lymphoma, and MALT lymphoma is the most common extranodal type [RR]. FNA is most useful when lymphoma is suspected because it can spare an operation [CR5].\nPearl: A Sjogren patient whose parotid stops waxing and waning and just grows needs tissue.',
    explanationImage: 'images/oksat/salivary-tumors/malt-histology.webp',
    explanationImageAlt: 'H&E of a parotid MALT lymphoma: sheets of small lymphoid cells effacing the gland, with arrows marking lymphoepithelial lesions.',
    concepts: ['secondary'],
    skoto: [SK.sjogren],
  },
  {
    id: 'q36',
    section: 'Malignant Tumors',
    type: 'mcq',
    stem: 'A 3-cm parotid carcinoma invades the facial nerve. What is its T category under AJCC 8?',
    options: [
      { id: 'a', text: 'T2' },
      { id: 'b', text: 'T3' },
      { id: 'c', text: 'T4a' },
      { id: 'd', text: 'T4b' },
    ],
    correct: 'c',
    brief: 'Facial nerve invasion is T4a regardless of size.',
    detailed:
      'AJCC 8 major salivary T: T1 up to 2 cm, T2 over 2 to 4 cm without extraparenchymal extension, T3 over 4 cm or with extraparenchymal extension, T4a skin, mandible, ear canal, or facial nerve, T4b skull base, pterygoid plates, or carotid encasement; extraparenchymal extension is clinical or macroscopic only [AJCC8].\nPearl: Size stops mattering once the tumor touches the nerve.',
    concepts: ['staging-prognosis'],
    skoto: [SK.total],
  },
  {
    id: 'q37',
    section: 'Malignant Tumors',
    type: 'mcq',
    stem: 'Which finding makes a major salivary gland carcinoma T4b?',
    options: [
      { id: 'a', text: 'Facial nerve invasion' },
      { id: 'b', text: 'Mandible invasion' },
      { id: 'c', text: 'Encasement of the carotid artery' },
      { id: 'd', text: 'Microscopic extraparenchymal extension' },
    ],
    correct: 'c',
    brief: 'T4b: skull base, pterygoid plates, or carotid encasement.',
    detailed:
      'T4a covers skin, mandible, ear canal, and facial nerve; T4b covers skull base, pterygoid plates, and carotid encasement [AJCC8]. Extraparenchymal extension counts only when clinical or macroscopic, so microscopic extension alone does not upstage [AJCC8]. AJCC 8 also adds extranodal extension to the N category [AJCC8].\nPearl: T4a is resectable trouble; T4b is the skull base and the carotid.',
    concepts: ['staging-prognosis'],
  },
  {
    id: 'q38',
    section: 'Malignant Tumors',
    type: 'recall',
    stem: 'List the features that worsen prognosis in salivary gland carcinoma.',
    answer:
      '• Submandibular or minor gland site\n• Larger size\n• Age over 50\n• Facial palsy or pain\n• High grade\n• Perineural or bone invasion\n• Positive margins',
    brief: 'Site (submandibular, minor), size, age over 50, palsy or pain, high grade, perineural or bone invasion, positive margins.',
    detailed:
      'Prognosis is worse with submandibular or minor gland site, size, age over 50, facial palsy or pain, high grade, perineural or bone invasion, and positive margins [CR5]. High-grade types (high-grade MEC, solid ACC, salivary duct carcinoma, SCC, adenocarcinoma NOS, undifferentiated carcinoma) fail locoregionally more often [CR5].\nPearl: Grade and stage drive everything that follows: extent, nerve, neck, and radiotherapy.',
    concepts: ['staging-prognosis'],
  },

  // ════════════════ THE OPERATION ════════════════

  {
    id: 'q39',
    section: 'The Operation',
    type: 'mcq',
    stem: 'How does Dr. Andersen now handle facial nerve monitoring in parotidectomy?',
    options: [
      { id: 'a', text: 'Never monitors; asks for full relaxation' },
      { id: 'b', text: 'Monitors only in revision parotidectomy' },
      { id: 'c', text: 'Monitors only to keep medicolegal records' },
      { id: 'd', text: 'Monitors whenever he dissects the nerve' },
    ],
    correct: 'd',
    brief: 'He monitors when dissecting the nerve; with monitoring, avoid long-acting paralytics.',
    detailed:
      'In the 2011 atlas Andersen used full relaxation and no monitor, while Eisele, Kraus (medicolegal), and Friedlander monitored; with monitoring, long-acting paralytics are avoided [AND24] [AND27]. He now monitors whenever the nerve is dissected [OWN]. The editor\'s point stands: landmarks and wide exposure, not technology, are the keys to safety [AND24].\nDiscrepancy: the atlas predates his current practice; keyed to the owner\'s update.\nPearl: The monitor confirms; the landmarks find.',
    concepts: ['setup'],
    skoto: [SK.sp],
  },
  {
    id: 'q40',
    section: 'The Operation',
    type: 'mcq',
    stem: 'Which parotidectomy incision gives the best cosmesis at the cost of poor anterior exposure?',
    options: [
      { id: 'a', text: 'Facelift' },
      { id: 'b', text: 'Modified Blair' },
      { id: 'c', text: 'Abbreviated incision for a tail tumor' },
      { id: 'd', text: 'Transcervical incision alone' },
    ],
    correct: 'a',
    brief: 'The facelift incision hides the scar but limits anterior exposure; modified Blair is the default.',
    detailed:
      'The modified Blair incision is the default; a facelift incision gives better cosmesis but poor anterior exposure; an abbreviated incision suits tail tumors (Kraus) [AND24]. Flaps are raised subplatysmally anteriorly and superficial to the great auricular nerve and external jugular vein posteriorly [AND24]. A thick flap reduces Frey syndrome (Eisele) [AND24].\nPearl: Choose the incision for the tumor\'s anterior extent, not for the scar.',
    concepts: ['setup'],
    skoto: [SK.sp],
  },
  {
    id: 'q41',
    explanationImage: IMG_TRUNK,
    explanationImageAlt: ALT_TRUNK,
    section: 'The Operation',
    type: 'mcq',
    stem: 'Andersen moves quickly where the facial nerve never goes. Which step is fast and safe for that reason?',
    options: [
      { id: 'a', text: 'Dividing tissue deep at the stylomastoid foramen' },
      { id: 'b', text: 'Mobilizing the parotid tail off the sternocleidomastoid' },
      { id: 'c', text: 'Clamping bleeding in the depth of the field near the trunk' },
      { id: 'd', text: 'Spreading bluntly beneath the pes anserinus' },
    ],
    correct: 'b',
    brief: 'The nerve never enters the sternocleidomastoid or crosses the posterior digastric, and is not met before the tragal pointer.',
    detailed:
      'The facial nerve never enters the sternocleidomastoid and never crosses the posterior belly of the digastric, so mobilizing the tail off the muscle and skeletonizing the digastric are fast and safe [AND24]. The nerve is not met before the tragal pointer, so dissection along the tragal cartilage, keeping its perichondrium, is also safe [AND24]. Near the nerve: bipolar and scalpel; away from it: monopolar [AND24].\nPearl: Three fast strips (muscle, digastric, cartilage) converge on one slow spot, the trunk.',
    concepts: ['safe-zones'],
    skoto: [SK.trunk],
  },
  {
    id: 'q42',
    explanationImage: IMG_TRUNK,
    explanationImageAlt: ALT_TRUNK,
    section: 'The Operation',
    type: 'mcq',
    stem: 'Following the tympanomastoid suture, where is the facial nerve trunk found?',
    options: [
      { id: 'a', text: 'About 2 to 3 mm lateral to the suture' },
      { id: 'b', text: 'About 2 cm medial to the suture' },
      { id: 'c', text: 'About 6 to 8 mm medial (deep) to the suture' },
      { id: 'd', text: 'Superior to the suture, within the ear canal cartilage' },
    ],
    correct: 'c',
    brief: 'The trunk lies 6 to 8 mm deep to the tympanomastoid suture.',
    detailed:
      'Tympanomastoid suture: the nerve lies medial, 6 to 8 mm deep. Tragal pointer: 1 to 1.5 cm deep and inferior. Posterior belly of digastric: the trunk lies just superior to its cephalic edge. Styloid: the trunk is posterolateral near its base [RR] [CR5]. Andersen: about 1 cm deep to the pointer, near the junction of the ear canal, mastoid tip, and digastric [AND24]. The stylomastoid foramen is the most constant landmark [RR].\nDiscrepancy: depths differ by source (about 1 cm vs 1 to 1.5 cm); keyed as ranges.\nPearl: The suture points straight down to the stylomastoid foramen; it is the most precise of the soft landmarks.',
    concepts: ['trunk-id'],
    skoto: [SK.trunk],
  },
  {
    id: 'q43',
    explanationImage: IMG_TRUNK,
    explanationImageAlt: ALT_TRUNK,
    section: 'The Operation',
    type: 'mcq',
    stem: 'A large tumor sits directly over the expected position of the trunk, and the usual landmarks cannot be reached safely. What is the next step?',
    options: [
      { id: 'a', text: 'Mastoidectomy to find the nerve as the first move' },
      { id: 'b', text: 'Enucleate the tumor to expose the trunk beneath' },
      { id: 'c', text: 'Divide tissue in layers until the trunk appears' },
      { id: 'd', text: 'Retrograde dissection from a peripheral branch' },
    ],
    correct: 'd',
    brief: 'Go retrograde: marginal mandibular over the retromandibular vein, buccal along the duct, temporal with the superficial temporal vessels.',
    detailed:
      'Retrograde dissection follows the marginal mandibular branch along the lower parotid, superficial to the retromandibular vein; the buccal branch along the parotid duct; or the temporal branch with the superficial temporal vessels [RR]. Eisele describes the same fallback [AND24]. Mastoidectomy is the last resort [RR]. Andersen\'s rules forbid dividing tissue unless sure it is not nerve [AND24].\nPearl: When the front door is blocked, come in through a branch.',
    concepts: ['trunk-id'],
    skoto: [SK.trunk],
  },
  {
    id: 'q44',
    section: 'The Operation',
    type: 'mcq',
    stem: 'Andersen warns of a structure that is commonly mistaken for the facial nerve trunk. What is it?',
    options: [
      { id: 'a', text: 'A small artery parallel to the trunk' },
      { id: 'b', text: 'The great auricular nerve\'s posterior branch' },
      { id: 'c', text: 'The external jugular vein at the parotid tail' },
      { id: 'd', text: 'The tendon of the stylohyoid muscle' },
    ],
    correct: 'a',
    brief: 'A small artery runs parallel and superficial to the trunk and is mistaken for it.',
    detailed:
      'A small artery runs parallel and superficial to the trunk and is mistaken for it [AND24]. After the trunk, Andersen follows the pes anserinus to the lower division, then the upper division and buccal branches; the parotid duct can mimic a branch but is larger [AND24].\nPearl: If the "trunk" bleeds when touched, it is the artery.',
    concepts: ['trunk-id'],
    skoto: [SK.trunk],
  },
  {
    id: 'q45',
    section: 'The Operation',
    type: 'recall',
    stem: 'State Andersen\'s four rules for dissecting near the facial nerve.',
    answer:
      '• No deep hole: work on a broad front\n• Never divide tissue unless sure it is not nerve\n• Never clamp blindly\n• If exposure is poor, widen it up and down',
    brief: 'Broad front, divide only what is surely not nerve, never clamp blindly, widen exposure when it is poor.',
    detailed:
      'Andersen\'s rules: no deep hole (dissect on a broad front); never divide tissue unless sure it is not nerve; never clamp blindly; widen the exposure superiorly and inferiorly when it is poor [AND24]. The frontotemporal and marginal mandibular branches are the most vulnerable [AND24].\nPearl: Every rule is about seeing more before cutting.',
    concepts: ['trunk-id'],
    skoto: [SK.trunk],
  },
  {
    id: 'q46',
    explanationImage: IMG_EXTENT,
    explanationImageAlt: ALT_EXTENT,
    section: 'The Operation',
    type: 'mcq',
    stem: 'A 1.5-cm low-grade mucoepidermoid carcinoma lies in the superficial lobe, and facial function is normal. Under ASCO 2021, what is the minimum acceptable resection?',
    options: [
      { id: 'a', text: 'Total parotidectomy with facial nerve sacrifice' },
      { id: 'b', text: 'Partial superficial parotidectomy' },
      { id: 'c', text: 'Enucleation' },
      { id: 'd', text: 'Radical parotidectomy with neck dissection' },
    ],
    correct: 'b',
    brief: 'Partial superficial parotidectomy is acceptable for superficial low-grade T1 to T2 cancer.',
    detailed:
      'ASCO: partial superficial parotidectomy is acceptable for superficial low-grade T1 to T2 cancer; high-grade or T3 to T4 tumors need at least superficial parotidectomy, with total or subtotal considered [A21]. Elective neck treatment is for high grade or T3 to T4 [A21].\nPearl: Low grade and small: a smaller operation is enough; high grade or big: at least the whole superficial lobe.',
    concepts: ['extent'],
    skoto: [SK.sp],
  },
  {
    id: 'q47',
    explanationImage: IMG_EXTENT,
    explanationImageAlt: ALT_EXTENT,
    section: 'The Operation',
    type: 'mcq',
    stem: 'For a benign deep lobe parotid tumor, which describes Andersen\'s approach?',
    options: [
      { id: 'a', text: 'Keep the superficial lobe; deliver beneath the lower division' },
      { id: 'b', text: 'Divide the superficial lobe and imbricate it afterward' },
      { id: 'c', text: 'Remove the superficial lobe, then deliver the tumor' },
      { id: 'd', text: 'Sacrifice the lower division to deliver the tumor' },
    ],
    correct: 'c',
    brief: 'Andersen removes the superficial lobe first; Kraus preserves it via the lower division; Eisele divides and imbricates it.',
    detailed:
      'For deep lobe tumors Andersen removes the superficial lobe and delivers the tumor by the least-traction route; Kraus delivers it via the lower division without removing the superficial lobe; Eisele divides and imbricates the superficial lobe [AND24]. True deep lobe tumors need facial nerve identification; accessory lobe tumors shell out (Burkey) [AND27].\nCaveat: these are surgeon preferences, not evidence-ranked; only Andersen\'s own approach is keyed.\nPearl: Know your examiner\'s way and the alternatives.',
    concepts: ['extent'],
    skoto: [SK.total],
  },
  {
    id: 'q48',
    explanationImage: IMG_PPS,
    explanationImageAlt: ALT_PPS,
    section: 'The Operation',
    type: 'mcq',
    stem: 'In a transcervical approach to a prestyloid parapharyngeal tumor, which maneuver lets the mandible swing forward and opens the space?',
    options: [
      { id: 'a', text: 'Dividing the sphenomandibular ligament' },
      { id: 'b', text: 'Ligating the internal carotid artery' },
      { id: 'c', text: 'Releasing the masseter from the angle' },
      { id: 'd', text: 'Dividing the stylomandibular ligament' },
    ],
    correct: 'd',
    brief: 'Dividing the stylomandibular ligament is the crucial maneuver; it always lies deeper than the facial nerve.',
    detailed:
      'Transcervical steps: find XI along the medial sternocleidomastoid to the digastric, then XII, internal jugular vein, internal carotid, and X; divide the digastric and styloid muscles; divide the stylomandibular ligament from the styloid tip to the inner angle of the mandible [AND27]. That division is the crucial maneuver for mandibular retraction, and the ligament is always deeper than the facial nerve (Burkey) [AND27]. Prestyloid tumors are then delivered by blunt finger dissection along the pharyngeal wall [AND27].\nPearl: Cut the ligament and the space opens.',
    concepts: ['pps-surgery'],
    skoto: [SK.ppsPyramid],
  },
  {
    id: 'q49',
    section: 'The Operation',
    type: 'mcq',
    stem: 'During parapharyngeal space surgery, how does Andersen handle the external carotid artery, and why?',
    options: [
      { id: 'a', text: 'Loops and retracts it, to lessen first-bite syndrome' },
      { id: 'b', text: 'Ligates it routinely to limit bleeding in the deep field' },
      { id: 'c', text: 'Ligates it to expose the internal carotid better' },
      { id: 'd', text: 'Divides it and repairs it at the end of the case' },
    ],
    correct: 'a',
    brief: 'He loops and retracts the external carotid instead of ligating it, believing this lowers first-bite syndrome.',
    detailed:
      'Andersen loops and retracts the external carotid rather than ligating it, which he believes lowers first-bite syndrome [AND27]. First-bite syndrome follows deep lobe and parapharyngeal surgery and reflects loss of sympathetic input to the parotid [CR5].\nPearl: First bite is a sympathetic injury, so Andersen leaves the external carotid in continuity.',
    concepts: ['pps-surgery', 'complications'],
  },
  {
    id: 'q50',
    section: 'The Operation',
    type: 'mcq',
    stem: 'During submandibular gland excision, what keeps the hypoglossal and lingual nerves safe as the gland is mobilized?',
    options: [
      { id: 'a', text: 'Dissect deep to the hyoglossus muscle' },
      { id: 'b', text: 'Keep the mylohyoid fibers in view' },
      { id: 'c', text: 'Ligate the facial artery at its origin first' },
      { id: 'd', text: 'Clamp the duct before seeing the lingual nerve' },
    ],
    correct: 'b',
    brief: 'Keep the mylohyoid fibers in view; then retract it forward to see the lingual nerve, XII, and the duct.',
    detailed:
      'Keeping the mylohyoid fibers in view protects the hypoglossal and lingual nerves, which lie deep to the muscle; following the digastric inferiorly protects XII and the external carotid branches [AND25]. Retracting the mylohyoid anteriorly reveals the lingual nerve, XII, and the duct; the submandibular ganglion is divided, the duct ligated distal to any stone, and the facial artery ligated above the digastric [AND25].\nPearl: Stay on the mylohyoid and the deep nerves stay deep.',
    concepts: ['submandibular-minor'],
    skoto: [SK.smg],
  },
  {
    id: 'q51',
    section: 'The Operation',
    type: 'mcq',
    stem: 'How does Andersen protect the marginal mandibular branch during submandibular gland excision?',
    options: [
      { id: 'a', text: 'Identifies the branch at the stylomastoid foramen and follows it' },
      { id: 'b', text: 'Places the incision directly on the mandibular border' },
      { id: 'c', text: 'Ligates the facial vessels low on the gland and reflects them upward' },
      { id: 'd', text: 'Raises the flap superficial to the platysma' },
    ],
    correct: 'c',
    brief: 'The branch runs in the gland\'s fascia; ligating the facial vessels low and reflecting them up lifts it out of harm.',
    detailed:
      'The incision sits in a skin crease below the mandible; the marginal mandibular branch runs in the gland\'s fascia, so ligating the facial vessels low and reflecting them upward protects it [AND25].\nPearl: Low incision, low ligation, everything reflected up.',
    concepts: ['submandibular-minor'],
    skoto: [SK.smg],
  },

  // ════════════════ NERVE, NECK, RT & COMPLICATIONS ════════════════

  {
    id: 'q52',
    section: 'Nerve, Neck, RT & Complications',
    type: 'mcq',
    stem: 'A parotid carcinoma abuts the facial nerve. Preoperative function was normal, and the tumor peels off the nerve along a plane. What is the best management of the nerve?',
    options: [
      { id: 'a', text: 'Sacrifice the trunk and place a cable graft at once' },
      { id: 'b', text: 'Sacrifice only the division the tumor touches' },
      { id: 'c', text: 'Abort the resection for primary chemoradiation' },
      { id: 'd', text: 'Preserve it, accept a close margin, then radiate' },
    ],
    correct: 'd',
    brief: 'A functioning nerve that separates from tumor is preserved; R1 is accepted and treated with radiotherapy.',
    detailed:
      'An intact nerve is preserved (microscopic margin accepted); a paretic or paralyzed nerve is resected to negative margins [CR5]. ASCO: preserve the nerve when preoperative function is intact and a plane exists; resect involved branches when movement is impaired or branches are encased or grossly involved by confirmed cancer [A21]. Positive margins are an indication for postoperative radiotherapy [A21].\nPearl: A nerve that works and peels stays; radiation handles the margin.',
    concepts: ['nerve-management'],
    skoto: [SK.total],
  },
  {
    id: 'q53',
    section: 'Nerve, Neck, RT & Complications',
    type: 'mcq',
    stem: 'During parotidectomy for a mass with normal facial function, frozen section returns "indeterminate, cannot exclude malignancy". The tumor is adherent to a branch. What should guide nerve sacrifice?',
    options: [
      { id: 'a', text: 'Do not sacrifice the nerve on an indeterminate diagnosis alone' },
      { id: 'b', text: 'Sacrifice the adherent branch, because frozen section raised the possibility of cancer' },
      { id: 'c', text: 'Sacrifice the whole nerve to be safe, then graft' },
      { id: 'd', text: 'Close and return for nerve sacrifice after final pathology in all cases' },
    ],
    correct: 'a',
    brief: 'Frozen section may change the extent of resection, but nerve resection should not rest on an indeterminate diagnosis.',
    detailed:
      'ASCO: frozen section may change the extent of resection, but facial nerve resection should not be based on an indeterminate preoperative or intraoperative diagnosis alone [A21].\nPearl: Uncertain pathology never buys a facial nerve.',
    concepts: ['nerve-management'],
  },
  {
    id: 'q54',
    section: 'Nerve, Neck, RT & Complications',
    type: 'mcq',
    stem: 'A patient has a high-grade parotid carcinoma and a clinically and radiographically negative neck. What neck management does ASCO recommend?',
    options: [
      { id: 'a', text: 'Observation, because the neck is negative' },
      { id: 'b', text: 'Elective neck dissection, levels II to IV' },
      { id: 'c', text: 'Elective neck dissection, levels I to V' },
      { id: 'd', text: 'Level I dissection only' },
    ],
    correct: 'b',
    brief: 'High grade or T3 to T4 triggers elective neck treatment; for a cN0 parotid primary, levels II to IV.',
    detailed:
      'ASCO: elective neck treatment for high grade or T3 to T4; for a cN0 parotid primary, levels II to IV; for a positive neck, involved and at-risk levels up to I to V [A21]. Occult nodes: 49% in high grade vs 7% in low or intermediate grade, and 20% at 4 cm or larger vs 4% below; only size and grade were significant [ARM92].\nDiscrepancy: the RR deck lists levels I to IV for the parotid; ASCO\'s II to IV is keyed. Occult-node percentages vary by series, so the direction (grade and size) is tested, not the number.\nPearl: Grade and size send you to the neck.',
    concepts: ['neck-adjuvant'],
  },
  {
    id: 'q55',
    section: 'Nerve, Neck, RT & Complications',
    type: 'mcq',
    stem: 'A 2.5-cm adenoid cystic carcinoma of the parotid is resected with clear margins; the neck is clinically negative. What adjuvant treatment is recommended?',
    options: [
      { id: 'a', text: 'Observation, because margins are clear' },
      { id: 'b', text: 'Completion elective neck dissection, because adenoid cystic carcinoma always needs one' },
      { id: 'c', text: 'Postoperative radiotherapy' },
      { id: 'd', text: 'Adjuvant chemotherapy' },
    ],
    correct: 'c',
    brief: 'ASCO recommends postoperative radiotherapy for every resected adenoid cystic carcinoma.',
    detailed:
      'ASCO recommends postoperative radiotherapy for all resected adenoid cystic carcinoma; also for high grade, positive margins, perineural invasion, nodal metastases, lymphovascular invasion, and T3 to T4; it may be offered for close margins or intermediate grade; start within 8 weeks; with perineural invasion the named nerve may be covered to the skull base [A21]. Adenoid cystic carcinoma has a low occult-node risk [RR].\nDiscrepancy: one review lists adenoid cystic carcinoma as an elective neck dissection trigger [UPD]; keyed to ASCO (high grade or T3 to T4 only).\nPearl: Adenoid cystic carcinoma always gets radiation; it does not automatically get a neck dissection.',
    concepts: ['neck-adjuvant', 'acc'],
    skoto: [SK.acc],
  },
  {
    id: 'q56',
    section: 'Nerve, Neck, RT & Complications',
    type: 'mcq',
    stem: 'A salivary duct carcinoma with three positive nodes is resected with negative margins. The tumor is androgen receptor and HER2 positive. What adjuvant plan does ASCO support?',
    options: [
      { id: 'a', text: 'Radiotherapy with concurrent weekly cisplatin' },
      { id: 'b', text: 'Adjuvant trastuzumab with androgen deprivation therapy' },
      { id: 'c', text: 'Observation, because the margins are negative' },
      { id: 'd', text: 'Radiotherapy alone; no routine chemo or targets' },
    ],
    correct: 'd',
    brief: 'Radiotherapy; no routine concurrent chemotherapy, and no adjuvant androgen receptor or HER2 therapy, outside a trial.',
    detailed:
      'ASCO: no routine concurrent chemotherapy with adjuvant radiotherapy outside a trial, and no adjuvant androgen receptor or HER2 therapy outside a trial [A21]. Nodal disease is an indication for postoperative radiotherapy [A21]. In recurrent or metastatic disease, androgen receptor and HER2 become targets [A21].\nDiscrepancy: the owner\'s vault notes teach radiotherapy with or without cisplatin for high-grade tumors; keyed to ASCO.\nPearl: Targets are for recurrence; radiation is the adjuvant.',
    concepts: ['neck-adjuvant', 'high-grade'],
    skoto: [SK.sdc],
  },
  {
    id: 'q57',
    section: 'Nerve, Neck, RT & Complications',
    type: 'mcq',
    stem: 'Months after parotidectomy, a patient reports sweating and flushing over the cheek while eating. What is the mechanism, and how is it confirmed?',
    options: [
      { id: 'a', text: 'Parasympathetic regrowth into sweat glands; starch-iodine test' },
      { id: 'b', text: 'Loss of sympathetic tone to myoepithelial cells; first-bite pain' },
      { id: 'c', text: 'Great auricular neuroma; confirmed by a Tinel sign over the scar' },
      { id: 'd', text: 'Salivary fistula to the skin; confirmed by amylase in the fluid' },
    ],
    correct: 'a',
    brief: 'Frey syndrome: aberrant regeneration of parotid parasympathetic fibers into cholinergic sweat glands; Minor starch-iodine test.',
    detailed:
      'Frey syndrome is gustatory sweating and flushing from aberrant regeneration of parotid parasympathetic fibers into sweat glands, which are sympathetic but cholinergic [RR] [CR5]. It is diagnosed with the Minor starch-iodine test and treated with antiperspirant, glycopyrrolate 1% roll-on, botulinum toxin, or tympanic neurectomy [RR]. A thick skin flap and partial superficial parotidectomy best prevent it [RR].\nDiscrepancy: incidence ranges widely by source and definition; the number is not tested.\nPearl: Both sweat glands and salivary glands answer to acetylcholine, which is why the wrong nerve can drive them.',
    explanationImage: 'images/oksat/salivary-tumors/frey-mechanism.webp',
    explanationImageAlt: 'Diagram of the proposed mechanism of Frey syndrome: normally sympathetic fibers go to sweat glands and parasympathetic fibers to the parotid; after surgery, cut parasympathetic fibers regrow into the sweat gland pathway.',
    concepts: ['complications'],
    skoto: [SK.frey, SK.freyTx],
  },
  {
    id: 'q58',
    section: 'Nerve, Neck, RT & Complications',
    type: 'mcq',
    stem: 'After excision of a parapharyngeal space tumor, a patient has sharp cramping pain in the parotid region with the first bite of each meal that eases as the meal goes on. What is the mechanism?',
    options: [
      { id: 'a', text: 'Parasympathetic regrowth into sweat glands' },
      { id: 'b', text: 'Lost sympathetic input to the gland' },
      { id: 'c', text: 'Joint injury from mandibular retraction' },
      { id: 'd', text: 'A sialocele compressing the masseter' },
    ],
    correct: 'b',
    brief: 'First-bite syndrome: sympathetic denervation with parasympathetic hypersensitivity of myoepithelial cells.',
    detailed:
      'First-bite syndrome follows deep lobe and parapharyngeal surgery; loss of sympathetic input leaves the myoepithelial cells hypersensitive to parasympathetic stimulation; botulinum toxin helps and most patients improve [CR5]. Andersen retracts rather than ligates the external carotid partly to avoid it [AND27].\nPearl: Frey is sweat while eating; first bite is pain at the start of eating.',
    concepts: ['complications'],
  },

  // ── Added from the Phillips resident review deck [RRP] ──
  {
    id: 'q71',
    section: 'Approach to a Salivary Mass',
    type: 'mcq',
    stem: 'A patient with radiation-induced xerostomia asks about a pill to increase saliva. On which receptor do the two FDA-approved sialogogues act?',
    options: [
      { id: 'a', text: 'Beta-1 adrenergic, as agonists' },
      { id: 'b', text: 'Nicotinic, at the otic ganglion' },
      { id: 'c', text: 'Muscarinic M3, as agonists' },
      { id: 'd', text: 'Alpha-1 adrenergic, as agonists' },
    ],
    correct: 'c',
    brief: 'Pilocarpine (mainly M3) and cevimeline (M1 and M3) are muscarinic agonists.',
    detailed:
      'The two FDA-approved drugs for hyposalivation are pilocarpine, predominantly an M3 agonist, and cevimeline, an M1 and M3 agonist [RRP]. Parasympathetic (cholinergic) drive gives high-volume watery saliva [RR], which is what these drugs mimic.\nPearl: Dry mouth is treated by imitating the parasympathetics.',
    concepts: ['anatomy-physiology'],
  },
  {
    id: 'q72',
    section: 'Approach to a Salivary Mass',
    type: 'mcq',
    stem: 'In which part of the salivary duct system do the pluripotent reserve cells live?',
    options: [
      { id: 'a', text: 'The intercalated duct' },
      { id: 'b', text: 'The serous acinus itself' },
      { id: 'c', text: 'The striated duct' },
      { id: 'd', text: 'The main excretory duct' },
    ],
    correct: 'a',
    brief: 'The intercalated duct holds the reserve (stem) cells.',
    detailed:
      'Pluripotent reserve cells sit in the intercalated duct [RRP], between the acinus and the striated duct. The parotid is the serous gland that makes watery saliva [RRP].\nPearl: Intercalated means in between, and the stem cells sit in between.',
    concepts: ['anatomy-physiology'],
  },
  {
    id: 'q73',
    section: 'Benign Tumors',
    type: 'mcq',
    stem: 'Which gene is most often rearranged in pleomorphic adenoma?',
    options: [
      { id: 'a', text: 'MYB, fused with NFIB' },
      { id: 'b', text: 'CRTC1, fused with MAML2' },
      { id: 'c', text: 'ETV6, fused with NTRK3' },
      { id: 'd', text: 'PLAG1, then HMGA2' },
    ],
    correct: 'd',
    brief: 'PLAG1 (pleomorphic adenoma gene 1), then HMGA2.',
    detailed:
      'PLAG1 is the most common gene alteration in pleomorphic adenoma, upregulating insulin-like growth factor and WNT signaling; HMGA2 is second [RRP]. The distractors are the signature fusions of adenoid cystic carcinoma (MYB-NFIB), mucoepidermoid carcinoma (CRTC1-MAML2) and secretory carcinoma (ETV6-NTRK3) [WHO22].\nPearl: The gene is named for the tumor: pleomorphic adenoma gene 1.',
    concepts: ['pleomorphic-adenoma'],
  },
  {
    id: 'q74',
    section: 'Benign Tumors',
    type: 'mcq',
    stem: 'A parotid tail tumor in a smoker shows papillae of eosinophilic epithelium projecting into cystic spaces over a lymphoid stroma. Besides its eponym, what is it also called?',
    image: 'images/oksat/salivary-tumors/warthin-histology.webp',
    imageAlt: 'Low-power H&E: papillary fronds of pink epithelium lining cystic spaces, each frond with a dense blue lymphoid core.',
    options: [
      { id: 'a', text: 'Myoepithelioma or basal cell adenoma' },
      { id: 'b', text: 'Papillary cystadenoma lymphomatosum or adenolymphoma' },
      { id: 'c', text: 'Benign lymphoepithelial cyst or branchial cleft cyst' },
      { id: 'd', text: 'Sebaceous lymphadenoma or oncocytoma' },
    ],
    correct: 'b',
    brief: 'Warthin tumor: papillary cystadenoma lymphomatosum, or adenolymphoma.',
    detailed:
      'Papillae of eosinophilic (oncocytic) epithelium projecting into cysts over a lymphoid matrix is pathognomonic of Warthin tumor, also called papillary cystadenoma lymphomatosum or adenolymphoma [RRP]. It is rarely found inside cervical lymph nodes, which supports the theory that it arises from salivary tissue trapped in nodes [RRP].\nPearl: Each name lists the parts: papillae, cysts, lymphoid tissue.',
    concepts: ['warthin'],
  },
  {
    id: 'q75',
    section: 'Benign Tumors',
    type: 'mcq',
    stem: 'A parotid mass is an oncocytoma: large cells with granular eosinophilic cytoplasm from mitochondrial hyperplasia. Which two metastatic cancers should be ruled out?',
    image: 'images/oksat/salivary-tumors/oncocytoma-histology.webp',
    imageAlt: 'H&E: sheets of large cells with abundant granular pink cytoplasm, separated by thin fibrous bands.',
    options: [
      { id: 'a', text: 'Melanoma and cutaneous squamous cell' },
      { id: 'b', text: 'Breast ductal and prostate adenocarcinoma' },
      { id: 'c', text: 'Renal cell and oncocytic thyroid' },
      { id: 'd', text: 'Small cell lung and colorectal' },
    ],
    correct: 'c',
    brief: 'Renal cell carcinoma and oncocytic (formerly Hurthle cell) thyroid carcinoma.',
    detailed:
      'Oncocytoma is benign but can be locally destructive and mimic malignancy because of its many oncocytes; metastatic renal cell carcinoma and oncocyte-rich thyroid carcinoma (oncocytic carcinoma, formerly Hurthle cell carcinoma) must be excluded [RRP]. Melanoma and cutaneous squamous cell carcinoma are the common metastases to parotid nodes, but they do not mimic oncocytes [CR5].\nPearl: Pink granular cells: think kidney and thyroid before calling it benign.',
    concepts: ['other-benign'],
  },
  {
    id: 'q76',
    section: 'Malignant Tumors',
    type: 'mcq',
    stem: 'Beyond stage and grade, which tumor marker is linked to shorter disease-free survival in adenoid cystic and mucoepidermoid carcinoma?',
    options: [
      { id: 'a', text: 'A CRTC1-MAML2 fusion' },
      { id: 'b', text: 'Pertechnetate uptake' },
      { id: 'c', text: 'PLAG1 gene expression' },
      { id: 'd', text: 'High Ki-67 index' },
    ],
    correct: 'd',
    brief: 'High Ki-67; HER2 overexpression also shortens disease-free survival in SDC and MEC.',
    detailed:
      'Poor-prognosis features in one review table: submandibular or sublingual primary, T3 or T4, age over 50, facial nerve paralysis or pain, high-grade histology, perineural or bone invasion, positive margins, high Ki-67 (adenoid cystic and mucoepidermoid) and HER2 overexpression (salivary duct and mucoepidermoid) [RRP]. A CRTC1-MAML2 fusion marks mucoepidermoid carcinoma and is usually low grade [WHO22].\nPearl: Proliferation index up, survival down.',
    concepts: ['staging-prognosis'],
  },
  {
    id: 'q77',
    section: 'Nerve, Neck, RT & Complications',
    type: 'mcq',
    stem: 'Before a superficial parotidectomy for a benign tumor, a patient asks about facial weakness. What should you quote?',
    options: [
      { id: 'a', text: 'About 40% early, under 5% permanent' },
      { id: 'b', text: 'About 5% early, 1% permanent' },
      { id: 'c', text: 'About 40% early, 25% permanent' },
      { id: 'd', text: 'About 90% early, 10% permanent' },
    ],
    correct: 'a',
    brief: 'Temporary weakness is common (about 40 to 46%); permanent weakness is uncommon (about 2 to 4%).',
    detailed:
      'In 256 Cleveland Clinic parotidectomies, immediate facial dysfunction occurred in 46% and permanent dysfunction in 4%. In a prospective series of 132 superficial parotidectomies for benign tumors (Ruohoalho et al.), palsy was 40.2% on day 1, 28.3% at 2 weeks, 3.9% at 6 months and 1.6% at 12 months [RRP].\nPearl: Warn about early weakness often; promise recovery usually.',
    concepts: ['complications'],
  },

  // ════════════════ SYNTHESIS CASES ════════════════

  // Case 1: smoker's tail mass
  {
    id: 'q59',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: 'A 68-year-old man with a 40 pack-year history has a soft 2.5-cm mass in the left parotid tail. Ultrasound-guided FNA shows oncocytic cells in a lymphoid background. Which test result would best support the diagnosis?',
    options: [
      { id: 'a', text: 'Low T2 signal with irregular margins on MRI' },
      { id: 'b', text: 'CRTC1-MAML2 fusion on the aspirate' },
      { id: 'c', text: 'Focal uptake on Tc-99m pertechnetate scan' },
      { id: 'd', text: 'Elevated serum amylase' },
    ],
    correct: 'c',
    brief: 'Warthin tumor is pertechnetate-hot; low T2 would point toward malignancy instead.',
    detailed:
      'Warthin tumor takes up Tc-99m pertechnetate because its oncocytes are mitochondria-rich [RR]. Intermediate to low T2 favors malignancy [CR5], and CRTC1-MAML2 marks mucoepidermoid carcinoma [CR5]. Oncocytic lesions can be confused with acinic cell carcinoma on FNA [CR5].\nPearl: Oncocytes plus lymphoid stroma in a smoker\'s tail mass is Warthin; the scan is confirmation, not a requirement.',
    concepts: ['case-tail-mass', 'warthin'],
    skoto: [SK.warthin],
  },
  {
    id: 'q60',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient.) He has no symptoms and significant cardiac disease. What management fits?',
    options: [
      { id: 'a', text: 'Total parotidectomy, because Warthin tumor transforms like pleomorphic adenoma' },
      { id: 'b', text: 'Primary radiotherapy' },
      { id: 'c', text: 'Elective neck dissection with excision' },
      { id: 'd', text: 'Observation, with excision if it grows or becomes symptomatic' },
    ],
    correct: 'd',
    brief: 'An asymptomatic Warthin tumor can be observed or excised.',
    detailed:
      'Warthin tumor can be observed if asymptomatic, or excised [RR]. FNA is most useful when surgery is high-risk [RR].\nPearl: Warthin is the one parotid neoplasm you can comfortably watch.',
    concepts: ['case-tail-mass', 'warthin'],
  },
  {
    id: 'q61',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient.) Three years later a similar soft mass appears in the right parotid. What is the most likely explanation?',
    options: [
      { id: 'a', text: 'A second Warthin tumor' },
      { id: 'b', text: 'Contralateral metastasis' },
      { id: 'c', text: 'MALT lymphoma' },
      { id: 'd', text: 'Recurrent pleomorphic adenoma' },
    ],
    correct: 'a',
    brief: 'Warthin tumor is multifocal in up to 20% and bilateral in about 10%.',
    detailed:
      'Warthin tumor is multifocal in up to 20% and bilateral in about 10% [RRP] [OWN]. Bilateral high-T2 non-enhancing lesions on MRI favor Warthin [CR5].\nPearl: Bilateral parotid masses in an older smoker are Warthin until proven otherwise.',
    concepts: ['case-tail-mass', 'warthin'],
  },

  // Case 2: nodules in the scar
  {
    id: 'q62',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: 'A 38-year-old had a parotid pleomorphic adenoma "shelled out" 10 years ago. She now has several small, firm nodules along the old scar. What is the most likely explanation?',
    options: [
      { id: 'a', text: 'Carcinoma ex pleomorphic adenoma in the scar' },
      { id: 'b', text: 'Seeded recurrence from spill or pseudopodia' },
      { id: 'c', text: 'Suture granulomas along the old Blair incision' },
      { id: 'd', text: 'New Warthin tumors in the remaining gland' },
    ],
    correct: 'b',
    brief: 'Recurrent pleomorphic adenoma is typically multinodular in the scar bed after enucleation or spillage.',
    detailed:
      'Recurrent pleomorphic adenoma arises from capsular tear or spillage, pseudopods, and multifocality, and appears as multinodular scar-bed recurrence [RR]. About one quarter of pleomorphic adenomas have pseudopodia beyond the capsule [RR].\nPearl: Multiple nodules in an old parotid scar mean seeded recurrence.',
    concepts: ['case-pa-recurrence', 'recurrent-pa'],
    skoto: [SK.pa],
  },
  {
    id: 'q63',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient.) Which study best maps the extent of disease before planning?',
    options: [
      { id: 'a', text: 'Ultrasound alone' },
      { id: 'b', text: 'Tc-99m pertechnetate scan' },
      { id: 'c', text: 'MRI of the parotid and neck' },
      { id: 'd', text: 'Plain CT without contrast' },
    ],
    correct: 'c',
    brief: 'MRI maps multinodular recurrence and its relation to the nerve.',
    detailed:
      'Recurrent pleomorphic adenoma is imaged with MRI before choosing among the options [RR]. MRI is the modality of choice for suspected neoplasm [RR].\nPearl: Recurrences are multiple; only MRI shows how many and where.',
    explanationImage: 'images/oksat/salivary-tumors/recurrent-pa-mri.webp',
    explanationImageAlt: 'Coronal MRI showing a multinodular, bright, grape-like cluster of recurrent pleomorphic adenoma in the parotid bed.',
    concepts: ['case-pa-recurrence', 'recurrent-pa'],
  },
  {
    id: 'q64',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient.) MRI shows a dozen nodules scattered among the facial nerve branches. Which statement about management is correct?',
    options: [
      { id: 'a', text: 'Enucleate each nodule through several small separate incisions' },
      { id: 'b', text: 'Radical parotidectomy with facial nerve sacrifice in every case' },
      { id: 'c', text: 'Systemic chemotherapy first, then surgery for any residual tumor' },
      { id: 'd', text: 'A ladder from observation to wide resection and radiotherapy' },
    ],
    correct: 'd',
    brief: 'A ladder: observation, local resection, nerve sacrifice, wide-field resection, radiotherapy.',
    detailed:
      'Options for recurrent pleomorphic adenoma form a ladder: observation, local resection, nerve sacrifice, wide-field resection, and radiotherapy [RR]. Each revision raises the risk to the nerve; permanent weakness is higher in revision surgery [CR5].\nPearl: The first operation is the one that decides the outcome; never enucleate.',
    concepts: ['case-pa-recurrence', 'recurrent-pa'],
  },

  // Case 3: mass with a weak lip (naive answer wrong)
  {
    id: 'q65',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: 'A 64-year-old has a 3.5-cm hard parotid mass and, for two months, weakness of the lower lip on that side. FNA shows high-grade carcinoma. A colleague plans superficial parotidectomy preserving every branch. What is the correct approach to the nerve?',
    options: [
      { id: 'a', text: 'Resect the involved branches to a negative margin and reconstruct with a graft' },
      { id: 'b', text: 'Preserve every branch and rely on radiotherapy for any residual disease' },
      { id: 'c', text: 'Sacrifice the entire nerve whatever the intraoperative findings' },
      { id: 'd', text: 'Defer surgery for neoadjuvant chemotherapy to save the nerve' },
    ],
    correct: 'a',
    brief: 'Impaired preoperative function means nerve involvement: resect the involved branches to clear margins and graft.',
    detailed:
      'A paretic nerve is resected to negative margins [CR5]; ASCO recommends resecting involved branches when preoperative movement is impaired, without a House-Brackmann threshold [A21]. Reconstruction: primary neurorrhaphy, mastoid mobilization, or a cable graft (great auricular, sural, ansa) [CR5]. Facial nerve invasion makes this T4a [AJCC8].\nPearl: The naive "preserve" is right only for a nerve that works; a weak branch next to a cancer is a branch the cancer owns.',
    concepts: ['case-paretic', 'nerve-management'],
    skoto: [SK.total, SK.graft],
  },
  {
    id: 'q66',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient.) CT and ultrasound of the neck show no nodes. How should the neck be managed?',
    options: [
      { id: 'a', text: 'Observation, because the neck is clinically negative' },
      { id: 'b', text: 'Elective neck dissection, levels II to IV' },
      { id: 'c', text: 'Elective neck dissection, levels I to V' },
      { id: 'd', text: 'Sentinel node biopsy' },
    ],
    correct: 'b',
    brief: 'High grade and T4a both trigger elective neck dissection; levels II to IV for a cN0 parotid primary.',
    detailed:
      'ASCO: elective neck treatment for high grade or T3 to T4; cN0 parotid primaries take levels II to IV [A21]. Occult nodal disease is far more common in high-grade tumors [ARM92]. If occult disease is found, a comprehensive dissection follows [RR].\nPearl: Two triggers here (grade and stage); either alone is enough.',
    concepts: ['case-paretic', 'neck-adjuvant'],
  },
  {
    id: 'q67',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient.) Final pathology: high-grade carcinoma with perineural invasion, negative margins, and two positive nodes. What adjuvant treatment is recommended?',
    options: [
      { id: 'a', text: 'Radiotherapy with concurrent cisplatin every three weeks' },
      { id: 'b', text: 'Observation, because the surgical margins were negative' },
      { id: 'c', text: 'Radiotherapy without routine concurrent chemotherapy' },
      { id: 'd', text: 'Neutron therapy in preference to standard photon therapy' },
    ],
    correct: 'c',
    brief: 'Radiotherapy for high grade, perineural invasion, and nodes; no routine concurrent chemotherapy outside a trial.',
    detailed:
      'ASCO: postoperative radiotherapy for high grade, perineural invasion, and nodal metastases, starting within 8 weeks; with perineural invasion the named nerve may be covered to the skull base; no heavy-particle preference over photon or electron; no routine concurrent chemotherapy outside a trial [A21]. Neutrons improved locoregional control but not survival in an older trial of unresectable disease and are more toxic [CR5].\nPearl: Every adverse feature here argues for radiation; none argues for chemotherapy.',
    concepts: ['case-paretic', 'neck-adjuvant'],
  },

  // Case 4: tonsil bulge
  {
    id: 'q68',
    explanationImage: IMG_PPS,
    explanationImageAlt: ALT_PPS,
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: 'A 50-year-old has mild dysphagia. The left tonsil and soft palate are pushed medially, with normal overlying mucosa. MRI shows a T2-bright mass with a waist between the mandible and the stylomandibular ligament, displacing the internal carotid posteriorly. What is the most likely diagnosis?',
    options: [
      { id: 'a', text: 'Vagal schwannoma' },
      { id: 'b', text: 'Carotid body paraganglioma' },
      { id: 'c', text: 'Peritonsillar abscess' },
      { id: 'd', text: 'Deep lobe pleomorphic adenoma' },
    ],
    correct: 'd',
    brief: 'Prestyloid, dumbbell, carotid pushed back, T2-bright: deep lobe pleomorphic adenoma.',
    detailed:
      'Prestyloid tumors push the internal carotid posteriorly and are mostly benign salivary tumors [AND27]. Deep lobe tumors pass through the stylomandibular tunnel into the parapharyngeal space and form a dumbbell [RR]. A unilateral high-T2 enhancing lesion favors pleomorphic adenoma [CR5].\nPearl: A submucosal tonsil bulge with normal mucosa is a parapharyngeal mass, not a tonsil problem.',
    concepts: ['case-pps', 'pps'],
    skoto: [SK.ppsVectors],
  },
  {
    id: 'q69',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient.) Which plan fits Andersen\'s approach?',
    options: [
      { id: 'a', text: 'MRI planning, FNA optional, transcervical approach' },
      { id: 'b', text: 'Transoral biopsy through the bulge before planning' },
      { id: 'c', text: 'Angiography and embolization, then transoral excision' },
      { id: 'd', text: 'Mandibulotomy as the standard route for every tumor' },
    ],
    correct: 'a',
    brief: 'MRI-based planning, FNA optional, transcervical or transcervical-transparotid approach.',
    detailed:
      'For parapharyngeal tumors MRI is preferred, contrast CT acceptable, and FNA is often inconclusive and not mandatory (Burkey) [AND27]. Approaches include transoral, transcervical with or without mandibulotomy, transcervical-transparotid, infratemporal fossa, and transcervical-transmastoid [CR5]. True deep lobe tumors need facial nerve identification [AND27]. Positioning is supine with oral intubation, and patients stay overnight for airway observation [AND27].\nPearl: Most prestyloid tumors come out through the neck once the stylomandibular ligament is cut.',
    concepts: ['case-pps', 'pps-surgery'],
    skoto: [SK.ppsPyramid],
  },
  {
    id: 'q70',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient.) During blunt finger delivery of the tumor, the capsule tears and a little tumor spills. What should be done?',
    options: [
      { id: 'a', text: 'Convert to radical parotidectomy with nerve sacrifice' },
      { id: 'b', text: 'Irrigate the field extensively and complete the excision' },
      { id: 'c', text: 'Stop and give primary radiotherapy' },
      { id: 'd', text: 'Nothing more, because spillage of a benign tumor does not matter' },
    ],
    correct: 'b',
    brief: 'Spillage raises recurrence risk; irrigate extensively.',
    detailed:
      'Tumor spillage raises recurrence risk, so the field is irrigated extensively if the capsule ruptures (Burkey) [AND27]. Recurrent pleomorphic adenoma arises from capsular tear or spillage, pseudopods, and multifocality [RR].\nPearl: Spill, then wash; and document it for follow-up.',
    concepts: ['case-pps', 'recurrent-pa'],
    skoto: [SK.pa],
  },
];

const __mod = { meta, DOMAINS, CONCEPTS, ITEMS };
window.__MCQ_MODULE = __mod;
(window.OKSAT_MODULES = window.OKSAT_MODULES || {})['salivary-tumors'] = __mod;
})();
