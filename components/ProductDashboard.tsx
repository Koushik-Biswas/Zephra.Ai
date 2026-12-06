"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import WorkflowStages from "./WorkflowStages";
import { LINKS, STAGES } from "@/lib/content";
import { restartClass, useAutoAdvance, useInView, usePageVisible, useReducedMotion, vars } from "@/lib/client";

/* Interactive product preview: six workflow stages driving an animated sample dashboard. */
export default function ProductDashboard() {
  const boxRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const decRef = useRef<HTMLElement>(null);
  const first = useRef(true);
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();
  const inView = useInView(boxRef, 0.3);
  const [cur, setCur] = useState(0);
  const [auto, setAuto] = useState(true);
  const [userDriven, setUserDriven] = useState(false);
  const running = auto && !reduced && inView && pageVisible;
  useAutoAdvance(running, 5600, cur, setCur, STAGES.length);

  const pick = (n: number) => { setUserDriven(true); setCur(n); setAuto(false); };

  /* Deep links: any [data-stage] link (mega menu, drawer, architecture cards) opens that stage. */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLElement>("[data-stage]");
      if (a) { setUserDriven(true); setCur(Number(a.dataset.stage)); setAuto(false); }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  /* Dashboard transition on every stage change; keep the active pill in view on narrow screens. */
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    restartClass(mainRef.current, "swap");
    restartClass(decRef.current, "swap");
    const list = boxRef.current?.querySelector<HTMLElement>(".dtabs");
    const b = list?.querySelectorAll<HTMLElement>('[role="tab"]')[cur];
    if (list && b && list.scrollWidth > list.clientWidth + 2) {
      list.scrollTo({ left: b.offsetLeft - (list.clientWidth - b.offsetWidth) / 2, behavior: reduced ? "auto" : "smooth" });
    }
  }, [cur, reduced]);

  const s = STAGES[cur];
  const showPause = auto && !reduced;
  const label = showPause ? "Pause autoplay" : "Play autoplay";
  const live = userDriven ? "polite" : "off";

  return (
    <section className="section" id="product-demo" aria-labelledby="demo-title">
      <div className="wrap">
        <div className="head center reveal">
          <p className="eyebrow">See AI campaign management in action</p>
          <h2 id="demo-title">From business goal <span className="dim">to the next decision.</span></h2>
          <p className="lead">Walk through an example workflow — strategy, creative, landing page, launch, tracking and optimisation — with Zephra&apos;s next move at every step.</p>
        </div>
        <div className="reveal" ref={boxRef}>
          <WorkflowStages active={cur} playing={running} onPick={pick} />
          <div className="win app">
            <div className="win-bar">
              <span className="wdots" aria-hidden="true"><i /><i /><i /></span>
              <strong>zephra / Growth workspace <span className="crumb">/ {s.label}</span></strong>
              <span className="win-tag">Interactive concept · sample data</span>
              <button className="icon-btn sm" type="button" aria-label={label} title={label} onClick={() => setAuto(!showPause)}>
                <Icon name={showPause ? "pause" : "play"} />
              </button>
            </div>
            <div className="app-body" id="demoPanel" role="tabpanel" aria-labelledby={`dtab${cur}`}>
              <div className="app-main" ref={mainRef} aria-live={live}>
                <div className="work-head">
                  <div>
                    <p className="ctx">Illustrative campaign · Industrial services</p>
                    <p className="work-title">{s.title}</p>
                    <p>{s.desc}</p>
                  </div>
                  <span className="status"><span className="pulse" aria-hidden="true" />{s.status}</span>
                </div>
                <div className="metrics">
                  {s.metrics.map((m, j) => (
                    <div className="metric" key={j}><span>{m[0]}</span><strong>{m[1]}</strong><small>{m[2]}</small></div>
                  ))}
                </div>
                <div className="viz">
                  <div className="viz-head"><span>{s.viztitle}</span><span>{s.viztag}</span></div>
                  <div>
                    {s.bars.map((b, j) => (
                      <div className="vbar" key={j}>
                        <span>{b[0]}</span>
                        <span className="bar"><i style={vars({ "--w": `${b[1]}%` })} /></span>
                        <b>{s.vals ? s.vals[j] : ""}</b>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <aside className="app-dec" ref={decRef} aria-live={live} aria-label="Zephra's next move">
                <p className="ctx">Zephra&apos;s next move</p>
                <p className="dec-title">{s.decision}</p>
                <p>{s.detail}</p>
                <div className="rule"><Icon name="check" /><span>{s.rule}</span></div>
                <div className="rule"><Icon name="arrow" /><span>{s.next}</span></div>
              </aside>
            </div>
            <div className="app-foot">
              <span><span className="pulse" aria-hidden="true" />Example workflow — no live accounts connected</span>
              <span>Strategy → execution → learning</span>
            </div>
          </div>
          <div className="showlinks">
            <a className="link" href={LINKS.product}>Explore product capabilities <Icon name="arrow" className="fwd" /></a>
            <a className="link" href={LINKS.howItWorks}>How Zephra works <Icon name="arrow" className="fwd" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
