import { useState } from "react";

/**
 * Small form state helper: values, per-field errors, and submit status.
 * `validate(values)` returns an object of { field: message }.
 */
export function useForm(initial, validate, send) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onChange = e => {
    const { name, value, type, checked } = e.target;
    setValues(v => ({ ...v, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async e => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      e.target.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await send(values);
      setStatus("sent");
      setValues(initial);
    } catch {
      setStatus("error");
    }
  };

  return { values, errors, status, onChange, onSubmit };
}

export const isEmail = v => /^\S+@\S+\.\S+$/.test(v);
export const isPhone = v => v.replace(/[^\d]/g, "").length >= 10;
