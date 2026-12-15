/**
 * The five shared design templates.
 *
 * Every template has access to the full service range and the same pages. A template only decides:
 *  - the homepage section order,
 *  - which layout each homepage section uses,
 *  - its visual tokens (colours, fonts, corner radius), defined in styles/global.css under [data-template="..."].
 *
 * A pharmacy picks a template in its config and can override `sections` or `layouts` there.
 */
export const templates = {
  "local-welcoming": {
    label: "Local & Welcoming",
    emphasis: "Pharmacy team, prescriptions and NHS services",
    sections: [
      "hero", "quickActions", "pharmacyFirst", "popularServices", "privateRange",
      "healthChecks", "seasonal", "prescriptions", "team", "reviews", "visit",
    ],
    layouts: {
      hero: "split",
      popularServices: "photo",
      pharmacyFirst: "cards",
      prescriptions: "cards",
      team: "team",
    },
  },
  "modern-clinical": {
    label: "Modern Clinical",
    emphasis: "Consultations, testing and private services",
    sections: [
      "hero", "quickActions", "popularServices", "healthChecks", "pharmacyFirst",
      "privateRange", "prescriptions", "team", "reviews", "visit",
    ],
    layouts: { hero: "search", popularServices: "icon", pharmacyFirst: "list", prescriptions: "banner", team: "benefits" },
  },
  "services-first": {
    label: "Services First",
    emphasis: "Broad range of bookable services",
    sections: [
      "hero", "popularServices", "privateRange", "quickActions", "pharmacyFirst",
      "healthChecks", "seasonal", "prescriptions", "reviews", "visit",
    ],
    layouts: { hero: "search", popularServices: "icon", pharmacyFirst: "list", prescriptions: "banner", team: "benefits" },
  },
  "health-wellbeing": {
    label: "Health & Wellbeing",
    emphasis: "Weight management, screening and ongoing support",
    sections: [
      "hero", "popularServices", "healthChecks", "seasonal", "quickActions",
      "pharmacyFirst", "prescriptions", "team", "reviews", "visit",
    ],
    layouts: { hero: "full", popularServices: "photo", pharmacyFirst: "list", prescriptions: "cards", team: "team" },
  },
  "travel-vaccination": {
    label: "Travel & Vaccination",
    emphasis: "Travel clinic, vaccinations and Hajj/Umrah",
    sections: [
      "hero", "seasonal", "popularServices", "quickActions", "pharmacyFirst",
      "privateRange", "prescriptions", "team", "reviews", "visit",
    ],
    layouts: { hero: "full", popularServices: "photo", pharmacyFirst: "list", prescriptions: "banner", team: "benefits" },
  },
};
