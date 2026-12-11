import Hero from "../components/home/Hero";
import StatsStrip from "../components/home/StatsStrip";
import HowItWorks from "../components/home/HowItWorks";
import AboutSection from "../components/home/AboutSection";
import Faq from "../components/home/Faq";
import CtaBand from "../components/home/CtaBand";
import ServiceGrid from "../components/services/ServiceGrid";
import TreatmentFinder from "../components/services/TreatmentFinder";
import ContactSection from "../components/contact/ContactSection";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import { faqs } from "../data/faqs";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function Home() {
  useDocumentTitle();
  return (
    <>
      <Hero />
      <StatsStrip />

      <section className="section" id="services">
        <div className="container">
          <SectionHeading kicker="Our services" title="Pharmacy services in Bootle">
            Choose a service to see what's included. Every appointment begins with a private consultation, so you get
            the treatment that's right for you.
          </SectionHeading>
          <ServiceGrid />
        </div>
      </section>

      <section className="section section--tint" id="treatments">
        <div className="container">
          <SectionHeading kicker="Treatment finder" title="Find what you need in seconds">
            Search our full list of treatments and vaccinations, then book online. Eligibility is confirmed during your
            consultation.
          </SectionHeading>
          <Reveal><TreatmentFinder /></Reveal>
        </div>
      </section>

      <HowItWorks />
      <AboutSection />
      <Faq items={faqs} />
      <CtaBand />
      <ContactSection />
    </>
  );
}
