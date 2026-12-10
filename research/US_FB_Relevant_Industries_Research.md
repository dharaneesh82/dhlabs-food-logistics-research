# DHLabs — Relevant US Food & Beverage Industries for Robotic Arms

**Document type:** Industry selection research (Deliverable 1 + sub-industry comparison / shortlist)  
**Date:** 2026-12-09  
**Primary market:** United States  
**Purpose:** Compare the six F&B candidate sub-industries from `task.md`, identify which are most relevant for DHLabs robotic-arm deployments, and recommend a focused shortlist for deeper plant-level research.

**Evidence labels used:** VERIFIED · LIKELY · HYPOTHESIS · UNKNOWN · PENDING

---

## Executive verdict

For DHLabs’ first commercial focus in US Food & Beverage, the strongest **robotic-arm** opportunities are not “food processing” in general. They concentrate in **secondary packaging and end-of-line material handling**: case packing, pick-and-place of packaged goods, carton loading, and palletizing/depalletizing.

**Recommended shortlist (Top 3):**

1. **Potato chips & snack manufacturing**
2. **Commercial bakery (wholesale bread + cookies/crackers)**
3. **Beverage bottling (soft drinks, bottled water, energy drinks)**

**Hold for Phase 2:** Frozen food manufacturing (strong #4)  
**Defer as first-wave targets:** Poultry processing; dairy manufacturing (still relevant, but harder first deployments or already more automated at scale)

This ranking prioritizes: mid-sized plant density, documented manual end-of-line work, robotic-arm suitability over dedicated packaging machines, hygiene/integration complexity DHLabs can handle early, and evidence quality — **not** total market size alone.

---

## 1. US Food & Beverage manufacturing landscape

### 1.1 Scale (VERIFIED — federal statistics)

| Segment | NAICS | Plants / establishments | Firms | Employment | Factory shipments / receipts |
|---|---|---:|---:|---:|---:|
| Food Manufacturing | 311 | 31,130 (CBP 2023) | 24,888 (EC 2022) | ~1.71M (CBP 2023) | ~$1.04T (EC 2022) |
| Beverage Manufacturing | 3121 | 12,452 (CBP 2023) | 11,304 (EC 2022) | ~279,700 (CBP 2023) | ~$124.1B (EC 2022) |

**Sources:**
- U.S. Census Bureau County Business Patterns 2023; 2022 Economic Census (via [Histometrics NAICS 311](https://www.histometrics.com/primers/311), [Histometrics NAICS 3121](https://www.histometrics.com/primers/3121))
- Census profile: [NAICS 311 Food Manufacturing](https://data.census.gov/profile/311_-_Food_Manufacturing?codeset=naics%7E311&g=010XX00US)

### 1.2 Why F&B is commercially active for robotics now (VERIFIED)

- North American robot orders were roughly flat overall in 2024 (~31,311 units), but **food & consumer goods robot orders grew ~65% YoY**, with **~77% YoY growth in Q4 2024**.  
  Source: [Association for Advancing Automation (A3), Feb 2025](https://www.automate.org/market-intelligence/insights/a3-reports-north-american-robotics-market-holds-steady-in-2024-amid-sectoral-variability)
- Growth is concentrated in **material handling**: packaging, palletizing, pick-and-place — exactly the work-cell types DHLabs should productize.

### 1.3 Structural implication for DHLabs

Food manufacturing is **not highly concentrated** at the subsector level (CR4 for NAICS 311 ≈ 16% in 2022 Economic Census). That means:

- There is a large base of mid-sized manufacturers — consistent with DHLabs’ preference for companies **below $1B revenue**.
- Automation maturity varies widely by plant size, product mix, and capital history.
- The commercial opportunity is **plant- and task-specific**, not “win PepsiCo/Tyson and done.”

### 1.4 Where robotic arms usually win in F&B

| Task type | Usually best solution | DHLabs relevance |
|---|---|---|
| Primary processing (fry, bake, fill, cook) | Dedicated process equipment | Low as first product |
| High-speed bagging / VFFS / filling | Dedicated packaging machines | Low / compete poorly |
| Case packing of bags, trays, cartons | Robotic arm / delta / cobot cell | **High** |
| Palletizing / depalletizing | Robotic arm or dedicated palletizer | **High** (esp. SKU variety / space constraints) |
| Pick-and-place of irregular or fragile packs | Vision + soft gripper arm | **High** |
| Inspection / reject handling | Vision + arm or reject conveyor | Medium |
| Internal logistics | Conveyor / AGV / AMR | Usually not arm-first |

---

## 2. Candidate sub-industries — research snapshots

The six candidates from `task.md` are research candidates, not equal targets. Each snapshot covers products, size, workflow, automation pattern, robotic opportunity, mid-market fit, and evidence status.

---

### 2.1 Potato chips & snack manufacturing

**NAICS focus:** 31191 Snack Food Manufacturing; potato chips often tracked separately in industry reports.  
**Products:** Potato chips, corn/tortilla chips, pretzels, nuts, popcorn, other packaged snacks.

#### Industry size

| Metric | Value | Label | Source |
|---|---|---|---|
| US snack food production market size | ~$56.3B (2026, IBISWorld) | VERIFIED (vendor estimate) | [IBISWorld Snack Food Production](https://www.ibisworld.com/united-states/industry/snack-food-production/271/) |
| Snack food businesses | ~3,981 (2026, IBISWorld) | VERIFIED (vendor estimate) | Same |
| Potato chip manufacturing market size | ~$12.3B (2026, IBISWorld) | VERIFIED (vendor estimate) | [IBISWorld Potato Chip Manufacturing](https://www.ibisworld.com/united-states/industry/potato-chip-manufacturing/5713/) |
| Potato chip businesses | ~389 (2025, IBISWorld) | VERIFIED (vendor estimate) | Same |

**Structure (LIKELY):** Mix of national brands and many **regional / private-label / mid-sized chip plants** (e.g., Better Made, Mister Bee-type operators). Attractive for DHLabs’ sub-$1B focus.

#### Typical manufacturing workflow (factory floor)

1. Receive raw potatoes / ingredients  
2. Wash, peel, inspect, sort  
3. Slice / form  
4. Fry or bake  
5. Season  
6. Multihead weigh + bag (VFFS)  
7. Metal detect / checkweigh / inspect  
8. Pack bags into shipping cartons (case packing)  
9. Seal / label cartons  
10. Palletize cartons  
11. Stretch-wrap and ship  

#### Automation pattern (evidence-based)

| Stage | Typical status | Evidence |
|---|---|---|
| Fry / season / bag | Often highly automated even at mid-size plants after upgrades | Mister Bee: bagging from ~20–25 bpm → ~100–115 bpm with TNA VFFS ([TNA case study](https://www.tnasolutions.com/news/tna-solutions-helps-mister-bee-potato-chips-increase-production-capacity-by-400/)); Better Made integrated weigh/bag systems ([Packaging Digest](https://www.packagingdigest.com/automation/better-bagging-transforms-better-made)) |
| Case packing | Frequently still manual or bottleneck after packaging upgrades | LIKELY — common pattern when primary packaging outruns secondary |
| Palletizing | Manual at many smaller/regional plants; robotic at more advanced sites | LIKELY for mid-market; analogous FANUC case packing/palletizing deployments in produce packing ([Tasteful Selections / FANUC](https://www.fanucamerica.com/case-studies/tasteful-selections)) |

#### Strongest robotic-arm opportunities

1. **Case packing** — pick filled snack bags into corrugated cases  
2. **Palletizing** — stack finished cases  
3. **Depalletizing / inbound carton handling** — where present  
4. **Reject handling / rework cell** — remove defective packs (HYPOTHESIS; validate per plant)

#### Robotic arm suitability

**High.** Bags and cases are discrete, repetitive, and often too variable in SKU/case pattern for a rigid dedicated machine — especially at regional plants with many bag sizes and seasonings.

#### Mid-market & buying potential

**Strong.** Documented mid-size plants investing in packaging capacity; end-of-line labor and ergonomics remain after bagging is automated.  
**Caveat:** Do not assume case packing is manual without plant evidence — mark unverified plants as PENDING factory validation.

#### Sub-industry score (DHLabs fit): **86 / 100**

| Criterion | Score | Notes |
|---|---:|---|
| Repetitive manual work | 13/15 | End-of-line often remains after bagging upgrades |
| Labour intensity | 8/10 | Multi-shift packaging common |
| Physical / ergonomic risk | 8/10 | Case stacking; awkward bag handling |
| Robotic arm feasibility | 14/15 | Mature EOAT for bags/cases |
| Verified automation gap | 12/15 | Strong pattern evidence; plant-level still needed |
| Commercial ROI potential | 13/15 | Clear labor + throughput case |
| Repeatability | 5/5 | Similar bag→case→pallet pattern across plants |
| Investment capacity | 4/5 | Regional plants actively buying packaging equipment |
| Evidence quality | 9/10 | Good case studies + industry reports |

---

### 2.2 Beverage bottling — soft drinks, bottled water, energy drinks

**NAICS focus:** 312111 Soft Drink Manufacturing; 312112 Bottled Water Manufacturing (energy drinks often within soft drink / nonalcoholic beverage plants).

#### Industry size (VERIFIED — Census / SUSB)

| Metric | Soft drink (312111) | Bottled water (312112) | Source |
|---|---:|---:|---|
| Firms (2022 SUSB) | 396 | 213 | [ConsultaPedia / Census SUSB 2022](https://consultapedia.com/main/most_common_businesses.php) |
| Establishments (2022 SUSB) | 610 | 293 | Same |
| Employment (2022 SUSB) | 67,219 | 11,912 | Same |
| Soft drink establishments (CBP 2023) | 622 | — | [Census profile 312111](https://data.census.gov/profile/312111_-_Soft_drink_manufacturing?codeset=naics%7E312111&g=010XX00US) |

**Note:** Broader beverage manufacturing (3121) includes breweries/wineries/distilleries (~12,452 plants). DHLabs’ candidate scope should stay on **nonalcoholic bottling** unless alcohol packaging is later added intentionally.

#### Typical manufacturing workflow

1. Water treatment / syrup prep / concentrate handling  
2. Bottle/can unscrambling and rinsing  
3. Fill  
4. Cap / seam  
5. Label / code  
6. Inspect  
7. Secondary pack (shrink, tray, RSC case)  
8. Case seal / label  
9. Palletize  
10. Stretch-wrap and warehouse  

#### Automation pattern

| Stage | Typical status | Evidence |
|---|---|---|
| Fill / cap / label | Highly automated at almost all commercial plants | Industry standard |
| Case packing | Mix of dedicated packers and semi-manual | Mid-size water plants still upgrading ([RAIN / Packaging World](https://www.packworld.com/secondary-packaging/robotics/article/22935010/rain-supercharges-throughput-with-palletization-automation)) |
| Palletizing | Manual at many small/mid plants; robotic/dedicated at large hubs | RAIN: previously two operators stacking ~30 lb cases at ~6 cpm; cobot palletizer installed ([Robotiq case study](https://robotiq.com/resource-center/case-studies/rain)); large plants (e.g., DPSG Victorville) use robotic palletizers for SKU variety ([Packaging Strategies](https://www.packagingstrategies.com/articles/84061-cover-story-plants-of-the-year)) |

#### Strongest robotic-arm opportunities

1. **End-of-line palletizing** (especially space-constrained mid-size plants)  
2. **Case packing / tray packing** where SKU mix defeats hard automation  
3. **Depalletizing empty containers or packaging materials** (LIKELY / plant-specific)

#### Robotic arm suitability

**High for palletizing and flexible case packing.** Filling lines are not DHLabs’ game. Heavy cases create strong ergonomic ROI; cobot palletizers fit plants that cannot install large conventional palletizers.

#### Mid-market & buying potential

**Strong.** Soft drink + bottled water together are ~900+ establishments with hundreds of firms — many below mega-brand scale. RAIN (~30 employees) is a concrete mid-market automation buyer example.

#### Sub-industry score: **87 / 100**

| Criterion | Score | Notes |
|---|---:|---|
| Repetitive manual work | 12/15 | Concentrated at end of line |
| Labour intensity | 8/10 | Continuous lines, multi-shift |
| Physical / ergonomic risk | 10/10 | Heavy cases; documented injury/ergonomics drivers |
| Robotic arm feasibility | 14/15 | Proven cobot/industrial palletizing |
| Verified automation gap | 13/15 | Strong published mid-market cases |
| Commercial ROI potential | 13/15 | Labor redeployment + throughput |
| Repeatability | 4/5 | Case/pallet patterns vary by SKU |
| Investment capacity | 4/5 | Capex culture exists; mid-size varies |
| Evidence quality | 9/10 | Named mid-market and large-plant cases |


---

### 2.3 Frozen food manufacturing

**NAICS focus:** 31141 Frozen Food Manufacturing (311411 frozen fruit/veg/potato; 311412 frozen specialty foods).

#### Industry size (VERIFIED)

| Metric | Value | Source |
|---|---|---|
| Shipments | ~$43.8B (EC 2022) | [Histometrics 31141](https://www.histometrics.com/primers/31141) |
| Firms | 649 (EC 2022) | Same |
| Establishments | 793 (CBP 2023) | Same |
| Employment | 93,063 (CBP 2023) | Same |

Split: frozen fruit/veg/potato ~42% of shipments; frozen specialty (pizza, meals, breakfast, etc.) ~58%.

#### Typical manufacturing workflow (specialty / prepared frozen)

1. Ingredient receiving and staging (often cold)  
2. Prep / cook / assemble  
3. Freeze (spiral / IQF / plate)  
4. Primary pack (flow-wrap, carton, bag)  
5. Carton loading / case packing  
6. Palletize  
7. Cold storage and ship  

#### Automation pattern

- Labor shortages and cold-environment ergonomics drive packaging automation ([Refrigerated & Frozen Foods](https://www.refrigeratedfrozenfood.com/articles/102460-automation-advancing-throughout-the-cold-chain)).
- Documented robotic carton loading: White Castle frozen sliders — 2–3 workers/shift manual carton loading replaced by vision-guided delta robots at ~160 packs/min ([Packaging World](https://www.packworld.com/secondary-packaging/article/13375480/labor-shortages-drive-adoption-of-robotic-carton-loading)).
- Frozen pizza packaging: industry guidance that ~90 pizzas/min packaging/end-of-line can require ~6 workers if manual ([R&FF pizza automation](https://www.refrigeratedfrozenfood.com/articles/102842-capturing-your-slice-of-the-frozen-pizza-market-with-packaging-automation)).

#### Strongest robotic-arm opportunities

1. Vision-guided **carton / case loading** of wrapped products  
2. **Case packing** of frozen bags/trays  
3. **Cold-environment palletizing**  

#### Robotic arm suitability

**High**, with elevated technical requirements: cold-rated components, condensation, glove-friendly hygiene design, and sometimes vision for randomly oriented packs.

#### Mid-market & buying potential

**Good.** 649 firms / 793 plants is a manageable prospect universe. Fewer plants than bakery, but stronger cold-labor pain.

#### Sub-industry score: **81 / 100**

Strong #4. Slightly behind the Top 3 mainly due to colder/harsher cell requirements and somewhat fewer mid-size “easy first” plants than snacks/bakery/beverage.

---

### 2.4 Commercial bakery — bread, biscuits, cookies, cakes, buns

**Important NAICS distinction (VERIFIED):**

| Code | Scope | Plants (CBP 2023) | Notes |
|---|---|---:|---|
| 3118 Bakeries & Tortillas (group) | Includes retail shops | 13,577 | Too broad — many tiny retail bakeries |
| **311812 Commercial Bakeries** | Wholesale bread/rolls/cakes/pastries | **2,842** | **Primary DHLabs target** |
| 311821 Cookie & Cracker Mfg | Cookies, crackers, cones | **461** | Include with commercial bakery research |

Sources: [Histometrics 311812](https://www.histometrics.com/primers/311812); [NAICS 311821 stats](https://naicscodes.org/code/311821-cookie-and-cracker-manufacturing/)

Commercial bakeries alone: ~$38.2B shipments (EC 2022), ~2,609 firms, ~128,900 employees.

#### Typical manufacturing workflow (wholesale bread / sweet goods)

1. Ingredient receiving / silo / minor ingredients  
2. Mixing / dough make-up  
3. Proof / bake  
4. Cool  
5. Slice / ice / decorate (product-dependent)  
6. Primary wrap or bag  
7. Basket / tray loading **or** case packing  
8. Basket stacking / palletizing  
9. Order assembly / shipping dock  

#### Automation pattern

- Industry press explicitly states **midsize bakeries are adopting robotics**, including cobots and RaaS models ([Baking Business, Jul 2024](https://www.bakingbusiness.com/articles/61953-robotics-make-a-move-on-midsize-bakeries)).
- Capital spending is labor-driven: pan/tray handling, pick-and-place packaging, basket sorting, dock automation ([Baking Business, Jul 2025](https://www.bakingbusiness.com/articles/64404-uptick-in-capital-spending-tied-to-labor-challenges)).
- Packaging labor reductions documented (e.g., packing staff cut from 6→2 in a bakery packaging automation case — [Record Packaging / Newbridge](https://recordpackaging.com/case-studies/scaling-bakery-output-for-newbridge/)).

#### Strongest robotic-arm opportunities

1. **Pick-and-place** of wrapped baked goods into trays/cartons  
2. **Case packing**  
3. **Pan / tray / basket handling**  
4. **Palletizing / basket stacking**  
5. Dock/order prep robotics (later; more systems-integration heavy)

#### Robotic arm suitability

**High.** Fragile products, high SKU variation, and mid-size floorspace constraints favor flexible arms/cobots over fixed high-speed packaging machines.

#### Mid-market & buying potential

**Very strong.** Thousands of commercial bakery + cookie/cracker plants; industry messaging already aimed at midsize buyers. Ideal for DHLabs’ sub-$1B thesis — **if** retail bakeries are filtered out.

#### Sub-industry score: **88 / 100**

Slight edge over snacks on mid-market density and published midsize-robotics demand; snacks edge bakery on bag→case standardization.

---

### 2.5 Poultry processing and packaging

**NAICS focus:** 311615 Poultry Processing.

#### Industry size (VERIFIED)

| Metric | Value | Source |
|---|---|---|
| Shipments | ~$89.9B (EC 2022) | [Histometrics 311615](https://www.histometrics.com/primers/311615) |
| Firms | 302 (EC 2022) | Same |
| Establishments | 520 (CBP 2023) | Same / [Census CBP table](https://data.census.gov/table/CBP2023.CB2300CBP?q=311615) |
| Employment | ~238,600 (CBP 2023) | Same |
| Avg employees / plant | ~459 | Derived |

**Structure:** Relatively few firms, large plants, vertically integrated majors dominate. Still includes mid-size processors (e.g., Gerber Poultry, Soules Foods, specialty packers).

#### Typical manufacturing workflow

1. Live receiving / hang  
2. Slaughter / evisceration  
3. Chill  
4. Cut-up / debone  
5. Further process (optional: nuggets, cooked, etc.)  
6. Tray pack / bag / vacuum pack  
7. Weigh-price-label  
8. Case pack  
9. Palletize  
10. Cold ship  

#### Automation pattern — strong evidence, higher complexity

- Tray sorting automation eliminated ~4 FTE at Gerber Poultry ([Intralox case study](https://www.intralox.com/media/case-studies/gerber-poultry)).
- Vacuum-line loading automation reduced staffing from ~7 to ~3–4 at Carolina Packers ([MEAT+POULTRY](https://www.meatpoultry.com/articles/26074-making-a-case-for-automation-in-labor-lean-times)).
- Vision-guided robotic case packing of poultry bags at Soules Foods ([Packaging World](https://www.packworld.com/secondary-packaging/case-tray-packing/article/22947195/soules-foods-serves-as-proving-ground-for-breakthrough-robotics)).
- Large plants deploy extensive robotics (Tyson Danville; Lincoln Premium Poultry trussing robots) — not ideal first DHLabs prospects.

#### Strongest robotic-arm opportunities (for DHLabs)

Prefer **secondary packaging**, not slaughter/debone first:

1. Robotic **case packing** of bags/trays  
2. **Palletizing** in cold/wet secondary areas  
3. Pack-off / loading into trays where washdown-capable cells exist  

#### Robotic arm suitability

**Medium–High technically, Medium commercially for first wave.**  
Washdown (often IP69K), sanitation validation, protein residue, and liability/food-safety requirements raise deployment risk and cycle time for a new integrator.

#### Mid-market & buying potential

**Mixed.** Labor pain is extreme, but buyer universe is smaller, more consolidated, and more demanding on hygienic design. Good Phase 2 vertical after DHLabs has food-grade packaging cells proven in dry/ambient plants.

#### Sub-industry score: **72 / 100**

High need, harder first entry.

---

### 2.6 Dairy manufacturing

**NAICS focus:** 3115 Dairy Product Manufacturing (fluid milk, cheese, yogurt/cultured, ice cream, etc.).

#### Industry size (VERIFIED — NAICS 3115 rollup)

| Metric | Value | Source |
|---|---|---|
| Shipments | ~$157.2B (EC 2022) | [Histometrics 311](https://www.histometrics.com/primers/311) |
| Establishments | 1,750 (CBP 2023) | Same |
| Firms | 1,176 (EC 2022) | Same |
| Employment | 164,416 (CBP 2023) | Same |

#### Typical manufacturing workflow (cheese / cultured example)

1. Milk receiving / pasteurize  
2. Culture / coagulate / process  
3. Form / cut / package (cups, blocks, shreds, slices)  
4. Case / bundle  
5. Palletize  
6. Cold storage / ship  

#### Automation pattern

- Larger modern plants often already use robotic palletizing (e.g., Upstate Niagara cultured plant with Fanuc M-410s — [Packaging Digest](https://www.packagingdigest.com/automation/cultured-products-in-cups); Sargento centralized robotic palletizing — [Packaging World](https://www.packworld.com/secondary-packaging/article/13370898/robots-replace-manual-palletizing-at-sargento-foods)).
- Cheese converters still buy flexible case packing/palletizing robotics for SKU variety (Masters Gallery Foods / Quest — [RoboticsTomorrow](https://www.roboticstomorrow.com/article/2021/10/flexible-robotics-facilitates-high-speed-cheese-packaging-at-masters-gallery-foods/17657)).

#### Strongest robotic-arm opportunities

1. Flexible **case packing** for cheese SKUs  
2. **Palletizing** at mid-size plants that still hand-stack  
3. Cup/tub handling cells (plant-specific)

#### Robotic arm suitability

**Medium–High.** Good arm tasks exist, but many dairy plants are already relatively advanced on end-of-line robotics, and cold/wet hygiene still matters.

#### Mid-market & buying potential

**Moderate.** Large firm count, but opportunity density for *first* DHLabs deployments is less clean than snacks/bakery/beverage because “manual palletizing” is less universally true.

#### Sub-industry score: **74 / 100**

Keep on radar for cheese converting / mid-size cultured plants; do not lead with dairy.

---

## 3. Comparison matrix

Scores are DHLabs commercial-fit scores (not market-size rankings).

| Sub-industry | Plants / firms (approx.) | Mid-market density | Manual end-of-line likelihood | Arm suitability | First-deployment difficulty | Evidence quality | **Score** | Priority |
|---|---|---|---|---|---|---|---:|---|
| Commercial bakery (311812 + 311821) | ~3,300 plants combined | Very high | High at mid-size | High | Low–Medium | High | **88** | **Top 3** |
| Potato chips & snacks | ~389 chip cos; ~4k snack businesses | High | High after bagging upgrades | High | Low | High | **86** | **Top 3** |
| Beverage bottling (soft drink + water) | ~900+ plants; ~600 firms | High | High at small/mid plants | High | Low | High | **87** | **Top 3** |
| Frozen food | 793 plants / 649 firms | Medium–High | High in packaging | High | Medium (cold) | High | **81** | Phase 2 |
| Dairy | 1,750 plants / 1,176 firms | Medium | Medium (many already robotized) | Medium–High | Medium | Medium–High | **74** | Later |
| Poultry processing | 520 plants / 302 firms | Lower / consolidated | High in pack-off | Medium–High | High (washdown) | High | **72** | Later |

**Beverage score note:** Beverage edges snacks slightly on verified mid-market palletizing case studies; snacks edge beverage on repeatable bag-case cells and regional manufacturer density. Both belong in the Top 3.

---

## 4. Top 3 recommendation — why these, why not the others

### Select now

#### 1) Potato chips & snack manufacturing
- Regional manufacturers still buying packaging capacity; secondary packaging often lags.
- Discrete bag/case/pallet flow maps cleanly to a repeatable DHLabs cell.
- Strong ROI story: labor, ergonomics, keeping up with faster baggers.

#### 2) Commercial bakery (wholesale + cookies/crackers)
- Largest usable mid-market plant base among the six **after filtering out retail bakeries**.
- Industry explicitly investing in robotics for midsize producers.
- Fragile/variable products favor flexible arms over dedicated machines.

#### 3) Beverage bottling (soft drinks, water, energy)
- Fill lines already automated → buyers already understand capital equipment.
- Heavy-case palletizing is a proven robotic-arm beachhead for plants with 20–200 employees.
- Clear buyer personas (plant/ops managers) and outreach angles.

### Hold / defer

| Sub-industry | Decision | Why |
|---|---|---|
| Frozen food | **Phase 2 (#4)** | Excellent robotics fit, but cold-cell engineering and slightly smaller mid-market pool than Top 3 |
| Dairy | Later | Real opportunities in cheese converting; many larger plants already palletize with robots |
| Poultry | Later | Highest labor pain, but washdown/food-safety complexity and consolidation make it a poor first-wave vertical |

---

## 5. Common robotic products DHLabs should productize first

Across the Top 3, the same three cells recur:

1. **Case-packing cell** — bags, wrapped bakery items, or beverage secondary packs into corrugated cases  
2. **Palletizing cell** — finished cases onto pallets (industrial arm or cobot depending on rate/space)  
3. **Vision pick-and-place cell** — orientation, collation, carton loading  

These create **repeatable IP**, reusable EOAT families, and transferable sales collateral across snacks, bakery, and beverage.

Tasks to avoid as first products:
- Fryer/oven/filler machine tending as the core offer  
- Competing with high-speed VFFS/baggers as a “robot replacement”  
- Primary poultry cut-up / slaughter robotics  

---

## 6. What “good prospect” looks like (all Top 3)

Prefer plants/companies where several of these are true:

- Annual revenue roughly **$50M–$1B** (do not exclude smaller if production volume and labor pain are real)
- Multiple shifts or chronic packaging overtime / temp labor
- Recent upstream packaging upgrade that outpaced end-of-line
- High SKU or case-pattern variety
- Visible ergonomic risk (case weights, cold, repetitive reach)
- Limited in-house automation engineering (more likely to buy an integrator solution)
- 1–several plants where a cell can be copied

Avoid leading with:
- Newest mega-plants already designed around robotics
- Enterprises where corporate automation teams already standardize on large OEMs only — unless a specific plant gap is verified

---

## 7. Immediate next research (to complete remaining `task.md` deliverables)

For **each Top 3 sub-industry**, produce next:

1. Full process + human-task map with VERIFIED / LIKELY / PENDING labels  
2. Plant-level company database skewed to **<$1B** manufacturers  
3. Factory video / evidence library with timestamps  
4. Opportunity scoring per company/plant  
5. Coldloop coverage check (PENDING until Coldloop access)  
6. Outbound campaign briefs tied to one concrete factory task each  

**Suggested research order:** Snacks → Beverage bottling → Commercial bakery (or bakery in parallel if two researchers).

---

## 8. Source library (selected)

### Federal / industry structure
- U.S. Census Bureau CBP 2023 & Economic Census 2022 — NAICS 311, 3121, 31141, 3115, 311615, 311812, 312111, 312112  
- [Histometrics NAICS 311](https://www.histometrics.com/primers/311)  
- [Histometrics NAICS 3121](https://www.histometrics.com/primers/3121)  
- [Histometrics Frozen Food 31141](https://www.histometrics.com/primers/31141)  
- [Histometrics Commercial Bakeries 311812](https://www.histometrics.com/primers/311812)  
- [Histometrics Poultry 311615](https://www.histometrics.com/primers/311615)  
- [Census Soft Drink 312111 profile](https://data.census.gov/profile/312111_-_Soft_drink_manufacturing?codeset=naics%7E312111&g=010XX00US)

### Robotics demand
- [A3 North American robotics 2024 report summary](https://www.automate.org/market-intelligence/insights/a3-reports-north-american-robotics-market-holds-steady-in-2024-amid-sectoral-variability)  
- [Food Engineering / cobot applications overview](https://www.foodengineeringmag.com/articles/print/102927-finding-the-right-applications-for-cobot-and-robot-technology)

### Sub-industry evidence
- Snacks: [IBISWorld snack / potato chip pages](https://www.ibisworld.com/united-states/industry/snack-food-production/271/); [Mister Bee / TNA](https://www.tnasolutions.com/news/tna-solutions-helps-mister-bee-potato-chips-increase-production-capacity-by-400/); [Better Made](https://www.packagingdigest.com/automation/better-bagging-transforms-better-made)  
- Beverage: [RAIN palletizing](https://www.packworld.com/secondary-packaging/robotics/article/22935010/rain-supercharges-throughput-with-palletization-automation); [Robotiq RAIN](https://robotiq.com/resource-center/case-studies/rain)  
- Frozen: [White Castle robotic cartoning](https://www.packworld.com/secondary-packaging/article/13375480/labor-shortages-drive-adoption-of-robotic-carton-loading)  
- Bakery: [Baking Business midsize robotics](https://www.bakingbusiness.com/articles/61953-robotics-make-a-move-on-midsize-bakeries); [labor-driven capex](https://www.bakingbusiness.com/articles/64404-uptick-in-capital-spending-tied-to-labor-challenges)  
- Poultry: [Gerber / Intralox](https://www.intralox.com/media/case-studies/gerber-poultry); [Soules / Delkor](https://www.packworld.com/secondary-packaging/case-tray-packing/article/22947195/soules-foods-serves-as-proving-ground-for-breakthrough-robotics)  
- Dairy: [Sargento palletizing](https://www.packworld.com/secondary-packaging/article/13370898/robots-replace-manual-palletizing-at-sargento-foods); [Masters Gallery Foods](https://www.roboticstomorrow.com/article/2021/10/flexible-robotics-facilitates-high-speed-cheese-packaging-at-masters-gallery-foods/17657)

---

## 9. Research quality notes / limitations

- Market-size figures from IBISWorld are **vendor estimates**, not Census shipment values; labeled accordingly.  
- Private-company revenues are **not invented** in this document; company/plant database is a next deliverable.  
- Automation status is **pattern-level** unless a named plant case study is cited. Unverified plants must stay PENDING.  
- Coldloop contact coverage is **PENDING** Coldloop validation.  
- This document selects industries; it does **not** yet replace the six full deep-dive reports or the company/plant database required by `task.md`.

---

*Prepared for DHLabs internal strategy use — industrial robotics business development research.*
