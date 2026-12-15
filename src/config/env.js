// Central place for environment-driven settings.
export const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

/** NYMO Clinic booking for this branch. Every "Book appointment" falls back to this. */
export const BOOKING_URL =
  import.meta.env.VITE_BOOKING_URL || "https://booking.nymoclinic.co.uk/drakes-pharmacy";

/** NYMO Clinic online assessments. Falls back to booking until a separate link is configured. */
export const ASSESSMENT_URL = import.meta.env.VITE_ASSESSMENT_URL || BOOKING_URL;

/** NYMO Clinic patient portal (appointments, forms, documents, payments). */
export const PORTAL_URL = import.meta.env.VITE_PORTAL_URL || BOOKING_URL;

/** True once a backend URL has been configured. Until then forms resolve locally (demo mode). */
export const HAS_BACKEND = Boolean(API_URL);
