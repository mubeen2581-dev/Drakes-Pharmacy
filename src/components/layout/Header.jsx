import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Button from "../ui/Button";
import { Icon } from "../ui/Icon";
import { pharmacy } from "../../config/pharmacy";
import { mainNav } from "../../config/navigation";
import { bookingUrl, portalUrl } from "../../config/integrations";

export function Brand({ light }) {
  return (
    <Link to="/" className={`brand ${light ? "brand--light" : ""}`} aria-label={`${pharmacy.name} home`}>
      <img src={pharmacy.brand.logo} alt={pharmacy.name} width="195" height="63" />
    </Link>
  );
}

// Hover-to-open only on the desktop bar; the mobile drawer is tap-only.
const canHover = () => window.matchMedia("(hover: hover) and (min-width: 1101px)").matches;

function MenuItem({ item, open, onOpen, onClose }) {
  const { pathname } = useLocation();
  const active = item.end ? pathname === item.to : pathname.startsWith(item.to);
  if (!item.groups) {
    return (
      <li>
        <NavLink to={item.to} end={item.end} className={({ isActive }) => `menu__link ${isActive ? "is-active" : ""}`}>
          {item.label}
        </NavLink>
      </li>
    );
  }
  const id = `menu-${item.to.replace(/\W/g, "") || "home"}`;
  return (
    <li
      className={`menu__has-sub ${open ? "is-open" : ""}`}
      onMouseEnter={() => canHover() && onOpen()}
      onMouseLeave={() => canHover() && onClose()}
    >
      <button
        className={`menu__link ${active ? "is-active" : ""}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => (open ? onClose() : onOpen())}
      >
        {item.label}
        <Icon name="chevronDown" />
      </button>
      <div className="menu__panel" id={id} hidden={!open}>
        {item.groups.map(g => (
          <div key={g.title} className="menu__group">
            <p className="menu__group-title">{g.title}</p>
            <ul>
              {g.links.map(l => (
                <li key={l.to + l.label}><Link to={l.to}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <Link to={item.to} className="menu__overview">
          Go to {item.label} <Icon name="arrow" />
        </Link>
      </div>
    </li>
  );
}

export default function Header() {
  const [drawer, setDrawer] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const { pathname, hash } = useLocation();
  const navRef = useRef(null);

  // Close menus on navigation.
  useEffect(() => {
    setDrawer(false);
    setOpenMenu(null);
  }, [pathname, hash]);

  // Escape and outside clicks close dropdowns.
  useEffect(() => {
    const onKey = e => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setDrawer(false);
      }
    };
    const onClick = e => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", drawer);
  }, [drawer]);

  return (
    <header className="site-header">
      <div className="container site-header__top">
        <Brand />
        <div className="site-header__tools">
          <a href={pharmacy.phoneHref} className="tool-link">
            <Icon name="phone" />
            <span><small>Call us</small>{pharmacy.phone}</span>
          </a>
          <a href={portalUrl} className="tool-link tool-link--login" target="_blank" rel="noopener noreferrer">
            <Icon name="user" />
            <span>Patient login</span>
          </a>
          <Button href={bookingUrl} className="site-header__book">Book appointment</Button>
          <button
            className="drawer-toggle"
            aria-expanded={drawer}
            aria-controls="main-menu"
            onClick={() => setDrawer(d => !d)}
          >
            <Icon name={drawer ? "close" : "menu"} />
            <span>{drawer ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>
      <nav ref={navRef} id="main-menu" className={`menu ${drawer ? "is-open" : ""}`} aria-label="Main">
        <ul className="container menu__list">
          {mainNav.map(item => (
            <MenuItem
              key={item.to}
              item={item}
              open={openMenu === item.to}
              onOpen={() => setOpenMenu(item.to)}
              onClose={() => setOpenMenu(m => (m === item.to ? null : m))}
            />
          ))}
        </ul>
        <div className="menu__drawer-extra">
          <Button href={bookingUrl} block>Book appointment</Button>
          <Button href={portalUrl} variant="secondary" icon="user" block>Patient login</Button>
          <Button href={pharmacy.phoneHref} variant="secondary" icon="phone" block>Call {pharmacy.phone}</Button>
        </div>
      </nav>
    </header>
  );
}
