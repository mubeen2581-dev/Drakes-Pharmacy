import { Link } from "react-router-dom";
import { pharmacy } from "../config/pharmacy";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import Button from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import { CheckList, FaqList, PageHeader, Steps } from "../components/ui/Bits";
import { NominationForm, RepeatForm } from "../components/forms/Forms";

const rxCrumb = { label: "Prescriptions", to: "/prescriptions" };

function CollectionDelivery() {
  const { delivery, deliveryArea, collectionNote } = pharmacy.prescriptions;
  return (
    <div className="grid grid--2">
      <div className="info-card">
        <Icon name="store" />
        <h3>Collection</h3>
        <p>{collectionNote}</p>
      </div>
      <div className="info-card">
        <Icon name="truck" />
        <h3>Delivery</h3>
        {delivery === true ? (
          <p>We deliver prescriptions{deliveryArea ? ` to ${deliveryArea}` : " locally"}. Ask us to set it up.</p>
        ) : delivery === false ? (
          <p>We don't currently offer delivery. Someone else can collect for you if you let us know.</p>
        ) : (
          <p>Ask us about home delivery in your area on <a href={pharmacy.phoneHref}>{pharmacy.phone}</a>.</p>
        )}
      </div>
    </div>
  );
}

export function Prescriptions() {
  useDocumentTitle("Prescriptions");
  return (
    <>
      <PageHeader crumbs={[{ label: "Prescriptions" }]} kicker="NHS prescriptions" title="Your prescriptions, made simple"
        aside={<img className="page-header__img" src="/images/pharmacist-counter.jpg" alt="A pharmacist chatting with a patient at the counter" />}
      >
        <p className="page-header__lead">
          Choose {pharmacy.name} for your NHS prescriptions and we'll take care of the rest, from requesting repeats to
          having them ready when you need them.
        </p>
      </PageHeader>

      <section className="section section--tight">
        <div className="container rx-cards">
          <article className="rx-card">
            <Icon name="rx" />
            <h2>Nominate us</h2>
            <p>Choose us as your pharmacy and your GP sends your NHS prescriptions straight to us electronically.</p>
            <Button to="/prescriptions/nominate" arrow>Nominate us</Button>
          </article>
          <article className="rx-card">
            <Icon name="repeat" />
            <h2>Repeat prescriptions</h2>
            <p>Already with us? Ask us to order your regular medicines from your GP practice.</p>
            <Button to="/prescriptions/repeat" variant="secondary" arrow>Request a repeat</Button>
          </article>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <h2>Collection and delivery</h2>
          <CollectionDelivery />
        </div>
      </section>
    </>
  );
}

export function Nominate() {
  useDocumentTitle("Nominate us");
  return (
    <>
      <PageHeader crumbs={[rxCrumb, { label: "Nominate us" }]} kicker="Prescriptions" title={`Nominate ${pharmacy.name}`}>
        <p className="page-header__lead">
          Nominating us means your GP practice sends your NHS prescriptions straight to us electronically. There's no
          paper to collect, and it's free.
        </p>
      </PageHeader>
      <div className="container form-page">
        <div className="form-page__copy">
          <h2>Why nominate us?</h2>
          <CheckList
            items={[
              "No trips to the surgery to pick up paper prescriptions",
              "We can request your repeats and have them ready",
              "A pharmacist who knows your medicines and history",
              "Easy access to our NHS and private services",
            ]}
          />
          <h2>How it works</h2>
          <Steps
            items={[
              "Fill in the short form. It takes about a minute.",
              "We record your nomination on the NHS system and confirm with you.",
              "From then on, your GP sends your prescriptions to us.",
            ]}
          />
          <p className="note">
            You can also nominate us yourself in the NHS App, or ask at the counter. You can change your nominated
            pharmacy at any time.
          </p>
        </div>
        <NominationForm />
      </div>
    </>
  );
}

export function Repeat() {
  useDocumentTitle("Repeat prescriptions");
  return (
    <>
      <PageHeader crumbs={[rxCrumb, { label: "Repeat prescriptions" }]} kicker="Prescriptions" title="Order a repeat prescription">
        <p className="page-header__lead">
          Ask us to request your regular medicines from your GP practice. Please allow a few working days for your
          GP to approve the request.
        </p>
      </PageHeader>
      <div className="container form-page">
        <div className="form-page__copy">
          <h2>How it works</h2>
          <Steps
            items={[
              "Send us the medicines you need using the form, or hand in your repeat slip.",
              "We request them from your GP practice.",
              "Once your GP approves them, we prepare your medicines and let you know when they're ready.",
            ]}
          />
          <h2>Collection and delivery</h2>
          <CollectionDelivery />
          <FaqList
            items={[
              { q: "Can I order through the NHS App instead?", a: `Yes. Order your repeats in the NHS App and, if ${pharmacy.name} is your nominated pharmacy, they'll come straight to us.` },
              { q: "I'm running out today. What should I do?", a: `Call us on ${pharmacy.phone}. In some cases we can provide an emergency supply.` },
            ]}
          />
          <p className="note">Not nominated us yet? <Link to="/prescriptions/nominate">Nominate us first</Link> so your prescriptions come straight here.</p>
        </div>
        <RepeatForm />
      </div>
    </>
  );
}
