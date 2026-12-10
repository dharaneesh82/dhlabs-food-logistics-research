/**
 * DHLabs robotic use-case library for US F&B manufacturing.
 * priority: HIGH | MEDIUM | LOW
 * HIGH = first products for DHLabs (robotic arm is the right tool + mid-market buyers exist)
 */
window.DHLABS_USECASES = {
  overallFood: {
    title: "Overall Food & Beverage — where robotic arms win",
    summary:
      "Across US food plants, the same end-of-line pattern repeats: primary processing and high-speed bagging/filling are already machine-heavy; humans remain on discrete handling — placing packs into cases, stacking cases on pallets, picking irregular items, clearing rejects. DHLabs should productize those cells, not fryers or fillers.",
    whyChooseFoodFirst: [
      "A3: food & consumer goods robot orders grew ~65% YoY in 2024 — demand is proven.",
      "Tasks are discrete (bag, carton, case, tray) — natural for articulated / cobot arms.",
      "Mid-size plants (under $1B) often automate upstream first, leaving secondary packaging manual.",
      "Ergonomic ROI is easy to explain (heavy cases, cold rooms, repetitive reach).",
      "Same cell design repeats across snacks, bakery, beverage, frozen — builds DHLabs IP.",
    ],
    whyNotPrimaryProcess: [
      "Fryers, ovens, fillers, VFFS baggers are dedicated OEM machines — DHLabs cannot compete as a first product.",
      "Slaughter/debone robotics need specialized protein OEMs + washdown IP69K + liability — Phase 2+.",
    ],
    highLevelUseCasesAllCompaniesFollow: [
      {
        name: "Make / process product",
        typicalAutomation: "AUTO or MIXED",
        robotFit: "LOW for DHLabs first wave",
      },
      {
        name: "Primary pack (bag / bottle / wrap / cup)",
        typicalAutomation: "AUTO at scale; MIXED at small plants",
        robotFit: "LOW (dedicated packaging machines win)",
      },
      {
        name: "Inspect / checkweigh / reject",
        typicalAutomation: "AUTO sensors + human clear rejects",
        robotFit: "MEDIUM (reject handling cell)",
      },
      {
        name: "Case pack (packs → shipping carton)",
        typicalAutomation: "MANUAL or MIXED at mid-size",
        robotFit: "HIGH",
      },
      {
        name: "Palletize / depalletize",
        typicalAutomation: "MANUAL at many small/mid plants",
        robotFit: "HIGH",
      },
      {
        name: "Warehouse move / truck load",
        typicalAutomation: "Forklift / AGV",
        robotFit: "LOW for arm (AMR/AGV different product)",
      },
    ],
    highPotential: [
      {
        id: "fb-case-pack",
        name: "Case packing (bags, cups, wrapped goods → corrugated)",
        priority: "HIGH",
        manualProblem:
          "Workers pick finished packs from a conveyor and place counted patterns into shipping cases. High SKU changeovers. Bottleneck after bagging/filling upgrades.",
        robotDoes:
          "Vision or fixed-path arm with vacuum/soft gripper picks packs and places into erected cases; communicates with case erector/sealer.",
        whereFits: "End of packaging room, after checkweigher / metal detect",
        gripper: "Vacuum cups, foam/soft gripper, or dual-zone vacuum for bags",
        sensors: "Often 2D/3D vision if packs randomly oriented; otherwise fixed nesting",
        whyHigh:
          "Proven across snacks, frozen, poultry bags, dairy cups. Flexible vs dedicated drop packers when SKUs vary. Clear labor + ergonomics story.",
        evidence: "VERIFIED",
        sources: [
          {
            title: "Kettle Chips factory video — workers load bags into cartons",
            url: "https://www.youtube.com/watch?v=EefNxIT-DMU",
            type: "youtube",
          },
          {
            title: "Soules Foods / Delkor EVO robotic case packing poultry bags",
            url: "https://www.delkorsystems.com/en/blog/delkor-partners-with-soules-foods-to-prove-the-future-of-case-packing",
            type: "case_study",
          },
          {
            title: "Wells’ Dairy / Delkor Flex Loader case packing cups",
            url: "https://www.packagingdigest.com/automation/fast-times-for-sweet-treats",
            type: "article",
          },
        ],
      },
      {
        id: "fb-palletize",
        name: "Case palletizing (and compact cobot palletizing)",
        priority: "HIGH",
        manualProblem:
          "Operators stack 20–40+ lb cases onto pallets for hours. Space often too tight for giant conventional palletizers. Labor hard to hire/retain.",
        robotDoes:
          "Industrial arm or cobot palletizer picks cases from conveyor, builds pattern, may place slip sheets; forklift removes finished pallet.",
        whereFits: "End of line after case sealer; often space-constrained mid-size rooms",
        gripper: "Vacuum plenum / foam pad / clamp for mixed case tops",
        sensors: "Safety scanner (cobot cells); barcode for pattern selection",
        whyHigh:
          "Documented mid-size ROI (RAIN water, Cascade Coffee ~11–13 month, Cristalia ~6 month). Heaviest ergonomic pain. Repeatable across all F&B verticals.",
        evidence: "VERIFIED",
        sources: [
          {
            title: "RAIN Pure Mountain Spring Water cobot palletizing",
            url: "https://www.packworld.com/secondary-packaging/robotics/article/22935010/rain-supercharges-throughput-with-palletization-automation",
            type: "case_study",
          },
          {
            title: "Robotiq RAIN case study (30 lb cases, 2 operators, 100k lb/shift)",
            url: "https://robotiq.com/resource-center/case-studies/rain",
            type: "case_study",
          },
          {
            title: "Cascade Coffee — 6 Robotiq palletizers, ~13 month ROI",
            url: "https://robotiq.com/hubfs/Case%20Studies/Cascade_Coffee/Case_Study_Cascade_Coffee_EN_V5.pdf",
            type: "case_study",
          },
        ],
      },
      {
        id: "fb-pick-place",
        name: "Vision pick-and-place / carton loading",
        priority: "HIGH",
        manualProblem:
          "Workers orient and load wrapped items into retail cartons or trays at high repetition (frozen sliders, bakery items, irregular packs).",
        robotDoes:
          "Delta or 6-axis arm + vision picks from belt, orients, places into carton/tray cavities.",
        whereFits: "Between primary wrap and case packing",
        gripper: "Soft gripper, vacuum with gentle cups",
        sensors: "Vision mandatory for random orientation",
        whyHigh:
          "White Castle replaced 2–3 workers/shift carton loading with vision-guided deltas (~160 packs/min). Strong when product is irregular or fragile.",
        evidence: "VERIFIED",
        sources: [
          {
            title: "White Castle robotic carton loading",
            url: "https://www.packworld.com/secondary-packaging/article/13375480/labor-shortages-drive-adoption-of-robotic-carton-loading",
            type: "case_study",
          },
          {
            title: "Niverplast robot pick & place artisan bread into boxes",
            url: "https://www.youtube.com/watch?v=VbK1O6o33O0",
            type: "youtube",
          },
        ],
      },
    ],
    mediumPotential: [
      {
        id: "fb-depalletize",
        name: "Depalletizing inbound packaging / empties",
        priority: "MEDIUM",
        manualProblem: "Workers break down pallets of empty bottles, cans, film, or ingredient cartons.",
        robotDoes: "Arm removes layers onto conveyor (often with vision for mixed layers).",
        whereFits: "Receiving / packaging material staging",
        gripper: "Vacuum layer tool or case gripper",
        sensors: "Vision helpful for mixed inbound",
        whyMedium:
          "Good second cell after outbound palletizing is sold — same plant, similar tech. Less universal pain than end-of-line stacking.",
        evidence: "LIKELY",
        sources: [
          {
            title: "A3 — material handling / packaging robot demand growth",
            url: "https://www.automate.org/market-intelligence/insights/a3-reports-north-american-robotics-market-holds-steady-in-2024-amid-sectoral-variability",
            type: "industry_press",
          },
        ],
      },
      {
        id: "fb-reject",
        name: "Reject / rework handling",
        priority: "MEDIUM",
        manualProblem: "QA or operators clear reject lanes and rework packs.",
        robotDoes: "Arm removes rejects to bins or rework conveyor based on sensor signal.",
        whyMedium: "Lower duty cycle than case pack; still useful add-on cell.",
        evidence: "HYPOTHESIS",
      },
      {
        id: "fb-kitting",
        name: "Kitting / mixed-SKU display packs",
        priority: "MEDIUM",
        manualProblem: "Seasonal variety packs assembled by hand.",
        robotDoes: "Multi-pick cell builds mixed cartons.",
        whyMedium: "High value but more engineering per SKU — later productization.",
        evidence: "HYPOTHESIS",
      },
      {
        id: "fb-basket",
        name: "Basket / tote / crate stacking (bakery route)",
        priority: "MEDIUM",
        manualProblem: "Route bakeries stack returnable baskets by hand for truck loading.",
        robotDoes: "Stack/unstack baskets or load cases into baskets at dock.",
        whyMedium:
          "Huge labor pain in commercial bakery — but basket geometry varies by fleet; needs bakery-specific EOAT library after core case/pallet cells ship.",
        evidence: "VERIFIED",
        sources: [
          {
            title: "AMF Workhorse container / basket handling",
            url: "https://amfbakery.com/news-insights/container-handling-solutions-with-amf-workhorse-automation/",
            type: "oem",
          },
          {
            title: "Baking Business — packaging room most labor-intensive",
            url: "https://www.bakingbusiness.com/articles/59417-packaging-automation-helps-foodservice-bakers-flourish",
            type: "trade_press",
          },
        ],
      },
    ],
    lowPotentialFirstWave: [
      {
        id: "fb-process",
        name: "Primary process machine tending (fry / bake / fill)",
        priority: "LOW",
        whyLow: "Dedicated process OEMs dominate; integration risk high; not a repeatable DHLabs first SKU.",
      },
      {
        id: "fb-vffs",
        name: "Replacing VFFS baggers / bottle fillers with arms",
        priority: "LOW",
        whyLow: "Cycle time and sealing physics favor dedicated packaging machines.",
      },
      {
        id: "fb-slaughter",
        name: "Slaughter / primary protein cut-up",
        priority: "LOW",
        whyLow:
          "Highest labor pain in poultry — but specialized washdown OEMs, liability, and sanitation regimes make this a wrong first beachhead for DHLabs.",
      },
    ],
    differentiateHowWeWin: [
      "Productize secondary packaging cells (case pack + palletize + vision pick-place) that mid-market plants can buy without a full packaging OEM rebuild.",
      "Win on SKU flexibility + small footprint vs giant conventional palletizers (RAIN / Leonard’s pattern: space + 30–55 lb cases).",
      "Sell the same cell architecture across snacks → bakery → beverage → then frozen — reuse EOAT libraries.",
      "Do NOT compete with Heat & Control fryers, VFFS OEMs, bottle fillers, or slaughter robotics in wave 1.",
      "Lead with ergonomics + labor ROI stories that already exist in public case studies (RAIN, Cascade Coffee, Leonard’s, White Castle, Soules).",
    ],
    manualThingsWeFix: [
      "Hand-loading bags/cups/wrapped goods into corrugated cases after baggers/fillers are already automated",
      "Hand-stacking 20–55 lb cases onto pallets for entire shifts",
      "Repetitive carton loading of irregular wrapped items (frozen/bakery)",
      "Basket/crate stacking for bakery route delivery (after core cells)",
      "Clearing reject lanes as an add-on cell",
    ],
    sources: [
      {
        title: "A3 North American robotics 2024 — food & CG +65%",
        url: "https://www.automate.org/market-intelligence/insights/a3-reports-north-american-robotics-market-holds-steady-in-2024-amid-sectoral-variability",
      },
      {
        title: "RAIN Pure Mountain Spring Water cobot palletizing",
        url: "https://www.packworld.com/secondary-packaging/robotics/article/22935010/rain-supercharges-throughput-with-palletization-automation",
      },
      {
        title: "Leonard’s Syrups robotic palletizing (55 lb BIB)",
        url: "https://www.automate.org/robotics/case-studies/how-robotics-is-helping-leonards-syrups-thrive",
      },
      {
        title: "White Castle robotic carton loading",
        url: "https://www.packworld.com/secondary-packaging/article/13375480/labor-shortages-drive-adoption-of-robotic-carton-loading",
      },
    ],
  },

  byIndustry: {
    snacks: {
      whyWeChose:
        "Regional US chip/snack plants (often $2M–$200M) fry and bag with machines, then still hand-case and hand-palletize. After a bagger upgrade, case packing becomes the bottleneck. Bags→cases→pallets is a repeatable DHLabs product with clear video proof of both manual and robotic versions.",
      whyNotOthersYet:
        "Stronger mid-market density and dryer hygiene than poultry; clearer manual end-of-line gap than many modern dairies.",
      commonCompanyFlow:
        "Receive potatoes → wash/peel/slice → fry → season → multihead weigh + VFFS bag → inspect → erect case → pack bags in case → seal → palletize → stretch-wrap → ship",
      manualGapsWeCanFix: [
        "Hand-loading snack bags into shipping cartons (seen explicitly at Kettle Foods Salem)",
        "Manual pallet stacking after case seal",
        "Changeover-heavy SKU case patterns that defeat fixed drop packers",
      ],
      useCases: [
        {
          id: "snacks-case",
          name: "Snack bag case packing",
          priority: "HIGH",
          manualProblem: "Operators place bags into corrugated cases by count/pattern.",
          robotDoes: "Vacuum/soft-grip arm picks bags into cases; optional vision.",
          robotFitDetail: "Best first snacks cell for DHLabs",
          evidence: "VERIFIED",
          sources: [
            { title: "Kettle Chips — manual case packing", url: "https://www.youtube.com/watch?v=EefNxIT-DMU" },
            { title: "Lay's — robotic bag-into-box contrast", url: "https://www.youtube.com/watch?v=fiJvCZvoCc4" },
            {
              title: "Quest snack robotic case pack + palletize",
              url: "https://www.questindustrial.com/videos/snack-food-packaging-quest-robotic-case-packing-palletizing-erector-sealer-stretchwrapper/",
            },
          ],
        },
        {
          id: "snacks-pallet",
          name: "Carton palletizing",
          priority: "HIGH",
          manualProblem: "Stack sealed chip cartons on pallets.",
          robotDoes: "Palletizing arm builds patterns; stretch wrapper downstream.",
          evidence: "VERIFIED",
          sources: [
            { title: "Lay's Poland — robots place cartons on pallets", url: "https://www.youtube.com/watch?v=UdPCQiu_qZA" },
          ],
        },
        {
          id: "snacks-reject",
          name: "Reject bag handling",
          priority: "MEDIUM",
          manualProblem: "Clear underweight/metal-detect rejects.",
          robotDoes: "Divert + bin loading cell.",
          evidence: "HYPOTHESIS",
          sources: [],
        },
        {
          id: "snacks-fry",
          name: "Fryer / slicer tending",
          priority: "LOW",
          manualProblem: "Process monitoring — not discrete pick-place.",
          robotDoes: "N/A as DHLabs first product",
          evidence: "VERIFIED",
          sources: [{ title: "Heat and Control chip process equipment", url: "https://www.heatandcontrol.com/solutions/potato-chips" }],
        },
      ],
    },
    bakery: {
      whyWeChose:
        "Commercial bakeries (filter out retail shops) are numerous (~2,800+ plants). Midsize bakeries are actively buying cobots for packing. Fragile breads/cookies need flexible arms, not hard automation. Pan/tray/basket handling and pick-place into boxes are high-fit.",
      whyNotOthersYet: "Larger addressable mid-market than frozen; dryer than poultry; less already-robot-palletized than big dairy.",
      commonCompanyFlow:
        "Ingredients → mix → divide/mould/pan → proof → bake → depan → cool → slice/bag → pack into trays/baskets/boxes → stack baskets → route/pallet ship",
      manualGapsWeCanFix: [
        "Manual bread packing into boxes (documented 2-person lines)",
        "Basket / crate stacking for route delivery",
        "Pan/lid stacking where still manual",
        "Dock order assembly (industry calls this a last frontier)",
      ],
      useCases: [
        {
          id: "bakery-pick",
          name: "Pick-and-place loaves/rolls into boxes or trays",
          priority: "HIGH",
          manualProblem: "Hand placing delicate baked goods into shipping/retail packs.",
          robotDoes: "Gentle gripper robots place items; box closer downstream.",
          evidence: "VERIFIED",
          sources: [
            { title: "Niverplast MANUAL bread packing", url: "https://www.youtube.com/watch?v=Ci_l1Zw-vdY" },
            { title: "Niverplast ROBOT pick & place bread", url: "https://www.youtube.com/watch?v=VbK1O6o33O0" },
            {
              title: "Baking Business — midsize bakery robotics",
              url: "https://www.bakingbusiness.com/articles/61953-robotics-make-a-move-on-midsize-bakeries",
            },
          ],
        },
        {
          id: "bakery-basket",
          name: "Basket / crate stacking & palletizing",
          priority: "HIGH",
          manualProblem: "Repetitive basket stacking for route trucks.",
          robotDoes: "Stacking / palletizing cell for baskets or cases.",
          evidence: "VERIFIED",
          sources: [
            {
              title: "Baking Business — basket sorting / dock automation last frontier",
              url: "https://www.bakingbusiness.com/articles/64404-uptick-in-capital-spending-tied-to-labor-challenges",
            },
          ],
        },
        {
          id: "bakery-pan",
          name: "Pan / lid robotic stack & unstack",
          priority: "MEDIUM",
          manualProblem: "Heavy pan handling between cycles.",
          robotDoes: "Robotic pan stacker/unstacker (AMF-class cells).",
          evidence: "VERIFIED",
          sources: [
            { title: "AMF High-Speed Bread — robotic stacker/unstacker", url: "https://amfbakery.com/products/soft-bread-buns/high-speed-bread-system/" },
          ],
        },
        {
          id: "bakery-oven",
          name: "Oven / mixer process automation",
          priority: "LOW",
          manualProblem: "Already specialized bakery OEM domain.",
          robotDoes: "Not DHLabs first SKU",
          evidence: "VERIFIED",
          sources: [],
        },
      ],
    },
    beverage: {
      whyWeChose:
        "Fill/cap/label is already automatic almost everywhere. The buying problem is heavy case palletizing and sometimes case packing at independent bottlers. RAIN (~30 employees) proves small plants buy cobot palletizers. Clear ergonomic math (30 lb cases, 100k lb/shift).",
      whyNotOthersYet: "Cleaner first deployment than washdown protein; buyer already understands packaging capex.",
      commonCompanyFlow:
        "Receive empties/preforms → blow/rinse → blend → fill/cap → label/code → multipack/shrink → case pack → convey → palletize → wrap → warehouse/truck",
      manualGapsWeCanFix: [
        "Manual palletizing of heavy cases (RAIN before robot)",
        "Case erecting labor feeding older drop packers",
        "Depalletizing inbound empty containers",
      ],
      useCases: [
        {
          id: "bev-pallet",
          name: "Finished-goods palletizing (cobot or industrial)",
          priority: "HIGH",
          manualProblem: "Hand stacking heavy beverage cases.",
          robotDoes: "PE20-class cobot or Fanuc-class palletizer.",
          evidence: "VERIFIED",
          sources: [
            {
              title: "Packaging World — RAIN cobot palletizing",
              url: "https://www.packworld.com/secondary-packaging/robotics/article/22935010/rain-supercharges-throughput-with-palletization-automation",
            },
            { title: "Robotiq RAIN case study", url: "https://robotiq.com/resource-center/case-studies/rain" },
            {
              title: "A3 / Schneider — Leonard’s Syrups 55 lb BIB palletizing (700→2000+/day)",
              url: "https://www.automate.org/robotics/case-studies/how-robotics-is-helping-leonards-syrups-thrive",
            },
            {
              title: "Packaging World video — RAIN palletizer",
              url: "https://www.packworld.com/secondary-packaging/video/22936855/aluminumbottling-spring-water-company-ups-efficiency-with-palletizer",
            },
          ],
        },
        {
          id: "bev-case",
          name: "Flexible case / tray packing of multipacks",
          priority: "HIGH",
          manualProblem: "SKU variety or space limits dedicated packers.",
          robotDoes: "Robotic case packing of shrink bundles / bottles into corrugated.",
          evidence: "LIKELY",
          sources: [
            { title: "Pepsi factory — packs into corrugated cases", url: "https://www.youtube.com/watch?v=PYMDIgAfvew" },
          ],
        },
        {
          id: "bev-depal",
          name: "Depalletize empty cans/bottles",
          priority: "MEDIUM",
          manualProblem: "Inbound bulk empties broken down by hand.",
          robotDoes: "Depalletizing cell onto unscrambler/conveyor.",
          evidence: "LIKELY",
          sources: [],
        },
        {
          id: "bev-fill",
          name: "Filler / blow-molder tending",
          priority: "LOW",
          manualProblem: "Already highly automated OEM domain.",
          robotDoes: "Not first DHLabs offer",
          evidence: "VERIFIED",
          sources: [{ title: "Coca-Cola Poland plant tour", url: "https://www.youtube.com/watch?v=2MFHGU-ZXGs" }],
        },
      ],
    },
    frozen: {
      whyWeChose:
        "Phase 2 (#4): excellent robotic carton/case loading evidence (White Castle) and strong labor pain in cold rooms — but cold-rated hardware raises first-deployment difficulty vs ambient snacks/bakery/beverage.",
      whyNotOthersYet: "Do after Top 3 beachheads prove DHLabs packaging cells.",
      commonCompanyFlow:
        "Prep/assemble → cook → freeze → flow-wrap → carton load → case pack → cold palletize → freezer warehouse",
      manualGapsWeCanFix: [
        "Hand carton loading of wrapped frozen items",
        "Case packing in cold packaging rooms",
        "Cold palletizing",
      ],
      useCases: [
        {
          id: "frozen-carton",
          name: "Vision carton loading of wrapped frozen packs",
          priority: "HIGH",
          manualProblem: "2–3 workers/shift hand-loading cartons (White Castle before robots).",
          robotDoes: "Vision-guided delta robots load cartons at high rate.",
          evidence: "VERIFIED",
          sources: [
            {
              title: "White Castle robotic carton loading",
              url: "https://www.packworld.com/secondary-packaging/article/13375480/labor-shortages-drive-adoption-of-robotic-carton-loading",
            },
          ],
        },
        {
          id: "frozen-case",
          name: "Case packing frozen cartons/bags",
          priority: "HIGH",
          manualProblem: "Secondary case packing after cartoning.",
          robotDoes: "Side/bottom load case packers or robotic cells.",
          evidence: "VERIFIED",
          sources: [
            {
              title: "Brenton M2000 boxing wrapped frozen pizzas",
              url: "https://www.brentonengineering.com/videos/m2000-case-packer-boxing-wrapped-frozen-pizzas/",
            },
          ],
        },
        {
          id: "frozen-pallet",
          name: "Cold-environment palletizing",
          priority: "MEDIUM",
          manualProblem: "Stacking in cold — high turnover.",
          robotDoes: "Cold-rated palletizing arm.",
          evidence: "LIKELY",
          sources: [
            {
              title: "Automation advancing throughout cold chain",
              url: "https://www.refrigeratedfrozenfood.com/articles/102460-automation-advancing-throughout-the-cold-chain",
            },
          ],
        },
        {
          id: "frozen-topping",
          name: "Manual topping / assembly robotics",
          priority: "LOW",
          manualProblem: "Complex vision + food contact variability.",
          robotDoes: "Possible later; not first wave",
          evidence: "HYPOTHESIS",
          sources: [{ title: "Table 87 human-heavy pizza", url: "https://www.youtube.com/watch?v=Una8DABuMJU" }],
        },
      ],
    },
    poultry: {
      whyWeChose:
        "Labor pain is extreme, and secondary packaging robotics is proven (tray sort, bag case pack). BUT: wet/washdown, sanitation, and consolidation make it a poor FIRST vertical. Choose poultry for Phase 2 after dry/ambient packaging cells succeed — then sell case packing/palletizing, not slaughter robots.",
      whyNotFirst:
        "Washdown IP69K, protein residue, higher liability, fewer mid-size independent buyers vs snacks/bakery. Primary cut-up robotics belongs to specialized OEMs.",
      commonCompanyFlow:
        "Live hang → slaughter/eviscerate → chill → cut/debone → tray/bag/vacuum → weigh-price-label → case pack → palletize → cold ship",
      manualGapsWeCanFix: [
        "Tray loading / styling (specialized, washdown)",
        "Bagged product case packing (Soules-style) — BEST DHLabs poultry entry",
        "Palletizing in secondary pack area",
      ],
      useCases: [
        {
          id: "poultry-case",
          name: "Robotic case packing of bagged poultry products",
          priority: "HIGH",
          manualProblem: "Packing nugget/protein bags into corrugated cases by hand.",
          robotDoes: "Vision-guided case packer (e.g., Delkor EVO class).",
          evidence: "VERIFIED",
          sources: [
            {
              title: "Soules Foods / Delkor EVO",
              url: "https://www.delkorsystems.com/en/blog/delkor-partners-with-soules-foods-to-prove-the-future-of-case-packing",
            },
            {
              title: "Packaging World — Soules breakthrough robotics",
              url: "https://www.packworld.com/secondary-packaging/case-tray-packing/article/22947195/soules-foods-serves-as-proving-ground-for-breakthrough-robotics",
            },
          ],
        },
        {
          id: "poultry-tray",
          name: "Tray packing / tray sort",
          priority: "MEDIUM",
          manualProblem: "Hand tray fill and sorting to wrappers.",
          robotDoes: "RoboPacker-class tray packing or AIM tray sort (Intralox/Gerber).",
          evidence: "VERIFIED",
          sources: [
            { title: "JBT Marel RoboPacker", url: "https://jbtmarel.com/en/news/robopacker/" },
            { title: "Intralox Gerber Poultry tray sort", url: "https://www.intralox.com/media/case-studies/gerber-poultry" },
          ],
        },
        {
          id: "poultry-pallet",
          name: "Secondary-area palletizing",
          priority: "MEDIUM",
          manualProblem: "Case stacking in cold/wet secondary rooms.",
          robotDoes: "Washdown-capable palletizer.",
          evidence: "LIKELY",
          sources: [
            {
              title: "Harpak-ULMA — poultry packaging labor intensity",
              url: "https://www.harpak-ulma.com/resources/poultry-packaging-automation-2/",
            },
          ],
        },
        {
          id: "poultry-slaughter",
          name: "Slaughter / debone / hang line robotics",
          priority: "LOW",
          manualProblem: "Highest labor pain but specialized domain.",
          robotDoes: "Not DHLabs first product",
          evidence: "VERIFIED",
          sources: [],
        },
      ],
    },
    dairy: {
      whyWeChose:
        "Keep on radar for cheese converting / mid-size cultured plants that still hand-case. Do NOT lead with dairy: many larger cheese/yogurt plants already run Fanuc palletizers and robotic loaders. Opportunity is real but less universal than snacks/bakery/beverage.",
      whyNotFirst: "End-of-line often already automated at scale; washdown + cold still required.",
      commonCompanyFlow:
        "Milk receive → pasteurize → culture/make cheese or fill cups → primary pack → case pack → palletize → cold store",
      manualGapsWeCanFix: [
        "Flexible case packing for high-SKU cheese",
        "Manual palletizing at mid-size plants that have not centralized robots",
        "Cup/tub pick-place into cases",
      ],
      useCases: [
        {
          id: "dairy-case",
          name: "Robotic cheese / cup case packing",
          priority: "HIGH",
          manualProblem: "Hand packing retail cheese or cups into cases.",
          robotDoes: "Fanuc/Delkor-class robotic loaders.",
          evidence: "VERIFIED",
          sources: [
            {
              title: "Cabot Creamery Delkor robotic cheese loader",
              url: "https://www.canadianpackaging.com/videos/delkor-c-series-robotic-loader-loading-cheese-cabot-creamery-co-operative/",
            },
            {
              title: "Washdown robotic yogurt packaging — ~1 year ROI",
              url: "https://www.automate.org/robotics/case-studies/washdown-robotic-yogurt-packaging-system",
            },
          ],
        },
        {
          id: "dairy-pallet",
          name: "Palletizing (where still manual)",
          priority: "MEDIUM",
          manualProblem: "Hand stacking — already solved at Sargento-scale plants.",
          robotDoes: "Centralized or cell palletizers.",
          evidence: "VERIFIED",
          sources: [
            {
              title: "Sargento robots replace manual palletizing",
              url: "https://www.packworld.com/secondary-packaging/article/13370898/robots-replace-manual-palletizing-at-sargento-foods",
            },
          ],
        },
        {
          id: "dairy-make",
          name: "Cheese make / vat automation",
          priority: "LOW",
          manualProblem: "Artisan plants are hands-on by design (Hook’s).",
          robotDoes: "Usually not arm ROI at micro scale",
          evidence: "VERIFIED",
          sources: [
            {
              title: "Hook’s Cheese plant feature",
              url: "https://www.dairyfoods.com/articles/97664-going-inside-the-plant-at-hooks-cheese",
            },
          ],
        },
      ],
    },
  },
};
