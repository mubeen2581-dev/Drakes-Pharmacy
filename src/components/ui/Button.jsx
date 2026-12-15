import { Link } from "react-router-dom";
import { Icon } from "./Icon";

/**
 * One button for every case:
 *  - `to`   → internal route
 *  - `href` → external link (opens a new tab), tel: or mailto:
 *  - otherwise a <button>
 */
export default function Button({ to, href, variant = "primary", size, block, arrow, icon, className = "", children, ...rest }) {
  const cls = ["btn", `btn--${variant}`, size && `btn--${size}`, block && "btn--block", className].filter(Boolean).join(" ");
  const content = (
    <>
      {icon && <Icon name={icon} />}
      <span>{children}</span>
      {arrow && <Icon name="arrow" className="btn__arrow" />}
    </>
  );

  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>;
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {content}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return <button className={cls} {...rest}>{content}</button>;
}

/** Renders a list of {label, to|href} actions from config/integrations.js. */
export function ActionButtons({ actions, size, block, className = "" }) {
  return (
    <div className={`actions ${className}`}>
      {actions.map((a, i) => (
        <Button key={a.label} to={a.to} href={a.href} size={size} block={block} variant={i === 0 ? "primary" : "secondary"} arrow={i === 0}>
          {a.label}
        </Button>
      ))}
    </div>
  );
}
