import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import { useTilt } from "../../hooks/useTilt";

const rows = [
  { icon: "📍", text: "1A Aintree Road, Bootle" },
  { icon: "🩺", text: "Qualified prescribers" },
  { icon: "🔒", text: "Private consultation room" },
  { icon: "📅", text: "Book online 24/7" },
];

const checks = [
  "Delivered by qualified clinicians",
  "Appointments that fit around your day",
  "Honest advice on what will and won't help",
  "Aftercare and follow-up included",
];

export default function AboutSection({ showCta = true }) {
  const tilt = useTilt({ max: 7 });
  return (
    <section className="section section--dark" id="about">
      <div className="container about">
        <Reveal className="about__visual">
          <div ref={tilt} className="about__panel">
            <img src="/logo.png" alt="Drakes Pharmacy logo" className="about__logo" width="195" height="63" />
            <div className="about__rows">
              {rows.map(r => (
                <div key={r.text}><span aria-hidden="true">{r.icon}</span> {r.text}</div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal className="about__copy" delay={120}>
          <span className="kicker kicker--light">About Drakes Pharmacy</span>
          <h2>Healthcare with a personal touch</h2>
          <p>
            Drakes Pharmacy is your local community pharmacy on Aintree Road, Bootle. We give you time, honest advice
            and fast access to treatment without the wait for a GP appointment.
          </p>
          <p>If something would be better dealt with elsewhere, we'll tell you plainly and help you take the next step.</p>
          <ul className="checks">
            {checks.map(c => <li key={c}>{c}</li>)}
          </ul>
          {showCta && <Button book variant="light" size="lg">Book your visit</Button>}
        </Reveal>
      </div>
    </section>
  );
}
