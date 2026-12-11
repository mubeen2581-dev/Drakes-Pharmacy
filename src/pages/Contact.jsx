import PageHero from "../components/ui/PageHero";
import ContactSection from "../components/contact/ContactSection";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function Contact() {
  useDocumentTitle("Contact us");
  return (
    <>
      <PageHero kicker="Contact" title="Get in touch" crumbs={[{ label: "Contact" }]}>
        Call, email or send us a message. Or pop in and see us at 1A Aintree Road, Bootle.
      </PageHero>
      <ContactSection heading={false} />
    </>
  );
}
