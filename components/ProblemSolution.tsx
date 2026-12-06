import { Icon } from "./Icons";
import { CHALLENGES } from "@/lib/content";
import { vars } from "@/lib/style";

export default function ProblemSolution() {
  return (
    <section className="section alt cv" id="challenges" aria-labelledby="ch-title">
      <div className="wrap">
        <div className="head reveal"><div className="eyebrow">Choose your next step</div><h2 id="ch-title">Where can Zephra help you?</h2></div>
        <div className="ch-grid">
          {CHALLENGES.map((c, j) => (
            <article key={c.title} className="card ch spot reveal" style={vars({ "--d": j % 2 })}>
              <span className="tile" aria-hidden="true"><Icon name={c.icon} /></span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <a className="link" href={c.href}>{c.cta} <Icon name="arrow" className="fwd" /></a>
              {c.note && <small>{c.note}</small>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
