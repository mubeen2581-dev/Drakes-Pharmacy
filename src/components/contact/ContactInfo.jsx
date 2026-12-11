import { clinic } from "../../data/clinic";

export default function ContactInfo() {
  const { address } = clinic;
  return (
    <ul className="contact__list">
      <li>
        <span className="ci" aria-hidden="true">📍</span>
        <div>
          <strong>Address</strong>
          <a href={clinic.mapsUrl} target="_blank" rel="noopener noreferrer">
            {address.line1}, {address.city},<br />
            {address.county}, {address.postcode}
          </a>
        </div>
      </li>
      <li>
        <span className="ci" aria-hidden="true">📞</span>
        <div><strong>Phone</strong><a href={clinic.phoneHref}>{clinic.phone}</a></div>
      </li>
      <li>
        <span className="ci" aria-hidden="true">✉️</span>
        <div><strong>Email</strong><a href={`mailto:${clinic.email}`}>{clinic.email}</a></div>
      </li>
      <li>
        <span className="ci" aria-hidden="true">🕘</span>
        <div>
          <strong>Opening hours</strong>
          {clinic.openingHours.length ? (
            <dl className="hours">
              {clinic.openingHours.map(h => (
                <div key={h.day}><dt>{h.day}</dt><dd>{h.time}</dd></div>
              ))}
            </dl>
          ) : (
            <span>Please call us for today's opening hours.</span>
          )}
        </div>
      </li>
    </ul>
  );
}
