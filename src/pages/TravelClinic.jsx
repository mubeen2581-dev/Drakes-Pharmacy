import { Link } from "react-router-dom";
import { getService, inCategory, pick, travelVaccines } from "../data/catalogue";
import { destinations } from "../data/destinations";
import { actionsFor, bookingUrl } from "../config/integrations";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import Button, { ActionButtons } from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import { FaqList, PageHeader, Price, SectionHeading } from "../components/ui/Bits";
import ServiceCard from "../components/services/ServiceCard";

export default function TravelClinic() {
  useDocumentTitle("Travel clinic");
  const consult = getService("travel-consultation");
  const hajj = getService("hajj-umrah");
  const malaria = getService("malaria-prevention");
  const extras = inCategory("travel").filter(s => !["travel-consultation", "hajj-umrah", "malaria-prevention"].includes(s.slug));
  const primary = consult ? actionsFor(consult) : [{ label: "Book appointment", href: bookingUrl }];

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Travel Clinic" }]}
        kicker="Travel clinic"
        title="Travel health, sorted before you fly"
        aside={<img className="page-header__img" src="/images/travel-destinations.jpg" alt="Two travellers with a map and tablet exploring a city square" />}
      >
        <p className="page-header__lead">
          Vaccinations, malaria prevention and advice for your destination, from a pharmacist who goes through your
          whole trip with you. Appointments without waiting weeks.
        </p>
        <ActionButtons actions={primary} size="lg" />
      </PageHeader>

      <section className="section section--tight" aria-labelledby="journey-title">
        <div className="container">
          <SectionHeading kicker="How it works" title="Three steps to travel-ready" id="journey-title" />
          <ol className="journey">
            <li>
              <span className="journey__n">1</span>
              <h3>Choose your destination or service</h3>
              <p>Browse destinations below, or pick a specific vaccine if you already know what you need.</p>
            </li>
            <li>
              <span className="journey__n">2</span>
              <h3>Complete the travel assessment</h3>
              <p>Tell us where you're going, for how long, what you'll be doing and which vaccines you've had.</p>
            </li>
            <li>
              <span className="journey__n">3</span>
              <h3>Book your consultation</h3>
              <p>We confirm what you need, give what we can on the day, and book any further doses before you go.</p>
            </li>
          </ol>
          <p className="note">Come in 6–8 weeks before you travel if you can. Leaving sooner? Still get in touch, as many vaccines can be given straight away.</p>
        </div>
      </section>

      <section className="section section--tint" id="destinations" aria-labelledby="dest-title">
        <div className="container">
          <SectionHeading kicker="Destination advice" title="Where are you going?" id="dest-title">
            A guide to what's commonly discussed for popular destinations. Your pharmacist confirms exactly what you need
            for your itinerary. For country-by-country detail, see{" "}
            <a href="https://travelhealthpro.org.uk/countries" target="_blank" rel="noopener noreferrer">TravelHealthPro</a>.
          </SectionHeading>
          <div className="grid grid--3">
            {destinations.map(d => {
              const vaccines = pick(d.vaccines);
              return (
                <article key={d.id} className="dest">
                  <h3>{d.name}</h3>
                  <p>{d.text}</p>
                  {vaccines.length > 0 && (
                    <>
                      <p className="dest__label">Commonly discussed</p>
                      <ul className="dest__tags">
                        {vaccines.map(v => <li key={v.slug}><Link to={v.path}>{v.name}</Link></li>)}
                      </ul>
                    </>
                  )}
                  <p className="dest__malaria"><Icon name="bug" /> Malaria risk: {d.malaria}</p>
                  {d.link && getService(d.link.split("/").pop()) ? (
                    <Button to={d.link} size="sm" variant="secondary" arrow>Hajj &amp; Umrah advice</Button>
                  ) : (
                    consult && <Button to={consult.path} size="sm" variant="secondary" arrow>Start travel assessment</Button>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {travelVaccines.length > 0 && (
        <section className="section" id="vaccinations" aria-labelledby="tv-title">
          <div className="container">
            <SectionHeading
              kicker="Travel vaccinations"
              title="Vaccinations we offer"
              id="tv-title"
              action={<Button to="/private-services/vaccinations" variant="secondary" arrow>All vaccinations</Button>}
            />
            <div className="price-list">
              {travelVaccines.map(v => (
                <Link key={v.slug} to={v.path} className="price-list__row">
                  <span><strong>{v.name}</strong><small>{v.summary}</small></span>
                  <Price value={v.price} fallback="Price on request" />
                  <Icon name="chevronRight" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section--tint" aria-labelledby="more-title">
        <div className="container">
          <SectionHeading kicker="More travel services" title="Malaria, Hajj & Umrah and more" id="more-title" />
          <div className="grid grid--3">
            {[malaria, hajj, ...extras].filter(Boolean).map(s => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="tfaq-title">
        <div className="container narrow">
          <h2 id="tfaq-title">Travel clinic questions</h2>
          <FaqList
            items={[
              ...(consult?.faqs || []),
              { q: "How much does it cost?", a: "Prices depend on the vaccines you need. We'll confirm the total before anything is given, and you can pay through NYMO Payments or in the pharmacy." },
              { q: "Can the whole family come together?", a: "Yes. Book an appointment for each person and we'll see you together where possible." },
            ]}
          />
        </div>
      </section>
    </>
  );
}
