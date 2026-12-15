import { useDocumentTitle } from "../hooks/useDocumentTitle";
import Button from "../components/ui/Button";
import ServiceSearch from "../components/services/ServiceSearch";

export default function NotFound() {
  useDocumentTitle("Page not found");
  return (
    <section className="section">
      <div className="container narrow not-found">
        <p className="kicker">Page not found</p>
        <h1>We couldn't find that page</h1>
        <p>It may have moved, or the service may not be available at this pharmacy. Try searching instead.</p>
        <ServiceSearch />
        <div className="actions actions--center">
          <Button to="/" variant="secondary">Back to home</Button>
          <Button to="/private-services" variant="secondary">All services</Button>
        </div>
      </div>
    </section>
  );
}
