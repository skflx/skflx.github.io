/* Quiz source citations: what a short source tag stands for.
 *
 * Guides cite with [[src|TAG]] chips and modules with [TAG] brackets in their explanations.
 * QuizCite.resolve(label, slugs) turns a tag into { name, where }: the full citation and the
 * locator ("p45", "XIII.E.1", "Results, Fig. 2B"). The guide viewer and the question viewer show
 * it on hover, focus or tap. Resolution, first match wins, per slug in `slugs` then COMMON:
 *   1. the whole label is a key;                       'Wu 2022 via CTA'
 *   2. the longest key the label starts with, the rest is the locator; 'ICAR XIII.E.1', 'Glasscock Ch. 2'
 *   3. letters + number match a '<letters>#' template;  'K31' -> Kirtane ..., Ch. 31; 'HCA3 p45'
 *   4. 'V-<note title>' is an sk.oto vault note; a PMID in the label;                             'Gantz 1999, PMID 10443817', 'PM-30921525'
 *   5. the slug's '*' entry (single-source guides), the label is the locator.
 * A module's own meta.sources lines ending in "[TAG]" or "[TAG, TAG]" count as keys for that slug,
 * so a citation is written once. check-data fails a guide chip or a module bracket that resolves
 * to nothing. chip(), brackets() and fill() build the DOM, text only (textContent). */
(function () {
    'use strict';

    const CR = 'Lin HW, Roberts DS, Harris JP. Cummings Review of Otolaryngology. Elsevier, 2017';
    const CP = 'Cummings Pediatric Otolaryngology. Elsevier, 2021';
    const COMMON = {
        'C#': CR + ', Ch. #',
        'CR#': CR + ', Ch. #',
        'P#': CP + ', Ch. #',
        'CP#': CP + ', Ch. #',
        'K#': 'Kirtane MV, de Souza CE, Sanna M, eds. Otology and Neurotology. Thieme, 2013, Ch. #',
        'J#': 'Jackler RK. Ear Surgery Illustrated. Thieme, 2019, Ch. #',
        'E#': 'Sanna M, et al. Color Atlas of Endo-Otoscopy. Thieme, 2017, §#',
        'HCA#': 'Friedman RA, Slattery WH, Brackmann DE, eds. Lateral Skull Base Surgery: The House Clinic Atlas. Thieme, 2012, Ch. #',
        'Owner': 'The site owner’s own teaching or decision (unpublished)',
        'OWN': 'The site owner’s own teaching or decision (unpublished)',
        'Constructed case': 'A teaching case written for this guide, not a real patient',
        'sk.oto': 'The owner’s own notes, published as the Wiki (study notes, not a primary source)',
        'Radiopaedia': 'Radiopaedia.org (online radiology reference)',
    };

    const SOURCES = {
        'orbital-floor': {
            'AO 2012': 'Kunz C. Orbital fractures. In: Principles of Internal Fixation of the Craniomaxillofacial Skeleton. AO Foundation, 2012, Ch. 3.4',
            'Reasoning': 'Inferred by this guide from the anatomy it cites; no source read here states it',
            'Gooris 2017': 'Gooris PJJ, Muller BS, Dubois L, et al. Finding the Ledge: Sagittal Analysis of Bony Landmarks of the Orbit. J Oral Maxillofac Surg 2017;75:2613-2627 (PMID 28822724, doi 10.1016/j.joms.2017.07.156; abstract read)',
            'Hwang 2010': 'Hwang K. Surgical anatomy of the lower eyelid relating to lower blepharoplasty. Anat Cell Biol 2010;43:15-24 (PMID 21190001, doi 10.5115/acb.2010.43.1.15)',
            'Cho 2011': 'Cho WK, Paik JS, Han SH, et al. Microscopic characteristics of lower eyelid retractors in Koreans. Korean J Ophthalmol 2011;25:344-8 (PMID 21976943, doi 10.3341/kjo.2011.25.5.344; abstract read)',
            'Coban 2023': 'Coban I, Derin O, Sirinturk S, et al. Anatomical Basis for the Lower Eyelid Rejuvenation. Aesthetic Plast Surg 2023;47:1059-1066 (PMID 36877228, doi 10.1007/s00266-023-03297-z; abstract read)',
            'Yang 2024': 'Yang F, Shan T, Li C, et al. The Origin and Course of the Blood Supply to the Lower Eyelid Orbital Fat: Anatomical Study and Clinical Significance. Aesthetic Plast Surg 2024;48:2042-2049 (PMID 38528126, doi 10.1007/s00266-024-03991-6; abstract read)',
            'Hwang SH 2013': 'Hwang SH, Kim SW, Park CS, et al. Morphometric analysis of the infraorbital groove, canal, and foramen on three-dimensional reconstruction of computed tomography scans. Surg Radiol Anat 2013;35:565-71 (PMID 23404562, doi 10.1007/s00276-013-1077-5; abstract read)',
            'Ozer 2016': 'Ozer MA, Govsa F, Kazak Z, et al. Redesign and treatment planning orbital floor reconstruction using computer analysis anatomical landmarks. Eur Arch Otorhinolaryngol 2016;273:2185-91 (PMID 26242253, doi 10.1007/s00405-015-3741-3; abstract read)',
            'Shin 2020': 'Shin HJ, Lee SH, Ha TJ, et al. Intramuscular Nerve Distribution of the Inferior Oblique Muscle. Curr Eye Res 2020;45:215-220 (PMID 31509029, doi 10.1080/02713683.2019.1662055; abstract read)',
            'Kim 2020': 'Kim JH, Lee IG, Lee JS, et al. Restoration of the inferomedial orbital strut using a standardized three-dimensional printing implant. J Anat 2020;236:923-930 (PMID 31852015, doi 10.1111/joa.13136; abstract read)',
            'Blessing 2021': 'Blessing NW, Rong AJ, Tse BC, et al. Orbital Bony Reconstruction With Presized and Precontoured Porous Polyethylene-Titanium Implants. Ophthalmic Plast Reconstr Surg 2021;37:284-289 (PMID 32976336, doi 10.1097/IOP.0000000000001829)',
            'Matic 2007': 'Matic DB, Tse R, Banerjee A, et al. Rounding of the inferior rectus muscle as a predictor of enophthalmos in orbital floor fractures. J Craniofac Surg 2007;18:127-32 (PMID 17251850, doi 10.1097/SCS.0b013e31802ccdc8; abstract read)',
            'Perez 2025': 'Perez MM, Choudhary A, Yang K, et al. Differences in Orbital Fracture Management Among Plastic, Facial Plastic, Oral Maxillofacial, and Oculoplastic Surgeons. Plast Reconstr Surg Glob Open 2025;13:e7283 (PMID 41800203, doi 10.1097/GOX.0000000000007283)',
            'Lentskevich 2025': 'Lentskevich MA, Nguyen A, Choudhary A, et al. What Computed Tomography Findings Are Predictive of Posttraumatic Enophthalmos in Orbital Fractures? Plast Reconstr Surg 2025;155:402e-413e (PMID 38967643, doi 10.1097/PRS.0000000000011609; abstract read)',
            'Damgaard 2016': 'Damgaard OE, Larsen CG, Felding UA, et al. Surgical Timing of the Orbital "Blowout" Fracture: A Systematic Review and Meta-analysis. Otolaryngol Head Neck Surg 2016;155:387-90 (PMID 27165680, doi 10.1177/0194599816647943; abstract read)',
            'Jazayeri 2020': 'Jazayeri HE, Khavanin N, Yu JW, et al. Does Early Repair of Orbital Fractures Result in Superior Patient Outcomes? A Systematic Review and Meta-Analysis. J Oral Maxillofac Surg 2020;78:568-577 (PMID 31682791, doi 10.1016/j.joms.2019.09.025; abstract read)',
            'Dubois 2015': 'Dubois L, Steenen SA, Gooris PJ, et al. Controversies in orbital reconstruction--II. Timing of post-traumatic orbital reconstruction: a systematic review. Int J Oral Maxillofac Surg 2015;44:433-40 (PMID 25543904, doi 10.1016/j.ijom.2014.12.003; abstract read)',
            'Takamura 2026': 'Takamura N, Sato A, Matsunaga H, et al. Surgical Repair within 24 Hours Improves Ocular Motility in Pediatric Orbital Fractures with Muscle Entrapment: Cohort and Systematic Review. Plast Reconstr Surg 2026;158:101e-111e (PMID 41129826, doi 10.1097/PRS.0000000000012562; abstract read)',
            'Frohwitter 2018': 'Frohwitter G, Wimmer S, Goetz C, et al. Evaluation of a computed-tomography-based assessment scheme in treatment decision-making for isolated orbital floor fractures. J Craniomaxillofac Surg 2018;46:1550-1554 (PMID 30075904, doi 10.1016/j.jcms.2018.06.016; abstract read)',
            'Uemura 2016': 'Uemura T, Chuman T, Fujii T, et al. Retroseptal Transconjunctival Approach for Blowout Fracture of the Orbital Floor: An Ideal Choice in East-Asian Patients. Plast Reconstr Surg Glob Open 2016;4:e725 (PMID 27579249, doi 10.1097/GOX.0000000000000683)',
            'Giraddi 2012': 'Giraddi GB, Syed MK. Preseptal transconjunctival vs. subciliary approach in treatment of infraorbital rim and floor fractures. Ann Maxillofac Surg 2012;2:136-40 (PMID 23482434, doi 10.4103/2231-0746.101338)',
            'Neovius 2017': 'Neovius E, Clarliden S, Farnebo F, et al. Lower Eyelid Complications in Facial Fracture Surgery. J Craniofac Surg 2017;28:391-393 (PMID 28027188, doi 10.1097/SCS.0000000000003314; abstract read)',
            'Al-Moraissi 2017': 'Al-Moraissi EA, Thaller SR, Ellis E. Subciliary vs. transconjunctival approach for the management of orbital floor and periorbital fractures: A systematic review and meta-analysis. J Craniomaxillofac Surg 2017;45:1647-1654 (PMID 28823598, doi 10.1016/j.jcms.2017.07.004; abstract read)',
            'Pitak-Arnnop 2024': 'Pitak-Arnnop P, Tangmanee C, Urwannachotima N, et al. Complications of preseptal versus retroseptal transconjunctival approach for isolated orbital floor fracture repair: A double-blind, non-inferiority, randomized, split-face controlled trial. J Stomatol Oral Maxillofac Surg 2024;125:101958 (PMID 38936545, doi 10.1016/j.jormas.2024.101958; abstract read)',
            'Bruneau 2015': 'Bruneau S, Scolozzi P. Preseptal transconjunctival approach to the orbital floor fractures. Surgical technique. Rev Stomatol Chir Maxillofac Chir Orale 2015;116:362-7 (PMID 26586596, doi 10.1016/j.revsto.2015.10.004; abstract read)',
            'Barcic 2018': 'Barcic S, Blumer M, Essig H, et al. Comparison of preseptal and retroseptal transconjunctival approaches in patients with isolated fractures of the orbital floor. J Craniomaxillofac Surg 2018;46:388-390 (PMID 29398209, doi 10.1016/j.jcms.2017.12.013; abstract read)',
            'Baumann 2001': 'Baumann A, Ewers R. Use of the preseptal transconjunctival approach in orbit reconstruction surgery. J Oral Maxillofac Surg 2001;59:287-91; discussion 291-2 (PMID 11243611, doi 10.1053/joms.2001.20997; abstract read)',
            'Mohamed 2020': 'Mohamed FI, Reda HM, Khalifa GA. Anthropometric changes in the morphology of the lower eyelid after using three different approaches in patients with orbital fractures. J Craniomaxillofac Surg 2020;48:985-993 (PMID 32863126, doi 10.1016/j.jcms.2020.08.002; abstract read)',
            'Raschke 2016': 'Raschke G, Djedovic G, Peisker A, et al. The isolated orbital floor fracture from a transconjunctival or subciliary perspective-A standardized anthropometric evaluation. Med Oral Patol Oral Cir Bucal 2016;21:e111-7 (PMID 26595833, doi 10.4317/medoral.20818; abstract read)',
            'Scolozzi 2010': 'Scolozzi P. A combined transcaruncular transconjunctival approach to orbital medial wall fractures. Surgical technique. Rev Stomatol Chir Maxillofac 2010;111:302-7 (PMID 21111433, doi 10.1016/j.stomax.2010.10.010; abstract read)',
            'Hwang 2014': 'Hwang K, Kim JH, Kang YH. Orbital hematoma caused by bleeding from orbital branch of the infraorbital artery after reconstruction of an orbital fracture. J Craniofac Surg 2014;25:375-6 (PMID 24531252, doi 10.1097/SCS.0000000000000637; abstract read)',
            'Sharma 2021': 'Sharma P, Rattan V, Rai S, et al. Does Intraoperative Computed Tomography Improve the Outcome in Zygomatico-Orbital Complex Fracture Reduction? J Maxillofac Oral Surg 2021;20:189-200 (PMID 33927486, doi 10.1007/s12663-020-01420-0; abstract read)',
            'Hussein 2026': 'Hussein SM, Sharaf BA, Sinha K, et al. Malpositioned orbital implants: indications for implant removal and secondary reconstructive techniques. Front Surg 2026;13:1878546 (PMID 42539780, doi 10.3389/fsurg.2026.1878546; methods and start of results read)',
            'Avashia 2012': 'Avashia YJ, Sastry A, Fan KL, et al. Materials used for reconstruction after orbital floor fracture. J Craniofac Surg 2012;23:1991-7 (PMID 23154365, doi 10.1097/SCS.0b013e31825aada1; abstract read)',
            'Azzi 2018': 'Azzi J, Azzi AJ, Cugno S. Resorbable Material for Pediatric Orbital Floor Reconstruction. J Craniofac Surg 2018;29:1693-1696 (PMID 29863555, doi 10.1097/SCS.0000000000004630; abstract read)',
            'Delaplain 2020': 'Delaplain PT, Phillips JL, Lundeberg M, et al. No Reduction in Surgical Site Infection Obtained with Post-Operative Antibiotics in Facial Fractures, Regardless of Duration or Anatomic Location: A Systematic Review and Meta-Analysis. Surg Infect (Larchmt) 2020;21:112-121 (PMID 31526317, doi 10.1089/sur.2019.149; abstract read)',
            'Park 2021': 'Park JH, Kim I, Son JH. Incidence and management of retrobulbar hemorrhage after blowout fracture repair. BMC Ophthalmol 2021;21:186 (PMID 33888073, doi 10.1186/s12886-021-01943-1)',
            'Oester 2012': 'Oester AE Jr, Fowler BT, Fleming JC. Inferior orbital septum release compared with lateral canthotomy and cantholysis in the management of orbital compartment syndrome. Ophthalmic Plast Reconstr Surg 2012;28:40-3 (PMID 22262289, doi 10.1097/IOP.0b013e31823646f3)',
            'Haubner 2015': 'Haubner F, Jägle H, Nunes DP, et al. Orbital compartment: effects of emergent canthotomy and cantholysis. Eur Arch Otorhinolaryngol 2015;272:479-83 (PMID 25115315, doi 10.1007/s00405-014-3238-5; abstract read)',
            'Latona 2022': 'Latona A, Saad N, Hogden M, et al. Prehospital canthotomy: A sight-saving procedure in case series. Emerg Med Australas 2022;34:428-433 (PMID 35429127, doi 10.1111/1742-6723.13968)',
            'Weightman 2024': 'Weightman J, Latham K, Bowyer MW, et al. Lateral Canthotomy/Cantholysis Performance Gap Analysis and Training Recommendations for Expeditionary Physicians. Mil Med 2024;189:966-972 (PMID 36461685, doi 10.1093/milmed/usac381; abstract read)',
            'Yoo 2021': 'Yoo JJ, Gishen KE, Thaller SR. The Oculocardiac Reflex: Its Evolution and Management. J Craniofac Surg 2021;32:e80-e83 (PMID 33186288, doi 10.1097/SCS.0000000000006995; abstract read)',
            'Gerbino 2010': 'Gerbino G, Roccia F, Bianchi FA, et al. Surgical management of orbital trapdoor fracture in a pediatric population. J Oral Maxillofac Surg 2010;68:1310-6 (PMID 20381939, doi 10.1016/j.joms.2009.12.037; abstract read)',
        },
        'congenital-hearing-loss': {
            'MK': 'Miller and Kim, pediatric otolaryngology teaching notes, OHSU (Dr. Yuna Kim: congenital CMV and Oregon House Bill 2685)',
            'JCIH19': 'Joint Committee on Infant Hearing. Year 2019 position statement. J Early Hear Detect Interv 2019;4(2):1-44',
            'NAD13': 'Nadaraja GS, Gurgel RK, Kim J, Chang KW. Atresia surgery vs osseointegrated bone conduction device in congenital aural atresia: a systematic review. Otol Neurotol 2013;34:1394-9 (PMID 24005171; abstract read)',
            'OTOF26': 'Selvasingh JA, Shinn JR. Restoration, not bypass: otoferlin gene therapy and a new era in hearing loss treatment (commentary). Otolaryngol Head Neck Surg 2026;175:1165-8 (PMID 42470357; abstract read)',
            'AAP26': 'Tesini BL, et al; AAP Committee on Infectious Diseases et al. Care of the infant with congenital cytomegalovirus infection: clinical report. Pediatrics 2026;158(4):e2026078595 (PMID 42764165; abstract read)',
            'ECCI24': 'Leruez-Ville M, et al. European congenital cytomegalovirus initiative consensus on congenital CMV (title per corrigendum). Lancet Reg Health Eur 2024;40:100892 (PMID 38590940)',
            'CDC26': 'CDC. Pneumococcal vaccination for people with cochlear implants. cdc.gov/pneumococcal/vaccines/cochlear-implants.html, reviewed 25 Feb 2026',
            'OHA26': 'Oregon Health Authority. Congenital CMV screening under House Bill 2685 (2025). oregon.gov/oha hearing screening pages, accessed Dec 2026',
            'FDA25': 'FDA PMA P000025/S134: MED-EL cochlear implant indication expanded to bilateral SNHL from 7 months, Dec 2025',
            'FDA26': 'FDA. Press announcement and approval letter, Otarmeni (lunsotogene parvec) for OTOF-related hearing loss, accelerated approval, April 23, 2026',
            'CHU24': 'Chung PK, et al. Valganciclovir in infants with hearing loss and clinically inapparent congenital CMV: a nonrandomized controlled trial. J Pediatr 2024;268:113945 (PMID 38336204; abstract read)',
            'KIM15': 'Kimberlin DW, et al. Valganciclovir for symptomatic congenital cytomegalovirus disease. N Engl J Med 2015;372:933-43 (PMID 25738669)',
            'KIM24': 'Kimberlin DW, et al. Oral valganciclovir initiated beyond 1 month of age for hearing loss from congenital CMV: a randomized clinical trial. J Pediatr 2024;268:113934 (PMID 38309519)',
            'GOD14': 'Goderis J, et al. Hearing loss and congenital CMV infection: a systematic review. Pediatrics 2014;134:972-82 (PMID 25349318; abstract read)',
            'DOL21': 'Dollard SC, et al. Sensitivity of dried blood spot testing for detection of congenital cytomegalovirus infection. JAMA Pediatr 2021;175:e205441 (PMID 33523119; abstract read)',
            'GAN16': 'Gantt S, et al. Cost-effectiveness of universal and targeted newborn screening for congenital cytomegalovirus infection. JAMA Pediatr 2016;170:1173-80 (PMID 27723885; abstract read)',
            'JOH05': 'Johnson JL, et al. How many infants with permanent hearing loss pass a two-stage OAE/automated ABR newborn screening protocol. Pediatrics 2005;116:663-72 (PMID 16140706; abstract read)',
            'WEI06': 'Weichbold V, et al. Universal newborn hearing screening and postnatal hearing loss. Pediatrics 2006;117:e631-6 (PMID 16585279; abstract read)',
            'LEV15': 'Levit Y, et al. Sensitivity of the automated auditory brainstem response in neonatal hearing screening. Pediatrics 2015;136:e641-7 (PMID 26324873; abstract read)',
            'BOO05': 'Boone RT, et al. Failed newborn hearing screens as presentation for otitis media with effusion. Int J Pediatr Otorhinolaryngol 2005;69:393-7 (PMID 15733600; abstract read)',
            'KIK00': 'Kikuchi T, et al. Potassium ion recycling pathway via gap junction systems in the mammalian cochlea. Med Electron Microsc 2000;33:51-6 (PMID 11810458; abstract read)',
            'DBO25': 'Valayannopoulos V, et al. DB-OTO gene therapy for inherited deafness. N Engl J Med 2026;394:1074-83, online October 2025 (PMID 41085057; abstract read)',
            'CDC24': 'CDC. Laboratory testing for CMV and congenital CMV. cdc.gov/cytomegalovirus/php/laboratories, April 15, 2024',
            'FDA22': 'FDA PMA P970051/S205: Cochlear Nucleus 24 indication expanded to single-sided deafness from age 5, January 2022',
        },
        'ar-crs-aerd': {
            'ICAR': 'Wise SK, et al. International Consensus Statement on Allergy and Rhinology: Allergic Rhinitis 2023. Int Forum Allergy Rhinol 2023 (PMID 36878860)',
            'EPOS': 'Fokkens WJ, et al. European Position Paper on Rhinosinusitis and Nasal Polyps 2020. Rhinology 2020;58(Suppl 29):1–464 (PMID 32077450)',
            'NEJM': 'Hopkins C. Chronic Rhinosinusitis with Nasal Polyps. N Engl J Med 2019;381:55–63 (PMID 31269366)',
            'LIO': 'Dominas C, et al. Aspirin-exacerbated respiratory disease: a review. Laryngoscope Investig Otolaryngol 2020;5:360–367',
            'CTA 2026': 'Priessnitz JK, et al. Efficacy of Biologics in Aspirin Exacerbated Respiratory Disease. Clin Transl Allergy 2026;16:e70212',
            'Chu 2019': 'Chu, Int Forum Allergy Rhinol 2019 (PMID 31518069), as cited in Dominas 2020',
            'Cahill 2019': 'Cahill, Am J Respir Crit Care Med 2019 (PMID 30978291), as cited in Dominas 2020',
            'Wangberg 2022': 'Wangberg, J Allergy Clin Immunol Pract 2022 (PMID 34597850)',
            'Wu 2022 via CTA': 'Wu 2022 network meta-analysis, as cited in Priessnitz 2026 (Clin Transl Allergy)',
            'Bavaro 2021': 'Bavaro 2021, as cited in Priessnitz 2026 (Clin Transl Allergy)',
        },
        'ear-anatomy': {
            'Cummings Review': CR,
            'Glasscock': 'Glasscock ME, Gulya AJ, eds. Glasscock-Shambaugh Surgery of the Ear, 5e. BC Decker, 2003',
            'Handbook': 'Goldenberg D, Goldstein BJ. Handbook of Otolaryngology–Head and Neck Surgery, 2e. Thieme, 2018',
            'Myers': 'MacDonald CB, Wood JW. Mastoid surgery. In: Myers EN, Snyderman CH, eds. Operative Otolaryngology, 3e. Elsevier, 2017',
            'Vula': 'Harris T, Linder T. Mastoidectomy and epitympanectomy. Open Access Atlas of Otolaryngology, Head and Neck Operative Surgery (Vula, University of Cape Town)',
            'ENT Secrets': 'Roby BB, Yoon PJ. Tympanomastoidectomy and ossicular chain reconstruction. In: ENT Secrets',
            'Secrets': 'Roby BB, Yoon PJ. Tympanomastoidectomy and ossicular chain reconstruction. In: ENT Secrets, Ch. 39',
            'Baker': 'Baker SR. Local Flaps in Facial Reconstruction, 3e',
            'Gray\'s Anatomy, cited secondhand': 'Gray’s Anatomy, as cited by another source (not read directly)',
            'Clujul Med 2013': 'Maniu A, et al. Anatomical variants of tympanic compartments and their aeration pathways. Clujul Med 2013;86:352-6',
            'Laryngoscope 2010': 'Marchioni D, et al. Selective epitympanic dysventilation syndrome. Laryngoscope 2010;120:1028-33',
            'Laryngoscope 2013': 'Marchioni D, et al. Prevalence of ventilation blockages in patients affected by attic pathology. Laryngoscope 2013;123:2845-53',
            'Laryngoscope 2016': 'Monsanto RC, et al. Epitympanum volume and tympanic isthmus area in temporal bones with retraction pockets. Laryngoscope 2016;126:E369-74',
            'Laryngoscope 2020': 'Veugen CCAFM, Dikkers FG, de Bakker BS. The developmental origin of the auricula revisited. Laryngoscope 2020;130(10):2467-2474',
            'Otol Neurotol 2021': 'Li H, et al. Aeration of the human Prussak space: a synchrotron imaging study. Otol Neurotol 2021;42:e894-904',
            'Otol Neurotol 2020': 'Rubini A, et al. The endoscopic relationship of the stapedius muscle to the facial nerve. Otol Neurotol 2020;41:e64-9',
            'Auris Nasus Larynx 2021': 'Wojciechowski T, Skadorwa T. Radiologic anatomy of the pediatric sinus tympani. Auris Nasus Larynx 2021;49:606-12',
            'Auris Nasus Larynx 2025': 'Minakata T, et al. Auris Nasus Larynx 2025;52(2):132-136',
            'Eur Arch Otorhinolaryngol 2025': 'Wojciechowski T, et al. Posterior-inferior recess of the sinus tympani. Eur Arch Otorhinolaryngol 2025;282:6139-47',
            'Eur Arch Otorhinolaryngol 2021': 'Comert E, Comert A. Eur Arch Otorhinolaryngol 2021;279(1):159-168',
            'World Neurosurg 2022': 'Porto E, et al. World Neurosurg 2022;169',
            'ORL J Otorhinolaryngol Relat Spec 2023': 'Kosec A, et al. ORL J Otorhinolaryngol Relat Spec 2023;85(3):172-176',
            'Ann Otol Rhinol Laryngol 2000': 'Ishijima K, et al. Ann Otol Rhinol Laryngol 2000;109(6):542-548',
            'Ann Otol Rhinol Laryngol 2002': 'Ishijima K, et al. Ann Otol Rhinol Laryngol 2002;111(6):530-536',
            'Otolaryngol Head Neck Surg 2021': 'Magro I, et al. Otolaryngol Head Neck Surg 2021;165(6):862-867',
            'Int J Pediatr Otorhinolaryngol 2010': 'Doyle WJ, Swarts JD. Int J Pediatr Otorhinolaryngol 2010;74(9):986-990',
            'Otolaryngol Clin North Am 2016': 'Leuwer R. Otolaryngol Clin North Am 2016;49(5):1097-1106',
            'Acta Otolaryngol 2016': 'Lin C, et al. Acta Otolaryngol 2016;136(11):1130-1136',
            'Indian J Otolaryngol Head Neck Surg 2021': 'Ishita, Bhagat S, et al. Indian J Otolaryngol Head Neck Surg 2021;74(Suppl 3):4183-4188',
            'Indian J Otolaryngol Head Neck Surg 2022': 'Kumar P, Motwani G, Jaitly S. Indian J Otolaryngol Head Neck Surg 2022;75(Suppl 1):93-96',
            'Indian J Otolaryngol Head Neck Surg 2024': 'Mathur A, et al. Indian J Otolaryngol Head Neck Surg 2024;76(6):5098-5103',
            'Surg Radiol Anat 2024': 'Asghar A, et al. Surg Radiol Anat 2024;46(9):1501-1516',
            'Head Face Med 2025': 'Ocak M, et al. Head Face Med 2025;21(1):33',
            'J Craniofac Surg 2025': 'Chrysanthou I, et al. J Craniofac Surg 2025;37(3-4):736-739',
            'Hear Res 2013': 'Sienknecht UJ. Developmental origin and fate of middle ear structures. Hear Res 2013;301:19-26',
            'Am J Otol 1994': 'Goode RL, et al. New knowledge about the function of the human middle ear. Am J Otol 1994;15(2):145-154',
            'Folia Morphol 2024': 'Stapes footplate morphometry. Folia Morphologica 2024;83(2)',
            'J Otolaryngol Head Neck Surg 2021': 'Micro-CT of Thiel-embalmed temporal bones. J Otolaryngol Head Neck Surg 2021',
        },
        'iac-anatomy': {
            'ST#': 'Jackler RK, Gralapp C. Stanford Skull Base Surgery Atlas, Surgical anatomy, Fig. #',
            'Stjernholm 2002': 'Stjernholm C, Muren C, 2002 (PMID 11876597)',
            'McClay 2008': 'McClay JE, et al., 2008 (PMID 18794439)',
            'Valero 2012': 'Valero J, et al. (PMID 21750462)',
            'Jeong 2013': 'Jeong SW, Kim LS (PMID 23768056)',
            'Parlak 2022': 'Parlak S, et al., 2022 (PMID 34914607)',
            'Xu 2024': 'Xu L / Xu W, et al., 2024 (PMID 38498189)',
            'Büki & Ward 2021': 'Büki B, Ward BK. Voit’s nerve supply to the superior saccule, 2021 (PMID 34260510)',
            'Silverstein 1986': 'Silverstein H, et al., 1986 (PMID 3108792)',
            'Schefter & Harner 1986': 'Schefter RP, Harner SG, 1986 (PMID 3963686)',
            'Tian 2008': 'Tian GY, et al., 2008 (full citation not recorded)',
            'Xenellis & Linthicum 2003': 'Xenellis JE, Linthicum FH, 2003 (PMID 12544018)',
            'Gupta 2023': 'Gupta S, et al., 2023 (PMID 37399929)',
            'McDermott 2003': 'McDermott AL, et al., 2003 (PMID 12680822)',
            'Gorrie 2010': 'Gorrie A, et al., 2010 (PMID 19887989)',
            'Haidara 2015': 'Haidara A, et al., 2015 (PMID 26242329)',
            'Mazzoni 1990': 'Mazzoni A, 1990 (full citation not recorded)',
            'House 1961': 'House WF. Surgical exposure of the internal auditory canal and its contents through the middle cranial fossa. Laryngoscope 1961 (cited in House Clinic Atlas Ch. 3)',
            'Sahana 2023': 'Sahana BN, et al. World Neurosurg 2023 (PMID 37141941)',
            'Maina 2007': 'Maina R, et al., 2007 (PMID 18449332)',
            'Komatsuzaki 2001': 'Komatsuzaki A, Tsunoda A, 2001 (PMID 11410128)',
            'Rahne 2021': 'Rahne T, et al., 2021 (PMID 33883565)',
            'Gantz 1999': 'Gantz BJ, et al., 1999 (PMID 10443817)',
            'Gözen 2026': 'Gözen A, et al. Morphometric analysis of the internal auditory canal on CT (162 patients) (PMID 41682992)',
            'Marques 2012': 'Marques SR, et al. Morphometric analysis of the internal acoustic meatus (110 normal CTs). Surg Radiol Anat 2012 (PMID 23329967)',
            'El Sadik 2017': 'El Sadik AO, Shaaban MH, 2017 (PMID 27665959)',
            'Ionescu 2023': 'Ionescu E, et al., 2023 (PMID 38137649)',
            'Fatterpekar 2000': 'Fatterpekar GM, et al., 2000 (PMID 10751494)',
            'Proctor & Nager 1982, via K30': 'Proctor & Nager 1982, as cited in Kirtane, Otology and Neurotology, Ch. 30',
            'Fisch & Esslen 1972, via K30': 'Fisch & Esslen 1972, as cited in Kirtane, Otology and Neurotology, Ch. 30',
        },
        'jc-whisking-auditory-cortex': {
            '*': 'Zimmer-Harwood P, Picard S, King AJ, Dahmen JC. Auditory Cortex Distinguishes between Spontaneous and Sound-Evoked Movements. J Neurosci 2026;46(26):e1874252026',
            'Zimmer-Harwood 2026': 'Zimmer-Harwood P, Picard S, King AJ, Dahmen JC. Auditory Cortex Distinguishes between Spontaneous and Sound-Evoked Movements. J Neurosci 2026;46(26):e1874252026',
        },
        'pediatric-osa': {
            'CHAT': 'Marcus CL, et al. A randomized trial of adenotonsillectomy for childhood sleep apnea (CHAT). N Engl J Med 2013;368:2366–2376 (PMID 23692173)',
        'CPG 2019': 'Mitchell RB, et al. Clinical Practice Guideline: Tonsillectomy in Children (Update), Executive Summary. Otolaryngol Head Neck Surg 2019;160:187–205 (PMID 30921525)',
        },
    };

    /* meta.sources lines -> { TAG: citation } for the lines that end in [TAG] or [TAG, TAG]. */
    const parsed = {};
    function fromModule(slug) {
        if (parsed[slug]) return parsed[slug];
        const mod = window.QUIZ_MODULES && window.QUIZ_MODULES[slug];
        const list = mod && mod.meta && Array.isArray(mod.meta.sources) ? mod.meta.sources : null;
        if (!list) return null;
        const map = {};
        list.forEach((line) => {
            const m = /^([\s\S]*?)\s*\[([^\[\]]+)\]\s*$/.exec(String(line));
            if (!m) return;
            m[2].split(',').forEach((t) => { t = t.trim(); if (t) map[t] = m[1].trim(); });
        });
        return (parsed[slug] = map);
    }

    function one(label, maps) {
        const p = label.trim();
        if (!p) return null;
        for (const m of maps) if (m[p]) return { name: m[p], where: '' };
        for (const m of maps) {
            let best = '';
            Object.keys(m).forEach((k) => { if (k.length > best.length && p.indexOf(k) === 0 && /[\s,:]/.test(p.charAt(k.length))) best = k; });
            if (best) return { name: m[best], where: p.slice(best.length).replace(/^[\s,:]+/, '') };
        }
        const head = /^(\S+?)(?:[\s,]+([\s\S]*))?$/.exec(p);
        if (head) {
            const num = /^([A-Za-z]+)(\d+)$/.exec(head[1]);
            if (num) for (const m of maps) if (m[num[1] + '#']) return { name: m[num[1] + '#'].replace('#', num[2]), where: head[2] || '' };
        }
        const v = /^V-(.+)$/.exec(p);
        if (v) return { name: 'The owner’s own note “' + v[1] + '” (study notes, not a primary source)', where: '' };
        const pm = /(?:^PM-|PMID\s*)(\d{5,9})/.exec(p);
        if (pm) {
            const who = p.replace(/,?\s*(?:PM-|PMID\s*)\d+.*$/, '').trim();
            for (const m of maps) if (who && m[who]) return { name: m[who], where: '' };
            return { name: (who ? who + ', ' : '') + 'PubMed PMID ' + pm[1], where: '' };
        }
        for (const m of maps) if (m['*']) return { name: m['*'], where: p };
        return null;
    }

    /* label: a chip's or bracket's text. slugs: the guide or module slugs to look in, in order.
       Returns [{ name, where }] (several when the label joins sources with " · "), or null. */
    function resolve(label, slugs) {
        const maps = [];
        (slugs || []).forEach((s) => {
            if (SOURCES[s]) maps.push(SOURCES[s]);
            const m = fromModule(s);
            if (m) maps.push(m);
        });
        maps.push(COMMON);
        const parts = String(label == null ? '' : label).split(' · ');
        const out = parts.map((p) => one(p, maps));
        if (!out.every(Boolean)) return null;
        out.forEach((r) => { if (r.where && r.name.indexOf(r.where) !== -1) r.where = ''; });
        return out;
    }

    /* The chip: the short tag stays on the page, the citation opens on hover, focus or tap
       (the viewer's popover reads data-cite and data-slugs). */
    function chip(label, slugs) {
        const el = document.createElement('span');
        el.className = 'lr-src lr-cite';
        el.textContent = label;
        el.tabIndex = 0;
        el.dataset.cite = label;
        el.dataset.slugs = (slugs || []).join(' ');
        return el;
    }

    /* Plain text -> [{ text }] and [{ cite }] for every [LABEL] that resolves. Brackets that
       resolve to nothing ("[OTC]" spelled out in prose) stay text. */
    function brackets(text, slugs) {
        const s = String(text == null ? '' : text), out = [];
        const re = /\[([^\[\]\n]{1,60})\]/g;
        let i = 0, m;
        while ((m = re.exec(s))) {
            if (!resolve(m[1], slugs)) continue;
            if (m.index > i) out.push({ text: s.slice(i, m.index) });
            out.push({ cite: m[1] });
            i = re.lastIndex;
        }
        if (i < s.length) out.push({ text: s.slice(i) });
        return out;
    }

    /* Fill the popover for a chip; false when the tag resolves to nothing (yet). */
    function fill(tip, el) {
        const r = resolve(el.dataset.cite, (el.dataset.slugs || '').split(' ').filter(Boolean));
        if (!r) return false;
        tip.replaceChildren();
        r.forEach((c) => {
            const row = document.createElement('span');
            row.className = 'lr-tip-cite';
            const b = document.createElement('b');
            b.textContent = c.name;
            row.appendChild(b);
            if (c.where) {
                const w = document.createElement('span');
                w.className = 'lr-tip-where';
                w.textContent = 'Found at: ' + c.where;
                row.appendChild(w);
            }
            tip.appendChild(row);
        });
        return true;
    }

    window.QUIZ_SOURCES = SOURCES;
    window.QuizCite = { resolve, chip, brackets, fill };
})();
