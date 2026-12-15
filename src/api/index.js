/**
 * API layer for the patient forms. Until VITE_API_URL is set, submissions resolve locally (demo mode)
 * so the site works without a backend. See README for the request bodies.
 */
import { HAS_BACKEND } from "../config/env";
import { pharmacy } from "../config/pharmacy";
import { request } from "./client";

const demo = (value, ms = 600) => new Promise(r => setTimeout(() => r(value), ms));
const post = (path, payload, opts) =>
  HAS_BACKEND
    ? request(path, { ...opts, method: "POST", body: { pharmacyId: pharmacy.id, ...payload } })
    : demo({ ok: true });

/** POST /contact  { name, email, phone, topic, message } */
export const sendContactMessage = (payload, opts) => post("/contact", payload, opts);

/** POST /prescriptions/nominations  { name, dob, postcode, phone, email, gpPractice, consent } */
export const sendNominationRequest = (payload, opts) => post("/prescriptions/nominations", payload, opts);

/** POST /prescriptions/repeats  { name, dob, phone, email, gpPractice, items, fulfilment, notes } */
export const sendRepeatRequest = (payload, opts) => post("/prescriptions/repeats", payload, opts);
