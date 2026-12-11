import { Link } from "react-router-dom";
import { BOOKING_URL } from "../../config/env";
import { ArrowIcon } from "./Icon";

/**
 * One button for every case:
 *  - `to`   → internal route (react-router Link)
 *  - `href` → external link / tel: / mailto:
 *  - `book` → the external booking system
 *  - otherwise a <button>
 */
export default function Button({ to, href, book, variant = "primary", size, block, arrow, className = "", children, ...rest }) {
  const cls = ["btn", `btn--${variant}`, size && `btn--${size}`, block && "btn--block", className].filter(Boolean).join(" ");
  const content = (
    <>
      {children}
      {arrow && <ArrowIcon />}
    </>
  );

  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>;
  if (href || book) {
    const url = book ? BOOKING_URL : href;
    const external = /^https?:/.test(url);
    return (
      <a href={url} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {content}
      </a>
    );
  }
  return <button className={cls} {...rest}>{content}</button>;
}
