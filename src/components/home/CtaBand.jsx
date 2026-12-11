import Button from "../ui/Button";
import Reveal from "../ui/Reveal";

export default function CtaBand({
  title = "Ready to take the next step?",
  text = "Book an appointment today and let our team help with your health needs.",
}) {
  return (
    <section className="cta-band">
      <Reveal className="container cta-band__inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Button book variant="light" size="lg">Book appointment</Button>
      </Reveal>
    </section>
  );
}
