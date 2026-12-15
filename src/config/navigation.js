/**
 * Main navigation, built from the catalogue so menus only list services this branch offers.
 * Main: Home | NHS Services | Private Services | Travel Clinic | Weight Loss | Prescriptions | About & Contact
 */
import { getService, otherNhs, pharmacyFirst, privateCategories } from "../data/catalogue";

const travel = [
  { to: "/travel-clinic", label: "Travel clinic overview" },
  { to: "/travel-clinic#destinations", label: "Destination advice" },
  { to: "/travel-clinic#vaccinations", label: "Travel vaccinations" },
  getService("malaria-prevention") && { to: "/services/malaria-prevention", label: "Malaria prevention" },
  getService("hajj-umrah") && { to: "/services/hajj-umrah", label: "Hajj & Umrah" },
  getService("travel-consultation") && { to: "/services/travel-consultation", label: "Pre-travel assessment" },
].filter(Boolean);

export const mainNav = [
  { to: "/", label: "Home", end: true },
  {
    to: "/nhs-services",
    label: "NHS Services",
    groups: [
      {
        title: "NHS Pharmacy First",
        links: [
          { to: "/nhs-services#pharmacy-first", label: "About Pharmacy First" },
          ...pharmacyFirst.map(s => ({ to: s.path, label: s.name })),
        ],
      },
      otherNhs.length && { title: "Other NHS services", links: otherNhs.map(s => ({ to: s.path, label: s.name })) },
    ].filter(Boolean),
  },
  {
    to: "/private-services",
    label: "Private Services",
    groups: [
      {
        title: "Browse by category",
        links: [
          { to: "/private-services", label: "All private services" },
          ...privateCategories.map(c => ({ to: c.path, label: c.name })),
        ],
      },
    ],
  },
  { to: "/travel-clinic", label: "Travel Clinic", groups: [{ title: "Travel clinic", links: travel }] },
  getService("weight-loss") && { to: "/weight-loss", label: "Weight Loss" },
  {
    to: "/prescriptions",
    label: "Prescriptions",
    groups: [
      {
        title: "Prescriptions",
        links: [
          { to: "/prescriptions/nominate", label: "Nominate us" },
          { to: "/prescriptions/repeat", label: "Repeat prescriptions" },
          { to: "/prescriptions", label: "Collection & delivery" },
        ],
      },
    ],
  },
  { to: "/about-contact", label: "About & Contact" },
].filter(Boolean);
