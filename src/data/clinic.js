export const clinic = {
  name: "Drakes Pharmacy",
  tagline: "Local pharmacy care in Bootle",
  phone: "0151 944 1007",
  phoneHref: "tel:01519441007",
  email: "admin@drakespharmacy.com",
  address: {
    line1: "1A Aintree Road",
    city: "Bootle",
    county: "Merseyside",
    postcode: "L20 9DL",
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=1A+Aintree+Road+Bootle+L20+9DL",
  mapEmbedUrl: "https://maps.google.com/maps?q=1A%20Aintree%20Road%2C%20Bootle%20L20%209DL&z=16&output=embed",
  // Not published by the pharmacy yet. Fill in (or serve from the backend) when known.
  openingHours: [],
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/treatments", label: "Treatments" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];
