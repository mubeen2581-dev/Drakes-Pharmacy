import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icon";

export function SectionHeading({ kicker, title, children, align, id, action }) {
  return (
    <div className={`section-head ${align === "center" ? "section-head--center" : ""}`}>
      <div>
        {kicker && <p className="kicker">{kicker}</p>}
        <h2 id={id}>{title}</h2>
        {children && <p className="section-head__text">{children}</p>}
      </div>
      {action}
    </div>
  );
}

export function Crumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link to="/">Home</Link></li>
        {items.map(c => (
          <li key={c.label}>
            {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Inner-page header. */
export function PageHeader({ crumbs, kicker, title, children, aside, tone }) {
  return (
    <header className={`page-header ${tone ? `page-header--${tone}` : ""}`}>
      <div className="container page-header__inner">
        <div className="page-header__copy">
          {crumbs && <Crumbs items={crumbs} />}
          {kicker && <p className="kicker">{kicker}</p>}
          <h1>{title}</h1>
          {children}
        </div>
        {aside && <div className="page-header__aside">{aside}</div>}
      </div>
    </header>
  );
}

export function FundingBadge({ funding }) {
  return funding === "nhs" ? (
    <span className="badge badge--nhs">Free on the NHS</span>
  ) : (
    <span className="badge badge--private">Private service</span>
  );
}

export function Price({ value, fallback = "Price on request" }) {
  return <span className={`price ${value ? "" : "price--none"}`}>{value ? `From ${value}` : fallback}</span>;
}

/** Accordion: native buttons, one open at a time. */
export function FaqList({ items }) {
  const [open, setOpen] = useState(-1);
  const base = useId();
  return (
    <div className="faq">
      {items.map((f, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        return (
          <div key={f.q} className={`faq__item ${isOpen ? "is-open" : ""}`}>
            <h3>
              <button className="faq__q" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? -1 : i)}>
                {f.q}
                <Icon name="chevronDown" />
              </button>
            </h3>
            <div className="faq__a" id={id} hidden={!isOpen}>
              <p>{f.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CheckList({ items, className = "" }) {
  return (
    <ul className={`checklist ${className}`}>
      {items.map(t => (
        <li key={t}><Icon name="check" />{t}</li>
      ))}
    </ul>
  );
}

export function Steps({ items }) {
  return (
    <ol className="steps">
      {items.map((s, i) => (
        <li key={s}>
          <span className="steps__n" aria-hidden="true">{i + 1}</span>
          <p>{s}</p>
        </li>
      ))}
    </ol>
  );
}
