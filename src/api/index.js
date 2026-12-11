/**
 * API layer. Components only call these functions.
 * Until VITE_API_URL is set, they resolve with the local demo data, so the UI works without a backend.
 * When the backend is ready, implement the endpoints below (see README) and set VITE_API_URL.
 */
import { HAS_BACKEND } from "../config/env";
import { request } from "./client";
import { clinic } from "../data/clinic";
import { services } from "../data/services";
import { treatments } from "../data/treatments";

const demo = (value, ms = 150) => new Promise(r => setTimeout(() => r(value), ms));

/** GET /clinic */
export const getClinic = opts => (HAS_BACKEND ? request("/clinic", opts) : demo(clinic, 0));

/** GET /services */
export const getServices = opts => (HAS_BACKEND ? request("/services", opts) : demo(services));

/** GET /services/:slug */
export const getService = (slug, opts) =>
  HAS_BACKEND
    ? request(`/services/${encodeURIComponent(slug)}`, opts)
    : demo(services.find(s => s.slug === slug) ?? null);

/** GET /treatments */
export const getTreatments = opts => (HAS_BACKEND ? request("/treatments", opts) : demo(treatments));

/** POST /contact  { name, email, type, message } */
export const sendContactMessage = (payload, opts) =>
  HAS_BACKEND ? request("/contact", { ...opts, method: "POST", body: payload }) : demo({ ok: true }, 700);

