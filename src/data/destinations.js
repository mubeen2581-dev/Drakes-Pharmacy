/**
 * Destination cards for the travel clinic. General guidance only: the vaccines a traveller needs depend
 * on their exact itinerary, activities and history, and are confirmed at the travel consultation.
 * `vaccines` are service slugs; any the branch doesn't offer are dropped automatically.
 */
export const destinations = [
  {
    id: "south-asia",
    name: "India, Pakistan & Bangladesh",
    text: "Popular for visiting family. Food and water-borne infections are the main risk, with malaria in some areas.",
    vaccines: ["hepatitis-a", "typhoid", "diphtheria-tetanus-polio", "rabies", "cholera"],
    malaria: "Some areas",
  },
  {
    id: "africa",
    name: "Sub-Saharan Africa",
    text: "Some countries require a yellow fever certificate for entry. Malaria is a risk in much of the region.",
    vaccines: ["yellow-fever", "hepatitis-a", "typhoid", "meningitis-acwy", "rabies"],
    malaria: "Most areas",
  },
  {
    id: "south-east-asia",
    name: "South-East Asia",
    text: "Thailand, Vietnam, Indonesia and the Philippines. Rural stays can carry a risk of Japanese encephalitis.",
    vaccines: ["hepatitis-a", "typhoid", "japanese-encephalitis", "rabies", "dengue"],
    malaria: "Some areas",
  },
  {
    id: "americas",
    name: "Central & South America",
    text: "Parts of the Amazon basin carry yellow fever and malaria risks. Dengue and chikungunya occur widely.",
    vaccines: ["yellow-fever", "hepatitis-a", "typhoid", "rabies", "chikungunya"],
    malaria: "Some areas",
  },
  {
    id: "saudi-arabia",
    name: "Saudi Arabia: Hajj & Umrah",
    text: "Meningitis ACWY vaccination and certificate are required for pilgrims.",
    vaccines: ["meningitis-acwy", "flu-vaccination", "hepatitis-a"],
    malaria: "Not for Makkah or Madinah",
    link: "/services/hajj-umrah",
  },
  {
    id: "europe",
    name: "Europe & outdoor trips",
    text: "Walking or camping in forested areas of central and eastern Europe can carry a risk of tick-borne encephalitis.",
    vaccines: ["tick-borne-encephalitis", "diphtheria-tetanus-polio"],
    malaria: "No",
  },
];
