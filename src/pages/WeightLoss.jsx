import { getService } from "../data/catalogue";
import { actionsFor } from "../config/integrations";
import { pharmacy } from "../config/pharmacy";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { ActionButtons } from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import { CheckList, FaqList, PageHeader, Price, SectionHeading } from "../components/ui/Bits";
import NotFound from "./NotFound";

const faqs = [
  {
    q: "Am I eligible?",
    a: "Treatment is usually suitable for adults with a BMI of 30 or more, or 27 or more with a weight-related condition such as high blood pressure or type 2 diabetes. Our prescriber checks your medical history to make sure it's safe for you.",
  },
  {
    q: "What if I'm not suitable for treatment?",
    a: "We'll explain why and talk through other options, including diet and activity support, or speaking to your GP.",
  },
  {
    q: "How long does the programme last?",
    a: "It's ongoing, with regular reviews. We check your progress, side effects and dose at each follow-up and agree the next step together.",
  },
  {
    q: "Can I stop at any time?",
    a: "Yes. Talk to us first so we can advise you on stopping safely and keeping the weight off.",
  },
];

export default function WeightLoss() {
  useDocumentTitle("Weight loss");
  const service = getService("weight-loss");
  if (!service) return <NotFound />;
  const actions = actionsFor({ ...service, action: "assessment" });

  return (
    <>
      <PageHeader crumbs={[{ label: "Weight Loss" }]} kicker="Weight management" title="A weight-loss programme with real support"
        aside={<img className="page-header__img" src={service.image.src} alt={service.image.alt} />}
      >
        <p className="page-header__lead">
          Clinically supervised treatment, regular check-ins and practical advice, from a local pharmacy team you can
          talk to face to face.
        </p>
        <div className="page-header__meta">
          <Price value={service.price} fallback="Prices confirmed after your assessment" />
        </div>
        <ActionButtons actions={actions} size="lg" />
      </PageHeader>

      <section className="section section--tight" aria-labelledby="wl-how">
        <div className="container">
          <SectionHeading kicker="How the programme works" title="From assessment to ongoing support" id="wl-how" />
          <ol className="journey journey--4">
            <li>
              <span className="journey__n">1</span>
              <h3>Start your assessment</h3>
              <p>Answer questions online about your health, weight and medical history. It takes about 10 minutes.</p>
            </li>
            <li>
              <span className="journey__n">2</span>
              <h3>Clinical review</h3>
              <p>Our prescriber reviews your answers and checks treatment is safe and suitable for you.</p>
            </li>
            <li>
              <span className="journey__n">3</span>
              <h3>Appointment &amp; treatment</h3>
              <p>We check your weight and blood pressure in person, and start treatment if it's right for you.</p>
            </li>
            <li>
              <span className="journey__n">4</span>
              <h3>Follow-up</h3>
              <p>Regular weigh-ins and reviews in the pharmacy or online, adjusting your plan as you go.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="wl-suit">
        <div className="container two-col">
          <div>
            <p className="kicker">Initial assessment &amp; suitability</p>
            <h2 id="wl-suit">Is the programme right for me?</h2>
            <p>{service.whoFor}</p>
            <p>
              Treatment isn't suitable for everyone, for example during pregnancy or with certain medical conditions.
              Our prescriber will look at your full history before recommending anything, and will always tell you if
              another option would suit you better.
            </p>
          </div>
          <div>
            <p className="kicker">Treatment &amp; support options</p>
            <h2>What you could be offered</h2>
            <CheckList
              items={[
                "Prescription weight-loss treatment, where clinically suitable",
                "Personalised diet and activity advice",
                "Help managing side effects",
                "Support to keep the weight off long term",
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="wl-price">
        <div className="container two-col">
          <div className="price-panel">
            <p className="kicker">Prices &amp; what's included</p>
            <h2 id="wl-price">Clear pricing, agreed up front</h2>
            <p className="price-panel__value">
              <Price value={service.price} fallback="Prices are confirmed after your assessment" />
            </p>
            <CheckList items={service.includes} />
            <p className="note">Payment requests are sent securely through NYMO Payments, and you can view them in your patient portal.</p>
          </div>
          <div>
            <p className="kicker">Follow-up appointments</p>
            <h2>You're not on your own</h2>
            <p>
              Weight loss is easier with someone in your corner. At each follow-up we record your progress, check how
              you're getting on with treatment and agree your next step.
            </p>
            <ul className="inline-points inline-points--stack">
              <li><Icon name="calendar" /> Regular reviews, booked at times that suit you</li>
              <li><Icon name="scale" /> Weigh-ins in our private consultation room</li>
              <li><Icon name="chat" /> Questions answered by phone between visits: {pharmacy.phone}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="wl-faq">
        <div className="container narrow">
          <h2 id="wl-faq">Common questions</h2>
          <FaqList items={faqs} />
          <ActionButtons actions={actions} className="actions--center" />
        </div>
      </section>
    </>
  );
}
