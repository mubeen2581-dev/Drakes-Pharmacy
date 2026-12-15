import { Link } from "react-router-dom";
import { otherNhs, pharmacyFirst } from "../data/catalogue";
import { pharmacy } from "../config/pharmacy";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import Button from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import { PageHeader, SectionHeading, Steps } from "../components/ui/Bits";
import ServiceCard from "../components/services/ServiceCard";

export default function NhsServices() {
  useDocumentTitle("NHS services");
  return (
    <>
      <PageHeader crumbs={[{ label: "NHS Services" }]} kicker="NHS services" title="Free NHS care at your local pharmacy" tone="nhs">
        <p className="page-header__lead">
          As an NHS community pharmacy, we can help with common conditions, contraception, blood pressure checks and
          your prescriptions, often without you needing to see a GP.
        </p>
        <div className="actions">
          <Button to="/prescriptions/nominate" icon="rx">Nominate us for prescriptions</Button>
          <Button href={pharmacy.phoneHref} variant="secondary" icon="phone">Call {pharmacy.phone}</Button>
        </div>
      </PageHeader>

      {pharmacyFirst.length > 0 && (
        <section className="section" id="pharmacy-first" aria-labelledby="pf-title">
          <div className="container">
            <SectionHeading kicker="NHS Pharmacy First" title="Seven conditions, no GP appointment needed" id="pf-title">
              Our pharmacists can assess and treat seven common conditions on the NHS, including supplying antibiotics
              and other prescription medicines where clinically appropriate. Choose a condition to check who can use
              the service.
            </SectionHeading>
            <div className="pf-table" role="list">
              {pharmacyFirst.map(s => (
                <Link key={s.slug} to={s.path} className="pf-row" role="listitem">
                  <Icon name={s.icon} />
                  <span className="pf-row__name"><strong>{s.name}</strong><small>{s.summary}</small></span>
                  <span className="pf-row__ages">{s.ages}</span>
                  <Icon name="chevronRight" />
                </Link>
              ))}
            </div>

            <div className="pf-how">
              <div>
                <h3>How to use Pharmacy First</h3>
                <Steps
                  items={[
                    "Walk in during opening hours. No appointment needed, though you can call ahead.",
                    "Or be referred to us by your GP practice, NHS 111 or an urgent treatment centre.",
                    "See a pharmacist in our private consultation room. They'll ask about your symptoms and medical history.",
                    "Get advice and treatment where appropriate, or a referral if you need to be seen elsewhere.",
                  ]}
                />
              </div>
              <div className="callout">
                <Icon name="info" />
                <div>
                  <p><strong>Is it free?</strong> The consultation is free. If you're given a medicine, the standard NHS prescription charge applies unless you're exempt.</p>
                  <p><strong>Not eligible?</strong> Our pharmacists may still be able to help through a <Link to="/private-services/other-treatments">private consultation</Link>.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {otherNhs.length > 0 && (
        <section className="section section--tint" id="other-nhs-services" aria-labelledby="nhs-other-title">
          <div className="container">
            <SectionHeading kicker="More NHS services" title={`Other NHS services at ${pharmacy.name}`} id="nhs-other-title" />
            <div className="grid grid--2">
              {otherNhs.map(s => <ServiceCard key={s.slug} service={s} layout="row" />)}
              <Link to="/prescriptions" className="svc svc--row">
                <span className="svc__icon"><Icon name="rx" /></span>
                <span className="svc__text">
                  <strong>NHS prescriptions</strong>
                  <span>Nominate us and order your repeat medicines.</span>
                </span>
                <span className="svc__meta"><Icon name="chevronRight" /></span>
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
