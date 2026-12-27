/* =============================================================
   needles-data.js — needles.html: needles, sutures, combinations.

   Lengths, curves, points, strengths and product codes are Ethicon's
   (2024 US Wound Closure Catalog; Wound Closure Manual for the code
   meanings). `use` is the owner's handout where it covers the needle.
   In COMBOS the suture comes from the owner's own note (`note`, a Wiki
   path) or Quiz item (`quiz`); the needle is one Ethicon sells that
   suture on, and stays a draft until the owner checks it.
   check-data.mjs ("Needles") resolves every name and note.
   ============================================================= */
window.NEEDLES = {
    /* arc: fraction of a circle; 0 = straight. mm: length along the curve. */
    FAMILIES: [
        { point: 'taper', label: 'Taper', items: [
            { id: 'RB-1', of: 'Renal (artery) Bypass', arc: 1 / 2, mm: 17, use: 'Deep or internal soft tissue' },
            { id: 'RB-2', of: 'Renal (artery) Bypass', arc: 1 / 2, mm: 13, use: 'As RB-1, smaller' },
            { id: 'SH-1', of: 'Small Half circle', arc: 1 / 2, mm: 22, use: 'General soft tissue' },
            { id: 'SH', of: 'Small Half circle', arc: 1 / 2, mm: 26, use: 'Larger, for deeper bites' },
            { id: 'CT-2', of: 'Circle Taper', arc: 1 / 2, mm: 26, use: 'Strong, for tough tissue' },
            { id: 'UR-6', of: 'Urology', arc: 5 / 8, mm: 26, use: 'Deep or confined spaces' },
            { id: 'BV100-4', of: 'Blood Vessel', arc: 3 / 8, mm: 5.1, use: 'Under the microscope' },
        ] },
        { point: 'reverse', label: 'Reverse cutting', items: [
            { id: 'PS-1', of: 'Plastic Surgery', arc: 3 / 8, mm: 24, use: 'Skin and tough tissue' },
            { id: 'PS-2', of: 'Plastic Surgery', arc: 3 / 8, mm: 19, use: 'As PS-1, smaller' },
            { id: 'PS-4', of: 'Plastic Surgery', arc: 1 / 2, mm: 16, use: 'General surgical use' },
            { id: 'P-3', of: 'Plastic', arc: 3 / 8, mm: 13, use: 'Fine precision work' },
            { id: 'FS-1', of: 'For Skin', arc: 3 / 8, mm: 24, use: 'Stronger, for tough tissue' },
            { id: 'FS-2', of: 'For Skin', arc: 3 / 8, mm: 19, use: 'As FS-1, smaller' },
        ] },
        { point: 'cutting', label: 'Conventional cutting', items: [
            { id: 'PC-1', of: 'Precision Cosmetic', arc: 3 / 8, mm: 13, use: 'Delicate plastic or cosmetic surgery' },
        ] },
        { point: 'straight', label: 'Straight cutting', items: [
            { id: 'SC-1', of: 'Straight Cutting', arc: 0, mm: 13, use: 'Passed by hand; plain gut' },
            { id: 'KS', of: 'Keith Straight', arc: 0, mm: 60, use: 'Passed by hand' },
        ] },
    ],

    /* pts: [day, percent of first strength, label]. Only published figures. */
    SUTURES: [
        { id: 'Vicryl', gen: 'polyglactin 910, coated', build: 'Braided', color: 'Violet or undyed', pts: [[0, 100], [14, 75], [21, 50], [28, 25]], gone: '56–70 days', use: 'General soft tissue, and ties. Not for heart, vessels or nerve.' },
        { id: 'Vicryl Rapide', gen: 'polyglactin 910, lower molecular weight', build: 'Braided', color: 'Undyed', pts: [[0, 100], [5, 50], [14, 0]], gone: '42 days', use: 'Skin and mucosa only, where 7–10 days of support is enough. Falls off by itself. Not for ties.' },
        { id: 'Monocryl, undyed', gen: 'poliglecaprone 25', build: 'Monofilament', color: 'Undyed', pts: [[0, 100], [7, 55, '50–60%'], [14, 25, '20–30%'], [21, 0]], gone: '91–119 days', use: 'Under the skin: subcuticular closure. Not for fascia.' },
        { id: 'Monocryl, violet', gen: 'poliglecaprone 25', build: 'Monofilament', color: 'Violet', pts: [[0, 100], [7, 65, '60–70%'], [14, 35, '30–40%'], [28, 0]], gone: '91–119 days', use: 'Soft tissue and ties. Holds a week longer than undyed.' },
        { id: 'PDS II, 3-0 and larger', gen: 'polydioxanone', build: 'Monofilament', color: 'Violet or undyed', pts: [[0, 100], [14, 80], [28, 70], [42, 60]], gone: '182–238 days', use: 'Soft tissue that needs support for up to 6 weeks.' },
        { id: 'PDS II, 4-0 and smaller', gen: 'polydioxanone', build: 'Monofilament', color: 'Violet or undyed', pts: [[0, 100], [14, 60], [28, 40], [42, 35]], gone: '182–238 days', use: 'As above. The fine sizes lose strength sooner.' },
        { id: 'Fast gut', gen: 'plain gut, heat-treated', build: 'Twisted collagen', color: 'Yellowish tan', pts: [[0, 100], [7, 0]], gone: '21–42 days', use: 'Skin only, for 5–7 days of support. Never buried. Ethicon has discontinued it.', ended: true },
        { id: 'Plain gut', gen: 'collagen', build: 'Twisted collagen', color: 'Yellowish tan', pts: [], note: 'Strength lasts 7–10 days; no percentages published', gone: '56–120 days', use: 'Tissue that heals fast and needs little support. Ethicon has discontinued it.', ended: true },
        { id: 'Chromic gut', gen: 'collagen, chromium salts', build: 'Twisted collagen', color: 'Brown', pts: [], note: 'No percentages published', gone: '90–133 days', use: 'Chromium slows absorption and calms the reaction. Ethicon has discontinued it.', ended: true },
        { id: 'Prolene', gen: 'polypropylene', build: 'Monofilament', color: 'Blue or clear', pts: [[0, 100], [42, 100, 'no loss']], gone: 'Never', use: 'Permanent. Tissue does not weaken it.' },
        { id: 'Ethilon', gen: 'nylon', build: 'Monofilament', color: 'Black, green or clear', pts: [], note: 'Slow loss over years; no percentages published', gone: 'Never', use: 'Skin that will have its stitches out; micro sizes for nerve and vessel.' },
        { id: 'Silk', gen: 'fibroin, Perma-Hand', build: 'Braided', color: 'Black', pts: [], note: 'Gradual loss; no percentages published', gone: 'Never', use: 'Ties and stay stitches. The most tissue reaction of these.' },
    ],

    COMBOS: [
        { area: 'Skin', rows: [
            { job: 'Face, stitches to come out', suture: '5-0 or 6-0 Prolene', needle: 'P-3', code: '8698G, 8695G', quiz: ['facial-trauma-evaluation', 'q10'] },
            { job: 'Face, stitches that fall out', suture: '5-0 fast gut', needle: 'PC-1', code: '1915G', ended: 'Now Express Gut B1915N, or 5-0 Vicryl Rapide VR834', quiz: ['facial-trauma-evaluation', 'q10'] },
            { job: 'Neck, under the skin', suture: '4-0 Monocryl', needle: 'PS-2', code: 'MCP496G', note: 'Laryngology/Standard open tracheotomy utilizes horizontal intersinusoidal or Bjork flap entry' },
            { job: 'Drain stitch', suture: '3-0 nylon', needle: 'PS-1', code: '1663G', note: 'Head_and_Neck/Deep neck space infections spread along cervical fascial planes between the pharynx, mediastinum, and skull base' },
        ] },
        { area: 'Deep and mucosa', rows: [
            { job: 'Muscle and deep tissue', suture: '3-0 Vicryl', needle: 'SH', code: 'VCP416H', note: 'FPRS/Monofilament versus braided absorbable and non-absorbable sutures have distinct tissue reactivity' },
            { job: 'Deep tissue, finer', suture: '4-0 Vicryl', needle: 'RB-1', code: 'VCP214H', note: 'FPRS/Monofilament versus braided absorbable and non-absorbable sutures have distinct tissue reactivity' },
            { job: 'Mucosa', suture: '4-0 chromic', needle: 'RB-1', code: 'U203H', ended: 'Or 4-0 Vicryl VCP214H', note: 'FPRS/Monofilament versus braided absorbable and non-absorbable sutures have distinct tissue reactivity' },
            { job: 'Pharynx, inverting first layer', suture: '3-0 Vicryl', needle: 'SH', code: 'VCP416H', note: 'Head_and_Neck/Primary pharyngeal closure after total laryngectomy utilizes an inverting Connell technique' },
            { job: 'Bleeding tonsil bed, figure-of-8', suture: '2-0 or 3-0 Vicryl', needle: 'SH', code: 'VCP417H, VCP416H', note: 'Laryngology/Operative post-tonsillectomy hemorrhage control employs suction cautery, pillar suturing, and orogastric suctioning' },
        ] },
        { area: 'Airway', rows: [
            { job: 'Tracheal stay stitch, adult', suture: '2-0 Prolene or silk', needle: 'SH', code: '8833H, K833H', note: 'Laryngology/Standard open tracheotomy utilizes horizontal intersinusoidal or Bjork flap entry' },
            { job: 'Tracheal stay stitch, child', suture: '3-0 or 4-0 Prolene', needle: 'RB-1', code: '8872H, 8871H', note: 'Pediatrics/Pediatric tracheostomy mandates horizontal skin incision, vertical tracheal split sparing the cricoid, and bilateral stay sutures to mitigate accidental decannulation' },
        ] },
        { area: 'Cartilage, ear and nose', rows: [
            { job: 'Cartilage', suture: '5-0 PDS', needle: 'P-3', code: 'Z493G', note: 'FPRS/Monofilament versus braided absorbable and non-absorbable sutures have distinct tissue reactivity' },
            { job: 'Ear bolster after a hematoma', suture: '3-0 Prolene', needle: 'FS-1', code: '8684G', note: 'Otology/Auricular hematoma evacuation and bolster compression prevents permanent cauliflower ear deformity' },
            { job: 'Septum, quilting', suture: '4-0 plain gut', needle: 'SC-1', code: '1824H', ended: 'Ask what your room stocks instead', note: 'Sinus/Caudal septoplasty corrects caudal subluxation and external valve collapse through swinging-door relocation and L-strut preservation' },
            { job: 'Septal splints', suture: '3-0 nylon', needle: 'KS', code: '627H', note: 'FPRS/Nasal bone fractures are reduced within seven to fourteen days using closed reduction under local or general anesthesia' },
        ] },
        { area: 'Microscope', rows: [
            { job: 'Nerve repair, epineurium', suture: '9-0 nylon', needle: 'BV100-4', code: '2829G', note: 'FPRS/Epineural neurorrhaphy and cable nerve grafting restore facial continuity within twelve months' },
        ] },
    ],
};
