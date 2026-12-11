export default function Spinner({ label = "Loading" }) {
  return (
    <div className="spinner" role="status">
      <span className="spinner__dot" />
      <span className="sr-only">{label}…</span>
    </div>
  );
}
