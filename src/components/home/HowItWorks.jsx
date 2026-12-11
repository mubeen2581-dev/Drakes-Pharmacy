import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { steps } from "../../data/faqs";

export default function HowItWorks() {
  return (
    <section className="section" id="how">
      <div className="container">
        <SectionHeading kicker="How it works" title="Simple steps to better health">
          A clear, supportive process from booking through to aftercare.
        </SectionHeading>
        <ol className="steps">
          {steps.map((s, i) => (
            <Reveal as="li" className="step" key={s.title} delay={i * 100}>
              <span className="step__num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
