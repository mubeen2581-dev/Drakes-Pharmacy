import { Link } from "react-router-dom";

export default function Brand({ light }) {
  return (
    <Link to="/" className={`brand ${light ? "brand--light" : ""}`} aria-label="Drakes Pharmacy home">
      <img src="/favicon.png" alt="" className="brand__mark" width="34" height="40" />
      <span className="brand__text">
        Drakes<span>Pharmacy</span>
      </span>
    </Link>
  );
}
