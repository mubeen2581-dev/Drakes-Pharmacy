# Drakes Pharmacy — Frontend

React + Vite frontend for the Drakes Pharmacy website (Bootle). It runs on its own using built-in demo data, and switches to a real backend when you set `VITE_API_URL`.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

| Script            | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Dev server with hot reload           |
| `npm run build`   | Production build into `dist/`        |
| `npm run preview` | Serve the production build locally   |
| `npm run lint`    | ESLint                               |

## Environment

Copy `.env.example` to `.env.local`:

| Variable             | Purpose                                                                 |
| -------------------- | ----------------------------------------------------------------------- |
| `VITE_API_URL`       | Backend base URL, e.g. `http://localhost:4000/api` or `/api`. Empty = demo data. |
| `VITE_DEV_API_PROXY` | Dev only: proxy `/api/*` to this origin (avoids CORS while developing). |
| `VITE_BOOKING_URL`   | External booking system that every "Book" button opens.                 |

## Project structure

```
src/
  api/            client.js (fetch wrapper) + index.js (one function per endpoint)
  config/env.js   environment settings
  data/           demo content: clinic details, services, treatments, FAQs
  hooks/          useAsync, useReveal, useTilt, useDocumentTitle
  components/
    layout/       Header, Footer, Layout (page shell), Brand
    ui/           Button, Reveal, SectionHeading, PageHero, Spinner, ErrorNote, Icon
    home/         Hero, HeroScene (three.js), StatsStrip, HowItWorks, AboutSection, Faq, CtaBand
    services/     ServiceCard, ServiceGrid, TreatmentFinder
    contact/      ContactSection, ContactInfo, ContactForm, MapEmbed
  pages/          Home, Services, ServiceDetail, Treatments, About, Contact, NotFound
  styles/global.css
```

### Routes

| Path               | Page                              |
| ------------------ | --------------------------------- |
| `/`                | Home                              |
| `/services`        | All services                      |
| `/services/:slug`  | Service detail                    |
| `/treatments`      | Full treatment finder             |
| `/about`           | About                             |
| `/contact`         | Contact form, details and map     |
| `*`                | 404                               |

When deploying, configure the host to serve `index.html` for unknown paths (SPA fallback).

## Backend API contract

Components only talk to `src/api/index.js`. With `VITE_API_URL` set, it calls these endpoints. The response shapes match the demo data in `src/data/`, so the UI needs no changes.

| Method | Path               | Response / body                                                          |
| ------ | ------------------ | ------------------------------------------------------------------------ |
| GET    | `/clinic`          | Clinic object (see `data/clinic.js`). `getClinic()` is ready, but components still read `data/clinic.js` directly for now. |
| GET    | `/services`        | `Service[]` (see `data/services.js`)                                     |
| GET    | `/services/:slug`  | `Service`, or 404                                                        |
| GET    | `/treatments`      | `[{ id, slug, name, category: "clinical" \| "travel" \| "vaccination" }]`|
| POST   | `/contact`         | Body `{ name, email, type, message }` → `{ ok: true }`                   |

`Service` shape:

```js
{
  slug, category, name, icon: "cross" | "plane" | "syringe",
  short, highlights: string[], featured?: boolean, badge?: string,
  overview: string[], whoFor, whatToExpect: string[], benefits: string[],
  faqs: [{ q, a }]
}
```

Errors: return a non-2xx status with `{ "message": "..." }`. The UI shows a friendly message with the pharmacy's phone number.

## Notes

- **Opening hours** aren't published by the pharmacy yet. Add them to `data/clinic.js` as `[{ day, time }]` and the contact section shows them automatically.
- **3D hero:** three.js is loaded in its own chunk. It pauses when off-screen, respects `prefers-reduced-motion`, and falls back to a CSS orb if WebGL isn't available.
- Content (services, treatments, contact details) comes from Drakes Pharmacy's current website.
