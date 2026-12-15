import { Link } from "react-router-dom";
import { Icon } from "../ui/Icon";
import { FundingBadge, Price } from "../ui/Bits";

/**
 * Service card in three layouts:
 *  - "icon"  (default) compact card with an icon
 *  - "photo" card with a photograph (falls back to the icon layout when there is no image)
 *  - "row"   list row for directories
 */
export default function ServiceCard({ service, layout = "icon", showFunding, showPrice = true, image }) {
  const img = image || service.image;
  if (layout === "photo") {
    return (
      <Link to={service.path} className="svc svc--photo">
        <div className={`svc__img ${img ? "" : "svc__img--icon"}`}>
          {img ? <img src={img.src} alt="" loading="lazy" /> : <Icon name={service.icon} />}
        </div>
        <div className="svc__body">
          <p className="svc__cat">{service.categoryName}</p>
          <h3>{service.shortName || service.name}</h3>
          <p>{service.summary}</p>
          <span className="svc__more">Find out more <Icon name="arrow" /></span>
        </div>
      </Link>
    );
  }
  if (layout === "row") {
    return (
      <Link to={service.path} className="svc svc--row">
        <span className="svc__icon"><Icon name={service.icon} /></span>
        <span className="svc__text">
          <strong>{service.name}</strong>
          <span>{service.summary}</span>
        </span>
        <span className="svc__meta">
          {showFunding && <FundingBadge funding={service.funding} />}
          {showPrice && service.funding === "private" && service.price && <Price value={service.price} />}
          <Icon name="chevronRight" />
        </span>
      </Link>
    );
  }
  return (
    <Link to={service.path} className="svc svc--icon">
      <span className="svc__icon"><Icon name={service.icon} /></span>
      <h3>{service.shortName || service.name}</h3>
      <p>{service.summary}</p>
      <span className="svc__foot">
        {showFunding ? <FundingBadge funding={service.funding} /> : showPrice && service.price ? <Price value={service.price} /> : <span />}
        <Icon name="arrow" />
      </span>
    </Link>
  );
}
