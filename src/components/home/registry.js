/** Homepage section keys (used in config/templates.js and pharmacy.home.sections) → components. */
import {
  Hero, QuickActions, PharmacyFirstSection, PopularServices, PrivateRange, HealthChecks,
  Seasonal, PrescriptionsSection, Team, Reviews, VisitSection,
} from "./sections";

export const sectionRegistry = {
  hero: Hero,
  quickActions: QuickActions,
  pharmacyFirst: PharmacyFirstSection,
  popularServices: PopularServices,
  privateRange: PrivateRange,
  healthChecks: HealthChecks,
  seasonal: Seasonal,
  prescriptions: PrescriptionsSection,
  team: Team,
  reviews: Reviews,
  visit: VisitSection,
};
