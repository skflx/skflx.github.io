(function () {
/* =================================================================
   Lip Reconstruction
   Quiz · Facial Plastics & Recon Module
   ================================================================= */
/* Checked item by item against the sources below on 2026-12-28. Verdicts, page
   numbers and source disagreements: plans/quiz/2026-12-28-lip-reconstruction-audit.md.
   Figures are original schematics drawn for this module.

   Draft: the owner verifies. */

const IMG = 'images/quiz/lip-reconstruction/';
const ABS = ' (abstract read, not the full paper)';

const meta = {
    title: 'Lip\nReconstruction',
    subtitle:
        'Lip anatomy, cancer and nodal drainage, then repair by size and site: direct closure and small flaps, cross-lip and rotation flaps, and total loss, ending in cases.',
    kicker: 'Facial Plastics & Recon Module',
    id: 'lip-reconstruction',
    sources: [
        // full text read
        'Renner GJ. Reconstruction of the lips. In: Baker SR, ed. Local Flaps in Facial Reconstruction, 3rd ed. Elsevier, 2014, Ch. 19 [Baker ch. 19]',
        'Luce EA. Upper lip reconstruction. Plast Reconstr Surg 2017;140:999–1007. doi:10.1097/PRS.0000000000003400 [Luce 2017]',
        'Ebrahimi A, Kalantar Motamedi MH, Ebrahimi A, et al. Lip reconstruction after tumor ablation. World J Plast Surg 2016;5:15–25. PMID 27308236 [Ebrahimi 2016]',
        'Liu Y, Yang M, Fan Y, Du W. Sentinel lymph node biopsy in cT1-2N0 lip squamous cell carcinoma: site-specific diagnostic accuracy, anatomic mapping, and survival impact. BMC Oral Health 2026;26(1). doi:10.1186/s12903-026-07803-y [Liu 2026]',
        'Milla GL, Dos Santos HCS, de Sousa MC, et al. Anatomical distribution of the superior and inferior labial arteries: a cadaveric, systematic review, and meta-analysis study. Aesthetic Plast Surg 2026;50:6446–6456. doi:10.1007/s00266-026-06037-1 [Milla 2026]',
        'Vastardis H, Spyropoulos MN, Burdi AR. Re-visiting the embryogenesis of the human lower lip: an overlooked paradigm. Front Physiol 2012;3:333. doi:10.3389/fphys.2012.00333 [Vastardis 2012]',
        'Cummings Review of Otolaryngology (2017), Ch. 3 and Ch. 5, lip sections read [CR3, CR5]',
        'KJ Lee, Essential Otolaryngology 11e, Ch. 47, facial development section read [KJ]',
        // abstract only
        'Cotofana S, Pretterklieber B, Lucius R, et al. Distribution pattern of the superior and inferior labial arteries: impact for safe upper and lower lip augmentation procedures. Plast Reconstr Surg 2017;139:1075–1082. doi:10.1097/PRS.0000000000003244' + ABS + ' [Cotofana 2017]',
        'Mohanty SR, Panigrahi M, Upadhyaya J. Descriptive study on vascular anatomy of the upper lip. Aesthetic Plast Surg 2022;46:2248–2257. doi:10.1007/s00266-022-02772-3' + ABS + ' [Mohanty 2022]',
        'Han AY, Kuan EC, Mallen-St Clair J, et al. Epidemiology of squamous cell carcinoma of the lip in the United States: a population-based cohort analysis. JAMA Otolaryngol Head Neck Surg 2016;142:1216–1223. doi:10.1001/jamaoto.2016.3455' + ABS + ' [Han 2016]',
        'Dawn A, Lawrence N. Significant differences in nonmelanoma skin cancers of the upper and lower lip. Dermatol Surg 2013;39:1252–1257. doi:10.1111/dsu.12227' + ABS + ' [Dawn 2013]',
        'Jin S, Zhang S, Jiao X. Applied anatomy of lymph drainage of lower lip mucosa (in Chinese). Hua Xi Yi Ke Da Xue Xue Bao 1991;22:300–302. PMID 1748415' + ABS + ' [Jin 1991]',
        'Kriet JD, Cupp CL, Sherris DA, Murakami CS. The extended Abbé flap. Laryngoscope 1995;105:988–992. doi:10.1288/00005537-199509000-00020' + ABS + ' [Kriet 1995]',
        'McGregor IA. Reconstruction of the lower lip. Br J Plast Surg 1983;36:40–47. doi:10.1016/0007-1226(83)90008-5' + ABS + ' [McGregor 1983]',
        'Godek CP, Weinzweig J, Bartlett SP. Lip reconstruction following Mohs\' surgery: the role for composite resection and primary closure. Plast Reconstr Surg 2000;106:798–804. doi:10.1097/00006534-200009040-00007' + ABS + ' [Godek 2000]',
        'Jeng SF, Kuo YR, Wei FC, Su CY, Chien CY. Total lower lip reconstruction with a composite radial forearm-palmaris longus tendon flap: a clinical series. Plast Reconstr Surg 2004;113:19–23. doi:10.1097/01.PRS.0000090722.16689.9A' + ABS + ' [Jeng 2004]',
        'Sadove RC, Luce EA, McGrath PC. Reconstruction of the lower lip and chin with the composite radial forearm-palmaris longus free flap. Plast Reconstr Surg 1991;88:209–214. doi:10.1097/00006534-199108000-00005' + ABS + ' [Sadove 1991]',
        'Yammine K. Clinical prevalence of palmaris longus agenesis: a systematic review and meta-analysis. Clin Anat 2013;26:709–718. doi:10.1002/ca.22289' + ABS + ' [Yammine 2013]',
        'Pękala PA, Henry BM, Pękala JR, et al. Congenital absence of the palmaris longus muscle: a meta-analysis comparing cadaveric and functional studies. J Plast Reconstr Aesthet Surg 2017;70:1715–1724. doi:10.1016/j.bjps.2017.08.002' + ABS + ' [Pękala 2017]',
    ],
};

const DOMAINS = {
    anatomy:       { label: 'Anatomy',                 color: '#7A5A3A', hex: 'rgba(122,90,58,0.13)' },
    oncology:      { label: 'Oncology & Epidemiology', color: '#9A4B2E', hex: 'rgba(154,75,46,0.14)' },
    principles:    { label: 'Reconstructive Principles', color: '#2C5454', hex: 'rgba(44,84,84,0.14)' },
    'small-defects': { label: 'Small/Medium Defects',  color: '#4E6B4A', hex: 'rgba(78,107,74,0.14)' },
    'large-defects': { label: 'Large Defects',         color: '#6E4A6B', hex: 'rgba(110,74,107,0.14)' },
    subtotal:      { label: 'Subtotal/Total Recon',    color: '#C06A4A', hex: 'rgba(192,106,74,0.14)' },
    cases:         { label: 'Cases',                   color: '#8B4513', hex: 'rgba(139,69,19,0.14)' },
};

const CONCEPTS = {

    // anatomy
    'labial-artery':          { label: 'Labial Artery Anatomy',        domain: 'anatomy' },
    'lip-subunits':           { label: 'Lip Aesthetic Subunits',       domain: 'anatomy' },
    'lip-layers':             { label: 'Lip Tissue Layers',            domain: 'anatomy' },
    'perioral-landmarks':     { label: 'Vermilion & White Roll',       domain: 'anatomy' },

    // oncology
    'lip-cancer':             { label: 'Lip Cancer Epidemiology',      domain: 'oncology' },
    'lymphatic-drainage':     { label: 'Lymphatic Drainage',           domain: 'oncology' },
    'embryologic-development':{ label: 'Embryologic Development',      domain: 'oncology' },

    // principles
    'reconstructive-algorithm': { label: 'Choosing by Size & Site',   domain: 'principles' },
    'commissure-decision':    { label: 'Commissure Involvement',    domain: 'principles' },
    'vermilion-alignment':    { label: 'Vermilion Border Alignment',   domain: 'principles' },
    'sphincter-repair':       { label: 'Sphincteric Repair',           domain: 'principles' },
    'flap-design':            { label: 'Flap Design Principles',       domain: 'principles' },

    // small defects
    'mucosal-advancement':    { label: 'Mucosal Advancement Flap',     domain: 'small-defects' },
    'vermilion-flaps':        { label: 'Vermilion Flaps',              domain: 'small-defects' },
    'wedge-excision':         { label: 'Wedge Excision',               domain: 'small-defects' },
    'o-to-t-plasty':          { label: 'O-to-T Repair',                domain: 'small-defects' },
    'v-to-y-flap':            { label: 'V-Y Island Flap',        domain: 'small-defects' },
    'melolabial-transposition': { label: 'Melolabial Transposition',   domain: 'small-defects' },
    'perialar-crescentic':    { label: 'Perialar Crescents',           domain: 'small-defects' },

    // large defects
    'lip-advancement':        { label: 'Bilateral Lip Advancement',    domain: 'large-defects' },
    'abbe-flap':              { label: 'Abbe Flap',                    domain: 'large-defects' },
    'estlander-flap':         { label: 'Estlander Flap',               domain: 'large-defects' },
    'karapandzic-flap':       { label: 'Karapandzic Flap',             domain: 'large-defects' },
    'gillies-fan':            { label: 'Gillies Fan Flap',             domain: 'large-defects' },

    // subtotal
    'bernard-burow':          { label: 'Cheek Advancement',        domain: 'subtotal' },
    'nasolabial-flap':        { label: 'Nasolabial Flap',              domain: 'subtotal' },
    'temporoparietal-flap':   { label: 'Temporoparietal Scalp Flap',   domain: 'subtotal' },
    'free-flap-lip':          { label: 'Free Flap Reconstruction',     domain: 'subtotal' },

    // cases
    'case-lower-lip-scc':     { label: 'Case: Lower Lip SCC',         domain: 'cases' },
    'case-commissure-defect': { label: 'Case: Commissure Defect',      domain: 'cases' },
    'case-near-total':        { label: 'Case: Near-Total Defect',      domain: 'cases' },
};

const ITEMS = [

// ════════════════ ANATOMY ════════════════

{
    id: 'q1', type: 'mcq', section: 'Anatomy',
    stem: 'Where do the superior and inferior labial arteries run in relation to the orbicularis oris muscle?',
    options: [
        { id: 'a', text: 'Between skin and orbicularis oris (subcutaneous)' },
        { id: 'b', text: 'Within the substance of orbicularis oris (intramuscular)' },
        { id: 'c', text: 'Between orbicularis oris and oral mucosa (submucosal)' },
        { id: 'd', text: 'Deep to the buccinator, lateral to orbicularis oris' },
    ],
    correct: 'c',
    brief: 'The labial arteries usually run in the submucosa, between the orbicularis oris and the oral mucosa.',
    detailed: `In a study of 193 cadaver heads the artery was submucosal in 78%, inside the muscle in 17.5% and under the skin in 2%. The plane changed along the course in about 30% of lips, most often at the midline. [Cotofana 2017]
Application: the artery sits just deep to the posterior vermilion line. When a cross-lip flap is cut, the skin incision may therefore pass a short way into the front of the vermilion on the pedicle side without reaching the artery. [Baker ch. 19]
Pearl: Doppler or gentle palpation finds the artery before the incision, which matters because it does not always follow the usual plane. [Baker ch. 19]
**Discrepancy:** 15 Brazilian cadavers had the lower lip artery inside the muscle at the midline in 73%, but the pooled estimate from the same paper still favours the submucosa at every site except the lower midline, where the two are about equal. [Milla 2026]`,
    explanationImage: IMG + 'lip-section.svg',
    explanationImageAlt: 'Schematic section through the lower lip. From outside to inside: skin, subcutaneous tissue, orbicularis oris, submucosa with minor salivary glands, mucosa. The labial artery lies behind the muscle, just deep to the posterior vermilion line. Original drawing from the text of Baker ch. 19; follows no book figure.',
    concepts: ['labial-artery', 'abbe-flap'],
    skoto: [
        'FPRS/Abbe and Estlander cross-lip flaps are pedicled on the labial artery to repair lip defects',
        'FPRS/The facial artery and facial vein provide the primary vascular supply to the anterior face',
    ],
},

{
    id: 'q2', type: 'mcq', section: 'Anatomy', rev: 2,
    stem: 'How many superior labial arteries does each side of the upper lip usually have, and where do they arise?',
    options: [
        { id: 'a', text: 'Two on each side, both arising at the alar base' },
        { id: 'b', text: 'None; the upper lip is supplied by septal branches' },
        { id: 'c', text: 'One on each side, arising from the infraorbital artery' },
        { id: 'd', text: 'One on each side, arising from the facial artery near the commissure' },
    ],
    correct: 'd',
    brief: 'Each side usually has one superior labial artery. It leaves the facial artery about 1.3 cm from the commissure.',
    detailed: `In 54 dissected half-faces every specimen had a single superior labial artery. It arose 1.29 ± 0.32 cm from the commissure, and above the commissure in about two thirds. The same authors still call its course and depth highly variable. [Mohanty 2022]
Application: the artery enters the lip near the commissure, so a flap that turns around the corner of the mouth can keep it in a small pedicle. In the central upper lip the artery tends to rise slightly, which makes a lateral pedicle a little safer when the flap comes from the upper lip. [Baker ch. 19]`,
    concepts: ['labial-artery'],
},

{
    id: 'q3', type: 'mcq', section: 'Anatomy',
    stem: 'How many aesthetic subunits make up the upper lip?',
    options: [
        { id: 'a', text: 'Two: the philtrum and a single lateral subunit' },
        { id: 'b', text: 'Three: the central philtrum and two lateral subunits' },
        { id: 'c', text: 'Four: the philtrum, two lateral subunits, and the vermilion' },
        { id: 'd', text: 'One: the upper lip is a single unit, like the lower lip' },
    ],
    correct: 'b',
    brief: 'Three: the philtrum in the middle and a lateral subunit on each side, which ends at the melolabial crease.',
    detailed: `The philtrum with its two columns is the central subunit. Each lateral subunit is bounded by the philtral column, the nasal base and the melolabial crease. Luce splits the lateral subunit again into a medial part, tethered near the nasal base, and a more mobile lateral part, because they are repaired differently. [Luce 2017]
Application: the philtrum has no function but is easy to notice when it is missing or shifted. Bilateral advancement leaves only a vertical scar in its place. [Baker ch. 19]`,
    explanationImage: IMG + 'subunits-lines.svg',
    explanationImageAlt: 'Schematic of the mouth, two panels. Left: the upper lip has a central and two lateral subunits, the lower lip has one. Right: dashed tension lines are upright in the middle and slanted at the sides; the central V-shaped excision is upright and the lateral one is skewed. Original drawing; tension lines and skewed V follow the idea of Baker Figs. 19-3 and 19-21.',
    concepts: ['lip-subunits', 'perioral-landmarks'],
},

{
    id: 'q4', type: 'mcq', section: 'Anatomy',
    stem: 'How many aesthetic subunits make up the lower lip, and how does that differ from the upper lip?',
    options: [
        { id: 'a', text: 'Three; a central subunit and two lateral ones, like the upper lip' },
        { id: 'b', text: 'Two (medial and lateral); the lower lip has a faint philtrum' },
        { id: 'c', text: 'One; the lower lip has no central subunit, unlike the upper lip' },
        { id: 'd', text: 'Two; the vermilion of the lower lip counts as its own subunit' },
    ],
    correct: 'c',
    brief: 'One. The lower lip is a single subunit from commissure to commissure, so tissue can cross its midline without distorting a landmark.',
    detailed: `Full-thickness lip flaps can be advanced past the midline of the lower lip. The same move in the upper lip shifts the philtrum and is generally avoided. [Baker ch. 19]
Application: the lines to respect in the lower lip are the anterior vermilion line and the mental crease, which separates lip from chin.`,
    concepts: ['lip-subunits'],
},

{
    id: 'q5', type: 'mcq', section: 'Anatomy',
    stem: 'A full-thickness lip flap crosses five tissue layers. From outside to inside, what are they?',
    options: [
        { id: 'a', text: 'Skin → orbicularis oris → submucosa → minor salivary glands → mucosa' },
        { id: 'b', text: 'Skin → subcutaneous fat → orbicularis oris → submucosa → mucosa' },
        { id: 'c', text: 'Epidermis → dermis → orbicularis oris → oral mucosa → periosteum' },
        { id: 'd', text: 'Skin → deep investing fascia → orbicularis oris → buccinator → oral mucosa' },
    ],
    correct: 'b',
    brief: 'Skin, subcutaneous tissue, orbicularis oris, submucosa (with the labial vessels and minor salivary glands), and mucosa.',
    detailed: `Lip is often summarized as three layers: skin, muscle and mucosa. The submucosa deserves its own name because it holds the minor salivary glands and, usually, the labial artery. [Baker ch. 19] [Cotofana 2017]
The vermilion is modified mucosa covering the free margin. Its front edge, where skin begins, is the **anterior vermilion line**. Its back edge, where the closed lips touch, is the **posterior vermilion line**. It has few glands beneath it. [Baker ch. 19]
Application: closure takes at least four layers: mucosa, muscle, subcutaneous tissue with deep dermis, and epidermis. [Baker ch. 19]`,
    explanationImage: IMG + 'lip-section.svg',
    explanationImageAlt: 'Schematic section through the lower lip. From outside to inside: skin, subcutaneous tissue, orbicularis oris, submucosa with minor salivary glands, mucosa. The labial artery lies behind the muscle, just deep to the posterior vermilion line. Original drawing from the text of Baker ch. 19; follows no book figure.',
    concepts: ['lip-layers', 'labial-artery', 'perioral-landmarks'],
},

{
    id: 'q6', type: 'mcq', section: 'Anatomy',
    stem: 'What is the white roll, and why does it matter in lip repair?',
    options: [
        { id: 'a', text: 'The mucosal fold at the wet-dry junction; misalignment dries the lip' },
        { id: 'b', text: 'The ridge where lip skin meets vermilion; misalignment leaves a visible step' },
        { id: 'c', text: 'The upper end of the philtral column; misalignment widens the nose' },
        { id: 'd', text: 'The roll of muscle seen when the lip is everted; misalignment causes drooling' },
    ],
    correct: 'b',
    brief: 'The white roll is the ridge along the junction of lip skin and vermilion. It is lined up exactly, because a step in that line shows.',
    detailed: `Baker calls the same junction the anterior vermilion line and names it the principal landmark of lip repair. It is found on both wound edges early and marked, for example with a 6-0 silk stitch left untied, before the rest of the closure. [Baker ch. 19]
Application: the posterior vermilion line is matched too. If the two edges differ in vermilion height, the lateral vermilion is moved forward and the medial vermilion slightly back. [Baker ch. 19]`,
    concepts: ['perioral-landmarks', 'vermilion-alignment'],
},

// ════════════════ ONCOLOGY ════════════════

{
    id: 'q7', type: 'mcq', section: 'Oncology',
    stem: 'What is the most common malignancy of the upper lip?',
    options: [
        { id: 'a', text: 'Squamous cell carcinoma' },
        { id: 'b', text: 'Basal cell carcinoma' },
        { id: 'c', text: 'Mucoepidermoid carcinoma' },
        { id: 'd', text: 'Melanoma' },
    ],
    correct: 'b',
    brief: 'Basal cell carcinoma. On the lower lip it is squamous cell carcinoma.',
    detailed: `In 470 lip skin cancers treated by one practice, 86% of upper lip tumors were basal cell and 80% of lower lip tumors were squamous cell. [Dawn 2013]
The tissue explains much of this: 98% of the upper lip tumors were mainly on skin, while more than half of the lower lip tumors were mainly on vermilion or mucosa. [Dawn 2013]
**Caveat:** this was a referral practice for Mohs surgery, which treats many basal cell carcinomas, so the percentages do not describe lip cancer in the general population.`,
    concepts: ['lip-cancer'],
},

{
    id: 'q8', type: 'mcq', section: 'Oncology',
    stem: 'What is the most common cancer of the lower lip, and about what share of lip squamous cell carcinomas arise there?',
    options: [
        { id: 'a', text: 'Basal cell carcinoma; ~60% of lip BCCs' },
        { id: 'b', text: 'Squamous cell carcinoma; ~90% of all lip SCCs' },
        { id: 'c', text: 'Squamous cell carcinoma; ~50% of all lip SCCs' },
        { id: 'd', text: 'Melanoma; ~70% of lip melanomas' },
    ],
    correct: 'b',
    brief: 'Squamous cell carcinoma. About 90% of lip squamous cell carcinomas are on the lower lip.',
    detailed: `In the US SEER registry (15,832 cases, 1973 to 2012), 88% were on the lower lip, 9% on the upper lip and 1% at the commissure. [Han 2016] Sun exposure is the usual explanation. [CR5]
Application: most full-thickness lip repairs are therefore for the lower lip, and cross-lip flaps more often move upper lip tissue down than lower lip tissue up. [Baker ch. 19]
Pearl: prognosis is better for the lower lip than for the upper lip or commissure. [CR5]`,
    concepts: ['lip-cancer', 'lymphatic-drainage'],
},

{
    id: 'q9', type: 'mcq', section: 'Oncology', rev: 2,
    stem: 'Which embryonic facial prominences form the upper lip?',
    options: [
        { id: 'a', text: 'The maxillary prominences joined to the medial nasal prominences' },
        { id: 'b', text: 'The paired mandibular prominences' },
        { id: 'c', text: 'The lateral nasal prominences alone' },
        { id: 'd', text: 'The frontonasal prominence joined to the mandibular prominences' },
    ],
    correct: 'a',
    brief: 'The lateral upper lip forms where the maxillary prominences meet the nasal prominences. The central part forms where the two medial nasal prominences meet.',
    detailed: `This happens at about 6 weeks of gestation. [KJ] A cleft lip is a failure of that joining.
Application: do not use embryology to predict the side of nodal spread. The lower lip is also formed from a right and a left prominence that merge in the midline, so the claim that only the upper lip has an embryologic midline is wrong. [Vastardis 2012]
**Caveat:** textbooks often teach that the upper lip drains to nodes on the same side. No source read for this module measured how often upper lip lymph crosses the midline.`,
    concepts: ['lymphatic-drainage', 'embryologic-development'],
},

{
    id: 'q10', type: 'mcq', section: 'Oncology', rev: 2,
    stem: 'Where does lymph from the central third of the lower lip drain, compared with the lateral thirds?',
    options: [
        { id: 'a', text: 'Central: preauricular nodes on both sides; lateral: submental nodes' },
        { id: 'b', text: 'Central: straight to the lower jugular nodes; lateral: parotid nodes' },
        { id: 'c', text: 'Both: submandibular nodes, and only on the same side as the injection' },
        { id: 'd', text: 'Central: submental nodes, then both sides of the neck; lateral: submandibular' },
    ],
    correct: 'd',
    brief: 'The central third drains to submental nodes, which empty into both sides of the neck. Each lateral third drains to submandibular nodes.',
    detailed: `Dye injected into 30 fetal and newborn cadavers showed this pattern. The submental nodes emptied into right and left jugulo-omohyoid nodes. [Jin 1991]
In patients mapped before sentinel node biopsy, level I was the most common site for both lips. Lower lip tumors also reached facial nodes in 20 cases, which sit above the mandible and outside a standard neck dissection. Upper lip tumors were too few to compare. [Liu 2026]
Application: evaluate both sides of the neck when a lower lip cancer is central or crosses the midline.`,
    concepts: ['lymphatic-drainage', 'embryologic-development', 'lip-cancer'],
},

// ════════════════ PRINCIPLES ════════════════

{
    id: 'q11', type: 'mcq', section: 'Principles',
    stem: 'Match full-thickness lower lip defect size to the usual repair.',
    options: [
        { id: 'a', text: 'Up to 1/3: Abbe; 1/3 to 2/3: Karapandzic; over 2/3: direct closure' },
        { id: 'b', text: 'Up to 1/3: direct closure; 1/3 to 2/3: Abbe, Estlander or Karapandzic; over 2/3: cheek or free tissue' },
        { id: 'c', text: 'Up to 1/2: mucosal advancement; 1/2 to 2/3: free flap; over 2/3: Gillies fan flap' },
        { id: 'd', text: 'Up to 1/3: direct closure; 1/3 to 2/3: Bernard-von Burow or Webster; over 2/3: Abbe flap' },
    ],
    correct: 'b',
    brief: 'Up to one third: primary closure. One third to two thirds: lip advancement, a cross-lip flap or Karapandzic flaps. More than two thirds: tissue from outside the lip.',
    detailed: `• **Up to 1/3:** close directly. [Baker ch. 19]
• **Up to about 1/2, central:** bilateral lip advancement flaps are another choice. [Baker ch. 19]
• **1/3 to 2/3:** Abbe flap if the commissure is spared, Estlander flap if it is involved, or Karapandzic flaps, which reach about 2/3. [Baker ch. 19] [CR3]
• **More than 2/3:** cheek, scalp or free tissue, because using only lip would make the mouth too small.
**Discrepancy:** the limit for direct closure is one third in Baker, but up to one half of the lower lip in Ebrahimi and in Cummings Review. Lip laxity, which increases with age, decides in practice. [Baker ch. 19] [Ebrahimi 2016] [CR5]`,
    concepts: ['reconstructive-algorithm'],
    skoto: [
        'FPRS/Abbe and Estlander cross-lip flaps are pedicled on the labial artery to repair lip defects',
        'FPRS/Near-total lip reconstruction combines functional local muscle flaps with microvascular free flaps',
    ],
},

{
    id: 'q12', type: 'mcq', section: 'Principles',
    stem: 'For a full-thickness defect of one third to two thirds of the lip, what feature of the defect separates an Abbe flap from an Estlander flap?',
    options: [
        { id: 'a', text: 'Whether the defect is on the upper or lower lip' },
        { id: 'b', text: 'Whether the defect involves the oral commissure' },
        { id: 'c', text: 'Whether the patient has had prior radiation' },
        { id: 'd', text: 'Whether adequate vermilion remains for border alignment' },
    ],
    correct: 'b',
    brief: 'The oral commissure. Use an Estlander flap if the defect includes it and an Abbe flap if it does not.',
    detailed: `Both are full-thickness wedges of the opposite lip carried on a labial artery and usually about half as wide as the defect. [Baker ch. 19]
• **Abbe:** the pedicle crosses the open mouth and is divided about 3 weeks later. The commissures are left alone.
• **Estlander:** the flap turns around the corner of the mouth and its pedicle becomes the new commissure. It takes one stage but leaves that corner rounded, so a second operation to sharpen it is common. [Baker ch. 19]`,
    concepts: ['commissure-decision', 'abbe-flap', 'estlander-flap'],
    skoto: [
        'FPRS/Abbe and Estlander cross-lip flaps are pedicled on the labial artery to repair lip defects',
    ],
},

{
    id: 'q13', type: 'mcq', section: 'Principles',
    stem: 'Why is the vermilion border marked before local anesthetic is injected?',
    options: [
        { id: 'a', text: 'Anesthetic blanches the vermilion until it cannot be seen at all' },
        { id: 'b', text: 'The injected volume distorts the border and spoils its alignment' },
        { id: 'c', text: 'Anesthetic crosses the midline and hides the philtral columns' },
        { id: 'd', text: 'Epinephrine makes the vermilion retract downward' },
    ],
    correct: 'b',
    brief: 'Injection and dissection distort the border. A mark made first shows where the two edges belong.',
    detailed: `Ebrahimi recommends marking the vermilion before the incision for this reason. [Ebrahimi 2016] Baker likewise identifies and marks the anterior vermilion line on both edges at the start of the repair. [Baker ch. 19]
Application: ink works for a small excision. For a full-thickness repair, a fine stitch at the line on each side holds the reference while the deeper layers are closed.`,
    concepts: ['vermilion-alignment', 'perioral-landmarks'],
},

{
    id: 'q14', type: 'mcq', section: 'Principles',
    stem: 'What happens to the lip margin if the orbicularis oris is not brought together during a full-thickness repair?',
    options: [
        { id: 'a', text: 'The lip goes numb from traction on the mental nerve' },
        { id: 'b', text: 'The skin edges separate within days' },
        { id: 'c', text: 'The vermilion heals notched and the sphincter has a gap' },
        { id: 'd', text: 'The mouth becomes too small' },
    ],
    correct: 'c',
    brief: 'The vermilion heals with a notch, because muscle gives the free margin its fullness. The sphincter is also left with a gap.',
    detailed: `The part of the muscle that lies directly under the vermilion produces the rounded free margin. It is closed with two or three stitches of its own, between the anterior and posterior vermilion lines. [Baker ch. 19]
Application: accurate muscle closure along the whole height of the lip also reduces a depressed scar in the skin. [Baker ch. 19]`,
    concepts: ['sphincter-repair', 'karapandzic-flap'],
},

{
    id: 'q15', type: 'mcq', section: 'Principles',
    stem: 'In which plane are skin-only advancement and rotation flaps of the lip raised?',
    options: [
        { id: 'a', text: 'Deep to the orbicularis oris, in the submucosal plane' },
        { id: 'b', text: 'Superficial to orbicularis oris, preserving muscle integrity and vascular supply' },
        { id: 'c', text: 'Within the orbicularis oris, splitting the muscle along its fiber direction' },
        { id: 'd', text: 'Deep to the buccinator, in the buccal space' },
    ],
    correct: 'b',
    brief: 'In the subcutaneous tissue, superficial to the orbicularis oris and the other facial muscles.',
    detailed: `This leaves the muscle, its nerves and the labial artery on its deep surface undisturbed. [Baker ch. 19]
Two other repairs use different planes:
• **Mucosal advancement flap:** on the inner side of the lip, deep to the minor salivary glands and superficial to the back of the muscle.
• **Full-thickness flaps** (Abbe, Estlander, Gillies): through all layers.`,
    concepts: ['flap-design', 'labial-artery'],
},

// ════════════════ SMALL AND MEDIUM DEFECTS ════════════════

{
    id: 'q16', type: 'mcq', section: 'Small/Medium Defects',
    stem: 'What defect is a labial mucosal advancement flap used for?',
    options: [
        { id: 'a', text: 'Full-thickness defects <1/3 of lip width' },
        { id: 'b', text: 'Isolated vermilion defects without full-thickness loss' },
        { id: 'c', text: 'Defects involving the oral commissure' },
        { id: 'd', text: 'Large cutaneous defects with intact vermilion' },
    ],
    correct: 'b',
    brief: 'Loss of vermilion with the muscle and skin still present. It is the most favored way to replace vermilion.',
    detailed: `The mucosa lining the lip is freed and pulled forward over the free margin to the anterior vermilion line. [Baker ch. 19]
What to warn the patient about:
• The new vermilion is often a darker red.
• Contraction can round the lip and turn whisker hairs up against the opposite lip.
• Some sensation usually returns over several months, but not in everyone. [Baker ch. 19]
Pearl: it does not replace muscle. If muscle under the vermilion is missing, choose a flap that carries muscle.`,
    concepts: ['mucosal-advancement'],
    skoto: [
        'FPRS/Vermilion reconstruction requires mucosal advancement, tongue flaps, or vermilionectomy with mucosal lip crawl',
    ],
},

{
    id: 'q17', type: 'mcq', section: 'Small/Medium Defects',
    stem: 'In which plane, and how far, is the mucosa freed for a mucosal advancement flap?',
    options: [
        { id: 'a', text: 'Superficial to the glands; as far as the mucosa can be lifted' },
        { id: 'b', text: 'Deep to the glands, superficial to muscle; only as far as needed' },
        { id: 'c', text: 'Between the orbicularis oris and the buccinator; to the commissure' },
        { id: 'd', text: 'In the subcutaneous plane between skin and muscle' },
    ],
    correct: 'b',
    brief: 'Deep to the minor salivary glands and superficial to the back of the orbicularis oris. Go only as far as needed; the limit is the gingivolabial sulcus.',
    detailed: `The glands move with the flap. A flap that needs little undermining retracts less as it heals, so the dissection reaches the sulcus only when the mucosa will not otherwise come forward. [Baker ch. 19]
Application: spread gently rather than cutting. Small nerves and vessels can then be stretched forward with the flap, which may help sensation return. [Baker ch. 19]
Pearl: the labial artery usually runs in this layer near the free margin, so expect to meet it. [Cotofana 2017]`,
    concepts: ['mucosal-advancement', 'labial-artery'],
    skoto: [
        'FPRS/Vermilion reconstruction requires mucosal advancement, tongue flaps, or vermilionectomy with mucosal lip crawl',
    ],
},

{
    id: 'q18', type: 'mcq', section: 'Small/Medium Defects',
    stem: 'What is the usual repair for a full-thickness lower lip defect smaller than one third of the lip?',
    options: [
        { id: 'a', text: 'Abbe cross-lip flap with division of the pedicle later' },
        { id: 'b', text: 'Direct closure after a V-, W- or shield-shaped excision' },
        { id: 'c', text: 'Bilateral Karapandzic flaps with both commissures moved' },
        { id: 'd', text: 'Bernard-von Burow cheek advancement' },
    ],
    correct: 'b',
    brief: 'Direct closure in layers. The excision is shaped as a V, W or shield so that it closes to a line.',
    detailed: `• **V:** the standard shape, running from the vermilion to the mental crease.
• **Shield or U:** gives a little more margin around the tumor.
• **W:** removes more tissue without the scar crossing the mental crease. [Baker ch. 19]
Close at least four layers: mucosa, muscle, subcutaneous tissue with deep dermis, and epidermis. [Baker ch. 19]
Pearl: the resection margin sets the shape. If a V would cut the margin short, change the shape.`,
    concepts: ['wedge-excision', 'reconstructive-algorithm'],
    skoto: [
        'FPRS/Abbe and Estlander cross-lip flaps are pedicled on the labial artery to repair lip defects',
    ],
},

{
    id: 'q19', type: 'mcq', section: 'Small/Medium Defects',
    stem: 'In the lateral lower lip, why is a V-shaped excision skewed instead of symmetric?',
    options: [
        { id: 'a', text: 'To place the scar in the philtral column' },
        { id: 'b', text: 'To match the slanted relaxed skin tension lines there' },
        { id: 'c', text: 'To avoid the mental foramen' },
        { id: 'd', text: 'To avoid the marginal mandibular nerve' },
    ],
    correct: 'b',
    brief: 'The relaxed skin tension lines slant in the lateral lip. A skewed V lets the scar follow them.',
    detailed: `Tension lines spread from the mouth like spokes. They are vertical in the middle of the lip and become more oblique toward the sides, so a central V has equal limbs and a lateral V is angled. [Baker ch. 19]
Application: for a W-shaped excision in the lateral lip, make the medial angle smaller and the lateral angle larger. The limbs then differ in length, and the closure spreads out that difference. [Baker ch. 19]`,
    explanationImage: IMG + 'subunits-lines.svg',
    explanationImageAlt: 'Schematic of the mouth, two panels. Left: the upper lip has a central and two lateral subunits, the lower lip has one. Right: dashed tension lines are upright in the middle and slanted at the sides; the central V-shaped excision is upright and the lateral one is skewed. Original drawing; tension lines and skewed V follow the idea of Baker Figs. 19-3 and 19-21.',
    concepts: ['wedge-excision', 'flap-design'],
},

{
    id: 'q20', type: 'mcq', section: 'Small/Medium Defects', rev: 2,
    stem: 'An O-to-T (A-to-T) repair closes a small lateral skin defect at the edge of the lip. Where do the two limbs of the T go?',
    options: [
        { id: 'a', text: 'Crossbar along the mental crease, upright limb across the vermilion' },
        { id: 'b', text: 'Crossbar and upright limb both on the vermilion' },
        { id: 'c', text: 'Crossbar along the vermilion border, upright limb parallel to the tension lines' },
        { id: 'd', text: 'Crossbar through the commissure, upright limb in the cheek' },
    ],
    correct: 'c',
    brief: 'The crossbar follows the vermilion border and the upright limb follows the relaxed skin tension lines, so both scars lie on existing lines.',
    detailed: `Two skin flaps slide toward each other along the border and meet in the upright limb. Baker uses this for small lateral skin defects of the lip and shows it for a 1 × 1.5 cm defect, with a mucosal flap for the vermilion part. [Baker ch. 19]
Application: skin defects of 2 cm or more in the lateral upper lip usually need more skin than this supplies; a V-Y island flap from the melolabial area is then an option. [Baker ch. 19]`,
    concepts: ['o-to-t-plasty', 'flap-design'],
},

{
    id: 'q21', type: 'mcq', section: 'Small/Medium Defects', rev: 2,
    stem: 'A 2.2 cm skin-only defect lies in the lateral upper lip. What flap suits it, and what keeps the flap alive?',
    options: [
        { id: 'a', text: 'V-Y island flap of melolabial skin, on subcutaneous fat' },
        { id: 'b', text: 'Abbe flap, on the inferior labial artery' },
        { id: 'c', text: 'Mucosal advancement flap, on the minor salivary glands' },
        { id: 'd', text: 'Full-thickness skin graft, on the bared orbicularis oris' },
    ],
    correct: 'a',
    brief: 'A V-Y island advancement flap from the melolabial area. All skin around it is cut, and it lives on a pedicle of subcutaneous fat lateral to the commissure.',
    detailed: `Advantages: no standing cone of extra skin has to be cut off, and little empty space is left under the flap for blood to collect. [Baker ch. 19]
Application: if a small strip of skin remains between the ala and the melolabial fold, remove it and replace it with the top of the flap. The scar then lies in the crease beside the nose. [Baker ch. 19]
**Discrepancy:** Baker reserves this flap for lateral defects of 2 cm or more; Ebrahimi uses it above 1 cm². [Baker ch. 19] [Ebrahimi 2016]`,
    concepts: ['v-to-y-flap', 'flap-design'],
},

{
    id: 'q22', type: 'mcq', section: 'Small/Medium Defects',
    stem: 'For a skin defect of the central upper lip, on which side is the pedicle of a melolabial transposition flap based?',
    options: [
        { id: 'a', text: 'Inferior, because blood supply is better from below' },
        { id: 'b', text: 'Superior, so cheek skin turns down into the central lip' },
        { id: 'c', text: 'Either; the choice makes no difference' },
        { id: 'd', text: 'Neither; a free flap is needed' },
    ],
    correct: 'b',
    brief: 'Superiorly. An inferior pedicle is used for more lateral defects of either lip.',
    detailed: `The flap is drawn with its medial edge in the melolabial crease. It is made slightly wider than the height of the defect, because contraction would otherwise shorten the lip. This matters most near the free margin. [Baker ch. 19]
Pearl: the superior pedicle crosses the most visible part of the melolabial fold and distorts it more, so a second procedure to revise the pedicle is often needed. [Baker ch. 19]`,
    concepts: ['melolabial-transposition', 'lip-subunits'],
},

{
    id: 'q23', type: 'mcq', section: 'Small/Medium Defects',
    stem: 'What are the three main drawbacks of a melolabial transposition flap for lip skin?',
    options: [
        { id: 'a', text: 'Microstomia, oral incompetence, and flap necrosis' },
        { id: 'b', text: 'Trap-door deformity, a flattened melolabial fold, and misplaced hair' },
        { id: 'c', text: 'Marginal mandibular nerve injury, parotid duct injury, and hematoma' },
        { id: 'd', text: 'Vermilion notching, lip asymmetry, and drooling' },
    ],
    correct: 'b',
    brief: 'A raised (trap-door) flap, flattening of the melolabial fold, and hair growing in the wrong direction or place.',
    detailed: `Baker says these three are why the flap is used infrequently for lip skin. [Baker ch. 19]
To reduce a trap-door deformity:
• undermine widely around the defect;
• close the deep layers and evert the skin edges;
• tack the flap to its bed, because blood collecting under it is a common cause. [Baker ch. 19]`,
    concepts: ['melolabial-transposition'],
},

{
    id: 'q24', type: 'mcq', section: 'Small/Medium Defects',
    stem: 'For which full-thickness upper lip defects are bilateral lip advancement flaps with perialar crescents best suited, and why?',
    options: [
        { id: 'a', text: 'Lateral defects, because two flaps give more tissue' },
        { id: 'b', text: 'Central defects, because both sides pull equally' },
        { id: 'c', text: 'Commissure defects, because both corners are rebuilt' },
        { id: 'd', text: 'Skin-only defects, because the muscle is left alone' },
    ],
    correct: 'b',
    brief: 'Central defects. Equal pull from both sides keeps the lip symmetric.',
    detailed: `A crescent of cheek skin beside each ala is removed so that the lip can slide medially. The crescent is **skin only**, which protects the sensory nerves to the upper lip. [Baker ch. 19]
Limits: the philtrum is not rebuilt; only a vertical scar marks it, which shows less in older patients. Large movement can also distort what remains of the philtrum and the nasal base. [Baker ch. 19]`,
    concepts: ['perialar-crescentic', 'lip-subunits'],
},

{
    id: 'q53', type: 'recall', section: 'Small/Medium Defects',
    stem: 'A lower lip defect involves the vermilion. Name four flaps that can restore vermilion, and say when a mucosal advancement flap is not enough.',
    answer: '• Labial mucosal advancement flap (first choice)\n• V-Y mucosal advancement flap, for a small deficiency\n• Cross-lip mucosal or vermilion flap, pedicle divided at about 3 weeks\n• Tongue flap, pedicle divided at about 3 weeks\n• Vermilion advancement flap, for full-thickness vermilion loss under one third of the lip width\n\nMucosal advancement is not enough when the muscle under the vermilion is also missing.',
    brief: 'Mucosa alone replaces surface. A vermilion advancement flap brings the vermilion part of the muscle with it.',
    detailed: `The vermilion advancement flap is cut full thickness along the anterior vermilion line, below the labial artery in the lower lip, so the artery and muscle stay in the flap. It may need a long incision to stretch enough. [Baker ch. 19]
Tongue flaps give a good red color but are awkward for the patient, so they are not a first choice. [Baker ch. 19]`,
    concepts: ['vermilion-flaps', 'mucosal-advancement'],
},

{
    id: 'q54', type: 'mcq', section: 'Small/Medium Defects',
    stem: 'A 2 cm defect of the central upper lip involves only skin. The muscle and mucosa are intact. What simple repair does Baker usually use?',
    options: [
        { id: 'a', text: 'Make it full thickness and close it directly' },
        { id: 'b', text: 'Superiorly based melolabial transposition flap' },
        { id: 'c', text: 'Split-thickness skin graft from the thigh' },
        { id: 'd', text: 'Abbe flap from the central lower lip' },
    ],
    correct: 'a',
    brief: 'Remove the deeper tissue so that the defect can be closed in a straight line.',
    detailed: `Baker usually does this for central skin defects of 2 cm or more, sparing most of the muscle in the case shown. Smaller central defects are often closed with bilateral advancement flaps. [Baker ch. 19]
In 12 selected patients closed directly after Mohs surgery, half had a full-thickness excision. No change in eating, speech or continence was seen. [Godek 2000]
**Caveat:** those 12 were picked from 27 for having good follow-up and photographs, so the results may look better than usual.`,
    concepts: ['wedge-excision', 'reconstructive-algorithm'],
},

{
    id: 'q55', type: 'recall', section: 'Small/Medium Defects',
    stem: 'State Luce\'s choice of repair for a full-thickness upper lip defect in each area: philtrum; medial part of the lateral subunit; lateral part of the lateral subunit; whole lateral subunit.',
    answer: '• **Philtrum:** Abbe flap; if half or more is lost, remove the rest and replace the whole subunit\n• **Medial part, under 1.5 cm:** advance the remaining lateral lip, with a perialar crescent\n• **Medial part, 1.5 cm or more:** Abbe flap\n• **Lateral part, under 1 to 1.5 cm:** direct closure\n• **Lateral part, over 1.5 cm, or the whole lateral subunit:** inferiorly based nasolabial flap',
    brief: 'In the upper lip, location is as important as size, because the philtrum must stay in the middle.',
    detailed: `The medial part of the lateral subunit is tethered near the nasal base, so it stretches less than the lateral part. A vertical ellipse there can make the lip too long. [Luce 2017]
**Caveat:** this is one author's scheme from experience, not a comparison of outcomes.`,
    concepts: ['reconstructive-algorithm', 'lip-subunits', 'abbe-flap'],
},

// ════════════════ LARGE DEFECTS ════════════════

{
    id: 'q56', type: 'mcq', section: 'Large Defects',
    stem: 'A rectangular full-thickness defect takes up 45% of the central lower lip. Which repair uses only the remaining lower lip and needs one stage?',
    options: [
        { id: 'a', text: 'Abbe flap from the upper lip' },
        { id: 'b', text: 'Tongue flap from the ventral surface' },
        { id: 'c', text: 'Temporoparietal scalp flap' },
        { id: 'd', text: 'Bilateral lip advancement flaps' },
    ],
    correct: 'd',
    brief: 'Bilateral lip advancement. It suits central full-thickness defects of up to about half of either lip.',
    detailed: `Incisions follow the mental crease and curve down around the chin. Extra skin on the chin side is removed as small triangles. The mucosa stretches, so it needs a shorter incision than the skin and muscle. [Baker ch. 19]
A stair-step version (Johanson) also works but leaves a scar less natural than one in the crease. [Baker ch. 19]
Pearl: spreading the deeper tissue as in a Karapandzic flap preserves more sensation. The lip is tight at first and loosens with time. [Baker ch. 19]`,
    concepts: ['lip-advancement', 'reconstructive-algorithm'],
},

{
    id: 'q25', type: 'mcq', section: 'Large Defects',
    stem: 'What is an Abbe flap?',
    options: [
        { id: 'a', text: 'A full-thickness flap turned around the commissure with its nerves kept' },
        { id: 'b', text: 'A full-thickness wedge moved on its labial artery to the opposite lip' },
        { id: 'c', text: 'A free flap from the forearm' },
        { id: 'd', text: 'A mucosal flap for vermilion defects' },
    ],
    correct: 'b',
    brief: 'A full-thickness cross-lip flap: skin, muscle and mucosa from one lip, moved on a labial artery pedicle into a defect of the other lip that spares the commissure.',
    detailed: `Sabattini described this transfer in 1838; Abbe reported his in 1898, moving lower lip into the upper lip. [Baker ch. 19] Today it more often goes from upper to lower lip, where cancer is more common.
Main benefit: it replaces lip with lip and leaves both commissures alone. Main costs: a pedicle across the mouth for about 3 weeks, months without normal nerve supply, and a flap that often looks thick. [Baker ch. 19]`,
    concepts: ['abbe-flap', 'labial-artery'],
    skoto: [
        'FPRS/Abbe and Estlander cross-lip flaps are pedicled on the labial artery to repair lip defects',
    ],
},

{
    id: 'q26', type: 'mcq', section: 'Large Defects', rev: 2,
    stem: 'An Abbe flap is planned for a lower lip defect. Which artery supplies it, and on which side is the pedicle placed?',
    options: [
        { id: 'a', text: 'Superior labial artery; medial or lateral, whichever turns in more easily' },
        { id: 'b', text: 'Inferior labial artery; always on the side of the defect' },
        { id: 'c', text: 'Superior labial artery; always on the side opposite the defect' },
        { id: 'd', text: 'Facial artery; always lateral' },
    ],
    correct: 'a',
    brief: 'The superior labial artery, because the flap comes from the upper lip. The pedicle can be medial or lateral.',
    detailed: `The artery is that of the **donor** lip. The side is chosen by which gives the easier turn and inset in relation to the commissure. [Baker ch. 19]
Two rules narrow the choice:
• If the defect is far lateral, base the flap medially.
• From the upper lip, a lateral pedicle is slightly safer, because the artery rises near the midline. [Baker ch. 19]
Pearl: leave a small cuff of tissue around the artery for the veins. Too little risks congestion; too much makes the donor lip hard to close.`,
    explanationImage: IMG + 'abbe-stages.svg',
    explanationImageAlt: 'Schematic of an Abbe flap, two panels. Left: a wedge of upper lip half as wide as the lower lip defect, with the artery at its inner edge. Right: the wedge turned into the lower lip, joined to the upper lip by a pedicle across the mouth. Original drawing; follows the idea of Baker Fig. 19-36.',
    concepts: ['abbe-flap', 'labial-artery'],
},

{
    id: 'q27', type: 'mcq', section: 'Large Defects',
    stem: 'How wide is an Abbe flap usually made compared with the defect, and why?',
    options: [
        { id: 'a', text: 'The same width, so no tension is needed' },
        { id: 'b', text: 'Half the width, so both lips are shortened in proportion' },
        { id: 'c', text: 'One third, to protect the donor lip' },
        { id: 'd', text: 'Twice the width, to allow for contraction' },
    ],
    correct: 'b',
    brief: 'About half the width of the defect, so the two lips stay in proportion. The height matches the defect.',
    detailed: `If a defect of 4 cm receives a 2 cm flap, each lip ends up 2 cm shorter. The rest of the defect is closed by advancing the lip on either side. [Baker ch. 19]
**Exception:** when a whole subunit of the upper lip is replaced, such as the philtrum, the flap is made the same size as the subunit. [Baker ch. 19] Luce also advises removing what is left of the philtrum and replacing all of it when half or more is lost. [Luce 2017]`,
    concepts: ['abbe-flap', 'flap-design'],
    skoto: [
        'FPRS/Philtral subunit reconstruction requires Abbe cross-lip flaps or bilateral melolabial advancement to restore three-dimensional contour',
    ],
},

{
    id: 'q28', type: 'mcq', section: 'Large Defects',
    stem: 'How far does an Abbe flap turn, and when is its pedicle divided?',
    options: [
        { id: 'a', text: '90°; divided at 10 days' },
        { id: 'b', text: 'About 180°; divided at about 3 weeks' },
        { id: 'c', text: '270°; divided at 2 weeks' },
        { id: 'd', text: 'About 180°; divided at 7 days' },
    ],
    correct: 'b',
    brief: 'It turns about 180° on the labial artery. The pedicle is divided at about 3 weeks.',
    detailed: `The wait lets the flap gain a blood supply from its new bed before the original one is cut. [Baker ch. 19] Ebrahimi gives 2 to 3 weeks. [Ebrahimi 2016]
Application: until division the patient takes liquids and soft food that needs little biting or chewing. [Baker ch. 19]`,
    explanationImage: IMG + 'abbe-stages.svg',
    explanationImageAlt: 'Schematic of an Abbe flap, two panels. Left: a wedge of upper lip half as wide as the lower lip defect, with the artery at its inner edge. Right: the wedge turned into the lower lip, joined to the upper lip by a pedicle across the mouth. Original drawing; follows the idea of Baker Fig. 19-36.',
    concepts: ['abbe-flap'],
    skoto: [
        'FPRS/Abbe and Estlander cross-lip flaps are pedicled on the labial artery to repair lip defects',
    ],
},

{
    id: 'q29', type: 'mcq', section: 'Large Defects',
    stem: 'An Abbe flap loses its nerve supply when it is raised. What recovery should the patient expect?',
    options: [
        { id: 'a', text: 'Full movement in 2 to 3 weeks through nerves in the pedicle' },
        { id: 'b', text: 'Sensation, and movement of variable quality, over about a year' },
        { id: 'c', text: 'No recovery; the flap never moves or feels' },
        { id: 'd', text: 'Movement at 3 months, but no sensation' },
    ],
    correct: 'b',
    brief: 'Nerves grow in from the surrounding lip over about a year. Sensation is usually close to normal by then; movement varies.',
    detailed: `In the studies Baker cites, pain returned at about 2 months, touch at 3, cold at 6 and warmth at 9. Muscle activity appears after a few months and strengthens over the first year. [Baker ch. 19]
Some patients keep a weak segment and leak liquids. This is more likely with advanced age and without teeth. [Baker ch. 19]
Compare: Karapandzic flaps keep most of their nerves, so they do not have to wait for nerves to grow back.`,
    concepts: ['abbe-flap', 'sphincter-repair'],
},

{
    id: 'q30', type: 'mcq', section: 'Large Defects',
    stem: 'How does the extended Abbe flap differ from the standard version?',
    options: [
        { id: 'a', text: 'It is a free graft, not a pedicled flap' },
        { id: 'b', text: 'It includes chin tissue, for upper lip defects that extend onto the face' },
        { id: 'c', text: 'It uses a flap from each lip at the same time, joined in the midline' },
        { id: 'd', text: 'It adds a nerve graft so that the flap moves within a few weeks' },
    ],
    correct: 'b',
    brief: 'It carries chin tissue with the lower lip wedge, so it can fill an upper lip defect that extends onto the face.',
    detailed: `Vertical labiomental branches run down from the lip toward the chin. [Baker ch. 19] Dye injection in cadavers was used to map how far the inferior labial artery supplies the area under the chin. The flap was then used in three patients with combined upper lip and midface defects. [Kriet 1995]
**Caveat:** the clinical evidence read here is that three-patient series and one case illustrated in Baker.`,
    concepts: ['abbe-flap', 'labial-artery'],
},

{
    id: 'q57', type: 'mcq', section: 'Large Defects',
    stem: 'A year after an Abbe flap, the scars are fine but the flap looks thick when the lips are at rest. What causes this?',
    options: [
        { id: 'a', text: 'Tumor recurrence under the flap' },
        { id: 'b', text: 'Regrowth of nerve into the flap muscle' },
        { id: 'c', text: 'Trap-door deformity from the surrounding scar' },
        { id: 'd', text: 'A pedicle that was divided too late' },
    ],
    correct: 'c',
    brief: 'A full-thickness scar runs around the whole flap except the free margin. It does not stretch like lip, so the flap bulges at rest.',
    detailed: `The flap can look normal when stretched in a smile and thick when relaxed. The scar also limits lymph drainage, and the change can last for years. [Baker ch. 19]
To reduce it, close every layer carefully, most of all the muscle. [Baker ch. 19]
Pearl: a new mass or ulcer is different from even, soft thickening and needs biopsy.`,
    concepts: ['abbe-flap'],
},

{
    id: 'q31', type: 'mcq', section: 'Large Defects',
    stem: 'What defect is an Estlander flap designed for, compared with an Abbe flap?',
    options: [
        { id: 'a', text: 'Any upper lip defect; the Abbe flap is only for the lower lip' },
        { id: 'b', text: 'A lateral defect of either lip that includes the commissure' },
        { id: 'c', text: 'A defect that needs a free graft' },
        { id: 'd', text: 'A defect larger than two thirds of the lip' },
    ],
    correct: 'b',
    brief: 'A lateral defect of either lip that includes the commissure.',
    detailed: `The flap comes from the lateral part of the opposite lip and turns around the corner of the mouth on a small pedicle that contains the labial artery. That pedicle becomes the new commissure. [Baker ch. 19]
Application: drawing the outer edge of the flap in the melolabial crease hides the donor scar. [Baker ch. 19]`,
    concepts: ['estlander-flap', 'commissure-decision'],
    skoto: [
        'FPRS/Abbe and Estlander cross-lip flaps are pedicled on the labial artery to repair lip defects',
        'FPRS/Oral commissure reconstruction balances single-stage Estlander transpositions against staged commissuroplasty to prevent microstomia and incontinence',
    ],
},

{
    id: 'q32', type: 'mcq', section: 'Large Defects',
    stem: 'Why can an Estlander flap be done in one stage when an Abbe flap needs two?',
    options: [
        { id: 'a', text: 'It has no blood vessel in its pedicle' },
        { id: 'b', text: 'Its pedicle stays in place as the new commissure' },
        { id: 'c', text: 'It is supplied at random, without a named artery' },
        { id: 'd', text: 'It is always small enough to survive as a free graft' },
    ],
    correct: 'b',
    brief: 'The pedicle sits at the corner of the mouth and stays there as the new commissure. Nothing crosses the opening, so nothing has to be divided.',
    detailed: `An Abbe pedicle ties the two lips together partway along the mouth, so it must be cut later. [Baker ch. 19]
The price of one stage is a full, rounded corner. It is easiest to see when the mouth is open and the two sides can be compared. [Baker ch. 19]`,
    explanationImage: IMG + 'estlander.svg',
    explanationImageAlt: 'Schematic of an Estlander flap, two panels. Left: a lateral lower lip defect that reaches the commissure and a wedge of lateral upper lip beside it. Right: the wedge turned into the lower lip, with a rounded new commissure circled at the pivot. Original drawing from the text of Baker ch. 19; follows no book figure.',
    concepts: ['estlander-flap', 'abbe-flap'],
    skoto: [
        'FPRS/Oral commissure reconstruction balances single-stage Estlander transpositions against staged commissuroplasty to prevent microstomia and incontinence',
        'FPRS/Abbe and Estlander cross-lip flaps are pedicled on the labial artery to repair lip defects',
    ],
},

{
    id: 'q33', type: 'mcq', section: 'Large Defects',
    stem: 'What is the main cosmetic drawback of an Estlander flap, and what procedure addresses it?',
    options: [
        { id: 'a', text: 'Small mouth; stretching exercises alone' },
        { id: 'b', text: 'Lip asymmetry; reduction of the other lip' },
        { id: 'c', text: 'Rounded commissure; secondary commissuroplasty' },
        { id: 'd', text: 'Notched vermilion; mucosal advancement' },
    ],
    correct: 'c',
    brief: 'A rounded, blunted commissure. A later commissuroplasty sharpens it, although no technique fully restores a natural corner.',
    detailed: `The simplest commissuroplasty is a horizontal full-thickness cut through the blunted corner, out to the level of the normal commissure on the other side. Mucosa is then advanced over both cut edges to make vermilion. [Baker ch. 19]
A second method transposes a small flap of vermilion and muscle from one lip. [Baker ch. 19]
Pearl: remove skin and cut muscle sparingly. Too much can make the corner leak.`,
    concepts: ['estlander-flap', 'commissure-decision'],
    skoto: [
        'FPRS/Oral commissure reconstruction balances single-stage Estlander transpositions against staged commissuroplasty to prevent microstomia and incontinence',
        'FPRS/Abbe and Estlander cross-lip flaps are pedicled on the labial artery to repair lip defects',
    ],
},

{
    id: 'q34', type: 'mcq', section: 'Large Defects',
    stem: 'What did Karapandzic change in 1974 about flaps turned around the commissure?',
    options: [
        { id: 'a', text: 'He replaced local tissue with a free flap' },
        { id: 'b', text: 'He cut all layers in one line in order to move more tissue' },
        { id: 'c', text: 'He cut skin and mucosa but spared nerves and vessels' },
        { id: 'd', text: 'He added a second stage to divide a pedicle' },
    ],
    correct: 'c',
    brief: 'He cut the skin and the mucosa separately, then spread the tissue between them bluntly so that most nerves and vessels stay intact.',
    detailed: `Von Bruns had already described full-thickness flaps rotated around the mouth in 1857. Karapandzic kept the movement but preserved most of the nerve and blood supply, so the rebuilt lip can feel and close. [Baker ch. 19]
How it is drawn: incisions run parallel to the lip margin at a constant width, along the mental crease, around the commissure and into the melolabial crease, usually ending level with the ala. [Baker ch. 19]
Pearl: near the commissure the incision runs lateral to the melolabial crease. Following the crease there would make the flap too narrow.`,
    explanationImage: IMG + 'karapandzic-gillies.svg',
    explanationImageAlt: 'Schematic comparing two flaps for the same central lower lip defect. Left: Karapandzic flaps on both sides, with nerves and vessels crossing the incisions intact. Right: a one-sided Gillies flap with a full-thickness cut around the commissure and a second cut down into the upper lip. Original drawing; follows the idea of Baker Figs. 19-30 and 19-49.',
    concepts: ['karapandzic-flap', 'gillies-fan', 'sphincter-repair'],
    skoto: [
        'FPRS/Karapandzic orbicularis oris myocutaneous rotation flaps preserve oral sphincter innervation',
        'FPRS/Gilles fan flaps and Webster-Bernard cheek advancements reconstruct large lower lip defects',
    ],
},

{
    id: 'q35', type: 'mcq', section: 'Large Defects',
    stem: 'Which lip flap keeps most of its own motor and sensory nerves?',
    options: [
        { id: 'a', text: 'Abbe flap' },
        { id: 'b', text: 'Estlander flap' },
        { id: 'c', text: 'Gillies fan flap' },
        { id: 'd', text: 'Karapandzic flap' },
    ],
    correct: 'd',
    brief: 'The Karapandzic flap. Abbe, Estlander and Gillies flaps are cut full thickness and lose nerve supply.',
    detailed: `Nerves and vessels are freed enough to stretch with the flap, so they need not be cut. That gives the best blood supply and keeps the sphincter working. [Baker ch. 19]
Compare: cross-lip flaps recover partly as nerves grow in over about a year. [Baker ch. 19]
Pearl: the cost is a smaller mouth, because the flap borrows lip and adds none.`,
    concepts: ['karapandzic-flap', 'sphincter-repair', 'abbe-flap'],
    skoto: [
        'FPRS/Karapandzic orbicularis oris myocutaneous rotation flaps preserve oral sphincter innervation',
    ],
},

{
    id: 'q36', type: 'mcq', section: 'Large Defects',
    stem: 'What are the main drawbacks of Karapandzic flaps?',
    options: [
        { id: 'a', text: 'Flap loss and a second stage to divide a pedicle' },
        { id: 'b', text: 'Permanent loss of movement and sensation' },
        { id: 'c', text: 'A small mouth (microstomia) and rounded commissures' },
        { id: 'd', text: 'A visible scar on the forearm' },
    ],
    correct: 'c',
    brief: 'A smaller mouth and rounded commissures. Both get worse as the defect gets larger.',
    detailed: `The usual upper limit is a defect of about **two thirds** of the lip. [Baker ch. 19] [CR3] Older patients have looser lips and tolerate more stretching.
Ask about dentures before choosing this flap: the patient must be able to pass them through the new opening. The mouth can be enlarged over weeks with manual stretching or a stretching appliance. [Baker ch. 19]
**Discrepancy:** Ebrahimi allows Karapandzic flaps for defects above two thirds when enough lip remains. [Ebrahimi 2016]`,
    concepts: ['karapandzic-flap'],
    skoto: [
        'FPRS/Karapandzic orbicularis oris myocutaneous rotation flaps preserve oral sphincter innervation',
    ],
},

{
    id: 'q58', type: 'mcq', section: 'Large Defects',
    stem: 'A 78-year-old man with full dentures needs repair of 60% of his lower lip. Which consequence of Karapandzic flaps matters most for him?',
    options: [
        { id: 'a', text: 'Loss of lip sensation' },
        { id: 'b', text: 'The smaller mouth may not let the dentures through' },
        { id: 'c', text: 'A second operation to divide the pedicle' },
        { id: 'd', text: 'Hair growing on the vermilion' },
    ],
    correct: 'b',
    brief: 'The dentures have to pass through the new, smaller opening.',
    detailed: `This does not rule the flap out. Older lips are looser and stretch more, and the opening can be enlarged over weeks by hand or with a stretching appliance. [Baker ch. 19]
Ebrahimi's rule of thumb is that trouble begins when the opening is less than half its original size, especially in people with dentures. [Ebrahimi 2016]`,
    concepts: ['karapandzic-flap'],
},

{
    id: 'q37', type: 'mcq', section: 'Large Defects', rev: 2,
    stem: 'How do the incisions of a Gillies fan flap differ from those of a Karapandzic flap?',
    options: [
        { id: 'a', text: 'Gillies cuts only the skin and spares the nerves and vessels' },
        { id: 'b', text: 'Gillies cuts only the mucosa and leaves the skin attached' },
        { id: 'c', text: 'Gillies is raised under the periosteum of the mandible' },
        { id: 'd', text: 'Gillies is full thickness and also cuts into the opposite lip' },
    ],
    correct: 'd',
    brief: 'The Gillies flap is cut through all layers and includes a near-vertical cut into the opposite lip. It turns on a narrow pedicle at the commissure.',
    detailed: `It moves the rest of the injured lip together with a lateral piece of the opposite lip, like opening a hand-held fan. The cut into the opposite lip resembles the medial incision of an Estlander flap. [Baker ch. 19]
Drawbacks: a blunted commissure, a small mouth when used on both sides, and loss of nerve supply from the full-thickness cuts.
Application: Karapandzic flaps have largely replaced it. [Baker ch. 19]`,
    explanationImage: IMG + 'karapandzic-gillies.svg',
    explanationImageAlt: 'Schematic comparing two flaps for the same central lower lip defect. Left: Karapandzic flaps on both sides, with nerves and vessels crossing the incisions intact. Right: a one-sided Gillies flap with a full-thickness cut around the commissure and a second cut down into the upper lip. Original drawing; follows the idea of Baker Figs. 19-30 and 19-49.',
    concepts: ['gillies-fan', 'karapandzic-flap', 'labial-artery'],
    skoto: [
        'FPRS/Gilles fan flaps and Webster-Bernard cheek advancements reconstruct large lower lip defects',
    ],
},

{
    id: 'q38', type: 'mcq', section: 'Large Defects', rev: 2,
    stem: 'What does the McGregor modification of the Gillies fan flap add, and what does it still not restore?',
    options: [
        { id: 'a', text: 'It adds tissue, but not a complete sphincter or natural vermilion' },
        { id: 'b', text: 'It adds a free graft of mucosa, but it brings no skin with it' },
        { id: 'c', text: 'It spares every nerve, but it does not keep the blood supply' },
        { id: 'd', text: 'It adds a second stage, but no tissue' },
    ],
    correct: 'a',
    brief: 'It brings in tissue from the melolabial area, so the mouth is less tight. The sphincter stays incomplete and the vermilion must still be made.',
    detailed: `Baker describes it for the upper lip and finds it reasonable for a lateral upper lip defect when too little lip remains. Mucosa from the back of the flap may be advanced to make vermilion. Expect contraction, more so if the flap needs a skin graft for lining. [Baker ch. 19]
**Discrepancy:** McGregor's 1983 paper describes the modification for the **lower** lip, for defects of part or all of it. [McGregor 1983] Baker and Cummings Review assign it to the upper lip. [Baker ch. 19] [CR3]`,
    concepts: ['gillies-fan'],
},

// ════════════════ SUBTOTAL AND TOTAL LOSS ════════════════

{
    id: 'q39', type: 'mcq', section: 'Subtotal/Total',
    stem: 'When is Bernard-von Burow or Webster cheek advancement considered?',
    options: [
        { id: 'a', text: 'For a defect of one third of the lip' },
        { id: 'b', text: 'For near-total or total loss of a lip' },
        { id: 'c', text: 'For loss of the vermilion with the muscle still intact' },
        { id: 'd', text: 'For a small skin defect of the upper lip' },
    ],
    correct: 'b',
    brief: 'For very large or total loss of a lip. Tissue is moved in from the cheeks on both sides.',
    detailed: `Bernard and von Burow described it in the 1850s; Webster revised the lower lip design in 1960. [Baker ch. 19]
Skin triangles are removed where the moving cheek would bunch up. Buccal mucosa is raised as a separate layer and folded over the edge to make vermilion. [Baker ch. 19]
Pearl: the cheek incisions should go through skin and subcutaneous tissue only where possible, with muscle spread rather than cut, to protect movement and sensation. [Baker ch. 19]`,
    concepts: ['bernard-burow', 'reconstructive-algorithm'],
    skoto: [
        'FPRS/Gilles fan flaps and Webster-Bernard cheek advancements reconstruct large lower lip defects',
    ],
},

{
    id: 'q40', type: 'mcq', section: 'Subtotal/Total', rev: 2,
    stem: 'For the lower lip, how does the Webster design differ from the Bernard-von Burow design in the triangles removed?',
    options: [
        { id: 'a', text: 'Webster removes no triangles' },
        { id: 'b', text: 'Both remove two triangles, cut through the full thickness of the cheek' },
        { id: 'c', text: 'Webster removes one from the chin; Bernard removes four from the cheeks' },
        { id: 'd', text: 'Webster removes four and spares the chin; Bernard takes one from the chin' },
    ],
    correct: 'd',
    brief: 'Bernard-von Burow: three triangles, two above the commissures and one in the midline of the chin. Webster: four triangles in natural creases, with the chin left alone.',
    detailed: `Webster's design moves the cheek more directly sideways and is less likely to leave the new lip short in the midline. [Baker ch. 19]
The triangles are removed as **skin and subcutaneous tissue**, not through the whole cheek. [Baker ch. 19] [Ebrahimi 2016]
For the upper lip the Bernard-von Burow design also uses four triangles, two beside the nose and two below the commissures. [Baker ch. 19]`,
    explanationImage: IMG + 'bernard-webster.svg',
    explanationImageAlt: 'Schematic comparing two cheek advancements for loss of the whole lower lip. Left, Bernard-von Burow: a triangle above each commissure and one in the midline of the chin. Right, Webster: four triangles in the creases beside the nose and chin, sparing the chin. Original drawing; follows the idea of Baker Figs. 19-55 and 19-56.',
    concepts: ['bernard-burow', 'flap-design'],
},

{
    id: 'q41', type: 'mcq', section: 'Subtotal/Total',
    stem: 'Why is cheek advancement avoided when enough lip tissue is available?',
    options: [
        { id: 'a', text: 'It needs microsurgery' },
        { id: 'b', text: 'Cheek has no sphincter muscle and no vermilion' },
        { id: 'c', text: 'It usually loses its blood supply' },
        { id: 'd', text: 'It cannot be combined with mucosal flaps for lining' },
    ],
    correct: 'b',
    brief: 'Cheek has no orbicularis oris and no vermilion. The new lip opens and closes in a basic way but cannot purse.',
    detailed: `Baker calls function fair at best. Tightness of the new lip makes up for part of the missing sphincter, but whistling and kissing are clearly impaired. [Baker ch. 19]
**Discrepancy:** Ebrahimi places cheek advancement among the main choices for defects above two thirds. Baker prefers a melolabial or temporoparietal scalp flap once lip tissue is not enough. [Ebrahimi 2016] [Baker ch. 19]`,
    concepts: ['bernard-burow', 'sphincter-repair'],
},

{
    id: 'q42', type: 'mcq', section: 'Subtotal/Total',
    stem: 'A nasolabial (melolabial) flap replaces a full-thickness piece of lip. What sets its width, and what else must be supplied?',
    options: [
        { id: 'a', text: 'Horizontal width of the defect; nothing else' },
        { id: 'b', text: 'Vertical height of the lip; lining and vermilion' },
        { id: 'c', text: 'Twice the width of the defect; a tendon sling' },
        { id: 'd', text: 'Distance between the commissures; bone' },
    ],
    correct: 'b',
    brief: 'The vertical height of the lip sets the width. The flap is only skin and fat, so lining and vermilion must be added.',
    detailed: `Lining is a buccal mucosal flap [Luce 2017] or a skin graft on the deep surface. [Baker ch. 19]
**Discrepancy:** Luce makes the flap equal to the height of the lip. Baker makes it wider than the defect is high, because both flap and graft contract. [Luce 2017] [Baker ch. 19]
Pearl: the blood supply is random. A long flap, smoking or previous radiation raises the risk of loss, and raising the flap in two stages is an option. [Baker ch. 19]`,
    concepts: ['nasolabial-flap'],
},

{
    id: 'q59', type: 'mcq', section: 'Subtotal/Total',
    stem: 'A man with a mustache loses his whole upper lip. Which regional flap can carry hair to hide the repair, and what supplies it?',
    options: [
        { id: 'a', text: 'Deltopectoral flap; internal mammary perforators' },
        { id: 'b', text: 'Temporoparietal scalp flap; superficial temporal artery' },
        { id: 'c', text: 'Paramedian forehead flap; supratrochlear artery' },
        { id: 'd', text: 'Submental island flap; submental branch of the facial artery' },
    ],
    correct: 'b',
    brief: 'The temporoparietal scalp flap, on the posterior branch of the superficial temporal artery.',
    detailed: `A strip of scalp is lined with a skin graft and swung to the lip. The pedicle usually stays attached for at least 3 weeks. For a whole lip, raising it in two stages is preferred, to protect the tip. [Baker ch. 19]
Limits: it does not move, so it suits the upper lip better than the lower, and the hair makes it a poor match for most women. [Baker ch. 19]
Pearl: it leaves the other lip and the cheeks untouched, one reason Baker prefers it to cheek advancement.`,
    concepts: ['temporoparietal-flap'],
},

{
    id: 'q43', type: 'mcq', section: 'Subtotal/Total',
    stem: 'When is a free flap used for the lip, and which one is most often chosen?',
    options: [
        { id: 'a', text: 'For any defect over one third; anterolateral thigh with gracilis' },
        { id: 'b', text: 'When local tissue is not enough; radial forearm' },
        { id: 'c', text: 'For commissure defects only; fibula' },
        { id: 'd', text: 'For every upper lip defect; latissimus dorsi' },
    ],
    correct: 'b',
    brief: 'When local tissue is not enough. The radial forearm flap is thin and pliable, and the palmaris longus tendon can be taken with it as a sling.',
    detailed: `Baker calls single-stage free flap repair the current trend for total lip loss. [Baker ch. 19] Previous radiation or too little neighbouring tissue also favours it. [Ebrahimi 2016]
Limits: the flap has little or no movement and tends to sag, mostly in the lower lip. [Baker ch. 19] The tendon sling is there to counter that.
Alternative: the anterolateral thigh flap, whose donor site can usually be closed directly. [Ebrahimi 2016]`,
    concepts: ['free-flap-lip', 'reconstructive-algorithm'],
    skoto: [
        'FPRS/Near-total lip reconstruction combines functional local muscle flaps with microvascular free flaps',
        'FPRS/Gilles fan flaps and Webster-Bernard cheek advancements reconstruct large lower lip defects',
        'Head_and_Neck/The radial forearm free flap provides thin, pliable fasciocutaneous tissue for oral and pharyngeal defects',
    ],
},

{
    id: 'q44', type: 'mcq', section: 'Subtotal/Total',
    stem: 'In a radial forearm flap for the lower lip, where is the palmaris longus tendon anchored, and what does it do?',
    options: [
        { id: 'a', text: 'The mandible on both sides; it restores chewing strength' },
        { id: 'b', text: 'Both modioli and upper lip muscle; it holds the lip up' },
        { id: 'c', text: 'The masseter on both sides; it opens the mouth' },
        { id: 'd', text: 'The nasal spine; it lifts the upper lip during speech' },
    ],
    correct: 'b',
    brief: 'The tendon is passed through the modiolus on each side and fixed under tension to the orbicularis of the upper lip. It supports the new lip and helps keep the mouth sealed.',
    detailed: `The modiolus is the point beside each commissure where the facial muscles meet. This anchoring was used in 12 patients. [Jeng 2004] An earlier series of 4 total lip and chin repairs reported a good seal and no drooling with a palmaris sling. [Sadove 1991]
**Caveat:** both are small series without a comparison group.
Check for the tendon before planning on it. Pooled clinical studies find it absent in about 20% of people, with wide variation between populations. [Yammine 2013] Bedside tests probably overcount absence, so consider imaging before giving up on it. [Pękala 2017]`,
    concepts: ['free-flap-lip', 'labial-artery'],
    skoto: [
        'FPRS/Near-total lip reconstruction combines functional local muscle flaps with microvascular free flaps',
    ],
},

// ════════════════ CASES ════════════════

{
    id: 'q45', type: 'mcq', section: 'Cases',
    stem: 'A 68-year-old farmer has a 2.5 cm ulcerated squamous cell carcinoma of the central lower lip. Which parts of the neck need evaluation?',
    options: [
        { id: 'a', text: 'Only the side the tumor leans toward' },
        { id: 'b', text: 'Submental and submandibular nodes, and both sides of the neck' },
        { id: 'c', text: 'None; lower lip cancer does not spread to nodes' },
        { id: 'd', text: 'Only the side opposite the tumor' },
    ],
    correct: 'b',
    brief: 'Both sides. The central lower lip drains to submental nodes, which empty to the right and the left.',
    detailed: `The drainage pattern comes from cadaver injection. [Jin 1991] In patients, level I is the most common first site, and facial nodes above the mandible can also be the first site in lower lip cancer. [Liu 2026]
**Caveat:** sentinel node biopsy found every metastasis in lower lip tumors in that study, but only a handful of patients had metastases, so the true accuracy is uncertain. [Liu 2026]`,
    concepts: ['case-lower-lip-scc', 'lymphatic-drainage', 'lip-cancer'],
},

{
    id: 'q46', type: 'mcq', section: 'Cases',
    stem: '(Same patient, central lower lip cancer.) Excision leaves a full-thickness central defect of 55% of the lower lip. Both commissures are intact. Which option fits best?',
    options: [
        { id: 'a', text: 'Direct closure' },
        { id: 'b', text: 'Abbe flap' },
        { id: 'c', text: 'Estlander flap' },
        { id: 'd', text: 'Bernard-von Burow cheek advancement' },
    ],
    correct: 'b',
    brief: 'An Abbe flap. The defect is too wide to close directly, it spares the commissures, and enough lip remains to avoid using cheek.',
    detailed: `1. **Size:** 55% is above the limit for direct closure in every source used here (one third to one half).
2. **Commissure:** spared, so an Abbe rather than an Estlander flap.
3. **Width:** about half the defect, roughly 27% of the lower lip width. The rest closes by advancing the lip on both sides. [Baker ch. 19]
Karapandzic flaps, not listed here, are the main alternative. They keep nerves and take one stage but narrow the mouth more. Baker describes the choice between the two as a judgement about the likely result. [Baker ch. 19]`,
    concepts: ['case-lower-lip-scc', 'commissure-decision', 'reconstructive-algorithm'],
    skoto: [
        'FPRS/Abbe and Estlander cross-lip flaps are pedicled on the labial artery to repair lip defects',
    ],
},

{
    id: 'q47', type: 'mcq', section: 'Cases',
    stem: '(Same patient.) Six months after the Abbe flap he cannot whistle, and he cannot feel warmth in the flap. What should he be told?',
    options: [
        { id: 'a', text: 'The loss is permanent, because the nerves were cut' },
        { id: 'b', text: 'This is expected; recovery continues through about a year' },
        { id: 'c', text: 'He needs a nerve transfer now' },
        { id: 'd', text: 'The pedicle was divided too early' },
    ],
    correct: 'b',
    brief: 'Recovery is still under way. Warmth is the last sensation to return, at about 9 months, and muscle activity improves through the first year.',
    detailed: `Order of return: pain (2 months), touch (3), cold (6), warmth (9). [Baker ch. 19]
Do not promise full movement. Some patients keep a weak segment, and leakage of liquids is more likely in older patients and those without teeth. [Baker ch. 19]`,
    concepts: ['case-lower-lip-scc', 'abbe-flap', 'sphincter-repair'],
},

{
    id: 'q48', type: 'mcq', section: 'Cases',
    stem: 'A 72-year-old woman has a recurrent basal cell carcinoma removed from the right lower lip. The full-thickness defect is 45% of the lip and includes the right commissure. Which cross-lip flap repairs it in one stage?',
    options: [
        { id: 'a', text: 'Abbe flap' },
        { id: 'b', text: 'Estlander flap' },
        { id: 'c', text: 'Cross-lip mucosal flap' },
        { id: 'd', text: 'Extended Abbe flap' },
    ],
    correct: 'b',
    brief: 'The Estlander flap. It fills the lateral lip and makes a new commissure in one operation.',
    detailed: `An Abbe flap is made for defects that spare the commissure and needs a second stage. [Baker ch. 19]
Alternative: Karapandzic flaps of unequal length can also repair a half-lip defect that involves the commissure; Baker illustrates one. Most of the tissue then comes from the longer flap of the remaining lower lip. [Baker ch. 19]`,
    concepts: ['case-commissure-defect', 'estlander-flap', 'commissure-decision'],
    skoto: [
        'FPRS/Abbe and Estlander cross-lip flaps are pedicled on the labial artery to repair lip defects',
        'FPRS/Oral commissure reconstruction balances single-stage Estlander transpositions against staged commissuroplasty to prevent microstomia and incontinence',
    ],
},

{
    id: 'q49', type: 'mcq', section: 'Cases',
    stem: '(Same patient.) Six months after the Estlander flap, the right corner of the mouth is rounded. She is otherwise healed and wants it improved. What is the next step?',
    options: [
        { id: 'a', text: 'Repeat the Estlander flap' },
        { id: 'b', text: 'Wait; the corner sharpens by itself' },
        { id: 'c', text: 'Commissuroplasty on the right' },
        { id: 'd', text: 'Round off the left corner to match' },
    ],
    correct: 'c',
    brief: 'Commissuroplasty. A rounded corner is expected after this flap and does not mean the first operation failed.',
    detailed: `In the simple method, a horizontal cut lengthens the mouth to match the other side and mucosa is advanced over the edges. [Baker ch. 19]
Timing: Baker shows it done 6 months after the flap. No source read here compares different intervals.
Tell her that revision improves the corner but does not fully restore a natural one. [Baker ch. 19]`,
    concepts: ['case-commissure-defect', 'estlander-flap'],
    skoto: [
        'FPRS/Oral commissure reconstruction balances single-stage Estlander transpositions against staged commissuroplasty to prevent microstomia and incontinence',
    ],
},

{
    id: 'q50', type: 'mcq', section: 'Cases',
    stem: 'A 75-year-old man loses 80% of the lower lip to squamous cell carcinoma. He has had no radiation, his cheeks are lax, and he is not fit for a free flap. Which listed option can rebuild the lip?',
    options: [
        { id: 'a', text: 'Two Abbe flaps' },
        { id: 'b', text: 'Bilateral Karapandzic flaps' },
        { id: 'c', text: 'Cheek advancement with mucosal flaps' },
        { id: 'd', text: 'Direct closure in layers' },
    ],
    correct: 'c',
    brief: 'Cheek advancement. At 80%, using only the remaining lip would leave the mouth too small.',
    detailed: `Karapandzic flaps reach about two thirds of the lip. [Baker ch. 19] [CR3] Lax cheeks without radiation make advancement possible.
**Discrepancy:** Baker would first consider a melolabial or temporoparietal scalp flap, and names a free radial forearm flap as the trend for total loss. He finds that cheek advancement gives crude function. Ebrahimi lists Karapandzic or cheek advancement when neighbouring tissue is sufficient, and a free flap when it is not. [Baker ch. 19] [Ebrahimi 2016]`,
    concepts: ['case-near-total', 'bernard-burow', 'reconstructive-algorithm'],
    skoto: [
        'FPRS/Gilles fan flaps and Webster-Bernard cheek advancements reconstruct large lower lip defects',
    ],
},

{
    id: 'q51', type: 'mcq', section: 'Cases',
    stem: '(Same patient.) Six months after cheek advancement, food and liquids leak from his mouth. Why?',
    options: [
        { id: 'a', text: 'The mental nerve was cut, so he cannot feel liquid on the new lip' },
        { id: 'b', text: 'Cheek contains no orbicularis oris, so there is no sphincter' },
        { id: 'c', text: 'The mouth has become too small' },
        { id: 'd', text: 'The mucosal flap has contracted' },
    ],
    correct: 'b',
    brief: 'Cheek brings skin, fat and mucosa but no orbicularis oris, so the new lip cannot tighten around food or liquid.',
    detailed: `Seal depends on the tightness of the repair. Mouth opening and closing can be acceptable while pursing is lost. [Baker ch. 19]
Compare: Karapandzic flaps keep innervated muscle, and an Abbe flap brings muscle that can regain nerve supply.`,
    concepts: ['case-near-total', 'bernard-burow', 'free-flap-lip'],
},

{
    id: 'q52', type: 'mcq', section: 'Cases',
    stem: '(Different patient.) An 80% lower lip defect follows radiation to the lower face, and the cheeks are scarred. Which reconstruction fits best?',
    options: [
        { id: 'a', text: 'Latissimus dorsi flap alone' },
        { id: 'b', text: 'Bernard-von Burow cheek advancement with mucosal flaps' },
        { id: 'c', text: 'Radial forearm free flap with a palmaris longus sling' },
        { id: 'd', text: 'Bilateral melolabial flaps' },
    ],
    correct: 'c',
    brief: 'A radial forearm free flap with a palmaris longus sling. It brings tissue from outside the radiated field.',
    detailed: `Local flaps with a random blood supply, such as melolabial flaps, are more likely to die in radiated skin. [Baker ch. 19] Previous radiation is a reason to choose a free flap. [Ebrahimi 2016]
In 12 patients, 8 of them with more than 80% of the lower lip removed, the tendon was passed through both modioli and fixed to the upper lip muscle. At one year all kept a seal at rest and an adequate one while eating. [Jeng 2004] Three of the four patients in an earlier series tolerated radiotherapy after the repair. [Sadove 1991]
Pearl: test for the palmaris longus before surgery; it is absent in a sizeable minority. [Yammine 2013]`,
    concepts: ['case-near-total', 'free-flap-lip', 'reconstructive-algorithm'],
    skoto: [
        'FPRS/Near-total lip reconstruction combines functional local muscle flaps with microvascular free flaps',
        'FPRS/Gilles fan flaps and Webster-Bernard cheek advancements reconstruct large lower lip defects',
        'Head_and_Neck/The radial forearm free flap provides thin, pliable fasciocutaneous tissue for oral and pharyngeal defects',
    ],
},

];

const __mod = { meta, DOMAINS, CONCEPTS, ITEMS };
window.__MCQ_MODULE = __mod;
(window.QUIZ_MODULES = window.QUIZ_MODULES || {})['lip-reconstruction'] = __mod;
})();
