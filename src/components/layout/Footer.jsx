import { Link } from "react-router-dom";
import { Brand } from "./Header";
import { Icon } from "../ui/Icon";
import Button from "../ui/Button";
import { pharmacy } from "../../config/pharmacy";
import { portalUrl } from "../../config/integrations";
import { pharmacyFirst, privateCategories } from "../../data/catalogue";

/** Prescription actions, kept one click away on every page. */
export function PrescriptionStrip() {
  return (
    <section className="rx-strip" aria-labelledby="rx-strip-title">
      <div className="container rx-strip__inner">
        <div className="rx-strip__copy">
          <Icon name="rx" />
          <h2 id="rx-strip-title">Get your NHS prescriptions from {pharmacy.name}</h2>
        </div>
        <div className="rx-strip__actions">
          <Button to="/prescriptions/nominate" variant="light">Nominate us</Button>
          <Button to="/prescriptions/repeat" variant="outline-light">Repeat prescriptions</Button>
        </div>
      </div>
    </section>
  );
}

export default function Footer() {
  const { address, registration: reg } = pharmacy;
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Brand light />
          <p>
            {address.line1}, {address.city}
            <br />
            {address.county} {address.postcode}
          </p>
          <p>
            <a href={pharmacy.phoneHref}>{pharmacy.phone}</a>
            <br />
            <a href={`mailto:${pharmacy.email}`}>{pharmacy.email}</a>
          </p>
        </div>
        <div>
          <h2>NHS services</h2>
          <ul>
            <li><Link to="/nhs-services">All NHS services</Link></li>
            {pharmacyFirst.length > 0 && <li><Link to="/nhs-services#pharmacy-first">Pharmacy First</Link></li>}
            <li><Link to="/prescriptions/nominate">Nominate us</Link></li>
            <li><Link to="/prescriptions/repeat">Repeat prescriptions</Link></li>
          </ul>
        </div>
        <div>
          <h2>Private services</h2>
          <ul>
            {privateCategories.map(c => (
              <li key={c.id}><Link to={c.path}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Your pharmacy</h2>
          <ul>
            <li><Link to="/about-contact">About us</Link></li>
            <li><Link to="/about-contact#visit">Opening hours &amp; directions</Link></li>
            <li><Link to="/about-contact#message">Contact us</Link></li>
            <li><Link to="/patient-portal">Patient portal</Link></li>
            <li><a href={portalUrl} target="_blank" rel="noopener noreferrer">Patient login</a></li>
          </ul>
        </div>
      </div>
      <div className="container site-footer__legal">
        <p>
          © {new Date().getFullYear()} {pharmacy.name}.
          {reg.gphcPremises && <> GPhC premises registration {reg.gphcPremises}.</>}
          {reg.superintendent && <> Superintendent pharmacist: {reg.superintendent}.</>}
          {reg.companyNumber && <> Company number {reg.companyNumber}.</>}
        </p>
        <p>In an emergency call 999. For urgent medical advice, call NHS 111.</p>
      </div>
    </footer>
  );
}
