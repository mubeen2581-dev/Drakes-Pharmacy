import { useState } from "react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { clinic } from "../../data/clinic";

/** Accordion. Only one item open at a time. */
export function FaqList({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map((f, i) => {
        const isOpen = open === i;
        const id = `faq-${i}-${f.q.length}`;
        return (
          <div key={f.q} className={`faq__item ${isOpen ? "is-open" : ""}`}>
            <button className="faq__q" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? -1 : i)}>
              {f.q}
              <span className="faq__icon" aria-hidden="true">+</span>
            </button>
            <div className="faq__a" id={id} role="region">
              <div><p>{f.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Faq({ items, title = "Questions, answered" }) {
  return (
    <section className="section" id="faq">
      <div className="container faq-wrap">
        <SectionHeading kicker="FAQs" title={title} align="left">
          Can't see your question? Call the team on <a href={clinic.phoneHref}>{clinic.phone}</a>.
        </SectionHeading>
        <Reveal><FaqList items={items} /></Reveal>
      </div>
    </section>
  );
}
