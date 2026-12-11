import { Link } from "react-router-dom";
import { Icon } from "../ui/Icon";
import { useTilt } from "../../hooks/useTilt";
import { useReveal } from "../../hooks/useReveal";

export default function ServiceCard({ service, delay = 0 }) {
  const tiltRef = useTilt();
  const revealRef = useReveal();
  const { slug, name, icon, short, highlights, featured, badge } = service;

  return (
    <div ref={revealRef} className="reveal" style={{ transitionDelay: `${delay}ms` }}>
      <article ref={tiltRef} className={`card ${featured ? "card--featured" : ""}`}>
        {badge && <span className="badge">{badge}</span>}
        <div className={`card__icon ${featured ? "card__icon--white" : "card__icon--green"}`}>
          <Icon name={icon} />
        </div>
        <h3>{name}</h3>
        <p>{short}</p>
        <ul className="card__list">
          {highlights.map(h => <li key={h}>{h}</li>)}
        </ul>
        <Link to={`/services/${slug}`} className="card__link">
          Learn more <span aria-hidden="true">→</span>
        </Link>
      </article>
    </div>
  );
}
