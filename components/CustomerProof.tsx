import { Icon } from "./Icons";
import { EXPERIENCE, TESTIMONIAL } from "@/lib/content";
import { vars } from "@/lib/style";

export function ResultsSection() {
  return (
    <section className="section alt cv" id="results" aria-labelledby="results-title">
      <div className="wrap">
        <div className="head center reveal">
          <div className="eyebrow">Real marketing results</div>
          <h2 id="results-title">Better marketing. <span className="dim">Measurable impact.</span></h2>
        </div>
        {/* Verify original results, baselines, and permissions before publication. These are selected results, not a customer-wide average. */}
        <div className="stats">
          <article className="card stat spot reveal">
            <div className="stat-num"><span className="count" data-pre="+" data-to="60" data-suf="%">+60%</span></div>
            <h3>Qualified high-value leads</h3>
            <div className="cmp" role="img" aria-label="Qualified high-value leads, indexed: baseline 1.0 times, after 30 days 1.6 times">
              <div className="cmp-row"><span>Baseline</span><span className="bar"><i style={vars({ "--w": 0.625 })} /></span><b>1.0×</b></div>
              <div className="cmp-row hi"><span>After 30 days</span><span className="bar"><i style={vars({ "--w": 1 })} /></span><b>1.6×</b></div>
            </div>
          </article>
          <article className="card stat spot reveal" style={vars({ "--d": 1 })}>
            <div className="stat-num"><span className="pre">Up to</span><span className="count" data-to="30" data-suf="%">30%</span></div>
            <h3>Lower cost per opportunity</h3>
            <div className="cmp" role="img" aria-label="Cost per opportunity, indexed: before 1.0 times, with Zephra as low as 0.7 times">
              <div className="cmp-row"><span>Before</span><span className="bar"><i style={vars({ "--w": 1 })} /></span><b>1.0×</b></div>
              <div className="cmp-row hi"><span>With Zephra</span><span className="bar"><i style={vars({ "--w": 0.7 })} /></span><b>0.7×</b></div>
            </div>
          </article>
          <article className="card stat spot reveal" style={vars({ "--d": 2 })}>
            <div className="stat-num"><span className="count" data-to="70" data-suf="%">70%</span></div>
            <h3>Relevant leads generated</h3>
            <div className="dots" role="img" aria-label="70 of the first 100 leads were relevant">
              {Array.from({ length: 100 }, (_, k) => <i key={k} className={k < 70 ? "on" : undefined} style={vars({ "--k": k })} />)}
            </div>
            <p className="caption">70 of the first 100 leads · within 25 days</p>
          </article>
        </div>
        <p className="note">Selected reported campaign results. +60% measured over 30 days; 70% relevance among the first 100 leads within 25 days. Individual outcomes vary.</p>
      </div>
    </section>
  );
}

/* Testimonial (content in lib/content.ts — quote wording needs approval before publishing). */
export function TestimonialSection() {
  const t = TESTIMONIAL;
  return (
    <section className="section" id="proof" aria-labelledby="proof-title">
      <div className="wrap">
        <div className="head center reveal">
          <p className="eyebrow">Customer testimonial</p>
          <h2 id="proof-title">Hear from {t.name}, <span className="dim">{t.role}, {t.company}.</span></h2>
        </div>
        <figure className="t-card card spot reveal">
          <div className="t-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="t-photo" src={t.photo} alt={`Portrait of ${t.name}`} width={320} height={320} loading="lazy" decoding="async" />
            <span className="t-company"><Icon name="check" />{t.company}</span>
          </div>
          <div className="t-body">
            <span className="t-qmark" aria-hidden="true">“</span>
            <blockquote><p>{t.quote}</p></blockquote>
            <ul className="t-tags" aria-label="What they value">
              {t.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <figcaption className="t-attr">
              <span><strong>{t.name}</strong><span>{t.role} · {t.company}</span></span>
              <a className="link" href="/demo">See how Zephra could work for you <Icon name="arrow" className="fwd" /></a>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}

/* Co-founder experience: brands led and pipeline generated in prior roles. */
export function ExperienceSection() {
  const e = EXPERIENCE;
  return (
    <section className="section alt" id="experience" aria-labelledby="exp-title">
      <div className="wrap exp">
        <div className="exp-copy reveal">
          <p className="eyebrow">{e.eyebrow}</p>
          <h2 id="exp-title">{e.title}</h2>
          <div className="exp-stat">
            <span className="count" data-pre={e.stat.prefix} data-to={e.stat.value} data-suf={e.stat.suffix}>{e.stat.prefix}{e.stat.value}{e.stat.suffix}</span>
            <p>{e.statText}</p>
          </div>
        </div>
        <ul className="exp-brands" aria-label="Brands">
          {e.brands.map((b, j) => (
            <li key={b} className="exp-brand card spot reveal" style={vars({ "--d": j })}>
              <span className="exp-mono" aria-hidden="true">{b.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>
              <span className="exp-name">{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
