(function () {
/* =================================================================
   Sphenopalatine Artery Ligation
   Quiz · Rhinology Module
   ================================================================= */
/* Companion question module of the Interactive learning guide `spa-ligation`.
   Concept keys match the guide's section ids, so every drill row resolves one
   to one. Source disagreements: plans/2026-12-23-spa-ligation-source-conflicts.md.

   Draft: the owner verifies. */

const IMG = 'images/quiz/spa-ligation/';
const ABS = ' (abstract read, not the full paper)';

const meta = {
    title: 'Sphenopalatine\nArtery Ligation',
    subtitle:
        'Rapid-fire questions for the operation: find the bleeder, choose ligation or not, expose the foramen, seal every branch, and know the next artery. Each concept matches a section of the Interactive learning guide.',
    kicker: 'Rhinology Module',
    id: 'spa-ligation',
    sources: [
        // full text read
        'Man LX, Fakhri S, Luong AU, Citardi MJ. Sphenopalatine/internal maxillary artery ligation. In: Atlas of Endoscopic Sinus and Skull Base Surgery, 2nd ed. Elsevier, 2019, Ch. 3 (text read; figures not checked) [Man 2019]',
        'Naidoo Y, Wormald PJ. Endoscopic and open anterior/posterior ethmoid artery ligation. In: Atlas of Endoscopic Sinus and Skull Base Surgery, 2nd ed. Elsevier, 2019, Ch. 4 (text read; figures not checked) [Naidoo 2019]',
        'McClurg SW, Carrau R. Endoscopic management of posterior epistaxis: a review. Acta Otorhinolaryngol Ital 2014;34:1–8. PMID 24711676 [McClurg 2014]',
        'Kosugi EM, Balsalobre L, Mangussi-Gomes J, et al. Breaking paradigms in severe epistaxis: the importance of looking for the S-point. Braz J Otorhinolaryngol 2018;84:290–297. doi:10.1016/j.bjorl.2017.12.007 [Kosugi 2018]',
        'Pop SS, Tiple C, Stamate MC, et al. Endoscopic sphenopalatine artery cauterization in the management of recurrent posterior epistaxis. Medicina 2023;59:1128. doi:10.3390/medicina59061128 [Pop 2023]',
        'Dispenza F, Lorusso F, Di Vincenzo SA, et al. Management of uncontrolled/recurrent epistaxis by ligation or cauterization of the sphenopalatine artery: a scoping review. Eur Arch Otorhinolaryngol 2024;281:6229–6238. doi:10.1007/s00405-024-08852-1 [Dispenza 2024]',
        // abstract only: guidelines, trials, reviews
        'Tunkel DE, Anne S, Payne SC, et al. Clinical practice guideline: nosebleed (epistaxis). Otolaryngol Head Neck Surg 2020;162:S1–S38. doi:10.1177/0194599819890327' + ABS + ' [Tunkel 2020]',
        'Faughnan ME, Mager JJ, Hetts SW, et al. Second international guidelines for the diagnosis and management of hereditary hemorrhagic telangiectasia. Ann Intern Med 2020;173:989–1001. doi:10.7326/M20-1443' + ABS + ' [Faughnan 2020]',
        'Saraceni Neto P, Nunes LMA, Caparroz FA, et al. Resection of the ethmoidal crest in sphenopalatine artery surgery. Int Forum Allergy Rhinol 2017;7:87–90. doi:10.1002/alr.21832' + ABS + ' [Saraceni Neto 2017]',
        'Moshaver A, Harris JR, Liu R, et al. Early operative intervention versus conventional treatment in epistaxis: randomized prospective trial. J Otolaryngol 2004;33:185–188. doi:10.2310/7070.2004.00185' + ABS + ' [Moshaver 2004]',
        'Kitamura T, Takenaka Y, Takeda K, et al. Sphenopalatine artery surgery for refractory idiopathic epistaxis: systematic review and meta-analysis. Laryngoscope 2019;129:1731–1736. doi:10.1002/lary.27767' + ABS + ' [Kitamura 2019]',
        'Swords C, Patel A, Smith ME, et al. Surgical and interventional radiological management of adult epistaxis: systematic review. J Laryngol Otol 2017;131:1108–1130. doi:10.1017/S0022215117002079' + ABS + ' [Swords 2017]',
        // abstract only: cohorts and reports
        'Alani A, Anisman EJ, Bitner BF, et al. Modified endoscopic sphenopalatine artery ligation technique reduces persistent epistaxis. Laryngoscope 2026;136:4712–4718. doi:10.1002/lary.70640' + ABS + ' [Alani 2026]',
        'de Bonnecaze G, Gallois Y, Bonneville F, et al. Transnasal endoscopic sphenopalatine artery ligation compared with embolization for intractable epistaxis: a long-term analysis. Am J Rhinol Allergy 2018;32:188–193. doi:10.1177/1945892418768584' + ABS + ' [de Bonnecaze 2018]',
        'Sylvester MJ, Chung SY, Guinand LA, et al. Arterial ligation versus embolization in epistaxis management: counterintuitive national trends. Laryngoscope 2017;127:1017–1020. doi:10.1002/lary.26452' + ABS + ' [Sylvester 2017]',
        'Nouraei SAR, Maani T, Hajioff D, et al. Outcome of endoscopic sphenopalatine artery occlusion for intractable epistaxis: a 10-year experience. Laryngoscope 2007;117:1452–1456. doi:10.1097/MLG.0b013e318065b86f' + ABS + ' [Nouraei 2007]',
        'Hey SY, Koo Ng NKF, McGarry GW. Endoscopic sphenopalatine artery ligation: general applicability in a teaching unit. Ear Nose Throat J 2019;98:85–88. doi:10.1177/0145561319828675' + ABS + ' [Hey 2019]',
        'McDermott AM, O’Cathain E, Carey BW, et al. Sphenopalatine artery ligation for epistaxis: factors influencing outcome and impact of timing of surgery. Otolaryngol Head Neck Surg 2016;154:547–552. doi:10.1177/0194599815620134' + ABS + ' [McDermott 2016]',
        'Snyderman CH, Goldman SA, Carrau RL, et al. Endoscopic sphenopalatine artery ligation is an effective method of treatment for posterior epistaxis. Am J Rhinol 1999;13:137–140. doi:10.2500/105065899782106805' + ABS + ' [Snyderman 1999]',
        'Chitsuthipakorn W, Seresirikachorn K, Kanjanawasee D, et al. Endoscopic sphenopalatine foramen cauterization is an effective treatment modification of endoscopic sphenopalatine artery ligation for intractable posterior epistaxis. Eur Arch Otorhinolaryngol 2020;277:2463–2467. doi:10.1007/s00405-020-06005-8' + ABS + ' [Chitsuthipakorn 2020]',
        'Asanau A, Timoshenko AP, Vercherin P, et al. Sphenopalatine and anterior ethmoidal artery ligation for severe epistaxis. Ann Otol Rhinol Laryngol 2009;118:639–644. doi:10.1177/000348940911800907' + ABS + ' [Asanau 2009]',
        'Howe DJ, Wazir U, Skinner DW. Outcomes of endoscopic sphenopalatine artery ligation for epistaxis: a five-year series from a single institution. Ear Nose Throat J 2012;91:70–72. doi:10.1177/014556131209100209' + ABS + ' [Howe 2012]',
        'Loures CN, Castro TC, Luz-Matsumoto GR, et al. Systematic endoscopic assessment of bleeding sites in severe epistaxis: the role of the S-point and the superior epistaxis. Rhinology 2020;58:477–481. doi:10.4193/Rhin19.466' + ABS + ' [Loures 2020]',
        'Vovolinis NK, Panousopoulos VT, Kyrodimos E, et al. The importance of the anterior ethmoidal artery in idiopathic epistaxis: a retrospective study. Eur Arch Otorhinolaryngol 2025;282:4691–4697. doi:10.1007/s00405-025-09624-1' + ABS + ' [Vovolinis 2025]',
        'Elsheikh E, El-Anwar MW. Septal perforation and bilateral partial middle turbinate necrosis after bilateral sphenopalatine artery ligation. J Laryngol Otol 2013;127:1025–1027. doi:10.1017/S0022215113001904' + ABS + ' [Elsheikh 2013]',
        'Zhou HW, Foulsham W, Rossin EJ. Central retinal artery occlusion after sphenopalatine artery embolization: a case report and review of the literature. Retin Cases Brief Rep 2026;20:132–135. doi:10.1097/ICB.0000000000001689' + ABS + ' [Zhou 2026]',
        // abstract only: cadaver anatomy
        'Bolger WE, Borgie RC, Melder P. The role of the crista ethmoidalis in endoscopic sphenopalatine artery ligation. Am J Rhinol 1999;13:81–86. doi:10.2500/105065899782106814' + ABS + ' [Bolger 1999]',
        'Simmen DB, Raghavan U, Briner HR, et al. The anatomy of the sphenopalatine artery for the endoscopic sinus surgeon. Am J Rhinol 2006;20:502–505. doi:10.2500/ajr.2006.20.2928' + ABS + ' [Simmen 2006]',
        'Pádua FGM, Voegels RL. Severe posterior epistaxis-endoscopic surgical anatomy. Laryngoscope 2008;118:156–161. doi:10.1097/MLG.0b013e31815708d0' + ABS + ' [Pádua 2008]',
        'Gras-Cabrerizo JR, Ademá-Alcover JM, Gras-Albert JR, et al. Anatomical and surgical study of the sphenopalatine artery branches. Eur Arch Otorhinolaryngol 2014;271:1947–1951. doi:10.1007/s00405-013-2825-1' + ABS + ' [Gras-Cabrerizo 2014]',
        'Alherabi A, Marglani O, Herzallah IR, et al. Endoscopic localization of the sphenopalatine foramen: do measurements matter? Eur Arch Otorhinolaryngol 2014;271:2455–2460. doi:10.1007/s00405-014-2881-1' + ABS + ' [Alherabi 2014]',
        'Eördögh M, Grimm A, Gawish I, et al. Anatomy of the sphenopalatine artery and its implications for transnasal neurosurgery. Rhinology 2018;56:82–88. doi:10.4193/Rhin17.181' + ABS + ' [Eördögh 2018]',
        // not a primary source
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
    'find-bleeder':  { label: 'Find the Bleeder',           domain: 'why' },
    'who-operates':  { label: 'Ligate or Embolize',         domain: 'why' },
    'anatomy':       { label: 'Branches & Foramen',         domain: 'why' },

    'see':           { label: 'A Dry View',                 domain: 'steps' },
    'expose':        { label: 'Incision & Flap',            domain: 'steps' },
    'crest':         { label: 'The Crest',                  domain: 'steps' },
    'control':       { label: 'Seal Every Branch',          domain: 'steps' },

    'bailout':       { label: 'Trouble in the Room',        domain: 'backup' },
    'aftercare':     { label: 'Trouble Afterwards',         domain: 'backup' },
    'defend':        { label: 'The Evidence',               domain: 'backup' },

    'case-rebleed':  { label: 'Case: Bleeding Again',       domain: 'synthesis' },
};

const ITEMS = [
    // ------------------------------------------------------------ Why operate
    {
        id: 'q1', type: 'recall', section: 'Why Operate',
        stem: 'You are called for a "posterior" nosebleed. Nobody has seen the source. How do you examine the nose so that you do not miss a point you could cauterize?',
        answer: '**Before decongestant**, at a **normal blood pressure**.\nBoth sides, in a **fixed order**.\nInclude **high on the septum**, level with the front of the middle turbinate, pressing a bulky septal body aside.\nIf you find a point, cauterize it.',
        brief: 'Look first, shrink later, and look high.',
        detailed: 'Shrinking the nose and lowering the pressure both hide the S-point [Kosugi 2018]. When 53 noses were examined in a fixed order, a site was found in about 70% [Loures 2020].\n\nApplication: a seen point can turn an artery ligation into a single touch of cautery.\n\nPearl: "posterior" is often a word for **not seen**.',
        explanationImage: IMG + 'septum-sites.svg',
        explanationImageAlt: 'Septum with the Little area in front, the S-point high up and the posterior territory (schematic)',
        concepts: ['find-bleeder'],
    },
    {
        id: 'q2', type: 'mcq', section: 'Why Operate',
        stem: 'Where is the S-point, and which artery feeds it?',
        options: [
            { id: 'a', text: 'Lower septum just inside the nostril, superior labial artery branches' },
            { id: 'b', text: 'Upper septum behind the septal body, anterior ethmoid artery' },
            { id: 'c', text: 'Back of the inferior meatus, sphenopalatine artery' },
            { id: 'd', text: 'Front wall of the sphenoid, posterior septal artery' },
        ],
        correct: 'b',
        brief: 'High on the septum, level with the axilla of the middle turbinate, on the ethmoid supply.',
        detailed: 'It pulses sideways and the blood runs back, so it looks posterior [Kosugi 2018]. The supply comes from the ophthalmic artery, so a perfect sphenopalatine ligation leaves it bleeding.\n\nThe others are real bleeding sites with different feeders.\n\nPearl: high source, **internal carotid** supply.',
        explanationImage: IMG + 'septum-ethmoid.svg',
        explanationImageAlt: 'Ethmoid arteries descending from the skull base onto the upper septum (schematic)',
        concepts: ['find-bleeder'],
    },
    {
        id: 'q3', type: 'mcq', section: 'Why Operate',
        stem: 'Which patient needs imaging before anyone plans a sphenopalatine ligation?',
        options: [
            { id: 'a', text: 'A 70-year-old who bled through a posterior pack last night' },
            { id: 'b', text: 'A 58-year-old who bled as soon as the pack was removed' },
            { id: 'c', text: 'A 15-year-old boy with one-sided blockage and bleeding' },
            { id: 'd', text: 'A 64-year-old with high blood pressure and a third packing' },
        ],
        correct: 'c',
        brief: 'Young male, one side blocked, bleeding: angiofibroma until imaging says otherwise.',
        detailed: 'This tumor arises beside the sphenopalatine foramen, exactly where you would cut [McClurg 2014]. The other three are ordinary refractory posterior bleeds. CT is not essential for them [Man 2019].\n\nApplication: numb cheek or double vision earns the same pause.\n\nPearl: **blockage plus bleeding on one side** is a mass question.',
        concepts: ['who-operates'],
    },
    {
        id: 'q4', type: 'recall', section: 'Why Operate',
        stem: 'When would you choose embolization over ligation, and when is embolization a poor choice?',
        answer: '**Choose it for:** a patient who cannot have a general anesthetic, a suspected pseudoaneurysm, or a failed sound ligation.\n**Poor choice for:** severe carotid disease, an external carotid or maxillary artery already tied, or bleeding from the ethmoid arteries.',
        brief: 'Unfit, pseudoaneurysm or failed surgery: yes. Bad carotids, tied vessel or ethmoid source: no.',
        detailed: 'The contraindications are from [McClurg 2014]. Success looks alike in unrandomized comparison, 75% each at one year [de Bonnecaze 2018].\n\nCaveat: the 2020 guideline names both options and does not rank them [Tunkel 2020].\n\nPearl: embolization needs an **open road** from the groin or wrist to the maxillary artery.',
        concepts: ['who-operates'],
    },
    {
        id: 'q5', type: 'mcq', section: 'Why Operate',
        stem: 'A stable patient on apixaban has a steady ooze. Compression has failed. What fits the 2020 guideline best?',
        options: [
            { id: 'a', text: 'Local treatment with resorbable packing before reversing the drug' },
            { id: 'b', text: 'Immediate reversal of the drug, then a non-resorbable pack' },
            { id: 'c', text: 'Sphenopalatine ligation tonight, with no attempt at packing' },
            { id: 'd', text: 'Embolization first, because surgery is contraindicated' },
        ],
        correct: 'a',
        brief: 'Local measures first, resorbable material, reversal only if life is at risk.',
        detailed: 'Both parts are guideline statements [Tunkel 2020]. Taking out a resorbable pack does not tear the lining again, because nobody takes it out.\n\nIf packing fails, surgery is not forbidden, but anticoagulation tripled the odds of persistent bleeding in one cohort [Alani 2026].\n\nPearl: treat the **nose** before you treat the **drug**.',
        concepts: ['who-operates'],
    },
    {
        id: 'q6', type: 'mcq', section: 'Why Operate',
        stem: 'Why is the anterior ethmoid artery not embolized?',
        options: [
            { id: 'a', text: 'It is too small to be seen on an angiogram' },
            { id: 'b', text: 'It clots on its own once the pressure falls' },
            { id: 'c', text: 'It supplies the palate, which would die' },
            { id: 'd', text: 'It arises from the ophthalmic artery' },
        ],
        correct: 'd',
        brief: 'Same parent vessel as the retina.',
        detailed: 'Material placed there can reach the central retinal artery. Vision loss has been reported even after embolizing the sphenopalatine artery [Zhou 2026].\n\nApplication: a proven ethmoid bleed is a surgical problem, usually through an external incision [Naidoo 2019].\n\nPearl: **ethmoid means ophthalmic, and ophthalmic means eye.**',
        concepts: ['who-operates', 'bailout'],
    },
    {
        id: 'q7', type: 'recall', section: 'Why Operate',
        stem: 'Trace the blood from the external carotid artery to the back of the septum. Name each stop.',
        answer: '1. External carotid.\n2. Internal maxillary.\n3. Pterygopalatine fossa.\n4. Sphenopalatine foramen, behind the crista ethmoidalis.\n5. Posterior septal artery, across the face of the sphenoid below its ostium.\n6. Septum.',
        brief: 'Carotid, maxillary, fossa, foramen, face of the sphenoid, septum.',
        detailed: 'The lateral nasal branches leave at the foramen for the turbinates [Man 2019].\n\nApplication: each stop is a place to seal the vessel. If you lose it at one, move one stop upstream.\n\nPearl: opening the sphenoid **downward** from its ostium can cut the septal branch.',
        explanationImage: IMG + 'wall-arteries.svg',
        explanationImageAlt: 'Lateral nasal wall with sphenopalatine and ethmoid branches (schematic)',
        concepts: ['anatomy'],
    },
    {
        id: 'q8', type: 'mcq', section: 'Why Operate',
        stem: 'In cadaver studies, where did the crista ethmoidalis nearly always sit?',
        options: [
            { id: 'a', text: 'Just behind the foramen' },
            { id: 'b', text: 'Just in front of the foramen' },
            { id: 'c', text: 'On the roof of the sphenoid' },
            { id: 'd', text: 'At the front of the inferior turbinate' },
        ],
        correct: 'b',
        brief: 'Crest first, foramen right behind it.',
        detailed: 'It was directly in front in 21 of 22 sides [Bolger 1999] and in 98% of 122 sides [Pádua 2008].\n\nThe ridge can also block your view of the foramen, which is why it is often removed.\n\nPearl: the crest is both the **signpost** and the **gate**.',
        explanationImage: IMG + 'wall-foramen.svg',
        explanationImageAlt: 'Foramen at the back end of the middle turbinate with the crest just in front (schematic)',
        concepts: ['anatomy', 'crest'],
    },
    {
        id: 'q9', type: 'mcq', section: 'Why Operate',
        stem: 'One clip sits well across one vessel at the foramen. Why is that often not enough?',
        options: [
            { id: 'a', text: 'Clips placed on this artery usually dissolve within a few days' },
            { id: 'b', text: 'The vein beside the artery is usually the true source' },
            { id: 'c', text: 'Most sides have several branches at or just past the foramen' },
            { id: 'd', text: 'The artery normally regrows through the clip' },
        ],
        correct: 'c',
        brief: 'Two or more branches in 97% of sides.',
        detailed: 'Three or more in 67% and four or more in 35% of 75 sides, counted medial to the crest [Simmen 2006]. A second foramen was present in 10% of 122 sides [Pádua 2008] and in 3 of 16 [Alherabi 2014].\n\nCaveat: papers that count **at** the foramen report a single trunk in about two thirds.\n\nPearl: ask where they counted before you quote a number.',
        explanationImage: IMG + 'close-branches.svg',
        explanationImageAlt: 'Trunk at the foramen dividing into lateral nasal and posterior septal branches (schematic)',
        concepts: ['anatomy', 'control'],
    },
    // ------------------------------------------------------------ Critical steps
    {
        id: 'q10', type: 'recall', section: 'Critical Steps',
        stem: 'The patient is asleep with the pack still in. List what you do to get a dry view, in order.',
        answer: '1. Head up, at least 15 degrees.\n2. Greater palatine block through the mouth.\n3. Pack out, clear clot, **look** at normal pressure.\n4. Oxymetazoline pledgets.\n5. Warm water irrigation.\n6. Bipolar and clips ready.',
        brief: 'Head, block, look, shrink, warm water, tools.',
        detailed: 'The block, pledgets and 50 °C water are from [Man 2019], the 15 degrees from [Pop 2023], and looking before decongesting from [Kosugi 2018]. No source gives this exact order: it is put together here [Reasoning].\n\nPearl: the step people skip is the **look**.',
        concepts: ['see'],
    },
    {
        id: 'q11', type: 'mcq', section: 'Critical Steps',
        stem: 'Where does the mucosal incision go?',
        options: [
            { id: 'a', text: 'Horizontal, along the upper border of the inferior turbinate' },
            { id: 'b', text: 'Vertical, at the front attachment of the middle turbinate' },
            { id: 'c', text: 'Curved, over the front wall of the sphenoid' },
            { id: 'd', text: 'Vertical, just in front of the middle turbinate’s back end' },
        ],
        correct: 'd',
        brief: 'Vertical, about 1 cm in front of the back attachment, on firm palatine bone.',
        detailed: 'Press from front to back: the wall of the maxillary sinus gives, the palatine bone does not. Cut on the firm part [Man 2019].\n\nApplication: too far forward puts you in the sinus; too far back puts you on the artery.\n\nPearl: **soft is sinus, hard is home.**',
        explanationImage: IMG + 'wall-incision.svg',
        explanationImageAlt: 'Vertical incision in front of the back of the middle turbinate, with the flap raised backward (schematic)',
        concepts: ['expose'],
    },
    {
        id: 'q12', type: 'mcq', section: 'Critical Steps',
        stem: 'In which plane is the flap raised?',
        options: [
            { id: 'a', text: 'Under the periosteum, on bare bone' },
            { id: 'b', text: 'Under the mucosa, above the periosteum' },
            { id: 'c', text: 'Inside the maxillary sinus, under its lining' },
            { id: 'd', text: 'Between the turbinate bone and its mucosa' },
        ],
        correct: 'a',
        brief: 'One flap of mucosa and periosteum, off the bone.',
        detailed: 'The bone leads you to the crest, and the periosteum protects the vessel until it tents [Man 2019]. In a shallower plane you meet small branches one at a time, all bleeding.\n\nPearl: when the flap stops moving and **tents**, you have found the artery.',
        concepts: ['expose'],
    },
    {
        id: 'q13', type: 'recall', section: 'Critical Steps',
        stem: 'The flap is up, and there is no crest and no foramen. What are your next moves?',
        answer: '1. Check the level: the foramen lies at the back end of the middle turbinate.\n2. Extend the flap **below** and further back.\n3. Open the maxillary sinus and follow its back wall toward the nose.\n4. If needed, open the back wall and find the artery in the fossa.',
        brief: 'Level, lower, sinus, fossa.',
        detailed: 'The foramen reached below the crest in 12 of 16 sides, and fixed distances from the front of the nose were not useful [Alherabi 2014]. Opening the sinus is optional at the start [Man 2019] and routine in some hands [McClurg 2014].\n\nPearl: when you are lost, open the **sinus**, not more mucosa.',
        concepts: ['expose', 'bailout'],
    },
    {
        id: 'q14', type: 'mcq', section: 'Critical Steps',
        stem: 'A randomized trial compared removing the crest with leaving it. What did removal achieve?',
        options: [
            { id: 'a', text: 'Fewer rebleeds at one year, at the cost of a longer operation' },
            { id: 'b', text: 'No difference in exposure or in bleeding' },
            { id: 'c', text: 'Better exposure and less bleeding in the first 48 hours' },
            { id: 'd', text: 'Better exposure, but more numbness of the palate' },
        ],
        correct: 'c',
        brief: 'Better view, shorter surgery, less early bleeding. No proven later benefit.',
        detailed: '42 patients, double-blind [Saraceni Neto 2017].\n\nCaveat: the study is often quoted as proof of less rebleeding in general. Its difference was limited to 48 hours.\n\nPearl: take the crest for the **view**. That is reason enough.',
        explanationImage: IMG + 'close-crest.svg',
        explanationImageAlt: 'Crest and front rim of the foramen shaded for removal (schematic)',
        concepts: ['crest', 'defend'],
    },
    {
        id: 'q15', type: 'mcq', section: 'Critical Steps',
        stem: 'You have sealed the branches running forward to the turbinates. Which vessel are you most likely to have left?',
        options: [
            { id: 'a', text: 'The greater palatine artery' },
            { id: 'b', text: 'The posterior septal artery' },
            { id: 'c', text: 'The superior labial artery' },
            { id: 'd', text: 'The posterior ethmoid artery' },
        ],
        correct: 'b',
        brief: 'It leaves up and back, away from your line of work.',
        detailed: 'It crosses the sphenoid below the ostium [Man 2019]. Treating it as a separate step went with 7.8% persistent bleeding against 28.6% [Alani 2026], in unequal, unrandomized groups.\n\nThe other three do not come through this foramen.\n\nPearl: look **up and back** before you lay the flap down.',
        explanationImage: IMG + 'close-branches.svg',
        explanationImageAlt: 'Posterior septal artery leaving the foramen upward and backward (schematic)',
        concepts: ['control', 'anatomy'],
    },
    {
        id: 'q16', type: 'recall', section: 'Critical Steps',
        stem: 'The trunk is clipped and the field is dry. What do you check before you lay the flap back?',
        answer: '**Pressure:** back to normal, then watch.\n**Branches:** trunk, lateral nasal, posterior septal.\n**Second foramen:** look behind and below.\n**High septum:** one more look.\nThen flap down, turbinate placed medially.',
        brief: 'Pressure, branches, second door, high septum.',
        detailed: 'Branch counts justify the search [Simmen 2006]. The checklist itself is this guide’s own [Reasoning]. Placing the turbinate medially prevents a scar to the side wall [Man 2019].\n\nPearl: a field that is dry at a low pressure has **not been tested**.',
        explanationImage: IMG + 'close-accessory.svg',
        explanationImageAlt: 'A smaller second foramen behind and below the main one (schematic)',
        concepts: ['control'],
    },
    {
        id: 'q17', type: 'mcq', section: 'Critical Steps',
        stem: 'A meta-analysis reports 7% rebleeding after cautery and 15% after ligation. What is the fairest reading?',
        options: [
            { id: 'a', text: 'Cautery halves the risk, so clips should be abandoned' },
            { id: 'b', text: 'Ligation is unsafe unless both sides are treated' },
            { id: 'c', text: 'The result is wrong, because clips always hold better' },
            { id: 'd', text: 'It compares separate series, so the patients may differ' },
        ],
        correct: 'd',
        brief: 'An indirect comparison raises a question. It does not settle one.',
        detailed: 'The pooled series were mostly single-arm [Kitamura 2019]. A later review found 12.7% against 13.8% [Dispenza 2024]. In one cohort, leaving out diathermy predicted failure [Nouraei 2007]; in another, technique made no difference [Hey 2019].\n\nPearl: include **bipolar**, then argue about clips.',
        concepts: ['control', 'defend'],
    },
    // ------------------------------------------------------------ Backup plan
    {
        id: 'q18', type: 'mcq', section: 'Backup Plan',
        stem: 'The artery tears flush with the bone and vanishes into the foramen, bleeding briskly. After packing for a few minutes, what next?',
        options: [
            { id: 'a', text: 'Remove bone at the rim and follow the vessel into the fossa' },
            { id: 'b', text: 'Pass monopolar cautery deep into the foramen until it stops' },
            { id: 'c', text: 'Lay the flap back and rely on a firm nasal pack overnight' },
            { id: 'd', text: 'Tie the external carotid artery in the neck' },
        ],
        correct: 'a',
        brief: 'Go upstream under vision.',
        detailed: 'Take the crest and front rim, open the back wall of the maxillary sinus if needed, and seal the vessel in the pterygopalatine fossa [McClurg 2014]. The maxillary nerve and the ganglion are in there, so blind heat risks numbness and a dry eye [Reasoning].\n\nTying the external carotid is a last resort [McClurg 2014].\n\nPearl: **pack, bone, upstream.**',
        concepts: ['bailout'],
    },
    {
        id: 'q19', type: 'recall', section: 'Backup Plan',
        stem: 'You go on to external anterior ethmoid ligation. Give the incision, the landmark, the three distances and what you watch for afterwards.',
        answer: '**Incision:** Lynch, or through the caruncle.\n**Landmark:** frontoethmoid suture line, from the anterior lacrimal crest.\n**Distances:** 24 mm to the anterior ethmoid artery, 12 mm more to the posterior, 6 mm more to the optic nerve.\n**Afterwards:** vision and eye movement, hourly for 6 hours.',
        brief: '24, 12, 6. Then watch the eye.',
        detailed: 'External access is preferred for a nosebleed because the endonasal route needs a full skull base dissection [Naidoo 2019].\n\nCaveat: the distances are averages. Identify each vessel; do not measure and burn.\n\nPearl: the last number is the one that matters. **Six millimeters** separates the posterior artery from the optic nerve.',
        concepts: ['bailout'],
    },
    {
        id: 'q20', type: 'mcq', section: 'Backup Plan',
        stem: 'On day 2 the patient reports a numb palate and a dry eye on the operated side. There is no bleeding and vision is normal. What do you do?',
        options: [
            { id: 'a', text: 'Return to the operating room to remove the clips' },
            { id: 'b', text: 'Explain, lubricate the eye and follow up' },
            { id: 'c', text: 'Order an urgent angiogram of the carotid' },
            { id: 'd', text: 'Perform a lateral canthotomy at the bedside' },
        ],
        correct: 'b',
        brief: 'The nerves run beside the artery. Both problems usually pass.',
        detailed: 'Numbness was reported in 13% of an early series [Snyderman 1999], and in another all four cases cleared within 2 weeks [Chitsuthipakorn 2020]. In one group of 45, nearly everyone had fewer tears for a while [Dispenza 2024].\n\nCaveat: one atlas says nerve deficits have not been described [Man 2019]. They have.\n\nPearl: if it is likely enough to happen, it belongs in the **consent**.',
        concepts: ['aftercare'],
    },
    {
        id: 'q21', type: 'mcq', section: 'Backup Plan',
        stem: 'An hour after anterior ethmoid ligation the eye is tense and bulging, and vision is falling. What comes first?',
        options: [
            { id: 'a', text: 'CT of the orbits' },
            { id: 'b', text: 'Intravenous steroids' },
            { id: 'c', text: 'Lateral canthotomy and cantholysis' },
            { id: 'd', text: 'Repacking of the nose' },
        ],
        correct: 'c',
        brief: 'This is bleeding behind the eye. Release the pressure now.',
        detailed: 'A cut ethmoid artery can retract into the orbit and keep bleeding [Naidoo 2019]. A scan costs time that the retina does not have. If it happens in the operating room, decompress the orbit through the nose.\n\nPearl: **falling vision is the scan.**',
        concepts: ['aftercare', 'bailout'],
    },
    {
        id: 'q22', type: 'recall', section: 'Backup Plan',
        stem: 'A paper reports persistent bleeding in 7.8% of 257 patients after a modified ligation, against 28.6% of 35 after the traditional one. The odds ratio is 6.5 with an interval of 2.5 to 17.3. How do you appraise it?',
        answer: '**For:** a large difference, adjusted for blood thinners, alcohol and lung disease, with a plausible mechanism.\n**Against:** not randomized, one center, a small comparison group (10 events), and possible differences in surgeon or year.\n**Use:** adopt the step because it is cheap and logical. Do not promise the size of the effect.',
        brief: 'Believe the direction, doubt the size.',
        detailed: 'The study is [Alani 2026], read as an abstract. The width of the interval comes from the small group: 28.6% of 35 is ten patients.\n\nQuestion to ask of the full paper: were both techniques used in the **same years**?\n\nPearl: in a before-and-after design, everything else that improved gets credited to the new step.',
        concepts: ['defend', 'control'],
    },
    // ------------------------------------------------------------ Case
    {
        id: 'q23', type: 'mcq', section: 'Synthesis Case',
        stem: 'Constructed case. A 66-year-old had a right sphenopalatine ligation five days ago. The right side is bleeding again. She is stable, and the pack has just come out. What is your first move?',
        options: [
            { id: 'a', text: 'Tie the right external carotid artery' },
            { id: 'b', text: 'Embolize the right sphenopalatine artery' },
            { id: 'c', text: 'Repeat the ligation on both sides' },
            { id: 'd', text: 'Look with a scope before decongesting' },
        ],
        correct: 'd',
        brief: 'Three explanations, three treatments. Only looking tells them apart.',
        detailed: 'A missed branch, a slipped clip and an ethmoid source are all recognized causes [McClurg 2014]. Each of the other answers assumes you already know which.\n\nPearl: after a failed operation, the first step is a **diagnosis**, not a bigger operation.',
        concepts: ['case-rebleed', 'find-bleeder'],
    },
    {
        id: 'q24', type: 'mcq', section: 'Synthesis Case',
        stem: 'Same patient. The clips are in place and the foramen is dry. High on the right septum, level with the front of the middle turbinate, a small red stalk is pulsing. What now?',
        options: [
            { id: 'a', text: 'Cauterize the stalk' },
            { id: 'b', text: 'Replace the clips' },
            { id: 'c', text: 'Embolize the maxillary artery' },
            { id: 'd', text: 'Pack the nose for five days' },
        ],
        correct: 'a',
        brief: 'This is the S-point. Treat the point you can see.',
        detailed: 'In nine patients, cautery of this point stopped the bleeding, including one who had already had both the sphenopalatine and anterior ethmoid arteries cauterized [Kosugi 2018].\n\nCaveat: nine patients, no control group.\n\nPearl: the first operation did not fail. It treated **the wrong artery**.',
        explanationImage: IMG + 'septum-sites.svg',
        explanationImageAlt: 'S-point marked high on the septum, away from the posterior territory (schematic)',
        concepts: ['case-rebleed', 'find-bleeder'],
    },
    {
        id: 'q25', type: 'recall', section: 'Synthesis Case',
        stem: 'Same patient. Two days after the cautery she bleeds from the same high area, and this time you cannot see a point. State your next artery, your approach, and your fallback, in one sentence each.',
        answer: '**Artery:** right anterior ethmoid, because the source is high and the sphenopalatine is sealed.\n**Approach:** external, along the frontoethmoid suture line, with hourly vision checks afterwards.\n**Fallback:** angiography, looking for a pseudoaneurysm or another feeder, knowing that the ethmoid artery itself cannot be embolized.',
        brief: 'Ethmoid, external, then angiogram.',
        detailed: 'In one small series, ethmoid ligation controlled three of four failures after sphenopalatine ligation [Howe 2012]. The external route is preferred for nosebleeds [Naidoo 2019].\n\nPearl: a plan has three parts: **artery, approach, fallback**.',
        concepts: ['case-rebleed', 'bailout', 'aftercare'],
    },
];

const __mod = { meta, DOMAINS, CONCEPTS, ITEMS };
window.__MCQ_MODULE = __mod;
(window.QUIZ_MODULES = window.QUIZ_MODULES || {})['spa-ligation'] = __mod;
})();
