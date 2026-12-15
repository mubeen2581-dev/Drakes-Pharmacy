/**
 * Shared service library: the patient-facing content for every service any pharmacy can offer.
 *
 * Each pharmacy turns services on in its own config (config/pharmacy.js → services.enabled), and adds
 * its own prices. Clinical pathway (PGD) names stay inside NYMO Clinic / Smart PGD; here we use the
 * names patients know. Prescription-only medicines are not named, in line with UK advertising rules.
 *
 * Fields
 *  slug, category, name, summary   required
 *  intro      string | string[]    "About this service"
 *  whoFor     string               "Who it's for"
 *  includes   string[]             "What the service includes"
 *  steps      string[]             "How it works" (defaults from the category)
 *  faqs       {q, a}[]
 *  action     book | assessment | walk-in | contact   (defaults from the category)
 *  related    slug[]
 *  travel     true when the service also belongs in the travel clinic
 *  page       a dedicated landing page that replaces /services/:slug
 *  Pharmacy First only: ages, symptoms, help, notFor
 *  Blood tests only: checks, prep
 */

const PF_FAQS = [
  {
    q: "Do I need an appointment?",
    a: "No. You can walk in during opening hours. If you'd like to check a pharmacist is free, give us a call first. Your GP practice or NHS 111 can also refer you to us.",
  },
  {
    q: "Is it free?",
    a: "The consultation is free on the NHS. If you're given a medicine, the usual NHS prescription charge applies unless you're exempt.",
  },
  {
    q: "What if the pharmacist can't treat me?",
    a: "We'll explain why and make sure you're seen by the right service, such as your GP practice, an urgent treatment centre or A&E.",
  },
];

const VACCINE_FAQS = [
  { q: "Do I need a GP referral?", a: "No. You can book directly with us." },
  {
    q: "What should I bring?",
    a: "A record of any vaccinations you've already had, if you have one, and a list of any medicines you take.",
  },
];

const TEST_FAQS = [
  {
    q: "How will I get my results?",
    a: "Results are shared securely through your NYMO patient portal. The pharmacist explains what they mean and whether you need any follow-up, including when to see your GP.",
  },
  { q: "Do I need to fast?", a: "Most tests don't need fasting. If yours does, we'll tell you when you book." },
];

const DISCREET_FAQ = {
  q: "Will other people know why I'm visiting?",
  a: "No. Assessments are completed online and any appointment takes place in our private consultation room.",
};

export const services = [
  /* =========================================================
     NHS Pharmacy First (England): seven conditions
     ========================================================= */
  {
    slug: "pf-sinusitis",
    category: "pharmacy-first",
    name: "Sinusitis",
    icon: "nose",
    summary: "Blocked nose, facial pain or pressure lasting more than a few days.",
    ages: "Adults and children aged 12 and over",
    symptoms: [
      "Pain, swelling or tenderness around your cheeks, eyes or forehead",
      "A blocked or runny nose, sometimes with green or yellow mucus",
      "A reduced sense of smell",
      "Headache, toothache or a high temperature",
    ],
    help: "The pharmacist checks how long you've had symptoms and how severe they are. Most sinusitis gets better on its own, so you may be advised on self-care and given a nasal spray. If it's clinically appropriate, you can be given antibiotics.",
    notFor: "Some exclusions apply, for example if you have a weakened immune system or have had repeated sinusitis.",
    faqs: PF_FAQS,
    related: ["pf-sore-throat", "pf-earache", "hay-fever"],
  },
  {
    slug: "pf-sore-throat",
    category: "pharmacy-first",
    name: "Sore throat",
    icon: "throat",
    summary: "A painful throat, swollen tonsils or difficulty swallowing.",
    ages: "Adults and children aged 5 and over",
    symptoms: [
      "A painful, scratchy throat",
      "Swollen or pus-covered tonsils",
      "Pain when swallowing",
      "A high temperature",
    ],
    help: "The pharmacist uses a recognised scoring system to judge whether your sore throat is likely to be bacterial. You'll get advice on easing the pain and, if it's clinically appropriate, antibiotics.",
    notFor: "If you're struggling to breathe or swallow, or drooling, call 999 or go to A&E.",
    faqs: PF_FAQS,
    related: ["pf-sinusitis", "pf-earache", "chest-infection"],
  },
  {
    slug: "pf-earache",
    category: "pharmacy-first",
    name: "Earache",
    icon: "ear",
    summary: "Ear pain in children and young people, often after a cold.",
    ages: "Children and young people aged 1 to 17",
    symptoms: [
      "Pain inside the ear",
      "A high temperature",
      "Pulling, tugging or rubbing an ear (in young children)",
      "Being sick, or a lack of energy",
      "Difficulty hearing, or discharge from the ear",
    ],
    help: "The pharmacist can look inside the ear with an otoscope. Most ear infections clear up in a few days, so you'll get advice on pain relief. If it's clinically appropriate, an antibiotic ear drop or antibiotics can be given.",
    notFor: "Adults with earache can still ask our pharmacist for advice, or see our outer ear infection service.",
    faqs: PF_FAQS,
    related: ["pf-sore-throat", "outer-ear-infection"],
  },
  {
    slug: "pf-infected-insect-bites",
    category: "pharmacy-first",
    name: "Infected insect bites",
    icon: "bug",
    summary: "A bite or sting that is getting redder, more swollen or more painful.",
    ages: "Adults and children aged 1 and over",
    symptoms: [
      "Redness or swelling that is spreading around the bite",
      "The area feels hot and painful",
      "Pus or fluid coming from the bite",
      "Feeling generally unwell or feverish",
    ],
    help: "The pharmacist checks whether the bite is infected or is a normal reaction. You'll get advice on caring for the area and, where it's clinically appropriate, antibiotics.",
    notFor: "If you have swelling of the lips or tongue or difficulty breathing after a sting, call 999.",
    faqs: PF_FAQS,
    related: ["pf-impetigo", "eczema-flare"],
  },
  {
    slug: "pf-impetigo",
    category: "pharmacy-first",
    name: "Impetigo",
    icon: "skin",
    summary: "Red sores or blisters that burst and leave golden-brown crusts.",
    ages: "Adults and children aged 1 and over",
    symptoms: [
      "Red sores or blisters, often around the nose and mouth",
      "Sores that burst and leave golden-brown crusts",
      "Itchy or sore patches that spread",
    ],
    help: "Impetigo is a common, contagious skin infection. The pharmacist can supply an antiseptic or antibiotic cream, or antibiotic tablets where needed, and explain how to stop it spreading.",
    notFor: "Children with impetigo should stay off school or nursery until the sores have crusted over, or for 48 hours after starting treatment.",
    faqs: PF_FAQS,
    related: ["pf-infected-insect-bites", "cold-sores"],
  },
  {
    slug: "pf-shingles",
    category: "pharmacy-first",
    name: "Shingles",
    icon: "skin",
    summary: "A painful rash of blisters on one side of the body.",
    ages: "Adults aged 18 and over",
    symptoms: [
      "Tingling, burning or pain on one area of skin",
      "A rash that appears a few days later, usually on one side of the body",
      "Blisters that scab over",
      "Feeling generally unwell",
    ],
    help: "Antiviral treatment works best when it's started within 3 days of the rash appearing, so come in as soon as you can. The pharmacist will assess you and supply treatment and pain relief advice where appropriate.",
    notFor: "If the rash is near your eye, or you have a weakened immune system, you may need to be seen urgently elsewhere. We'll arrange this.",
    faqs: PF_FAQS,
    related: ["shingles-vaccination", "pf-impetigo"],
  },
  {
    slug: "pf-uti",
    category: "pharmacy-first",
    name: "Urinary tract infections",
    icon: "drop",
    summary: "Burning when you pee, or needing to go more often or urgently.",
    ages: "Women aged 16 to 64",
    symptoms: [
      "Pain or a burning feeling when you pee",
      "Needing to pee more often or more urgently than usual",
      "Cloudy, smelly or bloody urine",
      "Pain low in your tummy",
    ],
    help: "The pharmacist asks about your symptoms to confirm an uncomplicated urinary tract infection. If it's appropriate, you can be given antibiotics straight away.",
    notFor: "Not available on the NHS if you're pregnant, are a man, or have recurrent UTIs. Our private UTI test and treat service may help instead.",
    faqs: PF_FAQS,
    related: ["uti-test-and-treat", "vaginal-thrush"],
  },

  /* =========================================================
     Other NHS services
     ========================================================= */
  {
    slug: "nhs-blood-pressure-check",
    category: "nhs-services",
    name: "NHS blood pressure check",
    icon: "heart",
    summary: "A free blood pressure check for adults aged 40 and over.",
    intro: "High blood pressure rarely causes symptoms, so many people don't know they have it. If you're 40 or over and haven't been diagnosed with high blood pressure, you can have a free check with us. If your reading is high, we may offer a 24-hour monitor and share the results with your GP.",
    whoFor: "Adults aged 40 and over who haven't been diagnosed with high blood pressure.",
    includes: ["A blood pressure reading in our consultation room", "24-hour ambulatory monitoring if your reading is raised", "Results shared with your GP practice"],
    related: ["health-mot", "high-blood-pressure"],
  },
  {
    slug: "nhs-contraception",
    category: "nhs-services",
    name: "NHS contraception service",
    icon: "female",
    summary: "Start or continue the contraceptive pill without seeing your GP.",
    intro: "You can start the contraceptive pill, or get your next supply, from the pharmacy on the NHS. The pharmacist checks your blood pressure, height and weight and talks through which option is right for you.",
    whoFor: "Anyone who wants to start or continue oral contraception.",
    includes: ["A private consultation", "Blood pressure, height and weight checks", "Up to 12 months' supply where appropriate"],
    related: ["oral-contraception", "emergency-contraception"],
  },
  {
    slug: "nhs-flu-vaccination",
    category: "nhs-services",
    name: "NHS flu vaccination",
    icon: "syringe",
    summary: "Free flu vaccination for eligible adults each autumn and winter.",
    intro: "If you're eligible for a free NHS flu vaccination, you can have it at the pharmacy rather than your GP practice. Eligible groups include people aged 65 and over, people with certain long-term health conditions, pregnant women, carers and some front-line workers.",
    whoFor: "Adults who are eligible for a free NHS flu vaccination.",
    includes: ["A quick eligibility and suitability check", "The vaccination in our private consultation room", "Your GP record updated"],
    related: ["flu-vaccination", "covid-19-vaccination"],
  },
  {
    slug: "nhs-new-medicine-service",
    category: "nhs-services",
    name: "New Medicine Service",
    icon: "pill",
    summary: "Free support when you start a new medicine for a long-term condition.",
    intro: "If you've just been prescribed a new medicine for a condition such as asthma, high blood pressure or type 2 diabetes, our pharmacist can support you over the first few weeks: answering questions, checking for side effects and helping you get the most from it.",
    whoFor: "Anyone starting a new medicine for certain long-term conditions.",
    includes: ["An initial chat with the pharmacist", "A follow-up after 1–2 weeks", "A final check-in a few weeks later"],
    related: ["nhs-blood-pressure-check"],
  },

  /* =========================================================
     Travel clinic
     ========================================================= */
  {
    slug: "travel-consultation",
    category: "travel",
    name: "Travel consultation",
    icon: "globe",
    image: { src: "/images/travel.jpg", alt: "A passport and boarding pass resting on a travel bag" },
    summary: "A personal travel risk assessment and vaccination plan for your trip.",
    intro: [
      "We go through your destinations, how long you're away, what you plan to do and the vaccinations you've already had, then give you a clear plan for your trip.",
      "Anything that can be given on the day usually is. Where a course needs more than one dose, we book the follow-ups with you before you leave.",
    ],
    whoFor: "Anyone travelling abroad: holidays, business trips, gap years, or visiting friends and family overseas.",
    includes: ["Pre-travel assessment form", "Destination-specific risk assessment", "Vaccination and malaria prevention plan", "Vaccines given on the day where possible"],
    action: "book",
    faqs: [
      { q: "How far in advance should I come in?", a: "Ideally 6–8 weeks before you travel, because some vaccines need more than one dose. If you're leaving sooner, still get in touch, as many can be given straight away." },
      { q: "What should I bring?", a: "Your itinerary and travel dates, and any record of vaccinations you've had before." },
    ],
    related: ["malaria-prevention", "hepatitis-a", "typhoid", "hajj-umrah"],
  },
  {
    slug: "malaria-prevention",
    category: "travel",
    name: "Malaria prevention",
    icon: "bug",
    summary: "Antimalarial tablets and bite-prevention advice for at-risk destinations.",
    intro: "Malaria is a serious illness spread by mosquitoes in parts of Africa, Asia, Central and South America and the Middle East. We check the risk for your exact itinerary and, where needed, supply antimalarial tablets suited to you, together with advice on avoiding bites.",
    whoFor: "Travellers visiting areas where there is a risk of malaria.",
    includes: ["Risk check for your itinerary", "Antimalarial tablets where suitable", "Bite-prevention advice"],
    travel: true,
    related: ["travel-consultation", "yellow-fever", "dengue"],
  },
  {
    slug: "hajj-umrah",
    category: "travel",
    name: "Hajj & Umrah travel health",
    icon: "moon",
    image: { src: "/images/hajj-umrah.jpg", alt: "Two pilgrims in white ihram clothing with a suitcase and passport" },
    summary: "The meningitis ACWY vaccination, certificate and advice for pilgrims.",
    intro: [
      "Saudi Arabia requires pilgrims travelling for Hajj or Umrah to have the meningitis ACWY vaccination and a certificate to prove it. We give the vaccination and certificate in one appointment.",
      "We also talk you through staying well during the pilgrimage, from heat and dehydration to avoiding infections in crowded places, and check whether you need any other vaccines.",
    ],
    whoFor: "Anyone travelling to Saudi Arabia for Hajj or Umrah.",
    includes: ["Meningitis ACWY vaccination", "Vaccination certificate for your visa", "Hajj and Umrah health advice", "Check of other recommended vaccines"],
    faqs: [
      { q: "How early should I have the vaccination?", a: "At least 10 days before you travel. The certificate is valid for several years for most vaccine types, and we'll tell you when yours expires." },
      { q: "Do I need any other vaccines?", a: "It depends on your health and plans. Flu, COVID-19 and routine vaccinations are commonly recommended. We'll check during your appointment." },
    ],
    related: ["meningitis-acwy", "travel-consultation", "flu-vaccination"],
  },
  {
    slug: "altitude-sickness",
    category: "travel",
    name: "Altitude sickness prevention",
    icon: "mountain",
    summary: "Advice and treatment if you're travelling to high altitude.",
    whoFor: "Travellers going above around 2,500 metres, for example trekking or climbing.",
    includes: ["Itinerary review", "Treatment to prevent altitude sickness where suitable", "Advice on acclimatising safely"],
    related: ["travel-consultation", "travellers-diarrhoea"],
  },
  {
    slug: "travellers-diarrhoea",
    category: "travel",
    name: "Travellers' diarrhoea",
    icon: "pill",
    summary: "A standby treatment and advice for higher-risk trips.",
    whoFor: "Travellers to destinations with a higher risk of food and water-borne illness.",
    includes: ["Risk assessment", "Standby treatment where suitable", "Food and water hygiene advice"],
    related: ["cholera", "typhoid"],
  },
  {
    slug: "jet-lag",
    category: "travel",
    name: "Jet lag",
    icon: "clock",
    summary: "Help adjusting to new time zones on long-haul flights.",
    whoFor: "Adults crossing several time zones.",
    includes: ["Consultation", "Treatment where suitable", "Practical tips for adjusting to the new time zone"],
    related: ["sleep-support", "travel-consultation"],
  },

  /* =========================================================
     Vaccinations (travel and seasonal/routine)
     ========================================================= */
  ...[
    ["hepatitis-a", "Hepatitis A", "Protection against a liver infection spread through contaminated food and water.", true],
    ["hepatitis-b", "Hepatitis B", "A course of vaccinations against a liver infection spread through blood and body fluids.", true],
    ["hepatitis-a-b-combined", "Hepatitis A & B combined", "One vaccine course that protects against both hepatitis A and B.", true],
    ["typhoid", "Typhoid", "Protection against a bacterial infection spread through contaminated food and water.", true],
    ["cholera", "Cholera", "An oral vaccine for travellers at higher risk of cholera.", true],
    ["diphtheria-tetanus-polio", "Diphtheria, tetanus & polio", "A booster if you haven't had one in the last 10 years before travelling.", true],
    ["rabies", "Rabies", "A pre-exposure course for travellers who may be in contact with animals.", true],
    ["japanese-encephalitis", "Japanese encephalitis", "For longer stays or rural travel in parts of Asia.", true],
    ["tick-borne-encephalitis", "Tick-borne encephalitis", "For walking or camping in forested parts of Europe and Asia.", true],
    ["meningitis-acwy", "Meningitis ACWY", "Required for Hajj and Umrah, and recommended for parts of Africa.", true],
    ["yellow-fever", "Yellow fever", "A consultation for travel to parts of Africa and South America.", true],
    ["dengue", "Dengue", "A consultation on dengue vaccination for people who have had dengue before.", true],
    ["chikungunya", "Chikungunya", "A consultation for travellers to areas with chikungunya outbreaks.", true],
    ["flu-vaccination", "Flu vaccination", "Private seasonal flu vaccination, quick and convenient.", false],
    ["covid-19-vaccination", "COVID-19 vaccination", "Private seasonal COVID-19 vaccination.", false],
    ["shingles-vaccination", "Shingles vaccination", "Protection against shingles and its long-lasting nerve pain.", false],
    ["rsv-vaccination", "RSV vaccination", "Protection against respiratory syncytial virus for older adults.", false],
    ["pneumococcal-vaccination", "Pneumococcal vaccination", "Protection against pneumonia, meningitis and blood infections.", false],
    ["whooping-cough-vaccination", "Whooping cough vaccination", "Protection against whooping cough (pertussis).", false],
    ["chickenpox-vaccination", "Chickenpox vaccination", "A two-dose course for people who haven't had chickenpox.", false],
    ["mmr-vaccination", "MMR (measles, mumps & rubella)", "Catch-up protection if you missed doses as a child.", false],
    ["hpv-vaccination", "HPV vaccination", "Protection against the virus that causes most cervical cancers and genital warts.", false],
    ["menb-vaccination", "Meningitis B", "Protection against meningococcal group B disease.", false],
  ].map(([slug, name, summary, travel]) => ({
    slug,
    category: "vaccinations",
    name,
    summary,
    travel,
    ...(slug === "meningitis-acwy" && { image: { src: "/images/vaccination-hijab.jpg", alt: "A smiling woman in a headscarf receiving a vaccination" } }),
    intro: `${summary} Every appointment starts with a short check that the vaccination is right for you. We'll explain how many doses you need and book any further appointments before you leave.`,
    whoFor: travel
      ? "Travellers whose destination or activities put them at risk. We'll confirm whether you need it during your travel consultation."
      : "Adults who want protection and aren't eligible for, or prefer not to wait for, an NHS vaccination.",
    includes: ["Suitability check", "Vaccination by a trained professional", "Vaccination record for your files", "Any further doses booked"],
    faqs:
      slug === "flu-vaccination"
        ? [{ q: "Can I get it free on the NHS?", a: "If you're eligible, yes. Ask us and we'll check, or see our NHS flu vaccination service." }, ...VACCINE_FAQS]
        : VACCINE_FAQS,
    related: travel ? ["travel-consultation", "malaria-prevention"] : ["flu-vaccination", "covid-19-vaccination", "pneumococcal-vaccination"],
  })),

  /* =========================================================
     Weight management
     ========================================================= */
  {
    slug: "weight-loss",
    category: "weight-management",
    name: "Weight management programme",
    icon: "scale",
    page: "/weight-loss",
    summary: "A clinically supervised weight-loss programme with treatment and regular check-ins.",
    whoFor: "Adults with a BMI of 30 or more, or 27 or more with a weight-related health condition.",
    includes: ["Online assessment and clinical review", "Treatment where clinically suitable", "Regular weigh-ins and follow-ups", "Diet and lifestyle support"],
  },

  /* =========================================================
     Men's health
     ========================================================= */
  {
    slug: "erectile-dysfunction",
    category: "mens-health",
    name: "Erectile dysfunction",
    summary: "Discreet assessment and treatment for difficulty getting or keeping an erection.",
    whoFor: "Men aged 18 and over.",
    includes: ["Confidential online assessment", "Blood pressure check if needed", "Treatment where suitable", "Repeat supply without a new consultation each time"],
    faqs: [DISCREET_FAQ],
    related: ["premature-ejaculation", "testosterone-test", "high-blood-pressure"],
  },
  {
    slug: "premature-ejaculation",
    category: "mens-health",
    name: "Premature ejaculation",
    summary: "Confidential advice and treatment options.",
    whoFor: "Men aged 18 and over.",
    includes: ["Confidential online assessment", "Treatment where suitable", "Follow-up support"],
    faqs: [DISCREET_FAQ],
    related: ["erectile-dysfunction"],
  },
  {
    slug: "enlarged-prostate",
    category: "mens-health",
    name: "Enlarged prostate (BPH)",
    summary: "Help with weak flow, needing to pee often or getting up at night.",
    whoFor: "Men with urinary symptoms caused by an enlarged prostate.",
    includes: ["Symptom assessment", "Treatment where suitable", "Referral to your GP if anything needs checking"],
    related: ["psa-test"],
  },
  {
    slug: "hair-loss",
    category: "mens-health",
    name: "Hair loss",
    summary: "Treatment for male-pattern hair loss.",
    whoFor: "Men noticing thinning hair or a receding hairline.",
    includes: ["Online assessment", "Treatment where suitable", "Progress reviews"],
    faqs: [DISCREET_FAQ],
    related: ["testosterone-test"],
  },
  {
    slug: "testosterone-test",
    category: "mens-health",
    name: "Testosterone assessment",
    icon: "drop",
    summary: "A blood test and consultation if you think you may have low testosterone.",
    whoFor: "Men with symptoms such as tiredness, low mood or low sex drive.",
    checks: ["Total testosterone", "Related hormones where indicated"],
    prep: "Testosterone is highest in the morning, so we'll book you an appointment before 11am.",
    includes: ["Symptom consultation", "Blood test", "Results explained by a pharmacist", "Referral to your GP if needed"],
    action: "book",
    actionLabel: "Book blood test",
    faqs: TEST_FAQS,
    related: ["erectile-dysfunction", "full-blood-count"],
  },

  /* =========================================================
     Women's health
     ========================================================= */
  {
    slug: "oral-contraception",
    category: "womens-health",
    name: "Contraceptive pill",
    summary: "Start, switch or continue the pill, privately and without a GP appointment.",
    whoFor: "Women who want to start, switch or continue oral contraception.",
    includes: ["Online assessment", "Blood pressure and BMI check", "Supply where suitable", "Repeat orders through your patient portal"],
    related: ["nhs-contraception", "emergency-contraception", "period-delay"],
  },
  {
    slug: "emergency-contraception",
    category: "womens-health",
    name: "Emergency contraception",
    summary: "The morning-after pill, available quickly and confidentially.",
    whoFor: "Anyone who has had unprotected sex or whose contraception may have failed.",
    includes: ["Confidential consultation", "Supply the same day where suitable", "Advice on ongoing contraception"],
    action: "walk-in",
    faqs: [{ q: "How soon do I need to come in?", a: "As soon as possible. Emergency contraception works best the sooner it's taken. Call or walk in. You don't need to book." }],
    related: ["oral-contraception", "chlamydia"],
  },
  {
    slug: "postnatal-contraception",
    category: "womens-health",
    name: "Postnatal contraception",
    summary: "Contraception that's suitable after having a baby, including if you're breastfeeding.",
    whoFor: "Women who have recently given birth.",
    includes: ["Consultation", "Options that are safe while breastfeeding", "Supply where suitable"],
    related: ["oral-contraception"],
  },
  {
    slug: "period-delay",
    category: "womens-health",
    name: "Period delay",
    summary: "Delay your period for a holiday, wedding or special occasion.",
    whoFor: "Women who want to delay their period for a short time.",
    includes: ["Online assessment", "Blood pressure check if needed", "Treatment where suitable"],
    faqs: [{ q: "When should I start?", a: "Usually about 3 days before your period is due, so leave time to complete the assessment." }],
    related: ["oral-contraception", "travel-consultation"],
  },
  {
    slug: "vaginal-thrush",
    category: "womens-health",
    name: "Vaginal thrush",
    summary: "Treatment for itching, soreness and discharge caused by thrush.",
    whoFor: "Women with symptoms of thrush, including repeat episodes.",
    includes: ["Consultation", "Treatment", "Advice on preventing it coming back"],
    related: ["bacterial-vaginosis", "uti-test-and-treat"],
  },
  {
    slug: "bacterial-vaginosis",
    category: "womens-health",
    name: "Bacterial vaginosis",
    summary: "Treatment for unusual discharge with a fishy smell.",
    whoFor: "Women with symptoms of bacterial vaginosis.",
    includes: ["Consultation", "Treatment where suitable", "Prevention advice"],
    related: ["vaginal-thrush", "chlamydia"],
  },
  {
    slug: "uti-test-and-treat",
    category: "womens-health",
    name: "UTI test & treat",
    icon: "drop",
    summary: "Private urine testing and treatment if you can't use the NHS Pharmacy First service.",
    whoFor: "Anyone with UTI symptoms who isn't eligible for NHS Pharmacy First, for example because of age.",
    includes: ["Urine test in the pharmacy", "Consultation", "Treatment where suitable"],
    action: "book",
    related: ["pf-uti", "vaginal-thrush"],
  },
  {
    slug: "menopause-low-libido",
    category: "womens-health",
    name: "Menopause: low libido",
    summary: "Assessment and treatment for low sex drive around the menopause.",
    whoFor: "Women experiencing low libido during or after the menopause.",
    includes: ["Online assessment", "Clinical review", "Treatment and monitoring where suitable"],
    related: ["thyroid-test", "vitamin-d-test"],
  },
  {
    slug: "facial-hair-removal",
    category: "womens-health",
    name: "Unwanted facial hair",
    summary: "Treatment that slows the growth of unwanted facial hair.",
    whoFor: "Women with unwanted facial hair (hirsutism).",
    includes: ["Online assessment", "Treatment where suitable", "Progress review"],
    related: ["menopause-low-libido"],
  },

  /* =========================================================
     Sexual health
     ========================================================= */
  ...[
    ["chlamydia", "Chlamydia", "Confidential testing and treatment for chlamydia."],
    ["gonorrhoea", "Gonorrhoea", "Confidential testing and advice for gonorrhoea."],
    ["genital-herpes", "Genital herpes", "Treatment for genital herpes outbreaks."],
    ["genital-warts", "Genital warts", "Treatment for genital warts."],
    ["hiv-prep", "HIV PrEP", "Pre-exposure medicine that protects against HIV, with regular monitoring."],
  ].map(([slug, name, summary]) => ({
    slug,
    category: "sexual-health",
    name,
    summary,
    whoFor: "Adults who want confidential sexual health support without visiting a clinic.",
    includes: ["Confidential online assessment", "Testing where appropriate", "Treatment where suitable", "Partner notification advice"],
    faqs: [DISCREET_FAQ],
    related: ["chlamydia", "emergency-contraception"].filter(s => s !== slug),
  })),

  /* =========================================================
     Blood tests
     ========================================================= */
  ...[
    ["cholesterol-test", "Cholesterol", "Checks your heart health and risk of heart disease and stroke.", ["Total cholesterol", "HDL (good) and LDL (bad) cholesterol", "Triglycerides", "Cholesterol ratio"], null],
    ["hba1c-test", "Diabetes (HbA1c)", "Shows your average blood sugar over the last 2–3 months.", ["HbA1c (average blood glucose)"], null],
    ["liver-function-test", "Liver function", "Checks how well your liver is working.", ["ALT and AST", "ALP and GGT", "Bilirubin", "Albumin and total protein"], "Avoid alcohol for 24 hours before your test."],
    ["kidney-function-test", "Kidney function", "Checks how well your kidneys are filtering your blood.", ["Creatinine", "eGFR", "Urea", "Sodium and potassium"], null],
    ["thyroid-test", "Thyroid function", "Checks for an under- or overactive thyroid.", ["TSH", "Free T4", "Free T3 where indicated"], "If you take thyroid medicine, have your test before your daily dose."],
    ["vitamin-d-test", "Vitamin D", "Checks whether you're low in vitamin D, which is common in the UK in winter.", ["25-OH vitamin D"], null],
    ["iron-test", "Iron", "Checks your iron stores if you're tired, pale or short of breath.", ["Ferritin", "Serum iron", "Transferrin saturation"], "Avoid iron supplements for 24 hours before your test."],
    ["full-blood-count", "Full blood count", "A broad check of your red cells, white cells and platelets.", ["Haemoglobin", "Red and white blood cells", "Platelets"], null],
    ["psa-test", "PSA (prostate)", "Measures prostate-specific antigen. We'll talk through what the result can and can't tell you.", ["Prostate-specific antigen (PSA)"], "Avoid vigorous exercise, including cycling, and ejaculation for 48 hours before your test."],
  ].map(([slug, name, summary, checks, prep]) => ({
    slug,
    category: "blood-tests",
    name: `${name} blood test`,
    shortName: name,
    summary,
    checks,
    prep: prep || "No special preparation is usually needed. We'll tell you when you book if your test needs fasting.",
    intro: `${summary} Your sample is taken in our private consultation room, and a pharmacist explains your results and any follow-up you need.`,
    whoFor: "Adults who want to check their health, monitor a condition, or follow up on symptoms.",
    includes: ["Blood sample taken at the pharmacy", "Laboratory analysis", "Results through your patient portal", "Results explained by a pharmacist"],
    faqs: TEST_FAQS,
    related: ["health-mot", "general-health-check"],
  })),

  /* =========================================================
     Health screening & long-term conditions
     ========================================================= */
  {
    slug: "health-mot",
    category: "health-screening",
    name: "Health MOT",
    icon: "heart",
    summary: "A full health check: blood pressure, cholesterol, blood sugar and BMI, with advice.",
    intro: "A Health MOT gives you a clear picture of your health in one appointment. We check the key markers for heart disease, stroke and diabetes, explain what the numbers mean and help you plan any changes.",
    whoFor: "Adults who want a health check, especially if you're over 40 or have a family history of heart disease or diabetes.",
    checks: ["Blood pressure and pulse", "Cholesterol", "Blood sugar (HbA1c)", "Height, weight and BMI", "Lifestyle review"],
    includes: ["Blood pressure, cholesterol and blood sugar checks", "BMI and lifestyle review", "Personal health summary", "GP referral if anything needs follow-up"],
    action: "book",
    faqs: TEST_FAQS,
    related: ["general-health-check", "cholesterol-test", "hba1c-test"],
  },
  {
    slug: "general-health-check",
    category: "health-screening",
    name: "Complete health check package",
    icon: "clipboard",
    summary: "Our most thorough package: a Health MOT plus liver, kidney, thyroid and blood count tests.",
    whoFor: "Adults who want a thorough check-up.",
    checks: ["Everything in the Health MOT", "Liver and kidney function", "Thyroid function", "Full blood count", "Vitamin D and iron"],
    includes: ["Health MOT checks", "Extended blood panel", "Results through your patient portal", "Follow-up consultation to explain results"],
    action: "book",
    faqs: TEST_FAQS,
    related: ["health-mot", "full-blood-count"],
  },
  {
    slug: "blood-pressure-check",
    category: "health-screening",
    name: "Blood pressure check",
    icon: "heart",
    summary: "A quick blood pressure reading and advice, at any age.",
    whoFor: "Anyone who wants their blood pressure checked. Over 40? Ask about our free NHS check.",
    includes: ["Blood pressure and pulse reading", "Advice on your result", "Referral to your GP if needed"],
    action: "walk-in",
    related: ["nhs-blood-pressure-check", "high-blood-pressure"],
  },
  {
    slug: "high-blood-pressure",
    category: "health-screening",
    name: "High blood pressure treatment & monitoring",
    icon: "heart",
    summary: "Ongoing monitoring and treatment for high blood pressure.",
    whoFor: "Adults with high blood pressure who want regular, convenient reviews.",
    includes: ["Regular blood pressure reviews", "Treatment where suitable", "Lifestyle support", "Results shared with your GP"],
    action: "book",
    related: ["blood-pressure-check", "cholesterol-treatment"],
  },
  {
    slug: "cholesterol-treatment",
    category: "health-screening",
    name: "Cholesterol treatment",
    icon: "heart",
    summary: "Treatment and monitoring to lower high cholesterol.",
    whoFor: "Adults with raised cholesterol or a higher risk of heart disease.",
    includes: ["Cholesterol test", "Heart risk assessment", "Treatment where suitable", "Follow-up tests"],
    related: ["cholesterol-test", "cholesterol-injection"],
  },
  {
    slug: "cholesterol-injection",
    category: "health-screening",
    name: "Cholesterol-lowering injection",
    icon: "syringe",
    summary: "A twice-yearly injection for people whose cholesterol stays high on tablets.",
    whoFor: "Adults with high cholesterol who haven't reached their target with other treatment.",
    includes: ["Clinical review", "Injection given in the pharmacy", "Follow-up cholesterol tests"],
    related: ["cholesterol-treatment", "cholesterol-test"],
  },
  {
    slug: "type-2-diabetes-monitoring",
    category: "health-screening",
    name: "Type 2 diabetes monitoring",
    icon: "drop",
    summary: "Regular HbA1c checks and support to manage type 2 diabetes.",
    whoFor: "Adults living with type 2 diabetes or prediabetes.",
    includes: ["HbA1c test", "Medicine review", "Lifestyle support", "Results shared with your GP"],
    action: "book",
    related: ["hba1c-test", "weight-loss"],
  },

  /* =========================================================
     Stop smoking & lifestyle
     ========================================================= */
  {
    slug: "stop-smoking",
    category: "stop-smoking",
    name: "Stop smoking service",
    icon: "leaf",
    summary: "One-to-one support and treatment to help you quit for good.",
    intro: "You're around three times more likely to quit with support and treatment than on willpower alone. We agree a quit date with you, recommend the right treatment and check in regularly over the first few weeks.",
    whoFor: "Anyone who smokes or vapes and wants to stop.",
    includes: ["Initial consultation", "Nicotine replacement or prescription treatment where suitable", "Weekly check-ins", "Carbon monoxide readings to track progress"],
    related: ["alcohol-reduction", "health-mot"],
  },
  {
    slug: "alcohol-reduction",
    category: "stop-smoking",
    name: "Alcohol reduction",
    icon: "leaf",
    summary: "Support and treatment to help you cut down on drinking.",
    whoFor: "Adults who want help to drink less.",
    includes: ["Confidential consultation", "Treatment where suitable", "Ongoing support"],
    related: ["stop-smoking", "liver-function-test"],
  },

  /* =========================================================
     Minor ailments & other treatments
     ========================================================= */
  ...[
    ["chest-infection", "Chest infection", "Assessment and treatment for a cough that won't clear.", "lungs"],
    ["conjunctivitis", "Conjunctivitis", "Treatment for red, sticky or itchy eyes.", "eye"],
    ["cold-sores", "Cold sores", "Treatment to ease and shorten cold sore outbreaks.", "skin"],
    ["hay-fever", "Hay fever", "Stronger treatment when over-the-counter remedies aren't enough.", "leaf"],
    ["acid-reflux", "Acid reflux", "Relief for heartburn and indigestion.", "pill"],
    ["acne", "Acne", "Treatment for mild to moderate acne.", "skin"],
    ["eczema-dermatitis", "Eczema & dermatitis", "Treatment for dry, itchy, inflamed skin.", "skin"],
    ["eczema-flare", "Eczema flare-ups", "Fast help when eczema flares up.", "skin"],
    ["scabies", "Scabies", "Treatment for scabies for you and your household.", "bug"],
    ["migraine", "Migraine", "Treatment for migraine attacks.", "head"],
    ["back-pain", "Back pain", "Assessment and pain relief for back pain.", "pill"],
    ["dental-infection", "Dental infection", "Bridging treatment until you can see a dentist.", "tooth"],
    ["outer-ear-infection", "Outer ear infection", "Treatment for swimmer's ear and itchy, painful ear canals.", "ear"],
    ["situational-anxiety", "Situational anxiety", "Help with the physical symptoms of anxiety for one-off events, such as flying or exams.", "chat"],
    ["sleep-support", "Sleep support", "Short-term help with sleeping problems.", "moon"],
    ["reliever-inhaler", "Reliever inhaler", "An emergency supply of your asthma reliever inhaler.", "lungs"],
    ["vitamin-b12", "Vitamin B12 injections", "Injections for people with low vitamin B12.", "syringe"],
    ["folate-deficiency", "Folate deficiency", "Treatment for low folate levels.", "pill"],
  ].map(([slug, name, summary, icon]) => ({
    slug,
    category: "other-treatments",
    name,
    summary,
    icon,
    whoFor: "Adults who would like to be seen quickly rather than wait for a GP appointment.",
    includes: ["Private consultation with a pharmacist or prescriber", "Treatment where suitable", "Advice on when to seek further help"],
    faqs: [
      { q: "Will I definitely get treatment?", a: "Only if it's right for you. If your symptoms need a GP, a dentist or a hospital, we'll tell you and help you get there." },
    ],
  })),
];
