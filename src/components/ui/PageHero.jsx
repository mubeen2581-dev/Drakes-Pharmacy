import { Link } from "react-router-dom";

/** Compact header used on inner pages. */
export default function PageHero({ kicker, title, children, crumbs = [] }) {
  return (
    <section className="page-hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="blob blob--1" />
        <div className="grid-fade" />
      </div>
      <div className="container page-hero__inner">
        {crumbs.length > 0 && (
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {crumbs.map(c => (
              <span key={c.label}>
                <span aria-hidden="true">/</span>
                {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        {kicker && <span className="kicker">{kicker}</span>}
        <h1>{title}</h1>
        {children && <p className="lead">{children}</p>}
      </div>
    </section>
  );
}
