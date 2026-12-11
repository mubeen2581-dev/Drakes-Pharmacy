import { clinic } from "../../data/clinic";
import { treatments } from "../../data/treatments";

export default function StatsStrip() {
  const total = Math.floor(treatments.length / 5) * 5;
  const items = [
    { num: `${total}+`, label: "treatments & vaccinations" },
    { num: "30 min", label: "typical consultation" },
    { num: "No GP", label: "referral needed" },
    { num: clinic.address.postcode, label: `${clinic.address.line1}, ${clinic.address.city}` },
  ];
  return (
    <section className="strip">
      <div className="container strip__inner">
        {items.map(i => (
          <div className="strip__item" key={i.label}>
            <span className="strip__num">{i.num}</span>
            <span>{i.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
