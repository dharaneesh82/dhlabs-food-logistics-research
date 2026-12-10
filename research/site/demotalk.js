/**
 * Demo talk tracks — short cards you can read aloud.
 * Keys match use-case ids in usecases.js (overall + byIndustry).
 */
window.DHLABS_DEMOTALK = {
  /* ========== OVERALL F&B ========== */
  "fb-case-pack": {
    oneLiner: "Bags/cups already packed — people still hand-fill the shipping case.",
    operationToday:
      "After the bagger or filler, packs land on a belt or turntable. One or two operators grab counted packs, drop them into an open corrugated case, fold flaps, and push the case onward. When SKUs change, the pattern changes — so people stay on the job.",
    whereRobotFits:
      "Right after checkweigh / metal detect, beside a case erector. Arm picks packs → places into erected case → case goes to sealer.",
    whyRobotFits:
      "Discrete pick-and-place, repeatable patterns, soft/vacuum EOAT works on bags and cups. Flexible when SKUs change — unlike fixed drop packers. Clear labor + ergonomics ROI.",
    robotDoes:
      "Vacuum or soft-grip arm picks finished packs and nests them into the case. Vision optional if packs are randomly oriented.",
    sayThis:
      "They’re already paying for a fast bagger. The bottleneck moved downstream — humans stuffing cases. That’s our cell: case packing, not frying or bagging.",
    proofPoint: "Kettle Chips video (manual) · Soules/Delkor (robotic bags) · Wells’ Dairy cups",
    notOurJob: "Do not sell fryers, VFFS baggers, or bottle fillers.",
    lineMoment: "Secondary packaging — after primary pack, before palletize",
  },
  "fb-palletize": {
    oneLiner: "Heavy cases stacked by hand all shift — classic mid-plant pain.",
    operationToday:
      "Sealed cases come off the line. Two operators lift 20–55 lb cases onto a pallet, build a pattern, add slip sheets if needed, call a forklift. Space is tight; a giant conventional palletizer often won’t fit.",
    whereRobotFits:
      "End of line after case sealer. Compact cobot or industrial palletizing cell; forklift still moves finished pallets.",
    whyRobotFits:
      "Heaviest ergonomic job in the plant. Proven mid-size ROI (RAIN, Leonard’s, Cascade Coffee). Same cell design works in snacks, bakery, beverage, frozen.",
    robotDoes:
      "Arm picks cases from conveyor, builds the pallet pattern, optionally places slip sheets. Safety scanner on cobot cells.",
    sayThis:
      "Two people lifting a hundred thousand pounds a shift is not a staffing plan — it’s an injury plan. Compact robotic palletizing is the product they already understand.",
    proofPoint: "RAIN (~30 employees, 30 lb cases) · Leonard’s (55 lb BIB, 700→2000+/day)",
    notOurJob: "Not an AMR/AGV warehouse robot — we stay on the packaging line.",
    lineMoment: "End of line — last human station before warehouse",
  },
  "fb-pick-place": {
    oneLiner: "Irregular wrapped items hand-loaded into retail cartons.",
    operationToday:
      "Wrapped frozen sandwiches, bakery loaves, or odd packs arrive randomly on a belt. Workers orient each piece and drop it into carton cavities — high repetition, high turnover.",
    whereRobotFits:
      "Between primary wrap and case packing — vision-guided delta or 6-axis over the carton line.",
    whyRobotFits:
      "Vision + soft gripper handles orientation better than hard automation. White Castle-class results: replace 2–3 people/shift on carton loading.",
    robotDoes:
      "Vision finds item → arm picks → orients → places into carton/tray. Cartoner closes downstream.",
    sayThis:
      "If the product wiggles on the belt, that’s a robot + vision job — not a fixed mechanical loader.",
    proofPoint: "White Castle carton loading · Niverplast bread pick-and-place",
    notOurJob: "Not primary cooking or freezing equipment.",
    lineMoment: "Carton loading — mid packaging",
  },
  "fb-depalletize": {
    oneLiner: "Inbound empties or materials broken down by hand.",
    operationToday:
      "Pallets of empty bottles, cans, film, or ingredient cartons arrive. Workers break layers onto conveyors — repetitive, sometimes heavy.",
    whereRobotFits: "Receiving / packaging-material staging, before fillers or baggers.",
    whyRobotFits:
      "Same arm tech as outbound palletizing — good second cell after we win end-of-line.",
    robotDoes: "Layer or case depalletizing onto conveyor; vision helps mixed layers.",
    sayThis:
      "Once they trust us on outbound palletizing, inbound depalletizing is the natural upsell.",
    proofPoint: "Common packaging-robot pattern; validate per plant",
    notOurJob: "Not first beachhead — sell after case pack / palletize.",
    lineMoment: "Receiving / material prep",
  },
  "fb-reject": {
    oneLiner: "Sensors reject packs — humans still clear the lane.",
    operationToday:
      "Checkweigher or metal detector kicks rejects. An operator clears bins and rework piles between other tasks.",
    whereRobotFits: "Beside reject divert conveyor.",
    whyRobotFits: "Low duty cycle but easy add-on once a packaging cell is installed.",
    robotDoes: "Arm moves rejects to bin or rework belt on sensor signal.",
    sayThis: "Small cell, small pitch — attach it after the main case-pack sale.",
    proofPoint: "HYPOTHESIS until plant-validated",
    notOurJob: "We don’t replace the checkweigher itself.",
    lineMoment: "QA divert",
  },
  "fb-kitting": {
    oneLiner: "Seasonal variety packs built by hand.",
    operationToday: "Operators assemble mixed-SKU display packs from several lanes.",
    whereRobotFits: "Special kitting station — usually seasonal.",
    whyRobotFits: "High value per pack, but more engineering per SKU — later productization.",
    robotDoes: "Multi-pick cell builds mixed cartons.",
    sayThis: "Great Phase-2 SKU after standard case packing is productized.",
    proofPoint: "HYPOTHESIS",
    notOurJob: "Not wave-1 standard product.",
    lineMoment: "Specialty pack",
  },
  "fb-basket": {
    oneLiner: "Bakery route baskets stacked by hand for trucks.",
    operationToday:
      "Packed bread goes into returnable baskets; workers stack baskets for route delivery — repetitive, heavy, dock-congested.",
    whereRobotFits: "After bagging / basket load, before dock staging.",
    whyRobotFits:
      "Huge bakery labor pain — but basket geometries vary; need EOAT library after core case/pallet cells.",
    robotDoes: "Stack/unstack baskets or load product into baskets.",
    sayThis: "Bakery packaging rooms are the most labor-intensive area — baskets are the dock version of that pain.",
    proofPoint: "AMF Workhorse basket systems · Baking Business packaging labor coverage",
    notOurJob: "Not oven or slicer replacement.",
    lineMoment: "Route staging / dock",
  },
  "fb-process": {
    oneLiner: "Fry / bake / fill machines — not our first product.",
    operationToday: "Operators monitor dedicated process equipment.",
    whereRobotFits: "Usually nowhere for DHLabs wave 1.",
    whyRobotFits: "Doesn’t — process OEMs own this.",
    robotDoes: "N/A as first SKU",
    sayThis: "We don’t sell fryers. We sell what happens after the bag comes out.",
    proofPoint: "Industry structure",
    notOurJob: "Entire primary process category",
    lineMoment: "Primary process",
  },
  "fb-vffs": {
    oneLiner: "Bagging/filling machines beat arms on cycle time.",
    operationToday: "VFFS / fillers run high bpm with dedicated sealing physics.",
    whereRobotFits: "Nowhere as a VFFS replacement.",
    whyRobotFits: "Doesn’t — wrong tool.",
    robotDoes: "N/A",
    sayThis: "If they’re shopping for a bagger, introduce us to whoever owns case packing after it.",
    proofPoint: "Packaging OEM dominance",
    notOurJob: "VFFS / filler replacement",
    lineMoment: "Primary pack",
  },
  "fb-slaughter": {
    oneLiner: "Highest poultry labor — wrong first beachhead for us.",
    operationToday: "Hang, eviscerate, cut-up — specialized washdown lines.",
    whereRobotFits: "Specialized protein OEMs — not DHLabs first wave.",
    whyRobotFits: "Labor pain is real; liability + IP69K + domain expertise is not our wave-1 strength.",
    robotDoes: "N/A first product",
    sayThis: "In poultry we sell bagged-product case packing later — not slaughter robots.",
    proofPoint: "Industry structure",
    notOurJob: "Slaughter / primary cut-up",
    lineMoment: "Kill / cut floor",
  },

  /* ========== SNACKS ========== */
  "snacks-case": {
    oneLiner: "Chip bags on a turntable — people still build the case by hand.",
    operationToday:
      "VFFS drops bags onto a table or chute. Operators count bags into corrugated (e.g. 7–72 per case depending on size), fold flaps, shove case to pallet. Ballreich: bags fall to lower level; four turntables; hand case-pack. Mikesell’s publicly evaluating automatic case packing.",
    whereRobotFits:
      "Lower packaging room / after bagger accumulation — vacuum arm into erected cases.",
    whyRobotFits:
      "Bags are discrete, gripper-friendly, high repetition. After bagger upgrades, this becomes the bottleneck. Same cell repeats across regional chip plants.",
    robotDoes: "Pick bags → place pattern in case → optional vision for orientation.",
    sayThis:
      "Show the Kettle video: bags already made, humans still packing cases. That’s the demo — our robot lives there.",
    proofPoint: "Kettle manual case pack video · Ballreich plant feature · Quest robotic snack pack line",
    notOurJob: "Fryer, slicer, or VFFS",
    lineMoment: "After bagging → before pallet",
  },
  "snacks-pallet": {
    oneLiner: "Sealed chip cartons stacked onto pallets by hand.",
    operationToday:
      "After case seal, operators lift cartons onto pallets for DSD or warehouse. Light-but-repetitive or heavier multipacks — always end-of-shift fatigue.",
    whereRobotFits: "After case sealer, before stretch-wrap.",
    whyRobotFits: "Standard palletizing cell; works next to case-pack cell as a pair.",
    robotDoes: "Palletize sealed cartons; wrapper downstream.",
    sayThis: "Case pack and palletize are the twin snacks products — sell as a line, not two unrelated machines.",
    proofPoint: "Lay’s robotic carton-to-pallet video · regional plants still manual",
    notOurJob: "Stretch wrapper OEM replacement (integrate with it)",
    lineMoment: "End of snack packaging",
  },
  "snacks-reject": {
    oneLiner: "Underweight/metal-detect bags cleared by hand.",
    operationToday: "Reject chute fills; operator dumps bins between tasks.",
    whereRobotFits: "Beside metal detect / checkweigh divert.",
    whyRobotFits: "Add-on after case-pack cell is sold.",
    robotDoes: "Bin loading / rework divert assist.",
    sayThis: "Nice option once we’re already in the packaging room.",
    proofPoint: "HYPOTHESIS",
    notOurJob: "Replacing inspection sensors",
    lineMoment: "QA",
  },
  "snacks-fry": {
    oneLiner: "Fryer room is Heat & Control territory — not ours.",
    operationToday: "Continuous fry / season monitored by process techs.",
    whereRobotFits: "Nowhere for wave 1.",
    whyRobotFits: "Wrong product category.",
    robotDoes: "N/A",
    sayThis: "We start after the bag is sealed — never in the fryer aisle.",
    proofPoint: "Process OEM landscape",
    notOurJob: "Entire fry/season process",
    lineMoment: "Primary process",
  },

  /* ========== BAKERY ========== */
  "bakery-pick": {
    oneLiner: "Delicate breads/rolls placed into boxes by hand.",
    operationToday:
      "After cool/slice/bag, operators place loaves or rolls into shipping boxes or trays. Fragile product — fixed automation often bruises. Midsize bakeries now buying cobots for this exact job.",
    whereRobotFits: "Packaging room after bagger/slicer — gentle pick into box/tray.",
    whyRobotFits:
      "Soft gripper + optional vision. Packaging room is the most labor-intensive bakery area. Soft touch beats hard automation on artisan/fragile goods.",
    robotDoes: "Gentle pick-and-place into boxes/trays; closer downstream.",
    sayThis:
      "Play Niverplast side-by-side: manual bread packing vs robot. That’s the bakery pitch in 20 seconds.",
    proofPoint: "Niverplast manual vs robot videos · Baking Business midsize bakery robotics",
    notOurJob: "Oven, proofer, or mixer replacement",
    lineMoment: "Bakery packaging room",
  },
  "bakery-basket": {
    oneLiner: "Route baskets stacked for truck — last frontier labor.",
    operationToday:
      "Filled baskets stacked by hand for DSD routes. Industry press calls basket/dock automation a last frontier after slicing/bagging upgrades.",
    whereRobotFits: "After pack-off, before dock / route staging.",
    whyRobotFits: "High injury + turnover; sells after pick-place cell is trusted.",
    robotDoes: "Basket stack / unstack or case-into-basket load.",
    sayThis: "If they already bag automatically, ask who stacks baskets for the trucks — that’s often still human.",
    proofPoint: "Baking Business capital spending / dock automation · AMF basket handling",
    notOurJob: "Truck loading AMR (different product)",
    lineMoment: "Route dock",
  },
  "bakery-pan": {
    oneLiner: "Heavy bake pans stacked between cycles.",
    operationToday: "Pans/lids handled between oven cycles — repetitive strain.",
    whereRobotFits: "Near depan / pan return — AMF-class stacker cells.",
    whyRobotFits: "Real pain, but specialized bakery OEM domain — MEDIUM for us.",
    robotDoes: "Robotic pan stack/unstack.",
    sayThis: "We can discuss pan handling after packaging cells — don’t lead with it.",
    proofPoint: "AMF High-Speed Bread robotic stacker",
    notOurJob: "Lead SKU for DHLabs",
    lineMoment: "Pan return",
  },
  "bakery-oven": {
    oneLiner: "Mix/proof/bake — bakery OEM world.",
    operationToday: "Process automation by AMF-class suppliers.",
    whereRobotFits: "Not DHLabs first SKU.",
    whyRobotFits: "Doesn’t fit our wedge.",
    robotDoes: "N/A",
    sayThis: "We’re packaging-room robots, not oven builders.",
    proofPoint: "OEM structure",
    notOurJob: "Primary bakery process",
    lineMoment: "Process",
  },

  /* ========== BEVERAGE ========== */
  "bev-pallet": {
    oneLiner: "30–55 lb beverage cases stacked until someone gets hurt.",
    operationToday:
      "Fill/cap/label already automatic. Humans stack finished cases. RAIN: two operators, 30 lb cases, ~100k lb/shift before cobot. Leonard’s: 55 lb bag-in-box, ~700/day before robot → 2000+ after.",
    whereRobotFits:
      "After case/shrink pack, compact footprint cell — often fits where a giant palletizer won’t.",
    whyRobotFits:
      "Cleanest ROI story in F&B. Buyer already understands packaging capex. Dryer than poultry. Same pitch from water to syrup.",
    robotDoes: "Cobot or industrial palletizer builds pallets; scanner safety on cobots.",
    sayThis:
      "Ask: how many people stack cases today, how heavy, how many per minute? Then tell the RAIN or Leonard’s story — peers their size already bought this.",
    proofPoint: "RAIN Packworld/Robotiq · Leonard’s A3/Schneider case study",
    notOurJob: "Blow molder / filler OEM",
    lineMoment: "End of beverage line",
  },
  "bev-case": {
    oneLiner: "Multipacks into corrugated when SKUs defeat fixed packers.",
    operationToday:
      "Shrink bundles or bottles hand-packed into cases when variety is high or space is tight for a dedicated packer.",
    whereRobotFits: "After multipack/shrink, before palletize.",
    whyRobotFits: "Flexible robotic case packing for SKU churn at independents.",
    robotDoes: "Robotic case/tray pack of multipacks or bottles.",
    sayThis: "If they have six pack formats and one tiny packaging room, flexibility beats a hard-tooled packer.",
    proofPoint: "Pepsi factory case packing footage · mid-size bottler pattern",
    notOurJob: "Primary fill/cap",
    lineMoment: "Secondary pack",
  },
  "bev-depal": {
    oneLiner: "Empty can/bottle pallets broken down inbound.",
    operationToday: "Workers depalletize empties onto unscrambler feeds.",
    whereRobotFits: "Front of fill line / receiving.",
    whyRobotFits: "Second cell after outbound palletize wins.",
    robotDoes: "Depalletize empties to conveyor.",
    sayThis: "Outbound first, inbound second — same plant relationship.",
    proofPoint: "LIKELY — validate plant-by-plant",
    notOurJob: "First pitch",
    lineMoment: "Inbound empties",
  },
  "bev-fill": {
    oneLiner: "Fillers are already automatic — don’t pitch here.",
    operationToday: "Blow/rinse/fill/cap/label OEM lines.",
    whereRobotFits: "Nowhere for our arm as filler replacement.",
    whyRobotFits: "Wrong tool.",
    robotDoes: "N/A",
    sayThis: "Walk past the filler. Stop at whoever is stacking cases.",
    proofPoint: "Any modern bottling tour",
    notOurJob: "Fill/cap/label",
    lineMoment: "Primary fill",
  },

  /* ========== FROZEN ========== */
  "frozen-carton": {
    oneLiner: "Wrapped frozen items hand-loaded into retail cartons in the cold.",
    operationToday:
      "After flow-wrap, 2–3 workers/shift orient and load cartons (White Castle before robots). Cold room = hiring nightmare.",
    whereRobotFits: "Between wrap and case pack — vision delta over carton lane.",
    whyRobotFits:
      "Vision handles random orientation; cold labor pain sells the project. Phase 2 only because cold-rated hardware is harder than ambient snacks.",
    robotDoes: "Vision-guided carton loading at high rate.",
    sayThis:
      "White Castle replaced carton loaders with deltas — same story at mid-size frozen plants still doing it by hand. Great Kitchens robot-cartoned then still hand case-packed — next gap is ours.",
    proofPoint: "White Castle Packworld · Great Kitchens Baking Business 2024",
    notOurJob: "Spiral freezer OEM",
    lineMoment: "Carton load in pack room",
  },
  "frozen-case": {
    oneLiner: "Cartoned frozen goods still hand case-packed.",
    operationToday:
      "Even after robotic cartoning (Great Kitchens), cartons can be manually case packed, taped, coded, then palletized to freezer.",
    whereRobotFits: "After cartoner, before palletize / freezer warehouse.",
    whyRobotFits: "Secondary case pack remains the wedge when primary cartoning was automated first.",
    robotDoes: "Robotic or guided case packing of frozen cartons/bags.",
    sayThis:
      "Ask what happens after the carton closer — if the answer is ‘people still case it,’ that’s the meeting.",
    proofPoint: "Great Kitchens — robotic carton, manual case · Brenton frozen pizza case pack",
    notOurJob: "Primary freeze process",
    lineMoment: "Secondary case",
  },
  "frozen-pallet": {
    oneLiner: "Cold palletizing — high turnover, medium for first wave.",
    operationToday: "Stacking cases in cold — worst retention job.",
    whereRobotFits: "Cold packaging room end-of-line.",
    whyRobotFits: "Strong pain, but cold-rated cell is harder than ambient — after Top 3.",
    robotDoes: "Cold-rated palletizing arm.",
    sayThis: "We win ambient palletizing first, then bring the same architecture into cold rooms.",
    proofPoint: "Cold-chain automation trade coverage",
    notOurJob: "Wave-1 lead in freezing environments",
    lineMoment: "Cold EOL",
  },
  "frozen-topping": {
    oneLiner: "Pizza topping / assembly — complex food contact.",
    operationToday: "Humans still style toppings on many lines.",
    whereRobotFits: "Possible later; not first wave.",
    whyRobotFits: "Vision + food-contact variability — high engineering, low repeatability for us now.",
    robotDoes: "Specialized later",
    sayThis: "We don’t lead with topping robots — we lead with carton/case after the freezer.",
    proofPoint: "HYPOTHESIS / Table 87-style human-heavy lines",
    notOurJob: "First SKU",
    lineMoment: "Assembly",
  },

  /* ========== POULTRY ========== */
  "poultry-case": {
    oneLiner: "Bagged nuggets/protein still hand-cased — our poultry entry.",
    operationToday:
      "Further-processed bags go to case pack. Soules installed vision-guided Delkor EVO because labor + SKU changeovers hurt. Peer plants still hand-case.",
    whereRobotFits: "Secondary pack after bagger — dry-ish packing room preferred.",
    whyRobotFits:
      "Proven robotic case packing of bags. Better DHLabs entry than slaughter. Still Phase 2 overall because washdown/sanitation culture is heavier than snacks.",
    robotDoes: "Vision-guided case pack of bagged poultry products.",
    sayThis:
      "In poultry we don’t talk kill floor. We talk bags into boxes — Soules already proved the cell.",
    proofPoint: "Soules / Delkor EVO · Packaging World Soules feature",
    notOurJob: "Slaughter / debone robots",
    lineMoment: "Further-process secondary pack",
  },
  "poultry-tray": {
    oneLiner: "Tray fill/sort before wrap — specialized washdown.",
    operationToday: "Hand tray style/sort to wrappers; Gerber used Intralox tray sort to cut labor.",
    whereRobotFits: "Tray pack area — washdown capable.",
    whyRobotFits: "Real, but specialized protein OEMs; MEDIUM for us.",
    robotDoes: "RoboPacker-class or tray-sort systems.",
    sayThis: "Acknowledge tray labor, then steer to bagged case pack as our beachhead.",
    proofPoint: "JBT Marel RoboPacker · Intralox Gerber",
    notOurJob: "Lead DHLabs poultry SKU",
    lineMoment: "Tray pack",
  },
  "poultry-pallet": {
    oneLiner: "Cold/wet secondary palletizing.",
    operationToday: "Case stacking in secondary rooms — washdown constraint.",
    whereRobotFits: "After case pack in secondary area.",
    whyRobotFits: "Same as other palletizing — needs washdown-capable hardware.",
    robotDoes: "Washdown palletizer.",
    sayThis: "Pair with poultry case pack in Phase 2 proposals.",
    proofPoint: "Bell & Evans robotic cold palletize · Harpak-ULMA labor coverage",
    notOurJob: "Wave-1 ambient focus",
    lineMoment: "Secondary EOL",
  },
  "poultry-slaughter": {
    oneLiner: "Kill floor — not our demo.",
    operationToday: "Hang/eviscerate/cut — specialized OEMs.",
    whereRobotFits: "Not DHLabs first product.",
    whyRobotFits: "Wrong beachhead.",
    robotDoes: "N/A",
    sayThis: "If the conversation goes to slaughter robotics, redirect to secondary packaging.",
    proofPoint: "Domain OEMs",
    notOurJob: "Kill / cut robotics",
    lineMoment: "Primary protein",
  },

  /* ========== DAIRY ========== */
  "dairy-case": {
    oneLiner: "Cheese blocks or cups hand-cased at mid-size plants.",
    operationToday:
      "Retail cheese or cultured cups packed into cases by hand when SKU count is high. Large plants (Cabot/Sargento-class) may already robotize — mid converters often haven’t.",
    whereRobotFits: "After primary pack, before cold palletize.",
    whyRobotFits:
      "Proven robotic loaders exist — opportunity is real but less universal than snacks/bakery/beverage, so not Top 3 lead.",
    robotDoes: "Robotic cheese/cup case packing.",
    sayThis:
      "Dairy is on the radar for flexible case pack — we don’t lead the company story with yogurt washdown cells.",
    proofPoint: "Cabot/Delkor cheese loader · washdown yogurt packaging case study",
    notOurJob: "Cheese vat / make room automation as first SKU",
    lineMoment: "Dairy secondary pack",
  },
  "dairy-pallet": {
    oneLiner: "Palletizing already solved at Sargento-scale — hunt mid plants still manual.",
    operationToday: "Hand stack where robots weren’t centralized yet.",
    whereRobotFits: "Cold EOL at mid-size cheese/cultured plants.",
    whyRobotFits: "Same palletize cell — only where still manual.",
    robotDoes: "Palletizing cell.",
    sayThis: "Ask if palletizing is still manual on any line — big dairies often already bought Fanuc-class cells.",
    proofPoint: "Sargento Packworld robots replaced manual palletizing",
    notOurJob: "Assume every dairy needs this",
    lineMoment: "Cold EOL",
  },
  "dairy-make": {
    oneLiner: "Artisan cheese make — hands-on by design.",
    operationToday: "Vat work, hooping, aging — craft process.",
    whereRobotFits: "Usually not arm ROI at micro creameries.",
    whyRobotFits: "Too small / process-specific.",
    robotDoes: "N/A",
    sayThis: "Hook’s-scale plants are completeness samples — not ICP.",
    proofPoint: "Hook’s Cheese plant feature",
    notOurJob: "Micro artisan make rooms",
    lineMoment: "Make room",
  },
};

/** Industry-level summary cards (category view) */
window.DHLABS_INDUSTRY_PITCH = {
  snacks: {
    demoTitle: "Snacks — at a glance",
    cards: [
      {
        label: "Category in one line",
        tone: "info",
        text: "Regional chip plants automate fry→bag first. Humans remain on bags→cases→pallets.",
      },
      {
        label: "Where we stand",
        tone: "fit",
        text: "Packaging room after the bagger — not the fryer aisle.",
      },
      {
        label: "Why we chose it",
        tone: "why",
        text: "Dense US mid-market, dryer hygiene than poultry, video proof of manual + robotic case packing.",
      },
    ],
  },
  bakery: {
    demoTitle: "Commercial bakery — at a glance",
    cards: [
      {
        label: "Category in one line",
        tone: "info",
        text: "Commercial bakeries (not retail cafés). Packaging room is the most labor-heavy zone.",
      },
      {
        label: "Where we stand",
        tone: "fit",
        text: "Gentle pick into boxes/trays; then basket stack for routes.",
      },
      {
        label: "Why we chose it",
        tone: "why",
        text: "~2,800+ plants; midsize bakeries actively buying cobots; fragile product needs arms.",
      },
    ],
  },
  beverage: {
    demoTitle: "Beverage — at a glance",
    cards: [
      {
        label: "Category in one line",
        tone: "info",
        text: "Fill/cap/label is done. Pain is stacking heavy finished cases in a small footprint.",
      },
      {
        label: "Where we stand",
        tone: "fit",
        text: "End of line compact palletizing (and flexible case pack when SKUs explode).",
      },
      {
        label: "Why we chose it",
        tone: "why",
        text: "RAIN-size plants already buy cobot palletizers. Cleanest ergonomic math in F&B.",
      },
    ],
  },
  frozen: {
    demoTitle: "Frozen — Phase 2",
    cards: [
      {
        label: "Category in one line",
        tone: "info",
        text: "Carton load + case pack in cold rooms — brutal hiring, great robot evidence.",
      },
      {
        label: "Where we stand",
        tone: "fit",
        text: "Vision carton loading and case packing after wrap/freeze.",
      },
      {
        label: "Why not first",
        tone: "why",
        text: "Cold-rated hardware + hygiene harder than ambient Top 3 beachheads.",
      },
    ],
  },
  poultry: {
    demoTitle: "Poultry — later, secondary pack only",
    cards: [
      {
        label: "Category in one line",
        tone: "info",
        text: "Extreme labor pain — but washdown + kill-floor robotics are not our first product.",
      },
      {
        label: "Where we stand",
        tone: "fit",
        text: "Bagged further-process case packing (Soules-style) — not slaughter.",
      },
      {
        label: "Why not first",
        tone: "why",
        text: "IP69K, sanitation culture, liability. Win dry packaging cells first.",
      },
    ],
  },
  dairy: {
    demoTitle: "Dairy — selective, not lead",
    cards: [
      {
        label: "Category in one line",
        tone: "info",
        text: "Mid converters may still hand-case cheese/cups; mega plants often already robotized EOL.",
      },
      {
        label: "Where we stand",
        tone: "fit",
        text: "Flexible case packing where SKUs are high and palletizing isn’t centralized yet.",
      },
      {
        label: "Why not first",
        tone: "why",
        text: "Less universal gap than snacks/bakery/beverage; washdown still required.",
      },
    ],
  },
};
