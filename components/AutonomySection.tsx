import { Icon } from "./Icons";
import { DECISIONS, LINKS } from "@/lib/content";
import { vars } from "@/lib/style";

export default function AutonomySection() {
  return (
    <section className="section inverse ctl-sec cv" id="control" aria-labelledby="control-title">
      <div className="wrap">
        <div className="ctl">
          <div className="reveal">
            <div className="eyebrow">Autonomy with accountability</div>
            <h2 id="control-title">Let AI do the work.<br /><span className="dim">Keep the decisions that matter.</span></h2>
            <p className="lead">Zephra monitors performance, weighs the evidence and decides when to act — within the boundaries you set.</p>
          </div>
          <div className="dec-grid">
            {DECISIONS.map((x, j) => (
              <article key={x.tag} className="dec spot reveal" style={vars({ "--c": x.color, "--cs": x.soft, "--d": j })}>
                <div className="dec-top"><span className="ev-ico" aria-hidden="true"><Icon name={x.icon} /></span><span className="tag">{x.tag}</span></div>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="bounds reveal">
          <div><h3>Your marketing. Your rules. Your accounts.</h3><p>Review decisions and revoke account access anytime.</p></div>
          <ul aria-label="Customer controls">
            {["Spending limits", "Approval rules", "Account permissions", "Change boundaries"].map((t) => <li key={t}><Icon name="check" />{t}</li>)}
          </ul>
          <a className="link" href={LINKS.security}>Explore trust and security <Icon name="arrow" className="fwd" /></a>
        </div>
      </div>
    </section>
  );
}

/* Placeholder — replace with an approved testimonial before publishing. */
