import { lazy, Suspense } from "react";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";

// three.js is loaded in its own chunk so the text paints first
const HeroScene = lazy(() => import("./HeroScene"));

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="blob blob--1" />
        <div className="blob blob--2" />
        <div className="grid-fade" />
      </div>
      <div className="container hero__inner">
        <div className="hero__copy">
          <Reveal as="span" className="eyebrow">
            <span className="dot" /> Drakes Pharmacy · Bootle, Merseyside
          </Reveal>
          <Reveal as="h1" delay={80}>
            Your local pharmacy, <span className="grad">caring for you</span> in Bootle.
          </Reveal>
          <Reveal as="p" className="lead" delay={160}>
            Pharmacy advice, travel health and vaccinations, plus private treatment for common conditions. See a
            qualified clinician quickly, without waiting for a GP appointment.
          </Reveal>
          <Reveal className="hero__cta" delay={240}>
            <Button book size="lg" arrow>Book an appointment</Button>
            <Button to="/services" variant="ghost" size="lg">Explore services</Button>
          </Reveal>
          <Reveal as="ul" className="trust" delay={320}>
            <li><span className="tick">✓</span> Qualified clinicians</li>
            <li><span className="tick">✓</span> Private consultation room</li>
            <li><span className="tick">✓</span> Easy online booking</li>
          </Reveal>
        </div>

        <Reveal className="hero__visual" delay={150}>
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
          <div className="float-card float-card--a">
            <div className="fc-icon" aria-hidden="true">✈️</div>
            <div><strong>Travel Clinic</strong><small>Vaccines &amp; malaria advice</small></div>
          </div>
          <div className="float-card float-card--b">
            <div className="fc-icon" aria-hidden="true">💉</div>
            <div><strong>Flu jabs 2026/27</strong><small>Book your slot online</small></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
