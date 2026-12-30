/* =============================================================
   js/quiz/terms.js — the Interactive learning term lexicon.

   One shared map from an abbreviation, exactly as written in a guide,
   to its full name. js/quiz/learn.js marks every occurrence in guide
   text (and in module questions shown inside a guide) so a tap, hover
   or focus shows the expansion; tools/check-data.mjs runs the same
   scanner over every guide string and fails on an acronym-shaped token
   that is neither a TERM nor PLAIN. Rules: docs/authoring-quiz-guide.md
   (Terms).

   TERMS  key = the surface form (case-sensitive), value = plain text:
          the full name first, then any other names after a semicolon.
          A plural with a lowercase s (NSAIDs, ILC2s) finds its singular.
   PLAIN  general medical knowledge (NSAID, PFT, RCT, COPD, CRP), forms
          that are not abbreviations (roman numerals, IL-n, units), and
          forms whose meaning depends on context (T2): recognized, never
          marked. TERMS is for what a non-otolaryngologist may not know.

   Draft content: the owner verifies expansions as for any guide text.
   ============================================================= */
(function () {
    'use strict';

    const TERMS = {
        /* ---- sources, societies, scales of evidence ---- */
        'ARIA': 'Allergic Rhinitis and its Impact on Asthma (guideline)',
        'CTA': 'Clinical and Translational Allergy (journal)',
        'EPOS': 'European Position Paper on Rhinosinusitis and Nasal Polyps',
        'EUFOREA': 'European Forum for Research and Education in Allergy and Airway Diseases',
        'ICAR': 'International Consensus statement on Allergy and Rhinology',
        'ICAR-AR': 'International Consensus statement on Allergy and Rhinology: Allergic Rhinitis',
        'HRCT': 'high-resolution computed tomography',
        'UW': 'University of Washington (Department of Radiology temporal bone CT module)',
        'KJ': 'KJ Lee, Essential Otolaryngology (board review textbook)',
        'LIO': 'Laryngoscope Investigative Otolaryngology (journal)',
        'LoE': 'level of evidence',
        'RAND': 'RAND Corporation (RAND/UCLA appropriateness method)',
        'UCLA': 'University of California, Los Angeles (RAND/UCLA appropriateness method)',

        /* ---- statistics and study design ---- */
        'MCID': 'minimal clinically important difference',
        'PROM': 'patient-reported outcome measure',
        'SMD': 'standardized mean difference',

        /* ---- disease names ---- */
        'ABRS': 'acute bacterial rhinosinusitis',
        'AECRS': 'acute exacerbation of chronic rhinosinusitis',
        'AERD': 'aspirin-exacerbated respiratory disease; N-ERD, Samter’s triad',
        'AFRS': 'allergic fungal rhinosinusitis',
        'AR': 'allergic rhinitis',
        'ARS': 'acute rhinosinusitis',
        'CCAD': 'central compartment atopic disease',
        'CRS': 'chronic rhinosinusitis',
        'CRSsNP': 'chronic rhinosinusitis without nasal polyps',
        'CRSwNP': 'chronic rhinosinusitis with nasal polyps',
        'eCRS': 'eosinophilic chronic rhinosinusitis (≥10 eosinophils/hpf)',
        'ETD': 'eustachian tube dysfunction',
        'LAR': 'local allergic rhinitis (entopy)',
        'N-ERD': 'NSAID-exacerbated respiratory disease; AERD',
        'NAR': 'non-allergic rhinitis',
        'NARES': 'non-allergic rhinitis with eosinophilia syndrome',
        'PCD': 'primary ciliary dyskinesia; Kartagener syndrome with situs inversus',
        'RARS': 'recurrent acute rhinosinusitis',

        /* ---- clinical, tests and scores ---- */
        'ACQ-6': 'Asthma Control Questionnaire, 6-item',
        'ACT': 'Asthma Control Test',
        'BAT': 'basophil activation test',
        'CRD': 'component-resolved diagnostics',
        'FeNO': 'fractional exhaled nitric oxide',
        'HDM': 'house dust mite',
        'HSA': 'human serum albumin',
        'LMS': 'Lund–Mackay score (CT)',
        'MQT': 'modified quantitative testing (skin testing)',
        'NCS': 'nasal congestion score',
        'nNO': 'nasal nitric oxide',
        'NPS': 'nasal polyp score',
        'RQLQ': 'Rhinoconjunctivitis Quality of Life Questionnaire',
        'sIgE': 'allergen-specific IgE',
        'sIgG4': 'allergen-specific IgG4',
        'SNOT': 'Sino-Nasal Outcome Test',
        'SNOT-22': 'Sino-Nasal Outcome Test, 22-item (0–110, higher is worse)',
        'SPT': 'skin prick test',
        'TNSS': 'total nasal symptom score',
        'UPSIT': 'University of Pennsylvania Smell Identification Test',

        /* ---- treatment and procedures ---- */
        'AIT': 'allergen immunotherapy (SCIT or SLIT)',
        'AMT': 'appropriate medical therapy',
        'ATAD': 'aspirin therapy after desensitization',
        'BNO1016': 'standardized five-herb extract (Sinupret)',
        'EMLP': 'endoscopic modified Lothrop procedure; Draf III',
        'ESS': 'endoscopic sinus surgery',
        'FESS': 'functional endoscopic sinus surgery',
        'ILIT': 'intralymphatic immunotherapy',
        'INAH': 'intranasal antihistamine',
        'INCS': 'intranasal corticosteroid',
        'LTRA': 'leukotriene receptor antagonist',
        'SCIT': 'subcutaneous immunotherapy',
        'SLIT': 'sublingual immunotherapy',
        'TCM': 'traditional Chinese medicine',

        /* ---- trials ---- */
        'EVEREST': 'head-to-head trial: dupilumab vs omalizumab in CRSwNP with asthma',
        'NAVIGATOR': 'phase 3 trial: tezepelumab in severe asthma',
        'OSTRO': 'phase 3 trial: benralizumab in CRSwNP',
        'POLYP': 'phase 3 trials (POLYP 1 and 2): omalizumab in CRSwNP',
        'SINUS': 'SINUS-24 and SINUS-52, the phase 3 trials of dupilumab in CRSwNP',
        'SINUS-24': 'phase 3 trial: dupilumab in CRSwNP, 24 weeks',
        'SINUS-52': 'phase 3 trial: dupilumab in CRSwNP, 52 weeks',
        'SYNAPSE': 'phase 3 trial: mepolizumab in CRSwNP',
        'WAYPOINT': 'phase 3 trial: tezepelumab in CRSwNP',

        /* ---- anatomy and nerves ---- */
        'AICA': 'anterior inferior cerebellar artery',
        'BCNC': 'bony cochlear nerve canal',
        'CPA': 'cerebellopontine angle',
        'EAC': 'external auditory canal',
        'GSPN': 'greater (superficial) petrosal nerve',
        'IAC': 'internal auditory canal',
        'IP-III': 'incomplete partition type III; X-linked incomplete partition',
        'IVN': 'inferior vestibular nerve',
        'MCF': 'middle cranial fossa',
        'OMC': 'ostiomeatal complex',
        'PGY': 'postgraduate year',
        'PNN': 'posterior nasal nerve',
        'SVN': 'superior vestibular nerve',

        /* ---- IAC imaging, approaches, clinical correlations ---- */
        'AAO-HNS': 'American Academy of Otolaryngology–Head and Neck Surgery',
        'ABI': 'auditory brainstem implant',
        'ANSD': 'auditory neuropathy spectrum disorder',
        'CISS': 'constructive interference in steady state (heavily T2-weighted 3D MRI sequence)',
        'CND': 'cochlear nerve deficiency',
        'DRIVE': 'driven equilibrium radiofrequency reset pulse (heavily T2-weighted 3D MRI sequence)',
        'DWI': 'diffusion-weighted imaging',
        'ENoG': 'electroneuronography',
        'FIESTA': 'fast imaging employing steady-state acquisition (heavily T2-weighted 3D MRI sequence)',
        'HB': 'House–Brackmann (facial nerve grading scale)',
        'MF': 'middle fossa (approach)',
        'NF2': 'neurofibromatosis type 2',
        'PF': 'posterior fossa (retrosigmoid approach)',
        'POU3F4': 'POU domain class 3 transcription factor 4',
        'PTA': 'pure-tone average',
        'SNHL': 'sensorineural hearing loss',
        'TL': 'translabyrinthine (approach)',
        'VEMP': 'vestibular evoked myogenic potential',
        'vHIT': 'video head impulse test',

        /* ---- cells ---- */
        'ADCC': 'antibody-dependent cell-mediated cytotoxicity',
        'ILC': 'innate lymphoid cell',
        'ILC1': 'group 1 innate lymphoid cell',
        'ILC2': 'group 2 innate lymphoid cell (type 2: IL-5, IL-13)',
        'ILC3': 'group 3 innate lymphoid cell',
        'Th0': 'naive (uncommitted) CD4 helper T cell',
        'Tr1': 'type 1 regulatory T cell (IL-10-producing)',

        /* ---- receptors, ligands, cytokines ---- */
        'B7-1': 'CD80; costimulatory ligand on the APC for CD28',
        'B7-2': 'CD86; costimulatory ligand on the APC for CD28',
        'CCL5': 'RANTES; chemokine for eosinophils and T cells',
        '5Rα': 'IL-5Rα; IL-5 receptor α chain (benralizumab target)',
        'CD16': 'FcγRIIIa; NK-cell receptor that benralizumab engages for ADCC',
        'CD23': 'FcεRII; low-affinity IgE receptor',
        'CD28': 'T-cell costimulatory receptor for CD80/CD86',
        'CD40': 'B-cell receptor for CD40L; class switching',
        'CD40L': 'CD154; T-cell ligand for CD40 on B cells',
        'CD80': 'B7-1; costimulatory ligand on the APC for CD28',
        'CD86': 'B7-2; costimulatory ligand on the APC for CD28',
        'CD124': 'IL-4Rα; shared chain of the type I and II IL-4 receptors',
        'CD125': 'IL-5Rα; benralizumab target',
        'CD132': 'γc; common gamma chain (IL-2Rγ)',
        'CD154': 'CD40L; T-cell ligand for CD40',
        'CD213a1': 'IL-13Rα1; type II IL-4/IL-13 receptor chain',
        'EP2': 'prostaglandin E2 receptor 2',
        'FcεRI': 'high-affinity IgE receptor (αβγ₂); no CD number',
        'FcεRII': 'CD23; low-affinity IgE receptor',
        'FcεRIII': 'a third IgE receptor as listed by ICAR; standard immunology names only FcεRI and FcεRII',
        'FcγRIIIa': 'CD16; NK-cell receptor that benralizumab engages for ADCC',
        'GITRL': 'glucocorticoid-induced TNF receptor ligand',
        'HMGB1': 'high-mobility group box 1 (alarmin)',
        'IL-2Rγ': 'CD132; common gamma chain (γc)',
        'IL-4Rα': 'CD124; shared chain of the type I and II IL-4 receptors (dupilumab target)',
        'IL-5Rα': 'CD125; IL-5 receptor α chain (benralizumab target)',
        'IL-13Rα1': 'CD213a1; type II IL-4/IL-13 receptor chain',
        'IL1RL1': 'ST2; the IL-33 receptor',
        'ITAM': 'immunoreceptor tyrosine-based activation motif',
        'LSR': 'lipolysis-stimulated lipoprotein receptor; angulin-1 (tricellular tight junction)',
        'PR-10': 'pathogenesis-related protein family 10 (birch Bet v 1 homologs)',
        'SP': 'substance P',
        'ST2': 'IL1RL1; the IL-33 receptor',
        'TL1A': 'TNF-like ligand 1A',
        'TRP': 'transient receptor potential (ion channel)',
        'TRPA1': 'transient receptor potential ankyrin 1',
        'TRPV1': 'transient receptor potential vanilloid 1 (capsaicin receptor)',
        'TSLP': 'thymic stromal lymphopoietin (epithelial alarmin)',
        'VIP': 'vasoactive intestinal peptide',

        /* ---- signalling and transcription ---- */
        'AP-1': 'activator protein 1 (transcription factor)',
        'EGR-2': 'early growth response 2 (transcription factor)',
        'GATA-3': 'GATA-binding protein 3; Th2 master transcription factor',
        'NFAT': 'nuclear factor of activated T cells',
        'STAT4': 'signal transducer and activator of transcription 4 (Th1)',
        'STAT5': 'signal transducer and activator of transcription 5',
        'STAT6': 'signal transducer and activator of transcription 6 (IL-4/IL-13 → Th2)',
        'ZO-1': 'zonula occludens-1 (tight-junction protein)',

        /* ---- eicosanoids ---- */
        '5-LO': '5-lipoxygenase (ALOX5); zileuton target',
        '15-HETE': '15-hydroxyeicosatetraenoic acid',
        '15-LOX-1': '15-lipoxygenase-1',
        '15-oxo-ETE': '15-oxo-eicosatetraenoic acid',
        'ALOX5': '5-lipoxygenase gene',
        'CysLT': 'cysteinyl leukotriene (LTC4, LTD4, LTE4)',
        'CysLT1': 'cysteinyl leukotriene receptor 1 (montelukast target)',
        'LTC4': 'leukotriene C4',
        'LTD4': 'leukotriene D4',
        'LTE4': 'leukotriene E4 (urinary marker in AERD)',
        'PGD2': 'prostaglandin D2',
        'PGE2': 'prostaglandin E2',
        'PGF2': 'prostaglandin F2',

        /* ---- molecules and genes ---- */
        'ECP': 'eosinophil cationic protein',
        'FCER1A': 'gene for the FcεRI α chain',
        'MS4A2': 'gene for the FcεRI β chain',

        /* ---- journal club: auditory neuroscience ---- */
        'SPL': 'sound pressure level',
        'A1': 'primary auditory cortex',
        'AAF': 'anterior auditory field',
        'ROC': 'receiver operating characteristic',
        'AUC': 'area under the curve',
        'GCaMP': 'genetically encoded calcium indicator (green fluorescent protein, calmodulin, M13 peptide)',
        'GCaMP6': 'GCaMP, generation 6 (genetically encoded calcium indicator)',
        'CaMKIIα': 'calcium/calmodulin-dependent protein kinase II alpha',
        'DeepLabCut': 'DeepLabCut (markerless pose-estimation software)',
        'ES': 'excited by spontaneous whisking, suppressed by sound-triggered whisking',
        'EE': 'excited by spontaneous whisking, excited by sound-triggered whisking',
        'SS': 'suppressed by spontaneous whisking, suppressed by sound-triggered whisking',
        'SE': 'suppressed by spontaneous whisking, excited by sound-triggered whisking',
        'C57BL': 'C57 black (inbred laboratory mouse strain)',

        /* ---- cholesteatoma and chronic ear ---- */
        'ABG': 'air-bone gap',
        'AOM': 'acute otitis media',
        'BCD': 'bone conduction device',
        'CHL': 'conductive hearing loss',
        'COM': 'chronic otitis media',
        'CSOM': 'chronic suppurative otitis media',
        'CWD': 'canal wall down (mastoidectomy)',
        'CWR': 'canal wall reconstruction (Gantz)',
        'CWU': 'canal wall up (mastoidectomy)',
        'EPI': 'echo-planar imaging',
        'ET': 'Eustachian tube',
        'HASTE': 'half-Fourier acquisition single-shot turbo spin-echo (non-EPI DWI MRI sequence)',
        'ICW': 'intact canal wall (mastoidectomy)',
        'LSCC': 'lateral semicircular canal',
        'LST': 'lateral sinus thrombosis (sigmoid sinus thrombophlebitis)',
        'MIB-1': 'mindbomb E3 ubiquitin protein ligase 1 (Ki-67 proliferation marker)',
        'MMP': 'matrix metalloproteinase',
        'MRV': 'magnetic resonance venography',
        'OCR': 'ossicular chain reconstruction',
        'OM': 'otitis media',
        'PORP': 'partial ossicular replacement prosthesis',
        'RP': 'retraction pocket',
        'SCM': 'sternocleidomastoid',
        'TM': 'tympanic membrane',
        'TORP': 'total ossicular replacement prosthesis',

        /* ---- pediatric OSA guide ---- */
        'AHI': 'apnea-hypopnea index (events per hour of sleep)',
        'PSG': 'polysomnography; overnight sleep study',
        'SDB': 'sleep-disordered breathing',
        'UARS': 'upper airway resistance syndrome',
        'DISE': 'drug-induced sleep endoscopy',
        'CPAP': 'continuous positive airway pressure',
        'BiPAP': 'bilevel positive airway pressure',
        'RDI': 'respiratory disturbance index',
        'RFA': 'radiofrequency ablation',
        'VOTE': 'velum, oropharynx, tongue base, epiglottis (DISE scoring system)',
        'PSQ': 'Pediatric Sleep Questionnaire',
        'NEPSY': 'Developmental Neuropsychological Assessment',
        'CHAT': 'Childhood Adenotonsillectomy Trial (NEJM 2013)',
        'PATS': 'Pediatric Adenotonsillectomy Trial for Snoring',
        'AAP': 'American Academy of Pediatrics',
        'ATS': 'American Thoracic Society',
        'AASM': 'American Academy of Sleep Medicine',
        'CPG': 'clinical practice guideline',
        'CP3': 'Cummings Pediatric Otolaryngology (2021), Ch. 3',
        'MK': 'Miller and Kim, OHSU pediatric otolaryngology teaching notes',
        'LAM': 'Dr. Lam, diagnosis of sleep apnea teaching notes',
        'OHSU': 'Oregon Health & Science University',
        /* ---- foreign body and caustic guide ---- */
        'AHA': 'American Heart Association',
        'ACR': 'American College of Radiology',
        'ESGE': 'European Society of Gastrointestinal Endoscopy',
        'ESPGHAN': 'European Society for Paediatric Gastroenterology Hepatology and Nutrition',
        'NCPC': 'National Capital Poison Center (button battery guideline)',
        /* ---- salivary tumors guide ---- */
        'PA': 'pleomorphic adenoma; benign mixed tumor',
        'MEC': 'mucoepidermoid carcinoma',
        'ACC': 'adenoid cystic carcinoma',
        'SDC': 'salivary duct carcinoma',
        'CexPA': 'carcinoma ex pleomorphic adenoma',
        'SCC': 'squamous cell carcinoma',
        'NOS': 'not otherwise specified',
        'MALT': 'mucosa-associated lymphoid tissue (lymphoma)',
        'FNA': 'fine-needle aspiration',
        'SUMP': 'salivary gland neoplasm of uncertain malignant potential (Milan cytology category)',
        'HER2': 'human epidermal growth factor receptor 2',
        'NTRK': 'neurotrophic tyrosine receptor kinase gene family (fusion target)',
        'ENE': 'extranodal extension',
        'cN0': 'clinically node-negative neck',
        'cN': 'clinical nodal category',

        /* ---- congenital hearing loss guide ---- */
        'CMV': 'cytomegalovirus',
        'cCMV': 'congenital cytomegalovirus infection',
        'EVA': 'enlarged vestibular aqueduct',
        'OAE': 'otoacoustic emission',
        'TEOAE': 'transient evoked otoacoustic emission',
        'ABR': 'auditory brainstem response',
        'AABR': 'automated auditory brainstem response (screening)',
        'ASSR': 'auditory steady-state response',
        'VRA': 'visual reinforcement audiometry (about 6 months to 2 years)',
        'NICU': 'neonatal intensive care unit',
        'ECMO': 'extracorporeal membrane oxygenation',
        'TORCH': 'toxoplasmosis, other, rubella, cytomegalovirus, herpes simplex (congenital infections)',
        'JCIH': 'Joint Committee on Infant Hearing',
        'AAA': 'American Academy of Audiology',
        'JLN': 'Jervell and Lange-Nielsen syndrome',
        'BOR': 'branchio-oto-renal syndrome',
        'CHARGE': 'coloboma, heart defects, choanal atresia, retarded growth and development, genital and ear anomalies (CHD7)',
        'ERG': 'electroretinography',
        'IP-I': 'incomplete partition type I (cystic cochleovestibular malformation)',
        'IP-II': 'incomplete partition type II; Mondini dysplasia',
        'AAV': 'adeno-associated virus (gene therapy vector)',
        'PCV13': '13-valent pneumococcal conjugate vaccine',
        'PCV15': '15-valent pneumococcal conjugate vaccine',
        'PCV20': '20-valent pneumococcal conjugate vaccine',
        'PPSV23': '23-valent pneumococcal polysaccharide vaccine',
        'SRT': 'speech reception threshold',
        'M0': 'no mutant SLC26A4 allele found (EVA genotype)',
        'AJCC': 'American Joint Committee on Cancer (staging manual)',
        'ASCO': 'American Society of Clinical Oncology',
        'WHO': 'World Health Organization (tumor classification)',

        /* ---- brow lift guide ---- */
        'MRD1': 'margin reflex distance 1 (corneal light reflex to upper lid margin)',
        'PDS': 'polydioxanone suture (absorbable monofilament)',

        /* ---- operative guides ---- */
        'EEA': 'endoscopic endonasal approach',
        'ESMO': 'European Society for Medical Oncology',
        'NCCN': 'National Comprehensive Cancer Network',
        'NOSE': 'Nasal Obstruction Symptom Evaluation; patient score from 0 to 100, higher is worse',
        'OHSU': 'Oregon Health & Science University',
        'SIADH': 'syndrome of inappropriate antidiuretic hormone (water is retained and sodium falls)',
        'SMAS': 'superficial musculoaponeurotic system',
        'SSO': 'Society of Surgical Oncology',
        'V1': 'ophthalmic division of the trigeminal nerve',
        'V2': 'maxillary division of the trigeminal nerve',
    };

    const PLAIN = new Set([
        'ACE', 'AIDS', 'ALP', 'AO', 'BodyParts3D', 'ANCA', 'APC', 'BPH', 'c-ANCA', 'CD', 'CF', 'CFTR', 'cGMP', 'CGRP', 'CI', 'CNS',
        'COPD', 'COVID-19', 'COX-1', 'COX-2', 'CPK', 'CRP', 'CSF', 'CT', 'DAMP', 'DC', 'DNA', 'EGPA', 'EM',
        'ENT', 'EoE', 'ESR', 'FDA', 'CDC', 'FEV1', 'FOXP3', 'GERD', 'GI', 'GM-CSF', 'GPA', 'GRADE', 'H1', 'H2',
        'HIV', 'HPA', 'hpf', 'HTN', 'ICS', 'ID', 'IFN-γ', 'IgA', 'IgE', 'IgG', 'IgG4', 'IgM', 'IV', 'LFT',
        'M2', 'MHC', 'MI', 'mL', 'mmHg', 'MRI', 'NEJM', 'NF-κB', 'NGF', 'NK', 'nL', 'NO', 'NPV', 'NSAID', 'OCS', 'OH',
        'OSA', 'OTC', 'P450', 'PAF', 'PCR', 'PDE5', 'PEF', 'PFT', 'PKG', 'PM2', 'PND', 'PPI', 'PPV', 'PR3',
        'QOL', 'RCT', 'RF', 'RR', 'SABA', 'SES', 'sGC', 'SSRI', 't-PA', 'T1', 'T2', 'TCA', 'TGF-β', 'Th1',
        'Th17', 'Th2', 'Treg', 'UK', 'URI', 'URTI', 'US', 'VAS',
        'C2', 'C3', 'CN', 'dB', 'TMJ', 'V3',
        /* journal club: units, citation tokens, general statistics */
        'kHz', 'DOI', 'CC', 'BY', 'SD', 'JNEUROSCI', 'ANOVA',
        /* IAC guide: units, modalities, author initials */
        '3D', 'EMG', 'RK',
        /* cholesteatoma guide: proliferation marker & general clinical terms */
        'EAONO', 'GA', 'ICP', 'JOS', 'Ki-67', 'LP', 'Quiz',
        /* pediatric OSA guide: gases, units, general clinical terms */
        'EtCO₂', 'SpO₂', 'CO₂', 'H₂O', 'REM', 'PMID', 'CYP2D6', 'C1', 'dL', 'PEEP', 'OR', 'ADH',
        /* salivary tumors guide: imaging, gene symbols, receptors, T categories */
        'PET', 'FDG', 'CRTC1', 'MAML2', 'MECT1', 'MYB', 'NFIB', 'ETV6', 'NTRK3', 'ER', 'PR', 'T3', 'T4', 'T4a', 'T4b', 'T1a', 'T1b', 'M1', 'M3', 'PLAG1', 'HMGA2',
        /* congenital hearing loss guide: gene symbols, loci, variants, general labs */
        'OTOF', 'GJB2', 'SLC26A4', 'TCOF1', 'PAX3', 'MITF', 'CHD7', 'COL11A2', 'COL11A1', 'COL2A1', 'COL4A5', 'COL4A3', 'DFNB9', 'DFNB1', 'DFNA6', 'DFN3', 'WFS1', 'SIX1', 'MYO7A', 'KCNQ1', 'KCNE1', 'EYA1', 'MT', 'RNR1', '1555A', '35delG', 'QT', 'ECG', 'CBC', 'CMP', 'HL',
        /* brow lift guide: database name */
        'PubMed',
        /* foreign body and caustic guide: general terms */
        'CPR', 'pH',
        /* sphenopalatine ligation guide: author names */
        'McClurg', 'McDermott',
        /* skull base guide: packing brand names, words of a memory aid */
        'NasoPore', 'PosiSep', 'TOM', 'CAT',
    ]);
    /* Roman numerals (Draf IIa, type III), interleukins and their chains by number, figure panels (1A, S4). */
    const PLAIN_RE = /^(?:(?:I{1,3}|IV|VI{0,3}|IX|XI{0,3})[ab]?|IL-\d+[A-F]?|[DE]4|S?\d[A-J]?)$/;

    /* A word with internal hyphens; split on them for the longest match. */
    const WORD = /[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/gu;
    /* Acronym-shaped: two capitals, a capital and a digit, or lowercase into a capital (eCRS, sIgE). */
    const SHAPED = /[A-Z].*[A-Z\d]|^[a-z]+[A-Z]|\d.*[A-Z]/;

    function lookup(s) {
        if (Object.prototype.hasOwnProperty.call(TERMS, s)) return { key: s };
        if (PLAIN.has(s) || PLAIN_RE.test(s)) return { plain: true };
        if (/[^s]s$/.test(s)) {
            const one = s.slice(0, -1);
            if (Object.prototype.hasOwnProperty.call(TERMS, one)) return { key: one };
            if (PLAIN.has(one)) return { plain: true };
        }
        return null;
    }

    /* scan(text) → [{ i, j, key }] for marked terms, and unknown → [token] of
       acronym-shaped parts that match nothing. Longest hyphen-joined run wins:
       anti-IL-5Rα → IL-5Rα; IgE-mediated → IgE. */
    function scan(text) {
        const s = String(text == null ? '' : text);
        const hits = [], unknown = [];
        let m;
        WORD.lastIndex = 0;
        while ((m = WORD.exec(s))) {
            const parts = m[0].split('-');
            const at = [];
            let pos = m.index;
            parts.forEach((p) => { at.push(pos); pos += p.length + 1; });
            let a = 0;
            while (a < parts.length) {
                let found = null, b;
                for (b = parts.length; b > a; b--) {
                    found = lookup(parts.slice(a, b).join('-'));
                    if (found) break;
                }
                if (found) {
                    if (found.key) hits.push({ i: at[a], j: at[b - 1] + parts[b - 1].length, key: found.key });
                    a = b;
                } else {
                    if (SHAPED.test(parts[a])) unknown.push(parts[a]);
                    a++;
                }
            }
        }
        return { hits, unknown };
    }

    window.QuizTerms = {
        get: (k) => (Object.prototype.hasOwnProperty.call(TERMS, k) ? TERMS[k] : null),
        scan: scan,
        keys: () => Object.keys(TERMS),
    };
})();
