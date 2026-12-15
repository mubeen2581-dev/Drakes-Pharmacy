import { useId } from "react";

/** Labelled input/select/textarea with hint and error wiring. Pass the control as `as`. */
export default function Field({ label, name, form, as = "input", hint, options, optional, className = "", ...rest }) {
  const id = useId();
  const error = form.errors[name];
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  const common = {
    id,
    name,
    value: form.values[name],
    onChange: form.onChange,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    ...rest,
  };
  let control;
  if (as === "select") {
    control = (
      <select {...common}>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    );
  } else if (as === "textarea") {
    control = <textarea rows={4} {...common} />;
  } else {
    control = <input {...common} />;
  }
  return (
    <div className={`field ${error ? "has-error" : ""} ${className}`}>
      <label htmlFor={id}>
        {label}
        {optional && <span className="field__opt"> (optional)</span>}
      </label>
      {hint && <p className="field__hint" id={`${id}-hint`}>{hint}</p>}
      {control}
      {error && <p className="field__error" id={`${id}-err`}>{error}</p>}
    </div>
  );
}

export function Checkbox({ name, form, children }) {
  const id = useId();
  const error = form.errors[name];
  return (
    <div className={`field field--check ${error ? "has-error" : ""}`}>
      <input
        type="checkbox"
        id={id}
        name={name}
        checked={form.values[name]}
        onChange={form.onChange}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
      />
      <label htmlFor={id}>{children}</label>
      {error && <p className="field__error" id={`${id}-err`}>{error}</p>}
    </div>
  );
}

export function FormStatus({ status, sent }) {
  if (status === "sent") return <div className="form__ok" role="status">{sent}</div>;
  if (status === "error")
    return <div className="form__err" role="alert">Sorry, something went wrong. Please try again, or give us a call.</div>;
  return null;
}
