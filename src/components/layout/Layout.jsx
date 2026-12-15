import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import HighlightBar from "./HighlightBar";
import Header from "./Header";
import Footer, { PrescriptionStrip } from "./Footer";
import { Icon } from "../ui/Icon";
import { bookingUrl } from "../../config/integrations";
import { pharmacy } from "../../config/pharmacy";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);
  return null;
}

/** Bottom bar on small screens: the three actions patients need most, on every page. */
function MobileActions() {
  return (
    <nav className="mobile-actions" aria-label="Quick actions">
      <a href={bookingUrl} target="_blank" rel="noopener noreferrer"><Icon name="calendar" />Book</a>
      <Link to="/prescriptions"><Icon name="rx" />Prescriptions</Link>
      <a href={pharmacy.phoneHref}><Icon name="phone" />Call</a>
    </nav>
  );
}

export default function Layout() {
  return (
    <>
      <ScrollManager />
      <a href="#main" className="skip-link">Skip to content</a>
      <HighlightBar />
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <PrescriptionStrip />
      <Footer />
      <MobileActions />
    </>
  );
}
