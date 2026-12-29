(function () {
// ─────────────────────────────────────────────────────────────────────
// MODULE · Foreign Bodies and Caustic Ingestion
// Pediatric Otolaryngology
// Companion module to the guide js/quiz/guides/foreign-bodies-caustic/.
// Brief: plans/quiz/2027-01-11-foreign-bodies-caustic.md. Every fact is a row
// of plans/quiz/claims/foreign-bodies-caustic.md; tags in [brackets] name its
// source. The newest guideline is keyed; older teaching is labelled
// Previous practice, and disagreements are noted under Discrepancy:.
// Figures: original schematic SVGs in images/quiz/foreign-bodies-caustic/.
// Draft: nothing here is clinically vetted.
// Schema: { meta, DOMAINS, CONCEPTS, ITEMS }
// ─────────────────────────────────────────────────────────────────────

const meta = {
  id: 'foreign-bodies-caustic',
  draft: true,
  title: 'Foreign Bodies\nand Caustic Ingestion',
  subtitle:
    'Choking, airway and esophageal foreign bodies, button batteries and caustic burns in children, sorted by how fast each has to be treated, with four synthesis cases.',
  kicker: 'Pediatric Otolaryngology',
  sources: [
    'Schoem SR, Rosbe KW, Lee ER. Aerodigestive Foreign Bodies and Caustic Ingestions. In: Cummings Pediatric Otolaryngology. Elsevier; 2021, Ch 34, pp. 483-495 [CP34]',
    'Anesthesia in Pediatric Otolaryngology. In: Cummings Pediatric Otolaryngology. Elsevier; 2021, Ch 2, p. 29 [CP2]',
    'Sidell DR, Messner AH. Evaluation and Management of the Pediatric Airway. In: Cummings Pediatric Otolaryngology. Elsevier; 2021, Ch 27, pp. 382-385 [CP27]',
    'Cummings Pediatric Otolaryngology. Elsevier; 2021, Ch 35 (pediatric swallowing, laryngopharyngeal and gastroesophageal reflux), pp. 500-501 [CP35]',
    'Cummings Review of Otolaryngology (2017), Ch 6, pp. 136-138, and Ch 7, pp. 167-168 [CR6, CR7]',
    'K.J. Lee\'s Essential Otolaryngology, 11th ed., Ch 47, airway foreign bodies (excerpt read; the caustic pages were not available) [KJL]',
    'Headmirror ENT survival guide, esophageal foreign body and button battery sections (study guide, not a primary source) [HM]',
    'Part 6: Pediatric Basic Life Support: 2025 AHA/AAP Guidelines. Circulation 2025;152(16 suppl 2):S424-S447. doi 10.1161/CIR.0000000000001370 [AHA25]',
    'Expert Panel on Pediatric Imaging. ACR Appropriateness Criteria: Ingested or Aspirated Foreign Body-Child. J Am Coll Radiol 2026;23(1):143-158. doi 10.1016/j.jacr.2025.10.028 (abstract read, not the full paper) [ACR26]',
    'National Capital Poison Center. Button Battery Ingestion Triage and Treatment Guideline. poison.org/battery/guideline, accessed December 2026 [NCPC]',
    'Mubarak A, et al. Diagnosis, management, and prevention of button battery ingestion in childhood: an ESPGHAN position paper. J Pediatr Gastroenterol Nutr 2021;73:129-136. doi 10.1097/MPG.0000000000003048 [ESP21]',
    'Sethia R, et al. Current management of button battery injuries. Laryngoscope Investig Otolaryngol 2021;6:549-563. doi 10.1002/lio2.535 [SET21]',
    'Tringali A, et al. Pediatric gastrointestinal endoscopy: ESGE/ESPGHAN guideline executive summary. Endoscopy 2017;49:83-91. doi 10.1055/s-0042-111002 [ESGE17]',
    'Oliva S, et al. Foreign body and caustic ingestions in children: a clinical practice guideline (SIGENP/AIGO). Dig Liver Dis 2020;52:1266-1281. doi 10.1016/j.dld.2020.07.016 (read through a summary, not the full paper) [SIG20]',
    'Waltzman ML, et al. A randomized clinical trial of the management of esophageal coins in children. Pediatrics 2005;116:614-619. doi 10.1542/peds.2004-2555 (abstract read, not the full paper) [WALTZ05]',
    'Usta M, et al. High doses of methylprednisolone in the management of caustic esophageal burns. Pediatrics 2014;133:E1518-E1524. doi 10.1542/peds.2013-3331 (abstract read, not the full paper) [USTA14]',
    'Liu Y, Chen L, Li S. Controlled ventilation or spontaneous respiration in anesthesia for tracheobronchial foreign body removal: a meta-analysis. Paediatr Anaesth 2014;24:1023-1030. doi 10.1111/pan.12469 (abstract read, not the full paper) [LIU14]',
    'Azzi JL, et al. A systematic review and meta-analysis of computed tomography in the diagnosis of pediatric foreign body aspiration. Int J Pediatr Otorhinolaryngol 2023;165:111429. doi 10.1016/j.ijporl.2022.111429 (abstract read, not the full paper) [AZZI23]',
    'Foreign Body Ingestion in Children: A Narrative Review of Time-Critical Risk Stratification and Contemporary Management. Children 2026;13(8):1049. doi 10.3390/children13081049 [FBI26]',
    'Betalli P, et al. Update on management of caustic and foreign body ingestion in children. Diagn Ther Endosc 2009;2009:969868. doi 10.1155/2009/969868 [BET09]',
    'Schmidt YM, et al. The use of honey in button battery ingestions: a systematic review. Front Pediatr 2023;11:1259780. doi 10.3389/fped.2023.1259780 [HON23]',
    'Philteos J, et al. Airway complications resulting from pediatric esophageal button battery impaction: a systematic review. JAMA Otolaryngol Head Neck Surg 2022;148:677-683. doi 10.1001/jamaoto.2022.0848 (abstract read, not the full paper) [PHIL22]',
    'Gragnaniello P, et al. Caustic ingestion in children: a prospective analysis of poor outcome key predictors useful for clinical management optimization. J Pediatr Gastroenterol Nutr 2026. doi 10.1002/jpn3.70623 (abstract read, not the full paper) [GRA26]',
    'Zaki RAM, et al. Topical mitomycin C application versus intralesional corticosteroid injection in the management of caustic esophageal strictures in pediatrics: a randomized controlled trial. J Pediatr Surg 2026;61(3):162884. doi 10.1016/j.jpedsurg.2025.162884 (abstract read, not the full paper) [ZAK26]',
    'UK Health Security Agency. Sodium hypochlorite: toxicological overview. gov.uk, accessed December 2026 [UKHSA]',
  ],
};

const DOMAINS = {
  child:    { label: 'The Choking Child',        color: '#8B6F47', hex: 'rgba(139,111,71,0.13)' },
  airway:   { label: 'Airway Foreign Body',      color: '#2C5454', hex: 'rgba(44,84,84,0.14)' },
  esoph:    { label: 'Esophageal Foreign Body',  color: '#4E6B4A', hex: 'rgba(78,107,74,0.14)' },
  battery:  { label: 'Button Battery',           color: '#8C2F22', hex: 'rgba(140,47,34,0.12)' },
  caustic:  { label: 'Caustic Ingestion',        color: '#3F5A7A', hex: 'rgba(63,90,122,0.14)' },
  cases:    { label: 'Synthesis Cases',          color: '#6E4A6B', hex: 'rgba(110,74,107,0.14)' },
};

const CONCEPTS = {
  // child
  'epidemiology':        { label: 'Who and What',              domain: 'child' },
  'phases':              { label: 'Three Phases',              domain: 'child' },
  'choking-bls':         { label: 'Complete Obstruction',      domain: 'child' },
  // airway
  'airway-dx':           { label: 'Suspecting It',             domain: 'airway' },
  'airway-imaging':      { label: 'Airway Imaging',            domain: 'airway' },
  'airway-anesthesia':   { label: 'Anesthesia & Ventilation',  domain: 'airway' },
  'rigid-bronch':        { label: 'Rigid Bronchoscopy',        domain: 'airway' },
  'airway-post':         { label: 'After Removal',             domain: 'airway' },
  // esoph
  'eso-sites':           { label: 'Four Narrowings',           domain: 'esoph' },
  'eso-film':            { label: 'Reading the Film',          domain: 'esoph' },
  'eso-timing':          { label: 'The Clock',                 domain: 'esoph' },
  'esophagoscopy':       { label: 'Esophagoscopy',             domain: 'esoph' },
  // battery
  'battery-mechanism':   { label: 'How It Burns',              domain: 'battery' },
  'battery-film':        { label: 'Halo, Step & 3 N\'s',       domain: 'battery' },
  'battery-removal':     { label: 'Before & During Removal',   domain: 'battery' },
  'battery-late':        { label: 'After Removal',             domain: 'battery' },
  // caustic
  'caustic-mechanism':   { label: 'Agent & Injury',            domain: 'caustic' },
  'caustic-first':       { label: 'The First Hour',            domain: 'caustic' },
  'caustic-endoscopy':   { label: 'Who & When to Scope',       domain: 'caustic' },
  'caustic-grade':       { label: 'Zargar Grade & Treatment',  domain: 'caustic' },
  'caustic-late':        { label: 'Stricture & Follow-up',     domain: 'caustic' },
  // cases
  'case-asthma':         { label: 'Case: Asthma That Is Not',  domain: 'cases' },
  'case-coin':           { label: 'Case: "She Ate Money"',     domain: 'cases' },
  'case-late-battery':   { label: 'Case: The Late Battery',    domain: 'cases' },
  'case-lye':            { label: 'Case: A Clean Mouth',       domain: 'cases' },
};

const SK = {
  tb: 'Pediatrics/Tracheobronchial foreign body aspiration presents with choking and air trapping requiring rigid bronchoscopy',
  rb: 'Laryngology/Rigid bronchoscopy technique for pediatric airway foreign body removal requires systematic distal-to-proximal examination',
  rot: 'Laryngology/Rigid bronchoscopy requires 90-degree rotation through the glottis',
  stridor: 'Pediatrics/Inspiratory, biphasic, and expiratory stridor localize pediatric airway obstruction to supraglottic, subglottic, and tracheobronchial subsites',
  sites: 'Laryngology/Esophageal foreign body locations correspond to anatomic narrowings at the cricopharyngeus, aortic arch, and lower esophageal sphincter',
  bb: 'Pediatrics/Pediatric esophageal button battery impaction causes liquefaction necrosis within two hours and mandates emergent endoscopic extraction',
  ca: 'Laryngology/Caustic ingestion injury is graded endoscopically by the Zargar classification within forty-eight hours',
};

const ITEMS = [

  // ════════════════ THE CHOKING CHILD ════════════════

  {
    id: 'q1',
    section: 'The Choking Child',
    type: 'recall',
    stem: 'Give three reasons why aspiration peaks in children under 3 years.',
    answer:
      '• They put objects in the mouth and cannot tell food from non-food\n• Molars are incomplete, so nuts and hard food are not ground\n• Swallowing is immature, and they run and play while eating',
    brief: 'Mouthing, missing molars and an immature swallow; boys more than girls.',
    detailed:
      'Aerodigestive foreign bodies occur mostly in boys under 3 [CP34 p. 484]. The commonest airway objects are peanuts, seeds and vegetable matter; the commonest esophageal objects are coins and pins [CP34 p. 483].\nPearl: Nuts and seeds usually end up in the airway, coins and pins in the esophagus, but not reliably enough to skip the film.',
    concepts: ['epidemiology'],
    skoto: [SK.tb],
  },
  {
    id: 'q2',
    section: 'The Choking Child',
    type: 'mcq',
    stem: 'A child is referred for a swallowed or inhaled object. Before you know anything else, which location is most likely, and what usually happens to it?',
    options: [
      { id: 'a', text: 'Bronchus, and most such objects are coughed out within days' },
      { id: 'b', text: 'Esophagus, and most such objects pass into the stomach' },
      { id: 'c', text: 'Trachea, and most such objects need a bronchoscopy' },
      { id: 'd', text: 'Esophagus, and most such objects need an open operation' },
    ],
    correct: 'b',
    brief: 'Esophageal foreign bodies are about twice as common as bronchial ones, and most pass.',
    detailed:
      'Of esophageal objects that reach medical care, 10 to 20% need endoscopic removal and fewer than 1% an open operation [CP34 p. 484]. Bronchial objects are rarer but are never left to pass [CP34 p. 488].\nPearl: Some esophageal objects may be left to pass. A bronchial object always has to come out, so only the timing is in question.',
    concepts: ['epidemiology'],
  },
  {
    id: 'q3',
    section: 'The Choking Child',
    type: 'recall',
    stem: 'Name the three clinical phases of an aspirated or ingested foreign body.',
    answer:
      '• Impaction: choking, gagging, coughing\n• Asymptomatic interval: the object settles and the reflexes tire, for hours to weeks\n• Complications: obstruction, infection, perforation',
    brief: 'Impaction, quiet interval, complications.',
    detailed:
      'The second phase is where the diagnosis is missed, because the child looks well [CP34 p. 486].\nPearl: When the choking stops, the object has been expelled or the airway reflexes have tired. The exam cannot tell you which.',
    concepts: ['phases'],
  },
  {
    id: 'q4',
    section: 'The Choking Child',
    type: 'mcq',
    stem: 'A 2-year-old choked on trail mix last night. Today he is playing, afebrile, with a normal chest exam. What does the normal exam tell you?',
    options: [
      { id: 'a', text: 'The object was expelled, because an airway object causes continuous symptoms' },
      { id: 'b', text: 'The object is in the esophagus, because a bronchial object always causes wheeze' },
      { id: 'c', text: 'He can be discharged unless fever or cough develops within the next week' },
      { id: 'd', text: 'He may be in the quiet phase, so the history alone still drives the work-up' },
    ],
    correct: 'd',
    brief: 'A well child after a witnessed choke may be in the asymptomatic phase.',
    detailed:
      'The quiet phase can last hours to weeks [CP34 p. 486]. A convincing history is enough for endoscopy even when imaging is normal [CP34 p. 487].\nPearl: Ask who saw it, what was in the hand, and what is missing from the bag.',
    concepts: ['phases'],
    skoto: [SK.tb],
  },
  {
    id: 'q5',
    section: 'The Choking Child',
    type: 'mcq',
    stem: 'An 8-month-old at the dinner table is silent, cyanotic and cannot cry. She is still responsive. What do you do?',
    options: [
      { id: 'a', text: 'Cycles of 5 back blows then 5 chest thrusts' },
      { id: 'b', text: 'Cycles of 5 back blows then 5 abdominal thrusts' },
      { id: 'c', text: 'A finger sweep, then mouth-to-mouth breaths' },
      { id: 'd', text: 'Abdominal thrusts until the object comes out' },
    ],
    correct: 'a',
    brief: 'Infant with severe obstruction: 5 back blows, 5 chest thrusts, repeated.',
    detailed:
      'Chest thrusts use the heel of one hand. Abdominal thrusts are not recommended in infants because of abdominal organ injury [AHA25]. If she becomes unresponsive, start CPR with compressions and look for a visible object each time you open the airway [AHA25].\nPearl: Under 1 year the thrust goes to the chest, not the abdomen.',
    concepts: ['choking-bls'],
  },
  {
    id: 'q6',
    section: 'The Choking Child',
    type: 'mcq',
    stem: 'A 4-year-old chokes on a grape and cannot make a sound. Under the 2025 AHA/AAP guideline, what comes first?',
    options: [
      { id: 'a', text: '5 abdominal thrusts, then 5 back blows' },
      { id: 'b', text: '5 back blows, then 5 chest thrusts' },
      { id: 'c', text: '5 back blows, then 5 abdominal thrusts' },
      { id: 'd', text: 'Abdominal thrusts only, without pause' },
    ],
    correct: 'c',
    brief: 'In a child, back blows now come first, alternating with abdominal thrusts.',
    detailed:
      'The 2025 guideline changed the sequence from abdominal thrusts first to cycles of 5 back blows and 5 abdominal thrusts. Observational data suggested back blows clear objects better, and one sequence is easier to teach [AHA25].\n**Previous practice:** abdominal thrusts alone, still in older question banks.\nPearl: Back blows come first at every age. Only the thrust changes: chest in infants, abdominal in children.',
    concepts: ['choking-bls'],
  },
  {
    id: 'q7',
    section: 'The Choking Child',
    type: 'mcq',
    stem: 'A child with a partly obstructing laryngeal object is coughing hard and still making sounds. Which first step is right?',
    options: [
      { id: 'a', text: 'Sweep the hypopharynx with a finger to dislodge the object' },
      { id: 'b', text: 'Let the child cough and watch for loss of voice or cough' },
      { id: 'c', text: 'Begin back blows and thrusts to shorten the obstruction' },
      { id: 'd', text: 'Give nebulized albuterol and start chest physiotherapy' },
    ],
    correct: 'b',
    brief: 'An effective cough is the best clearing maneuver; watch for severe obstruction.',
    detailed:
      'With mild obstruction the child coughs and makes sounds, and should be allowed to clear it [AHA25]. A blind finger sweep is a Class 3 (harm) maneuver [AHA25]: it can drive the object into the larynx or esophagus. Chest physiotherapy and bronchodilators can turn a partial obstruction into a complete one [CP34 p. 490].\nPearl: A child who can make sound is still moving air. Let the cough work, and act when sound or air movement stops.',
    concepts: ['choking-bls'],
  },

  // ════════════════ AIRWAY FOREIGN BODY ════════════════

  {
    id: 'q8',
    section: 'Airway Foreign Body',
    type: 'mcq',
    stem: 'A 22-month-old has had 3 weeks of right-sided wheeze that has not changed with albuterol or two steroid courses. What is the diagnosis until proven otherwise?',
    options: [
      { id: 'a', text: 'Persistent viral bronchiolitis' },
      { id: 'b', text: 'Moderate persistent asthma' },
      { id: 'c', text: 'Bronchial foreign body' },
      { id: 'd', text: 'Tracheomalacia with infection' },
    ],
    correct: 'c',
    brief: 'Focal wheeze that ignores asthma treatment is a foreign body.',
    detailed:
      'Asthma that does not respond to bronchodilators or steroids, and pneumonia that returns, both keep a foreign body on the list [CP34 p. 486]. Asymmetric breath sounds point to a bronchial object [CP34 p. 486].\nPearl: Asthma usually causes wheeze on both sides. Wheeze on one side should make you look for a foreign body.',
    concepts: ['airway-dx'],
    skoto: [SK.tb, SK.stridor],
  },
  {
    id: 'q9',
    section: 'Airway Foreign Body',
    type: 'mcq',
    stem: 'Why is the right main bronchus the commoner resting place for an aspirated object?',
    options: [
      { id: 'a', text: 'It is longer and narrower, so objects wedge there' },
      { id: 'b', text: 'It has weaker cartilage and collapses in expiration' },
      { id: 'c', text: 'The right lung has fewer lobes and a lower airflow' },
      { id: 'd', text: 'It is wider and runs more vertically than the left' },
    ],
    correct: 'd',
    brief: 'Wider and more vertical.',
    detailed:
      'The wider lumen and steeper path favor the right side [CP34 p. 484].\nCaveat: the bronchial angles quoted for toddlers differ between references, so the angle itself is not tested here.\nPearl: The right side is likelier, not certain. Inspect both sides with the bronchoscope every time.',
    concepts: ['airway-dx'],
    skoto: [SK.tb],
  },
  {
    id: 'q10',
    section: 'Airway Foreign Body',
    type: 'mcq',
    stem: 'Which airway foreign body needs the fastest route to the operating room, and why?',
    options: [
      { id: 'a', text: 'Tracheal, because it can obstruct both lungs at once' },
      { id: 'b', text: 'Left main bronchus, because the lumen there is narrow' },
      { id: 'c', text: 'Right lower lobe, because it causes early pneumonia' },
      { id: 'd', text: 'Right main bronchus, because it is the commonest site' },
    ],
    correct: 'a',
    brief: 'A tracheal object threatens complete obstruction.',
    detailed:
      'From 80 to 90% of airway objects are bronchial; laryngeal and tracheal ones are uncommon but more likely to obstruct completely [CP34 p. 488]. Noisy breathing helps with the level: inspiratory stridor suggests the supraglottis or glottis, biphasic the glottis, subglottis or cervical trachea, and expiratory the thoracic trachea or a main bronchus [CP27 pp. 382-385].\nPearl: Most airway objects are bronchial, but a tracheal object is the one most likely to obstruct completely.',
    concepts: ['airway-dx'],
  },
  {
    id: 'q11',
    section: 'Airway Foreign Body',
    type: 'recall',
    stem: 'List the findings that suggest a bronchial foreign body on history and examination, and say which carries the most weight.',
    answer:
      '• Witnessed choking or aspiration (most important)\n• Cough\n• Unilateral or asymmetric reduced breath sounds\n• Wheeze or prolonged expiration, often focal\n• "Asthma" that does not respond, or recurrent pneumonia',
    brief: 'The witnessed event outweighs the exam and the film.',
    detailed:
      'Cough, decreased breath sounds and wheeze are the most reliable signs, but any of them may be absent [CP34 p. 486]. A reliable history is the most important diagnostic factor [CP34 p. 483].\nPearl: No single sign, and no normal exam, excludes a bronchial object.',
    concepts: ['airway-dx'],
    skoto: [SK.tb],
  },
  {
    id: 'q12',
    section: 'Airway Foreign Body',
    type: 'recall',
    stem: 'Explain the ball-valve mechanism of a bronchial foreign body and what an expiratory film shows.',
    answer:
      '• The bronchus widens on inspiration, so air passes the object\n• It narrows on expiration, so air is trapped beyond it\n• Expiratory film: the affected lung stays inflated and lucent, and the mediastinum shifts to the other side',
    brief: 'Air gets in and not out; the obstructed side stays big when the other empties.',
    detailed:
      'Localized hyperinflation or atelectasis may be the only radiographic evidence, because only about 11% of airway objects are radiopaque [CP34 pp. 486–487].\nPearl: When the bronchus is completely blocked, the lung collapses and the mediastinum moves toward the object instead of away from it.',
    explanationImage: 'images/quiz/foreign-bodies-caustic/ball-valve.svg',
    explanationImageAlt: 'Schematic of the chest in inspiration and expiration with an object in the right main bronchus: the right lung stays inflated on expiration and the mediastinum shifts to the left.',
    concepts: ['airway-imaging'],
    skoto: [SK.tb],
  },
  {
    id: 'q13',
    section: 'Airway Foreign Body',
    type: 'mcq',
    stem: 'A 2-year-old was seen to choke on a peanut. There is a faint right wheeze. Frontal and lateral films are normal. What next?',
    options: [
      { id: 'a', text: 'Bilateral decubitus films' },
      { id: 'b', text: 'Repeat films in 24 hours' },
      { id: 'c', text: 'Trial of inhaled steroid' },
      { id: 'd', text: 'Rigid bronchoscopy' },
    ],
    correct: 'd',
    brief: 'A convincing history with signs goes to bronchoscopy whatever the film shows.',
    detailed:
      'As many as 25% of children with a proven airway object have normal radiographs [CP34 p. 487]. A witnessed aspiration justifies rigid endoscopy with normal imaging [CP34 p. 487].\nPearl: An abnormal film supports the diagnosis. A normal film does not exclude it.',
    concepts: ['airway-imaging'],
    skoto: [SK.tb],
  },
  {
    id: 'q14',
    section: 'Airway Foreign Body',
    type: 'mcq',
    stem: 'A 3-year-old has a cough and a vague story of "maybe" choking. Exam and two-view films are normal and he is stable. Which next study fits current imaging guidance?',
    options: [
      { id: 'a', text: 'Right and left lateral decubitus films' },
      { id: 'b', text: 'Low-dose chest CT without contrast' },
      { id: 'c', text: 'Fluoroscopy of the diaphragms' },
      { id: 'd', text: 'Barium swallow under fluoroscopy' },
    ],
    correct: 'b',
    brief: 'After negative films in a doubtful case, noncontrast chest CT is the next study.',
    detailed:
      'The 2026 ACR criteria rate noncontrast chest CT usually appropriate after negative films, and decubitus films and fluoroscopy usually not appropriate [ACR26]. A meta-analysis of 16 studies found sensitivity 98.8% and specificity 96.6% [AZZI23].\n**Previous practice:** expiratory or decubitus films [CR6 p. 136].\n**Discrepancy:** one board review reserves CT for symptoms that persist after a negative bronchoscopy, because CT may need its own anesthetic [KJL]. ACR 2026 is newer and is keyed here.\nCaveat: those accuracy figures come from children already suspected of aspiration, and about 70% were sedated, so CT is not a free test.\nPearl: Use CT when the history is doubtful. Do not let it delay bronchoscopy when the history is convincing.',
    concepts: ['airway-imaging'],
  },
  {
    id: 'q15',
    section: 'Airway Foreign Body',
    type: 'mcq',
    stem: 'What is the traditional argument for keeping a child breathing spontaneously during removal of a bronchial foreign body?',
    options: [
      { id: 'a', text: 'It avoids pushing the object distally and preserves ventilation if it is dropped' },
      { id: 'b', text: 'It removes the need for topical anesthesia of the larynx and the trachea' },
      { id: 'c', text: 'It prevents laryngospasm better than controlled ventilation with paralysis' },
      { id: 'd', text: 'It guarantees an unmoving field and a constant depth of anesthesia' },
    ],
    correct: 'a',
    brief: 'Negative-pressure breathing avoids distal migration and buys time if the grip fails.',
    detailed:
      'Inspiration also widens the airway [CP34 p. 489]. The cost is depth: too deep brings apnea, too light brings movement and possible injury to the bronchial tree [CP34 p. 489]. The anesthesia chapter agrees that spontaneous ventilation is usually desirable but hard to sustain, and it puts clearing the airway ahead of fasting time [CP2 p. 29].\nPearl: Agree the ventilation plan and the backup with anesthesia before the child is in the room.',
    concepts: ['airway-anesthesia'],
    skoto: [SK.rb],
  },
  {
    id: 'q16',
    section: 'Airway Foreign Body',
    type: 'mcq',
    stem: 'A pooled analysis compared controlled with spontaneous ventilation for airway foreign body removal in 864 children. What did it find with controlled ventilation?',
    options: [
      { id: 'a', text: 'More desaturation, with no significant difference in laryngospasm' },
      { id: 'b', text: 'More distal migration of the object and a longer operation' },
      { id: 'c', text: 'Less laryngospasm, with no significant difference in desaturation' },
      { id: 'd', text: 'Fewer failed removals, at the cost of more laryngeal edema' },
    ],
    correct: 'c',
    brief: 'Laryngospasm was less common and the operation shorter; desaturation did not differ.',
    detailed:
      'Odds ratio 0.27 (95% CI 0.10–0.76) for laryngospasm and 0.70 (0.30–1.63) for desaturation; the operation was about 9 minutes shorter [LIU14]. The authors conclude that the evidence does not favor either method.\n**Discrepancy:** some teaching notes forbid paralysis and positive pressure outright. Both Cummings chapters treat the choice as unsettled [CP34 p. 489] [CP2 p. 29], and so does this module.\nPearl: The wide interval for desaturation means a difference was not shown. It does not mean the two methods were shown to be equal.',
    concepts: ['airway-anesthesia'],
    skoto: [SK.rb],
  },
  {
    id: 'q17',
    section: 'Airway Foreign Body',
    type: 'recall',
    stem: 'List the steps of rigid bronchoscopy for a bronchial foreign body, from set-up to the last look.',
    answer:
      '• Lay out and test age-appropriate scopes, telescopes and forceps before induction; agree the plan with anesthesia\n• Mask induction, then topical lidocaine to the cords, dosed by weight\n• Direct laryngoscopy: search the oropharynx, hypopharynx and larynx\n• Pass the bronchoscope, connect ventilation, examine trachea and both bronchi\n• Grasp under vision; withdraw object, forceps and scope as one unit\n• Repeat bronchoscopy for a second object or fragment',
    brief: 'Prepare, topicalize, look on the way down, remove as one unit, look again.',
    detailed:
      'A repeat bronchoscopy confirms that nothing else remains [CP34 p. 489].\nPearl: Test the forceps on a similar object before the child is asleep, so equipment problems are found while the airway is still safe.',
    concepts: ['rigid-bronch'],
    skoto: [SK.rb, SK.rot],
  },
  {
    id: 'q18',
    section: 'Airway Foreign Body',
    type: 'mcq',
    stem: 'Why are the object, the forceps and the bronchoscope withdrawn together?',
    options: [
      { id: 'a', text: 'The forceps cannot be opened again once they have closed on a solid object' },
      { id: 'b', text: 'Ventilation is only possible while the scope is moving through the glottis' },
      { id: 'c', text: 'The telescope would otherwise fog as it is drawn back through the sheath' },
      { id: 'd', text: 'The object is usually too large for the scope and would be stripped off at its tip' },
    ],
    correct: 'd',
    brief: 'Most objects do not fit through the sheath; as a unit the grip is not lost at the glottis.',
    detailed:
      'Premature release can obstruct the airway [CP34 p. 489]. A sharp object is the exception in detail: grasp the sharp end and keep it inside the tip of the scope [CP34 p. 490]. That most objects are larger than the sheath is from the owner\'s note [sk.oto].\nPearl: The grip is most easily lost at the glottis, so withdraw slowly there.',
    concepts: ['rigid-bronch'],
    skoto: [SK.tb, SK.rb],
  },
  {
    id: 'q19',
    section: 'Airway Foreign Body',
    type: 'mcq',
    stem: 'A peanut slips from the forceps at the subglottis. You cannot regrasp it, and ventilation is lost. What is the rescue?',
    options: [
      { id: 'a', text: 'Withdraw the scope and give positive pressure by face mask' },
      { id: 'b', text: 'Stop, wake the child, and let the cough reflex expel it' },
      { id: 'c', text: 'Push it down into a main bronchus and ventilate the other lung' },
      { id: 'd', text: 'Pass a flexible bronchoscope through the obstructed segment' },
    ],
    correct: 'c',
    brief: 'Convert a tracheal obstruction into a bronchial one.',
    detailed:
      'If the object cannot be retrieved and obstruction is complete or nearly so, pushing it farther down temporarily relieves the obstruction [CP34 p. 490]. Rarely, tracheotomy or thoracotomy is needed [CP34 p. 490].\nPearl: Ventilating one lung keeps the child alive while you plan the next attempt.',
    concepts: ['rigid-bronch'],
    skoto: [SK.rb],
  },
  {
    id: 'q20',
    section: 'Airway Foreign Body',
    type: 'mcq',
    stem: 'What is the main safety objection to flexible bronchoscopy as the tool for removing an airway foreign body?',
    options: [
      { id: 'a', text: 'The airway is unprotected and a dropped object may leave no way to ventilate' },
      { id: 'b', text: 'It cannot reach the segmental bronchi, where most of the objects lodge' },
      { id: 'c', text: 'It needs deeper anesthesia and full paralysis, unlike a rigid bronchoscope' },
      { id: 'd', text: 'It has no working channel, so nothing can be grasped under direct vision' },
    ],
    correct: 'a',
    brief: 'No protected airway and no ventilating channel if control is lost.',
    detailed:
      'One series reported removal in 91.3% by flexible bronchoscopy, so it can work [CP34 p. 490]. Its clearest role is the distal airway, where a rigid scope will not fit [CP34 p. 490].\nPearl: A rigid bronchoscope ventilates the child while you work, which is why it remains the first choice.',
    concepts: ['rigid-bronch'],
  },
  {
    id: 'q21',
    section: 'Airway Foreign Body',
    type: 'mcq',
    stem: 'Which retained object is most likely to leave an inflamed, edematous bronchus after a week?',
    options: [
      { id: 'a', text: 'A plastic bead, because its smooth surface seals the lumen' },
      { id: 'b', text: 'A peanut, because its oils and proteins irritate the mucosa' },
      { id: 'c', text: 'A steel screw, because corrosion products necrose cartilage' },
      { id: 'd', text: 'A glass marble, because its weight compresses the wall' },
    ],
    correct: 'b',
    brief: 'Organic matter causes a chemical bronchitis, and it swells.',
    detailed:
      'Nut oils and proteins inflame, organic matter absorbs fluid and swells, and organic objects carry higher complication rates [CP34 pp. 488, 490–491].\nPearl: A long dwell time and organic material predict a difficult case, with granulation tissue and bleeding.',
    concepts: ['airway-post'],
  },
  {
    id: 'q22',
    section: 'Airway Foreign Body',
    type: 'recall',
    stem: 'Name the main complications of rigid bronchoscopy for a foreign body, and what is not given routinely afterwards.',
    answer:
      '• Failure to remove the object\n• Laryngeal edema\n• Pneumothorax, pneumomediastinum, subcutaneous emphysema\n• Not routine: antibiotics or steroids, unless there is significant airway injury or edema',
    brief: 'Edema and air leak; no routine antibiotics or steroids.',
    detailed:
      'Aerodigestive endoscopy has a reported complication rate of 1 to 8%, rising with dwell time [CP34 p. 490]. Dexamethasone 0.5 to 1.0 mg/kg may be given for significant edema, but steroids have not been shown to lower complication rates [CP34 p. 490].\nPearl: Treat new stridor in recovery as laryngeal edema or a second object until you have looked.',
    concepts: ['airway-post'],
  },

  // ════════════════ ESOPHAGEAL FOREIGN BODY ════════════════

  {
    id: 'q23',
    section: 'Esophageal Foreign Body',
    type: 'recall',
    stem: 'Name the four esophageal narrowings where foreign bodies lodge, from top to bottom.',
    answer:
      '• Upper esophageal sphincter (cricopharyngeus)\n• Aortic arch\n• Left main bronchus\n• Lower esophageal sphincter',
    brief: 'Cricopharyngeus, arch, left main bronchus, lower sphincter.',
    detailed:
      'These are the four routine sites [CR6 p. 136] [CP34 p. 488]. The owner\'s notes count three by merging the arch and the bronchus [sk.oto].\nPearl: A swallowed caustic lingers at the same four sites, so strictures tend to form there too [CP34 p. 494].',
    explanationImage: 'images/quiz/foreign-bodies-caustic/narrowings.svg',
    explanationImageAlt: 'Schematic of the esophagus from the front with four narrowings marked: cricopharyngeus, aortic arch, left main bronchus and lower esophageal sphincter, each with the structure beside it.',
    concepts: ['eso-sites'],
    skoto: [SK.sites],
  },
  {
    id: 'q24',
    section: 'Esophageal Foreign Body',
    type: 'mcq',
    stem: 'At which level does an esophageal foreign body most often stop in an otherwise healthy child?',
    options: [
      { id: 'a', text: 'Where the aortic arch crosses it' },
      { id: 'b', text: 'Just beyond the cricopharyngeus' },
      { id: 'c', text: 'At the left main bronchus' },
      { id: 'd', text: 'At the lower esophageal sphincter' },
    ],
    correct: 'b',
    brief: 'Just below the cricopharyngeus, at the thoracic inlet.',
    detailed:
      'Objects lodge there unless there is a congenital or acquired stenosis [CP34 p. 488].\nPearl: If the object has stopped at another level, or the object is food, look for a stricture or another esophageal disease.',
    concepts: ['eso-sites'],
    skoto: [SK.sites],
  },
  {
    id: 'q25',
    section: 'Esophageal Foreign Body',
    type: 'mcq',
    stem: 'A frontal chest film shows a disc face-on at the thoracic inlet. What does its orientation tell you, and how do you confirm it?',
    options: [
      { id: 'a', text: 'Certainly esophageal; no further film is needed' },
      { id: 'b', text: 'Probably tracheal; confirm with an expiratory film' },
      { id: 'c', text: 'Certainly tracheal; go directly to bronchoscopy' },
      { id: 'd', text: 'Probably esophageal; confirm on the lateral film' },
    ],
    correct: 'd',
    brief: 'Coronal suggests esophagus; the lateral film settles it.',
    detailed:
      'The teaching that coronal discs are esophageal and sagittal ones tracheal is not universally true: esophageal objects can lie either way [CP34 p. 487]. Some board cards state it as a fixed rule. The lateral shows whether the disc is behind the airway [CP34 p. 487].\nPearl: Always get a frontal and a lateral view. The lateral also shows the step of a battery.',
    concepts: ['eso-film'],
    skoto: [SK.sites],
  },
  {
    id: 'q26',
    section: 'Esophageal Foreign Body',
    type: 'mcq',
    stem: 'An 11-month-old has stridor and feeds poorly. Films show a coin in the upper esophagus. Why is she stridulous?',
    options: [
      { id: 'a', text: 'The coin compresses the soft trachea from behind' },
      { id: 'b', text: 'A second coin must be lying in the larynx' },
      { id: 'c', text: 'The coin has paralyzed both vocal folds' },
      { id: 'd', text: 'Reflux from the coin has inflamed the glottis' },
    ],
    correct: 'a',
    brief: 'An esophageal object can present as an airway problem in a small child.',
    detailed:
      'Young children have small, compressible tracheas that share a wall with the esophagus [CP34 p. 486]. In one series 47% of children with an esophageal object had no symptoms, while 92% of ingestions had been witnessed [CP34 p. 486].\nPearl: Stridor plus poor feeding deserves a film that includes the esophagus.',
    concepts: ['eso-film'],
  },
  {
    id: 'q27',
    section: 'Esophageal Foreign Body',
    type: 'mcq',
    stem: 'A healthy 6-year-old swallowed a coin 3 hours ago. It sits in the distal esophagus. He has no symptoms and no esophageal disease. What is reasonable?',
    options: [
      { id: 'a', text: 'Observe at home and repeat the film in a week' },
      { id: 'b', text: 'Remove it within 2 hours of arrival in all cases' },
      { id: 'c', text: 'Observe 8 to 16 hours, then repeat the film' },
      { id: 'd', text: 'Give a proteolytic enzyme and repeat the film' },
    ],
    correct: 'c',
    brief: 'Short observation is fine if the plan still ends inside 24 hours.',
    detailed:
      'In a randomized trial of 60 asymptomatic children, 23% and 30% of coins passed on their own; distal coins and older children did better [WALTZ05]. European guidance removes esophageal coins within 24 hours even without symptoms, and within 2 hours with symptoms [ESGE17]. The two fit together if observation ends inside that window.\nCaveat: the trial was too small to show that waiting is as safe.\nPearl: Observe only an object you have confirmed is a coin. A battery in the esophagus is never observed.',
    concepts: ['eso-timing'],
    skoto: [SK.sites],
  },
  {
    id: 'q28',
    section: 'Esophageal Foreign Body',
    type: 'mcq',
    stem: 'A 6-year-old has a coin in the distal esophagus. He is drooling and cannot swallow his saliva. How soon should it come out?',
    options: [
      { id: 'a', text: 'Urgently, within about 24 hours' },
      { id: 'b', text: 'Emergently, within about 2 hours' },
      { id: 'c', text: 'After 8 to 16 hours of observation' },
      { id: 'd', text: 'Electively, once he has been fasted 8 hours' },
    ],
    correct: 'b',
    brief: 'Symptoms move any esophageal object to the emergent column.',
    detailed:
      'A symptomatic blunt object or food bolus is removed within 2 hours [ESGE17]. Symptoms, sharp or caustic objects, young age and more than 24 hours of dwell all rule out observation [CP34 p. 488].\nPearl: Drooling means saliva is not getting past the object, so the child can aspirate it. Removal cannot wait.',
    explanationImage: 'images/quiz/foreign-bodies-caustic/removal-clock.svg',
    explanationImageAlt: 'Four columns, now, under 2 hours, under 24 hours and observe, with the objects that belong in each.',
    concepts: ['eso-timing'],
  },
  {
    id: 'q29',
    section: 'Esophageal Foreign Body',
    type: 'mcq',
    stem: 'A 7-year-old swallowed two small rare-earth magnets an hour apart. Both are in the stomach and he feels well. Why remove them urgently?',
    options: [
      { id: 'a', text: 'They release neodymium, which is absorbed and toxic to the kidney' },
      { id: 'b', text: 'They generate a current that burns the gastric mucosa within hours' },
      { id: 'c', text: 'They can attract across bowel loops and perforate the walls between them' },
      { id: 'd', text: 'They swell in gastric fluid and obstruct the pylorus within a day' },
    ],
    correct: 'c',
    brief: 'Two magnets, or a magnet with metal, trap bowel between them.',
    detailed:
      'Pressure necrosis leads to fistula, perforation, volvulus and sepsis [CP34 p. 484] [FBI26]. Magnets within endoscopic reach are removed within 24 hours [ESGE17]. A single magnet often passes [CP34 p. 484].\nPearl: Two magnets stuck together can look like one on a film. Get two views and count again [FBI26].',
    concepts: ['eso-timing'],
  },
  {
    id: 'q30',
    section: 'Esophageal Foreign Body',
    type: 'mcq',
    stem: 'A 14-year-old has a piece of chicken stuck in the esophagus, for the second time this year. After it is cleared, what should the endoscopist do?',
    options: [
      { id: 'a', text: 'Dilate the esophagus empirically to adult size' },
      { id: 'b', text: 'Start a proton pump inhibitor and discharge him' },
      { id: 'c', text: 'Order manometry and avoid further endoscopy' },
      { id: 'd', text: 'Look for and biopsy for eosinophilic esophagitis' },
    ],
    correct: 'd',
    brief: 'Food impaction in a child is a sign of esophageal disease.',
    detailed:
      'Food bolus is uncommon in children and points to eosinophilic esophagitis, or to a stricture after esophageal atresia repair or fundoplication [CP34 p. 484]. In one cohort, 40% of children with eosinophilic esophagitis went on to food impaction and 49% to dysphagia [CP35 p. 500]. ESGE advises looking for underlying pathology in every case [ESGE17].\nPearl: Clearing the food treats the impaction. The biopsy finds the reason it happened.',
    concepts: ['eso-timing'],
  },
  {
    id: 'q31',
    section: 'Esophageal Foreign Body',
    type: 'mcq',
    stem: 'A toddler vomits after a day-care table of water beads. Films are normal. Why does this not reassure you?',
    options: [
      { id: 'a', text: 'The beads are radiolucent and keep expanding in the bowel' },
      { id: 'b', text: 'The beads are absorbed, so films clear within the first hour' },
      { id: 'c', text: 'The beads lodge in the bronchi, where films miss them' },
      { id: 'd', text: 'The beads burn the mucosa, which films cannot show' },
    ],
    correct: 'a',
    brief: 'Superabsorbent polymers are invisible on film and grow after ingestion.',
    detailed:
      'They can obstruct the small bowel late [FBI26]. Abdominal ultrasound may help when water bead ingestion is known [ACR26].\nCaveat: the evidence is mostly case reports, so management is individualized [FBI26].\nPearl: Water beads, wood and most food do not show on plain films, so a normal film does not exclude them.',
    concepts: ['eso-timing'],
  },
  {
    id: 'q32',
    section: 'Esophageal Foreign Body',
    type: 'mcq',
    stem: 'Why are most children intubated for removal of an esophageal foreign body?',
    options: [
      { id: 'a', text: 'To allow paralysis, without which the cricopharyngeus stays closed' },
      { id: 'b', text: 'To permit jet ventilation through the lumen of the esophagoscope' },
      { id: 'c', text: 'To avoid the need for topical anesthesia and for a second look' },
      { id: 'd', text: 'To protect the airway from a dropped object and hold the trachea open' },
    ],
    correct: 'd',
    brief: 'Intubation guards against aspiration of the object and tracheal compression by the scope.',
    detailed:
      'High esophageal objects are the likeliest to fall into the airway [CP34 p. 488].\nPearl: The object passes the larynx on its way out and can be dropped into the airway. Prepare for every esophagoscopy as an airway case.',
    concepts: ['esophagoscopy'],
    skoto: [SK.sites],
  },
  {
    id: 'q33',
    section: 'Esophageal Foreign Body',
    type: 'mcq',
    stem: 'Six hours after rigid esophagoscopy for a sharp object, a child has fever, tachycardia and tachypnea. What are you treating until proven otherwise?',
    options: [
      { id: 'a', text: 'Atelectasis from the general anesthetic' },
      { id: 'b', text: 'Esophageal perforation with mediastinitis' },
      { id: 'c', text: 'Aspiration of gastric contents at induction' },
      { id: 'd', text: 'Transient bacteremia from instrumentation' },
    ],
    correct: 'b',
    brief: 'Fever, tachycardia and tachypnea after esophagoscopy mean perforation until excluded.',
    detailed:
      'Those are the signs to monitor for [CP34 p. 490]. Stop oral intake, get a chest film for mediastinal air, then a water-soluble contrast study [CP34 pp. 490, 494].\nPearl: Do not advance a rigid scope past an injured segment that you cannot see through.',
    concepts: ['esophagoscopy'],
  },
  {
    id: 'q34',
    section: 'Esophageal Foreign Body',
    type: 'recall',
    stem: 'Which treatments are contraindicated in a child with an airway or esophageal foreign body?',
    answer:
      '• Blind finger sweep\n• Chest physiotherapy and bronchodilators for an airway object\n• Meat-dissolving (proteolytic) enzyme for a food bolus\n• Blind passage of a rigid scope beyond an area of injury',
    brief: 'No sweep, no physiotherapy, no enzyme, no blind scope.',
    detailed:
      'Meat-dissolving agents can cause esophageal necrosis and mediastinitis [CP34 p. 490].\nPearl: Each of these can turn a partial obstruction or a stable impaction into a complete obstruction or a perforation.',
    concepts: ['esophagoscopy'],
  },

  // ════════════════ BUTTON BATTERY ════════════════

  {
    id: 'q35',
    section: 'Button Battery',
    type: 'mcq',
    stem: 'What does most of the damage when a button battery lodges in the esophagus?',
    options: [
      { id: 'a', text: 'Hydroxide generated at the negative pole by current through wet tissue' },
      { id: 'b', text: 'Alkaline electrolyte leaking from the crimped seal of the battery' },
      { id: 'c', text: 'Pressure necrosis from a rigid disc held in a narrow lumen' },
      { id: 'd', text: 'Lithium absorbed through the mucosa into the vessel walls' },
    ],
    correct: 'a',
    brief: 'Electrolysis makes hydroxide; tissue pH reaches 12 to 13 and liquefies.',
    detailed:
      'The tissue completes the circuit between the poles [SET21]. Leakage, pressure and lithium toxicity are no longer thought to matter much [SET21] [CP34 p. 485].\n**Discrepancy:** the Headmirror survival guide still lists pressure, leakage and mercury as causes, and in one section calls the injury coagulative necrosis [HM]. The alkaline injury at the negative pole is liquefactive [SET21].\nPearl: The battery makes alkali at the tissue surface, and goes on making it until it is removed.',
    concepts: ['battery-mechanism'],
    skoto: [SK.bb],
  },
  {
    id: 'q36',
    section: 'Button Battery',
    type: 'mcq',
    stem: 'A parent says the swallowed battery was "dead"; the key fob had stopped working. How does this change your urgency?',
    options: [
      { id: 'a', text: 'It lowers it; a spent cell cannot drive electrolysis' },
      { id: 'b', text: 'It lowers it; only a leaking spent cell is dangerous' },
      { id: 'c', text: 'Not at all; a spent cell still holds enough voltage to burn' },
      { id: 'd', text: 'It raises it; spent cells burn faster than new cells' },
    ],
    correct: 'c',
    brief: 'A dead battery is still an emergency.',
    detailed:
      'A residual 1.2 V is enough to injure tissue. New cells are about 3 times likelier to cause a significant injury, so the risk is lower but real [SET21].\nPearl: A cell too weak to run a key fob can still have enough voltage to burn tissue.',
    concepts: ['battery-mechanism'],
    skoto: [SK.bb],
  },
  {
    id: 'q37',
    section: 'Button Battery',
    type: 'recall',
    stem: 'Why does the 20 mm lithium coin cell account for most of the severe injuries?',
    answer:
      '• Size: about a nickel, so it lodges just past the cricopharyngeus\n• Voltage: 3 V, so it generates hydroxide quickly\n• Exposure: it is in remote controls, toys, watches, candles and key fobs, and most severe cases were unwitnessed',
    brief: 'Big enough to stick, strong enough to burn, and everywhere.',
    detailed:
      'Button batteries cause more than 90% of major morbidity and death from foreign body ingestion since 2000 [CP34 p. 484]. In children under 6 who swallowed a 20 mm lithium cell, 12.6% had a major complication [SET21].\nPearl: Injury can start within 2 hours, before anyone knows there was an ingestion [CP34 p. 486].',
    concepts: ['battery-mechanism'],
    skoto: [SK.bb],
  },
  {
    id: 'q38',
    section: 'Button Battery',
    type: 'mcq',
    stem: 'A film requested for a "swallowed coin" shows a disc with a double ring. What do you do?',
    options: [
      { id: 'a', text: 'Repeat the film in 8 hours, as for any proximal coin' },
      { id: 'b', text: 'Order a CT to measure the density of the metal disc' },
      { id: 'c', text: 'Pass a balloon catheter to draw it up under fluoroscopy' },
      { id: 'd', text: 'Treat it as a battery and go to the operating room now' },
    ],
    correct: 'd',
    brief: 'Double ring or halo means battery: emergency removal.',
    detailed:
      'A coin has a single rim [CP34 p. 483]. Fasting status does not delay an esophageal battery [SET21]. Balloon catheters and magnets are not used, because the mucosa must be seen [SET21] [NCPC].\nPearl: Enlarge the image of every reported coin and look for a second ring. Slim batteries may show none, so the history still counts [ESP21].',
    explanationImage: 'images/quiz/foreign-bodies-caustic/coin-vs-battery.svg',
    explanationImageAlt: 'Schematic pairs of frontal and lateral views. The coin has one rim and a flat edge; the battery has a double ring from the front and a step on its narrow, negative side.',
    concepts: ['battery-film'],
    skoto: [SK.bb],
  },
  {
    id: 'q39',
    section: 'Button Battery',
    type: 'mcq',
    stem: 'On the lateral film the narrower side of an esophageal battery faces forward. Which injury worries you most?',
    options: [
      { id: 'a', text: 'Spondylodiscitis' },
      { id: 'b', text: 'Gastric outlet obstruction' },
      { id: 'c', text: 'Tracheoesophageal fistula' },
      { id: 'd', text: 'Retropharyngeal hematoma' },
    ],
    correct: 'c',
    brief: 'Narrow is negative, and here it faces the trachea.',
    detailed:
      'Negative, Narrow, Necrotic: the narrow side is the negative pole and burns deepest [SET21]. Anterior injury threatens the trachea, vessels and recurrent nerves; posterior injury threatens the spine [ESP21]. Add laryngoscopy and bronchoscopy when the negative pole faces forward [SET21].\n**Discrepancy:** the owner\'s note calls the larger side the dangerous one [sk.oto]; the ENT review and ESPGHAN both place the negative pole on the step-off side.\nPearl: Read the lateral film before the case. The narrow side tells you which wall to inspect first.',
    explanationImage: 'images/quiz/foreign-bodies-caustic/coin-vs-battery.svg',
    explanationImageAlt: 'Schematic pairs of frontal and lateral views. The coin has one rim and a flat edge; the battery has a double ring from the front and a step on its narrow, negative side.',
    concepts: ['battery-film'],
    skoto: [SK.bb],
  },
  {
    id: 'q40',
    section: 'Button Battery',
    type: 'recall',
    stem: 'State the "3 N\'s" of button battery injury and how you use them on the lateral film.',
    answer:
      '• Negative, Narrow, Necrotic\n• The narrower side on the lateral view is the negative pole, where hydroxide forms\n• Predict the injury from the tissue it faces: anterior is trachea and vessels, posterior is spine',
    brief: 'Negative pole = narrow side = worst burn.',
    detailed:
      'The step is best seen on a true lateral. Some slim cells show no step, and the frontal view is the more reliable for spotting a battery [SET21].\nPearl: If the narrow side faces forward, examine the airway too. If it faces backward, watch for neck stiffness in the following weeks.',
    concepts: ['battery-film'],
    skoto: [SK.bb],
  },
  {
    id: 'q41',
    section: 'Button Battery',
    type: 'mcq',
    stem: 'A 3-year-old swallowed a coin cell 30 minutes ago and is swallowing normally. The hospital is 40 minutes away. What should the family do on the way?',
    options: [
      { id: 'a', text: 'Give 10 mL of honey every 10 minutes, without delaying departure' },
      { id: 'b', text: 'Give nothing by mouth, because honey raises the aspiration risk' },
      { id: 'c', text: 'Induce vomiting once, then give water to dilute the alkali' },
      { id: 'd', text: 'Stay home and give milk until the poison center calls back' },
    ],
    correct: 'a',
    brief: 'Honey coats and weakly acidifies, but only while you are already moving.',
    detailed:
      'Criteria: at least 12 months old, able to swallow, and within 12 hours of ingestion; up to 6 doses [NCPC]. In hospital, sucralfate 10 mL every 10 minutes for up to 3 doses until sedation [NCPC].\nCaveat: the benefit was shown in piglets [ESP21]. A 2023 systematic review found one human series, of 8 children, and only 2 of them had been given honey [HON23].\nPearl: Give honey only while the family is already on the way. It may limit the burn, but removal is the treatment.',
    concepts: ['battery-removal'],
    skoto: [SK.bb],
  },
  {
    id: 'q42',
    section: 'Button Battery',
    type: 'mcq',
    stem: 'Which child should NOT be given honey for a suspected esophageal button battery?',
    options: [
      { id: 'a', text: 'A 2-year-old who swallowed it 1 hour ago' },
      { id: 'b', text: 'A 9-month-old who swallowed it 1 hour ago' },
      { id: 'c', text: 'A 4-year-old who ate lunch 1 hour ago' },
      { id: 'd', text: 'A 6-year-old who has no symptoms at all' },
    ],
    correct: 'b',
    brief: 'Under 12 months, honey carries a risk of infant botulism.',
    detailed:
      'Other reasons to withhold: more than 12 hours since ingestion, inability to swallow, suspected perforation or sepsis [NCPC] [ESP21]. A recent meal is not a reason, and lack of symptoms is not either.\nPearl: Two limits to remember for honey: older than 12 months, and less than 12 hours since ingestion.',
    concepts: ['battery-removal'],
  },
  {
    id: 'q43',
    section: 'Button Battery',
    type: 'mcq',
    stem: 'A stable toddler has a battery at the mid-esophagus. It was swallowed about 16 hours ago. What does ESPGHAN advise before endoscopic removal?',
    options: [
      { id: 'a', text: 'MRI of the chest, to see how close the burn is to the aorta' },
      { id: 'b', text: 'CT and a surgical consult, to look for vascular injury first' },
      { id: 'c', text: 'Honey for six doses, to neutralize the hydroxide beforehand' },
      { id: 'd', text: 'An esophagram, to grade the mucosal burn before the scope' },
    ],
    correct: 'b',
    brief: 'After 12 hours, moving the battery can unroof a vessel; image first.',
    detailed:
      'With diagnosis or removal beyond 12 hours, CT and surgical consultation come before removal [ESP21]. MRI is never done with the battery in place [ESP21].\nCaveat: this is an expert position paper. The NCPC guideline does not list this step. A bleeding child goes to the operating room with cardiothoracic surgery, not to the scanner first.\nPearl: Under 12 hours, go straight to removal. Over 12 hours, get CT and a surgical opinion first, then remove it without further delay.',
    concepts: ['battery-removal'],
    skoto: [SK.bb],
  },
  {
    id: 'q44',
    section: 'Button Battery',
    type: 'mcq',
    stem: 'The battery is out. The esophagus has a deep burn but no perforation. What can be done in the same sitting to limit progression?',
    options: [
      { id: 'a', text: 'Irrigate with 50 to 150 mL of sodium bicarbonate and suction it' },
      { id: 'b', text: 'Dilate the burned segment gently to prevent early stricture' },
      { id: 'c', text: 'Inject triamcinolone into the four quadrants of the burn' },
      { id: 'd', text: 'Irrigate with 50 to 150 mL of 0.25% acetic acid and suction it' },
    ],
    correct: 'd',
    brief: 'Dilute sterile acetic acid neutralizes the residual alkali.',
    detailed:
      'Used only when no perforation is seen [NCPC] [ESP21]. The clinical evidence is a series of 6 children, all of whom healed without perforation or stricture [SET21].\nCaveat: this contradicts the "never neutralize" rule for swallowed caustics. The setting differs: small volume, direct vision, suction running.\nPearl: Ask for the sterile acetic acid when you book the room, so it is there when the battery comes out.',
    concepts: ['battery-removal'],
    skoto: [SK.bb],
  },
  {
    id: 'q45',
    section: 'Button Battery',
    type: 'mcq',
    stem: 'Ten days after removal of an esophageal battery, a 2-year-old vomits a small amount of bright blood and then looks well. What is this until proven otherwise?',
    options: [
      { id: 'a', text: 'Sentinel bleed from a fistula to a major artery' },
      { id: 'b', text: 'Mallory-Weiss tear from retching after feeds' },
      { id: 'c', text: 'Normal slough from a healing mucosal burn' },
      { id: 'd', text: 'Swallowed blood from a nasal feeding tube' },
    ],
    correct: 'a',
    brief: 'Any hematemesis after a battery is an aortoesophageal fistula until excluded.',
    detailed:
      'Most battery deaths follow a vascular fistula, often after an unimpressive burn at removal [SET21]. Fistulas have appeared up to 27 days later [NCPC].\nPearl: A small first bleed can come before a fatal one. Resuscitate, call cardiothoracic surgery and image, even if the child looks well.',
    concepts: ['battery-late'],
    skoto: [SK.bb],
  },
  {
    id: 'q46',
    section: 'Button Battery',
    type: 'mcq',
    stem: 'Two weeks after a proximal esophageal battery burn, a child has a weak cry, stridor and coughs on liquids. Which test comes first?',
    options: [
      { id: 'a', text: 'Repeat barium esophagram' },
      { id: 'b', text: '24-hour pH impedance probe' },
      { id: 'c', text: 'Awake flexible laryngoscopy' },
      { id: 'd', text: 'Sleep-state polysomnography' },
    ],
    correct: 'c',
    brief: 'Think recurrent laryngeal nerve injury and look at the cords.',
    detailed:
      'Vocal fold paralysis, sometimes bilateral, is a recognized late complication [CP34 p. 486]. A systematic review of 195 children with airway injury after a battery counted 39 with cord paralysis, 23 of them bilateral, and 155 with a tracheoesophageal fistula [PHIL22]. New voice change, stridor or aspiration calls for awake flexible laryngoscopy [SET21]. A tracheoesophageal fistula also causes coughing with feeds, so it is next on the list.\nPearl: The nerves run in the groove between trachea and esophagus, next to the commonest site of impaction.',
    concepts: ['battery-late'],
  },
  {
    id: 'q47',
    section: 'Button Battery',
    type: 'recall',
    stem: 'List the delayed complications of an esophageal button battery, grouped by the wall that was burned.',
    answer:
      '• Anterior: tracheoesophageal fistula, vocal fold paralysis, fistula to a great vessel\n• Posterior: spondylodiscitis (neck stiffness or pain)\n• Any wall: perforation, mediastinitis, stricture',
    brief: 'Airway, nerve and vessel in front; spine behind; stricture anywhere.',
    detailed:
      'Injury progresses after removal. Perforation was found by 48 days in most cases and fistulas up to 27 days [NCPC]; strictures and spondylodiscitis can take weeks to months [ESP21].\nPearl: Base the follow-up on the wall that was burned, and tell the family that any bleeding means the emergency department.',
    concepts: ['battery-late'],
    skoto: [SK.bb],
  },
  {
    id: 'q48',
    section: 'Button Battery',
    type: 'mcq',
    stem: 'A button battery is already in the stomach of a well 3-year-old, seen 2 hours after ingestion. On what do the published guidelines agree?',
    options: [
      { id: 'a', text: 'Every gastric battery should be removed within 2 hours' },
      { id: 'b', text: 'Symptoms or a swallowed magnet mean it should be removed' },
      { id: 'c', text: 'Every gastric battery can be left alone for 14 days' },
      { id: 'd', text: 'Removal depends only on the diameter of the battery' },
    ],
    correct: 'b',
    brief: 'Symptoms and magnet co-ingestion are agreed; the timing of the repeat film is not.',
    detailed:
      'NCPC removes a battery of 15 mm or more in a child under 6 if it is still in the stomach at 4 days [NCPC]. ESGE re-images one over 20 mm at 48 hours [ESGE17]. ESPGHAN waits 7 to 14 days if diagnosis was early and the child is well [ESP21].\nCaveat: a gastric battery does not prove the esophagus is unharmed. Consider endoscopy when the ingestion was unwitnessed or late [ESP21].\nPearl: Learn the two agreed reasons for removal, and look up the timing of the repeat film.',
    concepts: ['battery-late'],
  },

  // ════════════════ CAUSTIC INGESTION ════════════════

  {
    id: 'q49',
    section: 'Caustic Ingestion',
    type: 'mcq',
    stem: 'Compared with a strong acid, a strong alkali characteristically injures tissue by',
    options: [
      { id: 'a', text: 'coagulation necrosis under a protective eschar' },
      { id: 'b', text: 'thermal injury from an exothermic reaction' },
      { id: 'c', text: 'liquefaction necrosis with early deep penetration' },
      { id: 'd', text: 'dehydration of the mucosa without necrosis' },
    ],
    correct: 'c',
    brief: 'Alkali liquefies and goes deep; acid coagulates and is held up by its own eschar.',
    detailed:
      'Alkali saponifies fat, thromboses vessels and penetrates; acid forms a coagulum that limits depth in the esophagus [CP34 pp. 491–492].\nCaveat: this is a tendency. Acid and alkali deserve the same suspicion, and both cause strictures [ESGE17].\nPearl: Alkali tends to injure the esophagus and acid the stomach, but either agent can injure both.',
    concepts: ['caustic-mechanism'],
    skoto: [SK.ca],
  },
  {
    id: 'q50',
    section: 'Caustic Ingestion',
    type: 'mcq',
    stem: 'Five weeks after drinking toilet bowl cleaner, a child swallows well but vomits every meal an hour after eating. Where is the problem?',
    options: [
      { id: 'a', text: 'Upper esophagus, from a cricopharyngeal web' },
      { id: 'b', text: 'Lower esophagus, from new-onset achalasia' },
      { id: 'c', text: 'Proximal jejunum, from a caustic perforation' },
      { id: 'd', text: 'Gastric outlet, from antral or pyloric scarring' },
    ],
    correct: 'd',
    brief: 'Acid pools in the stomach and scars the outlet.',
    detailed:
      'Toilet bowl cleaners are acids, and acid injury favors the stomach: pyloric stenosis, outlet obstruction or perforation [CP34 pp. 491, 493].\nPearl: After a caustic, dysphagia suggests an esophageal stricture. Late vomiting of food suggests scarring at the pylorus.',
    concepts: ['caustic-mechanism'],
    skoto: [SK.ca],
  },
  {
    id: 'q51',
    section: 'Caustic Ingestion',
    type: 'mcq',
    stem: 'A toddler bit a laundry detergent pod. An hour later she has vomited, is drowsy and has stridor. What makes pods different from ordinary detergent?',
    options: [
      { id: 'a', text: 'They can depress consciousness and swell the airway' },
      { id: 'b', text: 'They cause deep esophageal strictures in most cases' },
      { id: 'c', text: 'They act as strong acids and perforate the stomach' },
      { id: 'd', text: 'They are harmless unless aspirated in large volume' },
    ],
    correct: 'a',
    brief: 'Watch the airway and the level of consciousness.',
    detailed:
      'Pods are concentrated liquid. Reported effects include lethargy, seizures, coma, respiratory distress and upper airway edema, with intubation in some children [CP34 pp. 491, 493]. Respiratory distress or CNS depression means intensive care [CP34 p. 493].\nCaveat: esophageal stricture had not been reported when the chapter was written; one case of grade IV subglottic stenosis had [CP34 p. 493].\nPearl: After a pod, airway swelling and a falling level of consciousness are bigger dangers than an esophageal burn.',
    concepts: ['caustic-mechanism'],
  },
  {
    id: 'q52',
    section: 'Caustic Ingestion',
    type: 'mcq',
    stem: 'A 2-year-old took one sip of household bleach. He has no symptoms and drinks normally. What do you expect?',
    options: [
      { id: 'a', text: 'Full-thickness burn; urgent endoscopy is needed' },
      { id: 'b', text: 'Delayed stricture; start steroids the same day' },
      { id: 'c', text: 'Gastric perforation; admit and get serial films' },
      { id: 'd', text: 'Minor irritation; observation is usually enough' },
    ],
    correct: 'd',
    brief: 'Household bleach is dilute, and a small accidental sip rarely injures deeply.',
    detailed:
      'At worst it usually produces superficial ulceration [CP34 p. 493]. Large volumes or industrial strength can cause true corrosive injury [UKHSA].\n**Discrepancy:** Cummings gives bleach a pH of 7 and lists it among acids [CP34 p. 491]. The board review also gives a pH near 7 [CR6 p. 137]. Household bleach is alkaline, so do not learn either statement [UKHSA].\nPearl: Read the label. Concentration, volume and intent predict injury better than the product name.',
    concepts: ['caustic-mechanism'],
  },
  {
    id: 'q53',
    section: 'Caustic Ingestion',
    type: 'recall',
    stem: 'What should not be done in the first hour after a caustic ingestion, and why?',
    answer:
      '• Induce vomiting: re-exposes the esophagus and larynx\n• Activated charcoal: does not adsorb caustics\n• Neutralize with acid or base: the exothermic reaction can worsen the burn\n• Pass a nasogastric tube blindly: can perforate\n• Sucralfate, H2 blocker or proton pump inhibitor before endoscopy: no shown benefit, and any agent can obscure the view',
    brief: 'No emesis, charcoal, neutralizing or blind tube.',
    detailed:
      'Emesis, charcoal, blind tubes and early acid suppression or sucralfate are from Cummings [CP34 p. 493]; neutralization from a review [BET09].\n**Discrepancy:** the board review lists dilution with water or milk as treatment [CR6 p. 137]. Cummings says the benefit is unproven in humans, and both cap the volume at 15 mL/kg because more provokes vomiting [CP34 p. 493].\n**Previous practice:** an older review lists a large-bore nasogastric tube, antacids, broad-spectrum antibiotics and steroids for all [CR7 p. 168]. If a tube is needed, place it under direct vision [CR6 p. 136].\nPearl: Assess and secure the airway before you plan for the esophagus.',
    concepts: ['caustic-first'],
    skoto: [SK.ca],
  },
  {
    id: 'q54',
    section: 'Caustic Ingestion',
    type: 'mcq',
    stem: 'A child who drank drain cleaner is hoarse and increasingly stridulous. What is the priority?',
    options: [
      { id: 'a', text: 'Upper endoscopy to grade the esophagus while it is still early' },
      { id: 'b', text: 'Examine the larynx with a flexible scope and secure the airway' },
      { id: 'c', text: 'Dexamethasone and a nasogastric tube, then observe on the ward' },
      { id: 'd', text: 'A water-soluble contrast swallow to exclude an early perforation' },
    ],
    correct: 'b',
    brief: 'Airway before esophagus.',
    detailed:
      'Hoarseness, stridor and retractions mean laryngeal injury. Flexible laryngoscopy by a senior endoscopist makes the diagnosis, and flexible intubation may avoid an emergency surgical airway [CP34 p. 493].\nCaveat: for established caustic laryngeal injury one review prefers tracheostomy to an endotracheal tube, because of the stenosis rate [CR7 p. 167].\nPearl: Laryngeal edema worsens over hours, so examine the larynx early.',
    concepts: ['caustic-first'],
    skoto: [SK.ca],
  },
  {
    id: 'q55',
    section: 'Caustic Ingestion',
    type: 'mcq',
    stem: 'Sucralfate is given for one of these ingestions and avoided in the other. Which pairing is right?',
    options: [
      { id: 'a', text: 'Give it for a recent esophageal battery; avoid it after lye' },
      { id: 'b', text: 'Give it after lye; avoid it for a recent esophageal battery' },
      { id: 'c', text: 'Give it for a coin in the stomach; avoid it after bleach' },
      { id: 'd', text: 'Give it after bleach; avoid it for a coin in the stomach' },
    ],
    correct: 'a',
    brief: 'It buffers an active battery; after lye the burn is done and the coating hides it.',
    detailed:
      'A lodged battery keeps generating hydroxide, so a weak acid barrier has something to do [SET21]. After a liquid caustic the contact is over; sucralfate has shown no benefit and obscures endoscopy [CP34 p. 493].\nPearl: Sucralfate has a role only while alkali is still being produced, as with a lodged battery. After a swallowed liquid it just coats the mucosa you need to see.',
    concepts: ['caustic-first'],
  },
  {
    id: 'q56',
    section: 'Caustic Ingestion',
    type: 'mcq',
    stem: 'A 2-year-old drank from an open drain cleaner bottle. She is drooling and has refused fluids. Her mouth looks normal. What does the normal mouth tell you?',
    options: [
      { id: 'a', text: 'The esophagus is spared; she can be fed and sent home' },
      { id: 'b', text: 'The product was an acid; look for injury in the stomach' },
      { id: 'c', text: 'Nothing about the esophagus; she still needs endoscopy' },
      { id: 'd', text: 'The volume was trivial; repeat the exam in a clinic visit' },
    ],
    correct: 'c',
    brief: 'Absence of oral burns does not exclude esophageal injury.',
    detailed:
      'In one series of 473 children, 61% of those without oral lesions had esophageal injury [CP34 p. 494]. Drooling or any other symptom is an indication for endoscopy within 24 hours [ESGE17].\nPearl: Decide on endoscopy from the symptoms and the agent. A normal mouth does not rule out an esophageal burn.',
    concepts: ['caustic-endoscopy'],
    skoto: [SK.ca],
  },
  {
    id: 'q57',
    section: 'Caustic Ingestion',
    type: 'mcq',
    stem: 'A 3-year-old may have licked an oven cleaner cap. He has no symptoms, no oral lesions, and reliable parents. What does ESGE/ESPGHAN allow?',
    options: [
      { id: 'a', text: 'Scope within 24 hours, as in every caustic exposure' },
      { id: 'b', text: 'Scope at 5 to 7 days if dysphagia has developed by then' },
      { id: 'c', text: 'Give 3 days of steroid in place of an endoscopy' },
      { id: 'd', text: 'Withhold endoscopy and arrange assured follow-up' },
    ],
    correct: 'd',
    brief: 'Truly asymptomatic with assured follow-up can be observed.',
    detailed:
      'This is a weak recommendation [ESGE17].\nA 2026 prospective study of 283 children supports it: no child without symptoms had a severe lesion. The authors do not extend this to children under 18 months or with developmental delay, who cannot report symptoms [GRA26].\n**Discrepancy:** in an older review of 378 children, 12% of asymptomatic patients had severe injury [CP34 p. 494].\nPearl: Scope anyway if the agent was strong, the story is unclear or follow-up is not assured.',
    concepts: ['caustic-endoscopy'],
  },
  {
    id: 'q58',
    section: 'Caustic Ingestion',
    type: 'mcq',
    stem: 'A child presents 4 days after swallowing lye, with dysphagia. Why not scope today?',
    options: [
      { id: 'a', text: 'The injury is not yet visible and would be graded too low' },
      { id: 'b', text: 'The stricture is already mature and would block the scope' },
      { id: 'c', text: 'The wall is sloughing and weak, so the scope may perforate it' },
      { id: 'd', text: 'The mucosa has healed and endoscopy would show nothing' },
    ],
    correct: 'c',
    brief: 'After 48 hours most endoscopists stay out.',
    detailed:
      'Necrotic tissue sloughs over several days and the wall weakens [CP34 p. 494]. Look for free air on plain films, and use water-soluble contrast if a swallow study is needed [CP34 p. 494].\n**Discrepancy:** Cummings prefers 12 to 48 hours, because earlier may under-grade [CP34 p. 494]; ESGE says within 24 hours [ESGE17]. A scope at 12 to 24 hours satisfies both.\nPearl: Aim for 12 to 24 hours. Earlier can under-grade the burn, and after 48 hours the scope can perforate it.',
    explanationImage: 'images/quiz/foreign-bodies-caustic/caustic-timeline.svg',
    explanationImageAlt: 'Timeline after caustic ingestion: endoscopy window in the first 24 hours, no scope after 48 hours, granulation in week 2, and stricture from week 3.',
    concepts: ['caustic-endoscopy'],
    skoto: [SK.ca],
  },
  {
    id: 'q59',
    section: 'Caustic Ingestion',
    type: 'recall',
    stem: 'Give the Zargar grades of caustic esophageal injury.',
    answer:
      '• 0: normal\n• I: edema and hyperemia\n• IIa: superficial, noncircumferential ulcers, exudate, friability\n• IIb: deep, circumferential ulcers\n• IIIa: small, scattered necrosis\n• IIIb: extensive necrosis\n• IV: perforation (added in the modified scheme)',
    brief: 'Circumferential separates IIa from IIb; necrosis makes III.',
    detailed:
      'From Table 34.3 [CP34 p. 492]; the board review prints the same grades [CR6 p. 137].\nCaveat: both print IIb as deep and circumferential together, and IIa as superficial and not circumferential. Neither says where a deep ulcer on one wall belongs. [[vet|This unit counts a deep ulcer on one wall as IIb.]]\n**Discrepancy:** another chapter of that review grades from first to fourth degree, where third is circumferential exudate and fourth is perforation [CR7 p. 168]. The chapter\'s own algorithm prints "Stage V" where the table has IV.\nPearl: A burn around the whole circumference heals as a narrowed ring, which is why grade IIb carries the stricture risk.',
    concepts: ['caustic-grade'],
    skoto: [SK.ca],
  },
  {
    id: 'q60',
    section: 'Caustic Ingestion',
    type: 'mcq',
    stem: 'Endoscopy at 18 hours shows deep ulcers around the full circumference of the mid-esophagus, with no necrosis. What does this grade predict?',
    options: [
      { id: 'a', text: 'Grade IIb, with a real risk of stricture' },
      { id: 'b', text: 'Grade IIa, with healing and no stricture' },
      { id: 'c', text: 'Grade IIIa, with a likely early perforation' },
      { id: 'd', text: 'Grade I, with full recovery in a few days' },
    ],
    correct: 'a',
    brief: 'Circumferential ulceration without necrosis is IIb.',
    detailed:
      'In the control arm of a trial limited to grade IIb, 30% had a stricture at endoscopy and 45% on barium [USTA14].\nCaveat: quoted IIb stricture rates run from 15% to 80% across the owner\'s sources, so the direction is tested, not a number.\nPearl: Most endoscopists stop at the first circumferential lesion, so what lies beyond may be unseen [CP34 p. 494].',
    concepts: ['caustic-grade'],
    skoto: [SK.ca],
  },
  {
    id: 'q61',
    section: 'Caustic Ingestion',
    type: 'mcq',
    stem: 'For which Zargar grade do the pediatric GI guidelines recommend a 3-day course of high-dose intravenous steroid?',
    options: [
      { id: 'a', text: 'IIa and IIb' },
      { id: 'b', text: 'IIb only' },
      { id: 'c', text: 'IIb and IIIb' },
      { id: 'd', text: 'Every grade above 0' },
    ],
    correct: 'b',
    brief: 'IIb only; no benefit has been shown for I, IIa or III.',
    detailed:
      'The recommendation rests on one randomized trial of 83 children: strictures on barium in 14.3% with high-dose **methylprednisolone** and 45.0% without [USTA14].\n**Discrepancy:** ESGE/ESPGHAN prints the trial\'s dose, 1 g/1.73 m² per day, as **dexamethasone** [ESGE17]. Dexamethasone is roughly five times as potent, so the two are not interchangeable. [[vet|This unit names methylprednisolone, as in the trial, and not the guideline\'s dexamethasone.]] Confirm the drug and dose with pharmacy.\nCummings, citing a pooled analysis of 572 patients, calls steroids unproven in grade II [CP34 pp. 483, 494].\nPearl: The guideline rests on one small trial, which studied only grade IIb and used methylprednisolone.',
    concepts: ['caustic-grade'],
  },
  {
    id: 'q62',
    section: 'Caustic Ingestion',
    type: 'mcq',
    stem: 'Which finding is the clearest indication for antibiotics after caustic ingestion?',
    options: [
      { id: 'a', text: 'Any oral burn seen in the emergency room' },
      { id: 'b', text: 'Full-thickness necrosis or a perforation' },
      { id: 'c', text: 'Edema and hyperemia alone at endoscopy' },
      { id: 'd', text: 'Alkali rather than acid as the substance' },
    ],
    correct: 'b',
    brief: 'Grade III or perforation.',
    detailed:
      'Antibiotics are advised for full-thickness injury at risk of perforation, and for known perforation; the evidence for giving them to everyone is insufficient [CP34 p. 494].\n**Discrepancy:** the Italian guideline is reported to start them at grade II [SIG20].\nPearl: Fever, chest or back pain and tachycardia after a caustic mean perforation. Call surgery early.',
    concepts: ['caustic-grade'],
  },
  {
    id: 'q63',
    section: 'Caustic Ingestion',
    type: 'mcq',
    stem: 'A child with a IIb burn went home eating. At 4 weeks solids stick. What is the next step?',
    options: [
      { id: 'a', text: 'Start a proton pump inhibitor and review her in three months' },
      { id: 'b', text: 'A second 3-day course of high-dose intravenous steroid' },
      { id: 'c', text: 'Early esophageal replacement with a colon interposition' },
      { id: 'd', text: 'Contrast esophagram, then dilation if a stricture is confirmed' },
    ],
    correct: 'd',
    brief: 'Stricture is the commonest complication and declares itself after about 3 weeks.',
    detailed:
      'Fibroblasts appear by day 4, granulation dominates by the end of week 2, and contraction follows [CP34 p. 492]. The usual algorithm repeats an esophagram at 3 weeks [CP34 p. 492]. Dilate symptomatic strictures; for refractory ones consider topical mitomycin C or a temporary stent [ESGE17]. In a 2026 trial of 38 children, mitomycin C lengthened the interval between dilations more than injected triamcinolone in strictures over 3 cm; the difference in short ones was not significant [ZAK26].\nPearl: A child eating normally at one week can still form a stricture. Book the 3-week study at discharge.',
    explanationImage: 'images/quiz/foreign-bodies-caustic/caustic-timeline.svg',
    explanationImageAlt: 'Timeline after caustic ingestion: endoscopy window in the first 24 hours, no scope after 48 hours, granulation in week 2, and stricture from week 3.',
    concepts: ['caustic-late'],
    skoto: [SK.ca],
  },
  {
    id: 'q64',
    section: 'Caustic Ingestion',
    type: 'recall',
    stem: 'What are the long-term problems after a severe caustic esophageal burn, and what does the last one oblige you to do?',
    answer:
      '• Stricture, with repeated dilations and poor nutrition\n• Tracheoesophageal fistula\n• Gastric outlet obstruction (acid)\n• Esophageal carcinoma as a late event: long-term surveillance',
    brief: 'Stricture first, cancer last; follow-up is lifelong.',
    detailed:
      'Strictures favor the sites where the agent lingers: cricopharyngeus, aortic arch and lower sphincter [CP34 p. 494].\n**Discrepancy:** carcinoma is put at 1 to 4% of strictures [CP34 p. 494] or 1 in 7 [CR7 p. 168]. Both agree on long-term surveillance; neither sets an interval.\nPearl: New dysphagia in an adult with a childhood lye stricture needs a biopsy, not just a dilation.',
    concepts: ['caustic-late'],
    skoto: [SK.ca],
  },

  // ════════════════ SYNTHESIS CASES ════════════════

  {
    id: 'q65',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: 'A 20-month-old is on his third steroid course in 6 weeks for "asthma". There is no family history of atopy. Breath sounds are reduced on the right with a focal expiratory wheeze. Two-view films are normal. His mother recalls a coughing fit while he ate trail mix. How do you read the normal film?',
    options: [
      { id: 'a', text: 'It fits a radiolucent object and should not change the plan' },
      { id: 'b', text: 'It excludes a foreign body, because air trapping would be seen' },
      { id: 'c', text: 'It places the object in the trachea, where films are normal' },
      { id: 'd', text: 'It confirms asthma, since hyperinflation would be bilateral' },
    ],
    correct: 'a',
    brief: 'Normal films are found in up to a quarter of proven cases.',
    detailed:
      'Interpretation: a choking event, focal signs and treatment failure make the pretest probability high. Only about 11% of airway objects are radiopaque [CP34 p. 486], and up to 25% of children with a proven object have normal films [CP34 p. 487].\nPearl: Before you order a film, decide whether either result would change the plan.',
    concepts: ['case-asthma', 'airway-dx'],
    skoto: [SK.tb],
  },
  {
    id: 'q66',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient: choking event, right focal wheeze, normal films.) The emergency team offers a low-dose chest CT first. What is the best reply?',
    options: [
      { id: 'a', text: 'CT first, because no child should have a negative scope' },
      { id: 'b', text: 'Decubitus films first, because they avoid the radiation' },
      { id: 'c', text: 'The history and exam already justify rigid bronchoscopy' },
      { id: 'd', text: 'CT first, because it can be followed by flexible removal' },
    ],
    correct: 'c',
    brief: 'CT is for the equivocal case, and this one is not.',
    detailed:
      'A reasonable suspicion mandates bronchoscopy [CP34 p. 483]. CT helps when suspicion is low and films and auscultation are unremarkable [CP34 p. 487] [ACR26].\nPearl: A test that cannot change the next step only adds time and sedation.',
    concepts: ['case-asthma', 'airway-imaging'],
  },
  {
    id: 'q67',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient.) You remove half a peanut from the right main bronchus as one unit with the scope. Saturations are normal. What do you do before he wakes?',
    options: [
      { id: 'a', text: 'Extubate, and repeat a chest film in the recovery room' },
      { id: 'b', text: 'Pass the bronchoscope again and inspect both sides' },
      { id: 'c', text: 'Leave a tube in overnight because of the mucosal edema' },
      { id: 'd', text: 'Start a week of antibiotics and end the procedure' },
    ],
    correct: 'b',
    brief: 'Half a peanut means there is another half.',
    detailed:
      'A repeat bronchoscopy looks for fragments and a second object [CP34 p. 489]. Weeks of an organic object leave edema and granulation, so watch for stridor afterwards [CP34 pp. 490–491].\nPearl: Fit the pieces of the object together on the table. If part is missing, look again.',
    concepts: ['case-asthma', 'rigid-bronch'],
    skoto: [SK.rb],
  },
  {
    id: 'q68',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: 'A 22-month-old is brought in after her brother said she "ate money", 1 hour ago. She has no symptoms. The report reads "coin at the thoracic inlet". You enlarge the frontal image and see a second ring just inside the rim. What now?',
    options: [
      { id: 'a', text: 'Observe 8 to 16 hours and repeat the film' },
      { id: 'b', text: 'Remove it within 24 hours as a proximal coin' },
      { id: 'c', text: 'Remove it emergently as a button battery' },
      { id: 'd', text: 'Discharge, since most coins pass into the stomach' },
    ],
    correct: 'c',
    brief: 'The tempting coin answer is wrong: a double ring is a battery.',
    detailed:
      'The naive answer applies the coin rule, and even that rule excludes young children [CP34 p. 488]. The halo changes the object, and the object sets the clock: under 2 hours [ESGE17] [ESP21]. Lack of symptoms does not lower the risk [SET21].\nPearl: Look at the image yourself. A report of a coin describes a round metal shape, and a battery has the same shape.',
    explanationImage: 'images/quiz/foreign-bodies-caustic/coin-vs-battery.svg',
    explanationImageAlt: 'Schematic pairs of frontal and lateral views. The coin has one rim and a flat edge; the battery has a double ring from the front and a step on its narrow, negative side.',
    concepts: ['case-coin', 'battery-film'],
    skoto: [SK.bb],
  },
  {
    id: 'q69',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient: 22 months, battery at the thoracic inlet, ingested 1 hour ago, swallowing normally.) The room will be ready in 25 minutes. What is appropriate meanwhile?',
    options: [
      { id: 'a', text: 'Nothing by mouth, and hold the case for a 6-hour fast' },
      { id: 'b', text: 'CT angiography of the chest before the battery is moved' },
      { id: 'c', text: 'A proton pump inhibitor, and an MRI to plan the approach' },
      { id: 'd', text: 'Sucralfate 10 mL every 10 minutes, and keep the room time' },
    ],
    correct: 'd',
    brief: 'Mitigate while you wait, but never wait in order to mitigate.',
    detailed:
      'Sucralfate, up to 3 doses until sedation, is the in-hospital step within 12 hours [NCPC]. Fasting does not delay the case [SET21]. CT before removal is for ingestion over 12 hours or signs of vascular injury [ESP21], and MRI is never done with the battery in place [ESP21].\nPearl: Book it as the next case in any available room, because the burn deepens for as long as the battery stays in.',
    concepts: ['case-coin', 'battery-removal'],
    skoto: [SK.bb],
  },
  {
    id: 'q70',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient.) The battery\'s narrow side faced forward. It is out at 2 hours, the anterior wall is burned, and there is no perforation. You irrigate with acetic acid. What else belongs in this anesthetic?',
    options: [
      { id: 'a', text: 'Laryngoscopy and bronchoscopy, to inspect the posterior trachea' },
      { id: 'b', text: 'Immediate dilation, to stop the burned wall from contracting' },
      { id: 'c', text: 'Biopsy of the burn, to confirm its depth before she is fed' },
      { id: 'd', text: 'Placement of a tracheostomy, to protect against a later fistula' },
    ],
    correct: 'a',
    brief: 'Anterior negative pole: inspect the airway side of the wall.',
    detailed:
      'Bronchoscopy is advised particularly when the negative pole faces forward [SET21]. Then admit, get an esophagram at 1 to 2 days before feeding, and plan follow-up for fistula, cord paralysis and stricture [NCPC] [ESP21].\nPearl: Dictate which way the negative pole faced, because that decides which complications to look for afterwards.',
    concepts: ['case-coin', 'battery-late'],
    skoto: [SK.bb],
  },
  {
    id: 'q71',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: 'A 14-month-old has refused food since yesterday morning. Films show a 20 mm battery at the level of the aortic arch. He is hemodynamically stable. The best estimate is 18 hours since ingestion. Which plan fits?',
    options: [
      { id: 'a', text: 'Honey for six doses during transfer, then removal at 24 hours' },
      { id: 'b', text: 'Bedside balloon extraction, to save the time an operating room needs' },
      { id: 'c', text: 'Observation overnight, as the injury has already been done' },
      { id: 'd', text: 'CT now with cardiothoracic surgery aware, then prompt removal' },
    ],
    correct: 'd',
    brief: 'Late, at the arch, large: image the vessels, then remove without further delay.',
    detailed:
      'Beyond 12 hours ESPGHAN places CT and surgical consultation before removal [ESP21]. Honey and sucralfate are avoided after 12 hours, because perforation is more likely [NCPC] [SET21]. Mid-esophageal injury carries the greatest risk of aortoesophageal fistula [ESP21].\nPearl: A battery that has been in place for 18 hours is still producing alkali, so remove it promptly once the vessels are imaged.',
    concepts: ['case-late-battery', 'battery-removal'],
    skoto: [SK.bb],
  },
  {
    id: 'q72',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient: battery removed at 20 hours, deep burn at the arch, no fistula on CT.) On day 9 he brings up a teaspoon of fresh blood. His pulse is normal and he is asking for food. The ward team suggests observation at home. What do you do?',
    options: [
      { id: 'a', text: 'Agree, and arrange an outpatient endoscopy later in the week' },
      { id: 'b', text: 'Treat it as a sentinel bleed: resuscitate, call surgery, image now' },
      { id: 'c', text: 'Start sucralfate, and re-feed once the bleeding has settled' },
      { id: 'd', text: 'Scope him at the bedside, to find and cauterize the bleeding point' },
    ],
    correct: 'b',
    brief: 'The tempting answer is wrong: small bleeds precede fatal ones.',
    detailed:
      'Hematemesis is the key presenting symptom of aortoesophageal fistula, which is nearly always fatal: only six survivors after a battery had been reported by 2021 [SET21]. The day fits, since fistulas appear up to about 4 weeks out [NCPC] [ESP21]. A clean early CT does not exclude a fistula that forms later.\nPearl: A child who bleeds after a battery needs a hospital with cardiothoracic surgery.',
    concepts: ['case-late-battery', 'battery-late'],
    skoto: [SK.bb],
  },
  {
    id: 'q73',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: 'A 2-year-old is seen 3 hours after drinking liquid drain cleaner. She is drooling and will not drink. Voice and breathing are normal, and her mouth and lips look clean. What is the plan for her esophagus?',
    options: [
      { id: 'a', text: 'Nothing by mouth, IV fluids, and flexible endoscopy at 12 to 24 hours' },
      { id: 'b', text: 'Oral fluids and discharge, because there are no oral burns' },
      { id: 'c', text: 'A nasogastric tube now, to keep the lumen from scarring shut' },
      { id: 'd', text: 'A barium swallow now, to decide whether endoscopy is needed' },
    ],
    correct: 'a',
    brief: 'Drooling after a strong alkali is an indication, whatever the mouth looks like.',
    detailed:
      'Oral lesions do not predict esophageal injury [CP34 p. 494]. ESGE scopes symptomatic children within 24 hours [ESGE17]; Cummings avoids the first 12 [CP34 p. 494]. Contrast studies are insensitive early, and a blind tube can perforate [CP34 p. 493].\nPearl: Recheck the airway while you wait. Laryngeal edema can appear over a few hours.',
    concepts: ['case-lye', 'caustic-endoscopy'],
    skoto: [SK.ca],
  },
  {
    id: 'q74',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient.) At 16 hours there are circumferential deep ulcers from 14 to 18 cm, with no necrosis. The scope is stopped at the first ring. Which statement about steroids is best supported?',
    options: [
      { id: 'a', text: 'Steroids are contraindicated at any grade, owing to perforation' },
      { id: 'b', text: 'A low-dose taper over 3 weeks is the regimen that was studied' },
      { id: 'c', text: 'A short high-dose course may lower stricture risk at this grade' },
      { id: 'd', text: 'Steroids are indicated only if necrosis is found on a second look' },
    ],
    correct: 'c',
    brief: 'IIb is the one grade with a positive trial.',
    detailed:
      'Strictures on barium fell from 45.0% to 14.3% with 3 days of high-dose methylprednisolone in one trial of 83 children [USTA14], and ESGE/ESPGHAN recommends a 3-day course for IIb alone [ESGE17].\nCaveat: Cummings (2021) came after both and still calls steroids unproven [CP34 p. 483]. The trial\'s abstract does not mention blinding, and the guideline names a different drug.\nPearl: If you give steroids, say that the evidence is one trial, and write the drug name in full.',
    concepts: ['case-lye', 'caustic-grade'],
    skoto: [SK.ca],
  },
  {
    id: 'q75',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient: Zargar IIb burn.) She is eating soft food on day 6 and her parents want to go home. Which follow-up matters most?',
    options: [
      { id: 'a', text: 'A repeat endoscopy on day 10, to document mucosal healing' },
      { id: 'b', text: 'A clinic visit at 6 months, with films only if she loses weight' },
      { id: 'c', text: 'Prophylactic weekly dilation, beginning on the day she leaves' },
      { id: 'd', text: 'A contrast esophagram at about 3 weeks, sooner for dysphagia' },
    ],
    correct: 'd',
    brief: 'Strictures form after the child looks better.',
    detailed:
      'Contraction begins after week 2 [CP34 p. 492], and the algorithm images at 3 weeks [CP34 p. 492]. Early bougienage may raise the perforation risk without fewer strictures [CP34 p. 494]; ESGE dilates only when symptoms occur [ESGE17].\nPearl: Give the family a date for the study. Do not rely on them to call when symptoms start.',
    explanationImage: 'images/quiz/foreign-bodies-caustic/caustic-timeline.svg',
    explanationImageAlt: 'Timeline after caustic ingestion: endoscopy window in the first 24 hours, no scope after 48 hours, granulation in week 2, and stricture from week 3.',
    concepts: ['case-lye', 'caustic-late'],
    skoto: [SK.ca],
  },
];

const __mod = { meta, DOMAINS, CONCEPTS, ITEMS };
window.__MCQ_MODULE = __mod;
(window.QUIZ_MODULES = window.QUIZ_MODULES || {})['foreign-bodies-caustic'] = __mod;
})();
