/**
 * Drakes Pharmacy (Bootle): branch configuration.
 *
 * This is the only file that should differ between pharmacy websites. Everything else (pages, sections,
 * the service library and the NYMO integrations) is shared. To launch another branch, copy this file,
 * change the values, and pick a template.
 *
 * Values marked TODO are not published by the pharmacy yet. Sections that depend on them stay hidden
 * (or show a "call us" fallback) until they are filled in.
 */
export const pharmacy = {
  id: "drakes-bootle",
  name: "Drakes Pharmacy",
  location: "Bootle",
  /** england | wales | scotland | northern-ireland. Controls which NHS services can be shown. */
  country: "england",

  /* ---------------- Template & branding ---------------- */
  template: "local-welcoming",
  brand: {
    logo: "/logo.png",
    mark: "/favicon.png",
    primary: "#199e58", // from the Drakes logo
    fonts: {
      display: "Fraunces",
      body: "Figtree",
      googleFonts: "family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Figtree:wght@400;500;600;700",
    },
  },

  /* ---------------- Branch details ---------------- */
  phone: "0151 944 1007",
  phoneHref: "tel:01519441007",
  email: "admin@drakespharmacy.com",
  address: { line1: "1A Aintree Road", city: "Bootle", county: "Merseyside", postcode: "L20 9DL" },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=1A+Aintree+Road+Bootle+L20+9DL",
  mapEmbedUrl: "https://maps.google.com/maps?q=1A%20Aintree%20Road%2C%20Bootle%20L20%209DL&z=16&output=embed",
  /** TODO: opening hours, e.g. [{ day: "Monday", time: "9:00am – 6:00pm" }, ...] */
  openingHours: [],
  /** TODO: e.g. ["Step-free entrance", "Hearing loop at the counter"] */
  accessibility: [],
  /** TODO: GPhC premises number and superintendent pharmacist, shown in the footer and on About & Contact. */
  registration: { gphcPremises: null, superintendent: null, companyNumber: null },

  /* ---------------- Homepage ---------------- */
  home: {
    // Leave `sections` / `layouts` out to use the template defaults.
    // sections: [...],
    // layouts: { hero: "full" },
    headline: "Your local pharmacy, now even easier to access.",
    intro:
      "NHS Pharmacy First, travel health, vaccinations, weight management and private treatments, from the team on Aintree Road in Bootle.",
    heroImage: { src: "/images/pharmacist-counter.jpg", alt: "A pharmacist chatting with a patient in the pharmacy" },
    /** Popular services cards (service slugs, in order). */
    popular: ["travel-consultation", "weight-loss", "erectile-dysfunction", "oral-contraception", "cholesterol-test", "flu-vaccination"],
    /** Health checks section (service slugs). */
    healthChecks: ["health-mot", "general-health-check", "blood-pressure-check", "hba1c-test"],
    /** Seasonal features: the first one whose window includes today is shown. Dates are MM-DD. */
    seasonal: [
      {
        start: "09-01",
        end: "03-31",
        service: "flu-vaccination",
        kicker: "Flu season 2026/27",
        title: "Get your flu vaccination before winter bites",
        text: "Free on the NHS if you're eligible, or a quick private appointment if you're not. It takes a few minutes and you'll be seen in our private consultation room.",
        image: { src: "/images/vaccination-hijab.jpg", alt: "A smiling woman in a headscarf receiving a vaccination" },
      },
      {
        start: "04-01",
        end: "08-31",
        service: "hajj-umrah",
        kicker: "Hajj & Umrah",
        title: "Preparing for Hajj or Umrah?",
        text: "Get the meningitis ACWY vaccination and certificate you need, plus advice on staying well during the pilgrimage.",
        image: { src: "/images/hajj-umrah.jpg", alt: "Two pilgrims in white ihram clothing with a suitcase and passport" },
      },
    ],
  },

  /* ---------------- Rotating highlight bar ---------------- */
  highlights: [
    { text: "Feeling unwell? Explore NHS Pharmacy First", to: "/nhs-services#pharmacy-first" },
    { text: "Flu season is here: book your flu vaccination", to: "/services/flu-vaccination", start: "09-01", end: "03-31" },
    { text: "Going abroad? Book your travel vaccinations", to: "/travel-clinic" },
    { text: "Start your weight-management journey", to: "/weight-loss" },
    { text: "Book a blood test or health check", to: "/private-services/blood-tests" },
    { text: "Choose us for your repeat prescriptions", to: "/prescriptions/nominate" },
    { text: "Preparing for Hajj or Umrah? Book travel advice", to: "/services/hajj-umrah" },
  ],
  highlightInterval: 6000,

  /* ---------------- Team & reviews ---------------- */
  team: {
    title: "Your local team on Aintree Road",
    intro: [
      "Drakes Pharmacy is an independent community pharmacy in Bootle. We know many of our patients by name, and we give everyone the time to explain what's going on and ask questions.",
      "Alongside your NHS prescriptions, our pharmacists and prescribers run private clinics for travel health, vaccinations, weight management and common conditions, so you can be seen quickly without waiting for a GP appointment.",
    ],
    // TODO: add a photograph of the Drakes team, e.g. { src: "/images/team.jpg", alt: "The Drakes Pharmacy team" }.
    // Without one the section uses the layout without a photo, rather than showing stock people as the team.
    photo: null,
    reasons: [
      { icon: "chat", title: "Time to talk", text: "A private consultation room and a team who won't rush you." },
      { icon: "calendar", title: "Convenient appointments", text: "Book online at a time that suits you, or pop in." },
      { icon: "shield", title: "Qualified prescribers", text: "Treatment supplied in the same visit where it's suitable." },
      { icon: "heart", title: "Honest advice", text: "If you need your GP or A&E instead, we'll say so and help." },
    ],
  },
  /** Only genuine reviews, with permission. Leave empty to show a "leave us a review" prompt instead. */
  reviews: [],
  reviewsUrl: "https://www.google.com/maps/search/?api=1&query=Drakes+Pharmacy+1A+Aintree+Road+Bootle",

  /* ---------------- Prescriptions ---------------- */
  prescriptions: {
    /** TODO: confirm. true / false / null (unknown: shows "ask us"). */
    delivery: null,
    deliveryArea: null, // e.g. "Bootle, Litherland and Orrell (L20, L21, L30)"
    collectionNote: "Collect from the counter during opening hours. We'll text you when your medicine is ready if you give us a mobile number.",
  },

  /* ---------------- Services ---------------- */
  services: {
    /** Slugs from the shared library that this branch offers. Anything not listed is hidden everywhere. */
    enabled: [
      // NHS Pharmacy First (England)
      "pf-sinusitis", "pf-sore-throat", "pf-earache", "pf-infected-insect-bites", "pf-impetigo", "pf-shingles", "pf-uti",
      // Other NHS services. TODO: confirm with the branch
      "nhs-blood-pressure-check", "nhs-contraception", "nhs-flu-vaccination", "nhs-new-medicine-service",
      // Travel
      "travel-consultation", "malaria-prevention", "hajj-umrah", "altitude-sickness", "travellers-diarrhoea", "jet-lag",
      // Vaccinations
      "hepatitis-a", "hepatitis-b", "hepatitis-a-b-combined", "typhoid", "cholera", "diphtheria-tetanus-polio", "rabies",
      "japanese-encephalitis", "tick-borne-encephalitis", "meningitis-acwy", "yellow-fever", "dengue", "chikungunya",
      "flu-vaccination", "covid-19-vaccination", "shingles-vaccination", "rsv-vaccination", "pneumococcal-vaccination",
      "whooping-cough-vaccination", "chickenpox-vaccination", "mmr-vaccination", "hpv-vaccination", "menb-vaccination",
      // Weight management
      "weight-loss",
      // Men's health
      "erectile-dysfunction", "premature-ejaculation", "enlarged-prostate", "hair-loss", "testosterone-test",
      // Women's health
      "oral-contraception", "emergency-contraception", "postnatal-contraception", "period-delay", "vaginal-thrush",
      "bacterial-vaginosis", "uti-test-and-treat", "menopause-low-libido", "facial-hair-removal",
      // Sexual health
      "chlamydia", "gonorrhoea", "genital-herpes", "genital-warts", "hiv-prep",
      // Blood tests. TODO: confirm which tests the branch runs
      "cholesterol-test", "hba1c-test", "liver-function-test", "kidney-function-test", "thyroid-test", "vitamin-d-test",
      "iron-test", "full-blood-count", "psa-test",
      // Health screening & long-term conditions
      "health-mot", "general-health-check", "blood-pressure-check", "high-blood-pressure", "cholesterol-treatment",
      "cholesterol-injection", "type-2-diabetes-monitoring",
      // Stop smoking & lifestyle
      "stop-smoking", "alcohol-reduction",
      // Other treatments
      "chest-infection", "conjunctivitis", "cold-sores", "hay-fever", "acid-reflux", "acne", "eczema-dermatitis",
      "eczema-flare", "scabies", "migraine", "back-pain", "dental-infection", "outer-ear-infection",
      "situational-anxiety", "sleep-support", "reliever-inhaler", "vitamin-b12", "folate-deficiency",
    ],
    /** Prices shown on service pages and cards, by slug, e.g. { "travel-consultation": "£15" }. TODO */
    prices: {},
    /** Optional deep links into NYMO Clinic per service, by slug. Falls back to the main booking link. */
    links: {},
  },
};
