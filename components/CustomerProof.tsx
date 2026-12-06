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

/* Placeholder — replace with an approved testimonial before publishing. */
export function TestimonialSection() {
  return (
    <section className="section cv" id="proof" aria-labelledby="proof-title">
      <div className="wrap">
        <div className="head center reveal"><div className="eyebrow">Customer testimonial</div><h2 id="proof-title">Hear from Klüber Lubrication.</h2></div>
        <figure className="card quote reveal">
          <span className="qmark" aria-hidden="true">“</span>
          <blockquote>[Approved customer testimonial to be added]</blockquote>
          <figcaption className="q-attr">
            <div className="who"><span className="avatar" aria-hidden="true">KL</span><div><strong>Klüber Lubrication</strong><p>[Name · Designation]</p></div></div>
            <span className="draft">Reserved space · not for publication yet</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
