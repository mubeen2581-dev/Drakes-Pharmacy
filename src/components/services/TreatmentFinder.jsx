import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { getTreatments } from "../../api";
import { useAsync } from "../../hooks/useAsync";
import { treatmentCategories } from "../../data/treatments";
import { clinic } from "../../data/clinic";
import { BOOKING_URL } from "../../config/env";
import { SearchIcon } from "../ui/Icon";
import Spinner from "../ui/Spinner";
import ErrorNote from "../ui/ErrorNote";

const LIMIT = 12;

export default function TreatmentFinder({ initialCategory = "clinical", collapsed = true }) {
  const { data: treatments, loading, error } = useAsync(getTreatments);
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(!collapsed);
  const tabRefs = useRef({});
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

  // slide the active-tab pill
  useLayoutEffect(() => {
    const place = () => {
      const el = tabRefs.current[category];
      if (el) setPill(p => ({ left: el.offsetLeft, width: el.offsetWidth, ready: p.width > 0 }));
    };
    place();
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [category]);

  const results = useMemo(() => {
    if (!treatments) return [];
    const q = query.trim().toLowerCase();
    // searching looks across every category
    return q ? treatments.filter(t => t.name.toLowerCase().includes(q)) : treatments.filter(t => t.category === category);
  }, [treatments, category, query]);

  const visible = query || showAll ? results : results.slice(0, LIMIT);

  const selectCategory = id => {
    setCategory(id);
    setQuery("");
    setShowAll(!collapsed);
  };

  return (
    <div className="finder">
      <div className="finder__bar">
        <div className="tabs" role="tablist" aria-label="Treatment categories">
          {treatmentCategories.map(c => (
            <button
              key={c.id}
              ref={el => (tabRefs.current[c.id] = el)}
              role="tab"
              aria-selected={category === c.id && !query}
              className={`tab ${category === c.id ? "is-active" : ""}`}
              onClick={() => selectCategory(c.id)}
            >
              {c.label}
            </button>
          ))}
          <span
            className="tabs__pill"
            style={{ left: pill.left, width: pill.width, transition: pill.ready ? undefined : "none" }}
            aria-hidden="true"
          />
        </div>
        <label className="search">
          <SearchIcon />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search e.g. UTI, malaria, shingles…"
            aria-label="Search treatments"
          />
        </label>
      </div>

      {loading && <Spinner label="Loading treatments" />}
      {error && <ErrorNote>We couldn't load the treatment list.</ErrorNote>}

      {treatments && (
        <>
          <div className="chips" aria-live="polite">
            {visible.map((t, i) => (
              <a
                key={t.id}
                className="chip"
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{ animationDelay: `${Math.min(i, 20) * 18}ms` }}
              >
                <span>{t.name}</span>
                <span className="chip__go">Book →</span>
              </a>
            ))}
          </div>
          {visible.length < results.length && (
            <button className="btn btn--ghost finder__more" onClick={() => setShowAll(true)}>
              Show all {results.length} treatments
            </button>
          )}
          {results.length === 0 && (
            <p className="finder__empty">
              No match found. Call us on <a href={clinic.phoneHref}>{clinic.phone}</a> and we'll help.
            </p>
          )}
        </>
      )}
    </div>
  );
}
