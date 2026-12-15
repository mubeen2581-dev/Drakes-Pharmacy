import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { inCategory, privateCategories, privateServices, searchServices } from "../data/catalogue";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { Icon } from "../components/ui/Icon";
import { PageHeader } from "../components/ui/Bits";
import ServiceCard from "../components/services/ServiceCard";

/** Searchable directory of every private service this branch offers, grouped by category. */
export default function PrivateServices() {
  useDocumentTitle("Private services");
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const cat = params.get("category") || "";

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const results = useMemo(() => {
    const base = cat ? inCategory(cat) : privateServices;
    return searchServices(q, base);
  }, [q, cat]);

  const filtering = q || cat;
  const groups = privateCategories
    .map(c => ({ ...c, items: results.filter(s => s.category === c.id) }))
    .filter(g => g.items.length);

  return (
    <>
      <PageHeader crumbs={[{ label: "Private Services" }]} kicker="Private services" title="Find a treatment, test or vaccination">
        <p className="page-header__lead">
          {privateServices.length} private services, each starting with a consultation with our pharmacist or prescriber.
          Search, or browse by category.
        </p>
      </PageHeader>

      <div className="container directory">
        <div className="directory__tools">
          <div className="search search--compact">
            <label htmlFor="dir-q" className="sr-only">Search private services</label>
            <Icon name="search" />
            <input
              id="dir-q"
              type="search"
              value={q}
              onChange={e => update("q", e.target.value)}
              placeholder="Try 'hay fever', 'cholesterol' or 'Hajj'"
              autoComplete="off"
            />
          </div>
          <div className="chips" role="group" aria-label="Filter by category">
            <button className={`chip ${!cat ? "is-on" : ""}`} aria-pressed={!cat} onClick={() => update("category", "")}>
              All
            </button>
            {privateCategories.map(c => (
              <button key={c.id} className={`chip ${cat === c.id ? "is-on" : ""}`} aria-pressed={cat === c.id} onClick={() => update("category", c.id)}>
                {c.short}
              </button>
            ))}
          </div>
        </div>

        <p className="directory__count" role="status">
          {filtering ? `${results.length} ${results.length === 1 ? "service" : "services"} found` : ""}
        </p>

        {groups.length ? (
          groups.map(g => (
            <section key={g.id} className="directory__group" aria-labelledby={`g-${g.id}`}>
              <div className="directory__group-head">
                <Icon name={g.icon} />
                <div>
                  <h2 id={`g-${g.id}`}>{g.name}</h2>
                  <p>{g.blurb}</p>
                </div>
                <Link to={g.path} className="directory__more">
                  View category <Icon name="arrow" />
                </Link>
              </div>
              <div className="grid grid--2">
                {g.items.map(s => <ServiceCard key={s.slug} service={s} layout="row" />)}
              </div>
            </section>
          ))
        ) : (
          <div className="empty">
            <h2>No matching services</h2>
            <p>Try a different word, or call us. We may still be able to help.</p>
          </div>
        )}
      </div>
    </>
  );
}
