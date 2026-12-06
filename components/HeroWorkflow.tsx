"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import { FEED } from "@/lib/content";
import { useInView, usePageVisible, useReducedMotion, vars } from "@/lib/client";

/* Hero workflow: a live, illustrative decision feed (Act · Ask · Investigate · Wait). */
const TONE: Record<string, [string, string]> = {
  act: ["var(--accent-text)", "var(--accent-soft)"],
  ask: ["var(--gold-text)", "var(--gold-soft)"],
  investigate: ["var(--blue-text)", "var(--blue-soft)"],
  wait: ["var(--muted)", "var(--surface-3)"],
};

export default function HeroWorkflow() {
  const ref = useRef<HTMLDivElement>(null);
  const okRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();
  const inView = useInView(ref, 0.2);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false);
  const [approved, setApproved] = useState(false);
  const running = playing && !reduced && pageVisible && inView && !hold;

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setActive((n) => (n + 1) % FEED.length), 3400);
    return () => window.clearInterval(t);
  }, [running]);
  useEffect(() => { if (approved) okRef.current?.focus({ preventScroll: true }); }, [approved]);

  const label = playing && !reduced ? "Pause decision feed" : "Play decision feed";
  return (
    <div className="win console" ref={ref} role="group" aria-label="Illustrative Zephra decision feed using sample data"
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHold(true); }} onPointerLeave={() => setHold(false)}
      onFocus={() => setHold(true)} onBlur={(e) => { if (!ref.current?.contains(e.relatedTarget as Node)) setHold(false); }}>
      <div className="win-bar">
        <span className="wdots" aria-hidden="true"><i /><i /><i /></span>
        <strong>zephra / Decision feed</strong>
        <span className="win-tag"><span className="pulse" aria-hidden="true" />Illustrative · sample data</span>
        <button className="icon-btn sm" type="button" aria-label={label} title={label} onClick={() => setPlaying(!(playing && !reduced))}>
          <Icon name={playing && !reduced ? "pause" : "play"} />
        </button>
      </div>
      <div className="con-kpis">
        <div><span>Spend cap</span><strong>₹60k</strong><small>Unchanged</small></div>
        <div><span>Test shift</span><strong>₹6k</strong><small>Proposed</small></div>
        <div><span>Review</span><strong>30d</strong><small>Example window</small></div>
      </div>
      <ol className={`feed${running ? " playing" : ""}`}>
        {FEED.map((ev, j) => {
          const isAsk = ev.kind === "ask";
          return (
            <li key={ev.kind} className={`ev${j === active ? " on" : ""}${isAsk && approved ? " approved" : ""}`}
              style={vars({ "--c": TONE[ev.kind][0], "--cs": TONE[ev.kind][1] })} onClick={() => setActive(j)}>
              <span className="ev-ico" aria-hidden="true"><Icon name={ev.icon} /></span>
              <div>
                <div className="ev-top"><span className="ev-tag">{ev.tag}</span><span className="ev-state">{isAsk && approved ? "Approved" : ev.state}</span></div>
                <b>{ev.title}</b>
                <p>{ev.text}</p>
                {isAsk && (
                  <div className="ev-actions">
                    {approved ? (
                      <span className="ok" tabIndex={-1} ref={okRef}><Icon name="check" />Approved in this demo · no live account changed</span>
                    ) : (
                      <button className="mini primary" type="button" onClick={() => setApproved(true)}>Approve</button>
                    )}
                    <a className="mini" href="#intelligence" data-sc="1">Review evidence</a>
                  </div>
                )}
              </div>
              <i className="ev-prog" aria-hidden="true" />
            </li>
          );
        })}
      </ol>
      <div className="con-foot"><Icon name="up" />Informed by lead quality · CRM signals · Sales outcomes</div>
      <p className="sr-only" aria-live="polite">{approved ? "Approved in this demo. No live account was changed." : ""}</p>
    </div>
  );
}
