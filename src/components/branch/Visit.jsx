import { Icon } from "../ui/Icon";
import Button from "../ui/Button";
import { pharmacy } from "../../config/pharmacy";

export function OpeningHours() {
  const hours = pharmacy.openingHours;
  if (!hours.length) {
    return <p>Please call us on <a href={pharmacy.phoneHref}>{pharmacy.phone}</a> for today's opening hours.</p>;
  }
  const today = new Date().toLocaleDateString("en-GB", { weekday: "long" });
  return (
    <dl className="hours">
      {hours.map(h => (
        <div key={h.day} className={h.day === today ? "is-today" : undefined}>
          <dt>{h.day}{h.day === today && <span className="sr-only"> (today)</span>}</dt>
          <dd>{h.time}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Opening hours, address, map, accessibility and contact details. */
export default function Visit({ title = "Visit us" }) {
  const { address } = pharmacy;
  return (
    <section className="section visit" id="visit" aria-labelledby="visit-title">
      <div className="container visit__grid">
        <div className="visit__details">
          <p className="kicker">Find us</p>
          <h2 id="visit-title">{title}</h2>
          <div className="visit__block">
            <Icon name="pin" />
            <div>
              <h3>Address</h3>
              <p>
                {pharmacy.name}<br />
                {address.line1}, {address.city}<br />
                {address.county} {address.postcode}
              </p>
              <a href={pharmacy.mapsUrl} target="_blank" rel="noopener noreferrer">Get directions</a>
            </div>
          </div>
          <div className="visit__block">
            <Icon name="clock" />
            <div>
              <h3>Opening hours</h3>
              <OpeningHours />
            </div>
          </div>
          <div className="visit__block">
            <Icon name="phone" />
            <div>
              <h3>Contact</h3>
              <p>
                <a href={pharmacy.phoneHref}>{pharmacy.phone}</a><br />
                <a href={`mailto:${pharmacy.email}`}>{pharmacy.email}</a>
              </p>
            </div>
          </div>
          <div className="visit__block">
            <Icon name="access" />
            <div>
              <h3>Accessibility</h3>
              {pharmacy.accessibility.length ? (
                <ul>{pharmacy.accessibility.map(a => <li key={a}>{a}</li>)}</ul>
              ) : (
                <p>We have a private consultation room. If you have any access needs, call before you visit and we'll make arrangements.</p>
              )}
            </div>
          </div>
          <Button href={pharmacy.phoneHref} icon="phone" variant="secondary">Call the pharmacy</Button>
        </div>
        <div className="visit__map">
          <iframe
            title={`Map showing ${pharmacy.name}, ${address.line1}, ${address.city}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={pharmacy.mapEmbedUrl}
          />
        </div>
      </div>
    </section>
  );
}
