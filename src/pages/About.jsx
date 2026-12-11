import PageHero from "../components/ui/PageHero";
import AboutSection from "../components/home/AboutSection";
import HowItWorks from "../components/home/HowItWorks";
import Faq from "../components/home/Faq";
import CtaBand from "../components/home/CtaBand";
import { faqs } from "../data/faqs";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function About() {
  useDocumentTitle("About us");
  return (
    <>
      <PageHero kicker="About us" title="Your community pharmacy in Bootle" crumbs={[{ label: "About" }]}>
        Time, honest advice and fast access to treatment, right on Aintree Road.
      </PageHero>
      <AboutSection />
      <HowItWorks />
      <Faq items={faqs} />
      <CtaBand />
    </>
  );
}
