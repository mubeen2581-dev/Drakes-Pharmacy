// The three headline services, with page content taken from Drakes Pharmacy's live service pages.
export const services = [
  {
    slug: "clinical-treatments",
    category: "clinical",
    name: "Clinical Treatments",
    icon: "cross",
    short:
      "See a qualified prescriber about a common condition, such as UTIs, sore throats, skin conditions or hay fever. Where it's suitable, we can supply your treatment in the same visit.",
    highlights: ["Private one-to-one consultation", "Same-visit treatment where suitable", "Honest referral if you need a GP"],
    overview: [
      "Our clinical treatment services let you see a qualified prescriber about a common condition without waiting for a GP appointment.",
      "You have a private consultation, and where treatment is suitable we can supply it in the same visit under a Patient Group Direction. If what you describe needs a GP, a nurse or a hospital instead, we say so plainly and help you take the next step rather than treating anyway.",
    ],
    whoFor: "Anyone with a common condition who would rather be seen quickly than wait for a GP appointment.",
    whatToExpect: [
      "A private consultation with a qualified prescriber.",
      "We check the treatment is suitable and safe for you.",
      "Where it is, we can supply it in the same visit.",
      "Where it is not, we tell you plainly and help you take the next step.",
    ],
    benefits: [
      "Seen without a GP appointment",
      "Treatment supplied in the same visit where suitable",
      "Private consultation room",
      "Honest advice when you need to be seen elsewhere",
    ],
    faqs: [
      {
        q: "Will I definitely get treatment?",
        a: "Only if it is right for you. If your symptoms need a GP, a nurse or a hospital, we will tell you and help you get there.",
      },
    ],
  },
  {
    slug: "travel-clinic",
    category: "travel",
    name: "Travel Clinic",
    icon: "plane",
    badge: "Plan ahead",
    featured: true,
    short:
      "Get the vaccinations and travel medicines you need for your destination. We'll give you a clear plan for your trip without weeks of waiting.",
    highlights: ["Personal travel risk assessment", "Malaria prevention & travel vaccines", "Follow-up doses booked before you go"],
    overview: [
      "Travelling soon? Our travel clinic gets you the vaccinations and travel medicines you need for where you are going, without waiting weeks for an appointment.",
      "We go through your destinations, how long you are away, what you plan to do while you are there and the vaccinations you have already had. You then get a clear plan for the trip, and anything that can be given on the day usually is. Where a course needs more than one visit, we book the follow-ups with you before you leave.",
    ],
    whoFor:
      "Anyone travelling abroad who needs vaccinations or travel medicines: holidaymakers, business travellers, and people visiting friends and family overseas.",
    whatToExpect: [
      "We go through your destinations, dates and what you plan to do while you are away.",
      "We check which vaccinations you have already had and what you still need.",
      "Anything that can be given on the day usually is.",
      "Where a course needs more than one visit, we book the follow-ups before you leave.",
    ],
    benefits: [
      "Appointments without waiting weeks",
      "Advice matched to your exact trip",
      "Vaccines and travel medicines in one visit",
      "Follow-up doses booked before you travel",
    ],
    faqs: [
      {
        q: "How far in advance should I come in?",
        a: "As early as you can. Some vaccinations need time to take effect, and a few are given as a course over several weeks.",
      },
      { q: "What should I bring?", a: "Your travel dates and destinations, and a record of any vaccinations you have already had." },
    ],
  },
  {
    slug: "vaccination-clinic",
    category: "vaccination",
    name: "Vaccination Clinic",
    icon: "syringe",
    short:
      "Routine and seasonal vaccinations for adults, including flu, COVID-19, shingles and RSV, at times that fit around work and family.",
    highlights: ["Quick suitability check first", "The jab itself takes minutes", "Aftercare advice before you leave"],
    overview: [
      "Our vaccination clinic covers the routine and seasonal vaccinations adults ask us for, at times that fit around work and family.",
      "Every appointment starts with a short check that the vaccination is right for you: your medical history, any allergies, any medicines you take and what you have had before. The vaccination itself takes a few minutes, and we explain what to expect afterwards before you leave.",
    ],
    whoFor: "Adults who want a routine or seasonal vaccination without waiting for a GP appointment.",
    whatToExpect: [
      "A short check that the vaccination is suitable for you.",
      "We go through your history, allergies and any medicines you take.",
      "The vaccination itself takes a few minutes.",
      "We explain what to expect afterwards before you leave.",
    ],
    benefits: [
      "Appointments that fit around work and family",
      "Given by a qualified healthcare professional",
      "No GP referral needed",
      "Clear aftercare advice every time",
    ],
    faqs: [
      {
        q: "Do I need an appointment?",
        a: "Booking online is best, so we can be sure the vaccine you need is in stock for your visit.",
      },
    ],
  },
];
