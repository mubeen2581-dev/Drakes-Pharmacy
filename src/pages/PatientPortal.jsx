import { portalUrl, bookingUrl } from "../config/integrations";
import { pharmacy } from "../config/pharmacy";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import Button from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import { PageHeader } from "../components/ui/Bits";

const features = [
  { icon: "calendar", title: "Appointments", text: "Book, view, move or cancel your appointments." },
  { icon: "clipboard", title: "Consultation & consent forms", text: "Complete forms before your visit, so your appointment runs smoothly." },
  { icon: "file", title: "Documents & results", text: "See test results, letters and vaccination certificates we've shared with you." },
  { icon: "card", title: "Payments", text: "View and pay payment requests securely through NYMO Payments." },
  { icon: "chat", title: "Follow-up", text: "Aftercare information and follow-up appointments in one place." },
];

export default function PatientPortal() {
  useDocumentTitle("Patient portal");
  return (
    <>
      <PageHeader crumbs={[{ label: "Patient portal" }]} kicker="Patient portal" title="Manage your care online">
        <p className="page-header__lead">
          Your {pharmacy.name} patient portal, powered by NYMO Clinic, keeps your private appointments, forms, results
          and payments together in one secure place.
        </p>
        <div className="actions">
          <Button href={portalUrl} size="lg" icon="user">Log in to the portal</Button>
          <Button href={bookingUrl} size="lg" variant="secondary">Book appointment</Button>
        </div>
      </PageHeader>
      <section className="section section--tight">
        <div className="container grid grid--3">
          {features.map(f => (
            <div key={f.title} className="info-card">
              <Icon name={f.icon} />
              <h2>{f.title}</h2>
              <p>{f.text}</p>
            </div>
          ))}
          <div className="info-card info-card--plain">
            <h2>New patient?</h2>
            <p>Your account is created when you first book or complete an assessment with us. You'll get an email to set it up.</p>
          </div>
        </div>
        <p className="container note">
          The portal is for private services. NHS consultations, such as Pharmacy First, are recorded through the NHS
          systems and shared with your GP practice.
        </p>
      </section>
    </>
  );
}
