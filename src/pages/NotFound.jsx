import Button from "../components/ui/Button";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Page not found");
  return (
    <section className="section not-found">
      <div className="container">
        <span className="not-found__code">404</span>
        <h1>We couldn't find that page</h1>
        <p className="lead">It may have moved. Browse our services, or get in touch and our team will point you in the right direction.</p>
        <div className="hero__cta">
          <Button to="/services" arrow>View our services</Button>
          <Button to="/contact" variant="ghost">Contact us</Button>
        </div>
      </div>
    </section>
  );
}
