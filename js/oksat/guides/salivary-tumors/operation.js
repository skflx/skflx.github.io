/* =============================================================
   The operation (Andersen)
   OKSAT · Interactive learning · salivary-tumors · chapter 4
   Guide data (docs/authoring-oksat-guide.md). Draft: the owner verifies.
   Faculty source: Andersen's chapters in Cohen & Clayman (2011), with the
   owner's update on monitoring (2026-12-14).
   ============================================================= */

window.__OKSAT_CHAPTER = {
    id: 'operation',
    title: 'The operation',
    kicker: '4 · The operation',
    lede: 'Dr. Andersen\'s parotidectomy, step by step: go fast where the nerve never is and slow where it is, find the trunk by landmarks, choose the extent, then the parapharyngeal and submandibular variants.',
    src: 'AND24 · AND25 · AND27 · OWN · RR · CR5 · A21',
    tldr: [
        'Andersen now monitors the facial nerve whenever he dissects it; landmarks and exposure, not technology, make it safe.',
        'Fast and safe: off the sternocleidomastoid, along the posterior digastric, along the tragal cartilage. The nerve never goes there.',
        'Trunk: about 1 to 1.5 cm deep and inferior to the tragal pointer, 6 to 8 mm deep to the tympanomastoid suture, just above the digastric. Blocked: go retrograde.',
        'Four rules: broad front, divide nothing unless sure, never clamp blindly, widen exposure when it is poor.',
        'Parapharyngeal space: divide the stylomandibular ligament and the mandible swings forward; loop, do not ligate, the external carotid.',
        'Submandibular: ligate the facial vessels low and reflect up to save the marginal branch; keep the mylohyoid in view to save XII and the lingual nerve.',
    ],
    sections: [
        {
            id: 'sal-setup',
            ref: [
                'Head_and_Neck/Superficial parotidectomy dissects the facial nerve branches to resect the lateral salivary lobe',
            ],
            n: '4.1',
            title: 'Setup, monitoring and incision',
            blocks: [
                { t: 'p', x: 'Supine, horizontal shoulder roll, head turned away, table rotated 90 degrees, oral intubation. [[src|AND24]] [[src|AND27]]' },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'In the 2011 atlas Andersen asked for full relaxation and no monitor, while Eisele, Kraus (medicolegal) and Friedlander monitored. **He now monitors whenever he dissects the nerve**, so long-acting paralytics are avoided. Keyed to his current practice. [[src|AND24]] [[src|OWN]]' },
                    ],
                },
                { t: 'p', x: 'The editor\'s point still holds: landmarks and wide exposure, not technology, are the keys to safety. [[src|AND24]]' },
                {
                    t: 'table',
                    head: ['Incision', 'Use'],
                    rows: [
                        ['Modified Blair', 'default [[src|AND24]]'],
                        ['Facelift', 'better cosmesis, poor anterior exposure [[src|AND24]]'],
                        ['Abbreviated', 'tail tumors (Kraus) [[src|AND24]]'],
                    ],
                },
                { t: 'p', x: 'Flaps: subplatysmal anteriorly (which does not endanger the marginal branch, per Andersen); posteriorly superficial to the great auricular nerve and external jugular vein. A thick flap reduces Frey syndrome (Eisele). Andersen divides the great auricular nerve; Eisele and Kraus keep its posterior branch for sensation. [[src|AND24]]' },
                { t: 'check', id: 'c1', q: 'Does Dr. Andersen use a facial nerve monitor today, and what does that change for anesthesia?', a: 'Yes, whenever he dissects the nerve; avoid long-acting paralytics.' },
                { t: 'check', id: 'c2', q: 'Which incision trades anterior exposure for cosmesis?', a: 'The facelift incision.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q39', 'salivary-tumors:q40'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['setup'] }],
        },
        {
            id: 'sal-safe-zones',
            n: '4.2',
            title: 'Fast and safe vs slow and meticulous',
            blocks: [
                { t: 'p', x: 'The facial nerve **never enters the sternocleidomastoid** and **never crosses the posterior belly of the digastric**, so mobilizing the tail off the muscle and skeletonizing the digastric are fast and safe. The nerve is **not met before the tragal pointer**, so dissect along the tragal cartilage and keep its perichondrium. [[src|AND24]]' },
                {
                    t: 'figure',
                    src: 'images/oksat/salivary-tumors/trunk-map.svg',
                    alt: 'Lateral view of the right parotid region with three shaded fast-and-safe strips (sternocleidomastoid, posterior digastric, tragal cartilage) converging on a hatched slow zone at the trunk, with landmark depths and the retrograde fallback.',
                    label: 'Figure 4.1',
                    cap: 'Three fast strips, one slow spot. Schematic, right side; Andersen (Cohen atlas Ch 24), landmark depths from the RR deck and Cummings Review Ch 5.',
                },
                {
                    t: 'table',
                    head: ['Fast and safe', 'Slow and meticulous'],
                    rows: [
                        ['tail off the sternocleidomastoid', 'the trunk zone at the stylomastoid foramen [[src|AND24]]'],
                        ['along the posterior digastric', 'the pes anserinus and each branch [[src|AND24]]'],
                        ['along the tragal cartilage to the pointer', 'anything you are not sure is not nerve [[src|AND24]]'],
                        ['monopolar away from the nerve', 'bipolar and scalpel close to it [[src|AND24]]'],
                    ],
                },
                { t: 'check', id: 'c1', q: 'Name the three strips where the nerve never runs.', a: 'The sternocleidomastoid, the posterior belly of the digastric, and the tragal cartilage before the pointer.' },
                { t: 'check', id: 'c2', q: 'Which energy device does Andersen use near the nerve, and which away from it?', a: 'Bipolar (and scalpel) near it; monopolar away from it.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q41'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['safe-zones'] }],
        },
        {
            id: 'sal-trunk-id',
            ref: [
                'Head_and_Neck/The facial nerve main trunk is localized using the tragal pointer, tympanomastoid suture, and digastric ridge',
            ],
            n: '4.3',
            title: 'Finding the trunk',
            blocks: [
                {
                    t: 'table',
                    head: ['Landmark', 'Trunk lies'],
                    rows: [
                        ['Tragal pointer', 'about 1 to 1.5 cm deep and inferior [[src|RR]] [[src|AND24]]'],
                        ['Tympanomastoid suture', '6 to 8 mm medial (deep) [[src|RR]] [[src|CR5]]'],
                        ['Posterior belly of digastric', 'just above its cephalic edge [[src|RR]]'],
                        ['Styloid', 'posterolateral, near its base [[src|RR]]'],
                        ['Stylomastoid foramen', 'most constant; mastoidectomy is the last resort [[src|RR]]'],
                    ],
                },
                {
                    t: 'call',
                    k: 'trap',
                    label: 'Source conflict',
                    blocks: [
                        { t: 'p', x: 'Andersen gives about 1 cm deep to the pointer, near the junction of the ear canal, mastoid tip and digastric; the RR deck and Cummings Review give 1 to 1.5 cm. Learn the range. [[src|AND24]] [[src|RR]]' },
                    ],
                },
                {
                    t: 'call',
                    k: 'pearl',
                    label: 'Andersen\'s four rules',
                    blocks: [
                        { t: 'ol', items: ['No deep hole: dissect on a broad front.', 'Never divide tissue unless sure it is not nerve.', 'Never clamp blindly.', 'If exposure is poor, widen it up and down.'] },
                    ],
                },
                { t: 'p', x: 'A small artery runs parallel and superficial to the trunk and is mistaken for it. After the trunk: pes anserinus, lower division, upper division, buccal branches. The frontotemporal and marginal mandibular branches are the most vulnerable; the duct can mimic a branch but is larger. [[src|AND24]]' },
                { t: 'p', x: 'When tumor blocks the trunk, go **retrograde**: the marginal mandibular along the lower parotid, superficial to the retromandibular vein; the buccal along the parotid duct; the temporal with the superficial temporal vessels. [[src|RR]] [[src|AND24]]' },
                { t: 'check', id: 'c1', q: 'How deep to the tympanomastoid suture is the trunk?', a: '6 to 8 mm.' },
                { t: 'check', id: 'c2', q: 'A tumor sits on the trunk. Which branch do you follow back, and over which vein?', a: 'The marginal mandibular, superficial to the retromandibular vein (or the buccal along the duct).' },
                { t: 'check', id: 'c3', q: 'State Andersen\'s four rules.', a: 'Broad front with no deep hole; divide nothing unless sure it is not nerve; never clamp blindly; widen exposure when it is poor.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q42', 'salivary-tumors:q43', 'facial-reanimation:q6'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['trunk-id'] }],
        },
        {
            id: 'sal-extent',
            ref: [
                'Head_and_Neck/Superficial parotidectomy dissects the facial nerve branches to resect the lateral salivary lobe',
                'Head_and_Neck/Total parotidectomy with facial nerve sacrifice is indicated for direct malignant nerve invasion',
            ],
            n: '4.4',
            title: 'Extent of resection',
            blocks: [
                {
                    t: 'figure',
                    src: 'images/oksat/salivary-tumors/parotidectomy-extent.svg',
                    alt: 'Five parotid diagrams from extracapsular dissection to radical parotidectomy, with the nerve plane and resected tissue shaded, and indications under each.',
                    label: 'Figure 4.2',
                    cap: 'The extent ladder. Schematic; ASCO 2021, Albergotti 2012, Salzano 2025.',
                },
                {
                    t: 'table',
                    head: ['', 'Benign', 'Malignant'],
                    rows: [
                        ['Small, superficial', 'extracapsular, partial superficial or superficial [[src|ALB12]] [[src|ECD]]', 'partial superficial is acceptable if low grade T1 to T2 [[src|A21]]'],
                        ['High grade or T3 to T4', 'n/a', 'at least superficial; consider total or subtotal [[src|A21]]'],
                        ['Deep lobe', 'total, delivering the deep tumor [[src|AND24]]', 'total [[src|A21]]'],
                        ['Nerve', 'always kept', 'kept if working and separable; otherwise resected [[src|A21]]'],
                    ],
                },
                { t: 'p', x: 'For deep lobe tumors Andersen removes the superficial lobe and delivers the tumor by the least-traction route; Kraus delivers it via the lower division and keeps the superficial lobe; Eisele divides and imbricates it. True deep lobe tumors need the nerve identified; accessory lobe tumors shell out (Burkey). [[src|AND24]] [[src|AND27]]' },
                { t: 'p', x: 'Closure: suction drain exiting behind the ear and an airtight closure; Kraus adds repeated Valsalva and a deep extubation. [[src|AND24]]' },
                { t: 'check', id: 'c1', q: 'What is the minimum operation ASCO accepts for a superficial low-grade T1 parotid cancer?', a: 'Partial superficial parotidectomy.' },
                { t: 'check', id: 'c2', q: 'How does Andersen reach a deep lobe tumor, and how does Kraus differ?', a: 'Andersen removes the superficial lobe first; Kraus keeps it and delivers the tumor beneath the lower division.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q46', 'salivary-tumors:q47', 'congenital-neck-masses:q24'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['extent'] }],
        },
        {
            id: 'sal-pps-surgery',
            ref: [
                'Head_and_Neck/The parapharyngeal space is an inverted pyramid connecting peritonsillar, masticator, parotid, and retropharyngeal spaces',
            ],
            n: '4.5',
            title: 'Parapharyngeal space surgery',
            blocks: [
                {
                    t: 'steps',
                    items: [
                        { n: 'Expose', x: 'Find XI along the medial sternocleidomastoid to the digastric, then XII, the internal jugular vein, internal carotid and X. [[src|AND27]]' },
                        { n: 'Open', x: 'Divide the digastric and styloid muscles, then the **stylomandibular ligament** (styloid tip to the inner angle of the mandible): the crucial maneuver for mandibular retraction. It is always deeper than the facial nerve (Burkey). [[src|AND27]]' },
                        { n: 'Control', x: 'Andersen loops and retracts the external carotid rather than ligating it, which he believes lowers first-bite syndrome. [[src|AND27]]' },
                        { n: 'Deliver', x: 'Prestyloid: blunt finger dissection along the pharyngeal wall. Poststyloid: follow the internal carotid and X upward with proximal and distal control. If the capsule ruptures, irrigate extensively (Burkey). [[src|AND27]]' },
                        { n: 'After', x: 'Overnight admission for airway observation; drains out on day 1 or 2 (Burkey). [[src|AND27]]' },
                    ],
                },
                { t: 'p', x: 'Approaches: transoral, transcervical with or without mandibulotomy, transcervical-transparotid, infratemporal fossa and transcervical-transmastoid. A schwannoma can be peeled off its nerve in no more than about a quarter of cases (Burkey). [[src|CR5]] [[src|AND27]]' },
                { t: 'check', id: 'c1', q: 'Which single step lets the mandible swing forward in a transcervical approach?', a: 'Dividing the stylomandibular ligament.' },
                { t: 'check', id: 'c2', q: 'Why does Andersen loop rather than ligate the external carotid?', a: 'He believes it lowers the rate of first-bite syndrome.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q48', 'salivary-tumors:q49'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['pps-surgery'] }],
        },
        {
            id: 'sal-submandibular-minor',
            ref: [
                'Head_and_Neck/Submandibular gland excision requires preservation of the marginal mandibular, lingual, and hypoglossal nerves',
            ],
            n: '4.6',
            title: 'Submandibular gland excision',
            blocks: [
                {
                    t: 'ol',
                    items: [
                        'Incision in a skin crease below the mandible. [[src|AND25]]',
                        'The marginal mandibular branch runs in the gland\'s fascia: ligate the facial vessels low and reflect them upward to protect it. [[src|AND25]]',
                        'Keep the mylohyoid fibers in view: XII and the lingual nerve lie deep to the muscle. Following the digastric inferiorly protects XII and external carotid branches. [[src|AND25]]',
                        'Retract the mylohyoid forward to see the lingual nerve, XII and the duct; divide the submandibular ganglion; ligate the duct distal to any stone; ligate the facial artery above the digastric. [[src|AND25]]',
                    ],
                },
                { t: 'p', x: 'Submandibular tumors are less often benign than parotid tumors (about 57%), so tongue weakness or numbness before surgery is a red flag. [[src|CR5]]' },
                { t: 'check', id: 'c1', q: 'How is the marginal mandibular branch protected in submandibular gland excision?', a: 'Ligate the facial vessels low on the gland and reflect them upward, lifting the branch in the fascia out of the field.' },
                { t: 'check', id: 'c2', q: 'Which muscle do you keep in view to stay superficial to XII and the lingual nerve?', a: 'The mylohyoid.' },
                { t: 'practice', title: 'Apply it', refs: ['salivary-tumors:q50', 'salivary-tumors:q51'] },
            ],
            drill: [{ m: 'salivary-tumors', c: ['submandibular-minor'] }],
        },
    ],
};
