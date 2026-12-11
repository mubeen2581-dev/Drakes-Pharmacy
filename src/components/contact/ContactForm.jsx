import { useState } from "react";
import { sendContactMessage } from "../../api";
import Button from "../ui/Button";

const empty = { name: "", email: "", type: "General enquiry", message: "" };
const types = ["General enquiry", "Travel clinic", "Vaccinations", "Clinical treatment"];

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Please enter a valid email address.";
  if (v.message.trim().length < 5) e.message = "Please tell us how we can help.";
  return e;
}

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const update = e => {
    const { name, value } = e.target;
    setValues(v => ({ ...v, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: undefined }));
  };

  const submit = async e => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("sending");
    try {
      await sendContactMessage(values);
      setStatus("sent");
      setValues(empty);
    } catch {
      setStatus("error");
    }
  };

  const field = (name, label, input) => (
    <label className={errors[name] ? "has-error" : undefined}>
      {label}
      {input}
      {errors[name] && <span className="field-error">{errors[name]}</span>}
    </label>
  );

  return (
    <form className="form" onSubmit={submit} noValidate>
      <h3>Send us a message</h3>
      <div className="form__row">
        {field("name", "Name", <input name="name" value={values.name} onChange={update} placeholder="Your name" autoComplete="name" />)}
        {field("email", "Email", <input name="email" type="email" value={values.email} onChange={update} placeholder="you@example.com" autoComplete="email" />)}
      </div>
      {field(
        "type",
        "Enquiry type",
        <select name="type" value={values.type} onChange={update}>
          {types.map(t => <option key={t}>{t}</option>)}
        </select>
      )}
      {field("message", "Message", <textarea name="message" rows={4} value={values.message} onChange={update} placeholder="How can we help?" />)}
      <Button type="submit" size="lg" block disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </Button>
      {status === "sent" && <p className="form__ok" role="status">Thank you, your message has been sent. We'll be in touch soon.</p>}
      {status === "error" && <p className="form__err" role="alert">Sorry, something went wrong. Please try again or give us a call.</p>}
    </form>
  );
}
