/**
 * Connects each patient action to the right NYMO workflow.
 *  - book        → NYMO Clinic booking
 *  - assessment  → NYMO Clinic online assessment / consultation form
 *  - walk-in     → no booking needed (NHS Pharmacy First, urgent supply): call or visit
 *  - contact     → ask the pharmacy
 * Per-service deep links come from pharmacy.services.links; otherwise the branch-wide link is used.
 */
import { ASSESSMENT_URL, BOOKING_URL, PORTAL_URL } from "./env";
import { pharmacy } from "./pharmacy";

export const portalUrl = PORTAL_URL;
export const bookingUrl = BOOKING_URL;

const link = (service, fallback) => pharmacy.services.links?.[service?.slug] || fallback;

/** Primary and secondary actions for a service page or card. */
export function actionsFor(service) {
  const call = { label: `Call ${pharmacy.phone}`, href: pharmacy.phoneHref };
  switch (service.action) {
    case "assessment":
      return [
        { label: service.actionLabel || "Start assessment", href: link(service, ASSESSMENT_URL) },
        { label: "Book consultation", href: link(service, BOOKING_URL) },
      ];
    case "walk-in":
      return [
        { label: "Call to check availability", href: pharmacy.phoneHref },
        { label: "Contact the pharmacy", to: "/about-contact#visit" },
      ];
    case "contact":
      return [{ label: "Contact the pharmacy", to: "/about-contact#message" }, call];
    default:
      return [{ label: service.actionLabel || "Book appointment", href: link(service, BOOKING_URL) }, call];
  }
}
