# US Logistics — Relevant Subcategories for DHLabs Robotic Arms

**Date:** 2026-12-09  
**Parallel to:** `US_FB_Relevant_Industries_Research.md`  
**Site:** `research/site/index.html` → Category dropdown → **Logistics**

## Scope

Same research pattern as Food & Beverage: map US logistics/warehousing subcategories, score mid-market robotic-**arm** fit (not AMR fleets as wave-1), document operations, use cases (HIGH/MED/LOW), and example companies.

DHLabs wave-1 product lens: **fixed articulated / cobot cells** for discrete case/carton handling — inbound depalletize, outbound palletize, full-case pick/pallet build. Trailer unload mobile manipulators and each-picking are later.

## Shortlist (6)

| Priority | Subcategory | ID | Score | Why |
|---|---|---|---|---|
| Top 3 | 3PL / contract warehousing | `tpl` | 88 | Fragmented mid-market; docks often still manual while travel automation comes later |
| Top 3 | Grocery / foodservice DC | `grocery_dc` | 86 | Case select + pallet build = heavy ergonomics; overlaps F&B case skills |
| Top 3 | E-commerce fulfillment | `ecommerce_fc` | 84 | Mixed inbound depalletize + carton palletize proven (OSARO, SHIP8); avoid each-pick war first |
| Phase 2 | Cold / freezer DC | `cold_dc` | 78 | Extreme labor pain; needs cold-rated hardware after ambient wins |
| Phase 2 | Container / trailer unload | `container` | 76 | High value (Stretch/Pixmo class) but mobile product ≠ fixed cell |
| Later | Parcel hubs | `parcel` | 55 | Dedicated sortation dominates; exception niches only |

## Top 3 — why first

1. **3PL** — Multi-client warehouses under ~$1B often still hand-depalletize and hand-palletize. One dock cell design can copy across sites/clients.
2. **Grocery DC** — Selectors burn labor building store/customer pallets. Ambient grocery lanes are easier first installs than freezer DCs.
3. **E-comm FC** — Public proof that arms belong in modern FCs (SHIP8 palletize/case handling; OSARO mixed-case depalletize). Sell case-level cells, not unit-pick.

## Deferred — why wait

- **Cold DC:** Freezer PPE + cold-rated EOAT/robot raise first-deployment risk.
- **Container unload:** Mobile manipulators (Boston Dynamics Stretch, Anyware Pixmo) are a different product class; sell fixed post-unload palletize now.
- **Parcel:** Cross-belt / tilt-tray wins primary sort; arms at best for exceptions later.

## Overall HIGH use cases (build these)

1. Outbound case palletizing  
2. Inbound mixed-case depalletizing  
3. Full-case pick / pallet build  

## Overall MEDIUM

- Trailer/container unloading (Phase 2 mobile)  
- Pack-station assist (later)

## Overall LOW (not first wave)

- Replace AMR/ASRS fleets  
- High-SKU each-picking as first SKU  
- Replace parcel primary sortation  

## Example companies (mid-market / reference)

| Company | Subcategory | Notes |
|---|---|---|
| ASW Global | 3PL | Regional multi-client 3PL |
| Ralph Moyle | 3PL | Food-grade / F&B-adjacent logistics |
| Productive Edge / Productiv-class | 3PL | Mid warehouse ops |
| SHIP8 | E-comm FC | Published robotic palletizing / case handling |
| NorthShore | E-comm FC | Mid FC with palletize story |
| Saddle Creek | Container | Pixmo container unload case study |
| Arvato | Container | Stretch unload coverage |
| Grocery DC placeholder | Grocery | PENDING named mid regional DC enrichment |

Personal contacts: **PENDING Coldloop** — not invented.

## Evidence labels

VERIFIED | LIKELY | HYPOTHESIS | UNKNOWN | PENDING — same discipline as F&B research.

## Primary sources (decision pack)

- Inbound Logistics — warehouse robotics efficiencies  
- Material Handling 24/7 — SHIP8 robotics  
- OSARO — mixed-case robotic depalletization  
- Anyware / Saddle Creek — Pixmo container unloading  
- MMH — small-to-mid-sized DC automation progress  

## Site wiring

- `research/site/logistics-data.js` — industries, ops steps, sources  
- `research/site/logistics-companies.js` — prospects  
- `research/site/logistics-usecases.js` — overall + per-industry UC + pitch cards  
- `research/site/logistics-demotalk.js` — demo detail tracks  
- `research/site/categories.js` — Food & Beverage | Logistics switcher  
- Top-right **Category** select on `index.html` swaps all content  

## Next

- Enrich grocery DC named mid-market operators (replace placeholder)  
- Coldloop contact enrichment (PENDING)  
- Plant/DC visit validation of MANUAL vs MIXED automation tags  
- Optional Phase 2 deep-dive: cold-rated cell + mobile unload partnership model  
