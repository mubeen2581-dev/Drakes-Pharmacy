import PageHero from "../components/ui/PageHero";
import ServiceGrid from "../components/services/ServiceGrid";
import HowItWorks from "../components/home/HowItWorks";
import CtaBand from "../components/home/CtaBand";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function Services() {
  useDocumentTitle("Our services");
  return (
    <>
      <PageHero kicker="Our services" title="Care for every part of life" crumbs={[{ label: "Services" }]}>
        Clinical treatments, travel health and vaccinations, all with a private consultation and no GP referral needed.
      </PageHero>
      <section className="section section--tight">
        <div className="container"><ServiceGrid /></div>
      </section>
      <HowItWorks />
      <CtaBand title="Not sure which service you need?" text="Our team will point you in the right direction. Book a quick appointment or give us a call." />
    </>
  );
}
