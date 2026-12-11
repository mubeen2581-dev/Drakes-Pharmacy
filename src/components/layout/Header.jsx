import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import Brand from "./Brand";
import Button from "../ui/Button";
import { Icon } from "../ui/Icon";
import { clinic, navLinks } from "../../data/clinic";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu whenever the route changes
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container nav__inner">
        <Brand />
        <nav className={`nav__links ${open ? "is-open" : ""}`} aria-label="Main">
          {navLinks.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={({ isActive }) => (isActive ? "is-active" : undefined)}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="nav__actions">
          <a href={clinic.phoneHref} className="nav__phone">
            <Icon name="phone" />
            {clinic.phone}
          </a>
          <Button book size="sm">Book appointment</Button>
          <button
            className="nav__toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(o => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
