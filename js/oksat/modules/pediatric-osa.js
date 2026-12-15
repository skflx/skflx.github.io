(function () {
// ─────────────────────────────────────────────────────────────────────
// MODULE · Pediatric Obstructive Sleep Apnea
// Self-Assessment · Pediatric Otolaryngology
// Sources: Cummings Pediatric Otolaryngology 2021 Ch 3 (CP3), Dr. Lam
// sleep apnea teaching notes (LAM, adult OSA), Tonsillectomy and
// Adenoidectomy Operative Review (TA), all from the owner's study-guide
// Drive folder; PubMed checks outside that folder (PM-30921525, the 2019
// AAO-HNS tonsillectomy guideline update executive summary; PM-30798778,
// its full text; PM-23692173, CHAT); owner vault
// notes (V-*, unvetted).
// Discrepancy policy: highest-ranked source is keyed; conflicts are noted
// under Discrepancy: or Caveat: and contested thresholds are not tested.
// Figures: purpose-drawn schematic SVGs in images/oksat/pediatric-osa/.
// Schema: { meta, DOMAINS, CONCEPTS, ITEMS }
// ─────────────────────────────────────────────────────────────────────

const meta = {
  id: 'pediatric-osa',
  draft: true,
  title: 'Pediatric\nObstructive Sleep Apnea',
  subtitle:
    'The sleep-disordered breathing spectrum, pathophysiology and endotypes, high-risk populations, polysomnography and its indications, medical therapy and adenotonsillectomy outcomes, perioperative safety, persistent OSA, the adult contrast, and three integrating clinical cases.',
  kicker: 'Self-Assessment · Pediatric Otolaryngology',
  sources: [
    'Cummings Pediatric Otolaryngology (2021), Ch. 3, Evaluation and Management of Pediatric Obstructive Sleep Apnea [CP3]',
    'Dr. Lam, Diagnosis of sleep apnea teaching notes (Friedman staging, DISE and VOTE, AASM 2017 diagnostic guideline, endotypes; adult OSA) [LAM]',
    'Tonsillectomy and Adenoidectomy Operative Review (anatomy, grading, technique) [TA]',
    'Mitchell RB et al. Clinical Practice Guideline: Tonsillectomy in Children (Update), Executive Summary. Otolaryngol Head Neck Surg 2019;160:187-205 (PMID 30921525) [PM-30921525]',
    'Mitchell RB et al. Clinical Practice Guideline: Tonsillectomy in Children (Update). Otolaryngol Head Neck Surg 2019;160(1S):S1-S42 (PMID 30798778), full text including supporting text for each statement [PM-30798778]',
    'Marcus CL et al. A randomized trial of adenotonsillectomy for childhood sleep apnea (CHAT). N Engl J Med 2013;368:2366-2376 (PMID 23692173) [PM-23692173]',
    'Miller and Kim, OHSU pediatric otolaryngology teaching notes (intracapsular tonsillectomy, regrowth and revision) [MK]',
    'Owner sk.oto vault notes (pediatric PSG criteria, admission criteria, McGill oximetry, first-line T&A; unvetted) [V-*]',
  ],
};

const DOMAINS = {
  foundations:  { label: 'Spectrum & Pathophysiology',     color: '#8B6F47', hex: 'rgba(139,111,71,0.13)' },
  presentation: { label: 'Presentation & High-Risk Groups', color: '#2C5454', hex: 'rgba(44,84,84,0.14)' },
  diagnosis:    { label: 'Polysomnography & Diagnosis',    color: '#4E6B4A', hex: 'rgba(78,107,74,0.14)' },
  management:   { label: 'Medical Therapy & T&A',          color: '#6E4A6B', hex: 'rgba(110,74,107,0.14)' },
  periop:       { label: 'Perioperative Safety',           color: '#7C7A3A', hex: 'rgba(124,122,58,0.14)' },
  persistent:   { label: 'Persistent OSA & Adult Contrast', color: '#3F5A7A', hex: 'rgba(63,90,122,0.14)' },
  cases:        { label: 'Synthesis Cases',                color: '#8B4513', hex: 'rgba(139,69,19,0.14)' },
};

const CONCEPTS = {
  // foundations
  'sdb-spectrum':        { label: 'SDB Spectrum',                 domain: 'foundations' },
  'epidemiology':        { label: 'Epidemiology & Risk Factors',  domain: 'foundations' },
  'pathophysiology':     { label: 'Anatomy Plus Neuromotor Tone', domain: 'foundations' },
  'sleep-stage':         { label: 'REM Predominance',             domain: 'foundations' },
  'endotypes':           { label: 'OSA Endotypes',                domain: 'foundations' },
  'tonsil-anatomy':      { label: 'Tonsil Anatomy & Grading',     domain: 'foundations' },
  // presentation
  'symptoms':            { label: 'Symptoms vs Adults',           domain: 'presentation' },
  'sequelae':            { label: 'End-Organ Sequelae',           domain: 'presentation' },
  'obesity':             { label: 'Obesity',                      domain: 'presentation' },
  'down-syndrome':       { label: 'Down Syndrome',                domain: 'presentation' },
  'craniofacial':        { label: 'Craniofacial Syndromes',       domain: 'presentation' },
  'other-syndromes':     { label: 'Other High-Risk Conditions',   domain: 'presentation' },
  // diagnosis
  'clinical-accuracy':   { label: 'History & Exam Accuracy',      domain: 'diagnosis' },
  'screening-tools':     { label: 'Screening Tools',              domain: 'diagnosis' },
  'psg-criteria':        { label: 'Pediatric PSG Criteria',       domain: 'diagnosis' },
  'psg-indications':     { label: 'PSG Before Tonsillectomy',     domain: 'diagnosis' },
  // management
  'natural-history':     { label: 'Natural History',              domain: 'management' },
  'medical-therapy':     { label: 'Medical & Device Therapy',     domain: 'management' },
  'ta-outcomes':         { label: 'Adenotonsillectomy Outcomes',  domain: 'management' },
  'chat-trial':          { label: 'CHAT Trial',                   domain: 'management' },
  'ta-technique':        { label: 'Tonsillectomy Technique',      domain: 'management' },
  // periop
  'admission':           { label: 'Postoperative Admission',      domain: 'periop' },
  'analgesia':           { label: 'Analgesia & Codeine',          domain: 'periop' },
  'periop-adjuncts':     { label: 'Steroids, Antibiotics, Fluids', domain: 'periop' },
  'hemorrhage':          { label: 'Post-Tonsillectomy Hemorrhage', domain: 'periop' },
  'periop-complications': { label: 'Other Complications',         domain: 'periop' },
  // persistent
  'persistent-workup':   { label: 'Persistent OSA Workup',        domain: 'persistent' },
  'persistent-surgery':  { label: 'Site-Directed Surgery',        domain: 'persistent' },
  'skeletal-surgery':    { label: 'Skeletal & Last-Resort Surgery', domain: 'persistent' },
  'adult-contrast':      { label: 'Adult OSA Contrast',           domain: 'persistent' },
  // cases
  'case-down-syndrome':  { label: 'Case: Down Syndrome Snorer',   domain: 'cases' },
  'case-toddler':        { label: 'Case: 22-Month-Old',           domain: 'cases' },
  'case-obese-teen':     { label: 'Case: Obese Adolescent',       domain: 'cases' },
};

const ITEMS = [

  // ════════════════ SPECTRUM & PATHOPHYSIOLOGY ════════════════

  {
    id: 'q1',
    section: 'Spectrum & Pathophysiology',
    type: 'mcq',
    stem: 'A 6-year-old snores nightly. Polysomnography with esophageal manometry shows repetitive crescendo inspiratory effort that ends in arousal, with no apneas, hypopneas, desaturation, or hypercapnia. Which entity on the sleep-disordered breathing spectrum fits?',
    options: [
      { id: 'a', text: 'Primary snoring' },
      { id: 'b', text: 'Upper airway resistance syndrome' },
      { id: 'c', text: 'Obstructive hypoventilation' },
      { id: 'd', text: 'Mild obstructive sleep apnea' },
    ],
    correct: 'b',
    brief: 'Upper airway resistance syndrome: rising airway resistance with effort-related arousals and sleep fragmentation, without apnea, hypopnea, or a gas-exchange abnormality.',
    detailed:
      'Pediatric sleep-disordered breathing (SDB) is a spectrum: primary snoring (snoring without symptoms, arousals, or gas-exchange abnormality), upper airway resistance syndrome (UARS), obstructive hypoventilation (sustained partial obstruction with hypercapnia or desaturation), and obstructive sleep apnea (intermittent complete obstruction) [CP3]. Esophageal pressure monitoring best demonstrates the increasing inspiratory effort of UARS (esophageal pressure between -10 and -20 cm H2O); nasal flow and oximetry can read as normal [CP3]. Primary snoring is excluded because the arousals fragment sleep, and obstructive hypoventilation requires elevated end-tidal CO2.\nPearl: A normal-looking PSG in a symptomatic snorer does not exclude UARS; effort-related arousals are the tell.',
    concepts: ['sdb-spectrum'],
    skoto: ['Pediatrics/Polysomnographic event criteria differentiate obstructive, central, and mixed apneas through airflow sensors and thoracoabdominal effort monitoring'],
  },
  {
    id: 'q2',
    explanationImage: 'images/oksat/pediatric-osa/lymphoid-age-balance.svg',
    explanationImageAlt: 'Waldeyer ring size and OSA prevalence by age with two peaks, and a balance of anatomic load against neuromotor compensation.',
    section: 'Spectrum & Pathophysiology',
    type: 'mcq',
    stem: 'Why does the prevalence of pediatric obstructive sleep apnea peak at roughly 2 to 6 years of age?',
    options: [
      { id: 'a', text: 'Pharyngeal dilator muscle tone is lowest in the preschool years' },
      { id: 'b', text: 'The shift from obligate nasal to oral breathing narrows the airway' },
      { id: 'c', text: 'Mandibular growth lags behind maxillary growth until mixed dentition' },
      { id: 'd', text: 'Lymphoid tissue is largest relative to airway size in this window' },
    ],
    correct: 'd',
    brief: 'Waldeyer ring is largest relative to the airway at about 3 to 6 years, matching the first prevalence peak; a second peak in adolescence tracks obesity.',
    detailed:
      'Waldeyer ring lymphoid tissue enlarges between about 2 and 8 years and is largest relative to the airway at about 3 to 6 years, which matches the first prevalence peak of OSA; a second peak occurs in adolescence [CP3]. Overall pediatric OSA prevalence is about 1 to 4%, while primary snoring affects about 8% [CP3]. Tonsillar immunologic activity peaks at 4 to 10 years [TA].\nPearl: Two peaks: lymphoid tissue in the preschooler, adiposity in the adolescent.',
    concepts: ['epidemiology'],
    skoto: ['Pediatrics/Adenotonsillectomy is the first-line surgical treatment for pediatric obstructive sleep apnea'],
  },
  {
    id: 'q3',
    explanationImage: 'images/oksat/pediatric-osa/lymphoid-age-balance.svg',
    explanationImageAlt: 'Waldeyer ring size and OSA prevalence by age with two peaks, and a balance of anatomic load against neuromotor compensation.',
    section: 'Spectrum & Pathophysiology',
    type: 'recall',
    stem: 'List the risk factors for obstructive sleep apnea in a child.',
    answer:
      '• Adenotonsillar hypertrophy\n• Obesity (weight matters more in older children, adenotonsillar size in younger)\n• Black race (about 3.5-fold risk)\n• Male sex\n• Prematurity\n• Asthma\n• Craniofacial anomalies, neuromuscular disease, and genetic syndromes (Down, Prader-Willi, achondroplasia, mucopolysaccharidoses)',
    brief: 'Adenotonsillar hypertrophy and obesity dominate; Black race, male sex, prematurity, and asthma add risk; syndromic and neuromuscular children form the high-risk groups.',
    detailed:
      'Boys are affected 50 to 100% more often than girls, and Black children about 3.5 times more often than White children [CP3]. Obesity is an independent risk factor that weighs more heavily with age, whereas adenotonsillar hypertrophy dominates in younger children [CP3]. Prematurity and asthma are associated; data on allergic rhinitis, passive smoke exposure, and low socioeconomic status conflict [CP3].\nPearl: In a teenager, ask about weight first; in a preschooler, look at the tonsils first.',
    concepts: ['epidemiology'],
  },
  {
    id: 'q4',
    explanationImage: 'images/oksat/pediatric-osa/lymphoid-age-balance.svg',
    explanationImageAlt: 'Waldeyer ring size and OSA prevalence by age with two peaks, and a balance of anatomic load against neuromotor compensation.',
    section: 'Spectrum & Pathophysiology',
    type: 'mcq',
    stem: 'Tonsil size correlates poorly with apnea-hypopnea index in children. Which explanation is best supported?',
    options: [
      { id: 'a', text: 'Collapse needs both a narrow airway and abnormal neuromotor control of patency' },
      { id: 'b', text: 'Oral examination underestimates true tonsil volume by roughly one full grade' },
      { id: 'c', text: 'Severity is set mainly by adenoid size, which oral examination cannot assess' },
      { id: 'd', text: 'Obstruction in children occurs mainly at the epiglottis, not the oropharynx' },
    ],
    correct: 'a',
    brief: 'Large tonsils alone do not cause SDB; children with OSA also have abnormal upper airway motor control or tone.',
    detailed:
      'Many children with large tonsils do not have OSA, and children with OSA appear to have an underlying abnormality of upper airway motor control or tone that combines with adenotonsillar hypertrophy [CP3]. This explains the limited accuracy of history and examination and why some children have persistent OSA once the lymphoid tissue is removed [CP3]. Adenoid size contributes but does not explain the discordance, and the epiglottis is an uncommon primary site in otherwise healthy children.\nPearl: Anatomy plus neuromotor tone, not anatomy alone; that is the root of residual OSA after adenotonsillectomy.',
    concepts: ['pathophysiology'],
    skoto: ['Pediatrics/Critical closing pressure Pcrit stratifies upper airway collapsibility from snorers to severe obstructive sleep apnea'],
  },
  {
    id: 'q5',
    explanationImage: 'images/oksat/pediatric-osa/lymphoid-age-balance.svg',
    explanationImageAlt: 'Waldeyer ring size and OSA prevalence by age with two peaks, and a balance of anatomic load against neuromotor compensation.',
    section: 'Spectrum & Pathophysiology',
    type: 'mcq',
    stem: 'In which sleep stage do obstructive events in children cluster, and why?',
    options: [
      { id: 'a', text: 'Stage N1, because the arousal threshold is highest at sleep onset' },
      { id: 'b', text: 'Stage N3, because slow-wave sleep has the largest fall in ventilatory drive' },
      { id: 'c', text: 'REM sleep, because pharyngeal dilator and skeletal muscle tone is lowest' },
      { id: 'd', text: 'Stage N2, because it occupies the largest fraction of total sleep time' },
    ],
    correct: 'c',
    brief: 'Pediatric OSA is predominantly a REM phenomenon, when generalized atonia removes pharyngeal dilator tone.',
    detailed:
      'Obstructive events in children occur mainly during REM sleep [CP3]. During obstruction, the compliant pediatric chest wall produces paradoxical inward rib-cage motion; cyanosis is rare [CP3]. A study with little REM, such as a daytime nap study, can miss OSA, which is one reason nap PSG has poor sensitivity [CP3].\nPearl: Check REM time before calling a pediatric study negative.',
    concepts: ['sleep-stage'],
    skoto: ['Pediatrics/Non-rapid eye movement and rapid eye movement sleep architecture dictate pharyngeal muscle tone'],
  },
  {
    id: 'q6',
    section: 'Spectrum & Pathophysiology',
    type: 'mcq',
    stem: 'An adult with OSA has periodic breathing on polysomnography and develops central apneas after CPAP is started. Which endotype is most likely, and which therapy targets it?',
    options: [
      { id: 'a', text: 'Low arousal threshold; trazodone or eszopiclone' },
      { id: 'b', text: 'High loop gain; supplemental oxygen or acetazolamide' },
      { id: 'c', text: 'Poor muscle responsiveness; hypoglossal nerve stimulation' },
      { id: 'd', text: 'High critical closing pressure; mandibular advancement' },
    ],
    correct: 'b',
    brief: 'High loop gain (unstable ventilatory control) produces periodic breathing, predicts treatment-emergent central apnea and surgical failure, and responds to oxygen or acetazolamide.',
    detailed:
      'Light et al. (2019) describe four OSA endotypes: anatomic collapsibility (Pcrit), pharyngeal muscle responsiveness, loop gain, and arousal threshold [LAM]. High loop gain is an oversensitive ventilatory control system; it produces periodic breathing, is linked to treatment-emergent central apnea and to surgical failure, and is targeted with supplemental oxygen or acetazolamide [LAM]. A low arousal threshold is targeted with trazodone or eszopiclone [LAM].\nCaveat: these data are from adults, and endotyping is not routine in pediatric practice.\nPearl: Periodic breathing plus central apnea on CPAP: think loop gain before blaming the mask.',
    concepts: ['endotypes'],
    skoto: ['Pediatrics/High loop gain causes ventilatory instability and periodic breathing in sleep-disordered breathing'],
  },
  {
    id: 'q7',
    section: 'Spectrum & Pathophysiology',
    type: 'recall',
    stem: 'Name the four endotypes of obstructive sleep apnea.',
    answer:
      '• Anatomic collapsibility: high critical closing pressure (Pcrit)\n• Poor pharyngeal dilator muscle responsiveness during sleep\n• High loop gain: unstable ventilatory control\n• Low arousal threshold: waking before the airway stabilizes',
    brief: 'One anatomic endotype (Pcrit) and three non-anatomic ones: muscle responsiveness, loop gain, and arousal threshold.',
    detailed:
      'The anatomic endotype is a collapsible airway with a high Pcrit; the non-anatomic endotypes are poor muscle responsiveness, high loop gain, and a low arousal threshold [LAM]. Non-anatomic traits help explain why patients with similar anatomy respond differently to surgery: high loop gain is associated with surgical failure [LAM].\nCaveat: adult framework; pediatric endotyping data are limited.\nPearl: Anatomy sets the stage; the three non-anatomic traits decide whether the airway actually closes.',
    concepts: ['endotypes'],
    skoto: ['Pediatrics/Loop gain, arousal threshold, and muscle responsiveness represent the non-anatomical endotypes of obstructive sleep apnea'],
  },
  {
    id: 'q8',
    section: 'Spectrum & Pathophysiology',
    type: 'mcq',
    stem: 'During tonsillectomy, dissection breaches the superior pharyngeal constrictor in the inferior tonsil bed. Postoperatively the child has lost taste on the posterior third of the tongue. Which nerve was injured?',
    options: [
      { id: 'a', text: 'Glossopharyngeal nerve' },
      { id: 'b', text: 'Internal laryngeal nerve' },
      { id: 'c', text: 'Hypoglossal nerve' },
      { id: 'd', text: 'Chorda tympani' },
    ],
    correct: 'a',
    brief: 'CN IX runs just deep to the superior constrictor in the tonsil bed and is at risk when the muscle is violated.',
    detailed:
      'The palatine tonsil sits in the fossa between the palatoglossus (anterior pillar) and the palatopharyngeus (posterior pillar), on the superior constrictor [TA]. The glossopharyngeal nerve lies deep to the constrictor and is at risk if the muscle is disrupted [TA]. Inferiorly the tonsil is supplied by the tonsillar branch of the facial artery, the dorsal lingual artery, and the ascending palatine artery; superiorly by the ascending pharyngeal and lesser palatine arteries [TA].\nPearl: Stay in the capsular plane; the constrictor is the floor that protects CN IX.',
    concepts: ['tonsil-anatomy'],
    skoto: ['Pediatrics/Extracapsular total tonsillectomy and intracapsular subtotal tonsillotomy differ in postoperative hemorrhage and recovery'],
  },
  {
    id: 'q9',
    section: 'Spectrum & Pathophysiology',
    type: 'mcq',
    stem: 'On oral examination, the tonsils occupy about 60% of the transverse oropharyngeal airway between the anterior pillars. Which grade is this?',
    options: [
      { id: 'a', text: '1+' },
      { id: 'b', text: '2+' },
      { id: 'c', text: '4+' },
      { id: 'd', text: '3+' },
    ],
    correct: 'd',
    brief: 'Brodsky grade 3+: tonsils occupy 50 to 75% of the oropharyngeal airway.',
    detailed:
      'Tonsil size is graded 0 (tonsillectomy) to 4+: 1+ is under 25% of the oropharyngeal width, 2+ is 25 to 50%, 3+ is 50 to 75%, and 4+ is over 75% [TA]. Grading is a static awake measure, so it correlates imperfectly with OSA severity during sleep [CP3].\nPearl: Grade describes the awake oropharynx; it does not substitute for a sleep study when symptoms and size disagree.',
    concepts: ['tonsil-anatomy'],
    skoto: ['Pediatrics/The Friedman staging system correlates tonsil size and palate position with uvulopalatopharyngoplasty success'],
  },

  // ════════════════ PRESENTATION & HIGH-RISK GROUPS ════════════════

  {
    id: 'q10',
    section: 'Presentation & High-Risk Groups',
    type: 'mcq',
    stem: 'Compared with adult OSA, which presenting feature is least common in children with OSA?',
    options: [
      { id: 'a', text: 'Habitual snoring' },
      { id: 'b', text: 'Paradoxical inward rib-cage motion during sleep' },
      { id: 'c', text: 'Excessive daytime sleepiness' },
      { id: 'd', text: 'Hyperactivity and inattention' },
    ],
    correct: 'c',
    brief: 'Daytime sleepiness occurs in only about 13 to 20% of children with OSA; behavioral and neurocognitive problems are much more common.',
    detailed:
      'Snoring is the most common symptom, and OSA without snoring is extremely unusual [CP3]. Excessive daytime sleepiness is reported in only about 13 to 20% of children with OSA, whereas behavioral and neurocognitive problems (hyperactivity, inattention, aggression, poor school performance) are reported in 8.5 to 63% [CP3]. The Epworth Sleepiness Scale, abnormal above 10 in adults, is therefore a poor fit for young children [LAM].\nPearl: A sleepy adult and a hyperactive child can have the same disease.',
    concepts: ['symptoms'],
    skoto: ['Pediatrics/The Epworth Sleepiness Scale and Berlin Questionnaire screen for daytime somnolence and obstructive sleep apnea risk'],
  },
  {
    id: 'q11',
    section: 'Presentation & High-Risk Groups',
    type: 'recall',
    stem: 'List the end-organ consequences of untreated pediatric obstructive sleep apnea.',
    answer:
      '• Neurobehavioral: hyperactivity, inattention, aggression, poor school performance\n• Growth: failure to thrive (about 10% of children, 42 to 56% of infants)\n• Nocturnal enuresis\n• Systemic hypertension (higher diastolic pressure)\n• Pulmonary hypertension and cor pulmonale in severe, longstanding disease\n• Reduced quality of life',
    brief: 'Behavior and learning, growth, enuresis, systemic and pulmonary blood pressure, and quality of life.',
    detailed:
      'Proposed mechanisms include hypoxemia and sleep fragmentation altering brain neurochemistry and growth hormone secretion, increased work of breathing consuming calories needed for growth, large intrathoracic pressure swings raising cardiac afterload, and inflammatory mediators with endothelial dysfunction [CP3]. Enuresis may reflect increased urine production, abnormal antidiuretic hormone secretion, or frequent arousals [CP3]. Many neurocognitive deficits are potentially reversible [CP3].\nPearl: Ask about growth, school, enuresis, and behavior in every snoring child; the 2019 guideline lists these as history items [PM-30921525].',
    concepts: ['sequelae'],
  },
  {
    id: 'q12',
    section: 'Presentation & High-Risk Groups',
    type: 'mcq',
    stem: 'An otherwise healthy 5-year-old has severe OSA on polysomnography (AHI 22). The parents ask whether an echocardiogram is needed before adenotonsillectomy. Which response is best supported?',
    options: [
      { id: 'a', text: 'Yes, because severe OSA predicts right ventricular dysfunction' },
      { id: 'b', text: 'Yes, because the result changes postoperative admission criteria' },
      { id: 'c', text: 'Only if the oxygen saturation nadir on the study is below 85%' },
      { id: 'd', text: 'No, unless there is congenital heart disease or heart failure' },
    ],
    correct: 'd',
    brief: 'Routine echocardiography does not yield useful findings or predict complications, even in severe OSA; obtain it for congenital heart disease or signs of heart failure.',
    detailed:
      'Routine echocardiography has not been shown to yield clinically relevant findings or to predict postoperative complications even in children with severe OSA [CP3]. An echocardiogram should be obtained in children with congenital cardiac disease or signs of congestive heart failure, to look for pulmonary hypertension and ventricular hypertrophy or dysfunction [CP3].\nPearl: Severe AHI alone is not an echo indication; cardiac history and exam are.',
    concepts: ['sequelae'],
  },
  {
    id: 'q13',
    section: 'Presentation & High-Risk Groups',
    type: 'mcq',
    stem: 'The parents of an obese 9-year-old with OSA ask what adenotonsillectomy will do for his weight and his sleep. Which counseling is accurate?',
    options: [
      { id: 'a', text: 'Weight often falls after surgery as sleep quality improves' },
      { id: 'b', text: 'Persistent OSA is more likely than in a child of normal weight' },
      { id: 'c', text: 'Surgery is deferred until weight loss reaches a target BMI' },
      { id: 'd', text: 'Symptom severity correlates closely with the degree of obesity' },
    ],
    correct: 'b',
    brief: 'Obese children have higher rates of persistent OSA after adenotonsillectomy and often gain weight afterward.',
    detailed:
      'SDB affects 25 to 40% of obese children; adipose tissue narrows the pharynx and neck fat compresses it [CP3]. Individual symptoms and PSG abnormalities do not correlate with the degree of obesity [CP3]. In one series, 10 of 17 obese children gained substantial weight after adenotonsillectomy, so treating SDB may worsen weight management; diet and exercise remain part of the plan [CP3]. Persistent OSA after surgery is reported in 33 to 76% of obese children versus 15 to 37% of nonobese children [CP3].\nPearl: Surgery is still indicated, but set expectations and plan a postoperative sleep study.',
    concepts: ['obesity'],
    skoto: ['Pediatrics/Adenotonsillectomy is the first-line surgical treatment for pediatric obstructive sleep apnea'],
  },
  {
    id: 'q14',
    explanationImage: 'images/oksat/pediatric-osa/psg-admission-pathway.svg',
    explanationImageAlt: 'Pathway from snoring child to polysomnography, tonsillectomy and overnight admission under the 2019 AAO-HNS guideline, with AAP contrasts.',
    section: 'Presentation & High-Risk Groups',
    type: 'mcq',
    stem: 'The parents of a 3-year-old with Down syndrome report no snoring and no sleep problems. What is the recommended approach to screening for OSA?',
    options: [
      { id: 'a', text: 'Polysomnography for all children with Down syndrome by age 4' },
      { id: 'b', text: 'Screen with a sleep questionnaire and study only if positive' },
      { id: 'c', text: 'Overnight oximetry at home, with PSG only if it is abnormal' },
      { id: 'd', text: 'No testing unless the tonsils are 3+ or larger on examination' },
    ],
    correct: 'a',
    brief: 'The AAP recommends polysomnography for every child with Down syndrome by age 4, because parental report is unreliable.',
    detailed:
      'Midface and maxillary hypoplasia, macroglossia, a narrow nasopharynx, a short palate, generalized hypotonia, and a tendency to obesity predispose children with Down syndrome to OSA [CP3]. Shott and colleagues found OSA in 57% of children with Down syndrome followed over 5 years; most parents of children with abnormal studies (77% in that series) reported no sleep problems [CP3]. The AAP therefore recommends PSG for all children with Down syndrome by age 4 [CP3].\nPearl: In Down syndrome, a quiet history does not mean a quiet airway.',
    concepts: ['down-syndrome'],
  },
  {
    id: 'q15',
    section: 'Presentation & High-Risk Groups',
    type: 'recall',
    stem: 'List the anatomic and physiologic features that predispose children with Down syndrome to obstructive sleep apnea.',
    answer:
      '• Midface and maxillary hypoplasia\n• Macroglossia (relative or true)\n• Narrow nasopharynx\n• Short palate\n• Generalized hypotonia\n• Tendency to obesity\n• After adenotonsillectomy: lingual tonsil hypertrophy and glossoptosis drive persistent OSA',
    brief: 'Small midface and nasopharynx, large tongue, short palate, hypotonia, and obesity; persistent PSG abnormalities after T&A in up to 80%.',
    detailed:
      'These features act at several levels at once, which is why adenotonsillectomy alone often does not cure OSA in Down syndrome: persistent significant PSG abnormalities are reported in up to 80% [CP3]. Additional options include CPAP, UPPP, tongue reduction, genioglossus advancement, lingual tonsillectomy, tongue-base radiofrequency ablation, supraglottoplasty, and tracheotomy; genioglossus advancement plus tongue-base RFA succeeded in 58% in one series [CP3].\nPearl: Plan the postoperative PSG at the time you book the adenotonsillectomy.',
    concepts: ['down-syndrome'],
    skoto: ['Pediatrics/Lingual tonsil hypertrophy causes persistent pediatric obstructive sleep apnea and base of tongue collapse'],
  },
  {
    id: 'q16',
    section: 'Presentation & High-Risk Groups',
    type: 'mcq',
    stem: 'A child with Prader-Willi syndrome is about to start growth hormone therapy. What is recommended regarding sleep-disordered breathing?',
    options: [
      { id: 'a', text: 'Polysomnography only if snoring develops on growth hormone' },
      { id: 'b', text: 'Prophylactic adenotonsillectomy before any growth hormone is given' },
      { id: 'c', text: 'Polysomnography at the start of therapy and if snoring worsens' },
      { id: 'd', text: 'No screening, because growth hormone improves pharyngeal tone' },
    ],
    correct: 'c',
    brief: 'Growth hormone raises SDB risk in Prader-Willi syndrome, so PSG is recommended at initiation and with worsening snoring.',
    detailed:
      'Prader-Willi syndrome results from absent expression of the paternally derived 15q11-13 allele; infantile hypotonia, developmental delay, craniofacial abnormalities, and obesity all contribute to SDB, with both central and obstructive apnea [CP3]. Children treated with growth hormone have a higher risk of SDB, so PSG is recommended at initiation and with worsening snoring [CP3]. Adenotonsillectomy helps, but fewer than half of children with severe disease are cured [CP3].\nPearl: New growth hormone in Prader-Willi: get a sleep study, not a wait-and-see.',
    concepts: ['other-syndromes'],
  },
  {
    id: 'q17',
    section: 'Presentation & High-Risk Groups',
    type: 'mcq',
    stem: 'A 4-year-old with achondroplasia has loud snoring, witnessed pauses, and new lower-extremity hyperreflexia. Beyond adenotonsillectomy, which structural problem must be evaluated?',
    options: [
      { id: 'a', text: 'Foramen magnum stenosis compressing the cervical cord' },
      { id: 'b', text: 'Laryngotracheal stenosis from cartilage dysplasia' },
      { id: 'c', text: 'Choanal atresia from midface hypoplasia' },
      { id: 'd', text: 'Vocal fold paralysis from brainstem traction' },
    ],
    correct: 'a',
    brief: 'Achondroplasia (FGFR3, autosomal dominant) combines midface hypoplasia with foramen magnum stenosis and thoracic restriction; management may include foramen magnum decompression.',
    detailed:
      'Achondroplasia, the most common form of dwarfism, results from FGFR3 mutations and features midfacial hypoplasia, basiocciput dysplasia, foramen magnum stenosis with cervical cord compression, and thoracic cage restriction, all of which predispose to OSA [CP3]. Surgical management may involve adenotonsillectomy, ventriculoperitoneal shunt, and foramen magnum decompression; PSG plus neurologic and respiratory assessment are central to the workup [CP3]. Brainstem compression also produces central apnea in Chiari malformation, which is treated by decompression [CP3].\nPearl: Central events or myelopathic signs in a short-stature child point to the foramen magnum, not the tonsils.',
    concepts: ['other-syndromes'],
  },
  {
    id: 'q18',
    section: 'Presentation & High-Risk Groups',
    type: 'mcq',
    stem: 'A child with Hurler syndrome and severe OSA is being planned for airway surgery. Which statement about the airway is correct?',
    options: [
      { id: 'a', text: 'Obstruction is limited to the tonsils and resolves with T&A' },
      { id: 'b', text: 'Even a tracheotomy may not secure the airway' },
      { id: 'c', text: 'The deficient enzyme is iduronate sulfatase' },
      { id: 'd', text: 'CPAP is contraindicated because of tracheomalacia' },
    ],
    correct: 'b',
    brief: 'In the mucopolysaccharidoses, glycosaminoglycan deposition affects the whole respiratory tract; even tracheotomy may not ensure airway control.',
    detailed:
      'The mucopolysaccharidoses deposit glycosaminoglycans in soft tissues, including the respiratory tract; Hurler and Scheie syndromes are alpha-L-iduronidase deficiencies, Hunter syndrome is iduronate sulfatase deficiency, and Sly syndrome is beta-glucuronidase deficiency [CP3]. Beyond tonsil and adenoid hypertrophy, the tissue infiltration is diffuse; OSA may be severe and fatal, treatment options include adenotonsillectomy, nasal CPAP, and tracheotomy, and even tracheotomy may not ensure airway control [CP3].\nPearl: Hurler, Scheie: iduronidase. Hunter: iduronate sulfatase. Plan these airways with anesthesia from the start.',
    concepts: ['other-syndromes'],
  },
  {
    id: 'q19',
    section: 'Presentation & High-Risk Groups',
    type: 'mcq',
    stem: 'A 7-year-old with sickle cell disease has OSA and is scheduled for adenotonsillectomy. Which preoperative measure is recommended?',
    options: [
      { id: 'a', text: 'Hydroxyurea held for the 2 weeks before surgery' },
      { id: 'b', text: 'Desmopressin the morning of surgery' },
      { id: 'c', text: 'Hydration and transfusion to hemoglobin 10 g/dL' },
      { id: 'd', text: 'Exchange transfusion to hemoglobin S below 5%' },
    ],
    correct: 'c',
    brief: 'Children with sickle cell disease receive aggressive hydration and preoperative transfusion to a hemoglobin of 10 g/dL, with hematology involved.',
    detailed:
      'SDB may predispose children with sickle cell disease to cerebrovascular accidents, and adenotonsillectomy resolves symptoms and improves alveolar hypoventilation [CP3]. Perioperative management includes aggressive hydration and preoperative transfusion to a hemoglobin of 10 g/dL, coordinated with a pediatric hematologist [CP3]. Desmopressin is the preoperative measure for type 1 von Willebrand disease, not sickle cell disease [CP3].\nPearl: Sickle cell plus OSA is a stroke-risk conversation; treat the airway and transfuse to 10.',
    concepts: ['other-syndromes'],
  },
  {
    id: 'q20',
    section: 'Presentation & High-Risk Groups',
    type: 'recall',
    stem: 'An infant has Pierre Robin sequence with severe upper airway obstruction. Name the triad and the treatment options for the obstruction.',
    answer:
      '• Triad: micrognathia, glossoptosis, cleft palate\n• Positional and nasal CPAP measures\n• Mandibular distraction osteogenesis\n• Adenotonsillectomy or UPPP when lymphoid or palatal tissue contributes\n• Midface advancement in syndromic midface hypoplasia\n• Tracheotomy\n• Repeat PSG after any intervention',
    brief: 'Micrognathia, glossoptosis, and cleft palate; options run from CPAP to mandibular distraction to tracheotomy, with PSG after intervention.',
    detailed:
      'SDB affects an estimated 40 to 50% of children with craniofacial syndromes, from midface and mandibular hypoplasia, increased nasal resistance, macroglossia, palatal abnormalities, hypotonia, and abnormal neural control [CP3]. Treatment options include adenotonsillectomy, UPPP, midface advancement, mandibular distraction osteogenesis, nasal CPAP, and tracheotomy; PSG matters after intervention because persistent OSA is common [CP3].\nPearl: In Robin sequence the tongue base is the level; the tonsils rarely are.',
    concepts: ['craniofacial'],
    skoto: ['Pediatrics/Pierre Robin sequence manifests with micrognathia, glossoptosis, and secondary U-shaped cleft palate'],
  },
  {
    id: 'q21',
    section: 'Presentation & High-Risk Groups',
    type: 'mcq',
    stem: 'A 2-year-old with Crouzon syndrome has severe OSA from midface hypoplasia and raised intracranial pressure. Which surgical sequence fits typical timing?',
    options: [
      { id: 'a', text: 'Midface advancement in infancy, vault expansion at school age' },
      { id: 'b', text: 'Le Fort I advancement after skeletal maturity, with CPAP until then' },
      { id: 'c', text: 'Mandibular distraction first, then adenotonsillectomy' },
      { id: 'd', text: 'Posterior vault expansion early, midface advancement later' },
    ],
    correct: 'd',
    brief: 'Posterior vault expansion (around 9 months) addresses intracranial pressure; Le Fort III or monobloc midface advancement usually follows at about 7 to 9 years, earlier when the airway demands it.',
    detailed:
      'Syndromic craniosynostosis (Crouzon, Apert, Pfeiffer) carries an OSA prevalence of roughly 50 to 70%, driven by midface hypoplasia and a small nasopharynx [CP3]. Posterior vault expansion is typically performed around 9 months for intracranial pressure; midface advancement (Le Fort III or monobloc) is usually done around 7 to 9 years and earlier when airway obstruction requires it [CP3].\nPearl: Skull first for pressure, midface later for airway, unless the airway cannot wait.',
    concepts: ['craniofacial'],
    skoto: ['Pediatrics/Crouzon syndrome exhibits FGFR2-mediated craniosynostosis with ocular proptosis, midface hypoplasia, and normal extremities'],
  },

  // ════════════════ POLYSOMNOGRAPHY & DIAGNOSIS ════════════════

  {
    id: 'q22',
    section: 'Polysomnography & Diagnosis',
    type: 'mcq',
    stem: 'Among children referred for habitual snoring with a clinical impression of OSA, roughly what fraction have OSA confirmed on polysomnography?',
    options: [
      { id: 'a', text: 'About 5 to 10%' },
      { id: 'b', text: 'About 20 to 30%' },
      { id: 'c', text: 'About 60 to 70%' },
      { id: 'd', text: 'About 85 to 95%' },
    ],
    correct: 'b',
    brief: 'Only about 20 to 30% of snoring children have a positive PSG; clinical assessment alone has an accuracy of 30 to 81%.',
    detailed:
      'History and examination are unreliable for distinguishing primary snoring from OSA: only 20 to 30% of snoring children have a positive PSG, and the accuracy of clinical assessment ranges from 30 to 81% [CP3]. Home audiotape (sensitivity 71 to 88%, specificity 52 to 72%) and videotape (sensitivity 94%, specificity 68%) help confirm the parental description but do not replace PSG [CP3].\nPearl: Most snoring children referred for surgery do not have OSA on a sleep study; that is the case for PSG when the decision is close.',
    concepts: ['clinical-accuracy'],
  },
  {
    id: 'q23',
    section: 'Polysomnography & Diagnosis',
    type: 'mcq',
    stem: 'A snoring 5-year-old has normal overnight home pulse oximetry. How should this result be interpreted?',
    options: [
      { id: 'a', text: 'It excludes moderate and severe OSA and supports observation' },
      { id: 'b', text: 'It confirms primary snoring and makes surgery unnecessary' },
      { id: 'c', text: 'It replaces PSG in children over 4 who rarely nap' },
      { id: 'd', text: 'It does not exclude OSA; oximetry is useful mainly when positive' },
    ],
    correct: 'd',
    brief: 'Pulse oximetry has low sensitivity; a positive study helps in a high-suspicion child, but a negative one does not exclude OSA.',
    detailed:
      'Pulse oximetry is not useful as a screening tool because of low sensitivity, but a positive study in a snoring child with high suspicion supports OSA [CP3]. Nap PSG likewise has poor sensitivity and is useful only if positive: children over 4 rarely nap and REM may be missed [CP3]. A structured oximetry score (McGill) is used to triage severity; per the vault, abnormal scores have a high positive predictive value [V-McGill oximetry].\nCaveat: McGill score details come from unvetted vault notes, so they are not tested here.\nPearl: Positive oximetry rules in; negative oximetry rules out nothing.',
    concepts: ['screening-tools'],
    skoto: ['Pediatrics/Nocturnal pulse oximetry McGill score stratifies pediatric obstructive sleep apnea severity'],
  },
  {
    id: 'q24',
    section: 'Polysomnography & Diagnosis',
    type: 'mcq',
    stem: 'A 22-item parent questionnaire (Pediatric Sleep Questionnaire, sleep-related breathing disorder scale) is used in a snoring child. What is its distinctive strength?',
    options: [
      { id: 'a', text: 'It predicts neurobehavioral morbidity and its response to surgery' },
      { id: 'b', text: 'It has higher sensitivity than polysomnography for OSA' },
      { id: 'c', text: 'It distinguishes central from obstructive events' },
      { id: 'd', text: 'It replaces PSG in children with Down syndrome' },
    ],
    correct: 'a',
    brief: 'The PSQ-SRBD scale (sensitivity 78%, specificity 72% for AI >1) predicts neurobehavioral morbidity and its response to adenotonsillectomy as well as or better than PSG.',
    detailed:
      'The PSQ-SRBD scale has a sensitivity of 78% and specificity of 72% for a positive PSG, but it predicts neurobehavioral morbidity and its response to surgery as well as or better than PSG [CP3]. Questionnaires such as Berlin, ESS, and STOP-BANG are likewise screening tools in adults and are not diagnostic [LAM].\nPearl: The questionnaire does not diagnose OSA, but it tracks the outcome families care about.',
    concepts: ['screening-tools'],
    skoto: ['Pediatrics/The Epworth Sleepiness Scale and Berlin Questionnaire screen for daytime somnolence and obstructive sleep apnea risk'],
  },
  {
    id: 'q25',
    explanationImage: 'images/oksat/pediatric-osa/psg-thresholds.svg',
    explanationImageAlt: 'Pediatric versus adult AHI severity bands, admission thresholds, and the two-breath versus 10-second apnea definition.',
    section: 'Polysomnography & Diagnosis',
    type: 'mcq',
    stem: 'How does the minimum duration of an obstructive apnea in pediatric polysomnography scoring differ from adult scoring?',
    options: [
      { id: 'a', text: 'Children: 10 seconds; adults: 20 seconds' },
      { id: 'b', text: 'Children: 5 seconds; adults: 10 seconds' },
      { id: 'c', text: 'Children: 2 breaths; adults: 10 seconds' },
      { id: 'd', text: 'Children: 20 seconds; adults: 2 breaths' },
    ],
    correct: 'c',
    brief: 'A pediatric obstructive apnea lasts at least two breath cycles; an adult event lasts at least 10 seconds.',
    detailed:
      'Children have faster respiratory rates and smaller oxygen reserves, so an obstructive apnea is scored at the duration of 2 breaths, with continued respiratory effort; adults require at least 10 seconds [CP3]. A central apnea is cessation of airflow without respiratory effort [CP3]. There is no uniform pediatric definition of hypopnea across sleep laboratories [CP3].\nPearl: Two breaths in a child, ten seconds in an adult.',
    concepts: ['psg-criteria'],
    skoto: ['Pediatrics/Polysomnographic event criteria differentiate obstructive, central, and mixed apneas through airflow sensors and thoracoabdominal effort monitoring'],
  },
  {
    id: 'q26',
    explanationImage: 'images/oksat/pediatric-osa/psg-thresholds.svg',
    explanationImageAlt: 'Pediatric versus adult AHI severity bands, admission thresholds, and the two-breath versus 10-second apnea definition.',
    section: 'Polysomnography & Diagnosis',
    type: 'mcq',
    stem: 'A 6-year-old has an apnea-hypopnea index of 7 events per hour with an oxygen saturation nadir of 89%. How is this OSA classified by pediatric criteria?',
    options: [
      { id: 'a', text: 'Normal, because pediatric OSA requires an AHI of 5 or more' },
      { id: 'b', text: 'Moderate OSA' },
      { id: 'c', text: 'Mild OSA, because the nadir is above 85%' },
      { id: 'd', text: 'Severe OSA, because the nadir is below 92%' },
    ],
    correct: 'b',
    brief: 'Pediatric AHI severity: 1 to 4 mild, 5 to 10 moderate, over 10 severe; any AHI above 1 is abnormal.',
    detailed:
      'Pediatric PSG abnormal values: obstructive apnea index above 1 per hour, AHI above 1 per hour, with AHI 1 to 4 mild, 5 to 10 moderate, and over 10 severe; a saturation nadir below 92% is abnormal [CP3]. Normal children have an apnea index of 0.1 plus or minus 0.5 and a nadir of 96 plus or minus 2% (Marcus) [CP3]. Adult thresholds are AHI 5, 15, and 30 [LAM].\nDiscrepancy: CP3 calls an AHI of 10 moderate, yet the AAO-HNS admits from an AHI of 10; this module avoids testing AHI of exactly 10 as a severity label.\nPearl: Severity is graded on AHI; the nadir is reported separately and drives admission decisions.',
    concepts: ['psg-criteria'],
    skoto: ['Pediatrics/Pediatric polysomnography criteria define obstructive sleep apnea with an obstructive apnea-hypopnea index exceeding one'],
  },
  {
    id: 'q27',
    explanationImage: 'images/oksat/pediatric-osa/psg-thresholds.svg',
    explanationImageAlt: 'Pediatric versus adult AHI severity bands, admission thresholds, and the two-breath versus 10-second apnea definition.',
    section: 'Polysomnography & Diagnosis',
    type: 'recall',
    stem: 'List the abnormal polysomnography values used to diagnose sleep-disordered breathing in a child.',
    answer:
      '• Obstructive apnea index greater than 1 per hour\n• AHI greater than 1 per hour (1 to 4 mild, 5 to 10 moderate, over 10 severe)\n• Oxygen saturation nadir below 92%\n• Obstructive hypoventilation: end-tidal CO2 50 mm Hg or more for part of total sleep time, or a peak above 53 mm Hg\n• Upper airway resistance syndrome: esophageal pressure -10 to -20 cm H2O with arousals',
    brief: 'AI or AHI above 1, nadir below 92%, end-tidal CO2 elevation for hypoventilation, and esophageal pressure swings for UARS.',
    detailed:
      'These values come from CP3 Box 3.2 and its text [CP3].\nDiscrepancy: the time threshold for hypoventilation varies by source: CP3 text gives end-tidal CO2 of 50 or more for over 8 to 10% of total sleep time, CP3 Box 3.2 gives over 10% or a peak above 53, and the vault note cites the AASM threshold of over 25% [CP3, V-pediatric PSG criteria]. The percentage is not tested; the concept (sustained hypercapnia) is.\nPearl: In children, one event per hour is already abnormal.',
    concepts: ['psg-criteria'],
    skoto: ['Pediatrics/Pediatric polysomnography criteria define obstructive sleep apnea with an obstructive apnea-hypopnea index exceeding one'],
  },
  {
    id: 'q28',
    explanationImage: 'images/oksat/pediatric-osa/psg-admission-pathway.svg',
    explanationImageAlt: 'Pathway from snoring child to polysomnography, tonsillectomy and overnight admission under the 2019 AAO-HNS guideline, with AAP contrasts.',
    section: 'Polysomnography & Diagnosis',
    type: 'recall',
    stem: 'Under the 2019 AAO-HNS tonsillectomy guideline, which children should have polysomnography before tonsillectomy for obstructive sleep-disordered breathing?',
    answer:
      '• Age under 2 years\n• Obesity\n• Down syndrome\n• Craniofacial abnormalities\n• Neuromuscular disorders\n• Sickle cell disease\n• Mucopolysaccharidoses\n• Advocated also when the need for surgery is uncertain or tonsil size and reported severity are discordant',
    brief: 'Under 2, obesity, Down syndrome, craniofacial, neuromuscular, sickle cell, mucopolysaccharidoses; plus uncertain need or exam-history discordance.',
    detailed:
      'The 2019 update recommends PSG before tonsillectomy for these groups and advocates it when the need for surgery is uncertain or when tonsil size and the reported severity of SDB disagree [PM-30921525]. It also recommends tonsillectomy for children with PSG-documented OSA and counseling that SDB may persist [PM-30921525].\nDiscrepancy: CP3 cites the 2011 guideline, which omits age under 2; the 2019 update is keyed here. The AAP (2012) and ATS take a broader position and recommend PSG for snoring children before surgery [CP3].\nCaveat: the PSG statement is a Recommendation, not a mandate; obesity means BMI at or above the 95th percentile for age and sex. Age under 2 was added because examination does not predict OSA at that age and children under 14 kg have more respiratory complications [PM-30798778].\nPearl: Age under 2 plus six conditions: obesity, Down syndrome, craniofacial, neuromuscular, sickle cell, mucopolysaccharidoses.',
    concepts: ['psg-indications'],
    skoto: ['Pediatrics/High-risk pediatric criteria mandate overnight inpatient admission following adenotonsillectomy'],
  },
  {
    id: 'q29',
    explanationImage: 'images/oksat/pediatric-osa/psg-admission-pathway.svg',
    explanationImageAlt: 'Pathway from snoring child to polysomnography, tonsillectomy and overnight admission under the 2019 AAO-HNS guideline, with AAP contrasts.',
    section: 'Polysomnography & Diagnosis',
    type: 'mcq',
    stem: 'An otherwise healthy 6-year-old has loud nightly snoring, witnessed apneas, and daytime hyperactivity, but the tonsils are 1+ and the adenoid is small on endoscopy. What is the next step?',
    options: [
      { id: 'a', text: 'Adenotonsillectomy, because symptoms define the indication' },
      { id: 'b', text: 'Intranasal corticosteroid trial and review in 6 months' },
      { id: 'c', text: 'Polysomnography before deciding on surgery' },
      { id: 'd', text: 'Drug-induced sleep endoscopy to find the level' },
    ],
    correct: 'c',
    brief: 'When tonsil size and symptoms disagree, the guideline advocates PSG before deciding on tonsillectomy.',
    detailed:
      'The 2019 guideline advocates PSG when the need for tonsillectomy is uncertain or when the examination and the reported severity of SDB are discordant [PM-30921525]. Small tonsils with severe symptoms may reflect another site of obstruction, a non-anatomic contributor, or a behavioral disorder without OSA [CP3]. DISE is reserved for persistent OSA or selected complex patients, not as the first test in an unoperated child [CP3].\nPearl: Discordance is a reason to measure, not to operate.',
    concepts: ['psg-indications'],
  },
  {
    id: 'q30',
    section: 'Polysomnography & Diagnosis',
    type: 'mcq',
    stem: 'A family asks for a home sleep apnea test for their otherwise healthy 7-year-old instead of an in-laboratory study. Which statement best fits current practice?',
    options: [
      { id: 'a', text: 'Home testing is standard for children with high pretest probability' },
      { id: 'b', text: 'Home testing is not recommended unless in-lab PSG is unavailable' },
      { id: 'c', text: 'Home testing is preferred because REM sleep is better preserved' },
      { id: 'd', text: 'Home testing is acceptable when the child is over 5 years old' },
    ],
    correct: 'b',
    brief: 'Unattended home testing is not recommended in children unless a sleep laboratory is unavailable; in adults it is acceptable for uncomplicated patients with high pretest probability.',
    detailed:
      'Home unattended PSG usually lacks end-tidal CO2, EEG, and full airway monitoring and is not recommended in children unless an in-laboratory study cannot be obtained [CP3]. In adults, the AASM (Kapur 2017) accepts home sleep apnea testing for uncomplicated patients with high pretest probability, while noting it underestimates severity [LAM].\nPearl: Adults may go home for the test; children belong in the lab.',
    concepts: ['screening-tools'],
  },

  // ════════════════ MEDICAL THERAPY & T&A ════════════════

  {
    id: 'q31',
    explanationImage: 'images/oksat/pediatric-osa/chat-and-cure.svg',
    explanationImageAlt: 'CHAT results: 79 versus 46 percent PSG normalization, no difference in the primary cognitive outcome, and cure rates by AHI cutoff.',
    section: 'Medical Therapy & T&A',
    type: 'mcq',
    stem: 'In the watchful-waiting arm of the Childhood Adenotonsillectomy Trial (CHAT), what happened to polysomnography over about 7 months?',
    options: [
      { id: 'a', text: 'Almost none normalized, and most progressed to severe OSA' },
      { id: 'b', text: 'About 10% normalized, mainly those with obesity' },
      { id: 'c', text: 'Nearly half normalized without surgery' },
      { id: 'd', text: 'All improved, so the trial was stopped early' },
    ],
    correct: 'c',
    brief: 'In CHAT, 46% of children in watchful waiting normalized their PSG at 7 months, versus 79% after early adenotonsillectomy.',
    detailed:
      'CHAT randomized 464 children aged 5 to 9 with OSA (excluding severe disease) to early adenotonsillectomy or watchful waiting with supportive care; PSG normalized in 79% after surgery versus 46% with watchful waiting [PM-23692173]. Primary snoring progresses to mild OSA in only about 8 to 10% over 1 to 3 years [CP3]. This spontaneous improvement is why medical-therapy trials need a placebo group [CP3].\nPearl: Many mild cases improve on their own; that is the argument for watchful waiting in selected children.',
    concepts: ['natural-history', 'chat-trial'],
  },
  {
    id: 'q32',
    explanationImage: 'images/oksat/pediatric-osa/chat-and-cure.svg',
    explanationImageAlt: 'CHAT results: 79 versus 46 percent PSG normalization, no difference in the primary cognitive outcome, and cure rates by AHI cutoff.',
    section: 'Medical Therapy & T&A',
    type: 'mcq',
    stem: 'What did CHAT show for its primary outcome, attention and executive function on neuropsychological testing (NEPSY)?',
    options: [
      { id: 'a', text: 'Large improvement after adenotonsillectomy' },
      { id: 'b', text: 'No significant difference between the two groups' },
      { id: 'c', text: 'Improvement only in children with severe OSA' },
      { id: 'd', text: 'Worse scores after surgery from anesthetic exposure' },
    ],
    correct: 'b',
    brief: 'CHAT found no significant difference in attention and executive function; surgery improved behavior, symptoms, quality of life, and PSG.',
    detailed:
      'Early adenotonsillectomy did not significantly improve the primary outcome of attention and executive function on NEPSY compared with watchful waiting, but it improved secondary outcomes: behavior, symptoms, quality of life, and PSG findings [PM-23692173, CP3]. A meta-analysis suggests neurocognitive gains in preschool children with mixed results in older children [CP3].\nDiscrepancy: the vault note on first-line adenotonsillectomy states that CHAT improved executive function; CHAT itself did not. CHAT is keyed [V-first-line adenotonsillectomy, PM-23692173].\nPearl: CHAT: better behavior and sleep, not better executive-function scores.',
    concepts: ['chat-trial'],
    skoto: ['Pediatrics/Adenotonsillectomy is the first-line surgical treatment for pediatric obstructive sleep apnea'],
  },
  {
    id: 'q33',
    explanationImage: 'images/oksat/pediatric-osa/chat-and-cure.svg',
    explanationImageAlt: 'CHAT results: 79 versus 46 percent PSG normalization, no difference in the primary cognitive outcome, and cure rates by AHI cutoff.',
    section: 'Medical Therapy & T&A',
    type: 'mcq',
    stem: 'In CHAT, which group was least likely to normalize polysomnography after adenotonsillectomy?',
    options: [
      { id: 'a', text: 'Black children, obese children, and those with higher baseline AHI' },
      { id: 'b', text: 'Girls, children under 6, and those with small tonsils' },
      { id: 'c', text: 'Children with asthma, eczema, or allergic rhinitis' },
      { id: 'd', text: 'Children with prior tympanostomy tubes or adenoidectomy' },
    ],
    correct: 'a',
    brief: 'Normalization after surgery was less frequent in Black children, obese children, and those with a higher baseline AHI.',
    detailed:
      'In CHAT, PSG normalization after adenotonsillectomy was less likely in Black children, obese children, and those with higher baseline AHI [CP3, PM-23692173]. In a larger multicenter series, predictors of residual OSA were age over 7, obesity, severe baseline OSA, and asthma [CP3].\nPearl: Race, weight, and baseline severity predict who will need a postoperative sleep study most.',
    concepts: ['chat-trial', 'ta-outcomes'],
  },
  {
    id: 'q34',
    explanationImage: 'images/oksat/pediatric-osa/chat-and-cure.svg',
    explanationImageAlt: 'CHAT results: 79 versus 46 percent PSG normalization, no difference in the primary cognitive outcome, and cure rates by AHI cutoff.',
    section: 'Medical Therapy & T&A',
    type: 'mcq',
    stem: 'A parent asks how often adenotonsillectomy cures OSA. Why do published cure rates range from under 30% to almost 80%?',
    options: [
      { id: 'a', text: 'Older series used cold steel dissection, which leaves residual lymphoid tissue' },
      { id: 'b', text: 'Cure rates depend on the postoperative AHI cutoff used to define cure' },
      { id: 'c', text: 'Most studies follow children for less than one night after surgery' },
      { id: 'd', text: 'Cure is higher after intracapsular than extracapsular tonsillectomy' },
    ],
    correct: 'b',
    brief: 'Overall cure is about 60%, but the figure swings with the cutoff: 27% for AHI below 1, about 60 to 66% for AHI below 1 to 5, and 79% for AHI below 2 in nonsevere CHAT children.',
    detailed:
      'A meta-analysis reported cure in 66.3% (AHI below 1 to 5) and 59.8% (AHI below 1), while a large multicenter series found only 27.2% with AHI below 1 [CP3]. CHAT reported 79% normalization using AHI below 2 and excluded severe OSA [PM-23692173]. CP3 summarizes the cure rate as about 60% [CP3].\nDiscrepancy: these numbers are not comparable without their definitions and populations; quote the definition with the number.\nPearl: Ask "cure to what AHI, in which children" before quoting a cure rate.',
    concepts: ['ta-outcomes'],
  },
  {
    id: 'q35',
    section: 'Medical Therapy & T&A',
    type: 'mcq',
    stem: 'A healthy 4-year-old has mild OSA (AHI 3) with moderate adenoid hypertrophy, and the parents prefer to avoid surgery. Which therapy has randomized evidence of benefit?',
    options: [
      { id: 'a', text: 'Oral antihistamine nightly for 3 months' },
      { id: 'b', text: 'Nightly supplemental oxygen by nasal cannula' },
      { id: 'c', text: 'A 10-day course of oral amoxicillin-clavulanate' },
      { id: 'd', text: 'Intranasal corticosteroid, with or without montelukast' },
    ],
    correct: 'd',
    brief: 'Intranasal corticosteroids (fluticasone, budesonide) and montelukast reduce AHI in mild pediatric OSA in randomized trials.',
    detailed:
      'Intranasal fluticasone for 6 weeks reduced obstructive events, and intranasal budesonide for 6 weeks in mild SDB (AHI 2 to 7) improved PSG and adenoid size, normalizing PSG in 54.1% with improvement sustained 8 weeks after stopping [CP3]. Montelukast for 16 weeks in children aged 2 to 10 with AHI 2 to 30 reduced AHI versus placebo [CP3].\nPearl: Mild OSA with adenoid hypertrophy and reluctant parents: a steroid spray trial is evidence-based, then reassess.',
    concepts: ['medical-therapy'],
    skoto: ['Pediatrics/Nasal steroid sprays and montelukast provide medical therapy for mild pediatric sleep-disordered breathing'],
  },
  {
    id: 'q36',
    section: 'Medical Therapy & T&A',
    type: 'mcq',
    stem: 'A child with severe OSA is placed on nightly supplemental oxygen alone while awaiting surgery. What is the main hazard?',
    options: [
      { id: 'a', text: 'Worsening hypoventilation with rising carbon dioxide' },
      { id: 'b', text: 'Retinopathy from hyperoxia' },
      { id: 'c', text: 'Increased adenoid size from mucosal drying' },
      { id: 'd', text: 'Rebound central apnea when oxygen is stopped' },
    ],
    correct: 'a',
    brief: 'Oxygen can blunt hypoxic drive and worsen hypoventilation; it is not sole or long-term therapy and requires end-tidal CO2 monitoring.',
    detailed:
      'Supplemental oxygen may improve saturation but can worsen hypoventilation, so CO2 must be monitored and oxygen should not be used as sole or long-term therapy for pediatric OSA [CP3]. CPAP and BiPAP are effective in 86 to 100% of children, with adherence of about 60 to 80%, and are used for children who are not surgical candidates or have persistent OSA [CP3].\nPearl: Oxygen treats the number on the oximeter, not the obstruction.',
    concepts: ['medical-therapy'],
  },
  {
    id: 'q37',
    section: 'Medical Therapy & T&A',
    type: 'mcq',
    stem: 'Which child is the best candidate for rapid maxillary expansion as treatment for OSA?',
    options: [
      { id: 'a', text: 'A 4-year-old with 4+ tonsils and a normal palate' },
      { id: 'b', text: 'A 9-year-old with a narrow palate and crossbite, after T&A' },
      { id: 'c', text: 'A 15-year-old with Down syndrome and macroglossia' },
      { id: 'd', text: 'An infant with Pierre Robin sequence and glossoptosis' },
    ],
    correct: 'b',
    brief: 'Rapid maxillary expansion works best in children with a narrow maxilla and small tonsils or prior adenotonsillectomy; it is also considered for persistent OSA after surgery.',
    detailed:
      'Rapid maxillary expansion widens the palate and nasal floor over 3 to 4 weeks of active expansion with 6 to 12 months of stabilization [CP3]. Results are better in children with small tonsils or prior adenotonsillectomy (73 to 95%) than in those with large tonsils (61%), though short-term cure to AHI below 1 was 25.6% in pooled data [CP3]. Oral appliances for mandibular retrusion are used in older children once the secondary dentition is in place [CP3].\nPearl: Expand the maxilla when the palate is the narrow part, not when the tonsils are.',
    concepts: ['medical-therapy'],
    skoto: ['Pediatrics/Rapid maxillary expansion widens the hard palate and nasal floor to improve pediatric nasal breathing and OSA'],
  },
  {
    id: 'q38',
    section: 'Medical Therapy & T&A',
    type: 'recall',
    stem: 'List the nonsurgical treatment options for pediatric obstructive sleep apnea and when each fits.',
    answer:
      '• Watchful waiting: selected mild OSA (CHAT: 46% normalized at 7 months)\n• Intranasal corticosteroids: mild OSA, adenoid hypertrophy\n• Montelukast: mild to moderate OSA, alone or with a nasal steroid\n• CPAP or BiPAP: nonsurgical candidates or persistent OSA (efficacy 86 to 100%, adherence 60 to 80%)\n• Weight loss: obese children and adolescents\n• Rapid maxillary expansion: narrow maxilla, small tonsils or after T&A\n• Oral appliance: mandibular retrusion with secondary dentition',
    brief: 'Watchful waiting, nasal steroids, montelukast, PAP therapy, weight loss, maxillary expansion, and oral appliances, each in its niche.',
    detailed:
      'Adenotonsillectomy remains first-line for otherwise healthy children with enlarged tonsils and adenoids; the nonsurgical options cover mild disease, nonsurgical candidates, and persistent OSA [CP3]. Supplemental oxygen is not sole or long-term therapy [CP3].\nPearl: Match the therapy to the level and the child, then confirm with a sleep study.',
    concepts: ['medical-therapy', 'natural-history'],
    skoto: ['Pediatrics/Nasal steroid sprays and montelukast provide medical therapy for mild pediatric sleep-disordered breathing'],
  },
  {
    id: 'q39',
    section: 'Medical Therapy & T&A',
    type: 'mcq',
    stem: 'Compared with extracapsular tonsillectomy, what trade-off does powered intracapsular tonsillectomy carry?',
    options: [
      { id: 'a', text: 'More delayed bleeding but less regrowth' },
      { id: 'b', text: 'Higher OSA cure rate but more dehydration readmissions' },
      { id: 'c', text: 'Less pain and delayed bleeding, but possible regrowth' },
      { id: 'd', text: 'Shorter operative time but more velopharyngeal insufficiency' },
    ],
    correct: 'c',
    brief: 'Leaving the capsule as a biologic dressing reduces pain, delayed bleeding, and dehydration readmissions at the cost of possible tonsil regrowth.',
    detailed:
      'Powered intracapsular tonsillectomy and adenoidectomy (PITA) removes tonsil bulk with a microdebrider and preserves the capsule over the constrictors [CP3]. Studies and two meta-analyses show less pain, less analgesic use, and fewer delayed bleeds and dehydration readmissions, with more regrowth; one retrospective series of 559 found 6% regrowth and 0.1% completion tonsillectomy at a mean follow-up of only 6 months [CP3]. A Cochrane review found no difference in pain or recovery for coblation versus other techniques [CP3].\nDiscrepancy: regrowth figures vary with follow-up length; local faculty notes give regrowth 3.8 to 6% and revision 0.4 to 1.39%, highest after surgery under age 2 [MK]. The direction of the trade-off is tested, not the number.\nPearl: Intracapsular buys an easier recovery and accepts a small chance of doing it again.',
    concepts: ['ta-technique'],
    skoto: ['Pediatrics/Extracapsular total tonsillectomy and intracapsular subtotal tonsillotomy differ in postoperative hemorrhage and recovery'],
  },

  // ════════════════ PERIOPERATIVE SAFETY ════════════════

  {
    id: 'q40',
    explanationImage: 'images/oksat/pediatric-osa/psg-admission-pathway.svg',
    explanationImageAlt: 'Pathway from snoring child to polysomnography, tonsillectomy and overnight admission under the 2019 AAO-HNS guideline, with AAP contrasts.',
    section: 'Perioperative Safety',
    type: 'mcq',
    stem: 'An otherwise healthy 5-year-old with OSA (AHI 12, nadir 86%) is scheduled for adenotonsillectomy. Per the 2019 AAO-HNS guideline, what disposition is indicated?',
    options: [
      { id: 'a', text: 'Same-day discharge after 4 hours of recovery observation' },
      { id: 'b', text: 'Overnight inpatient monitoring' },
      { id: 'c', text: 'Planned ICU admission with elective intubation' },
      { id: 'd', text: 'Overnight stay only if the AHI is 24 or more' },
    ],
    correct: 'b',
    brief: 'The AAO-HNS recommends overnight inpatient monitoring for children under 3 or with severe OSA (AHI 10 or more, nadir below 80%, or both).',
    detailed:
      'The 2019 guideline recommends overnight inpatient monitoring after tonsillectomy for children under 3 years and for those with severe OSA, defined as AHI of 10 or more, a nadir below 80%, or both [PM-30921525]. The AAP uses higher cutoffs: AHI of 24 or more, nadir below 80%, or peak end-tidal CO2 of 60 mm Hg or more [CP3].\nDiscrepancy: AAO-HNS and AAP admission thresholds differ; the AAO-HNS threshold is keyed. CP3 Box 3.2 grades an AHI of exactly 10 as moderate, yet it meets the AAO-HNS admission threshold.\nCaveat: mild or moderate OSA on PSG does not rule out overnight monitoring when the child obstructs or desaturates after surgery [PM-30798778].\nPearl: For admission, AHI 10 is the otolaryngology line; AAP draws it at 24.',
    concepts: ['admission'],
    skoto: ['Pediatrics/High-risk pediatric criteria mandate overnight inpatient admission following adenotonsillectomy'],
  },
  {
    id: 'q41',
    explanationImage: 'images/oksat/pediatric-osa/psg-admission-pathway.svg',
    explanationImageAlt: 'Pathway from snoring child to polysomnography, tonsillectomy and overnight admission under the 2019 AAO-HNS guideline, with AAP contrasts.',
    section: 'Perioperative Safety',
    type: 'recall',
    stem: 'List the risk factors that warrant overnight inpatient monitoring after adenotonsillectomy for OSA, separating the 2019 guideline statement from its "low threshold" groups.',
    answer:
      'Guideline statement (KAS 12):\n• Age under 3 years\n• Severe OSA on PSG (AAO-HNS: AHI 10 or more, nadir below 80%, or both; AAP: AHI 24 or more, nadir below 80%, or peak end-tidal CO2 60 or more)\nLow threshold to observe (supporting text):\n• Cardiac complications of OSA (pulmonary hypertension, cor pulmonale)\n• Down syndrome, craniofacial anomalies, neuromuscular disease or hypotonia\n• Failure to thrive\n• Current or recent respiratory infection\n• Obesity (BMI over the 95th percentile) without a preoperative PSG\n• Behavioral factors predicting poor oral intake or hard pain control\n• Acute airway obstruction at presentation [CP3]',
    brief: 'The statement itself is only age under 3 or severe OSA; cardiac, syndromic, neuromuscular, failure to thrive, recent infection, obesity without PSG, and poor intake are low-threshold groups.',
    detailed:
      'Respiratory complications after adenotonsillectomy occur in 0 to 1.3% of unselected children but 16 to 27% of children with OSA [CP3]. High-risk children need inpatient cardiorespiratory monitoring, and narcotics should be avoided; they may need oxygen, steroids, a nasopharyngeal airway, CPAP or BiPAP, or intubation [CP3]. Residual obstruction is common on the first postoperative night [CP3]. The 2019 statement covers only age under 3 and severe OSA; it asks for a low threshold to observe children with complicated histories and lists the other groups in its supporting text. PICU admission may be considered for very severe OSA (AHI over 30), desaturation events, or a known difficult airway; otherwise the requirement is continuous pulse oximetry with respiratory support available [PM-30798778].\nDiscrepancy: the vault admission notes call these criteria an AAO-HNS mandate and add sickle cell disease, BMI at or above the 99th percentile, living more than 60 minutes away, and a McGill score of 3 or 4. None of these is in the 2019 guideline or CP3 as an admission criterion; sickle cell disease is a PSG indication [V-admission criteria, PM-30798778, CP3].\nPearl: Two tiers: the statement (under 3, severe) and the low-threshold list.',
    concepts: ['admission'],
    skoto: ['Pediatrics/Postoperative airway management in sleep surgery requires continuous pulse oximetry and avoidance of oversedation'],
  },
  {
    id: 'q70',
    explanationImage: 'images/oksat/pediatric-osa/psg-admission-pathway.svg',
    explanationImageAlt: 'Pathway from snoring child to polysomnography, tonsillectomy and overnight admission under the 2019 AAO-HNS guideline, with AAP contrasts.',
    section: 'Perioperative Safety',
    type: 'mcq',
    stem: 'An 8-year-old with a BMI at the 97th percentile, loud snoring, and 3+ tonsils had no preoperative sleep study, and adenotonsillectomy is done. What disposition does the 2019 AAO-HNS guideline support?',
    options: [
      { id: 'a', text: 'Discharge home the same day, since the child is over 3' },
      { id: 'b', text: 'Discharge after 4 hours if recovery oximetry is normal' },
      { id: 'c', text: 'Overnight inpatient monitoring with continuous oximetry' },
      { id: 'd', text: 'Planned PICU admission, since obesity alone is high risk' },
    ],
    correct: 'c',
    brief: 'An obese child who never had a PSG cannot be shown not to have severe OSA, so overnight monitoring is prudent.',
    detailed:
      'Obesity (BMI at or above the 95th percentile) is an indication for PSG before tonsillectomy; when that PSG was not obtained, the guideline calls it prudent to admit the obese child overnight after surgery [PM-30798778]. Monitoring means continuous pulse oximetry with respiratory support available; PICU is reserved for very severe OSA (AHI over 30), desaturation events, or a known difficult airway [PM-30798778].\nCaveat: this sits in the supporting text, not in the KAS 12 statement, which names only age under 3 and severe OSA.\nPearl: No study in an obese child means you treat the OSA as possibly severe.',
    concepts: ['admission', 'obesity'],
  },
  {
    id: 'q42',
    section: 'Perioperative Safety',
    type: 'mcq',
    stem: 'Why is codeine dangerous after tonsillectomy in some children with OSA?',
    options: [
      { id: 'a', text: 'It inhibits platelet function and increases secondary bleeding' },
      { id: 'b', text: 'It causes severe nausea that leads to dehydration' },
      { id: 'c', text: 'It accumulates in renal failure from dehydration' },
      { id: 'd', text: 'CYP2D6 ultrarapid metabolizers convert it to toxic morphine levels' },
    ],
    correct: 'd',
    brief: 'CYP2D6 polymorphisms make codeine ineffective in some children and produce dangerous morphine levels in ultrarapid metabolizers.',
    detailed:
      'Codeine is a prodrug converted to morphine by CYP2D6; one polymorphism renders it ineffective, and another causes ultrarapid conversion with rapid accumulation of morphine [CP3]. The FDA warned against codeine after tonsillectomy in 2013; in 2017 it contraindicated codeine in children under 12 and warned against use from 12 to 18 in those with obesity or OSA [CP3]. The 2019 guideline states clinicians must not give codeine to children under 12 after tonsillectomy [PM-30921525]. Acetaminophen with codeine is not superior to acetaminophen alone [CP3].\nPearl: No codeine under 12, and not in teenagers with obesity or OSA either.',
    concepts: ['analgesia'],
  },
  {
    id: 'q43',
    section: 'Perioperative Safety',
    type: 'mcq',
    stem: 'Which postoperative analgesic plan after pediatric tonsillectomy is supported by the guideline and bleeding data?',
    options: [
      { id: 'a', text: 'Ibuprofen and acetaminophen' },
      { id: 'b', text: 'Ketorolac every 6 hours for 5 days' },
      { id: 'c', text: 'Acetaminophen with codeine as first-line' },
      { id: 'd', text: 'Scheduled oral morphine for all children with OSA' },
    ],
    correct: 'a',
    brief: 'Ibuprofen and acetaminophen are recommended; ibuprofen does not increase bleeding, but ketorolac does (4.4 to 18%).',
    detailed:
      'The guideline recommends ibuprofen, acetaminophen, or both for pain control [PM-30921525]. A Cochrane review of nearly 1000 children found no increased bleeding with NSAIDs versus placebo or other analgesics, but ketorolac should be avoided because hemorrhage rates with it range from 4.4 to 18% [CP3]. Opioids are avoided in high-risk children with OSA because of respiratory depression [CP3].\nPearl: Ibuprofen yes, ketorolac no.',
    concepts: ['analgesia'],
  },
  {
    id: 'q44',
    section: 'Perioperative Safety',
    type: 'recall',
    stem: 'List the 2019 AAO-HNS guideline recommendations for perioperative medications in pediatric tonsillectomy.',
    answer:
      '• Single intraoperative dose of intravenous dexamethasone\n• Ibuprofen, acetaminophen, or both for pain\n• No routine perioperative antibiotics\n• No codeine in children under 12\n• Educate families about pain management and expected recovery',
    brief: 'Give one dose of IV dexamethasone, use ibuprofen and acetaminophen, skip antibiotics, and never give codeine under 12.',
    detailed:
      'A single intraoperative dose of IV dexamethasone reduces vomiting and pain in the first 24 hours; a randomized trial did not confirm an earlier signal of increased hemorrhage [CP3, PM-30921525]. Postoperative antibiotics reduce only fever and do not affect secondary hemorrhage, pain, analgesic use, or activity, so the guideline recommends against routine use [CP3, PM-30921525].\nPearl: One steroid dose in, antibiotics out.',
    concepts: ['periop-adjuncts', 'analgesia'],
  },
  {
    id: 'q45',
    section: 'Perioperative Safety',
    type: 'mcq',
    stem: 'A child who is drinking poorly on postoperative day 3 after tonsillectomy is readmitted for rehydration. Which fluid choice reduces the risk of a specific complication?',
    options: [
      { id: 'a', text: 'Hypotonic fluid, to replace free water lost to fever' },
      { id: 'b', text: 'Isotonic fluid, to prevent dilutional hyponatremia' },
      { id: 'c', text: 'Dextrose 10% alone, to prevent ketosis' },
      { id: 'd', text: 'Colloid, to limit postobstructive pulmonary edema' },
    ],
    correct: 'b',
    brief: 'Rehydrate with isotonic fluid: postoperative antidiuretic hormone secretion makes hypotonic fluids a cause of hyponatremia.',
    detailed:
      'Pain, nausea, and stress raise antidiuretic hormone secretion after tonsillectomy, and hypotonic intravenous fluids can produce dilutional hyponatremia; rehydration should use isotonic fluid [CP3].\nPearl: Post-tonsillectomy dehydration gets isotonic fluid, every time.',
    concepts: ['periop-adjuncts'],
  },
  {
    id: 'q46',
    section: 'Perioperative Safety',
    type: 'mcq',
    stem: 'After extubation following adenotonsillectomy for severe OSA, a 4-year-old develops hypoxemia and pink frothy secretions from the endotracheal tube site. Which management fits?',
    options: [
      { id: 'a', text: 'Oxygen, positive end-expiratory pressure, fluid restriction, diuretics' },
      { id: 'b', text: 'Return to the operating room to explore the tonsillar fossae' },
      { id: 'c', text: 'Broad-spectrum antibiotics for aspiration pneumonia' },
      { id: 'd', text: 'Racemic epinephrine and heliox for postextubation croup' },
    ],
    correct: 'a',
    brief: 'Postobstructive pulmonary edema after relief of chronic obstruction is treated with oxygen, PEEP or mechanical support, fluid restriction, and diuretics.',
    detailed:
      'Postoperative pulmonary edema is a rare complication after relief of chronic upper airway obstruction; treatment includes oxygen, possible mechanical ventilation with positive end-expiratory pressure, intravenous fluid restriction, and diuretics [CP3].\nPearl: Pink froth after relieving an obstruction is pulmonary edema until proven otherwise.',
    concepts: ['periop-complications'],
  },
  {
    id: 'q47',
    section: 'Perioperative Safety',
    type: 'mcq',
    stem: 'A 6-year-old returns on postoperative day 7 with bleeding from the tonsil fossa that has stopped, leaving a clot in the left fossa. What is the appropriate step regarding the clot?',
    options: [
      { id: 'a', text: 'Leave it, because it is tamponading the vessel' },
      { id: 'b', text: 'Remove it to determine whether bleeding has stopped' },
      { id: 'c', text: 'Cover it with gelatin foam and discharge home' },
      { id: 'd', text: 'Obtain angiography before touching it' },
    ],
    correct: 'b',
    brief: 'A clot in the fossa marks recent bleeding and must be removed to see whether the bleeding has stopped.',
    detailed:
      'Hemorrhage occurs in 0.1 to 3% of tonsillectomies; primary bleeding within 24 hours relates to technique, and delayed bleeding within 10 days, most often on day 6 or 7, reflects eschar slough [CP3]. A clot in the fossa indicates recent bleeding and must be removed to determine whether bleeding has stopped; significant bleeding warrants admission, and many children need control in the operating room [CP3]. Repeated bleeding suggests injury to a large vessel with pseudoaneurysm, diagnosed and treated with angiography and selective embolization [CP3].\nPearl: Clot out, look, then decide.',
    concepts: ['hemorrhage'],
    skoto: ['Laryngology/Post-tonsillectomy secondary hemorrhage occurs seven to ten days postoperatively from eschar sloughing requiring urgent airway control'],
  },
  {
    id: 'q48',
    section: 'Perioperative Safety',
    type: 'mcq',
    stem: 'A 5-year-old has a third episode of bleeding from the same tonsil fossa 9 days after tonsillectomy. What should be suspected and how is it evaluated?',
    options: [
      { id: 'a', text: 'Unrecognized hemophilia; check factor VIII before cautery' },
      { id: 'b', text: 'Retained tonsil tissue; perform completion tonsillectomy' },
      { id: 'c', text: 'Pseudoaneurysm of a large vessel; angiography and embolization' },
      { id: 'd', text: 'Infection of the fossa; start intravenous antibiotics' },
    ],
    correct: 'c',
    brief: 'Repeated bleeding suggests a large-vessel injury with pseudoaneurysm; angiography with selective embolization diagnoses and treats it.',
    detailed:
      'Repeated bleeding may indicate injury to a large vessel with pseudoaneurysm formation; angiography and selective embolization may be required for this rare complication [CP3]. Routine preoperative coagulation studies are not performed; screening relies on bleeding history, and children with type 1 von Willebrand disease are managed with preoperative desmopressin [CP3].\nPearl: Three bleeds from one side is a vascular problem until imaging says otherwise.',
    concepts: ['hemorrhage'],
    skoto: ['Pediatrics/Severe secondary post-tonsillectomy hemorrhage requires urgent airway stabilization and surgical electrocautery'],
  },
  {
    id: 'q49',
    section: 'Perioperative Safety',
    type: 'mcq',
    stem: 'Three weeks after adenoidectomy, a 7-year-old still has neck pain, limited rotation, and a head tilt. What should be suspected?',
    options: [
      { id: 'a', text: 'Atlantoaxial (C1-C2) rotatory subluxation' },
      { id: 'b', text: 'Retropharyngeal abscess from adenoid bed infection' },
      { id: 'c', text: 'Sternocleidomastoid fibrosis from positioning' },
      { id: 'd', text: 'Expected prevertebral inflammation' },
    ],
    correct: 'a',
    brief: 'Neck pain persisting beyond 2 weeks after adenoidectomy suggests C1-C2 subluxation (Grisel syndrome).',
    detailed:
      'Some children develop neck pain and stiffness after adenoidectomy from prevertebral inflammation, but pain lasting longer than 2 weeks should raise suspicion of C1-C2 subluxation [CP3].\nCaveat: retropharyngeal abscess belongs in the differential if the child is febrile; this stem describes a torticollis picture.\nPearl: Two weeks is the line between expected soreness and Grisel syndrome.',
    concepts: ['periop-complications'],
  },

  // ════════════════ PERSISTENT OSA & ADULT CONTRAST ════════════════

  {
    id: 'q50',
    explanationImage: 'images/oksat/pediatric-osa/persistent-osa-sites.svg',
    explanationImageAlt: 'Midsagittal child airway with eight numbered sites of persistent OSA after adenotonsillectomy and the site-directed procedure for each.',
    section: 'Persistent OSA & Adult Contrast',
    type: 'recall',
    stem: 'List the sites and causes of persistent obstructive sleep apnea after adenotonsillectomy.',
    answer:
      '• Adenoid regrowth\n• Inferior turbinate hypertrophy\n• Lingual tonsil hypertrophy\n• Macroglossia\n• Glossoptosis\n• Occult or sleep-state laryngomalacia\n• Lateral pharyngeal wall collapse',
    brief: 'Nasal, nasopharyngeal, tongue-base, laryngeal, and lateral-wall sites; obstruction is often multilevel.',
    detailed:
      'Persistent OSA after adenotonsillectomy requires PSG before further treatment [CP3]. DISE under light sedation (propofol, sevoflurane with propofol, dexmedetomidine, or dexmedetomidine with ketamine) evaluates dynamic collapse and directs surgery; scoring systems include Chan-Parikh, the Sleep Endoscopy Rating Scale, and VOTE [CP3]. Cine MRI under mild sedation identifies multiple sites of obstruction [CP3]. Children with residual OSA frequently obstruct at multiple levels [CP3].\nPearl: Persistent OSA is a multilevel problem until DISE or cine MRI shows otherwise.',
    concepts: ['persistent-workup'],
    skoto: ['Pediatrics/Pediatric DISE identifies persistent multi-level airway collapse following adenotonsillectomy'],
  },
  {
    id: 'q51',
    explanationImage: 'images/oksat/pediatric-osa/persistent-osa-sites.svg',
    explanationImageAlt: 'Midsagittal child airway with eight numbered sites of persistent OSA after adenotonsillectomy and the site-directed procedure for each.',
    section: 'Persistent OSA & Adult Contrast',
    type: 'mcq',
    stem: 'DISE in a child with persistent OSA shows obstruction at the nasal cavity, tongue base, and supraglottis. Why is surgery in children usually staged rather than done at all levels in one operation, as in adults?',
    options: [
      { id: 'a', text: 'Insurance rarely covers more than one procedure per session' },
      { id: 'b', text: 'Single-level surgery cures most children with multilevel collapse' },
      { id: 'c', text: 'Multilevel surgery risks oropharyngeal scarring and stenosis' },
      { id: 'd', text: 'DISE in children overestimates tongue-base collapse' },
    ],
    correct: 'c',
    brief: 'Children usually have staged procedures because multilevel surgery risks oropharyngeal scarring and stenosis; septoplasty is deferred before adolescence for midface growth.',
    detailed:
      'Although multiple sites are often addressed at one operation in adults, surgery in children is generally staged because of the risk of oropharyngeal scarring and stenosis [CP3]. Concerns about midface growth limit septoplasty in preadolescents, though it may be considered in older children with persistent nasal obstruction [CP3].\nPearl: Stage the child; the scar is permanent and the face is still growing.',
    concepts: ['persistent-surgery'],
    skoto: ['Pediatrics/Drug-induced sleep endoscopy DISE evaluates dynamic multi-level upper airway collapse under sedation'],
  },
  {
    id: 'q52',
    explanationImage: 'images/oksat/pediatric-osa/persistent-osa-sites.svg',
    explanationImageAlt: 'Midsagittal child airway with eight numbered sites of persistent OSA after adenotonsillectomy and the site-directed procedure for each.',
    section: 'Persistent OSA & Adult Contrast',
    type: 'mcq',
    stem: 'A 4-year-old with persistent OSA after adenotonsillectomy has sleep-state laryngomalacia on DISE and undergoes supraglottoplasty. Which outcome is realistic to quote?',
    options: [
      { id: 'a', text: 'AHI falls substantially, but complete cure is uncommon' },
      { id: 'b', text: 'Cure (AHI below 1) in most children' },
      { id: 'c', text: 'No measurable change in AHI in most series' },
      { id: 'd', text: 'Better results in children with neurologic comorbidity' },
    ],
    correct: 'a',
    brief: 'Supraglottoplasty for sleep-state laryngomalacia lowers AHI substantially, but cure to AHI below 1 occurs in only about 10 to 19%.',
    detailed:
      'Occult or sleep-state laryngomalacia is a recognized cause of persistent OSA in children over 2 [CP3]. Supraglottoplasty reduced AHI by about 92% in one series, but cure to AHI below 1 was only 10.5 to 19%, and children with comorbidities did worse [CP3].\nPearl: Promise improvement, not cure.',
    concepts: ['persistent-surgery'],
    skoto: ['Pediatrics/Laryngomalacia is the most common cause of congenital pediatric stridor characterized by dynamic supraglottic collapse'],
  },
  {
    id: 'q53',
    explanationImage: 'images/oksat/pediatric-osa/persistent-osa-sites.svg',
    explanationImageAlt: 'Midsagittal child airway with eight numbered sites of persistent OSA after adenotonsillectomy and the site-directed procedure for each.',
    section: 'Persistent OSA & Adult Contrast',
    type: 'mcq',
    stem: 'An overweight 10-year-old with persistent OSA after adenotonsillectomy has lingual tonsil hypertrophy on DISE. What success rate is reasonable to quote for lingual tonsillectomy?',
    options: [
      { id: 'a', text: 'About half reach AHI below 5; few reach AHI below 1' },
      { id: 'b', text: 'Most reach AHI below 1, overweight children included' },
      { id: 'c', text: 'Fewer than 5% improve, so it is rarely offered' },
      { id: 'd', text: 'Results match those of the original adenotonsillectomy' },
    ],
    correct: 'a',
    brief: 'Lingual tonsillectomy for persistent OSA achieves AHI below 5 in about 51% and AHI below 1 in about 17%, with worse results in overweight children.',
    detailed:
      'Lingual tonsillectomy success is about 51% defined as AHI below 5 and 17% defined as AHI below 1; overweight children do worse [CP3]. Coblation lingual tonsillectomy debulks lymphoid tissue while preserving the lingual neurovascular bundles [V-coblation lingual tonsillectomy].\nPearl: Tongue-base surgery in an overweight child is a partial fix; plan CPAP as the backstop.',
    concepts: ['persistent-surgery'],
    skoto: ['Pediatrics/Coblation lingual tonsillectomy debulks tongue base lymphoid tissue while preserving the lingual neurovascular bundles'],
  },
  {
    id: 'q54',
    section: 'Persistent OSA & Adult Contrast',
    type: 'mcq',
    stem: 'Which infant with micrognathia and severe obstruction is most likely to avoid tracheotomy with mandibular distraction osteogenesis?',
    options: [
      { id: 'a', text: 'A syndromic infant with central apnea on PSG' },
      { id: 'b', text: 'An infant with hypotonia and absent gag' },
      { id: 'c', text: 'An infant with Pierre Robin and laryngomalacia plus tracheomalacia' },
      { id: 'd', text: 'A nonsyndromic infant with isolated tongue-base obstruction' },
    ],
    correct: 'd',
    brief: 'Mandibular distraction helps most in nonsyndromic infants without neurologic impairment whose obstruction is at the tongue base.',
    detailed:
      'Mandibular distraction allowed 88% of infants to avoid tracheotomy and cured 83% of older micrognathic children, but only 17% of tracheotomized syndromic children were decannulated; results are better in nonsyndromic children without neurologic impairment [CP3]. Central apnea, poor airway protection, and lower-airway malacia are not corrected by moving the mandible.\nPearl: Distraction fixes the jaw; it does not fix the brainstem or the trachea.',
    concepts: ['skeletal-surgery'],
  },
  {
    id: 'q55',
    section: 'Persistent OSA & Adult Contrast',
    type: 'mcq',
    stem: 'In which pediatric group has hypoglossal nerve stimulation been studied for persistent OSA?',
    options: [
      { id: 'a', text: 'Infants with Pierre Robin sequence' },
      { id: 'b', text: 'Adolescents with Down syndrome after adenotonsillectomy' },
      { id: 'c', text: 'Preschool children with mild OSA' },
      { id: 'd', text: 'Children with achondroplasia and central apnea' },
    ],
    correct: 'b',
    brief: 'A preliminary study of adolescents with Down syndrome and persistent OSA showed 56 to 85% AHI reduction with HGNS.',
    detailed:
      'Hypoglossal nerve stimulation senses inspiration through an intercostal electrode and stimulates the anterior branches of the hypoglossal nerve [CP3]. A preliminary study of six adolescents with Down syndrome showed a 56 to 85% reduction in AHI and improved OSA-18 quality-of-life scores [CP3]. In adults, concentric velopharyngeal collapse on DISE is a contraindication [V-HGNS].\nCaveat: pediatric candidacy criteria beyond this population are not in the sources used here.\nPearl: HGNS in pediatrics means the adolescent with Down syndrome who cannot tolerate CPAP.',
    concepts: ['skeletal-surgery'],
    skoto: ['Pediatrics/Hypoglossal nerve stimulation HGNS activates the medial branch of CN XII to advance the tongue during inspiration'],
  },
  {
    id: 'q56',
    section: 'Persistent OSA & Adult Contrast',
    type: 'mcq',
    stem: 'A child with neuromuscular disease and severe OSA is being counseled about tracheotomy. Which statement is accurate?',
    options: [
      { id: 'a', text: 'It is reserved for children with purely central apnea' },
      { id: 'b', text: 'Most children are decannulated within 6 months' },
      { id: 'c', text: 'It improves OSA but rarely normalizes it' },
      { id: 'd', text: 'It is curative, but most remain dependent at 24 months' },
    ],
    correct: 'd',
    brief: 'Tracheotomy bypasses the obstruction and is curative; consider it when CPAP fails or with RDI over 60 or desaturation below 70%, but most children remain tracheotomy-dependent at 24 months.',
    detailed:
      'Tracheotomy is curative for OSA and is considered when CPAP is not tolerated, with a respiratory disturbance index over 60, or with desaturation below 70%; most children remain tracheotomy-dependent at 24 months [CP3]. Neuromuscular disease produces both obstructive and central apnea through loss of respiratory muscle function and central drive [CP3].\nPearl: The trach cures the apnea; the reason the child needed it usually remains.',
    concepts: ['skeletal-surgery'],
    skoto: ['Pediatrics/Tracheostomy provides immediate definitive relief for severe life-threatening refractory obstructive sleep apnea'],
  },
  {
    id: 'q57',
    section: 'Persistent OSA & Adult Contrast',
    type: 'mcq',
    stem: 'Which component is NOT part of Friedman staging, used to predict uvulopalatopharyngoplasty success in adults?',
    options: [
      { id: 'a', text: 'Palate position (modified Mallampati)' },
      { id: 'b', text: 'Tonsil size' },
      { id: 'c', text: 'Neck circumference' },
      { id: 'd', text: 'Body mass index' },
    ],
    correct: 'c',
    brief: 'Friedman staging combines palate position, tonsil size, and BMI; neck circumference is not part of it.',
    detailed:
      'Friedman staging uses palate position, tonsil size, and BMI; UPPP success (at least 50% AHI reduction and AHI below 20) is about 80.6% in stage I, 37.9% in stage II, and 8.1% in stage III, and stage IV (BMI 40 or more or skeletal deformity) is a contraindication [LAM]. Adding tongue-base radiofrequency raises success to about 74% in stage II and 43.8% in stage III [LAM].\nPearl: Big tonsils, low palate, lean patient: stage I and the best UPPP candidate.',
    concepts: ['adult-contrast'],
    skoto: ['Pediatrics/The Friedman staging system correlates tonsil size and palate position with uvulopalatopharyngoplasty success'],
  },
  {
    id: 'q58',
    section: 'Persistent OSA & Adult Contrast',
    type: 'mcq',
    stem: 'In a meta-analysis of adult DISE using the VOTE classification, which level was most often involved in obstruction?',
    options: [
      { id: 'a', text: 'Oropharynx (lateral walls)' },
      { id: 'b', text: 'Tongue base' },
      { id: 'c', text: 'Epiglottis' },
      { id: 'd', text: 'Velum (palate)' },
    ],
    correct: 'd',
    brief: 'The velum is involved in about 84% of adults on DISE, followed by tongue base (52%), epiglottis (34%), and oropharynx (33%).',
    detailed:
      'Lee et al. (2019) found velum involvement in 84.1%, tongue base 51.6%, epiglottis 34.3%, and oropharynx 32.8%; palatal collapse was anteroposterior in 44.4%, concentric in 46.5%, and lateral in 7.7%, and only 42.5% had single-level obstruction [LAM]. Tongue-base involvement rises with AHI [LAM].\nPearl: In adults the palate is almost always involved; in children look for the reason the tonsils did not fix it.',
    concepts: ['adult-contrast'],
    skoto: ['Pediatrics/VOTE classification standardizes drug-induced sleep endoscopy findings across velum, oropharynx, tongue base, and epiglottis'],
  },
  {
    id: 'q59',
    section: 'Persistent OSA & Adult Contrast',
    type: 'mcq',
    stem: 'A symptomatic adult with high pretest probability for OSA has a negative home sleep apnea test. Per the 2017 AASM guideline, what is the next step?',
    options: [
      { id: 'a', text: 'Repeat the home test on a second night' },
      { id: 'b', text: 'In-laboratory polysomnography' },
      { id: 'c', text: 'Treat empirically with autotitrating CPAP' },
      { id: 'd', text: 'No further testing; OSA is excluded' },
    ],
    correct: 'b',
    brief: 'A negative, inconclusive, or technically inadequate home test in a symptomatic adult leads to in-laboratory PSG, not a repeat home test.',
    detailed:
      'The AASM (Kapur 2017) supports home testing for uncomplicated adults with high pretest probability; home testing underestimates severity, so a negative or inconclusive result goes to in-lab PSG [LAM]. Questionnaires screen but do not diagnose, and split-night studies need at least 2 hours of diagnostic time and 3 hours of titration [LAM].\nPearl: A negative home test in a high-probability adult is a reason for a lab study.',
    concepts: ['adult-contrast'],
    skoto: ['Pediatrics/Adult polysomnography criteria define obstructive sleep apnea severity by apnea-hypopnea index thresholds of five, fifteen, and thirty'],
  },
  {
    id: 'q60',
    section: 'Persistent OSA & Adult Contrast',
    type: 'recall',
    stem: 'Per the 2017 AASM adult guideline, which comorbidities call for in-laboratory polysomnography rather than home sleep apnea testing?',
    answer:
      '• Significant cardiorespiratory disease (heart failure, COPD)\n• Potential respiratory muscle weakness from neuromuscular disease\n• Awake hypoventilation or suspected sleep-related hypoventilation\n• Chronic opioid use\n• History of stroke\n• Severe insomnia',
    brief: 'Cardiorespiratory disease, neuromuscular weakness, hypoventilation, chronic opioids, stroke, and severe insomnia go to the lab.',
    detailed:
      'Home testing in adults is limited to uncomplicated patients with high pretest probability; these comorbidities raise the likelihood of central apnea, hypoventilation, or a misleading home study, so in-laboratory PSG is used [LAM].\nPearl: The comorbidities that send an adult to the lab are the ones that make a child high-risk.',
    concepts: ['adult-contrast'],
  },

  // ════════════════ SYNTHESIS CASES ════════════════

  {
    id: 'q61',
    explanationImage: 'images/oksat/pediatric-osa/psg-admission-pathway.svg',
    explanationImageAlt: 'Pathway from snoring child to polysomnography, tonsillectomy and overnight admission under the 2019 AAO-HNS guideline, with AAP contrasts.',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: 'A 5-year-old girl with Down syndrome is seen for recurrent otitis media. Her parents deny snoring. Examination shows 2+ tonsils and macroglossia. What is the most appropriate step regarding sleep-disordered breathing?',
    options: [
      { id: 'a', text: 'None, because the parents deny snoring' },
      { id: 'b', text: 'Adenotonsillectomy at the time of tubes' },
      { id: 'c', text: 'Home pulse oximetry and PSG only if abnormal' },
      { id: 'd', text: 'Polysomnography now' },
    ],
    correct: 'd',
    brief: 'Children with Down syndrome need PSG by age 4 regardless of reported symptoms, and before any tonsillectomy.',
    detailed:
      'The AAP recommends PSG for all children with Down syndrome by age 4, because most parents of affected children report no sleep problem [CP3]. Down syndrome is also an indication for PSG before tonsillectomy [PM-30921525]. Negative oximetry would not exclude OSA [CP3].\nPearl: Overdue screening in Down syndrome is a sleep study, not a question.',
    concepts: ['case-down-syndrome'],
  },
  {
    id: 'q62',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient.) PSG shows an obstructive AHI of 14 with a nadir of 84%. Adenotonsillectomy is planned. Which plan fits?',
    options: [
      { id: 'a', text: 'Outpatient surgery, because she is older than 3' },
      { id: 'b', text: 'Overnight monitoring, and counsel that OSA often persists' },
      { id: 'c', text: 'CPAP first, because surgery rarely helps in Down syndrome' },
      { id: 'd', text: 'Add lingual tonsillectomy and UPPP to the same operation' },
    ],
    correct: 'b',
    brief: 'Severe OSA (AHI over 10) and Down syndrome both call for inpatient monitoring; persistent PSG abnormalities after T&A occur in up to 80%.',
    detailed:
      'An AHI of 14 meets the AAO-HNS severe threshold for overnight monitoring, and Down syndrome adds risk [PM-30921525, CP3]. Adenotonsillectomy is still first-line when the tonsils and adenoids are enlarged, but persistent PSG abnormalities are reported in up to 80% of children with Down syndrome [CP3]. Pediatric multilevel surgery is staged because of scarring risk [CP3].\nPearl: Operate, monitor, and book the postoperative PSG.',
    concepts: ['case-down-syndrome'],
  },
  {
    id: 'q63',
    explanationImage: 'images/oksat/pediatric-osa/persistent-osa-sites.svg',
    explanationImageAlt: 'Midsagittal child airway with eight numbered sites of persistent OSA after adenotonsillectomy and the site-directed procedure for each.',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient.) Three months after adenotonsillectomy she still snores and has witnessed pauses. The family asks to go straight to sleep endoscopy and tongue-base surgery. What comes first?',
    options: [
      { id: 'a', text: 'DISE, then site-directed surgery under the same anesthetic' },
      { id: 'b', text: 'Hypoglossal nerve stimulation evaluation' },
      { id: 'c', text: 'Repeat polysomnography' },
      { id: 'd', text: 'Lingual tonsillectomy without further testing' },
    ],
    correct: 'c',
    brief: 'Persistent symptoms after adenotonsillectomy need a repeat PSG to confirm and grade residual OSA before DISE or further surgery.',
    detailed:
      'PSG is indicated for persistent symptoms after adenotonsillectomy; it confirms residual OSA and sets the baseline for CPAP or DISE-directed surgery [CP3]. The 2019 guideline advises a low threshold for postoperative PSG in children at high risk of residual OSA [PM-30798778]. HGNS data in Down syndrome are from adolescents, so it is not the next step at age 5 [CP3].\nPearl: The naive answer is DISE; the right answer is a sleep study first.',
    concepts: ['case-down-syndrome', 'persistent-workup'],
  },
  {
    id: 'q64',
    explanationImage: 'images/oksat/pediatric-osa/psg-admission-pathway.svg',
    explanationImageAlt: 'Pathway from snoring child to polysomnography, tonsillectomy and overnight admission under the 2019 AAO-HNS guideline, with AAP contrasts.',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: 'A healthy 22-month-old has loud nightly snoring, witnessed apneas, and 3+ tonsils. The family wants surgery soon. Before tonsillectomy, which step does the 2019 guideline call for?',
    options: [
      { id: 'a', text: 'None; healthy children with large tonsils go straight to surgery' },
      { id: 'b', text: 'A trial of montelukast for 16 weeks' },
      { id: 'c', text: 'Polysomnography, because the child is under 2' },
      { id: 'd', text: 'Lateral neck radiograph to measure the adenoid' },
    ],
    correct: 'c',
    brief: 'The 2019 update recommends PSG before tonsillectomy in children under 2, even if otherwise healthy.',
    detailed:
      'The 2019 guideline added age under 2 to the list of children who should have PSG before tonsillectomy [PM-30921525]. CP3 cites the 2011 list, which did not include age [CP3].\nDiscrepancy: guideline year matters; the 2019 update is keyed.\nPearl: The naive answer is "healthy kid, big tonsils, operate"; under 2, get the study.',
    concepts: ['case-toddler', 'psg-indications'],
  },
  {
    id: 'q65',
    explanationImage: 'images/oksat/pediatric-osa/psg-admission-pathway.svg',
    explanationImageAlt: 'Pathway from snoring child to polysomnography, tonsillectomy and overnight admission under the 2019 AAO-HNS guideline, with AAP contrasts.',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient.) PSG shows an AHI of 6 with a nadir of 89%, now at age 23 months. Adenotonsillectomy is scheduled. What disposition is indicated?',
    options: [
      { id: 'a', text: 'Outpatient, because the OSA is only moderate' },
      { id: 'b', text: 'Outpatient if the nadir in recovery stays above 92%' },
      { id: 'c', text: 'ICU admission for planned overnight intubation' },
      { id: 'd', text: 'Overnight inpatient monitoring, because of age under 3' },
    ],
    correct: 'd',
    brief: 'Age under 3 alone warrants overnight inpatient monitoring, whatever the AHI.',
    detailed:
      'The guideline recommends overnight inpatient monitoring for children under 3 and for severe OSA [PM-30921525]. Age under 3 is also a risk factor for respiratory complications in CP3 [CP3].\nPearl: Under 3 stays the night, even with moderate OSA.',
    concepts: ['case-toddler', 'admission'],
  },
  {
    id: 'q66',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient.) Which discharge analgesic plan is appropriate?',
    options: [
      { id: 'a', text: 'Acetaminophen with codeine, weight-based' },
      { id: 'b', text: 'Acetaminophen and ibuprofen' },
      { id: 'c', text: 'Oral ketorolac for 3 days' },
      { id: 'd', text: 'No analgesia, to avoid respiratory depression' },
    ],
    correct: 'b',
    brief: 'Acetaminophen and ibuprofen; codeine is prohibited under 12 and ketorolac raises bleeding.',
    detailed:
      'Ibuprofen and acetaminophen are recommended; codeine must not be given to children under 12 after tonsillectomy [PM-30921525]. Ketorolac carries a hemorrhage rate of 4.4 to 18% [CP3].\nPearl: Ibuprofen plus acetaminophen is the default at every age.',
    concepts: ['case-toddler', 'analgesia'],
  },
  {
    id: 'q67',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: 'A 14-year-old boy with a BMI above the 99th percentile has OSA (AHI 18) and 2+ tonsils. What should he and his family be told about adenotonsillectomy?',
    options: [
      { id: 'a', text: 'It is first-line, but persistent OSA is likely; plan a postoperative PSG' },
      { id: 'b', text: 'It is not indicated until he loses weight to a BMI below 30' },
      { id: 'c', text: 'It reliably cures OSA, and weight loss usually follows' },
      { id: 'd', text: 'It is contraindicated after puberty; start CPAP instead' },
    ],
    correct: 'a',
    brief: 'Tonsillectomy is recommended for PSG-documented OSA, but obesity predicts persistent disease and weight often rises after surgery.',
    detailed:
      'The guideline recommends tonsillectomy for children with PSG-documented OSA and counseling that SDB may persist, particularly with obesity [PM-30921525]. Persistent OSA occurs in 33 to 76% of obese children, and weight often increases after surgery [CP3]. Diet, exercise, and in selected adolescents bariatric surgery address the obesity [CP3].\nPearl: Operate with honest expectations and a weight plan.',
    concepts: ['case-obese-teen', 'obesity'],
  },
  {
    id: 'q68',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient.) He is now 14. Which postoperative opioid statement is correct?',
    options: [
      { id: 'a', text: 'Codeine is acceptable because he is 12 or older' },
      { id: 'b', text: 'Codeine is acceptable if he is a normal CYP2D6 metabolizer' },
      { id: 'c', text: 'Codeine should be avoided because of his obesity and OSA' },
      { id: 'd', text: 'Codeine is preferred over ibuprofen because of bleeding risk' },
    ],
    correct: 'c',
    brief: 'The FDA warns against codeine in children 12 to 18 with obesity or OSA, so the age cutoff alone does not make it safe.',
    detailed:
      'In 2017 the FDA contraindicated codeine in children under 12 and added a warning against its use in children 12 to 18 with obesity or OSA [CP3]. Metabolizer status is not routinely known before surgery, and ibuprofen does not raise bleeding risk [CP3].\nPearl: The naive answer is "he is over 12"; obesity and OSA keep codeine off the list.',
    concepts: ['case-obese-teen', 'analgesia'],
  },
  {
    id: 'q69',
    explanationImage: 'images/oksat/pediatric-osa/persistent-osa-sites.svg',
    explanationImageAlt: 'Midsagittal child airway with eight numbered sites of persistent OSA after adenotonsillectomy and the site-directed procedure for each.',
    section: 'Synthesis Cases',
    type: 'mcq',
    stem: '(Same patient.) Three months after adenotonsillectomy, PSG shows an AHI of 11. He has not lost weight. What is the most appropriate next treatment?',
    options: [
      { id: 'a', text: 'Revision tonsillectomy for presumed tonsil regrowth' },
      { id: 'b', text: 'Uvulopalatopharyngoplasty' },
      { id: 'c', text: 'Nightly supplemental oxygen' },
      { id: 'd', text: 'CPAP with a structured weight-management plan' },
    ],
    correct: 'd',
    brief: 'Persistent OSA in an obese adolescent is treated with CPAP and weight management, with DISE-directed surgery or bariatric surgery for selected cases.',
    detailed:
      'CPAP or BiPAP is used for persistent OSA after adenotonsillectomy (efficacy 86 to 100%, adherence 60 to 80%) [CP3]. Weight loss is difficult in children, and bariatric surgery is increasingly performed in adolescents with morbid obesity to improve OSA and metabolic syndrome [CP3]. Oxygen alone risks hypoventilation, and site-directed surgery waits for DISE [CP3].\nPearl: After a failed T&A in an obese teen, PAP first and the weight plan alongside.',
    concepts: ['case-obese-teen'],
  },
];

window.__MCQ_MODULE = { meta, DOMAINS, CONCEPTS, ITEMS };
const __mod = { meta, DOMAINS, CONCEPTS, ITEMS };
window.__MCQ_MODULE = __mod;
(window.OKSAT_MODULES = window.OKSAT_MODULES || {})['pediatric-osa'] = __mod;
})();
