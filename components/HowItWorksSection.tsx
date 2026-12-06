"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import { HOW_STEPS } from "@/lib/content";
import { restartClass, tabKeys, useAutoAdvance, useInView, usePageVisible, useReducedMotion, vars } from "@/lib/client";

/* Illustrative model for the animation (not customer data):
   step 4 moves a ₹6k test budget (10% of ₹60k) from Google to LinkedIn, the channel with better lead quality. */
const SHARE = [[0.6, 0.13, 0.27], [0.6, 0.13, 0.27], [0.6, 0.13, 0.27], [0.5, 0.13, 0.37]];
const QUALIFIED = [0.3, 0.12, 0.6];
const CHANNELS = [
  { name: "Google Ads", y: 90, tag: "MIXED QUALITY", tagColor: "var(--accent-text)", fill: "neutral" },
  { name: "Meta Ads", y: 200, tag: "MOSTLY UNQUALIFIED", tagColor: "var(--muted)", fill: "neutral" },
  { name: "LinkedIn Ads", y: 310, tag: "HIGH QUALITY ✓", tagColor: "var(--accent-text)", fill: "" },
];
const FUNNEL = [
  { name: "Leads", y: 110, fill: "neutral f-lead", gold: false },
  { name: "Qualified leads", y: 200, fill: "f-q", gold: false },
  { name: "Customers", y: 290, fill: "gold f-c", gold: true },
];
type Pt = [number, number];
type Curve = [Pt, Pt, Pt, Pt];
const IN: Curve[] = [[[168, 90], [216, 90], [216, 200], [264, 200]], [[168, 200], [200, 200], [232, 200], [264, 200]], [[168, 310], [216, 310], [216, 200], [264, 200]]];
const OUT: Curve[] = [[[376, 200], [414, 200], [414, 110], [452, 110]], [[376, 200], [400, 200], [428, 200], [452, 200]], [[376, 200], [414, 200], [414, 290], [452, 290]]];
const CTX: Curve = [[320, 62], [320, 90], [320, 118], [320, 144]];
const FEEDBACK: Curve = [[540, 318], [540, 386], [320, 386], [320, 256]];
const d = (c: Curve) => `M${c[0][0]} ${c[0][1]}C${c[1][0]} ${c[1][1]} ${c[2][0]} ${c[2][1]} ${c[3][0]} ${c[3][1]}`;
const bez = (P: Curve, t: number): Pt => {
  const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, e = t * t * t;
  return [a * P[0][0] + b * P[1][0] + c * P[2][0] + e * P[3][0], a * P[0][1] + b * P[1][1] + c * P[2][1] + e * P[3][1]];
};
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

type Particle = { k: "ctx" | "in" | "core" | "out" | "fb" | "done"; ch: number; dest: number; t: number; dur: number; cls: string; el: SVGCircleElement };

export default function HowItWorksSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<SVGGElement>(null);
  const funRefs = useRef<(SVGGElement | null)[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stepRef = useRef(0);
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();
  const inView = useInView(stageRef, 0.2);
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const [scrollMode, setScrollMode] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);
  stepRef.current = step;

  /* Desktop: scroll-driven storytelling (the diagram stays pinned, scrolling advances the steps).
     Phones and reduced-motion: tap or autoplay instead. */
  useEffect(() => {
    const m = matchMedia("(min-width: 961px)");
    const update = () => setScrollMode(m.matches && !reduced);
    update();
    m.addEventListener("change", update);
    return () => m.removeEventListener("change", update);
  }, [reduced]);
  useEffect(() => {
    const list = listRef.current;
    if (!scrollMode || !list || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: "-48% 0px -48% 0px" },
    );
    list.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, [scrollMode]);

  const centerStep = (n: number) =>
    listRef.current?.querySelectorAll("li")[n]?.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });

  /* Deep links from the Workflows menu: [data-how] opens a step. */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLElement>("[data-how]");
      if (!a) return;
      const n = Number(a.dataset.how);
      setStep(n);
      setAuto(false);
      if (scrollMode && document.getElementById("how")) { e.preventDefault(); centerStep(n); }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  });

  const autoRunning = auto && !reduced && inView && pageVisible && !scrollMode;
  useAutoAdvance(autoRunning, 6500, step, setStep, HOW_STEPS.length);

  /* Particle engine: plain rAF + SVG circles from a small pool; runs only while on screen. */
  useEffect(() => {
    const layer = layerRef.current;
    if (!layer || reduced || !inView || !pageVisible) return;
    const NS = "http://www.w3.org/2000/svg";
    const pool: SVGCircleElement[] = [];
    let parts: Particle[] = [];
    let raf = 0, last = 0, acc = 0;
    const take = () => {
      const c = pool.pop() ?? (document.createElementNS(NS, "circle") as SVGCircleElement);
      c.setAttribute("r", "4");
      layer.appendChild(c);
      return c;
    };
    const spawn = () => {
      const s = stepRef.current;
      if (s === 0) { parts.push({ k: "ctx", ch: 0, dest: 0, t: 0, dur: 1.1, cls: "p ctx", el: take() }); return; }
      const w = SHARE[s], r = Math.random();
      const ch = r < w[0] ? 0 : r < w[0] + w[1] ? 1 : 2;
      parts.push({ k: "in", ch, dest: 0, t: 0, dur: 1.05 + Math.random() * 0.25, cls: "p lead", el: take() });
    };
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      acc += dt;
      const s = stepRef.current;
      const every = s === 0 ? 0.55 : s === 3 ? 0.24 : 0.3;
      while (acc > every) { acc -= every; if (parts.length < 46) spawn(); }
      for (const p of parts) {
        p.t += dt / p.dur;
        let pt: Pt | null = null, op = 1;
        if (p.k === "ctx") {
          pt = bez(CTX, ease(Math.min(1, p.t)));
          op = p.t > 0.85 ? Math.max(0, (1 - p.t) / 0.15) : 1;
          if (p.t >= 1) p.k = "done";
        } else if (p.k === "in") {
          pt = bez(IN[p.ch], ease(Math.min(1, p.t)));
          if (p.t >= 1) { p.k = "core"; p.t = 0; p.dur = 0.3; }
        } else if (p.k === "core") {
          op = 0;
          if (p.t >= 1) {
            let dest = 0;
            if (s >= 2 && Math.random() < QUALIFIED[p.ch]) dest = Math.random() < 0.38 ? 2 : 1;
            p.k = "out"; p.t = 0; p.dur = 0.85; p.dest = dest;
            p.cls = "p " + (dest === 2 ? "c" : dest === 1 ? "q" : "lead");
          }
        } else if (p.k === "out") {
          pt = bez(OUT[p.dest], ease(Math.min(1, p.t)));
          if (p.t >= 1) {
            restartClass(funRefs.current[p.dest], "hit");
            if (p.dest === 2 && s >= 2) { p.k = "fb"; p.t = 0; p.dur = 1.5; } else p.k = "done";
          }
        } else if (p.k === "fb") {
          pt = bez(FEEDBACK, Math.min(1, p.t));
          op = 0.85;
          if (p.t >= 1) p.k = "done";
        }
        if (pt) { p.el.setAttribute("cx", pt[0].toFixed(1)); p.el.setAttribute("cy", pt[1].toFixed(1)); }
        p.el.setAttribute("class", p.cls);
        p.el.style.opacity = String(op);
      }
      parts = parts.filter((p) => {
        if (p.k !== "done") return true;
        p.el.remove();
        pool.push(p.el);
        return false;
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      parts.forEach((p) => p.el.remove());
      parts = [];
    };
  }, [reduced, inView, pageVisible]);

  const pick = (n: number) => { setStep(n); setAuto(false); if (scrollMode) centerStep(n); };
  const share = SHARE[step];
  const playLabel = autoRunning || (auto && !reduced) ? "Pause animation" : "Play animation";
  const showPause = auto && !reduced;

  return (
    <section className="section" id="how" aria-labelledby="how-title">
      <div className="wrap">
        <div className="head center reveal">
          <p className="eyebrow">How Zephra works</p>
          <h2 id="how-title">From ad click to customer. <span className="dim">One connected loop.</span></h2>
          <p className="lead">Zephra creates, runs and optimises campaigns across Google, Meta and LinkedIn — and learns from lead quality and sales outcomes, not just clicks.</p>
        </div>
        <div className={`how-grid reveal${scrollMode ? " scroll" : ""}`} style={vars({ "--p": (step + 1) / HOW_STEPS.length })}>
          <ol className="how-steps" ref={listRef} role="tablist" aria-label="How Zephra works, step by step">
            {HOW_STEPS.map((s, j) => (
              <li role="presentation" key={s.label} data-i={j}>
                <button ref={(el) => { tabRefs.current[j] = el; }} className={`hstep${j === step && autoRunning ? " playing" : ""}`}
                  id={`hs${j}`} role="tab" type="button" aria-selected={j === step} aria-controls="howStage" tabIndex={j === step ? 0 : -1}
                  onClick={() => pick(j)} onKeyDown={tabKeys(j, HOW_STEPS.length, pick, (n) => tabRefs.current[n]?.focus())}>
                  <span className="hn" aria-hidden="true"><Icon name={s.icon} /></span>
                  <span className="ht">
                    <span className="mlabel">{s.label}</span>
                    <b>{s.title}</b>
                    <span className="hd"><span><span>{s.text}</span></span></span>
                  </span>
                  <i className="hp" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>

          <div className="win how-stage" id="howStage" ref={stageRef} role="tabpanel" aria-labelledby={`hs${step}`} data-step={step}>
            <div className="win-bar">
              <span className="wdots" aria-hidden="true"><i /><i /><i /></span>
              <strong>zephra <span className="crumb">/ How it works</span></strong>
              <span className="win-tag"><span className="pulse" aria-hidden="true" />Illustrative animation</span>
              {scrollMode ? (
                <span className="scroll-hint" aria-hidden="true">Scroll <Icon name="down" /></span>
              ) : (
                <button className="icon-btn sm" type="button" aria-label={playLabel} title={playLabel} onClick={() => setAuto(!showPause)}>
                  <Icon name={showPause ? "pause" : "play"} />
                </button>
              )}
            </div>
            <svg className="scene" viewBox="0 0 640 400" role="img"
              aria-label="Illustration: campaigns on Google, Meta and LinkedIn send leads through Zephra into a funnel of leads, qualified leads and customers. Sales feedback flows back to Zephra, which shifts budget toward the channel producing customers.">
              <defs>
                <radialGradient id="coreGlow"><stop offset="0" stopColor="#00c4a1" stopOpacity=".55" /><stop offset="1" stopColor="#00c4a1" stopOpacity="0" /></radialGradient>
              </defs>
              <path className="s-line draw" pathLength={1} d={d(CTX)} />
              {IN.map((c, j) => <path key={`li${j}`} className="s-line draw" pathLength={1} d={d(c)} />)}
              {OUT.map((c, j) => <path key={`lo${j}`} className="s-line draw" pathLength={1} d={d(c)} />)}
              <path className="s-flow flow-ctx" d={d(CTX)} />
              {IN.map((c, j) => <path key={`fi${j}`} className="s-flow flow-ch" d={d(c)} />)}
              {OUT.map((c, j) => <path key={`fo${j}`} className="s-flow flow-out" d={d(c)} />)}
              <g className="fb-g">
                <path className="s-line" d={d(FEEDBACK)} strokeDasharray="2 5" />
                <path className="s-flow gold flow-fb" d={d(FEEDBACK)} />
                <text className="s-mono" x="436" y="392" textAnchor="middle">SALES FEEDBACK</text>
              </g>

              <g className="ctx-g">
                <rect className="s-node" x="212" y="26" width="216" height="36" rx="18" />
                <text className="s-small" x="320" y="48" textAnchor="middle" style={{ fill: "var(--text)", fontWeight: 600 }}>Goals · Customers · Budget</text>
              </g>

              {CHANNELS.map((c, j) => (
                <g className="chn" key={c.name}>
                  <rect className="s-node" x="24" y={c.y - 32} width="144" height="64" rx="14" />
                  <text className="s-title" x="40" y={c.y - 6}>{c.name}</text>
                  <text className="s-small" x="152" y={c.y - 6} textAnchor="end">{Math.round(share[j] * 100)}%</text>
                  <rect className="s-track" x="40" y={c.y + 6} width="112" height="6" rx="3" />
                  <rect className={`s-fill ${c.fill}`} x="40" y={c.y + 6} width="112" height="6" rx="3" style={vars({ "--s": share[j] })} />
                  <text className="qtag s-mono" x="40" y={c.y + 48} style={{ fill: c.tagColor }}>{c.tag}</text>
                </g>
              ))}

              <g className="core-g">
                <circle className="core-glow" cx="320" cy="200" r="86" fill="url(#coreGlow)" />
                <circle className="ring" cx="320" cy="200" r="70" fill="none" stroke="#00c4a1" strokeOpacity=".45" strokeWidth="1.2" strokeDasharray="3 9" />
                <circle className="ring2" cx="320" cy="200" r="62" fill="none" stroke="#00c4a1" strokeOpacity=".25" strokeWidth="1" strokeDasharray="40 14" />
                <circle cx="320" cy="200" r="56" fill="#0a161e" stroke="#00c4a1" strokeOpacity=".6" />
                <use href="#logo" x="302" y="166" width="36" height="36" />
                <text x="320" y="222" textAnchor="middle" style={{ fill: "#eef4f6", fontSize: 13, fontWeight: 700, letterSpacing: "-.02em" }}>Zephra AI</text>
                <text x="320" y="236" textAnchor="middle" style={{ fill: "#8fa5b1", font: "600 7.5px var(--mono)", letterSpacing: ".1em" }}>DECIDE · ACT · LEARN</text>
              </g>

              {FUNNEL.map((f, j) => (
                <g className={`fun${f.gold ? " gold" : ""}`} key={f.name} ref={(el) => { funRefs.current[j] = el; }}>
                  <rect className="s-node" x="452" y={f.y - 28} width="164" height="56" rx="14" />
                  <text className="s-title" x="468" y={f.y - 4}>{f.name}</text>
                  <rect className="s-track" x="468" y={f.y + 8} width="132" height="6" rx="3" />
                  <rect className={`s-fill ${f.fill}`} x="468" y={f.y + 8} width="132" height="6" rx="3" />
                </g>
              ))}

              <g className="guard">
                <rect x="188" y="352" width="104" height="26" rx="13" fill="var(--accent-soft)" stroke="var(--accent-line)" />
                <text x="240" y="369" textAnchor="middle" style={{ fill: "var(--accent-text)", fontSize: 10, fontWeight: 700 }}>✓ Within spend cap</text>
              </g>
              <g ref={layerRef} />
            </svg>
            <p className="sc-cap" aria-live="polite">
              <span className="tile" aria-hidden="true"><Icon name="spark" /></span>
              <span key={step} className="swap">{HOW_STEPS[step].caption}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
