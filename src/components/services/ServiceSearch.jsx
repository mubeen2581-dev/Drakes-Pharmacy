import { useId, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Icon } from "../ui/Icon";
import { searchServices } from "../../data/catalogue";

/** Search box with instant suggestions. Enter opens the full directory with the query. */
export default function ServiceSearch({ placeholder = "Search treatments, tests and vaccinations", compact }) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const id = useId();
  const results = useMemo(() => (q.trim().length > 1 ? searchServices(q).slice(0, 6) : []), [q]);

  const submit = e => {
    e.preventDefault();
    navigate(`/private-services?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <form className={`search ${compact ? "search--compact" : ""}`} role="search" onSubmit={submit}>
      <label htmlFor={id} className="sr-only">Search services</label>
      <Icon name="search" />
      <input
        id={id}
        type="search"
        value={q}
        onChange={e => setQ(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
      />
      <button type="submit" className="btn btn--primary btn--sm">Search</button>
      {results.length > 0 && (
        <ul className="search__results">
          {results.map(s => (
            <li key={s.slug}>
              <Link to={s.path}>
                <Icon name={s.icon} />
                <span><strong>{s.name}</strong><small>{s.categoryName}</small></span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}
