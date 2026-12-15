import { pharmacy } from "../config/pharmacy";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { Icon } from "../components/ui/Icon";
import { PageHeader } from "../components/ui/Bits";
import Visit from "../components/branch/Visit";
import { ContactForm } from "../components/forms/Forms";

export default function AboutContact() {
  useDocumentTitle("About & contact");
  const { team, registration: reg, prescriptions } = pharmacy;
  const regRows = [
    reg.gphcPremises && ["GPhC premises registration", reg.gphcPremises],
    reg.superintendent && ["Superintendent pharmacist", reg.superintendent],
    reg.companyNumber && ["Company number", reg.companyNumber],
  ].filter(Boolean);

  return (
    <>
      <PageHeader crumbs={[{ label: "About & Contact" }]} kicker="About us" title={team.title}
        aside={<img className="page-header__img" src="/images/pharmacist-counter.jpg" alt="A pharmacist chatting with a patient in the pharmacy" />}
      >
        <p className="page-header__lead">{team.intro[0]}</p>
      </PageHeader>

      <section className="section section--tight">
        <div className="container team">
          <img className="team__photo" src={team.photo.src} alt={team.photo.alt} />
          <div className="team__copy">
            <h2>Our pharmacy</h2>
            {team.intro.slice(1).map(p => <p key={p.slice(0, 20)}>{p}</p>)}
            <ul className="reasons">
              {team.reasons.map(r => (
                <li key={r.title}><Icon name={r.icon} /><strong>{r.title}</strong><span>{r.text}</span></li>
              ))}
            </ul>
            {prescriptions.deliveryArea && (
              <p><strong>Delivery area:</strong> {prescriptions.deliveryArea}</p>
            )}
          </div>
        </div>
      </section>

      <Visit title="Opening hours & how to find us" />

      <section className="section section--tint" id="message">
        <div className="container contact-grid">
          <div>
            <p className="kicker">Contact</p>
            <h2>Get in touch</h2>
            <p>
              Call <a href={pharmacy.phoneHref}>{pharmacy.phone}</a>, email{" "}
              <a href={`mailto:${pharmacy.email}`}>{pharmacy.email}</a>, or send us a message and we'll reply as soon as
              we can.
            </p>
            {regRows.length > 0 && (
              <dl className="reg">
                {regRows.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            )}
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
