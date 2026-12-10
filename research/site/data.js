/**
 * DHLabs deep factory-operations research data.
 * Evidence labels: VERIFIED | LIKELY | HYPOTHESIS | UNKNOWN | PENDING
 * Source types: youtube | article | oem | census | sec | pbs | case_study | industry_press
 */
window.DHLABS_DATA = {
  generated: "2026-12-09",
  whyTop3: {
    summary:
      "DHLabs should start where a robotic arm is the right tool, mid-sized US plants are reachable, hygiene/integration risk is manageable, and factory evidence shows real manual handling — especially after primary packaging is already automated.",
    criteria: [
      "Repetitive discrete handling (bags, packs, cases, trays) — not continuous process chemistry",
      "Documented ergonomic / labor pain at end-of-line",
      "Many plants below $1B revenue (not only mega brands)",
      "Repeatable cell design across plants (case pack / palletize / pick-place)",
      "Visual evidence (factory videos, OEM demos, case studies) available for sales conversations",
      "Lower first-deployment risk than wet protein washdown or ultra-cold specialty cells",
    ],
    selected: [
      {
        id: "snacks",
        why: "Regional chip/snack plants often automate fry→bag first; case packing and palletizing lag. Bags→carton→pallet is a repeatable DHLabs product. Strong US mid-market + clear video evidence of both manual and robotic end-of-line.",
      },
      {
        id: "bakery",
        why: "Largest usable mid-market plant base after filtering retail bakeries. Industry press shows midsize bakeries buying cobots. Fragile/variable products favor flexible arms over fixed machines.",
      },
      {
        id: "beverage",
        why: "Fill/cap already automated everywhere. Heavy cases create proven ergonomic ROI. Mid-size plants (e.g., RAIN) buy cobot palletizers — exact DHLabs beachhead.",
      },
    ],
    deferred: [
      {
        id: "frozen",
        whyNotYet:
          "Excellent robotics fit (carton loading, case pack, cold palletize) but cold-rated cells raise first-deployment complexity. Keep as Phase 2 (#4).",
      },
      {
        id: "dairy",
        whyNotYet:
          "Many larger cheese/yogurt plants already run robotic palletizers. Opportunity remains at mid-size converters, but gap is less universal than snacks/bakery/beverage.",
      },
      {
        id: "poultry",
        whyNotYet:
          "Highest labor pain, but washdown/IP69K, sanitation validation, and consolidation make it a poor first vertical. Pursue secondary packaging after dry/ambient wins.",
      },
    ],
    sources: [
      {
        type: "census",
        title: "US Census — Food Manufacturing NAICS 311 (establishments)",
        url: "https://data.census.gov/profile/311_-_Food_Manufacturing?codeset=naics%7E311&g=010XX00US",
      },
      {
        type: "industry_press",
        title: "A3 — Food & consumer goods robot orders +65% YoY in 2024",
        url: "https://www.automate.org/market-intelligence/insights/a3-reports-north-american-robotics-market-holds-steady-in-2024-amid-sectoral-variability",
      },
      {
        type: "industry_press",
        title: "Baking Business — Robotics make a move on midsize bakeries",
        url: "https://www.bakingbusiness.com/articles/61953-robotics-make-a-move-on-midsize-bakeries",
      },
      {
        type: "case_study",
        title: "Packaging World — RAIN cobot palletizing (manual → robot)",
        url: "https://www.packworld.com/secondary-packaging/robotics/article/22935010/rain-supercharges-throughput-with-palletization-automation",
      },
    ],
  },

  industries: [
    {
      id: "snacks",
      name: "Potato chips & snack manufacturing",
      priority: "Top 3",
      score: 86,
      naics: "31191 (snack food); potato chips often reported separately",
      products: "Potato chips, corn/tortilla chips, pretzels, nuts, popcorn, other bagged snacks",
      marketNotes: [
        {
          claim: "US snack food production ~$56.3B (2026 IBISWorld estimate)",
          evidence: "VERIFIED",
          url: "https://www.ibisworld.com/united-states/industry/snack-food-production/271/",
          type: "article",
        },
        {
          claim: "US potato chip manufacturing ~$12.3B / ~389 businesses (IBISWorld)",
          evidence: "VERIFIED",
          url: "https://www.ibisworld.com/united-states/industry/potato-chip-manufacturing/5713/",
          type: "article",
        },
      ],
      steps: [
        {
          n: 1,
          name: "Receive raw potatoes / ingredients",
          physical:
            "Trucks dump potatoes into receiving. Dirt removal, transfer conveyors, and bin storage hold raw potatoes before processing. Other snack ingredients arrive palletized.",
          worker:
            "Forklift operators move pallets; receiving staff may inspect loads. Truck dumpers reduce manual shovel work at larger plants.",
          equipment: "Truck dumpers, dirt removers, bin storage, forklifts, pallet jacks",
          automation: "MIXED",
          automationNote: "Bulk potato unloading often mechanized; palletized ingredient putaway often still forklift/manual.",
          robotFit: "LOW as first cell (better as later depalletizing of ingredient cartons)",
          evidence: "VERIFIED",
          sources: [
            {
              type: "oem",
              title: "Heat and Control — Potato unloading & storage",
              url: "https://www.heatandcontrol.com/solutions/potato-chips",
            },
          ],
          videos: [
            {
              title: "Heat and Control — Potato Chip Processing and Packaging",
              url: "https://www.youtube.com/watch?v=3TCps0cEurM",
              shows: "OEM overview from potato unloading through packaging",
            },
          ],
        },
        {
          n: 2,
          name: "Wash, peel, grade, inspect",
          physical:
            "Potatoes are pumped/flumed to peelers (batch or continuous). Peeled potatoes travel inspection conveyors. Oversized potatoes may be cut; defective potatoes removed.",
          worker:
            "Inspectors stand at conveyors removing bruised/damaged potatoes; may halve oversized potatoes by hand.",
          equipment: "Peelers, flumes, inspection belts, graders",
          automation: "MIXED",
          automationNote: "Peeling mechanized; human visual inspection common even in large plants.",
          robotFit: "MEDIUM later (vision sorting) — not first DHLabs cell",
          evidence: "VERIFIED",
          sources: [
            {
              type: "oem",
              title: "Heat and Control — Peeling / grading",
              url: "https://www.heatandcontrol.com/solutions/potato-chips",
            },
            {
              type: "youtube",
              title: "How Lay's Potato Chips Are Made (workers inspect on conveyor)",
              url: "https://www.youtube.com/watch?v=t32CIAw0fNc",
            },
          ],
          videos: [
            {
              title: "How Lay's Potato Chips Are Made In Factory",
              url: "https://www.youtube.com/watch?v=t32CIAw0fNc",
              shows: "Sorting, human inspection on conveyor, cutting oversized potatoes",
            },
            {
              title: "Better Made — From potato to chip in 7 minutes",
              url: "https://www.youtube.com/watch?v=PVsRQJtdIKg",
              shows: "US regional plant potato→chip flow (Detroit)",
            },
          ],
        },
        {
          n: 3,
          name: "Slice",
          physical:
            "Potatoes enter a centrifugal slicer; blades cut uniform chips (e.g., ~0.06 in for classic Lay's-style). Thickness checked by QC.",
          worker: "QC technicians check thickness; operators monitor slicer jams and blade changes.",
          equipment: "Rotary / centrifugal slicers",
          automation: "AUTO",
          robotFit: "NONE (dedicated machine)",
          evidence: "VERIFIED",
          sources: [
            { type: "oem", title: "Heat and Control — Cutting", url: "https://www.heatandcontrol.com/solutions/potato-chips" },
            { type: "youtube", title: "Lay's factory process — slicer description", url: "https://www.youtube.com/watch?v=t32CIAw0fNc" },
          ],
          videos: [
            { title: "Lay's factory process", url: "https://www.youtube.com/watch?v=t32CIAw0fNc", shows: "Centrifugal slicing" },
          ],
        },
        {
          n: 4,
          name: "Wash starch / dewater slices",
          physical:
            "Slices tumble through rinse drums and water baths to remove surface starch so chips do not stick in the fryer. Then dewatered before frying.",
          worker: "Operators monitor wash water quality and jam clearing.",
          equipment: "Slice washers, dewatering conveyors",
          automation: "AUTO",
          robotFit: "NONE",
          evidence: "VERIFIED",
          sources: [
            { type: "oem", title: "Heat and Control — Washing & dewatering", url: "https://www.heatandcontrol.com/solutions/potato-chips" },
          ],
          videos: [
            { title: "Lay's factory — rinse cycles after slicing", url: "https://www.youtube.com/watch?v=t32CIAw0fNc", shows: "Multiple rinse / drum wash stages" },
          ],
        },
        {
          n: 5,
          name: "Fry (continuous fryer)",
          physical:
            "Slices enter a long continuous fryer (often 40+ ft), submerged ~3 minutes around ~350°F. Oil is continuously filtered/replenished. Chips exit and cool.",
          worker: "Fryer operators monitor oil temp, color, and faults; QC samples crunch/color.",
          equipment: "Continuous fryer, oil filtration, takeout conveyors",
          automation: "AUTO",
          robotFit: "NONE (process equipment)",
          evidence: "VERIFIED",
          sources: [
            { type: "oem", title: "Heat and Control — Frying", url: "https://www.heatandcontrol.com/solutions/potato-chips" },
            { type: "pbs", title: "PBS Destination Michigan — Better Made Snack Foods", url: "https://www.pbs.org/video/destination-michigan-detroit-better-made-snack-foods/" },
          ],
          videos: [
            { title: "Better Made factory tour (PBS clip)", url: "https://www.pbs.org/video/destination-michigan-detroit-better-made-snack-foods/", shows: "Detroit chip frying/production" },
            { title: "Kettle Chips Salem OR — 150,000 bags/day", url: "https://www.youtube.com/watch?v=EefNxIT-DMU", shows: "US kettle chip frying and packaging" },
          ],
        },
        {
          n: 6,
          name: "Optical inspect / reject bad chips",
          physical:
            "Optical sorter scans hundreds of chips/sec; air jets reject burnt/discolored chips into a reject stream.",
          worker: "Technicians clear reject bins; occasional manual QC sampling.",
          equipment: "Optical sorter, air reject nozzles, conveyors",
          automation: "AUTO (large plants) / MIXED (smaller)",
          robotFit: "LOW (sorter already specialized); reject-bin handling possible later",
          evidence: "VERIFIED",
          sources: [
            { type: "youtube", title: "Lay's — optical sorter 400 slices/sec", url: "https://www.youtube.com/watch?v=t32CIAw0fNc" },
          ],
          videos: [
            { title: "Lay's optical sorting", url: "https://www.youtube.com/watch?v=t32CIAw0fNc", shows: "Air-jet reject of defective chips" },
          ],
        },
        {
          n: 7,
          name: "Season in tumble drum",
          physical:
            "Hot chips enter seasoning drums; seasoning sticks to residual oil. Seasoned chips convey to packaging room (often via FastBack-style conveyors).",
          worker: "Operators change seasoning recipes; clean drums between flavors.",
          equipment: "Seasoning tumblers, distribution conveyors (e.g., FastBack)",
          automation: "AUTO / MIXED",
          robotFit: "NONE for seasoning itself",
          evidence: "VERIFIED",
          sources: [
            {
              type: "article",
              title: "Packaging Digest — Better Made bagging / seasoning upgrade",
              url: "https://www.packagingdigest.com/automation/better-bagging-transforms-better-made",
            },
          ],
          videos: [
            { title: "Lay's seasoning drum", url: "https://www.youtube.com/watch?v=UdPCQiu_qZA", shows: "Seasoning drum then to packaging" },
          ],
        },
        {
          n: 8,
          name: "Multihead weigh + VFFS bag",
          physical:
            "Chips feed multihead weighers; combination weigh reaches target. Film forms a tube; chips drop in; nitrogen flush; heat seal; bag cut free. Bags discharge onto takeaway conveyor.",
          worker:
            "Bagmaker operator watches seals/weights, clears film jams, changes film rolls. Kettle Foods video notes dedicated operator per bagger.",
          equipment: "Multihead weigher, VFFS bagmaker, nitrogen system, takeaway belt",
          automation: "AUTO",
          automationNote: "Even mid-size US plants modernize bagging (Mister Bee 20–25 bpm → 100–115 bpm).",
          robotFit: "NONE (compete poorly vs dedicated VFFS)",
          evidence: "VERIFIED",
          sources: [
            { type: "oem", title: "Heat and Control — How a Spud Becomes a Snack Part 3 (packaging)", url: "https://www.heatandcontrol.com/blog/how-spud-becomes-snack-part-3" },
            { type: "case_study", title: "TNA — Mister Bee capacity +400% with robag VFFS", url: "https://www.tnasolutions.com/news/tna-solutions-helps-mister-bee-potato-chips-increase-production-capacity-by-400/" },
            { type: "oem", title: "Ishida — complete snacks packing line", url: "https://www.ishidaeurope.com/en/integrated-solutions/snacks-packaging/complete-snacks-packing-line-solution/" },
          ],
          videos: [
            { title: "Kettle Chips — form/fill/seal + operator at bagger", url: "https://www.youtube.com/watch?v=EefNxIT-DMU", shows: "Weigh → VFFS → bag discharge" },
            { title: "Lay's — weigh buckets + nitrogen flush + seal", url: "https://www.youtube.com/watch?v=fiJvCZvoCc4", shows: "Bagging then boxing" },
          ],
        },
        {
          n: 9,
          name: "Checkweigh / metal detect / seal test",
          physical:
            "Filled bags pass checkweigher, metal detector and/or X-ray, sometimes seal tester. Rejects divert to a reject lane/bin.",
          worker: "QA clears rejects, tests detectors with sample standards.",
          equipment: "Checkweigher, metal detector, X-ray, reject conveyors",
          automation: "AUTO",
          robotFit: "MEDIUM — reject handling / rework cell (HYPOTHESIS until plant-validated)",
          evidence: "VERIFIED",
          sources: [
            { type: "oem", title: "Heat and Control Part 3 — inspection & checkweighers", url: "https://www.heatandcontrol.com/blog/how-spud-becomes-snack-part-3" },
            { type: "oem", title: "Ishida — seal tester, checkweigher, X-ray in snack line", url: "https://www.ishidaeurope.com/en/integrated-solutions/snacks-packaging/complete-snacks-packing-line-solution/" },
          ],
          videos: [],
        },
        {
          n: 10,
          name: "Case erect (make empty shipping carton)",
          physical:
            "Flat corrugated blanks are erected into open RSC/wraparound cases by a case erector, or workers hand-form cases. Empty cases convey to the packing station.",
          worker: "At less automated plants, workers erect cases by hand or feed blanks. At automated plants, operator loads blank magazines.",
          equipment: "Case erector OR manual case forming table; case conveyor",
          automation: "MIXED",
          robotFit: "LOW (dedicated erector usually better than arm)",
          evidence: "LIKELY",
          sources: [
            {
              type: "case_study",
              title: "Quest — snack robotic case packing line includes erector/sealer",
              url: "https://www.questindustrial.com/videos/snack-food-packaging-quest-robotic-case-packing-palletizing-erector-sealer-stretchwrapper/",
            },
          ],
          videos: [
            {
              title: "Quest Industrial — snack case packing & palletizing (page with video)",
              url: "https://www.questindustrial.com/videos/snack-food-packaging-quest-robotic-case-packing-palletizing-erector-sealer-stretchwrapper/",
              shows: "Case erect → robotic case pack → palletize → stretchwrap",
            },
          ],
        },
        {
          n: 11,
          name: "Case pack bags into cartons (CRITICAL DHLabs STEP)",
          physical:
            "Individual snack bags are picked from a conveyor or accumulation and placed into corrugated shipping cartons in a counted pattern. Full cases convey to sealing.",
          worker:
            "At many mid-size / kettle plants, workers hand-load bags into cartons. Large PepsiCo plants may use suction-cup robots. Kettle Foods Salem video explicitly shows workers loading bags into cartons.",
          equipment: "Pack table or robotic case packer, bag infeed conveyor, case conveyor",
          automation: "MANUAL at many mid-size; AUTO at advanced plants",
          robotFit: "HIGH — primary DHLabs opportunity (vacuum/soft gripper on bags)",
          evidence: "VERIFIED",
          sources: [
            {
              type: "youtube",
              title: "Kettle Chips factory — workers load bags into cartons",
              url: "https://www.youtube.com/watch?v=EefNxIT-DMU",
            },
            {
              type: "youtube",
              title: "Lay's — robotic suction case packing of bags (advanced plant)",
              url: "https://www.youtube.com/watch?v=fiJvCZvoCc4",
            },
            {
              type: "oem",
              title: "Heat and Control / Ishida open house — ACP-700 case packer after bagging",
              url: "https://www.heatandcontrol.com/news/single-source-snack-solutions-showcased-heat-and-control-and-ishida-open-house",
            },
          ],
          videos: [
            {
              title: "Kettle Chips — manual case packing after bagging",
              url: "https://www.youtube.com/watch?v=EefNxIT-DMU",
              shows: "Workers load bags into cardboard cartons; then stack/wrap pallets",
            },
            {
              title: "Lay's — robot places bags into boxes",
              url: "https://www.youtube.com/watch?v=fiJvCZvoCc4",
              shows: "Contrast: fully robotic case packing at advanced plant",
            },
          ],
        },
        {
          n: 12,
          name: "Seal / tape / label shipping case",
          physical:
            "Case flaps fold; tape or hot-melt seals the case. Print-and-apply label or inkjet codes the case. Case travels on conveyor toward palletizing.",
          worker: "Manual taping at smaller plants; magazine loading of tape at automated sealers.",
          equipment: "Case sealer, labeler, conveyor",
          automation: "MIXED",
          robotFit: "LOW (dedicated sealer preferred)",
          evidence: "LIKELY",
          sources: [
            {
              type: "case_study",
              title: "Quest snack line includes case sealer before palletizer",
              url: "https://www.questindustrial.com/videos/snack-food-packaging-quest-robotic-case-packing-palletizing-erector-sealer-stretchwrapper/",
            },
          ],
          videos: [],
        },
        {
          n: 13,
          name: "Palletize cartons (CRITICAL DHLabs STEP)",
          physical:
            "Sealed cases arrive on conveyor. Cases are stacked onto wood/plastic pallets in a programmed pattern. Full pallet exits to stretch-wrap.",
          worker:
            "Manual stacking at many regional plants. Lay's Poland video cites autonomous robots placing cartons on pallets. Robots/AGVs move finished pallets in advanced plants.",
          equipment: "Palletizing robot or manual pallet station, pallet dispenser, conveyor",
          automation: "MIXED",
          robotFit: "HIGH",
          evidence: "VERIFIED",
          sources: [
            { type: "youtube", title: "Lay's Poland — robots place cartons on pallets", url: "https://www.youtube.com/watch?v=UdPCQiu_qZA" },
            {
              type: "case_study",
              title: "Quest — robotic palletizer on snack bag line",
              url: "https://www.questindustrial.com/videos/snack-food-packaging-quest-robotic-case-packing-palletizing-erector-sealer-stretchwrapper/",
            },
          ],
          videos: [
            { title: "Lay's Poland factory — robotic palletizing", url: "https://www.youtube.com/watch?v=UdPCQiu_qZA", shows: "Cartons onto pallets by robots" },
            { title: "Kettle — cases stacked/wrapped for shipping", url: "https://www.youtube.com/watch?v=EefNxIT-DMU", shows: "End-of-line pallet readiness after manual case pack" },
          ],
        },
        {
          n: 14,
          name: "Stretch-wrap pallet + forklift to warehouse / truck",
          physical:
            "Pallet is stretch-wrapped. Forklift or AGV moves pallet to warehouse racking or shipping dock. Trucks are loaded.",
          worker: "Forklift drivers; dock loaders. Stretch-wrap may be automatic.",
          equipment: "Stretch wrapper, forklifts, AGVs, racking",
          automation: "MIXED",
          robotFit: "LOW for wrap (dedicated wrapper); AGV is separate product class",
          evidence: "VERIFIED",
          sources: [
            { type: "youtube", title: "Lay's — AGVs move pallets; stretch wrap", url: "https://www.youtube.com/watch?v=fiJvCZvoCc4" },
          ],
          videos: [
            { title: "Lay's — wrap + AGV warehouse move", url: "https://www.youtube.com/watch?v=fiJvCZvoCc4", shows: "Pallet wrap and AGV transport" },
          ],
        },
      ],
      videosLibrary: [
        { title: "Better Made Detroit — potato to chip (YouTube)", url: "https://www.youtube.com/watch?v=PVsRQJtdIKg", type: "youtube" },
        { title: "Better Made exclusive factory tour Ep.1", url: "https://www.youtube.com/watch?v=BJR7jG2tPjk", type: "youtube" },
        { title: "PBS — Better Made Snack Foods", url: "https://www.pbs.org/video/destination-michigan-detroit-better-made-snack-foods/", type: "pbs" },
        { title: "Kettle Chips Salem — 150k bags/day (shows MANUAL case packing)", url: "https://www.youtube.com/watch?v=EefNxIT-DMU", type: "youtube" },
        { title: "Lay's process (optical sort, bag, robot case pack)", url: "https://www.youtube.com/watch?v=fiJvCZvoCc4", type: "youtube" },
        { title: "Lay's Poland full plant (season → bag → robot palletize)", url: "https://www.youtube.com/watch?v=UdPCQiu_qZA", type: "youtube" },
        { title: "Heat and Control chip processing OEM video", url: "https://www.youtube.com/watch?v=3TCps0cEurM", type: "youtube" },
      ],
    },

    {
      id: "bakery",
      name: "Commercial bakery (wholesale bread + cookies/crackers)",
      priority: "Top 3",
      score: 88,
      naics: "311812 commercial bakeries; 311821 cookies/crackers (exclude 311811 retail shops)",
      products: "Bread, buns, rolls, cakes, muffins, cookies, crackers",
      marketNotes: [
        {
          claim: "311812: 2,842 plants, ~$38.2B shipments, 2,609 firms (Census)",
          evidence: "VERIFIED",
          url: "https://www.histometrics.com/primers/311812",
          type: "census",
        },
        {
          claim: "311821 cookie/cracker: 461 establishments (CBP 2023)",
          evidence: "VERIFIED",
          url: "https://naicscodes.org/code/311821-cookie-and-cracker-manufacturing/",
          type: "census",
        },
      ],
      steps: [
        {
          n: 1,
          name: "Bulk ingredient receive & silo / minor ingredients",
          physical: "Flour silos feed pneumatically. Bags of minors (sugar, inclusions) arrive on pallets and are dumped or vacuumed into systems.",
          worker: "Receiving / ingredient handlers dump bagged minors; forklift putaway.",
          equipment: "Silos, pneumatic conveyors, bag dump stations",
          automation: "MIXED",
          robotFit: "MEDIUM later (bag dump assist) — not first cell",
          evidence: "VERIFIED",
          sources: [
            { type: "oem", title: "AMF High-Speed Bread System — mixing & dough handling", url: "https://amfbakery.com/products/soft-bread-buns/high-speed-bread-system/" },
            { type: "industry_press", title: "Baking Business — Pan Pepin ingredient pneumatic system", url: "https://www.bakingbusiness.com/articles/48739-inside-pan-pepins-master-plan-for-expansion" },
          ],
          videos: [
            { title: "Bagel factory — flour silos & ingredient flow", url: "https://www.youtube.com/watch?v=cos6FiSJaVQ", shows: "Silos, sifters, pipes feeding production" },
          ],
        },
        {
          n: 2,
          name: "Mix dough",
          physical: "Ingredients load into industrial mixers; dough mixed to recipe. Dough may dump into troughs.",
          worker: "Mixer operators; in less automated bakeries, troughs moved by hand (ergonomic risk).",
          equipment: "Open-frame / spiral mixers, troughs, trough hoists",
          automation: "MIXED → AUTO in modern plants",
          robotFit: "LOW (dedicated mixers); trough handling is automation but usually not arm-first",
          evidence: "VERIFIED",
          sources: [
            { type: "oem", title: "AMF — Open Frame Mixer / Dough Trough / Trough Hoist", url: "https://amfbakery.com/products/soft-bread-buns/high-speed-bread-system/" },
            { type: "industry_press", title: "Pan Pepin — automated fermentation room avoided moving heavy troughs manually", url: "https://www.bakingbusiness.com/articles/48739-inside-pan-pepins-master-plan-for-expansion" },
          ],
          videos: [],
        },
        {
          n: 3,
          name: "Divide / mould / pan",
          physical: "Dough divided to weight, rounded, moulded, and dropped into strap pans. Pans convey to proofer.",
          worker: "Monitor make-up line; clear jams; flour dusting checks.",
          equipment: "Divider, rounder, moulder-panner, pan conveyors",
          automation: "AUTO at commercial scale",
          robotFit: "NONE for dividing",
          evidence: "VERIFIED",
          sources: [
            { type: "oem", title: "AMF — Make-up equipment", url: "https://amfbakery.com/products/soft-bread-buns/high-speed-bread-system/" },
          ],
          videos: [
            { title: "Bagel mass production line", url: "https://www.youtube.com/watch?v=cos6FiSJaVQ", shows: "Forming through bake/cool/pack overview" },
          ],
        },
        {
          n: 4,
          name: "Proof",
          physical: "Panned dough travels through continuous/spiral proofer for controlled rise.",
          worker: "Monitor climate setpoints; clear pan jams.",
          equipment: "Continuous / spiral proofer",
          automation: "AUTO",
          robotFit: "NONE",
          evidence: "VERIFIED",
          sources: [{ type: "oem", title: "AMF — Continuous Proofer", url: "https://amfbakery.com/products/soft-bread-buns/high-speed-bread-system/" }],
          videos: [],
        },
        {
          n: 5,
          name: "Bake in tunnel / continuous oven",
          physical: "Pans enter continuous oven; loaves bake; exit hot.",
          worker: "Oven operators; bakers adjust profiles.",
          equipment: "Tunnel / continuous oven",
          automation: "AUTO",
          robotFit: "NONE",
          evidence: "VERIFIED",
          sources: [{ type: "oem", title: "AMF — Continuous Oven", url: "https://amfbakery.com/products/soft-bread-buns/high-speed-bread-system/" }],
          videos: [],
        },
        {
          n: 6,
          name: "Depan + pan return / pan stacking",
          physical: "Depanner removes bread from pans. Empty pans clean and return. Lids/pans may be robotically stacked/unstacked.",
          worker: "In older bakeries, pan handling is manual and heavy.",
          equipment: "Depanner, pan cleaner, pan conveyors, robotic pan stacker/unstacker",
          automation: "MIXED",
          robotFit: "HIGH for pan/lid stacking cells (industry adopting)",
          evidence: "VERIFIED",
          sources: [
            { type: "oem", title: "AMF — Robotic Stacker & Unstacker; Depanner path", url: "https://amfbakery.com/products/soft-bread-buns/high-speed-bread-system/" },
            { type: "industry_press", title: "Baking Business — robotics for pan/tray handling", url: "https://www.bakingbusiness.com/articles/64404-uptick-in-capital-spending-tied-to-labor-challenges" },
          ],
          videos: [],
        },
        {
          n: 7,
          name: "Cool on spiral / continuous cooler",
          physical: "Loaves travel spiral cooler until safe packaging temperature (e.g., ~100°F cited at Pan Pepin).",
          worker: "Monitor cooler; remove damaged loaves.",
          equipment: "Spiral cooler, conveyors",
          automation: "AUTO",
          robotFit: "NONE",
          evidence: "VERIFIED",
          sources: [
            { type: "industry_press", title: "Pan Pepin cooler then metal detect then pack", url: "https://www.bakingbusiness.com/articles/48739-inside-pan-pepins-master-plan-for-expansion" },
          ],
          videos: [
            { title: "Bagel factory — spiral cooler", url: "https://www.youtube.com/watch?v=cos6FiSJaVQ", shows: "Cooling tower before packing" },
          ],
        },
        {
          n: 8,
          name: "Slice + bag (primary pack)",
          physical: "Band slicer slices loaves; bread bagger bags and closes. Buns may use bulk bun packers. Bags discharge to packing conveyors.",
          worker: "Packaging operators clear film/wickets; quality checks.",
          equipment: "Band slicer (e.g., Saber 75S), bread bagger (e.g., Mark 75S)",
          automation: "AUTO at commercial bakeries; MIXED at smaller",
          robotFit: "NONE for slicer/bagger",
          evidence: "VERIFIED",
          sources: [
            { type: "oem", title: "AMF PackTech — Saber slicer / Mark bagger", url: "https://amfbakery.com/products/soft-bread-buns/high-speed-bread-system/" },
            { type: "oem", title: "AMF Kwik Trip case study PDF — slicer/bagger listed", url: "https://amfbakery.com/wp-content/uploads/2025/12/CaseStudy_Kwik-Trip.pdf" },
          ],
          videos: [
            { title: "Bagel — automated stack into bag + label", url: "https://www.youtube.com/watch?v=cos6FiSJaVQ", shows: "Primary pack after cool" },
          ],
        },
        {
          n: 9,
          name: "Pick-and-place into trays / boxes / crates (CRITICAL)",
          physical:
            "Bagged or unbagged breads are placed into shipping baskets, trays, or retail boxes. Pattern may mix SKUs. Boxes then close.",
          worker:
            "Manual packing lines still common — Niverplast shows a 2-person manual bread packing line. Robot pick-and-place lines exist for artisan breads.",
          equipment: "Pack tables, crate conveyors, robotic pick-and-place cells, case closers",
          automation: "MANUAL / MIXED",
          robotFit: "HIGH — soft/vacuum grippers for delicate bread",
          evidence: "VERIFIED",
          sources: [
            { type: "youtube", title: "Niverplast — MANUAL bread packing line (2 operators)", url: "https://www.youtube.com/watch?v=Ci_l1Zw-vdY" },
            { type: "youtube", title: "Niverplast — ROBOT pick & place artisan bread into boxes", url: "https://www.youtube.com/watch?v=VbK1O6o33O0" },
            { type: "industry_press", title: "Baking Business — midsize bakery robotics / cobots", url: "https://www.bakingbusiness.com/articles/61953-robotics-make-a-move-on-midsize-bakeries" },
          ],
          videos: [
            { title: "Manual bread packing (shows human handling)", url: "https://www.youtube.com/watch?v=Ci_l1Zw-vdY", shows: "Two operators packing bread" },
            { title: "Robot pick & place bread into boxes", url: "https://www.youtube.com/watch?v=VbK1O6o33O0", shows: "4 robots placing loaves; boxes close automatically" },
            { title: "Automated counting/packing bread roll mixes", url: "https://www.youtube.com/watch?v=69mderPlaus", shows: "Crate destack → batch → robot pack" },
          ],
        },
        {
          n: 10,
          name: "Basket / crate stack + palletize / route load (CRITICAL)",
          physical:
            "Filled baskets nest/stack. Pallets of baskets or cases built for route trucks. Shipping dock order assembly may still be manual ('last frontier').",
          worker: "Stackers, loaders, route order pickers — repetitive lifting.",
          equipment: "Basket stackers, palletizers, dock conveyors",
          automation: "MIXED — dock/basket sorting often still manual",
          robotFit: "HIGH for palletizing / basket stacking",
          evidence: "VERIFIED",
          sources: [
            { type: "industry_press", title: "Baking Business — basket sorting / shipping dock automation as last frontier", url: "https://www.bakingbusiness.com/articles/64404-uptick-in-capital-spending-tied-to-labor-challenges" },
            { type: "oem", title: "AMF — Product Orientor Loader / post-packaging", url: "https://amfbakery.com/products/soft-bread-buns/high-speed-bread-system/" },
          ],
          videos: [
            { title: "Bagel factory — crate stacking / pallet loading scenes", url: "https://www.youtube.com/watch?v=cos6FiSJaVQ", shows: "Post-pack handling toward shipping" },
          ],
        },
      ],
      videosLibrary: [
        { title: "Niverplast manual bread packing", url: "https://www.youtube.com/watch?v=Ci_l1Zw-vdY", type: "youtube" },
        { title: "Niverplast robot pick & place bread", url: "https://www.youtube.com/watch?v=VbK1O6o33O0", type: "youtube" },
        { title: "Niverplast bread roll mix packing", url: "https://www.youtube.com/watch?v=69mderPlaus", type: "youtube" },
        { title: "Bagel factory mass production", url: "https://www.youtube.com/watch?v=cos6FiSJaVQ", type: "youtube" },
        { title: "Cama bakery carton loading case packer", url: "https://www.youtube.com/watch?v=2MhvBMF1tPg", type: "youtube" },
      ],
    },

    {
      id: "beverage",
      name: "Beverage bottling (soft drinks, water, energy)",
      priority: "Top 3",
      score: 87,
      naics: "312111 soft drinks; 312112 bottled water",
      products: "Soft drinks, seltzer, bottled water, energy drinks, contract-pack beverages",
      marketNotes: [
        {
          claim: "Soft drink mfg: 396 firms / 610 establishments (SUSB 2022)",
          evidence: "VERIFIED",
          url: "https://consultapedia.com/main/most_common_businesses.php",
          type: "census",
        },
        {
          claim: "Bottled water: 213 firms / 293 establishments (SUSB 2022)",
          evidence: "VERIFIED",
          url: "https://consultapedia.com/main/most_common_businesses.php",
          type: "census",
        },
      ],
      steps: [
        {
          n: 1,
          name: "Receive empty containers / preforms / cans",
          physical:
            "PET preforms, glass bottles, aluminum cans, or finished aluminum bottles arrive by truck on pallets. RAIN brings ~8 trucks/week (~1M aluminum cans).",
          worker: "Forklift unload; sometimes manual depalletizing of empties.",
          equipment: "Forklifts, depalletizers, bulk glass/can handling",
          automation: "MIXED",
          robotFit: "HIGH for depalletizing empties (common robot job)",
          evidence: "VERIFIED",
          sources: [
            { type: "case_study", title: "Packaging World — RAIN inbound aluminum bottles from Ball", url: "https://www.packworld.com/secondary-packaging/robotics/article/22935010/rain-supercharges-throughput-with-palletization-automation" },
          ],
          videos: [
            { title: "Pepsi factory — PET pellets → preforms → bottles", url: "https://www.youtube.com/watch?v=PYMDIgAfvew", shows: "Container creation upstream of fill" },
          ],
        },
        {
          n: 2,
          name: "Blow-mold PET / rinse containers",
          physical: "Preforms heated and stretch-blow molded into bottles; bottles rinsed. Cans blown with ionized air. Returnable glass washed.",
          worker: "Blow-molder / washer operators.",
          equipment: "Blow molder, rinser, glass washer, inspection",
          automation: "AUTO",
          robotFit: "NONE",
          evidence: "VERIFIED",
          sources: [
            { type: "youtube", title: "Coca-Cola Poland — preform → blow → rinse → fill", url: "https://www.youtube.com/watch?v=2MFHGU-ZXGs" },
          ],
          videos: [
            { title: "Coca-Cola production Poland", url: "https://www.youtube.com/watch?v=2MFHGU-ZXGs", shows: "Blow, rinse, fill, pack, pallet warehouse" },
          ],
        },
        {
          n: 3,
          name: "Prepare beverage (syrup / water treatment)",
          physical: "Water treated; syrup/concentrate blended to recipe; carbonation as required.",
          worker: "Beverage techs monitor Brix, ratios, CIP.",
          equipment: "Water treatment, syrup room, mixers, carbonators",
          automation: "AUTO",
          robotFit: "NONE",
          evidence: "VERIFIED",
          sources: [{ type: "youtube", title: "Coca-Cola Poland — formula blending", url: "https://www.youtube.com/watch?v=2MFHGU-ZXGs" }],
          videos: [],
        },
        {
          n: 4,
          name: "Fill + cap / seam",
          physical: "Filler fills bottles/cans; capper or seamer closes. Speeds can reach tens of thousands of units/hour.",
          worker: "Filler operators; jam clearing; quality sampling.",
          equipment: "Rotary filler, capper/seamer",
          automation: "AUTO",
          robotFit: "NONE (dedicated fillers)",
          evidence: "VERIFIED",
          sources: [
            { type: "youtube", title: "Coca-Cola — fill/cap glass up to 31,500 bph; cans 90,000 cph", url: "https://www.youtube.com/watch?v=2MFHGU-ZXGs" },
          ],
          videos: [
            { title: "Pepsi modern bottling process", url: "https://www.youtube.com/watch?v=PYMDIgAfvew", shows: "Fill through secondary pack" },
          ],
        },
        {
          n: 5,
          name: "Label / code / inspect fill level",
          physical: "Labels applied; date/lot coded; cameras/fill-level inspectors reject bad units onto reject conveyors.",
          worker: "Label roll changes; reject clearing.",
          equipment: "Labeler, inkjet, inspection cameras, reject lane",
          automation: "AUTO",
          robotFit: "LOW–MEDIUM (reject handling)",
          evidence: "VERIFIED",
          sources: [
            { type: "case_study", title: "RAIN — Markem-Imaje inkjet after fill", url: "https://www.packworld.com/secondary-packaging/robotics/article/22935010/rain-supercharges-throughput-with-palletization-automation" },
          ],
          videos: [],
        },
        {
          n: 6,
          name: "Primary multipack / shrink wrap",
          physical:
            "Bottles/cans grouped into 6/12/24 packs with shrink film or clips. Bundles convey to case packing.",
          worker: "Monitor wrapper; clear film breaks.",
          equipment: "Shrink wrapper, bundler, KeelClip-type systems",
          automation: "AUTO / MIXED",
          robotFit: "LOW (dedicated wrappers usually win)",
          evidence: "VERIFIED",
          sources: [
            { type: "youtube", title: "Water bottles shrink-wrapped at plant speed", url: "https://www.youtube.com/watch?v=FonnPRyjryw" },
            { type: "youtube", title: "Giant beverage plants bottle and ship", url: "https://www.youtube.com/watch?v=Bsz9JHpadRM" },
          ],
          videos: [
            { title: "Shrink wrap water multipacks", url: "https://www.youtube.com/watch?v=FonnPRyjryw", shows: "Collate → shrink → discharge" },
          ],
        },
        {
          n: 7,
          name: "Case pack multipacks into corrugated (IMPORTANT)",
          physical:
            "Multipacks drop/pack into corrugated cases from flat blanks or RSC. RAIN uses Arpac wrap case packer ~130 CPM; previously needed operator erecting cases for drop packer.",
          worker: "May erect cases, clear packer jams, inspect packs.",
          equipment: "Case packer (wraparound / drop packer), blank magazine, case conveyor",
          automation: "MIXED — mid-size still upgrading",
          robotFit: "MEDIUM–HIGH when SKU variety defeats hard automation",
          evidence: "VERIFIED",
          sources: [
            { type: "case_study", title: "RAIN Arpac PC-2000 case packer details", url: "https://www.packworld.com/secondary-packaging/robotics/article/22935010/rain-supercharges-throughput-with-palletization-automation" },
          ],
          videos: [
            { title: "Pepsi — robotic systems place packs into corrugated cases", url: "https://www.youtube.com/watch?v=PYMDIgAfvew", shows: "Secondary case packing" },
          ],
        },
        {
          n: 8,
          name: "Convey sealed cases to palletizer",
          physical: "Cases travel on roller/belt conveyors, may accumulate, turn, merge lanes, then queue at palletizer infeed.",
          worker: "Clear conveyor jams; traffic control.",
          equipment: "Case conveyors, accumulation tables",
          automation: "AUTO",
          robotFit: "NONE (conveyor system)",
          evidence: "VERIFIED",
          sources: [
            { type: "case_study", title: "RAIN — cases sealed then to Robotiq palletizer", url: "https://www.packworld.com/secondary-packaging/robotics/article/22935010/rain-supercharges-throughput-with-palletization-automation" },
          ],
          videos: [],
        },
        {
          n: 9,
          name: "Palletize cases (CRITICAL DHLabs STEP)",
          physical:
            "Robot or humans stack ~30 lb cases onto pallets. RAIN: previously 2 operators at ~6 cases/min lifting ~100,000 lb/shift; now Robotiq PE20 + UR20. Large Coke plants use robotic palletizers into high-bay warehouses.",
          worker: "Manual stackers OR robot tenders / forklift after automation.",
          equipment: "Cobot/industrial palletizer, pallet dispenser, safety scanner/cage",
          automation: "MANUAL at many small/mid plants; AUTO at large",
          robotFit: "HIGH — best first beverage cell for DHLabs",
          evidence: "VERIFIED",
          sources: [
            { type: "case_study", title: "Robotiq — RAIN palletizing case study", url: "https://robotiq.com/resource-center/case-studies/rain" },
            { type: "case_study", title: "Packaging World — RAIN article", url: "https://www.packworld.com/secondary-packaging/robotics/article/22935010/rain-supercharges-throughput-with-palletization-automation" },
            { type: "article", title: "Packaging World VIDEO — RAIN cobot palletizer", url: "https://www.packworld.com/secondary-packaging/video/22936855/aluminumbottling-spring-water-company-ups-efficiency-with-palletizer" },
          ],
          videos: [
            {
              title: "Packaging World — Rain Spring Water cobot palletizer video",
              url: "https://www.packworld.com/secondary-packaging/video/22936855/aluminumbottling-spring-water-company-ups-efficiency-with-palletizer",
              shows: "UR/Robotiq PE20 stacking water cases",
            },
            {
              title: "Universal Robots Facebook — RAIN success (1M+ lb/week)",
              url: "https://www.facebook.com/UniversalRobots/videos/palletizing-success-story-from-rain-/1285726772521484/",
              shows: "RAIN palletizing testimonial clip",
            },
            {
              title: "Coca-Cola Poland — robotic palletizing + high-bay ASRS",
              url: "https://www.youtube.com/watch?v=2MFHGU-ZXGs",
              shows: "End-of-line pallet automation at scale",
            },
          ],
        },
        {
          n: 10,
          name: "Stretch-wrap + forklift to warehouse / truck",
          physical: "Finished pallet stretch-wrapped (RAIN uses Orion wrapper). Forklift moves to storage/dock.",
          worker: "Forklift operators (often redeployed from former manual palletizers).",
          equipment: "Stretch wrapper, forklifts",
          automation: "MIXED",
          robotFit: "LOW",
          evidence: "VERIFIED",
          sources: [
            { type: "case_study", title: "RAIN — forklift to Orion stretch wrapper", url: "https://www.packworld.com/secondary-packaging/robotics/article/22935010/rain-supercharges-throughput-with-palletization-automation" },
          ],
          videos: [],
        },
      ],
      videosLibrary: [
        { title: "RAIN cobot palletizer (Packaging World video page)", url: "https://www.packworld.com/secondary-packaging/video/22936855/aluminumbottling-spring-water-company-ups-efficiency-with-palletizer", type: "article" },
        { title: "Coca-Cola Poland plant tour", url: "https://www.youtube.com/watch?v=2MFHGU-ZXGs", type: "youtube" },
        { title: "Pepsi factory full process", url: "https://www.youtube.com/watch?v=PYMDIgAfvew", type: "youtube" },
        { title: "Water shrink wrap at speed", url: "https://www.youtube.com/watch?v=FonnPRyjryw", type: "youtube" },
        { title: "Giant beverage plants overview", url: "https://www.youtube.com/watch?v=Bsz9JHpadRM", type: "youtube" },
      ],
    },

    {
      id: "frozen",
      name: "Frozen food manufacturing",
      priority: "Phase 2",
      score: 81,
      naics: "31141 (311411 fruit/veg/potato; 311412 specialty)",
      products: "Frozen pizza, meals, fries, vegetables, breakfast items",
      marketNotes: [
        {
          claim: "~$43.8B shipments; 793 plants; 649 firms",
          evidence: "VERIFIED",
          url: "https://www.histometrics.com/primers/31141",
          type: "census",
        },
      ],
      steps: [
        {
          n: 1,
          name: "Ingredient receive (often cold chain)",
          physical: "Ingredients arrive refrigerated/frozen; staged in cold storage; moved to prep.",
          worker: "Forklift in cold environments; manual staging.",
          equipment: "Cold dock, racking, forklifts",
          automation: "MIXED",
          robotFit: "MEDIUM (cold depalletizing)",
          evidence: "LIKELY",
          sources: [{ type: "census", title: "Histometrics Frozen Food 31141", url: "https://www.histometrics.com/primers/31141" }],
          videos: [],
        },
        {
          n: 2,
          name: "Prep / assemble / cook",
          physical: "Dough, sauce, toppings assembled on conveyors; some plants highly manual (Table 87), others automated (Red Baron-style).",
          worker: "Line assemblers for toppings at less automated plants.",
          equipment: "Depositors, ovens, conveyors",
          automation: "MIXED",
          robotFit: "MEDIUM (pick irregular toppings) — complex first cell",
          evidence: "VERIFIED",
          sources: [
            { type: "youtube", title: "How is Frozen Pizza made? (Table 87 — many human steps)", url: "https://www.youtube.com/watch?v=Una8DABuMJU" },
            { type: "youtube", title: "Red Baron frozen pizza factory tour", url: "https://www.youtube.com/watch?v=1c4XopBcTxA" },
          ],
          videos: [
            { title: "Table 87 — human-intensive frozen pizza", url: "https://www.youtube.com/watch?v=Una8DABuMJU", shows: "Manual dough oiling, topping, packaging" },
            { title: "Red Baron complete factory tour", url: "https://www.youtube.com/watch?v=1c4XopBcTxA", shows: "Bake → freeze → pack → pallet" },
          ],
        },
        {
          n: 3,
          name: "Freeze (spiral / IQF)",
          physical: "Product enters spiral freezer or IQF; exits frozen onto packing conveyors.",
          worker: "Monitor freezer; clear jams with cold PPE.",
          equipment: "Spiral freezer, IQF tunnels",
          automation: "AUTO",
          robotFit: "NONE",
          evidence: "VERIFIED",
          sources: [
            { type: "case_study", title: "White Castle — packs fed from spiral freezer to robotic carton cell", url: "https://www.packworld.com/secondary-packaging/article/13375480/labor-shortages-drive-adoption-of-robotic-carton-loading" },
          ],
          videos: [],
        },
        {
          n: 4,
          name: "Primary wrap / flow-wrap",
          physical: "Frozen items flow-wrapped or film-sealed individually.",
          worker: "Wrapper operators.",
          equipment: "Flow wrapper",
          automation: "MIXED–AUTO",
          robotFit: "NONE",
          evidence: "VERIFIED",
          sources: [
            { type: "case_study", title: "White Castle flow-wrapped 2-packs", url: "https://www.packworld.com/secondary-packaging/article/13375480/labor-shortages-drive-adoption-of-robotic-carton-loading" },
          ],
          videos: [],
        },
        {
          n: 5,
          name: "Carton / case load (CRITICAL)",
          physical:
            "Wrapped products picked into retail cartons or shipping cases. White Castle: 2–3 workers/shift hand-loaded cartons before vision-guided delta robots at ~160 packs/min.",
          worker: "Repetitive hand packing in cold — high turnover.",
          equipment: "Pack tables or vision-guided delta/robotic cartoners, carton erectors",
          automation: "MANUAL at many plants; AUTO when justified (~90 pizza/min packaging baseline cited for ROI)",
          robotFit: "HIGH",
          evidence: "VERIFIED",
          sources: [
            { type: "case_study", title: "Packaging World — White Castle robotic carton loading", url: "https://www.packworld.com/secondary-packaging/article/13375480/labor-shortages-drive-adoption-of-robotic-carton-loading" },
            { type: "industry_press", title: "R&FF — frozen pizza packaging automation (~6 workers if manual at 90/min)", url: "https://www.refrigeratedfrozenfood.com/articles/102842-capturing-your-slice-of-the-frozen-pizza-market-with-packaging-automation" },
            { type: "oem", title: "Brenton M2000 boxing wrapped frozen pizzas (video page)", url: "https://www.brentonengineering.com/videos/m2000-case-packer-boxing-wrapped-frozen-pizzas/" },
          ],
          videos: [
            { title: "Brenton — case packing wrapped frozen pizzas", url: "https://www.brentonengineering.com/videos/m2000-case-packer-boxing-wrapped-frozen-pizzas/", shows: "Side-load case packing pizza cartons" },
            { title: "Serpa P270 — bottom load frozen pizza cartons", url: "https://www.serpapackaging.com/videos/p270-bottom-load-case-packer-running-cartons-of-frozen-pizza/", shows: "Erect → load → seal pizza cases" },
          ],
        },
        {
          n: 6,
          name: "Cold palletize + cold storage",
          physical: "Cases palletized (often in cold) and moved to freezer warehouse.",
          worker: "Cold-environment stacking — strong ergonomic driver.",
          equipment: "Palletizer (cold-rated), stretch wrap, forklifts",
          automation: "MIXED",
          robotFit: "HIGH (needs cold-rated arm)",
          evidence: "LIKELY",
          sources: [
            { type: "industry_press", title: "Automation advancing throughout cold chain", url: "https://www.refrigeratedfrozenfood.com/articles/102460-automation-advancing-throughout-the-cold-chain" },
          ],
          videos: [
            { title: "Red Baron tour — pallets / cold storage scenes", url: "https://www.youtube.com/watch?v=1c4XopBcTxA", shows: "End-of-line toward cold storage" },
          ],
        },
      ],
      videosLibrary: [
        { title: "Red Baron frozen pizza factory", url: "https://www.youtube.com/watch?v=1c4XopBcTxA", type: "youtube" },
        { title: "Table 87 human-heavy frozen pizza", url: "https://www.youtube.com/watch?v=Una8DABuMJU", type: "youtube" },
        { title: "Brenton frozen pizza case packer", url: "https://www.brentonengineering.com/videos/m2000-case-packer-boxing-wrapped-frozen-pizzas/", type: "oem" },
      ],
    },

    {
      id: "poultry",
      name: "Poultry processing & packaging",
      priority: "Later",
      score: 72,
      naics: "311615",
      products: "Fresh/frozen chicken & turkey parts, tray packs, bagged further-processed",
      marketNotes: [
        {
          claim: "520 plants; 302 firms; ~$89.9B shipments; ~239k employees",
          evidence: "VERIFIED",
          url: "https://www.histometrics.com/primers/311615",
          type: "census",
        },
      ],
      steps: [
        {
          n: 1,
          name: "Live receive / hang",
          physical: "Birds unloaded and hung on shackles.",
          worker: "Physically demanding hang-line labor.",
          equipment: "Live hang conveyors",
          automation: "MOSTLY MANUAL",
          robotFit: "SPECIALIZED — not DHLabs first product",
          evidence: "LIKELY",
          sources: [{ type: "youtube", title: "Modern chicken plant farm-to-package", url: "https://www.youtube.com/watch?v=M50y9hGcWKQ" }],
          videos: [{ title: "US modern chicken plant tour", url: "https://www.youtube.com/watch?v=M50y9hGcWKQ", shows: "Farm to package overview" }],
        },
        {
          n: 2,
          name: "Slaughter / eviscerate / chill",
          physical: "Kill line, evisceration, carcass chill.",
          worker: "Line workers on wet floor; high injury risk historically.",
          equipment: "Evisceration equipment, chillers",
          automation: "MIXED–AUTO at large plants",
          robotFit: "SPECIALIZED OEM domain",
          evidence: "LIKELY",
          sources: [{ type: "youtube", title: "Ultra modern chicken processing factory", url: "https://www.youtube.com/watch?v=TN5I239AuiU" }],
          videos: [],
        },
        {
          n: 3,
          name: "Cut-up / debone",
          physical: "Carcasses cut into parts; deboning lines.",
          worker: "Repetitive knife/pull work — high turnover.",
          equipment: "Cut-up lines, deboners",
          automation: "MIXED",
          robotFit: "HARD (vision + cutting) — later",
          evidence: "LIKELY",
          sources: [],
          videos: [{ title: "Wipasz Poland — processing and packing fresh chicken", url: "https://www.youtube.com/watch?v=o3Ab1lqZgH0", shows: "Processing through packing" }],
        },
        {
          n: 4,
          name: "Tray pack / bag / vacuum / tray seal",
          physical: "Parts placed in trays, stretched/sealed or bagged/vacuumed; weigh-price-label.",
          worker: "Tray loading often manual or semi-auto; sorting trays to wrappers.",
          equipment: "Tray sealers, vacuum machines, weigh-price-labelers",
          automation: "MIXED",
          robotFit: "MEDIUM–HIGH for tray loading / sorting",
          evidence: "VERIFIED",
          sources: [
            { type: "case_study", title: "Intralox — Gerber Poultry tray sort automation (−4 FTE)", url: "https://www.intralox.com/media/case-studies/gerber-poultry" },
            { type: "youtube", title: "Chicken tray packaging in stretch film", url: "https://www.youtube.com/watch?v=vCzwyDEz88E" },
            { type: "youtube", title: "Automating Poultry Packaging", url: "https://www.youtube.com/watch?v=WhWVFFtdKko" },
          ],
          videos: [
            { title: "Tray packaging stretch film", url: "https://www.youtube.com/watch?v=vCzwyDEz88E", shows: "Whole/piece chicken tray pack" },
            { title: "Automating poultry packaging", url: "https://www.youtube.com/watch?v=WhWVFFtdKko", shows: "Packaging automation" },
          ],
        },
        {
          n: 5,
          name: "Case pack bags/trays (BEST DHLabs poultry entry)",
          physical: "Finished retail packs placed into corrugated shipping cases.",
          worker: "Manual case packing common before robotic cells (Soules Foods installed vision-guided case packer).",
          equipment: "Case packer / robotic cell, case erector",
          automation: "MIXED",
          robotFit: "HIGH but washdown-rated cell required",
          evidence: "VERIFIED",
          sources: [
            { type: "case_study", title: "Packaging World — Soules Foods Delkor EVO robotic case packer", url: "https://www.packworld.com/secondary-packaging/case-tray-packing/article/22947195/soules-foods-serves-as-proving-ground-for-breakthrough-robotics" },
          ],
          videos: [],
        },
        {
          n: 6,
          name: "Palletize + cold ship",
          physical: "Cases palletized and shipped refrigerated.",
          worker: "Manual palletizing in some plants.",
          equipment: "Palletizer, stretch wrap, reefers",
          automation: "MIXED",
          robotFit: "HIGH with washdown/cold design",
          evidence: "LIKELY",
          sources: [],
          videos: [],
        },
      ],
      videosLibrary: [
        { title: "Modern US chicken plant", url: "https://www.youtube.com/watch?v=M50y9hGcWKQ", type: "youtube" },
        { title: "Wipasz processing & packing", url: "https://www.youtube.com/watch?v=o3Ab1lqZgH0", type: "youtube" },
        { title: "Automating poultry packaging", url: "https://www.youtube.com/watch?v=WhWVFFtdKko", type: "youtube" },
        { title: "Chicken tray stretch packaging", url: "https://www.youtube.com/watch?v=vCzwyDEz88E", type: "youtube" },
      ],
    },

    {
      id: "dairy",
      name: "Dairy manufacturing",
      priority: "Later",
      score: 74,
      naics: "3115",
      products: "Fluid milk, cheese, yogurt/cultured, ice cream",
      marketNotes: [
        {
          claim: "~$157.2B shipments; 1,750 plants; 1,176 firms",
          evidence: "VERIFIED",
          url: "https://www.histometrics.com/primers/311",
          type: "census",
        },
      ],
      steps: [
        {
          n: 1,
          name: "Milk receive / test / silo",
          physical: "Tankers unload; milk tested; stored in cold silos.",
          worker: "Receiving techs sample/test; CIP.",
          equipment: "Tankers, silos, labs",
          automation: "AUTO / MIXED",
          robotFit: "NONE",
          evidence: "VERIFIED",
          sources: [{ type: "youtube", title: "How Mozzarella Cheese is Made", url: "https://www.youtube.com/watch?v=3iP6-7A-Bgk" }],
          videos: [{ title: "Mozzarella factory process", url: "https://www.youtube.com/watch?v=3iP6-7A-Bgk", shows: "Receive through pack/pallet" }],
        },
        {
          n: 2,
          name: "Pasteurize / culture / process cheese or cultured product",
          physical: "HTST pasteurization; cheese make or yogurt culture; form/cut/stretch as needed.",
          worker: "Process operators.",
          equipment: "Pasteurizers, vats, stretchers, formers",
          automation: "AUTO",
          robotFit: "NONE for process",
          evidence: "VERIFIED",
          sources: [{ type: "youtube", title: "Mozzarella make process", url: "https://www.youtube.com/watch?v=3iP6-7A-Bgk" }],
          videos: [],
        },
        {
          n: 3,
          name: "Primary pack (cups, blocks, shreds, slices)",
          physical: "Product filled into cups/pouches or cut/wrapped as blocks/slices/shreds; sealed and coded.",
          worker: "Packaging operators; some hand packing of specialty SKUs.",
          equipment: "Fillers, wrappers, shred lines",
          automation: "MIXED–AUTO",
          robotFit: "MEDIUM",
          evidence: "VERIFIED",
          sources: [{ type: "youtube", title: "Mozzarella packaging conveyors & fillers", url: "https://www.youtube.com/watch?v=3iP6-7A-Bgk" }],
          videos: [],
        },
        {
          n: 4,
          name: "Case pack (CRITICAL where still manual)",
          physical: "Retail packs loaded into corrugated cases or trays.",
          worker: "Manual loading at less automated plants; robots at Cabot / Masters Gallery-type sites.",
          equipment: "Robotic case loader or manual pack station",
          automation: "MIXED",
          robotFit: "HIGH",
          evidence: "VERIFIED",
          sources: [
            { type: "article", title: "Canadian Packaging — Delkor robotic cheese loader at Cabot", url: "https://www.canadianpackaging.com/videos/delkor-c-series-robotic-loader-loading-cheese-cabot-creamery-co-operative/" },
            { type: "oem", title: "Massman — 40 lb cheese block case packer & palletizer (Wisconsin Whey)", url: "https://massmanautomation.com/videos/40-pound-cheese-block-case-packer-palletizer-at-wisconsin-whey/" },
          ],
          videos: [
            { title: "Cabot Creamery Delkor robotic cheese case loading (video page)", url: "https://www.canadianpackaging.com/videos/delkor-c-series-robotic-loader-loading-cheese-cabot-creamery-co-operative/", shows: "Fanuc robotic loader packing cheese" },
            { title: "Massman cheese block case pack + palletize", url: "https://massmanautomation.com/videos/40-pound-cheese-block-case-packer-palletizer-at-wisconsin-whey/", shows: "Block case pack and robotic palletize" },
          ],
        },
        {
          n: 5,
          name: "Palletize (often already robotic at large dairies)",
          physical: "Cases conveyed to palletizers; patterns by SKU; stretch wrap; cold storage.",
          worker: "Less manual at modern plants (Sargento centralized Fanuc palletizing replaced hand stacking).",
          equipment: "Fanuc/other palletizers, conveyors, ASRS sometimes",
          automation: "AUTO at many large plants; MIXED at mid-size",
          robotFit: "HIGH where still manual — but verify first",
          evidence: "VERIFIED",
          sources: [
            { type: "case_study", title: "Packaging World — Sargento robots replace manual palletizing", url: "https://www.packworld.com/secondary-packaging/article/13370898/robots-replace-manual-palletizing-at-sargento-foods" },
            { type: "youtube", title: "Robot palletizer for cheese — Tine Mejeri", url: "https://www.youtube.com/watch?v=XqM1SrOcnok" },
            { type: "article", title: "Masters Gallery Foods flexible robotics case pack/palletize", url: "https://www.roboticstomorrow.com/article/2021/10/flexible-robotics-facilitates-high-speed-cheese-packaging-at-masters-gallery-foods/17657" },
          ],
          videos: [
            { title: "Cheese robot palletizer (Tine)", url: "https://www.youtube.com/watch?v=XqM1SrOcnok", shows: "Cheese palletizing robot cell" },
          ],
        },
      ],
      videosLibrary: [
        { title: "How Mozzarella Cheese is Made", url: "https://www.youtube.com/watch?v=3iP6-7A-Bgk", type: "youtube" },
        { title: "Tine cheese robot palletizer", url: "https://www.youtube.com/watch?v=XqM1SrOcnok", type: "youtube" },
        { title: "Cabot Delkor robotic loader page", url: "https://www.canadianpackaging.com/videos/delkor-c-series-robotic-loader-loading-cheese-cabot-creamery-co-operative/", type: "article" },
        { title: "Massman cheese case pack/palletize", url: "https://massmanautomation.com/videos/40-pound-cheese-block-case-packer-palletizer-at-wisconsin-whey/", type: "oem" },
      ],
    },
  ],
};
