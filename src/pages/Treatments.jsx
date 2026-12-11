import PageHero from "../components/ui/PageHero";
import TreatmentFinder from "../components/services/TreatmentFinder";
import CtaBand from "../components/home/CtaBand";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function Treatments() {
  useDocumentTitle("Treatment finder");
  return (
    <>
      <PageHero kicker="Treatment finder" title="Find the right treatment" crumbs={[{ label: "Treatments" }]}>
        Search every treatment and vaccination we offer, then book online. Eligibility is confirmed during your
        consultation.
      </PageHero>
      <section className="section section--tight">
        <div className="container"><TreatmentFinder collapsed={false} /></div>
      </section>
      <CtaBand title="Not sure which service you need?" text="Our team will point you in the right direction. Book a quick appointment." />
    </>
  );
}
