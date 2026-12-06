"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import { LINKS, SCENARIOS } from "@/lib/content";
import { restartClass, tabKeys, useTabIndicator, vars } from "@/lib/client";

export default function ScenarioExplorer() {
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const [i, setI] = useState(0);

  /* "Review evidence" in the hero feed (and any [data-sc] link) opens a scenario. */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLElement>("[data-sc]");
      if (a) setI(Number(a.dataset.sc));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    restartClass(panelRef.current, "swap");
  }, [i]);

  useTabIndicator(listRef, i);
  const s = SCENARIOS[i];
  const max = Math.max(...s.key.v);
  const hl = new Set(s.highlight.map(([r, c]) => `${r},${c}`));

  return (
    <section className="section" id="intelligence" aria-labelledby="intel-title">
      <div className="wrap">
        <div className="head reveal">
          <p className="eyebrow">Beyond the click</p>
          <h2 id="intel-title">More leads mean little if they don’t become business.</h2>
          <p className="lead">Zephra connects campaign performance with lead quality and sales outcomes to decide what to improve next — even before a sale closes.</p>
        </div>
        <div className="card sc reveal">
          <div className="sc-tabs" ref={listRef} role="tablist" aria-label="Illustrative optimisation examples">
            <i className="tab-ind" aria-hidden="true" />
            {SCENARIOS.map((sc, j) => (
              <button key={sc.tab} ref={(el) => { tabRefs.current[j] = el; }} className="sc-tab" id={`sct${j}`} role="tab" type="button"
                aria-selected={j === i} aria-controls="scPanel" tabIndex={j === i ? 0 : -1}
                onClick={() => setI(j)} onKeyDown={tabKeys(j, SCENARIOS.length, setI, (n) => tabRefs.current[n]?.focus())}>
                {sc.tab}
              </button>
            ))}
          </div>
          <div className="sc-body" id="scPanel" ref={panelRef} role="tabpanel" aria-labelledby={`sct${i}`} tabIndex={0}>
            <div>
              <div className="sc-tag">{s.tag}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="next"><Icon name="arrow" /><span>{s.action}</span></div>
            </div>
            <div>
              <div className="key">
                <header><span>{s.key.label}</span><span>{s.key.note}</span></header>
                {[0, 1].map((j) => (
                  <div className={`krow${j === s.key.best ? " best" : ""}`} key={j}>
                    <span>{s.cols[j + 1]}</span>
                    <span className="bar"><i style={vars({ "--w": `${(s.key.v[j] / max) * 100}%` })} /></span>
                    <b>{s.key.f[j]}</b>
                  </div>
                ))}
              </div>
              <table>
                <caption className="sr-only">{s.title} Sample data.</caption>
                <thead><tr>{s.cols.map((c) => <th scope="col" key={c}>{c}</th>)}</tr></thead>
                <tbody>
                  {s.rows.map((r, ri) => (
                    <tr key={r[0]}>
                      <th scope="row">{r[0]}</th>
                      {[1, 2].map((ci) => <td key={ci} className={hl.has(`${ri},${ci}`) ? "top" : undefined}>{r[ci]}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="sc-foot">Illustrative data, not a customer case study or a performance guarantee.</div>
        </div>
        <p className="after-note reveal">
          Start with team feedback or connect CRM signals where available.{" "}
          <a className="link" href={LINKS.howItWorks}>See how sales feedback guides decisions <Icon name="arrow" className="fwd" /></a>
        </p>
      </div>
    </section>
  );
}
