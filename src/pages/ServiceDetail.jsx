import { useParams } from "react-router-dom";
import { getService } from "../api";
import { useAsync } from "../hooks/useAsync";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import PageHero from "../components/ui/PageHero";
import Button from "../components/ui/Button";
import Reveal from "../components/ui/Reveal";
import Spinner from "../components/ui/Spinner";
import ErrorNote from "../components/ui/ErrorNote";
import { Icon } from "../components/ui/Icon";
import { FaqList } from "../components/home/Faq";
import TreatmentFinder from "../components/services/TreatmentFinder";
import CtaBand from "../components/home/CtaBand";
import NotFound from "./NotFound";
import { clinic } from "../data/clinic";

export default function ServiceDetail() {
  const { slug } = useParams();
  const { data: service, loading, error } = useAsync(opts => getService(slug, opts), [slug]);
  useDocumentTitle(service?.name);

  if (loading) return <div className="section"><Spinner label="Loading service" /></div>;
  if (error) return <div className="section container"><ErrorNote>We couldn't load this service.</ErrorNote></div>;
  if (!service) return <NotFound />;

  return (
    <>
      <PageHero kicker="Service" title={service.name} crumbs={[{ label: "Services", to: "/services" }, { label: service.name }]}>
        {service.short}
      </PageHero>

      <section className="section section--tight">
        <div className="container detail">
          <div className="detail__main">
            <Reveal className="detail__block">
              <h2>Overview</h2>
              {service.overview.map(p => <p key={p.slice(0, 24)}>{p}</p>)}
            </Reveal>

            <Reveal className="detail__block">
              <h2>What to expect</h2>
              <ol className="timeline">
                {service.whatToExpect.map((s, i) => (
                  <li key={s}><span>{i + 1}</span><p>{s}</p></li>
                ))}
              </ol>
            </Reveal>

            {service.faqs?.length > 0 && (
              <Reveal className="detail__block">
                <h2>Frequently asked questions</h2>
                <FaqList items={service.faqs} />
              </Reveal>
            )}
          </div>

          <aside className="detail__side">
            <Reveal className="side-card">
              <div className="card__icon card__icon--green"><Icon name={service.icon} /></div>
              <h3>Who it's for</h3>
              <p>{service.whoFor}</p>
              <h3>Why patients choose it</h3>
              <ul className="card__list">
                {service.benefits.map(b => <li key={b}>{b}</li>)}
              </ul>
              <Button book block size="lg" arrow>Book this service</Button>
              <a className="side-card__call" href={clinic.phoneHref}>or call {clinic.phone}</a>
            </Reveal>
          </aside>
        </div>
      </section>

      <section className="section section--tint section--tight">
        <div className="container">
          <h2 className="detail__finder-title">What we can help with</h2>
          <TreatmentFinder key={service.category} initialCategory={service.category} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
