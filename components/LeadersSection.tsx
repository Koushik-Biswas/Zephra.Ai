import { Icon } from "./Icons";
import { LEADERS, LINKS } from "@/lib/content";
import { vars } from "@/lib/style";

/* Executive audience: what CMOs, CFOs and founders each get from Zephra. Server-rendered for SEO. */
export default function LeadersSection() {
  const L = LEADERS;
  return (
    <section className="section inverse leaders-sec" id="leaders" aria-labelledby="leaders-title">
      <div className="wrap">
        <div className="head center reveal">
          <p className="eyebrow">{L.eyebrow}</p>
          <h2 id="leaders-title">{L.title}</h2>
          <p className="lead">{L.lead}</p>
        </div>
        <div className="leaders">
          {L.roles.map((r, j) => (
            <article key={r.id} className="leader spot reveal" style={vars({ "--d": j })} aria-labelledby={`leader-${r.id}`}>
              <p className="leader-role"><span className="tile" aria-hidden="true"><Icon name={r.icon} /></span>{r.role}</p>
              <h3 id={`leader-${r.id}`}>{r.title}</h3>
              <div className="leader-metric">
                {r.metric.lead && <span className="pre">{r.metric.lead}</span>}
                <span className="count" data-pre={r.metric.prefix} data-to={r.metric.value} data-suf={r.metric.suffix}>
                  {r.metric.prefix}{r.metric.value}{r.metric.suffix}
                </span>
                <span className="leader-metric-label">{r.metricLabel}</span>
              </div>
              <ul className="leader-points">
                {r.points.map((p) => <li key={p}><Icon name="check" />{p}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="leaders-cta reveal">
          <div className="actions">
            <a className="btn btn-primary" href={LINKS.demo}>Book a 30-minute demo <Icon name="arrow" /></a>
            <a className="btn btn-ghost" href={LINKS.signup}>Run a free assessment</a>
          </div>
          <p className="note">{L.note}</p>
        </div>
      </div>
    </section>
  );
}
