import Reveal from "../ui/Reveal";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";
import MapEmbed from "./MapEmbed";

export default function ContactSection({ heading = true }) {
  return (
    <section className="section" id="contact">
      <div className="container contact">
        <Reveal className="contact__info">
          {heading && (
            <>
              <span className="kicker">Visit us</span>
              <h2>Find Drakes Pharmacy</h2>
            </>
          )}
          <ContactInfo />
        </Reveal>
        <Reveal delay={100}><ContactForm /></Reveal>
        <Reveal className="map-wrap"><MapEmbed /></Reveal>
      </div>
    </section>
  );
}
