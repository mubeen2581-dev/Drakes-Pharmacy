import { Link, Navigate, useParams } from "react-router-dom";
import { getCategory, inCategory, pick } from "../data/catalogue";
import { actionsFor } from "../config/integrations";
import { pharmacy } from "../config/pharmacy";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import Button from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import { PageHeader, Price, SectionHeading, Steps } from "../components/ui/Bits";
import ServiceCard from "../components/services/ServiceCard";
import NotFound from "./NotFound";

const intros = {
  "mens-health": "Confidential help with erectile dysfunction, hair loss, prostate symptoms and more. Start with a short online assessment and our prescriber reviews it. No awkward conversations at the counter.",
  "womens-health": "Contraception, period delay, common infections and menopause support from our pharmacists and prescribers, with discreet online assessments and private appointments.",
  "sexual-health": "Confidential testing, treatment and prevention, without needing to visit a clinic.",
  "blood-tests": "Individual blood tests and health-check packages, taken in our private consultation room. Results come through your patient portal, and a pharmacist explains what they mean.",
  "health-screening": "Health MOTs, blood pressure checks and ongoing support for long-term conditions such as high blood pressure, high cholesterol and type 2 diabetes.",
  vaccinations: "Seasonal, travel and routine vaccinations, given in our private consultation room by trained staff.",
  "stop-smoking": "You're far more likely to quit with support. We'll help you set a quit date, choose a treatment and stay on track.",
  "other-treatments": "Assessment and treatment for everyday conditions, so you don't have to wait for a GP appointment.",
};

const discreet = ["mens-health", "womens-health", "sexual-health"];

export default function CategoryPage() {
  const { category } = useParams();
  const cat = getCategory(category);
  useDocumentTitle(cat?.name);
  if (category === "travel") return <Navigate to="/travel-clinic" replace />;
  if (category === "weight-management") return <Navigate to="/weight-loss" replace />;
  if (!cat || cat.funding !== "private") return <NotFound />;

  const items = inCategory(category);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Private Services", to: "/private-services" }, { label: cat.name }]}
        kicker="Private services"
        title={cat.name}
        aside={cat.image && <img className="page-header__img" src={cat.image.src} alt={cat.image.alt} />}
      >
        <p className="page-header__lead">{intros[category] || cat.blurb}</p>
        {discreet.includes(category) && (
          <ul className="inline-points">
            <li><Icon name="shield" /> Confidential</li>
            <li><Icon name="clipboard" /> Online assessment</li>
            <li><Icon name="chat" /> Private consultation room</li>
          </ul>
        )}
      </PageHeader>

      {category === "blood-tests" ? (
        <BloodTests items={items} />
      ) : category === "vaccinations" ? (
        <Vaccinations items={items} />
      ) : (
        <section className="section section--tight">
          <div className="container grid grid--3">
            {items.map(s => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </section>
      )}

      <section className="section section--tint">
        <div className="container how">
          <SectionHeading kicker="How it works" title="What happens next" />
          <Steps items={items[0].steps} />
        </div>
      </section>
    </>
  );
}

function BloodTests({ items }) {
  const packages = pick(["health-mot", "general-health-check", "testosterone-test"]);
  return (
    <>
      {packages.length > 0 && (
        <section className="section section--tight">
          <div className="container">
            <SectionHeading kicker="Packages" title="Health-check packages" />
            <div className="grid grid--3">
              {packages.map(s => <TestCard key={s.slug} service={s} featured />)}
            </div>
          </div>
        </section>
      )}
      <section className="section section--tight">
        <div className="container">
          <SectionHeading kicker="Individual tests" title="Choose a blood test" />
          <div className="grid grid--3">
            {items.map(s => <TestCard key={s.slug} service={s} />)}
          </div>
          <p className="note">
            Results are shared securely through your <Link to="/patient-portal">patient portal</Link>. If anything needs
            follow-up, we'll explain the next steps, including when to see your GP.
          </p>
        </div>
      </section>
    </>
  );
}

function TestCard({ service, featured }) {
  const [book] = actionsFor({ ...service, action: "book", actionLabel: "Book blood test" });
  return (
    <article className={`test ${featured ? "test--featured" : ""}`}>
      <h3><Link to={service.path}>{service.shortName || service.name}</Link></h3>
      <p>{service.summary}</p>
      {service.checks && (
        <>
          <p className="test__label">What's checked</p>
          <ul className="test__checks">{service.checks.map(c => <li key={c}>{c}</li>)}</ul>
        </>
      )}
      <div className="test__foot">
        <Price value={service.price} fallback="Price on request" />
        <Button href={book.href} size="sm">Book blood test</Button>
      </div>
    </article>
  );
}

function Vaccinations({ items }) {
  const travel = items.filter(s => s.travel);
  const other = items.filter(s => !s.travel);
  return (
    <section className="section section--tight">
      <div className="container">
        {other.length > 0 && (
          <>
            <SectionHeading kicker="Seasonal & routine" title="Seasonal and routine vaccinations" />
            <div className="grid grid--3">
              {other.map(s => <ServiceCard key={s.slug} service={s} />)}
            </div>
          </>
        )}
        {travel.length > 0 && (
          <div className="stack-gap">
            <SectionHeading
              kicker="Travel"
              title="Travel vaccinations"
              action={<Button to="/travel-clinic" variant="secondary" arrow>Travel clinic</Button>}
            >
              Not sure what you need? Book a travel consultation and we'll build a plan for your trip.
            </SectionHeading>
            <div className="grid grid--3">
              {travel.map(s => <ServiceCard key={s.slug} service={s} />)}
            </div>
          </div>
        )}
        <p className="note">
          Eligible for a free NHS flu or COVID-19 vaccination? <Link to="/nhs-services#other-nhs-services">See our NHS services</Link> or call{" "}
          <a href={pharmacy.phoneHref}>{pharmacy.phone}</a>.
        </p>
      </div>
    </section>
  );
}
