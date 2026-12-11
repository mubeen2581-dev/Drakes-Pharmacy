// Central place for environment-driven settings.
export const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
export const BOOKING_URL =
  import.meta.env.VITE_BOOKING_URL || "https://booking.nymoclinic.co.uk/drakes-pharmacy";

/** True once a backend URL has been configured. Until then the app uses local demo data. */
export const HAS_BACKEND = Boolean(API_URL);
