import { clinic } from "../../data/clinic";

export default function ErrorNote({ children }) {
  return (
    <p className="error-note" role="alert">
      {children} Please try again, or call us on <a href={clinic.phoneHref}>{clinic.phone}</a>.
    </p>
  );
}
