/**
 * Category registry — Food & Beverage | Logistics
 * Index.html switches active pointers when the top-right select changes.
 */
window.DHLABS_CATEGORIES = {
  food: {
    id: "food",
    label: "Food & Beverage",
    shortLabel: "F&B",
    dataKey: "DHLABS_DATA",
    companiesKey: "DHLABS_COMPANIES",
    usecasesKey: "DHLABS_USECASES",
    demotalkKey: "DHLABS_DEMOTALK",
    pitchKey: "DHLABS_INDUSTRY_PITCH",
    ui: {
      docTitle: "DHLabs F&B Research",
      homeTitle: "DHLabs F&B research",
      homeSub: "Internal research browser. Follow the steps below — one path, in order.",
      step1CardSub: "Why Top 3 first — and why frozen / dairy / poultry wait",
      overallCardTitle: "Overall F&B robot use cases",
      overallCardSub: "High / medium / low — where the robot fits across food plants",
      step3Heading: "Step 3 — pick an industry",
      overallCrumb: "Overall F&B use cases",
      whyChooseTile: "Why food plants",
      everyCompanyFollows: "What almost every F&B company follows",
      overallSourcesFallback: "See overall F&B sources / industry pages.",
      industrySourcesFallback: "See industry videos / overall F&B use cases.",
      openOverallChip: "Open overall F&B use cases →",
      phase2Ids: ["frozen"],
    },
  },
  logistics: {
    id: "logistics",
    label: "Logistics",
    shortLabel: "Logistics",
    dataKey: "DHLABS_LOGISTICS_DATA",
    companiesKey: "DHLABS_LOGISTICS_COMPANIES",
    usecasesKey: "DHLABS_LOGISTICS_USECASES",
    demotalkKey: "DHLABS_LOGISTICS_DEMOTALK",
    pitchKey: "DHLABS_LOGISTICS_PITCH",
    ui: {
      docTitle: "DHLabs Logistics Research",
      homeTitle: "DHLabs Logistics research",
      homeSub:
        "Internal research browser for US warehousing & logistics. Follow the steps — one path, in order.",
      step1CardSub: "Why Top 3 first — and why cold DC / container unload / parcel wait",
      overallCardTitle: "Overall Logistics robot use cases",
      overallCardSub: "High / medium / low — where the robot fits across warehouses",
      step3Heading: "Step 3 — pick a logistics subcategory",
      overallCrumb: "Overall Logistics use cases",
      whyChooseTile: "Why warehouses first",
      everyCompanyFollows: "What almost every warehouse operation follows",
      overallSourcesFallback: "See overall Logistics sources / industry pages.",
      industrySourcesFallback: "See industry videos / overall Logistics use cases.",
      openOverallChip: "Open overall Logistics use cases →",
      phase2Ids: ["cold_dc", "container"],
    },
  },
};

window.DHLABS_DEFAULT_CATEGORY = "food";
