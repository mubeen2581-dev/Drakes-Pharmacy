import { Navigate, useParams } from "react-router-dom";
import { getService, related } from "../data/catalogue";
import { actionsFor } from "../config/integrations";
import { pharmacy } from "../config/pharmacy";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { ActionButtons } from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import { CheckList, FaqList, FundingBadge, PageHeader, Price, Steps } from "../components/ui/Bits";
import ServiceCard from "../components/services/ServiceCard";
import NotFound from "./NotFound";

/**
 * The one standard service-page layout:
 * introduction → who it's for → what's included → how it works → price → FAQs → action → related services.
 * Pharmacy First conditions add symptoms and eligibility; blood tests add what's checked and preparation.
 */
export default function ServicePage() {
  const { slug } = useParams();
  const service = getService(slug);
  useDocumentTitle(service?.name);

  if (!service) return <NotFound />;
  if (service.page) return <Navigate to={service.page} replace />;

  const actions = actionsFor(service);
  const isPF = service.category === "pharmacy-first";
  const isNhs = service.funding === "nhs";
  const intro = [].concat(service.intro || service.summary);
  const crumbs = isNhs
    ? [{ label: "NHS Services", to: "/nhs-services" }, ...(isPF ? [{ label: "Pharmacy First", to: "/nhs-services#pharmacy-first" }] : []), { label: service.name }]
    : [{ label: "Private Services", to: "/private-services" }, { label: service.categoryName, to: service.categoryPath }, { label: service.name }];

  return (
    <>
      <PageHeader
        crumbs={crumbs}
        kicker={isPF ? "NHS Pharmacy First" : service.categoryName}
        title={service.name}
        tone={isNhs ? "nhs" : undefined}
        aside={service.image && <img className="page-header__img" src={service.image.src} alt={service.image.alt} />}
      >
        <p className="page-header__lead">{service.summary}</p>
        <div className="page-header__meta">
          <FundingBadge funding={service.funding} />
          {service.ages && <span className="badge"><Icon name="user" /> {service.ages}</span>}
          {!isNhs && <Price value={service.price} fallback="Price confirmed when you book" />}
        </div>
        <ActionButtons actions={actions} size="lg" />
      </PageHeader>

      <div className="container svc-page">
        <div className="svc-page__main">
          {isPF ? (
            <>
              <section className="block">
                <h2>Symptoms</h2>
                <CheckList items={service.symptoms} />
              </section>
              <section className="block">
                <h2>How the pharmacy can help</h2>
                <p>{service.help}</p>
              </section>
              <section className="block">
                <h2>Who can use the service</h2>
                <div className="eligibility">
                  <Icon name="user" />
                  <div>
                    <strong>{service.ages}</strong>
                    <p>
                      The pharmacist will ask some questions to check the service is right for you.
                      {service.notFor && ` ${service.notFor}`}
                    </p>
                  </div>
                </div>
              </section>
            </>
          ) : (
            <>
              <section className="block">
                <h2>About this service</h2>
                {intro.map(p => <p key={p.slice(0, 30)}>{p}</p>)}
              </section>
              {service.whoFor && (
                <section className="block">
                  <h2>Who it's for</h2>
                  <p>{service.whoFor}</p>
                </section>
              )}
              {service.checks && (
                <section className="block">
                  <h2>What's checked</h2>
                  <CheckList items={service.checks} className="checklist--cols" />
                </section>
              )}
              {service.includes && (
                <section className="block">
                  <h2>What the service includes</h2>
                  <CheckList items={service.includes} />
                </section>
              )}
              {service.prep && (
                <section className="block">
                  <h2>Preparing for your test</h2>
                  <p>{service.prep}</p>
                </section>
              )}
            </>
          )}

          <section className="block">
            <h2>{isPF ? "How to access the service" : "How it works"}</h2>
            <Steps items={service.steps} />
          </section>

          {isPF && (
            <aside className="callout callout--warn">
              <Icon name="alert" />
              <p>
                <strong>If you or your child is seriously unwell</strong>, for example struggling to breathe, call 999 or
                go to A&amp;E. For urgent advice when we're closed, call NHS 111.
              </p>
            </aside>
          )}

          {service.faqs?.length > 0 && (
            <section className="block">
              <h2>Questions</h2>
              <FaqList items={service.faqs} />
            </section>
          )}
        </div>

        <aside className="svc-page__side">
          <div className="side-card">
            <h2>{isPF ? "Get help today" : "Ready to go ahead?"}</h2>
            {isNhs ? (
              <p>Free on the NHS. {isPF ? "No appointment needed: walk in or call ahead." : "Ask us if you're eligible."}</p>
            ) : (
              <>
                <p className="side-card__price">
                  <Price value={service.price} fallback="Price confirmed when you book" />
                </p>
                <p>Every private service starts with a consultation to check it's right for you.</p>
              </>
            )}
            <ActionButtons actions={actions} block />
            <p className="side-card__call">
              Questions? Call <a href={pharmacy.phoneHref}>{pharmacy.phone}</a>
            </p>
          </div>
        </aside>
      </div>

      <RelatedServices service={service} />
    </>
  );
}

function RelatedServices({ service }) {
  const list = related(service);
  if (!list.length) return null;
  return (
    <section className="section section--tint" aria-labelledby="related-title">
      <div className="container">
        <h2 id="related-title">Related services</h2>
        <div className="grid grid--3">
          {list.map(s => <ServiceCard key={s.slug} service={s} showFunding={s.funding === "nhs"} />)}
        </div>
      </div>
    </section>
  );
}
