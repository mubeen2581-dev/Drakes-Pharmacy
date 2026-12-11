import Reveal from "./Reveal";

export default function SectionHeading({ kicker, title, children, align = "center", light }) {
  return (
    <Reveal className={`section__head ${align === "left" ? "section__head--left" : ""}`}>
      {kicker && <span className={`kicker ${light ? "kicker--light" : ""}`}>{kicker}</span>}
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </Reveal>
  );
}
