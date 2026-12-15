/**
 * Reusable homepage sections. Each takes an optional `layout`; the template (config/templates.js)
 * chooses the default and the pharmacy config can override it. Register new sections in ./registry.js.
 */
import { Link } from "react-router-dom";
import Button from "../ui/Button";
import { Icon } from "../ui/Icon";
import { SectionHeading } from "../ui/Bits";
import ServiceCard from "../services/ServiceCard";
import ServiceSearch from "../services/ServiceSearch";
import { pharmacy } from "../../config/pharmacy";
import { bookingUrl } from "../../config/integrations";
import { getService, pharmacyFirst, pick, privateCategories, privateServices } from "../../data/catalogue";
import { isActive } from "../../lib/season";
import Visit from "../branch/Visit";

const home = pharmacy.home;

/* ---------------- Opening banner ---------------- */
export function Hero({ layout = "split" }) {
  const popular = pick(home.popular).slice(0, 4);
  return (
    <section className={`hero hero--${layout}`} aria-labelledby="hero-title">
      {layout === "full" && <img className="hero__bg" src={home.heroImage.src} alt="" fetchPriority="high" />}
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__where">
            <Icon name="pin" /> {pharmacy.name} · {pharmacy.address.line1}, {pharmacy.location}
          </p>
          <h1 id="hero-title">{home.headline}</h1>
          <p className="hero__lead">{home.intro}</p>
          {layout === "search" ? (
            <ServiceSearch />
          ) : (
            <div className="actions">
              <Button href={bookingUrl} size="lg" arrow>Book a service</Button>
              <Button to="/prescriptions/nominate" size="lg" variant="secondary" icon="rx">Nominate us</Button>
            </div>
          )}
        </div>
        {layout === "split" && (
          <div className="hero__media">
            <img src={home.heroImage.src} alt={home.heroImage.alt} width="1600" height="1280" fetchPriority="high" />
            <div className="hero__note">
              <Icon name="nhs" />
              <span><strong>NHS Pharmacy First</strong> Seven common conditions, no GP appointment needed</span>
            </div>
          </div>
        )}
        {layout === "search" && (
          <div className="hero__featured">
            {popular.map(s => <ServiceCard key={s.slug} service={s} />)}
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------- Quick actions ---------------- */
export function QuickActions() {
  const items = [
    { icon: "calendar", title: "Book appointment", text: "Choose a service and time online", href: bookingUrl },
    pharmacyFirst.length && { icon: "nhs", title: "Pharmacy First", text: "NHS help without a GP appointment", to: "/nhs-services#pharmacy-first" },
    { icon: "repeat", title: "Repeat prescriptions", text: "Order your regular medicines", to: "/prescriptions/repeat" },
    { icon: "rx", title: "Nominate us", text: "Send your NHS prescriptions here", to: "/prescriptions/nominate" },
  ].filter(Boolean);
  return (
    <section className="quick" aria-label="Quick actions">
      <div className="container quick__grid">
        {items.map(i => {
          const inner = (
            <>
              <span className="quick__icon"><Icon name={i.icon} /></span>
              <span><strong>{i.title}</strong><small>{i.text}</small></span>
              <Icon name="arrow" className="quick__arrow" />
            </>
          );
          return i.to ? (
            <Link key={i.title} to={i.to} className="quick__item">{inner}</Link>
          ) : (
            <a key={i.title} href={i.href} className="quick__item" target="_blank" rel="noopener noreferrer">{inner}</a>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- NHS Pharmacy First ---------------- */
export function PharmacyFirstSection({ layout = "cards" }) {
  if (!pharmacyFirst.length) return null;
  const intro =
    "Pharmacists can now assess and treat seven common conditions on the NHS, including supplying antibiotics where needed. Walk in, call ahead, or be referred by your GP practice or NHS 111.";
  return (
    <section className="section pf" aria-labelledby="pf-title">
      <div className="container">
        {layout === "list" ? (
          <div className="pf__split">
            <div>
              <SectionHeading kicker="NHS Pharmacy First" title="Seven common conditions, no GP appointment needed" id="pf-title">
                {intro}
              </SectionHeading>
              <Button to="/nhs-services#pharmacy-first" arrow>Eligibility and how it works</Button>
            </div>
            <ul className="pf__list">
              {pharmacyFirst.map(s => (
                <li key={s.slug}>
                  <Link to={s.path}>
                    <Icon name={s.icon} />
                    <span><strong>{s.name}</strong><small>{s.ages}</small></span>
                    <Icon name="chevronRight" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            <SectionHeading
              kicker="NHS Pharmacy First"
              title="Seven common conditions, no GP appointment needed"
              id="pf-title"
              action={<Button to="/nhs-services#pharmacy-first" variant="secondary" arrow>Eligibility &amp; how it works</Button>}
            >
              {intro}
            </SectionHeading>
            <div className="pf__cards">
              {pharmacyFirst.map(s => (
                <Link key={s.slug} to={s.path} className="pf-card">
                  <Icon name={s.icon} />
                  <strong>{s.name}</strong>
                  <small>{s.ages}</small>
                </Link>
              ))}
              <div className="pf-card pf-card--note">
                <strong>Free on the NHS</strong>
                <small>Normal prescription charges apply to any medicine unless you're exempt.</small>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

/* ---------------- Popular services ---------------- */
export function PopularServices({ layout = "photo" }) {
  const list = pick(home.popular);
  if (!list.length) return null;
  return (
    <section className="section" aria-labelledby="popular-title">
      <div className="container">
        <SectionHeading
          kicker="Popular services"
          title="What patients book with us most"
          id="popular-title"
          action={<Button to="/private-services" variant="secondary" arrow>All services</Button>}
        />
        <div className="grid grid--3">
          {list.map(s => (
            <ServiceCard key={s.slug} service={s} layout={layout} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Private services range ---------------- */
export function PrivateRange() {
  if (!privateCategories.length) return null;
  return (
    <section className="section section--tint" aria-labelledby="range-title">
      <div className="container range">
        <div className="range__intro">
          <p className="kicker">Private services</p>
          <h2 id="range-title">{privateServices.length} private treatments, tests and vaccinations</h2>
          <p>
            Seen by our pharmacists and prescribers, in a private consultation room, often the same week. Every
            service starts with a consultation to make sure the treatment is right for you.
          </p>
          <ServiceSearch compact placeholder="What do you need help with?" />
        </div>
        <ul className="range__cats">
          {privateCategories.map(c => (
            <li key={c.id}>
              <Link to={c.path}>
                <Icon name={c.icon} />
                <span><strong>{c.name}</strong><small>{c.count} {c.count === 1 ? "service" : "services"}</small></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Health checks ---------------- */
export function HealthChecks() {
  const list = pick(home.healthChecks);
  if (!list.length) return null;
  return (
    <section className="section" aria-labelledby="checks-title">
      <div className="container">
        <SectionHeading
          kicker="Health checks & screening"
          title="Know your numbers"
          id="checks-title"
          action={<Button to="/private-services/blood-tests" variant="secondary" arrow>Blood tests</Button>}
        >
          Blood pressure, cholesterol and blood sugar are the key markers for heart disease, stroke and diabetes. We
          check them in one short appointment and explain what they mean.
        </SectionHeading>
        <div className="grid grid--4">
          {list.map(s => <ServiceCard key={s.slug} service={s} showFunding={s.funding === "nhs"} />)}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Seasonal feature ---------------- */
export function Seasonal() {
  const feature = (home.seasonal || []).find(f => isActive(f) && getService(f.service));
  if (!feature) return null;
  const service = getService(feature.service);
  return (
    <section className="section" aria-labelledby="season-title">
      <div className="container">
        <div className="seasonal">
          <img src={feature.image.src} alt={feature.image.alt} loading="lazy" />
          <div className="seasonal__copy">
            <p className="kicker">{feature.kicker}</p>
            <h2 id="season-title">{feature.title}</h2>
            <p>{feature.text}</p>
            <div className="actions">
              <Button href={bookingUrl} arrow>Book now</Button>
              <Button to={service.path} variant="secondary">Find out more</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Prescriptions ---------------- */
export function PrescriptionsSection({ layout = "cards" }) {
  if (layout === "banner") {
    return (
      <section className="section" aria-labelledby="rx-title">
        <div className="container">
          <div className="rx-banner">
            <div>
              <p className="kicker">Prescriptions</p>
              <h2 id="rx-title">Choose {pharmacy.name} for your NHS prescriptions</h2>
              <p>Nominate us once and your GP sends every prescription straight here. No paper slips to collect.</p>
            </div>
            <div className="actions">
              <Button to="/prescriptions/nominate" variant="light" arrow>Nominate us</Button>
              <Button to="/prescriptions/repeat" variant="outline-light">Repeat prescriptions</Button>
            </div>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="section section--tint" aria-labelledby="rx-title">
      <div className="container">
        <SectionHeading kicker="Prescriptions" title="Your NHS prescriptions, sorted" id="rx-title" />
        <div className="rx-cards">
          <article className="rx-card">
            <Icon name="rx" />
            <h3>Nominate us</h3>
            <p>
              Choose us as your pharmacy and your GP practice sends your NHS prescriptions to us electronically. It
              takes a minute and it's free.
            </p>
            <Button to="/prescriptions/nominate" arrow>Nominate us</Button>
          </article>
          <article className="rx-card">
            <Icon name="repeat" />
            <h3>Repeat prescriptions</h3>
            <p>
              Ask us to request your repeat medicines from your GP and we'll have them ready to collect
              {pharmacy.prescriptions.delivery ? " or deliver" : ""}.
            </p>
            <Button to="/prescriptions/repeat" variant="secondary" arrow>Request a repeat</Button>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Your local team / why choose us ---------------- */
export function Team({ layout = "team" }) {
  const { team } = pharmacy;
  const reasons = (
    <ul className="reasons">
      {team.reasons.map(r => (
        <li key={r.title}>
          <Icon name={r.icon} />
          <strong>{r.title}</strong>
          <span>{r.text}</span>
        </li>
      ))}
    </ul>
  );
  if (layout === "benefits" || !team.photo) {
    return (
      <section className="section" aria-labelledby="team-title">
        <div className="container">
          <SectionHeading kicker="Why choose us" title={team.title} id="team-title">{team.intro[0]}</SectionHeading>
          {reasons}
        </div>
      </section>
    );
  }
  return (
    <section className="section" aria-labelledby="team-title">
      <div className="container team">
        <img className="team__photo" src={team.photo.src} alt={team.photo.alt} loading="lazy" />
        <div className="team__copy">
          <p className="kicker">Your local team</p>
          <h2 id="team-title">{team.title}</h2>
          {team.intro.map(p => <p key={p.slice(0, 20)}>{p}</p>)}
          {reasons}
          <Button to="/about-contact" variant="secondary" arrow>About us</Button>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Reviews ---------------- */
export function Reviews() {
  const { reviews, reviewsUrl } = pharmacy;
  return (
    <section className="section section--tint" aria-labelledby="reviews-title">
      <div className="container">
        {reviews.length ? (
          <>
            <SectionHeading kicker="Patient reviews" title="What our patients say" id="reviews-title" />
            <div className="grid grid--3">
              {reviews.map(r => (
                <figure key={r.name + r.text.slice(0, 10)} className="review">
                  <div className="review__stars" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: r.rating }, (_, i) => <Icon key={i} name="star" />)}
                  </div>
                  <blockquote>{r.text}</blockquote>
                  <figcaption>{r.name}{r.source && <span> · {r.source}</span>}</figcaption>
                </figure>
              ))}
            </div>
          </>
        ) : (
          <div className="review-prompt">
            <Icon name="star" />
            <div>
              <h2 id="reviews-title">Been in to see us?</h2>
              <p>Reviews help other people in {pharmacy.location} find the care they need. We'd love to hear how we did.</p>
            </div>
            <Button href={reviewsUrl} variant="secondary">Leave a review</Button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------- Visit us ---------------- */
export function VisitSection() {
  return <Visit />;
}
