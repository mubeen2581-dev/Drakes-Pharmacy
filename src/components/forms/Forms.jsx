import Button from "../ui/Button";
import Field, { Checkbox, FormStatus } from "./Field";
import { isEmail, isPhone, useForm } from "./useForm";
import { sendContactMessage, sendNominationRequest, sendRepeatRequest } from "../../api";
import { pharmacy } from "../../config/pharmacy";

const required = (v, keys, msgs) => {
  const e = {};
  keys.forEach(k => {
    if (!String(v[k] ?? "").trim()) e[k] = msgs[k];
  });
  return e;
};

/* ---------------- Nomination request ---------------- */
const nominationInitial = { name: "", dob: "", postcode: "", phone: "", email: "", gpPractice: "", consent: false };

export function NominationForm() {
  const form = useForm(
    nominationInitial,
    v => {
      const e = required(v, ["name", "dob", "postcode", "phone"], {
        name: "Enter your full name.",
        dob: "Enter your date of birth.",
        postcode: "Enter your postcode.",
        phone: "Enter a phone number so we can confirm.",
      });
      if (v.phone && !isPhone(v.phone)) e.phone = "Enter a valid UK phone number.";
      if (v.email && !isEmail(v.email)) e.email = "Enter a valid email address, or leave it blank.";
      if (!v.consent) e.consent = "Please confirm you'd like us to be your nominated pharmacy.";
      return e;
    },
    sendNominationRequest
  );
  return (
    <form className="form" onSubmit={form.onSubmit} noValidate>
      <h2>Nomination request</h2>
      <p className="form__intro">We'll set up the nomination on the NHS system and call or text to confirm.</p>
      <Field form={form} name="name" label="Full name" autoComplete="name" />
      <div className="form__row">
        <Field form={form} name="dob" label="Date of birth" type="date" autoComplete="bday" />
        <Field form={form} name="postcode" label="Postcode" autoComplete="postal-code" />
      </div>
      <div className="form__row">
        <Field form={form} name="phone" label="Phone" type="tel" autoComplete="tel" />
        <Field form={form} name="email" label="Email" type="email" autoComplete="email" optional />
      </div>
      <Field form={form} name="gpPractice" label="GP practice" optional hint="Helps us find your record faster." />
      <Checkbox form={form} name="consent">
        I'd like {pharmacy.name} to be my nominated pharmacy for NHS electronic prescriptions.
      </Checkbox>
      <Button type="submit" size="lg" block disabled={form.status === "sending"}>
        {form.status === "sending" ? "Sending…" : "Send nomination request"}
      </Button>
      <FormStatus status={form.status} sent="Thank you. We've received your request and will be in touch to confirm your nomination." />
    </form>
  );
}

/* ---------------- Repeat prescription request ---------------- */
const repeatInitial = { name: "", dob: "", phone: "", email: "", gpPractice: "", items: "", fulfilment: "Collect from the pharmacy", notes: "" };

export function RepeatForm() {
  const fulfilment = ["Collect from the pharmacy"];
  if (pharmacy.prescriptions.delivery !== false) fulfilment.push("Home delivery (if available in my area)");
  const form = useForm(
    repeatInitial,
    v => {
      const e = required(v, ["name", "dob", "phone", "gpPractice", "items"], {
        name: "Enter your full name.",
        dob: "Enter your date of birth.",
        phone: "Enter a phone number.",
        gpPractice: "Enter your GP practice.",
        items: "List the medicines you need.",
      });
      if (v.phone && !isPhone(v.phone)) e.phone = "Enter a valid UK phone number.";
      if (v.email && !isEmail(v.email)) e.email = "Enter a valid email address, or leave it blank.";
      return e;
    },
    sendRepeatRequest
  );
  return (
    <form className="form" onSubmit={form.onSubmit} noValidate>
      <h2>Repeat prescription request</h2>
      <p className="form__intro">Only include medicines on your repeat list. We'll request them from your GP practice.</p>
      <Field form={form} name="name" label="Full name" autoComplete="name" />
      <div className="form__row">
        <Field form={form} name="dob" label="Date of birth" type="date" autoComplete="bday" />
        <Field form={form} name="phone" label="Phone" type="tel" autoComplete="tel" />
      </div>
      <div className="form__row">
        <Field form={form} name="email" label="Email" type="email" autoComplete="email" optional />
        <Field form={form} name="gpPractice" label="GP practice" />
      </div>
      <Field form={form} name="items" label="Medicines needed" as="textarea" hint="Name and strength as shown on your repeat slip, one per line." />
      <Field form={form} name="fulfilment" label="How would you like to receive them?" as="select" options={fulfilment} />
      <Field form={form} name="notes" label="Anything else we should know?" as="textarea" rows={2} optional />
      <Button type="submit" size="lg" block disabled={form.status === "sending"}>
        {form.status === "sending" ? "Sending…" : "Send repeat request"}
      </Button>
      <FormStatus
        status={form.status}
        sent="Thank you. We'll request your medicines from your GP practice and let you know when they're ready."
      />
    </form>
  );
}

/* ---------------- Contact ---------------- */
const topics = ["General enquiry", "Prescriptions", "NHS services", "Private services", "Travel clinic", "Feedback"];
const contactInitial = { name: "", email: "", phone: "", topic: topics[0], message: "" };

export function ContactForm() {
  const form = useForm(
    contactInitial,
    v => {
      const e = required(v, ["name", "message"], { name: "Enter your name.", message: "Tell us how we can help." });
      if (!isEmail(v.email)) e.email = "Enter a valid email address.";
      return e;
    },
    sendContactMessage
  );
  return (
    <form className="form" onSubmit={form.onSubmit} noValidate>
      <h2>Send us a message</h2>
      <p className="form__intro">Please don't use this form for urgent medical problems. Call us, NHS 111 or 999.</p>
      <div className="form__row">
        <Field form={form} name="name" label="Name" autoComplete="name" />
        <Field form={form} name="email" label="Email" type="email" autoComplete="email" />
      </div>
      <div className="form__row">
        <Field form={form} name="phone" label="Phone" type="tel" autoComplete="tel" optional />
        <Field form={form} name="topic" label="Topic" as="select" options={topics} />
      </div>
      <Field form={form} name="message" label="Message" as="textarea" />
      <Button type="submit" size="lg" block disabled={form.status === "sending"}>
        {form.status === "sending" ? "Sending…" : "Send message"}
      </Button>
      <FormStatus status={form.status} sent="Thank you. Your message has been sent and we'll reply soon." />
    </form>
  );
}
