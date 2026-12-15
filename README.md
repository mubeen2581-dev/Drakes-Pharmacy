# Drakes Pharmacy: community pharmacy website

React + Vite site for Drakes Pharmacy (Bootle), built on the NYMO community-pharmacy framework: one codebase with reusable
sections, a central service library and a separate configuration per pharmacy.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run lint
```

## How it's organised

| Layer | File(s) | What changes per pharmacy |
| --- | --- | --- |
| **Pharmacy config** | `src/config/pharmacy.js` | Everything: template, branding, branch details, enabled services, prices, highlight-bar messages, homepage content and order, team, reviews, prescription arrangements |
| Templates | `src/config/templates.js` + `[data-template]` tokens in `src/styles/global.css` | Pick one of five: `local-welcoming` (Drakes), `modern-clinical`, `services-first`, `health-wellbeing`, `travel-vaccination` |
| Service library | `src/data/library/` | Shared: patient-facing content for NHS Pharmacy First, other NHS services and ~110 private services |
| Catalogue | `src/data/catalogue.js` | Shared: the library filtered to the services the branch has enabled, plus its prices |
| NYMO integration | `src/config/integrations.js`, `src/config/env.js` | Booking, assessment and portal links (env vars) and optional per-service deep links (`services.links`) |
| Homepage sections | `src/components/home/sections.jsx`, `registry.js` | Shared sections, each with 2–3 layouts chosen by the template |

To launch another pharmacy: copy `src/config/pharmacy.js`, change the values, choose a template, and set the env vars.

### Homepage sections and layouts

`hero` (split | full | search), `quickActions`, `pharmacyFirst` (cards | list), `popularServices` (photo | icon),
`privateRange`, `healthChecks`, `seasonal`, `prescriptions` (cards | banner), `team` (team | benefits), `reviews`, `visit`.
Override order with `home.sections` and layouts with `home.layouts` in the pharmacy config.

## Routes

| Path | Page |
| --- | --- |
| `/` | Homepage (template-driven) |
| `/nhs-services` | NHS services, with the Pharmacy First section (`#pharmacy-first`) |
| `/services/:slug` | Standard service page, used by every service (NHS conditions, vaccines, tests, treatments) |
| `/private-services` | Searchable directory (`?q=`, `?category=`) |
| `/private-services/:category` | Category landing: men's health, women's health, blood tests, vaccinations… |
| `/travel-clinic` | Travel clinic: journey, destinations, vaccinations, malaria, Hajj & Umrah |
| `/weight-loss` | Weight management programme |
| `/prescriptions`, `/prescriptions/nominate`, `/prescriptions/repeat` | Prescription routes with request forms |
| `/patient-portal` | What the NYMO patient portal offers, with login |
| `/about-contact` | Team, opening hours, map, accessibility, contact form, registration details |

## Environment (`.env.local`)

| Variable | Purpose |
| --- | --- |
| `VITE_BOOKING_URL` | NYMO Clinic booking for the branch |
| `VITE_ASSESSMENT_URL` | NYMO Clinic online assessments (defaults to booking) |
| `VITE_PORTAL_URL` | NYMO patient portal login (defaults to booking) |
| `VITE_API_URL` | Backend for form submissions. Empty = demo mode (forms succeed locally) |
| `VITE_DEV_API_PROXY` | Dev only: proxy `/api/*` to a local backend |

### Form endpoints (POST, JSON; every body includes `pharmacyId`)

- `/contact`: `{ name, email, phone, topic, message }`
- `/prescriptions/nominations`: `{ name, dob, postcode, phone, email, gpPractice, consent }`
- `/prescriptions/repeats`: `{ name, dob, phone, email, gpPractice, items, fulfilment, notes }`

## Content rules

- Only enabled services appear anywhere (menus, search, cards, related links).
- Patient-friendly names only; PGD terminology stays in NYMO Clinic / Smart PGD.
- Prescription-only medicines are not named (UK advertising rules).
- Reviews must be genuine; with none configured, a "leave a review" prompt is shown instead.
