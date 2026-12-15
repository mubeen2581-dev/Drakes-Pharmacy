/**
 * The service catalogue for the active pharmacy: the shared library filtered to the services this
 * branch has enabled, merged with category defaults and the branch's prices.
 * Components read services only through this module.
 */
import { pharmacy } from "../config/pharmacy";
import { categories, privateCategoryOrder } from "./library/categories";
import { services as library } from "./library/services";

const NHS_COUNTRIES = { "pharmacy-first": ["england"] };

const enabled = new Set(pharmacy.services.enabled);
const prices = pharmacy.services.prices || {};

function build(raw) {
  const cat = categories[raw.category];
  return {
    ...cat.defaults,
    icon: cat.icon,
    image: cat.image,
    ...raw,
    funding: cat.funding,
    categoryName: cat.name,
    categoryPath: cat.path,
    price: prices[raw.slug] ?? null,
    path: raw.page || `/services/${raw.slug}`,
  };
}

export const allServices = library
  .filter(s => enabled.has(s.slug))
  .filter(s => !NHS_COUNTRIES[s.category] || NHS_COUNTRIES[s.category].includes(pharmacy.country))
  .map(build);

const bySlug = new Map(allServices.map(s => [s.slug, s]));

export const getService = slug => bySlug.get(slug) ?? null;

/** Services for a list of slugs, skipping any this branch doesn't offer. */
export const pick = slugs => (slugs || []).map(getService).filter(Boolean);

export const inCategory = id => allServices.filter(s => s.category === id);

export const pharmacyFirst = inCategory("pharmacy-first");
export const otherNhs = inCategory("nhs-services");
export const privateServices = allServices.filter(s => s.funding === "private");
export const travelVaccines = allServices.filter(s => s.category === "vaccinations" && s.travel);

/** Private categories this branch has at least one service in, in display order. */
export const privateCategories = privateCategoryOrder
  .map(id => ({ id, ...categories[id], count: inCategory(id).length }))
  .filter(c => c.count > 0);

export const getCategory = id => (categories[id] && inCategory(id).length ? { id, ...categories[id] } : null);

export function related(service, limit = 3) {
  const fromList = pick(service.related).filter(s => s.slug !== service.slug);
  const fill = inCategory(service.category).filter(s => s.slug !== service.slug && !fromList.includes(s));
  return [...fromList, ...fill].slice(0, limit);
}

const norm = s => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9 ]/g, " ");

/** Simple ranked text search across name, summary and category. */
export function searchServices(query, list = allServices) {
  const terms = norm(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return list;
  return list
    .map(s => {
      const name = norm(s.name);
      const hay = `${name} ${norm(s.summary)} ${norm(s.categoryName)}`;
      if (!terms.every(t => hay.includes(t))) return null;
      const score = terms.reduce((n, t) => n + (name.includes(t) ? 2 : 1), 0);
      return { s, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .map(r => r.s);
}
