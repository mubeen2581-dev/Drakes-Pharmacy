/**
 * Patient-facing categories for the shared service library.
 * `path` is the category's landing page. `defaults` fill any field a service in the category leaves out.
 */

const bookSteps = [
  "Book a time online, or call or pop in to the pharmacy.",
  "Have a private consultation with our pharmacist or prescriber.",
  "We check the treatment is safe and suitable for you.",
  "Where it is, you leave with your treatment and clear aftercare advice.",
];

const assessmentSteps = [
  "Start the short online assessment. It takes a few minutes.",
  "Our prescriber reviews your answers, usually the same or next working day.",
  "We contact you to arrange your appointment or explain the next steps.",
  "Treatment is supplied if suitable, with follow-up included.",
];

const vaccineSteps = [
  "Book your appointment online, or call the pharmacy.",
  "We check your medical history, allergies and previous vaccinations.",
  "The vaccination itself takes a few minutes.",
  "We explain what to expect afterwards and book any further doses.",
];

const testSteps = [
  "Book your test online and check whether you need to prepare.",
  "Your sample is taken in our private consultation room.",
  "Results are shared securely through your patient portal.",
  "The pharmacist explains your results and any follow-up you need.",
];

const pharmacyFirstSteps = [
  "Walk in, call ahead, or be referred by your GP practice or NHS 111. No GP appointment needed.",
  "A pharmacist sees you in our private consultation room and asks about your symptoms.",
  "You get advice and, where it's clinically appropriate, an NHS treatment such as antibiotics.",
  "If you need to be seen by a GP or another service, we'll tell you and help arrange it.",
];

export const categories = {
  "pharmacy-first": {
    name: "NHS Pharmacy First",
    short: "Pharmacy First",
    funding: "nhs",
    icon: "nhs",
    image: { src: "/images/pharmacist-counter.jpg", alt: "A pharmacist chatting with a patient in the pharmacy" },
    path: "/nhs-services#pharmacy-first",
    blurb: "Get help for seven common conditions without a GP appointment.",
    defaults: { action: "walk-in", steps: pharmacyFirstSteps },
  },
  "nhs-services": {
    name: "Other NHS services",
    short: "NHS services",
    funding: "nhs",
    icon: "nhs",
    image: { src: "/images/pharmacist-counter.jpg", alt: "A pharmacist chatting with an older patient in the pharmacy" },
    path: "/nhs-services#other-nhs-services",
    blurb: "Free NHS services provided at the pharmacy.",
    defaults: { action: "contact", steps: bookSteps },
  },
  travel: {
    name: "Travel clinic",
    short: "Travel",
    funding: "private",
    icon: "plane",
    path: "/travel-clinic",
    image: { src: "/images/travel-luggage.jpg", alt: "Two suitcases by an airport window as a plane takes off" },
    blurb: "Travel consultations, destination advice, vaccinations and malaria prevention.",
    defaults: { action: "book", steps: bookSteps },
  },
  vaccinations: {
    name: "Vaccinations",
    short: "Vaccinations",
    funding: "private",
    icon: "syringe",
    path: "/private-services/vaccinations",
    image: { src: "/images/vaccine.jpg", alt: "A patient receiving a vaccination in the upper arm" },
    blurb: "Seasonal, travel and routine vaccinations, given by our trained team.",
    defaults: { action: "book", steps: vaccineSteps },
  },
  "weight-management": {
    name: "Weight management",
    short: "Weight loss",
    funding: "private",
    icon: "scale",
    image: { src: "/images/weight-loss.jpg", alt: "Someone stepping onto a set of bathroom scales" },
    path: "/weight-loss",
    blurb: "A clinically supervised programme with treatment and regular check-ins.",
    defaults: { action: "assessment", steps: assessmentSteps },
  },
  "mens-health": {
    name: "Men's health",
    short: "Men's health",
    funding: "private",
    icon: "male",
    image: { src: "/images/consultation.jpg", alt: "A clinician talking with a male patient in a private consultation room" },
    path: "/private-services/mens-health",
    blurb: "Discreet assessments and treatment, with no awkward conversations at the counter.",
    defaults: { action: "assessment", steps: assessmentSteps },
  },
  "womens-health": {
    name: "Women's health",
    short: "Women's health",
    funding: "private",
    icon: "female",
    image: { src: "/images/consultation-clinician.jpg", alt: "A clinician taking notes during a private consultation" },
    path: "/private-services/womens-health",
    blurb: "Contraception, period delay, common infections and menopause support.",
    defaults: { action: "assessment", steps: assessmentSteps },
  },
  "sexual-health": {
    name: "Sexual health",
    short: "Sexual health",
    funding: "private",
    icon: "shield",
    image: { src: "/images/consultation-clinician.jpg", alt: "A clinician taking notes during a private consultation" },
    path: "/private-services/sexual-health",
    blurb: "Confidential testing, treatment and prevention.",
    defaults: { action: "assessment", steps: assessmentSteps },
  },
  "blood-tests": {
    name: "Blood tests",
    short: "Blood tests",
    funding: "private",
    icon: "drop",
    image: { src: "/images/healthy-lifestyle.jpg", alt: "Two friends laughing as they jog along a beach" },
    path: "/private-services/blood-tests",
    blurb: "Individual tests and packages, with results explained by a pharmacist.",
    defaults: { action: "book", steps: testSteps, actionLabel: "Book blood test" },
  },
  "health-screening": {
    name: "Health screening & checks",
    short: "Health checks",
    funding: "private",
    icon: "heart",
    image: { src: "/images/healthy-lifestyle.jpg", alt: "Two friends laughing as they jog along a beach" },
    path: "/private-services/health-screening",
    blurb: "Health MOTs, blood pressure checks and support with long-term conditions.",
    defaults: { action: "book", steps: bookSteps },
  },
  "stop-smoking": {
    name: "Stop smoking & lifestyle",
    short: "Stop smoking",
    funding: "private",
    icon: "leaf",
    image: { src: "/images/healthy-lifestyle.jpg", alt: "Two friends laughing as they jog along a beach" },
    path: "/private-services/stop-smoking",
    blurb: "Support, consultations and treatment to help you quit or cut down.",
    defaults: { action: "book", steps: bookSteps },
  },
  "other-treatments": {
    name: "Minor ailments & other treatments",
    short: "Other treatments",
    funding: "private",
    icon: "cross",
    image: { src: "/images/pharmacist-counter.jpg", alt: "A pharmacist chatting with a patient in the pharmacy" },
    path: "/private-services/other-treatments",
    blurb: "Assessment and treatment for everyday conditions, from hay fever to skin problems.",
    defaults: { action: "book", steps: bookSteps },
  },
};

/** Display order in the private services directory and menus. */
export const privateCategoryOrder = [
  "travel", "vaccinations", "weight-management", "mens-health", "womens-health", "sexual-health",
  "blood-tests", "health-screening", "stop-smoking", "other-treatments",
];
