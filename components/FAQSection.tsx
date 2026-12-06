import { Icon } from "./Icons";
import { FAQS, LINKS } from "@/lib/content";
import { vars } from "@/lib/style";

export default function FAQSection() {
  return (
    <section className="section alt cv" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq">
        <div className="faq-side reveal">
          <div className="eyebrow">Before you get started</div>
          <h2 id="faq-title">Is Zephra right for you?</h2>
          <p className="lead">Built for businesses where customer acquisition goes beyond the first visit: enquiries, quotes, consultations, appointments and longer sales journeys.</p>
          <a className="link" href={LINKS.industries}>Explore industry use cases <Icon name="arrow" className="fwd" /></a>
          <div className="card price-box">
            <strong>Fixed monthly subscription.</strong>
            <p>Ad spend is separate.</p>
            <a className="link" href={LINKS.pricing}>View pricing <Icon name="arrow" className="fwd" /></a>
          </div>
        </div>
        <div className="faq-list reveal" style={vars({ "--d": 1 })}>
          {FAQS.map(([q, a]) => (
            <details key={q}><summary>{q}<span className="pm" aria-hidden="true" /></summary><p>{a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
