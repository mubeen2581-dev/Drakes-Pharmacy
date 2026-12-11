import { Link } from "react-router-dom";
import Brand from "./Brand";
import { clinic } from "../../data/clinic";
import { services } from "../../data/services";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Brand light />
          <p>Local pharmacy care in Bootle: clinical treatments, travel health and vaccinations.</p>
        </div>
        <div>
          <h4>Services</h4>
          {services.map(s => (
            <Link key={s.slug} to={`/services/${s.slug}`}>{s.name}</Link>
          ))}
        </div>
        <div>
          <h4>Quick links</h4>
          <Link to="/treatments">Treatment finder</Link>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Get in touch</h4>
          <a href={clinic.phoneHref}>{clinic.phone}</a>
          <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
          <span>
            {clinic.address.line1}, {clinic.address.city}, {clinic.address.postcode}
          </span>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Drakes Pharmacy. All rights reserved.</span>
        <button className="link-btn" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
