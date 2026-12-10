/**
 * Logistics robotic-arm use cases for DHLabs.
 */
window.DHLABS_LOGISTICS_USECASES = {
  overallFood: {
    // Kept key name overallFood so existing renderOverallUC works; content is logistics-wide.
    title: "Overall Logistics — where robotic arms win",
    summary:
      "Across US warehouses, travel automation (AMRs/ASRS) and conveyors are advancing fast. Humans remain on discrete case handling at the dock and at pallet build — depalletizing mixed inbound, stacking outbound pallets, and some full-case picks. DHLabs should productize those arm cells, not compete as an AMR vendor first.",
    whyChooseFoodFirst: [
      "Dock and pallet jobs are ergonomic injury magnets — easy ROI story.",
      "Cases and cartons are discrete objects — natural for vacuum EOAT arms.",
      "Mid-size 3PLs automate travel later; end-of-line/receive often still manual.",
      "Same palletize/depalletize cell repeats across 3PL, grocery DC, and e-comm FCs.",
      "Public proof exists (SHIP8 arms, OSARO depalletize, NorthShore palletize, Stretch/Pixmo unload).",
    ],
    whyNotPrimaryProcess: [
      "AMR fleets, shuttle AS/RS, and cross-belt sorters are specialized platforms — not DHLabs wave-1 SKU.",
      "Each-picking robotics is crowded (Soft Robotics, RightHand, etc.) and SKU-chaotic.",
      "Full trailer unload often needs mobile manipulators — Phase 2 product class.",
    ],
    highLevelUseCasesAllCompaniesFollow: [
      {
        name: "Receive / unload",
        typicalAutomation: "MANUAL or emerging mobile robots",
        robotFit: "HIGH for fixed depalletize; Phase 2 for trailer unload",
      },
      {
        name: "Putaway / storage",
        typicalAutomation: "Forklift / AMR / ASRS",
        robotFit: "LOW for arm",
      },
      {
        name: "Pick (case or each)",
        typicalAutomation: "MANUAL or GTP",
        robotFit: "MEDIUM case; LOW each first wave",
      },
      {
        name: "Pack",
        typicalAutomation: "MANUAL / MIXED",
        robotFit: "MEDIUM later",
      },
      {
        name: "Palletize outbound",
        typicalAutomation: "MANUAL at many mid sites",
        robotFit: "HIGH",
      },
      {
        name: "Ship / yard",
        typicalAutomation: "Forklift",
        robotFit: "LOW",
      },
    ],
    highPotential: [
      {
        id: "log-palletize",
        name: "Outbound case palletizing",
        priority: "HIGH",
        manualProblem: "Workers stack cases onto pallets for carrier freight — peak hiring pain.",
        robotDoes: "Arm builds pallet patterns from conveyor; wrapper downstream.",
        whereFits: "Shipping dock / end of pack line",
        gripper: "Vacuum plenum / foam for mixed case tops",
        sensors: "Barcode for pattern; safety scanner on cobot cells",
        whyHigh: "Same cell as F&B EOL; proven at mid DCs (NorthShore, SHIP8).",
        evidence: "VERIFIED",
        sources: [
          {
            title: "SHIP8 robotic palletizing",
            url: "https://www.materialhandling247.com/article/robotics_gets_it_covered_for_ship8_inc/Cognex",
            type: "case_study",
          },
          {
            title: "MMH mid-size DC palletizing",
            url: "https://www.mmh.com/article/steady_progress_inside_small_to_mid_sized_operations",
            type: "industry_press",
          },
        ],
      },
      {
        id: "log-depalletize",
        name: "Inbound mixed-case depalletizing",
        priority: "HIGH",
        manualProblem: "Associates unload unpredictable mixed pallets onto conveyors.",
        robotDoes: "Vision-guided arm picks mixed cases to conveyor.",
        whereFits: "Receiving dock after forklift drops pallet",
        gripper: "Adaptive vacuum / multi-zone",
        sensors: "3D vision mandatory for mixed stacks",
        whyHigh: "OSARO-class systems sold into 3PL/e-comm; clear injury reduction.",
        evidence: "VERIFIED",
        sources: [
          {
            title: "OSARO mixed-case depalletization",
            url: "https://www.osaro.com/blog/osaro-debuts-ai-powered-robotics-for-mixed-case-depalletization",
            type: "oem",
          },
        ],
      },
      {
        id: "log-case-pick",
        name: "Full-case pick / pallet build",
        priority: "HIGH",
        manualProblem: "Selectors build mixed pallets case-by-case for store or customer orders.",
        robotDoes: "Arm or multi-arm cell places cases to order pallet from staged lanes.",
        whereFits: "Grocery DC or wholesale fulfillment lanes",
        gripper: "Case vacuum / clamp",
        sensors: "Vision + WMS order download",
        whyHigh: "Huge labor hours in grocery/foodservice DCs; overlaps F&B case skills.",
        evidence: "LIKELY",
        sources: [],
      },
    ],
    mediumPotential: [
      {
        id: "log-trailer",
        name: "Trailer / container unloading",
        priority: "MEDIUM",
        manualProblem: "Floor-loaded trailers emptied by hand onto extendable conveyors.",
        robotDoes: "Mobile manipulator with suction EOAT (Stretch/Pixmo class).",
        whyMedium: "High value but different product than fixed packaging cell — Phase 2.",
        evidence: "VERIFIED",
        sources: [
          {
            title: "Stretch at Arvato / Pixmo at Saddle Creek",
            url: "https://www.inboundlogistics.com/articles/warehouse-robotics-unlock-efficiencies/",
            type: "case_study",
          },
        ],
      },
      {
        id: "log-pack",
        name: "Pack-station assist",
        priority: "MEDIUM",
        whyMedium: "Useful later; pack benches vary widely by client.",
        evidence: "HYPOTHESIS",
      },
    ],
    lowPotentialFirstWave: [
      {
        id: "log-amr",
        name: "Replace AMR / ASRS fleets with arms",
        priority: "LOW",
        whyLow: "Wrong product category — travel automation is a different vendor set.",
      },
      {
        id: "log-each",
        name: "High-SKU each-picking arms as first SKU",
        priority: "LOW",
        whyLow: "Crowded market, perception-heavy, poor first beachhead vs case cells.",
      },
      {
        id: "log-sorter",
        name: "Replace parcel cross-belt sorters",
        priority: "LOW",
        whyLow: "Dedicated high-speed sortation wins on throughput.",
      },
    ],
    differentiateHowWeWin: [
      "Sell fixed arm cells for depalletize + palletize that mid 3PLs can buy without a full Geek+/AutoStore rebuild.",
      "Reuse F&B packaging cell IP (vacuum EOAT, patterns, safety) in warehouse docks.",
      "Win on mixed-SKU flexibility vs layer palletizers that need uniform cases.",
      "Do not lead with AMR fleets or each-picking.",
      "Use public stories (SHIP8, OSARO, NorthShore, Saddle Creek) as proof points.",
    ],
    manualThingsWeFix: [
      "Hand-unloading mixed inbound pallets",
      "Hand-stacking outbound shipping pallets",
      "Case-level pallet building for store/customer orders",
      "Later: trailer unload with mobile manipulators",
    ],
    sources: [
      {
        title: "Inbound Logistics — warehouse robotics",
        url: "https://www.inboundlogistics.com/articles/warehouse-robotics-unlock-efficiencies/",
      },
      {
        title: "OSARO mixed-case depalletize",
        url: "https://www.osaro.com/blog/osaro-debuts-ai-powered-robotics-for-mixed-case-depalletization",
      },
      {
        title: "SHIP8 robotics report",
        url: "https://www.materialhandling247.com/article/robotics_gets_it_covered_for_ship8_inc/Cognex",
      },
    ],
  },

  byIndustry: {
    tpl: {
      whyWeChose:
        "Regional 3PLs under $1B often still hand-depalletize and hand-palletize while selling flexible multi-client services. Repeatable dock cells; many sites to copy after first win.",
      whyNotOthersYet: "Broader mid-market density than parcel hubs; dryer/easier than cold DCs.",
      commonCompanyFlow:
        "Dock receive → depalletize → scan/putaway → pick → pack → palletize → wrap → ship",
      manualGapsWeCanFix: [
        "Mixed-case inbound depalletize",
        "Outbound pallet build",
        "Full-case staging picks",
      ],
      useCases: [
        {
          id: "tpl-depal",
          name: "Inbound depalletizing",
          priority: "HIGH",
          manualProblem: "Workers strip pallets onto conveyors.",
          robotDoes: "Vision arm to conveyor.",
          evidence: "VERIFIED",
          sources: [
            {
              title: "OSARO 3PL depalletize",
              url: "https://www.osaro.com/blog/osaro-debuts-ai-powered-robotics-for-mixed-case-depalletization",
            },
          ],
        },
        {
          id: "tpl-pallet",
          name: "Outbound palletizing",
          priority: "HIGH",
          manualProblem: "Hand stack for carriers.",
          robotDoes: "Palletizing cell after pack.",
          evidence: "VERIFIED",
          sources: [
            {
              title: "MMH mid-size palletizing",
              url: "https://www.mmh.com/article/steady_progress_inside_small_to_mid_sized_operations",
            },
          ],
        },
        {
          id: "tpl-case",
          name: "Full-case pick assist",
          priority: "MEDIUM",
          manualProblem: "Case picks for wholesale clients.",
          robotDoes: "Case pick-place to pallet.",
          evidence: "LIKELY",
          sources: [],
        },
        {
          id: "tpl-amr",
          name: "AMR fleet replacement",
          priority: "LOW",
          manualProblem: "Travel time.",
          robotDoes: "N/A first SKU",
          evidence: "VERIFIED",
          sources: [],
        },
      ],
    },
    grocery_dc: {
      whyWeChose:
        "Grocery/foodservice DCs burn labor on case selection and pallet building. Skills transfer from F&B packaging; clear ergonomic story.",
      whyNotOthersYet: "Ambient grocery lanes easier than freezer DCs for first installs.",
      commonCompanyFlow:
        "Supplier inbound → depalletize → slot → case select to store pallet → wrap → trailer",
      manualGapsWeCanFix: [
        "Inbound depalletize",
        "Case select / pallet build",
        "Outbound wrap staging palletize",
      ],
      useCases: [
        {
          id: "groc-case",
          name: "Case select / pallet build",
          priority: "HIGH",
          manualProblem: "Selectors build store pallets by hand.",
          robotDoes: "Robotic case build from lanes.",
          evidence: "LIKELY",
          sources: [],
        },
        {
          id: "groc-depal",
          name: "Inbound depalletize",
          priority: "HIGH",
          manualProblem: "Break supplier pallets.",
          robotDoes: "Depalletize to conveyor.",
          evidence: "LIKELY",
          sources: [],
        },
        {
          id: "groc-load",
          name: "Trailer loading",
          priority: "LOW",
          manualProblem: "Dock load.",
          robotDoes: "Not first wave",
          evidence: "LIKELY",
          sources: [],
        },
      ],
    },
    ecommerce_fc: {
      whyWeChose:
        "E-comm FCs show both the pain (peak labor) and the proof (SHIP8 arms). DHLabs sells carton/pallet cells — not each-pick wars.",
      commonCompanyFlow:
        "Inbound depalletize → storage/AMR → each pick/pack → carton palletize for wholesale lanes → parcel induct",
      manualGapsWeCanFix: ["Mixed inbound depalletize", "Outbound carton palletize"],
      useCases: [
        {
          id: "ecom-depal",
          name: "Mixed-SKU depalletize",
          priority: "HIGH",
          manualProblem: "Mixed vendor pallets.",
          robotDoes: "Vision depalletize.",
          evidence: "VERIFIED",
          sources: [
            {
              title: "OSARO",
              url: "https://www.osaro.com/blog/osaro-debuts-ai-powered-robotics-for-mixed-case-depalletization",
            },
          ],
        },
        {
          id: "ecom-pallet",
          name: "Carton palletizing",
          priority: "HIGH",
          manualProblem: "Wholesale/retail outbound pallets.",
          robotDoes: "Arm palletize.",
          evidence: "VERIFIED",
          sources: [
            {
              title: "SHIP8",
              url: "https://www.materialhandling247.com/article/robotics_gets_it_covered_for_ship8_inc/Cognex",
            },
          ],
        },
        {
          id: "ecom-each",
          name: "Each-picking robot",
          priority: "LOW",
          manualProblem: "Unit pick.",
          robotDoes: "Not first DHLabs SKU",
          evidence: "VERIFIED",
          sources: [],
        },
      ],
    },
    cold_dc: {
      whyWeChose:
        "Cold DCs have extreme labor pain; hold for Phase 2 when cold-rated cells exist after ambient wins.",
      whyNotFirst: "Cold hardware + PPE regimes raise first-deployment risk.",
      commonCompanyFlow: "Cold receive → cold slot → cold select → cold palletize → ship",
      manualGapsWeCanFix: ["Cold depalletize", "Cold palletize"],
      useCases: [
        {
          id: "cold-pallet",
          name: "Cold palletizing",
          priority: "HIGH",
          manualProblem: "Stack in freezer.",
          robotDoes: "Cold-rated palletizer.",
          evidence: "LIKELY",
          sources: [],
        },
        {
          id: "cold-depal",
          name: "Cold depalletize",
          priority: "MEDIUM",
          manualProblem: "Break pallets in cold.",
          robotDoes: "Cold-rated depalletize.",
          evidence: "LIKELY",
          sources: [],
        },
        {
          id: "cold-amr",
          name: "Cold AMR only",
          priority: "LOW",
          manualProblem: "Travel.",
          robotDoes: "Not arm product",
          evidence: "LIKELY",
          sources: [],
        },
      ],
    },
    container: {
      whyWeChose:
        "Highest dock pain for floor-loaded freight — but mobile unloaders are a distinct product. Keep as Phase 2; sell fixed palletize after unload now.",
      whyNotFirst: "Mobile manipulator platform ≠ fixed packaging cell.",
      commonCompanyFlow: "Spot trailer → unload loose cartons → singulate → scan → palletize/putaway",
      manualGapsWeCanFix: ["Loose carton unload", "Receive palletize"],
      useCases: [
        {
          id: "cont-unload",
          name: "Container / trailer unload robot",
          priority: "MEDIUM",
          manualProblem: "Hand unload floor loads.",
          robotDoes: "Mobile suction arm (Stretch/Pixmo class).",
          evidence: "VERIFIED",
          sources: [
            {
              title: "Saddle Creek Pixmo",
              url: "https://anyware-robotics.com/anyware-robotics-pixmo-robot-streamlines-container-unloading-at-saddle-creek-logistics-modesto-facility/",
            },
          ],
        },
        {
          id: "cont-pallet",
          name: "Post-unload palletize",
          priority: "HIGH",
          manualProblem: "Restack after unload.",
          robotDoes: "Fixed palletize cell.",
          evidence: "VERIFIED",
          sources: [],
        },
        {
          id: "cont-yard",
          name: "Yard truck automation",
          priority: "LOW",
          manualProblem: "Yard moves.",
          robotDoes: "N/A",
          evidence: "VERIFIED",
          sources: [],
        },
      ],
    },
    parcel: {
      whyWeChose:
        "On radar for exception handling niches only — not a lead vertical vs dedicated sortation OEMs.",
      whyNotFirst: "Cross-belt/tilt-tray dominate; poor first beachhead.",
      commonCompanyFlow: "Unload → induct → sort → chute → outbound",
      manualGapsWeCanFix: ["Exception handling"],
      useCases: [
        {
          id: "parcel-ex",
          name: "Exception / no-read handling",
          priority: "MEDIUM",
          manualProblem: "Manual exception stations.",
          robotDoes: "Later cell.",
          evidence: "HYPOTHESIS",
          sources: [],
        },
        {
          id: "parcel-sort",
          name: "Primary sortation",
          priority: "LOW",
          manualProblem: "Sort.",
          robotDoes: "Dedicated sorter domain",
          evidence: "VERIFIED",
          sources: [],
        },
      ],
    },
  },
};

window.DHLABS_LOGISTICS_PITCH = {
  tpl: {
    demoTitle: "3PL warehousing — at a glance",
    cards: [
      {
        label: "Category in one line",
        tone: "info",
        text: "Multi-client warehouses. Travel may get AMRs later; docks still hand-handle cases.",
      },
      {
        label: "Where we stand",
        tone: "fit",
        text: "Inbound depalletize + outbound palletize cells.",
      },
      {
        label: "Why we chose it",
        tone: "why",
        text: "Fragmented mid-market; repeatable dock cells; strong published mixed-case depalletize demand.",
      },
    ],
  },
  grocery_dc: {
    demoTitle: "Grocery / foodservice DC — at a glance",
    cards: [
      {
        label: "Category in one line",
        tone: "info",
        text: "Case-select DCs feeding stores and foodservice.",
      },
      {
        label: "Where we stand",
        tone: "fit",
        text: "Case pallet build + inbound depalletize.",
      },
      {
        label: "Why we chose it",
        tone: "why",
        text: "Heavy ergonomics; skills overlap with F&B packaging.",
      },
    ],
  },
  ecommerce_fc: {
    demoTitle: "E-commerce FC — at a glance",
    cards: [
      {
        label: "Category in one line",
        tone: "info",
        text: "DTC + wholesale carton flows; peak labor spikes.",
      },
      {
        label: "Where we stand",
        tone: "fit",
        text: "Mixed depalletize + carton palletize — not each-pick first.",
      },
      {
        label: "Why we chose it",
        tone: "why",
        text: "SHIP8-class proof that arms belong in modern FCs.",
      },
    ],
  },
  cold_dc: {
    demoTitle: "Cold DC — Phase 2",
    cards: [
      {
        label: "Category in one line",
        tone: "info",
        text: "Freezer/cooler distribution with brutal hiring.",
      },
      {
        label: "Where we stand",
        tone: "fit",
        text: "Cold-rated palletize/depalletize later.",
      },
      {
        label: "Why not first",
        tone: "why",
        text: "Cold hardware after ambient warehouse cells succeed.",
      },
    ],
  },
  container: {
    demoTitle: "Trailer unload — Phase 2",
    cards: [
      {
        label: "Category in one line",
        tone: "info",
        text: "Floor-loaded containers emptied to conveyors.",
      },
      {
        label: "Where we stand",
        tone: "fit",
        text: "Mobile unloaders now; fixed palletize after unload.",
      },
      {
        label: "Why not first",
        tone: "why",
        text: "Mobile manipulator ≠ first fixed-arm SKU.",
      },
    ],
  },
  parcel: {
    demoTitle: "Parcel hubs — later",
    cards: [
      {
        label: "Category in one line",
        tone: "info",
        text: "High-speed parcel sortation networks.",
      },
      {
        label: "Where we stand",
        tone: "fit",
        text: "Exception niches only.",
      },
      {
        label: "Why not first",
        tone: "why",
        text: "Dedicated sorters dominate primary flow.",
      },
    ],
  },
};
